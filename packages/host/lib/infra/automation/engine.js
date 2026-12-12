/**
 * 自动化引擎：规则的 CRUD、定时扫描、域事件触发、手动运行与导入导出。
 *
 * 与业务插件版 createAutomation 行为等价；对外方法名保持不变（listRules /
 * createRule / updateRule / deleteRule / runRule / start / stop / onEvent /
 * exportData / importData / stats 等）。
 *
 * 依赖全部注入：db、invoke（宿主 action 调用入口）、getSchedule（宿主
 * 「自动化任务」服务）、log 与可选时钟。本模块不 import 任何宿主实现。
 */
import { metaDelete, metaGet, newId, now as dbNow, parseJson, ruleRow, runRow, } from "./db.js";
import { HOST_META_DOMAIN, metaGet as hostMetaGet, metaSet as hostMetaSet } from "../../core/index.js";
import { createActionExecutor } from "./exec-action.js";
import { createAgentRules } from "./exec-agent.js";
import { createAgentBridge } from "./agent-bridge.js";
import { bad, nextAt, normalizeAction, normalizeCondition, normalizeTrigger, plainObject, } from "./rule.js";
import { checkAction, normalizeAllowedList } from "./whitelist.js";
import { builtinStateOf, builtinEditableArgs, builtinSchedulable, countBuiltinRules, decorateOrigin, exportBuiltinOverrides, importBuiltinOverrides, migrateLegacyBuiltins, registerBuiltinRules, setBuiltinArgs, setBuiltinEnabled, unregisterBuiltinRules, } from "./builtin.js";
import * as registry from "./registry.js";
/** 本机配置默认值（与源码完全一致）。 */
const DEFAULT_CONFIG = { maxRules: 50, perHour: 60, allowedActions: [] };
/**
 * 三家配置项的 meta 键：与宿主配置页（packages/shell/src/actions/host/host-config-items.ts）
 * 完全同名同域，配置页、自动化页与引擎读写的是同一份值。
 */
const CONFIG_KEYS = {
    maxRules: "automation.maxRules",
    perHour: "automation.perHour",
    allowedActions: "automation.allowedActions",
};
export function createAutomation({ db, invoke, log = () => { }, getSchedule = () => null, now, hasDomain = () => true, audit = () => { }, }) {
    let timer = null;
    let ticking = false;
    const nowFn = now ?? dbNow;
    // 「交给 AI」执行方式：定时与投递交给宿主 schedule，本机只存表单与快照。
    const agent = createAgentBridge({ getSchedule, log });
    // execMode=action 的执行器（条件/频率/并发闸门 + 运行记录）。
    const actionExecutor = createActionExecutor({
        db,
        invoke,
        log,
        config,
        now: nowFn,
        audit,
        // 内置规则的运行状态只在内存里记账（它们不落 host_automation_rule）。
        track: (rule, patch) => {
            registry.patchRuntime(rule.id, patch);
        },
    });
    // 老库升级：把旧版本写进 host_automation_rule 的内置规则迁到内存（幂等）。
    try {
        migrateLegacyBuiltins(db, log);
    }
    catch (error) {
        log("内置规则迁移失败（不影响用户规则）：" + (error && error.message));
    }
    // 「交给 AI」规则的宿主登记与对账单独成模块，规则引擎只负责 action 模式。
    const agentRules = createAgentRules({ db, agent, log, getRule, listRules, now: nowFn });
    function hostNumber(key, fallback) {
        const raw = Number(hostMetaGet(db, HOST_META_DOMAIN, key));
        return Number.isFinite(raw) && raw > 0 ? raw : fallback;
    }
    /**
     * 把旧版 host_automation_meta 的 `config` 一次性迁到宿主配置（wb-shell 域的 meta）。
     * 只补缺失的键，迁完删掉旧键，避免两套值互相覆盖。幂等：没有旧键时什么也不做。
     */
    function migrateLegacyConfig() {
        const raw = metaGet(db, "config");
        if (!raw)
            return;
        const parsed = parseJson(raw, null);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            metaDelete(db, "config");
            return;
        }
        const pairs = [
            [CONFIG_KEYS.maxRules, parsed.maxRules],
            [CONFIG_KEYS.perHour, parsed.perHour],
            [CONFIG_KEYS.allowedActions, parsed.allowedActions],
        ];
        for (const [key, value] of pairs) {
            if (value === undefined || hostMetaGet(db, HOST_META_DOMAIN, key) !== null)
                continue;
            hostMetaSet(db, HOST_META_DOMAIN, key, typeof value === "string" ? value : JSON.stringify(value));
        }
        metaDelete(db, "config");
    }
    function config() {
        migrateLegacyConfig();
        const rawList = hostMetaGet(db, HOST_META_DOMAIN, CONFIG_KEYS.allowedActions);
        const parsedList = rawList === null ? DEFAULT_CONFIG.allowedActions : parseJson(rawList, DEFAULT_CONFIG.allowedActions);
        const next = {
            maxRules: Math.max(1, Math.min(500, Math.floor(hostNumber(CONFIG_KEYS.maxRules, DEFAULT_CONFIG.maxRules)) || DEFAULT_CONFIG.maxRules)),
            perHour: Math.max(1, Math.min(600, Math.floor(hostNumber(CONFIG_KEYS.perHour, DEFAULT_CONFIG.perHour)) || DEFAULT_CONFIG.perHour)),
            allowedActions: normalizeAllowedList(parsedList, false),
        };
        return next;
    }
    function saveConfig(patch) {
        const next = Object.assign({}, config(), patch);
        next.maxRules = Math.max(1, Math.min(500, Math.floor(Number(next.maxRules)) || DEFAULT_CONFIG.maxRules));
        next.perHour = Math.max(1, Math.min(600, Math.floor(Number(next.perHour)) || DEFAULT_CONFIG.perHour));
        if (patch && Object.prototype.hasOwnProperty.call(patch, "allowedActions")) {
            next.allowedActions = normalizeAllowedList(patch.allowedActions, true);
        }
        hostMetaSet(db, HOST_META_DOMAIN, CONFIG_KEYS.maxRules, String(next.maxRules));
        hostMetaSet(db, HOST_META_DOMAIN, CONFIG_KEYS.perHour, String(next.perHour));
        hostMetaSet(db, HOST_META_DOMAIN, CONFIG_KEYS.allowedActions, JSON.stringify(next.allowedActions));
        return next;
    }
    function lastRunOf(id) {
        const last = db.prepare("SELECT * FROM host_automation_run WHERE rule_id=? ORDER BY started_at DESC LIMIT 1").get(id);
        return last ? runRow(last) : null;
    }
    function getRule(id) {
        const raw = String(id || "");
        // 内置规则只在内存注册表里，库里没有它们的行。
        if (registry.isBuiltinId(raw)) {
            const rule = registry.getRule(raw);
            return rule ? decorateOrigin(rule, hasDomain) : null;
        }
        const row = db.prepare("SELECT * FROM host_automation_rule WHERE id=? AND deleted_at IS NULL").get(raw);
        return row ? decorateOrigin(ruleRow(row), hasDomain) : null;
    }
    function listRules() {
        const rows = db
            .prepare("SELECT * FROM host_automation_rule WHERE deleted_at IS NULL ORDER BY updated_at DESC LIMIT 200")
            .all();
        const userRules = rows.map((row) => decorateOrigin(Object.assign(ruleRow(row), { lastRun: lastRunOf(String(row.id)) }), hasDomain));
        const builtinRules = registry
            .listRules()
            .map((rule) => decorateOrigin(Object.assign({}, rule, { lastRun: lastRunOf(rule.id) }), hasDomain));
        // 两条来源合并后按更新时间倒序，页面不需要知道规则存在哪。
        return [...builtinRules, ...userRules]
            .sort((a, b) => Number(b.updatedAt) - Number(a.updatedAt) || String(a.id).localeCompare(String(b.id)))
            .slice(0, 200);
    }
    async function createRule(input) {
        const data = plainObject(input) ? input : {};
        const name = String(data.name || "").trim().slice(0, 80);
        if (!name)
            throw bad("规则名称不能为空");
        if (listRules().length >= config().maxRules)
            throw bad("规则数量已达上限");
        if (data.execMode === "agent")
            return agentRules.createAgentRule(data, name);
        const trigger = normalizeTrigger(data);
        const action = normalizeAction(data.actionName, data.actionArgs, config().allowedActions);
        const condition = normalizeCondition(data.condition);
        const id = newId("rule");
        const ts = nowFn();
        const next = data.enabled === false ? null : nextAt(trigger.triggerType, trigger.config, ts);
        db.prepare("INSERT INTO host_automation_rule(id,name,enabled,trigger_type,trigger_config,condition,action_name,action_args,next_run_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)").run(id, name, data.enabled === false ? 0 : 1, trigger.triggerType, JSON.stringify(trigger.config), condition ? JSON.stringify(condition) : "", action.action, JSON.stringify(action.actionArgs), next, ts, ts);
        return getRule(id);
    }
    /**
     * 内置规则的更新：只放行 enabled 与（声明了 editableArgs 时的）actionArgs。
     * 其它字段即使与现值相同也不强制报错，但一旦不同就必须拒绝，避免界面误以为能改。
     */
    async function updateBuiltinRule(existing, data) {
        const guard = [
            ["name", existing.name],
            ["execMode", existing.execMode],
            ["triggerType", existing.triggerType],
            ["triggerConfig", existing.triggerConfig],
            ["actionName", existing.actionName],
            ["condition", existing.condition],
        ];
        for (const [key, current] of guard) {
            if (!Object.prototype.hasOwnProperty.call(data, key) || data[key] === undefined)
                continue;
            if (JSON.stringify(data[key]) !== JSON.stringify(current)) {
                throw bad("内置规则由插件声明，不能修改 " + key + "（只能启用/停用" +
                    (builtinEditableArgs(existing) ? "或调整参数" : "") + "）");
            }
        }
        const enabled = data.enabled === undefined ? existing.enabled : data.enabled !== false;
        const editable = builtinEditableArgs(existing);
        if (data.actionArgs !== undefined && !editable) {
            throw bad("该内置规则不允许修改参数（插件未声明 editableArgs）");
        }
        const ts = nowFn();
        // 规则定义在内存：启停与参数都只改注册表，并把「用户覆盖」写成本机偏好；
        // 下次注册（重启）时按覆盖恢复，不会因为升级插件而丢。
        if (data.actionArgs !== undefined) {
            const args = plainObject(data.actionArgs) ? data.actionArgs : {};
            if (JSON.stringify(args).length > 20000)
                throw bad("actionArgs 超过 20KB");
            setBuiltinArgs(db, existing, args, ts);
        }
        if (data.enabled !== undefined || data.actionArgs === undefined) {
            setBuiltinEnabled(db, existing, enabled, ts);
        }
        const next = enabled ? Number(nextAt(existing.triggerType, existing.triggerConfig, ts)) || 0 : 0;
        registry.patchRuntime(existing.id, { nextRunAt: next });
        return getRule(existing.id);
    }
    async function updateRule(input) {
        const data = plainObject(input) ? input : {};
        const existing = getRule(data.id);
        if (!existing)
            throw bad("规则不存在");
        // 内置规则：trigger / action / condition 由插件代码决定，用户只能启停（可按声明改参数）。
        if (existing.origin === "plugin")
            return updateBuiltinRule(existing, data);
        if (data.execMode && data.execMode !== existing.execMode) {
            throw bad("规则创建后不能切换执行方式，请新建一条规则");
        }
        const name = String((data.name == null ? existing.name : data.name) || "")
            .trim()
            .slice(0, 80);
        if (!name)
            throw bad("规则名称不能为空");
        if (existing.execMode === "agent")
            return agentRules.updateAgentRule(existing, data, name);
        const merged = Object.assign({}, existing, data);
        const trigger = normalizeTrigger({ triggerType: merged.triggerType, triggerConfig: merged.triggerConfig });
        const action = normalizeAction(merged.actionName, merged.actionArgs, config().allowedActions);
        const condition = normalizeCondition(merged.condition);
        const enabled = merged.enabled !== false;
        const ts = nowFn();
        const next = enabled ? nextAt(trigger.triggerType, trigger.config, ts) : null;
        db.prepare("UPDATE host_automation_rule SET name=?,enabled=?,trigger_type=?,trigger_config=?,condition=?,action_name=?,action_args=?,next_run_at=?,updated_at=?,rev=rev+1 WHERE id=?").run(name, enabled ? 1 : 0, trigger.triggerType, JSON.stringify(trigger.config), condition ? JSON.stringify(condition) : "", action.action, JSON.stringify(action.actionArgs), next, ts, existing.id);
        return getRule(existing.id);
    }
    async function deleteRule(id) {
        const existing = getRule(id);
        if (!existing)
            throw bad("规则不存在");
        if (existing.origin === "plugin") {
            throw bad("内置规则由插件声明，不能删除；不需要时关闭启用开关即可");
        }
        if (existing.scheduleId) {
            try {
                await agent.remove(existing.scheduleId);
            }
            catch (error) {
                // 宿主任务删不掉（服务未加载/权限）时仍然删本地规则，避免页面卡住。
                log("删除宿主任务失败：" + (error && error.message));
            }
        }
        db.prepare("UPDATE host_automation_rule SET enabled=0, deleted_at=?, next_run_at=NULL, updated_at=?, rev=rev+1 WHERE id=?").run(nowFn(), nowFn(), existing.id);
        return { id: existing.id, deleted: true };
    }
    async function runRule(id, trigger = "manual", payload) {
        const rule = getRule(id);
        if (!rule)
            throw bad("规则不存在");
        if (rule.execMode === "agent") {
            if (!rule.scheduleId)
                throw bad("规则还没有关联宿主任务，请删除后重建");
            const out = await agent.run(rule.scheduleId);
            if (out.status === "missing")
                throw bad("宿主任务已不存在（可能已在「自动化任务」里删除）");
            if (out.status === "pending")
                return { skipped: true, reason: "busy" };
            return { ok: true, delivered: true };
        }
        return actionExecutor.execute(rule, trigger, payload);
    }
    function runList(input) {
        const ruleId = input && input.ruleId ? String(input.ruleId) : "";
        const limit = Math.max(1, Math.min(200, Number(input && input.limit) || 50));
        const rows = ruleId
            ? db.prepare("SELECT * FROM host_automation_run WHERE rule_id=? ORDER BY started_at DESC LIMIT ?").all(ruleId, limit)
            : db.prepare("SELECT * FROM host_automation_run ORDER BY started_at DESC LIMIT ?").all(limit);
        return rows.map(runRow);
    }
    function runGet(id) {
        const row = db.prepare("SELECT * FROM host_automation_run WHERE id=?").get(String(id || ""));
        return row ? runRow(row) : null;
    }
    function stats() {
        return computeStats({ db, now: nowFn, config, hasDomain });
    }
    async function tick() {
        if (ticking)
            return;
        ticking = true;
        try {
            const at = nowFn();
            const userDue = db
                .prepare("SELECT * FROM host_automation_rule WHERE deleted_at IS NULL AND enabled=1 AND exec_mode='action' AND next_run_at IS NOT NULL AND next_run_at<=? ORDER BY next_run_at ASC LIMIT 3")
                .all(at).map((row) => ruleRow(row));
            // 内置规则只在内存里：同一 tick 里与用户规则按下次时间合流，再取前 3 条。
            const builtinDue = registry
                .dueRules(at, 3)
                .filter((rule) => builtinSchedulable(rule, hasDomain));
            const runnable = [...userDue, ...builtinDue]
                .sort((a, b) => Number(a.nextRunAt) - Number(b.nextRunAt))
                .slice(0, 3);
            for (const rule of runnable)
                await actionExecutor.execute(rule, "schedule", { at });
        }
        finally {
            ticking = false;
        }
    }
    function onEvent(event) {
        if (!plainObject(event) || !event.domainId || !event.event)
            return;
        const rows = db
            .prepare("SELECT * FROM host_automation_rule WHERE deleted_at IS NULL AND enabled=1 AND trigger_type='event' LIMIT 200")
            .all();
        for (const row of rows) {
            const rule = ruleRow(row);
            if (rule.triggerConfig.domainId === event.domainId && rule.triggerConfig.event === event.event) {
                void actionExecutor.execute(rule, "event", event.data || {});
            }
        }
        // 事件触发的内置规则：定义在内存，域与事件名已在注册时校验过订阅声明。
        for (const rule of registry.eventRules(String(event.domainId), String(event.event))) {
            if (!builtinSchedulable(rule, hasDomain))
                continue;
            void actionExecutor.execute(rule, "event", event.data || {});
        }
    }
    function start() {
        if (timer)
            return;
        timer = setInterval(() => void tick(), 30000);
        if (typeof timer.unref === "function")
            timer.unref();
    }
    function stop() {
        if (timer)
            clearInterval(timer);
        timer = null;
    }
    function exportData() {
        return {
            // 内置规则的定义属于插件代码，不进备份；只导出用户覆盖（启用状态与参数）。
            rules: listRules()
                .filter((rule) => rule.origin !== "plugin")
                .map((rule) => {
                // 宿主任务 id 只在本机有效，导出时去掉，导入时按表单重建。
                const { scheduleId, lastRun, rev, ...rest } = rule;
                return rest;
            }),
            builtin: exportBuiltinOverrides(db),
        };
    }
    async function importData(payload) {
        let data = payload;
        if (typeof payload === "string") {
            try {
                data = JSON.parse(payload);
            }
            catch {
                return { ok: false, imported: 0, skipped: 0, failed: 0, message: "备份内容不是合法 JSON" };
            }
        }
        const rules = data && Array.isArray(data.rules) ? data.rules : [];
        // 内置规则的覆盖先应用（插件没装时记成待生效，装回来再落地）。
        // 内置规则的定义不进备份，只恢复用户的启停与参数覆盖（本机偏好）。
        const builtinApplied = data && data.builtin !== undefined ? importBuiltinOverrides(db, data.builtin) : 0;
        let imported = 0;
        let skipped = 0;
        let failed = 0;
        for (const item of rules.slice(0, 500)) {
            // 老备份里若混进内置规则的定义，直接跳过：它以插件代码为准。
            if (item && item.origin === "plugin") {
                skipped += 1;
                continue;
            }
            if (!item || !item.id || getRule(item.id)) {
                skipped += 1;
                continue;
            }
            try {
                // AI 规则会在这里重新向宿主登记一次任务（宿主任务 id 不可迁移）。
                await createRule(item);
                imported += 1;
            }
            catch (error) {
                failed += 1;
                log("导入规则失败 " + item.id + "：" + (error && error.message));
            }
        }
        return {
            ok: failed === 0,
            imported,
            skipped,
            failed,
            builtinApplied,
            message: failed ? failed + " 条规则导入失败" : "",
        };
    }
    function registerBuiltin(input) {
        const out = registerBuiltinRules({
            db,
            domainId: input.domainId,
            domainVersion: input.domainVersion,
            decls: input.decls,
            subscriptionAction: input.subscriptionAction,
            log,
            now: nowFn,
        });
        // 用户覆盖（启停/参数）在注册时已按本机偏好套用，这里无需二次落地。
        if (out.registered.length)
            log("内置自动化规则已注册", input.domainId, out.registered.join(","));
        if (out.paused.length)
            log("内置自动化规则声明已消失，已停用", input.domainId, out.paused.join(","));
        return out;
    }
    function unregisterBuiltin(domainId) {
        unregisterBuiltinRules(db, domainId);
    }
    return {
        config,
        saveConfig,
        registerBuiltin,
        unregisterBuiltin,
        builtinCount: (domainId) => countBuiltinRules(db, domainId),
        getRule,
        listRules,
        createRule,
        updateRule,
        deleteRule,
        runRule,
        runList,
        runGet,
        stats,
        tick,
        onEvent,
        start,
        stop,
        exportData,
        importData,
        listRulesLive: () => agentRules.listRulesLive(),
        agentStatus: () => agentRules.agentStatus(),
        agentHistory: (scheduleId, limit, before) => agentRules.agentHistory(scheduleId, limit, before),
    };
}
export function computeStats(input) {
    const { db, now, config, hasDomain } = input;
    const builtinAll = registry.listRules();
    const total = db.prepare("SELECT COUNT(*) AS n FROM host_automation_rule WHERE deleted_at IS NULL").get().n + builtinAll.length;
    const enabled = db.prepare("SELECT COUNT(*) AS n FROM host_automation_rule WHERE deleted_at IS NULL AND enabled=1").get().n +
        builtinAll.filter((rule) => rule.enabled).length;
    const today = now() - 86400000;
    const runs = db.prepare("SELECT status, COUNT(*) AS n FROM host_automation_run WHERE started_at>=? GROUP BY status").all(today);
    const map = {};
    for (const row of runs)
        map[row.status] = row.n;
    const cfg = config();
    // 用户规则里引用了白名单外的 action：页面要提示「有规则已失效」。
    const stale = db
        .prepare("SELECT action_name FROM host_automation_rule WHERE deleted_at IS NULL AND exec_mode='action'")
        .all()
        .filter((row) => checkAction(row.action_name, cfg.allowedActions)).length;
    const agentRuleCount = db
        .prepare("SELECT COUNT(*) AS n FROM host_automation_rule WHERE deleted_at IS NULL AND exec_mode='agent'")
        .get().n;
    const agentEnabled = db
        .prepare("SELECT COUNT(*) AS n FROM host_automation_rule WHERE deleted_at IS NULL AND exec_mode='agent' AND enabled=1")
        .get().n;
    const userRules = db
        .prepare("SELECT COUNT(*) AS n FROM host_automation_rule WHERE deleted_at IS NULL AND origin='user'")
        .get().n;
    let builtinEnabled = 0;
    let builtinDisabled = 0;
    let builtinStale = 0;
    let builtinUninstalled = 0;
    for (const rule of builtinAll) {
        const state = builtinStateOf(rule, hasDomain);
        if (state === "stale")
            builtinStale += 1;
        else if (state === "uninstalled")
            builtinUninstalled += 1;
        else if (rule.enabled)
            builtinEnabled += 1;
        else
            builtinDisabled += 1;
    }
    return {
        total,
        enabled,
        today: map,
        config: cfg,
        staleCount: stale,
        agentRules: agentRuleCount,
        agentEnabled,
        userRules,
        builtinRules: builtinAll.length,
        builtinEnabled,
        builtinDisabled,
        builtinStale,
        builtinUninstalled,
    };
}
