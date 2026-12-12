import { installWorkbenchTools } from "../session/tool.js";
import { createToolPolicy } from "../session/tool-policy.js";
import { renderActionHelp, renderActionList, renderAuditList, renderAuditRecord, renderAuditStats } from "./action-render.js";
import { createTaskTargets } from "./task-targets.js";
import { createCapabilities } from "./capabilities.js";
import { createOriginAccess } from "./origin-access.js";
import { BUILTIN_ACTIONS } from "./builtin-actions.js";
import { createHostDataActions } from "./host/host-data.js";
import { createHostMetaActions } from "./host/host-meta.js";
import { createHostEventActions } from "./host/host-events.js";
import { createHostRoleActions } from "./host/host-roles.js";
import { createArgsValidator } from "./validate-hook.js";
export function createActions({ domains, SHELL_VERSION, publicInfo, audit, clock, emit, db, search, extraMetaActions, builtinAutomations, queueRef, sessionRoles, onHostPreferencesChanged, }) {
    /** 宿主内置的元 action 归属域（不参与备份，也不是业务插件）。 */
    const META_DOMAIN = "wb-shell";
    const policy = createToolPolicy(sessionRoles);
    /** 允许来源开关（多选）：声明默认值 + 本机 meta 覆盖，同样只在本机生效。 */
    // 权限设置自身钉死为 ui：它改的是别人的权限数组，自己不能被改宽。
    const originAccess = createOriginAccess(db, { pinned: { "actions.setActionOrigins": ["ui"] } });
    /** 权限开关拦下的错误：都要进审计，且即使 action 属于「默认不记」的类别也不例外。 */
    // ACTION_ROLE_DENIED 只作历史兼容保留：角色不再按 actions 拦动作，
    // 现在角色侧只剩「版本失效」与「计划模式只读」两种拒绝，各有自己的 code。
    function isPolicyDenied(error) {
        const code = String(error?.code ?? "");
        return code === "ACTION_ROLE_DENIED" || code === "ACTION_ROLE_STALE" || code === "ACTION_PLAN_READ_ONLY"
            || code === "ACTION_AGENT_DISABLED" || code === "ACTION_UI_ONLY" || code === "ACTION_ORIGIN_DENIED";
    }
    /** 来源不在允许集合里时的结构化错误：调用方据此知道自己是被权限挡下的，而不是参数错。 */
    function originDeniedError(action, origin, allowed) {
        const error = new Error("该 action 不允许 " + origin + " 来源调用（允许：" + (allowed.length ? allowed.join("/") : "无") + "）：" + action);
        error.code = "ACTION_ORIGIN_DENIED";
        error.details = { action, origin, allowed };
        return error;
    }
    /** 开关只能从界面改：agent 调用一律拒绝，保证它没法给自己解锁。 */
    function uiOnlyError() {
        const error = new Error("该 action 只允许在界面中执行；agent 不能修改 action 的调用权限");
        error.code = "ACTION_UI_ONLY";
        return error;
    }
    /**
     * 旧名兼容：宿主自动化 action 由 automation.* 改名为 host.automation.*。
     * 旧名不进 META_ACTIONS（否则会盖住插件自己的 automation.*），只在分发末尾兜底：
     * 插件仍装着时旧名优先走插件域，插件没装时旧名回落到宿主的新名字。
     */
    const LEGACY_ACTION_ALIASES = new Map();
    /** agent 视角下某个 action 是否可见/可调：来源数组里必须有 agent（ui 恒看全量）。 */
    function agentVisible(name, def) {
        return policy.allows(name) && originAccess.allows(name, def, "agent");
    }
    /** 分发前拦截：来源不在该 action 的允许集合里就拒绝（未知 action 仍走原来的报错）。 */
    function assertOriginAllowed(action, origin) {
        const found = findActionDef(action);
        if (!found)
            return;
        const allowed = originAccess.effective(action, found.def);
        if (!allowed.includes(origin))
            throw originDeniedError(action, origin, allowed);
    }
    /**
     * 宿主元 action：与业务域共用同一套 schema 发现（actions.list/help）与分发、审计链路，
     * 但不需要注册成插件域，统一归在 wb-shell 下。
     */
    const META_ACTIONS = new Map();
    // 由宿主外面造好的内置 action（例如 host.agentRun 需要拿会话服务）在这里并入同一张表。
    for (const [name, def] of extraMetaActions ?? []) {
        META_ACTIONS.set(name, def);
    }
    META_ACTIONS.set("audit.list", {
        description: "查询本机审计日志：谁在何时通过哪个入口（agent/ui/sync）调了哪个 action、成功与否、耗时与目标。只读 action 默认不记；参数里的密码/token/保险箱值一律脱敏为 ***。",
        input: {
            type: "object",
            properties: {
                action: { type: "string", description: "精确匹配 action 名，如 tasks.update" },
                actionPrefix: { type: "string", description: "按 action 前缀过滤，如 tasks. 或 tags." },
                actor: { type: "string", description: "入口过滤：agent / ui / sync / other" },
                domain: { type: "string", description: "业务域 id 过滤，如 wb-addon-tasks" },
                ok: { type: ["boolean", "string", "number"], description: "只看成功（true/1）或只看失败（false/0）" },
                q: { type: "string", description: "在 action / target / error 中模糊搜索" },
                target: { type: "string", description: "目标过滤，如 id=01a1… 或任务 id / 标签名" },
                since: { type: ["number", "string"], description: "起始时间：毫秒时间戳或 YYYY-MM-DD" },
                until: { type: ["number", "string"], description: "结束时间：毫秒时间戳或 YYYY-MM-DD（含当天）" },
                page: { type: "number", description: "页码，从 1 开始" },
                pageSize: { type: "number", description: "每页条数，默认 50，上限 200" },
            },
            required: [],
        },
        examples: [{ pageSize: 20, ok: "false" }, { actionPrefix: "tasks.", since: "2026-11-01" }],
        execute: (args) => audit.list(args),
        render: (result) => renderAuditList(result),
    });
    META_ACTIONS.set("audit.get", {
        description: "按 id 查看一条审计记录的完整内容（参数与结果摘要已脱敏、超长已截断）。",
        input: {
            type: "object",
            properties: { id: { type: "number", description: "audit.list 返回的记录 id" } },
            required: ["id"],
        },
        examples: [{ id: 1 }],
        execute: (args) => {
            const id = Number(args.id);
            if (!Number.isFinite(id) || id <= 0)
                throw new Error("id 必须是正整数");
            const record = audit.get(id);
            if (!record)
                throw new Error("没有该审计记录：" + id);
            return record;
        },
        render: (result) => renderAuditRecord(result),
    });
    META_ACTIONS.set("audit.stats", {
        description: "审计统计：区间内总数、失败数、按 action / 入口 / 天的分布。用于回答「这几天改了什么、失败多不多」。",
        input: {
            type: "object",
            properties: { rangeDays: { type: ["number", "string"], description: "统计最近多少天，默认 30，范围 1..3650" } },
            required: [],
        },
        examples: [{ rangeDays: 7 }],
        execute: (args) => audit.stats(args.rangeDays ?? 30),
        render: (result) => renderAuditStats(result),
    });
    META_ACTIONS.set("audit.prune", {
        description: "按保留期清理旧审计（默认 7 天，可用 meta.audit.retentionDays 调整）。删除不可恢复，日常无需调用。",
        input: {
            type: "object",
            properties: { retentionDays: { type: "number", description: "保留天数，1..3650；省略则用当前配置" } },
            required: [],
        },
        examples: [{ retentionDays: 30 }],
        execute: (args) => audit.prune(args.retentionDays),
        render: (result) => "已清理 " + result.deleted + " 条审计（保留 " + result.retentionDays + " 天，截止 " + new Date(result.cutoff).toISOString() + "）",
    });
    META_ACTIONS.set("actions.setActionOrigins", {
        description: "（仅界面）设置某个 action 允许的调用来源（多选：ui / plugin / agent / sync）。" +
            "只存本机 meta，不参与备份与云同步。agent 永远不能调用本 action：它的来源被钉死为 ui，界面也改不动。",
        // 开关自身永久只给界面：否则「先解锁开关、再解锁一切」就绕过了整套限制。
        origins: ["ui"],
        input: {
            type: "object",
            properties: {
                action: { type: "string", description: "要调整的 action 名，如 tasks.create / host.agentRun" },
                origins: {
                    type: "array",
                    description: "允许的来源；空数组无效。取值 ui / plugin / agent / sync，顺序与重复项会被归一",
                    items: { type: "string", enum: ["ui", "plugin", "agent", "sync"] },
                },
                domain: { type: "string", description: "可选：所属业务域 id（wb-addon-tasks 或 tasks），传了就校验归属" },
            },
            required: ["action", "origins"],
        },
        examples: [{ action: "host.agentRun", origins: ["plugin"] }],
        execute: (args, ctx) => {
            if (ctx.origin !== "ui")
                throw uiOnlyError();
            const name = String(args.action ?? "").trim();
            if (!name)
                throw new Error("缺少 action");
            const found = findActionDef(name);
            if (!found)
                throw new Error("没有该 action：" + name);
            const domain = args.domain === undefined || args.domain === null ? "" : String(args.domain).trim();
            if (domain && domain !== found.domainId && domain !== found.domainId.replace(/^wb-addon-/, "")) {
                throw new Error("action " + name + " 属于 " + found.domainId + "，不是 " + domain);
            }
            let changed;
            try {
                changed = originAccess.set(name, found.def, args.origins);
            }
            catch (error) {
                // 用户只能在 action 声明的范围内配置；越界是契约错误，给独立错误码便于调用方区分。
                const rejected = new Error(error instanceof Error ? error.message : String(error));
                rejected.code = "ACTION_ORIGIN_UNSUPPORTED";
                throw rejected;
            }
            const out = {
                action: name,
                domain: found.domainId,
                origins: changed.origins,
                source: changed.source,
                declared: originAccess.declaredValue(found.def),
            };
            // 与 agent 开关同样属于安全相关操作：显式留一条审计。
            audit.record({
                action: "actions.setActionOrigins",
                domain: META_DOMAIN,
                actor: ctx.origin,
                ok: true,
                args: { action: name, origins: args.origins },
                result: out,
                durationMs: 0,
                force: true,
            });
            return out;
        },
        render: (result) => "已把 " +
            result.action +
            " 的允许来源设为 " +
            (result.origins.length ? result.origins.join("/") : "无") +
            "（来源：" +
            (result.source === "meta" ? "本机覆盖" : "action 定义的默认值") +
            "）",
    });
    const taskTargets = createTaskTargets(db, domains, invoke, (name) => {
        const found = findActionDef(name);
        return !!found && agentVisible(name, found.def);
    });
    META_ACTIONS.set("capabilities.setTaskTarget", taskTargets.setAction);
    const { capabilityListMeta, renderCapabilityList, capabilityGetMeta, renderCapability } = createCapabilities({
        domains,
        SHELL_VERSION,
        actionEntry,
        taskTargets,
        agentVisible,
        // 内置规则条数由自动化引擎提供（插件声明了多少条已生效规则）。
        builtinCount: (domainId) => (typeof builtinAutomations === "function" ? builtinAutomations(domainId) : 0),
    });
    function findActionDef(name) {
        const builtin = BUILTIN_ACTIONS.get(name);
        if (builtin)
            return { def: builtin, domainId: META_DOMAIN };
        const meta = META_ACTIONS.get(name);
        if (meta)
            return { def: meta, domainId: META_DOMAIN };
        for (const rec of domains.values()) {
            const def = rec.actions.get(name);
            if (def)
                return { def, domainId: rec.def.id };
        }
        return null;
    }
    function actionParams(def) {
        const input = (def.input ?? {});
        const props = input && typeof input === "object" && input.properties && typeof input.properties === "object"
            ? input.properties
            : {};
        const required = input && Array.isArray(input.required) ? input.required : [];
        return { props, required: required.filter((key) => Object.prototype.hasOwnProperty.call(props, key)) };
    }
    /** 来源开关的展示信息：生效集合 + 值来自本机覆盖还是 action 声明。 */
    function actionOrigins(name, def) {
        const own = originAccess.override(name);
        return {
            // origins 是生效值（用户配置 ∩ 声明），originsDeclared 是声明上界，originsDefault 是默认值。
            origins: originAccess.effective(name, def),
            originsDeclared: originAccess.declaredValue(def),
            originsDefault: originAccess.defaultEnabled(name, def),
            originsSource: own.failed ? "invalid" : own.value === null ? "declared" : "meta",
        };
    }
    function actionEntry(name, domainId, def) {
        const { props, required } = actionParams(def);
        return {
            name,
            domain: domainId,
            description: def.description ?? "",
            required,
            params: Object.keys(props),
            input: def.input ?? { type: "object", properties: {} },
            // UI 的 Action 页据此渲染来源多选：origins 是生效集合，originsSource 说明值来自哪一层。
            ...actionOrigins(name, def),
        };
    }
    /** actions.list：把已注册 action 的“真实入参”暴露给 agent，避免按顶层通用 schema 猜字段。 */
    function listActionsMeta(args, origin = "ui") {
        const raw = args.domain === undefined || args.domain === null ? "" : String(args.domain).trim();
        const matchDomain = (domainId) => !raw || domainId === raw || domainId === "wb-addon-" + raw;
        const matchAction = (name, domainId) => !raw || matchDomain(domainId) || name === raw || name.split(".")[0] === raw;
        const all = [];
        // agent 视图只列出它真能调用的 action：被本机关闭的、来源白名单不含 agent 的都不出现（ui 仍看全量）。
        const agentHidden = (name, def) => !agentVisible(name, def) || !originAccess.allows(name, def, "agent");
        for (const rec of domains.values()) {
            for (const [name, def] of rec.actions) {
                if (origin === "agent" && agentHidden(name, def))
                    continue;
                if (matchAction(name, rec.def.id))
                    all.push(actionEntry(name, rec.def.id, def));
            }
        }
        for (const [name, def] of META_ACTIONS) {
            if (origin === "agent" && agentHidden(name, def))
                continue;
            if (matchAction(name, META_DOMAIN))
                all.push(actionEntry(name, META_DOMAIN, def));
        }
        for (const [name, def] of BUILTIN_ACTIONS) {
            if (origin === "agent" && agentHidden(name, def))
                continue;
            if (matchAction(name, META_DOMAIN))
                all.push(actionEntry(name, META_DOMAIN, def));
        }
        const ids = new Set(all.map((a) => a.domain));
        const domainsOut = [...domains.values()]
            .filter((rec) => ids.has(rec.def.id))
            .map((rec) => {
            const info = publicInfo(rec);
            return {
                id: info.id,
                title: info.title,
                version: info.version,
                enabled: info.enabled,
                error: info.error,
                // agent 视图只数它看得到的；ui 保持原有的域内 action 总数。
                actionCount: origin === "agent" ? all.filter((a) => a.domain === info.id).length : rec.actions.size,
            };
        });
        if (ids.has(META_DOMAIN)) {
            domainsOut.push({
                id: META_DOMAIN,
                title: "宿主元 action（能力发现与审计）",
                version: SHELL_VERSION,
                enabled: true,
                error: null,
                actionCount: all.filter((a) => a.domain === META_DOMAIN).length,
            });
        }
        const detail = args.detail === true;
        return {
            shellVersion: SHELL_VERSION,
            domains: domainsOut,
            actions: detail
                ? all
                : all.map((a) => ({
                    name: a.name,
                    domain: a.domain,
                    description: a.description,
                    required: a.required,
                    params: a.params,
                    origins: a.origins,
                    originsSource: a.originsSource,
                })),
        };
    }
    /** actions.help：单个 action 的完整 schema + 参数说明 + 示例。 */
    function helpActionMeta(args, origin = "ui") {
        const name = String(args.action ?? args.name ?? "").trim();
        if (!name)
            throw new Error("缺少 action；先用 actions.list 查看可用 action");
        const found = findActionDef(name);
        // help 也是 agent 的发现入口：关掉的 action 连参数都不给它看，和调用保持同一套错误。
        if (origin === "agent" && found && !agentVisible(name, found.def)) {
            throw originDeniedError(name, origin, originAccess.effective(name, found.def));
        }
        if (!found)
            throw new Error("没有该 action：" + name + "；先用 actions.list 查看可用 action");
        const entry = actionEntry(name, found.domainId, found.def);
        const { props } = actionParams(found.def);
        const params = Object.keys(props).map((key) => ({
            name: key,
            type: Array.isArray(props[key]?.type) ? props[key].type.join("|") : (props[key]?.type ?? "any"),
            required: entry.required.indexOf(key) >= 0,
            description: props[key]?.description ?? "",
            enum: props[key]?.enum,
        }));
        return {
            name,
            domain: entry.domain,
            description: entry.description,
            input: entry.input,
            params,
            examples: found.def.examples ?? [],
        };
    }
    function actionNames() {
        const out = [];
        for (const rec of domains.values()) {
            for (const [action, def] of rec.actions) {
                out.push({ name: action, domainId: rec.def.id, description: def.description });
            }
        }
        // 元 action 与内置 action 按名字去重后一起暴露：界面路由据此找到归属域。
        const seen = new Set(out.map((entry) => entry.name));
        for (const map of [META_ACTIONS, BUILTIN_ACTIONS]) {
            for (const [name, def] of map) {
                if (seen.has(name))
                    continue;
                seen.add(name);
                out.push({ name, domainId: META_DOMAIN, description: def.description });
            }
        }
        return out;
    }
    async function invoke(action, args, origin) {
        // 审计只在分发外层做一次：成功按实际 domainId 记，失败记下错误后原样抛出。
        // 能力发现与审计自身不记录，避免自举递归和噪声。
        const audited = !/^(capabilities|actions|audit)\./.test(action);
        const started = clock.now();
        try {
            const out = await invokeAction(action, args, origin);
            if (audited) {
                audit.record({
                    action,
                    domain: out.domainId,
                    actor: origin,
                    ok: true,
                    args,
                    result: out.result,
                    durationMs: clock.now() - started,
                });
            }
            return out;
        }
        catch (e) {
            // 被权限开关拦下的调用一律留痕（即使 action 本身属于「默认不记」的那几类）。
            const deniedByPolicy = isPolicyDenied(e);
            if (audited || deniedByPolicy) {
                const target = findActionDef(action);
                audit.record({
                    action,
                    domain: target ? target.domainId : "",
                    actor: origin,
                    ok: false,
                    error: String((e && e.message) || e),
                    args,
                    durationMs: clock.now() - started,
                    force: deniedByPolicy || undefined,
                });
            }
            throw e;
        }
    }
    // 入参校验：声明了 schema 的 action 在执行前过一遍（默认只告警，见 validate-args.ts）。
    const assertArgsValid = createArgsValidator({ findActionDef, record: (entry) => audit.record(entry) });
    async function invokeAction(action, args, origin) {
        // 入口一处拦截：agent 调不到被本机关闭的 action（含永久锁死的开关自身）；
        // ui/sync/plugin 的语义完全不变。拦截失败同样会进 invoke() 的审计。
        // 来源白名单：只有 origins 里列出的来源能调（agent 的来源同时决定它能否看见该 action）。
        if (origin === "agent")
            policy.check(action);
        assertOriginAllowed(action, origin);
        assertArgsValid(action, args, origin);
        if (action === "capabilities.list") {
            const result = await capabilityListMeta(args, origin);
            return { result, text: renderCapabilityList(result), domainId: META_DOMAIN };
        }
        if (action === "capabilities.get") {
            const result = await capabilityGetMeta(args, origin);
            return { result, text: renderCapability(result), domainId: META_DOMAIN };
        }
        if (action === "actions.list") {
            const result = listActionsMeta(args, origin);
            return { result, text: renderActionList(result), domainId: META_DOMAIN };
        }
        if (action === "actions.help") {
            const result = helpActionMeta(args, origin);
            return { result, text: renderActionHelp(result), domainId: META_DOMAIN };
        }
        const meta = META_ACTIONS.get(action);
        if (meta) {
            const result = await meta.execute(args, {
                origin,
                emit: (event, data) => emit("domain-event", { domainId: META_DOMAIN, event, data: data ?? null }),
            });
            return {
                result,
                text: meta.render ? meta.render(result) : JSON.stringify(result),
                domainId: META_DOMAIN,
            };
        }
        for (const rec of domains.values()) {
            const def = rec.actions.get(action);
            if (!def)
                continue;
            const result = await def.execute(args, {
                origin,
                emit: (event, data) => emit("domain-event", { domainId: rec.def.id, event, data: data ?? null }),
            });
            return {
                result,
                text: def.render ? def.render(result) : JSON.stringify(result),
                domainId: rec.def.id,
            };
        }
        const alias = LEGACY_ACTION_ALIASES.get(action);
        if (alias)
            return invokeAction(alias, args, origin);
        throw new Error("没有业务插件注册 action：" + action);
    }
    /**
     * 只读 schema 快照：给 /workbench/api/schema 的 Action 页调试用。
     * 与 actions.list(detail=true) 同源（同一份 actionEntry + 注册表），额外带上每个 action 的示例；
     * 只读取运行时注册，不执行任何 action、不写库、不产生审计记录。
     */
    function schemaSnapshot(domain) {
        const wanted = String(domain ?? "").trim();
        // 只读快照给 Action 页调试用：界面要看到全量 action 及每个的允许来源。
        const meta = listActionsMeta({ detail: true, ...(wanted ? { domain: wanted } : {}) }, "ui");
        const actions = meta.actions.map((entry) => {
            const found = findActionDef(entry.name);
            const examples = found && Array.isArray(found.def.examples) ? found.def.examples : [];
            return {
                ...entry,
                examples,
            };
        });
        return { shellVersion: meta.shellVersion, domains: meta.domains, actions };
    }
    META_ACTIONS.set("search.query", {
        description: "跨域搜索：并行调用已注册的搜索提供者（任务/标签/站点/连接器等），统一排序返回。单域超时 500ms 或失败不影响其他域，partial=true 并给出 failed。空查询返回空结果。",
        input: {
            type: "object",
            properties: {
                q: { type: "string", description: "查询词，1–100 字" },
                domains: { type: "array", items: { type: "string" }, description: "限定业务域 id；省略搜索全部已注册 provider" },
                limit: { type: "number", description: "返回上限，默认 20，最大 50" },
            },
            required: ["q"],
        },
        examples: [{ q: "工作台", limit: 10 }],
        execute: (args) => search.query(args),
        render: (result) => {
            if (!result.items.length)
                return "没有命中" + (result.partial ? "（部分域失败：" + result.failed.join("、") + "）" : "");
            return result.items.map((x) => "[" + x.domainId + "] " + x.title + (x.snippet ? " — " + String(x.snippet).slice(0, 120) : "")).join("\n");
        },
    });
    // 宿主自己的「数据」「配置」两个视图：与业务域同构，但挂在 wb-shell 元 action 下。
    for (const [name, def] of createHostDataActions(db, { domains, onPreferencesChanged: onHostPreferencesChanged }))
        META_ACTIONS.set(name, def);
    // 本机 meta 记忆层：唯一的外部读写入口（读给 ui+agent，写只给 ui）。
    for (const [name, def] of createHostMetaActions(db))
        META_ACTIONS.set(name, def);
    // 宿主「事件队列」页：读队列三张表 + 插件事件授权清单 + 重投/清理，重投后踢一次 drain。
    for (const [name, def] of createHostEventActions(db, queueRef || { value: null }, domains)) {
        META_ACTIONS.set(name, def);
    }
    // 宿主「角色」页与输入区选择器：把角色目录与会话绑定注册成 action，
    // HTTP 的两个 handler 与这里调用同一份 sessionRoles 服务，落库与事件只有一份。
    for (const [name, def] of createHostRoleActions(sessionRoles))
        META_ACTIONS.set(name, def);
    META_ACTIONS.set("search.providers", {
        description: "列出已注册的跨域搜索提供者，供 UI 做域筛选。",
        input: { type: "object", properties: {}, additionalProperties: false },
        execute: () => ({ domains: search.list() }),
    });
    // 宿主自动化 action 都在 host.automation.* 下：旧名 automation.* 作为兜底别名，
    // 只在没有插件域注册同名 action 时生效（见 invokeAction 末尾）。
    for (const name of META_ACTIONS.keys()) {
        if (name.startsWith("host.automation."))
            LEGACY_ACTION_ALIASES.set(name.slice("host.".length), name);
    }
    const installTool = (ctx) => {
        ctx.inject?.(["planMode"], (scope) => policy.setPlan(scope.planMode));
        installWorkbenchTools(ctx, { findActionDef, actionParams, invoke, policy });
    };
    return { invoke, actionNames, installTool, schemaSnapshot };
}
