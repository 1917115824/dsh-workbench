/**
 * dsh-workbench：个人工作台 DSH 宿主插件。
 *
 * 只负责平台能力：本地 SQLite、账号/同步、HTTP 桥、SSE、Workbench 工具、
 * 业务域注册中心。任务/标签/站点是独立的 DSH 插件，通过 ctx.workbench
 * 注册自己的 action 与视图，宿主不 import 它们。
 *
 * 契约要点（已验证）：named export name/inject/apply；绝不 default export
 * （cordis-plugin-loader unwrapExports 优先取 exports.default，裸函数会丢具名 inject）。
 */
import { homedir } from "node:os";
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { createMetaHandle, metaSet, openDb, setSyncStateText } from "./core/index.js";
import { parseDomainRoles } from "./sdk/index.js";
import { createSessionRoles } from "./session/roles.js";
import { ensureRolesSyncTable, rolesBackupDomain, rolesSyncDomain, seedRolesSync } from "./infra/roles/sync.js";
import { SyncClock, syncModeOf, } from "./sync/sync.js";
import { AuditLog } from "./infra/audit.js";
import { createGuardedDb } from "./infra/db-guard/index.js";
import { createMigrationGuard } from "./infra/migration/guard.js";
import { createActions } from "./actions/actions.js";
import { createAutomation, registerAutomationActions } from "./infra/automation/index.js";
import { createEventQueue } from "./infra/event-queue.js";
import { CONFIG_CHANGED_TYPE, HOST_EVENT_DECLS, HOST_READY_TYPE, configChangedDecl } from "./infra/host-events-decl.js";
import { createConfigCenter } from "./config/config-center.js";
import { hostConfigBackupDomain, hostConfigSyncDomain, migrateLegacyForDomain } from "./config/config-host-domain.js";
import { createHostResources } from "./resources/service.js";
import { createHostConfigActions } from "./config/host-config-actions.js";
import { createHostReady } from "./infra/host-ready.js";
import { createAgentRun } from "./actions/agent-run.js";
import { installNetwork } from "./infra/network.js";
import { persistentTableNames } from "./infra/data/persistence.js";
import { createSyncScheduler } from "./infra/sync/schedule.js";
import { cloudSyncSchedule } from "./actions/backup-schemes.js";
import { clearDatabase, clearHostFiles } from "./infra/data-clear.js";
import { createSearch } from "./infra/search.js";
import { FALLBACK_CATEGORY_ID, resolveCategory } from "./infra/categories.js";
import { applyCloudConfigPatch, cloudConfigFingerprint, cloudConfigStamp, cloudUrlForConfig, credsForConfig, loadCloudConfig, publicCloudConfig, resetCloudSync, saveCloudConfig, } from "./infra/cloud-config.js";
export const name = "dsh-workbench";
export const inject = ["webServer", "tools", "connection"];
/** 本地库与云端配置路径（05 文档约定目录）。 */
const WB_HOME = process.env.WB_HOME ?? join(homedir(), ".dsh", "workbench");
/** 主库文件路径：设备信息卡要报体积，单独存一份避免各处拼字符串。 */
const DB_PATH = join(WB_HOME, "workbench.db");
const CLOUD_DEFAULT = process.env.WB_CLOUD_URL ?? "http://127.0.0.1:8791";
/**
 * 宿主 API 版本：业务插件用它做兼容判断，也是界面与备份 manifest 里显示的版本。
 * 必须与 packages/shell/package.json 的 version 一致（test:ownership-host 会拦）。
 */
export const SHELL_VERSION = "0.36.1";
const DOMAIN_ID_RE = /^[a-z][a-z0-9_-]{2,63}$/;
const ACTION_RE = /^[a-z][a-z0-9_-]*(?:\.[a-z][a-z0-9_-]*)+$/i;
/** 就绪时序的环境变量覆盖：测试用它把窗口压到毫秒级，正式运行走默认值。 */
function envMs(name, fallback) {
    const n = Number(process.env[name]);
    return Number.isFinite(n) && n >= 0 ? n : fallback;
}
function loadCreds() {
    try {
        const creds = JSON.parse(readFileSync(join(WB_HOME, "cloud-creds.json"), "utf8"));
        if (![creds?.accessToken, creds?.userId, creds?.deviceId].every(v => typeof v === "string" && v.trim()))
            return null;
        return creds;
    }
    catch {
        return null;
    }
}
function saveCreds(creds) {
    mkdirSync(WB_HOME, { recursive: true });
    if (creds) {
        writeFileSync(join(WB_HOME, "cloud-creds.json"), JSON.stringify(creds), { mode: 0o600 });
    }
    else if (existsSync(join(WB_HOME, "cloud-creds.json"))) {
        rmSync(join(WB_HOME, "cloud-creds.json"));
    }
}
export function apply(ctx) {
    // 云端类型先于同步：私人云端用配置里的密钥合成凭据，共享云端沿用登录令牌。
    const sharedCreds = loadCreds();
    const initialConfig = loadCloudConfig(WB_HOME, CLOUD_DEFAULT, sharedCreds);
    // 打开库时宿主自己的 logger 还没构造好（log 依赖 emit 事件链），迁移日志先攒着，log 就绪后一次性吐出。
    const bootLogs = [];
    const state = {
        db: openDb(DB_PATH, SHELL_VERSION, (message) => bootLogs.push(message)),
        creds: credsForConfig(initialConfig, sharedCreds),
        cloudUrl: cloudUrlForConfig(initialConfig),
        cloudConfig: initialConfig,
    };
    // 云端配置可能被命令行或另一个进程改写，用文件时间戳判断内存副本是否过期。
    let cloudConfigStampValue = cloudConfigStamp(WB_HOME);
    /** 业务域 setup.cloud 的原始请求入口；network 安装完成后才有值。 */
    let cloudRequestHolder = null;
    const subscribers = new Set();
    const domains = new Map();
    const clock = new SyncClock();
    // 迁移守卫：每个业务域的 setup 单事务执行，失败整域回滚；最近一次结果写进宿主 meta 供界面读取。
    // 只包单域、不跨域——一个域迁移失败不能把已经成功的域也回滚掉。
    const migrationGuard = createMigrationGuard({
        db: state.db,
        dir: WB_HOME,
        log: (...args) => bootLogs.push(args.map(String).join(" ")),
        onRecord: (record) => {
            try {
                metaSet(state.db, "wb-shell", "migration:" + record.domain, JSON.stringify(record));
            }
            catch (e) {
                bootLogs.push("迁移结果持久化失败 " + record.domain + " " + String(e));
            }
        },
    });
    const eventListeners = new Map();
    const emit = (event, data) => {
        for (const s of subscribers) {
            try {
                s(event, data);
            }
            catch {
                /* 单个订阅者断开不影响其他订阅者 */
            }
        }
        for (const key of [event, "*"]) {
            const set = eventListeners.get(key);
            if (!set)
                continue;
            for (const listener of set) {
                try {
                    listener(data);
                }
                catch {
                    /* 单个插件监听器出错不影响其它监听器 */
                }
            }
        }
    };
    // 角色目录要上云：业务表 user_role 没有时间戳，先补齐承载时间戳的镜像表。
    ensureRolesSyncTable(state.db);
    const seededRoles = seedRolesSync(state.db, () => clock.now());
    const sessionRoles = createSessionRoles(state.db, domains, emit, () => clock.now());
    ctx.on?.("agent/inbox/claimed", sessionRoles.claim);
    ctx.on?.("agent/inbox/discarded", sessionRoles.discard);
    const log = (...args) => console.warn("[dsh-workbench]", ...args);
    if (seededRoles > 0)
        log("已补齐用户角色同步镜像 " + seededRoles + " 行");
    for (const message of bootLogs.splice(0))
        log(message);
    // ── 跨域搜索：插件注册 provider，宿主只聚合，不读业务表 ──
    const searchProviders = new Map();
    function registerSearchProvider(provider) {
        const id = String(provider?.domainId || "");
        if (!id || typeof provider.search !== "function") {
            log("registerSearchProvider 参数不合法", provider);
            return () => { };
        }
        searchProviders.set(id, provider);
        return () => {
            if (searchProviders.get(id) === provider)
                searchProviders.delete(id);
        };
    }
    const search = createSearch(searchProviders, (...args) => log(...args));
    // 审计日志：本机行为账本；表初始化与过期清理失败都不应影响宿主启动。
    const audit = new AuditLog(state.db, () => clock.now());
    try {
        audit.ensureSchema();
        audit.prune();
    }
    catch (e) {
        log("审计日志初始化失败", e);
    }
    function publicInfo(rec) {
        return {
            id: rec.def.id,
            title: rec.def.title,
            category: rec.category,
            description: rec.def.description,
            version: rec.def.version,
            enabled: rec.error === null,
            error: rec.error,
            // tables 保持「表名数组」这个老口径；声明对象形式统一在 tableDefs 里给出。
            tables: (rec.def.tables ?? []).map((t) => (typeof t === "string" ? t : t?.name)).filter(Boolean),
            tableDefs: (rec.def.tables ?? [])
                .map((t) => (typeof t === "string" ? { name: t } : t))
                .filter((t) => t && t.name),
            views: rec.def.views ?? [],
            slots: rec.def.slots ?? [],
            slotHosts: rec.def.slotHosts ?? [],
            sync: {
                // 回退口径同样只认持久表：临时表/未声明表不在这里冒充成待同步表。
                // mode 是从策略 kind 派生的兼容值（whole→tree，其余→row），声明侧以 strategy 为准。
                tables: rec.def.sync?.tables?.map((t) => ({ name: t.name, mode: syncModeOf(t) })) ??
                    [...persistentTableNames(rec.def.tables)].map((name) => ({ name, mode: "row" })),
            },
            backup: {
                export: typeof rec.def.exportData === "function",
                import: typeof rec.def.importData === "function",
            },
            // 迁移失败/成功的最近一次结果：插件页与插件列表据此显示原因、给「重试」入口。
            migration: migrationGuard.status(rec.def.id),
            // 配置已被宿主接管：客户端据此隐藏插件自带的配置视图（宿主配置页统一渲染）。
            hostConfig: configCenter.has(rec.def.id)
                ? {
                    declared: true,
                    groups: (configCenter.decl(rec.def.id)?.groups ?? []).length,
                    items: (configCenter.decl(rec.def.id)?.items ?? []).length,
                    localOnly: configCenter.decl(rec.def.id)?.localOnly === true,
                }
                : undefined,
        };
    }
    // host.agentRun 要用 DSH 的会话服务，但服务是在后面 installService 才拿到的：
    // 这里先给一个可写的持有者，action 定义通过闭包读它，拿到服务前后都能工作。
    const sessionScope = { value: null };
    const agentRun = createAgentRun({ getSessionController: () => sessionScope.value });
    // 队列实例要在 createActions 之后才建（分发要用固定 plugin 来源的 invoke）：
    // 先给 action 层一个可写持有者，「事件队列」页读授权清单与重投都从这里取。
    const queueRef = { value: null };
    // ── 自动化──
    // 引擎与 19 个 automation.* action 都归宿主：action 挂 wb-shell 元 action 表，
    // 页面在宿主客户端（client/automation-page.cjs）。旧的 wb-addon-automation 插件
    // 若仍安装，下面 startAutomation 会做双跑防护，只让其中一份引擎运行。
    const invokeRef = {
        value: async () => {
            throw new Error("自动化引擎在 action 分发就绪前被调用");
        },
    };
    const getSchedule = () => {
        try {
            const svc = typeof ctx.get === "function" ? ctx.get("schedule", false) : null;
            return svc && typeof svc.create === "function" ? svc : null;
        }
        catch {
            return null;
        }
    };
    const automation = createAutomation({
        db: state.db,
        invoke: (name, args) => invokeRef.value(name, args ?? {}, "plugin"),
        log,
        getSchedule,
        now: () => clock.now(),
        // 内置规则的调度状态依赖「域是否仍安装」；卸载后立刻停跑。
        hasDomain: (id) => domains.has(id),
        // 内置规则豁免白名单，调用另留一条可读日志（正式审计由 invoke 统一记）。
        audit: (entry) => log("[automation]", entry.domain, entry.action, entry.ok ? "ok" : "failed", entry.error || ""),
    });
    /** automation.* 的 DomainActionDef：先收集，再随 createActions 一起进 META_ACTIONS。 */
    const automationDefs = new Map();
    registerAutomationActions({
        action: (actionName, def) => automationDefs.set(actionName, def),
        call: (actionName, args) => invokeRef.value(actionName, args ?? {}, "plugin"),
        db: state.db,
        shellVersion: SHELL_VERSION,
    }, automation);
    // 同步调度器在 installNetwork 之后才建，这里先留可替换的接线点：
    // 配置保存、登录登出、云端切换、宿主就绪都通过它们触发重排或补同步。
    let reconfigureSyncSchedule = () => { };
    let hostReadyScheduleHook = null;
    // 统一配置中心：各业务域只声明 schema，方案与覆盖项由宿主集中存 host_config_scheme。
    // 必须先于 createActions 建好，wb.configCenter* 这组元 action 要把它一起带进分发表。
    const configCenter = createConfigCenter({ db: state.db, log });
    // 资源库是宿主内置能力（与事件队列、自动化同类）：表、action、同步伪域与内容出口
    // 都在 resources/service.ts 里装配，不再作为子插件安装。
    const resources = createHostResources({
        db: state.db,
        now: () => clock.now(),
        log,
        emit,
        configValues: () => configCenter.values("wb-shell-resources"),
        cloud: () => {
            const mode = (state.cloudConfig && state.cloudConfig.mode) || "none";
            return {
                available: () => mode !== "none" && !!state.cloudUrl && !!(state.creds && state.creds.accessToken),
                mode: () => mode,
                baseUrl: () => state.cloudUrl || "",
                fetch: (path, init) => {
                    if (typeof path !== "string" || !path.startsWith("/v1/"))
                        return Promise.reject(new Error("只允许 /v1/ 路径"));
                    if (!cloudRequestHolder)
                        return Promise.reject(new Error("云端请求尚未就绪"));
                    return cloudRequestHolder(path, init);
                },
            };
        },
    });
    configCenter.register("wb-shell-resources", resources.configDecl());
    resources.ensure();
    const { invoke, actionNames, installTool, schemaSnapshot } = createActions({
        domains,
        SHELL_VERSION,
        publicInfo,
        audit,
        clock,
        emit,
        db: state.db,
        search,
        sessionRoles,
        extraMetaActions: [
            ["host.agentRun", agentRun],
            ...automationDefs.entries(),
            ...resources.actions.entries(),
            ...createHostConfigActions(configCenter).entries(),
        ],
        builtinAutomations: (domainId) => automation.builtinCount(domainId),
        onHostPreferencesChanged: () => reconfigureSyncSchedule(),
        queueRef,
    });
    invokeRef.value = invoke;
    // 宿主事件队列：push 写库即返回，订阅方的消费 action 由后台 drain 异步分发。
    // 必须在 createActions 之后建，因为分发要用它固定 plugin 来源的 invoke。
    const eventQueue = createEventQueue({
        db: state.db,
        invoke,
        log,
        // 定向投递只按「已安装的域 + 它的 onEvent 入口」投，未安装的直接跳过（不落死信）。
        hasDomain: (id) => domains.has(id),
        resolveOnEvent: (id) => {
            const rec = domains.get(id);
            if (!rec)
                return null;
            const hit = [...rec.actions.keys()].find((name) => name.endsWith(".onEvent"));
            return hit ? { domain: id, action: hit } : null;
        },
        // 订阅查询 action 的授权边界与 onEvent 一致：必须是本域已注册、origins 恰好 ["plugin"]。
        resolveAction: (id, action) => domains.get(id)?.actions.get(action) ?? null,
    });
    queueRef.value = eventQueue;
    /** 宿主的事件声明：配置变更的收件人白名单跟着「已声明配置的域」走，不硬编码插件 id。 */
    const hostEventDecls = () => [...HOST_EVENT_DECLS, configChangedDecl(configCenter.domains())];
    // 配置变更只投给被改的那个域：持久化进事件队列，插件重启或迟投也能补上。
    configCenter.setNotify((domain, change) => {
        const payload = {
            domain,
            reason: change.reason,
            itemKeys: change.itemKeys,
            activeSchemeId: configCenter.activeScheme(domain)?.id ?? null,
            activeSchemeName: configCenter.activeScheme(domain)?.name ?? null,
            at: clock.now(),
        };
        try {
            eventQueue.push(CONFIG_CHANGED_TYPE, payload, "host", hostEventDecls(), { targets: [domain] });
        }
        catch (error) {
            // 该域没有 onEvent 入口时整条事件被拒，配置本身已经保存成功，不能因此回滚。
            log("[config] 配置变更事件未能投递", domain, (error && error.message) || error);
        }
    });
    const hostEvents = {
        // 宿主也是发布方：类型必须先在 HOST_EVENT_DECLS 里声明，否则直接报错，
        // 避免「宿主发了、页面的授权清单里却查不到」这种漂移。
        push: (type, payload, options) => eventQueue.push(type, payload, "host", hostEventDecls(), options),
        stats: () => eventQueue.stats(),
    };
    // 「系统就绪」广播：静默窗口等这批插件注册完、异步 setup 落定，兜底窗口防止坏插件拖住。
    // 时间窗可被环境变量压小，仅用于测试；正式运行用默认值。
    const hostReady = createHostReady({
        domainIds: () => [...domains.keys()],
        version: SHELL_VERSION,
        publish: (payload) => {
            eventQueue.push(HOST_READY_TYPE, payload, "host", HOST_EVENT_DECLS);
            // 就绪后再补一轮同步：只在这里触发一次，调度器内部做幂等。
            try {
                hostReadyScheduleHook?.();
            }
            catch (error) {
                log("启动补同步触发失败", error);
            }
        },
        quietMs: envMs("WB_HOST_READY_QUIET_MS", 1500),
        fallbackMs: envMs("WB_HOST_READY_FALLBACK_MS", 8000),
        log,
    });
    /**
     * 在一个事务里跑业务域 setup（结构迁移都发生在这一步）。
     * - 同步失败：整域回滚、rec.error 记原因，异常不外抛——其它域照常启动。
     * - 异步 setup：同步段在事务内提交；异步段失败只补记状态，明确「已提交的结构无法回滚」。
     */
    function runDomainSetup(rec) {
        const api = rec.setupApi;
        if (!api)
            return;
        rec.error = null;
        try {
            const result = migrationGuard.run(rec.def.id, "setup", () => rec.def.setup?.(api));
            if (result && typeof result.then === "function") {
                // 异步 setup 也是「还没装完」：就绪窗口要等它落定，兜底窗口照旧计时。
                hostReady.setupStarted();
                void result
                    .then((dispose) => {
                    if (typeof dispose === "function")
                        rec.dispose = dispose;
                    hostReady.setupSettled();
                    emit("domains-changed", listDomains());
                })
                    .catch((e) => {
                    rec.error = String((e && e.message) || e);
                    migrationGuard.recordFailure(rec.def.id, "setup-async", e);
                    log("业务域异步初始化失败", rec.def.id, e);
                    hostReady.setupSettled();
                    emit("domains-changed", listDomains());
                });
            }
            else if (typeof result === "function") {
                rec.dispose = result;
            }
        }
        catch (e) {
            rec.error = String((e && e.message) || e);
            log("业务域初始化失败（本域迁移已回滚）", rec.def.id, e);
        }
    }
    function registerAction(rec, action, def) {
        if (!ACTION_RE.test(action)) {
            throw new Error("非法 action 名（应形如 tasks.list）：" + action);
        }
        rec.actions.set(action, def);
    }
    function registerDomain(def) {
        const domainId = String((def && def.id) || "");
        if (!def || !DOMAIN_ID_RE.test(domainId)) {
            log("registerDomain 非法 id", def && def.id);
            return () => { };
        }
        // 业务域 id 一律 wb-addon-<name>：声明含糊会让 action 归属、插槽归属与跨插件探测都失去锚点，
        // 因此显式告警一次；但保持原有的静默忽略行为（返回 noop），不打断插件加载。
        if (!domainId.startsWith("wb-addon-")) {
            log("registerDomain 非法 id（业务域 id 必须以 wb-addon- 开头）", domainId);
            return () => { };
        }
        if (domains.has(def.id)) {
            log("业务域已注册，忽略重复注册", def.id);
            return () => { };
        }
        // 栏目只做归组：未声明 / 空串 / 未知 id 落兜底栏目并打一条日志，不阻断注册。
        const category = resolveCategory(def.category);
        if (category.status === "missing") {
            log("业务域未声明首页栏目，已归入兜底栏目", def.id, FALLBACK_CATEGORY_ID);
        }
        else if (category.status === "unknown") {
            log("业务域声明了未知栏目 id，已归入兜底栏目", def.id, category.declared, "→", FALLBACK_CATEGORY_ID);
        }
        def = { ...def, roles: parseDomainRoles(def.id, def.roles) };
        const rec = { def, category: category.id, actions: new Map(), hooks: new Map(), error: null, dispose: null, migration: null };
        domains.set(def.id, rec);
        // 有域注册就把就绪窗口往后推：连续注册的插件算一批，晚到的也能等上。
        hostReady.touch();
        // 静态订阅数组已整体移除（破坏性变更，无兼容期）：声明即报错，避免插件误以为还在生效。
        if (def.events?.subscriptions !== undefined) {
            throw new Error("DomainDef.events.subscriptions 已移除（破坏性变更，无兼容期）：" +
                def.id +
                " 请改用 DomainDef.events.subscriptionAction 声明订阅查询 action");
        }
        // 声明即登记：定向类型从这里能被认出（定向投递白名单与观测面回传 mode/targets 都要用）。
        eventQueue.declare(def.id, def.events?.publishes);
        // 订阅改成运行时查询：登记本域的订阅查询入口，drain 时每轮问一次。
        eventQueue.declareSubscriptionQuery(def.id, def.events?.subscriptionAction);
        // 统一配置：声明即登记。旧 `<domain>_config_scheme` 表里的方案先幂等搬进 host_config_scheme，
        // 插件在 setup 里读 api.config.values() 就能直接看到升级前的配置。
        if (def.config) {
            try {
                configCenter.register(def.id, def.config);
                migrateLegacyForDomain(configCenter, state.db, def.id);
            }
            catch (e) {
                // 声明写错只废掉这个域的配置能力，不影响插件其它功能（与内置规则的处置一致）。
                log("业务域配置声明注册失败（该域配置页不可用）：", def.id, (e && e.message) || e);
            }
        }
        // 声明即授权：内置自动化规则在这里落成可调度规则。校验失败的声明整条拒绝且不落库，
        // 域本身继续注册——坏规则不该让整个插件不可用。
        if (Array.isArray(def.automations) && def.automations.length) {
            try {
                automation.registerBuiltin({
                    domainId: def.id,
                    domainVersion: def.version,
                    decls: def.automations,
                    subscriptionAction: def.events?.subscriptionAction,
                });
            }
            catch (e) {
                log("内置自动化规则注册失败（该域声明的规则未生效）：", def.id, (e && e.message) || e);
            }
        }
        const setupApi = {
            addon: { id: def.id, version: def.version, dir: "" },
            // 插件拿到的不是裸句柄：内层按 tables / sharedTables 白名单过滤跨域读写（db-guard），
            // 外层是迁移守卫——破坏性 SQL 首次出现前留快照，事务内的 VACUUM INTO 改写为 serialize。
            db: migrationGuard.wrap(def.id, createGuardedDb(state.db, def, { audit, actor: "plugin" })),
            shellVersion: SHELL_VERSION,
            hasDomain: (id) => domains.has(id),
            hasAddon: (id) => domains.has(id),
            config: configCenter.api(def.id),
            // meta 句柄的 domain 在这里固化成完整包名：插件拿到句柄也改不了归属，跨域读写结构上不可能。
            meta: createMetaHandle(state.db, def.id),
            action: (name, actionDef) => registerAction(rec, name, actionDef),
            tool: (name, actionDef) => registerAction(rec, name, actionDef),
            call: (action, args) => invoke(action, args ?? {}, "plugin"),
            on: (event, listener) => {
                const key = String(event || "*");
                let set = eventListeners.get(key);
                if (!set) {
                    set = new Set();
                    eventListeners.set(key, set);
                }
                set.add(listener);
                return () => {
                    set.delete(listener);
                };
            },
            registerHook: (name, handler) => {
                if (!/^[a-z][a-z0-9_-]{1,40}$/.test(String(name || ""))) {
                    throw new Error("非法 hook 名（小写字母开头，允许数字/_/-）：" + name);
                }
                rec.hooks.set(String(name), handler);
            },
            registerSearchProvider,
            emit: (event, data) => emit("domain-event", { domainId: def.id, event, data: data ?? null }),
            events: {
                // 发布以 DomainDef.events.publishes 为授权清单：没声明直接报错。
                // 订阅不走 setup：订阅集合由 DomainDef.events.subscriptionAction 在每轮 drain 时回答，
                // 宿主统一投到本域唯一的 `<前缀>.onEvent`，插件按事件的 type 自己分派。
                push: (type, payload, options) => eventQueue.push(type, payload, def.id, def.events?.publishes, options),
                stats: () => eventQueue.stats(),
            },
            now: () => clock.now(),
            markSyncDirty: (table) => {
                if (table)
                    setSyncStateText(state.db, "dirty:" + def.id + ":" + table, String(clock.now()));
            },
            log: (...args) => log("[" + def.id + "]", ...args),
            cloud: {
                available: () => state.cloudConfig.mode !== "none" && Boolean(state.cloudUrl) && Boolean(state.creds?.accessToken),
                mode: () => state.cloudConfig.mode,
                baseUrl: () => state.cloudUrl,
                fetch: (path, init) => {
                    if (!path.startsWith("/v1/"))
                        return Promise.reject(new Error("cloud.fetch 只接受 /v1/ 开头的路径"));
                    if (!cloudRequestHolder)
                        return Promise.reject(new Error("云端请求尚未就绪"));
                    return cloudRequestHolder(path, init);
                },
            },
        };
        // 「重试」要能重跑同一个 setup，但不重复注册 action / 配置，所以把上下文留在 rec 上。
        rec.setupApi = setupApi;
        runDomainSetup(rec);
        emit("domains-changed", listDomains());
        return () => {
            const live = domains.get(def.id);
            if (live !== rec)
                return;
            try {
                rec.dispose?.();
            }
            catch (e) {
                log("业务域清理失败", def.id, e);
            }
            // 内置规则随域卸载停调度（行保留，重装后同 key 幂等接回）。
            automation.unregisterBuiltin(def.id);
            domains.delete(def.id);
            emit("domains-changed", listDomains());
        };
    }
    function listDomains() {
        return [...domains.values()].map(publicInfo);
    }
    function backupDomains() {
        const out = [...domains.values()].map((rec) => ({
            def: rec.def,
            enabled: rec.error === null,
            error: rec.error,
        }));
        // 自动化内化后不再有独立域，但规则要跟着备份走：补一个宿主内置的导出模块。
        // 模块 id 用 wb-shell（与宿主元 action 域名一致）；旧备份里的 wb-addon-automation
        // 模块在导入侧按别名映射到这里，规则不会丢。
        out.push({
            def: automationBackupDomain(),
            enabled: true,
            error: null,
        });
        // 统一配置方案同样跟着备份走：宿主平台表不属于任何业务域，只能由宿主自己补模块。
        out.push({
            def: hostConfigBackupDomain(state.db, configCenter),
            enabled: true,
            error: null,
        });
        // 用户角色目录也是宿主平台表：跟着备份走，session 里选中的角色仍留本机。
        out.push({
            def: rolesBackupDomain(state.db, () => clock.now()),
            enabled: true,
            error: null,
        });
        // 资源库同样是宿主内置伪域：目录树与元数据随备份走，字节不进备份。
        out.push({
            def: resources.backupDomain(),
            enabled: true,
            error: null,
        });
        return out;
    }
    /** 宿主内置「自动化」备份模块：只导出规则，运行记录留在本机。 */
    function automationBackupDomain() {
        return {
            id: "wb-shell",
            title: "自动化",
            description: "定时、域事件或手动触发白名单 action；规则随备份迁移，运行记录只在本机",
            version: SHELL_VERSION,
            category: "auto",
            // 按表备份后重新定口径：规则与内置覆盖进备份（持久），运行记录只在本机（临时）。
            tables: [
                { name: "host_automation_rule", persistence: "persistent", backupKey: "rules", label: "自动化规则" },
                { name: "host_automation_run", persistence: "ephemeral", label: "自动化运行记录" },
                { name: "host_automation_meta", persistence: "persistent", backupKey: "builtin", label: "自动化设置" },
            ],
            sync: { tables: [] },
            exportData: () => automation.exportData(),
            importData: (payload) => automation.importData(payload),
        };
    }
    const host = {
        db: state.db,
        shellVersion: SHELL_VERSION,
        registerDomain,
        bindMessageRole: sessionRoles.bindMessageRole,
        hasDomain: (id) => domains.has(id),
        listDomains,
        call: (action, args) => invoke(action, args ?? {}, "plugin"),
        invoke: (action, args, _origin) => invoke(action, args ?? {}, "plugin"),
        on: (event, listener) => {
            const key = String(event || "*");
            let set = eventListeners.get(key);
            if (!set) {
                set = new Set();
                eventListeners.set(key, set);
            }
            set.add(listener);
            return () => {
                set.delete(listener);
            };
        },
        registerSearchProvider,
        actionNames,
        emit,
        events: hostEvents,
        log,
    };
    ctx.provide?.("workbench", host);
    eventQueue.start();
    ctx.effect?.(() => () => eventQueue.stop(), "wb-event-queue");
    ctx.effect?.(() => () => hostReady.stop(), "wb-host-ready");
    // 自动化的域事件触发：监听宿主统一 domain-event（{domainId,event,data}），
    // 与插件版 api.on("domain-event") 等价；监听器出错不影响其它监听器。
    {
        const key = "domain-event";
        let set = eventListeners.get(key);
        if (!set) {
            set = new Set();
            eventListeners.set(key, set);
        }
        set.add((data) => {
            try {
                automation.onEvent(data);
            }
            catch (e) {
                log("自动化事件触发失败", e);
            }
        });
    }
    // 引擎启动 + 共存检查：业务插件是在宿主 apply 之后才注册域的，所以延迟一拍再确认
    // 旧插件是否仍安装。两套自动化现在各用各的 action 名（host.automation.* 对 automation.*）
    // 与各自的表（host_automation_* 对 automation_*），可以同时运行，不再互相停引擎。
    automation.start();
    ctx.effect?.(() => () => automation.stop(), "wb-automation");
    {
        const timer = setTimeout(() => {
            if (domains.has("wb-addon-automation")) {
                log("检测到同时安装了自动化插件（wb-addon-automation 域）：两套自动化共存，" +
                    "插件规则由插件引擎执行、宿主规则由宿主引擎执行，各自只读写自己的表");
                return;
            }
            log("automation 已内化为宿主能力", SHELL_VERSION);
        }, 4000);
        if (typeof timer.unref === "function")
            timer.unref();
    }
    // ── 会话角色：按当前轮次组装系统提示 ──
    const trackOn = (scope, dispose) => {
        if (typeof dispose === "function" && typeof scope.effect === "function")
            scope.effect(() => dispose);
    };
    const installService = (deps, fn) => {
        if (typeof ctx.inject === "function") {
            try {
                ctx.inject(deps, fn);
                return;
            }
            catch (e) {
                log("注入服务失败", deps.join(","), e);
            }
        }
        try {
            fn(ctx);
        }
        catch (e) {
            log("安装会话服务失败", deps.join(","), e);
        }
    };
    // 「新建 agent 会话」用的会话控制器：宿主没加载时为 null，action 调用会给明确报错。
    installService(["sessionController"], (scope) => {
        const controller = scope.sessionController;
        sessionScope.value = controller && typeof controller.create === "function" ? controller : null;
    });
    installService(["systemPrompt"], (scope) => {
        const sp = scope.systemPrompt;
        if (!sp || typeof sp.section !== "function")
            return;
        let order = 510;
        try {
            order = sp.getSectionOrder("PLAN_POLICY") + 10;
        }
        catch {
            /* 老版本没有命名 order 时退回 510 */
        }
        const dispose = sp.section({
            name: "workbench:session-role",
            order,
            text: (context) => {
                return sessionRoles.prompt(context?.agent);
            },
        });
        trackOn(scope, dispose);
    });
    // 切换云端后要立刻首轮同步，但 runSync 由 installNetwork 返回，用占位函数打破循环引用。
    let runSyncHolder = null;
    /**
     * 磁盘上的云端配置改过（命令行、真机调试、另一个进程）就重新载入，
     * 避免界面继续按旧的内存副本显示「仅本机」。返回是否发生了变化。
     */
    function reloadCloudConfigFromDisk() {
        const stamp = cloudConfigStamp(WB_HOME);
        if (stamp === cloudConfigStampValue)
            return false;
        cloudConfigStampValue = stamp;
        const next = loadCloudConfig(WB_HOME, CLOUD_DEFAULT, loadCreds());
        if (cloudConfigFingerprint(next) === cloudConfigFingerprint(state.cloudConfig))
            return false;
        state.cloudConfig = next;
        state.cloudUrl = cloudUrlForConfig(next);
        state.creds = credsForConfig(next, loadCreds());
        try {
            resetCloudSync(state.db);
        }
        catch (e) {
            log("重载云端配置后清空同步进度失败", e);
        }
        emit("account-changed", { logged_in: Boolean(state.creds), mode: next.mode });
        reconfigureSyncSchedule();
        log("已重新载入磁盘上的云端配置", next.mode);
        return true;
    }
    /** 应用界面提交的云端配置：保存、重建凭据、目标变化时清空同步进度。 */
    function applyCloudConfig(body) {
        const next = applyCloudConfigPatch(state.cloudConfig, body);
        const changed = cloudConfigFingerprint(next) !== cloudConfigFingerprint(state.cloudConfig);
        saveCloudConfig(WB_HOME, next);
        cloudConfigStampValue = cloudConfigStamp(WB_HOME);
        state.cloudConfig = next;
        state.cloudUrl = cloudUrlForConfig(next);
        state.creds = credsForConfig(next, loadCreds());
        if (changed) {
            try {
                resetCloudSync(state.db);
            }
            catch (e) {
                log("清空同步进度失败", e);
            }
        }
        emit("account-changed", { logged_in: Boolean(state.creds), mode: next.mode });
        reconfigureSyncSchedule();
        if (changed && state.creds && runSyncHolder) {
            void runSyncHolder().catch((e) => log("切换云端后首轮同步失败", e));
        }
        return publicCloudConfig(next);
    }
    /**
     * 清空本机数据：业务表、插件配置、同步游标与云端连接全部重置到初始状态。
     * 只删行不删表，业务域持有的是同一个 DatabaseSync 句柄，清空后仍可继续写入；
     * 云端连接文件删除后回到默认「仅本机」，后台同步循环因 creds 为空自动停摆。
     */
    function clearAllData() {
        const result = clearDatabase(state.db);
        const files = clearHostFiles(WB_HOME);
        const next = loadCloudConfig(WB_HOME, CLOUD_DEFAULT, null);
        state.cloudConfig = next;
        state.cloudUrl = cloudUrlForConfig(next);
        state.creds = null;
        emit("account-changed", { logged_in: false, mode: next.mode });
        emit("domains-changed", listDomains());
        emit("data-cleared", { tables: result.tables, rows: result.rows });
        reconfigureSyncSchedule();
        log("已清空本机数据", result.tables + " 张表 / " + result.rows + " 行", files.join(",") || "无状态文件");
        return { ...result, files, cloud: publicCloudConfig(next) };
    }
    const syncScheduleStatus = { get: () => null };
    const { runSync, cloudRequest } = installNetwork({ ctx, state, saveCreds, clock, domains, emit, subscribers, listDomains, SHELL_VERSION, sessionRoles, audit, backupDomains, actionNames, invoke, log, schemaSnapshot, applyCloudConfig, reloadCloudConfigFromDisk, publicCloudConfig, clearAllData, resourcesContent: (query, range) => resources.readContent(query, range), extraSyncDomains: () => [hostConfigSyncDomain(configCenter), rolesSyncDomain(state.db), resources.syncDomain()], getSyncSchedule: () => syncScheduleStatus.get(), onCredsChanged: () => reconfigureSyncSchedule(), dbPath: DB_PATH, dataDir: WB_HOME });
    runSyncHolder = runSync;
    installTool(ctx);
    // ── 同步调度：启动补同步 + 可开关的循环同步 + 可调间隔（配置见「云端」偏好） ──
    // 间隔与开关都来自本机配置方案；配置一改就重建定时器，不需要重启宿主。
    const scheduler = createSyncScheduler({
        readConfig: () => cloudSyncSchedule(state.db),
        canSync: () => Boolean(state.creds),
        run: () => runSync(),
        onChange: (status) => emit("sync-status", status),
        log: (message, detail) => log(message, detail),
    });
    cloudRequestHolder = (path, init) => cloudRequest(path, init);
    resources.start();
    syncScheduleStatus.get = () => scheduler.status();
    reconfigureSyncSchedule = () => scheduler.reconfigure();
    hostReadyScheduleHook = () => scheduler.onHostReady();
    scheduler.start();
    ctx.effect?.(() => () => {
        scheduler.stop();
        for (const rec of domains.values()) {
            try {
                rec.dispose?.();
            }
            catch {
                /* ignore */
            }
        }
        domains.clear();
    }, "wb-sync-loop");
}
