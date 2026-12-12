/**
 * 自动化域 SQLite 访问层：时钟、id、JSON、事务、行映射与本机 meta。
 *
 * 表结构由宿主 core schema（packages/core/src/schema.ts）提供，本模块**不建表**，
 * 只保留 setClock 让宿主把统一时钟注入进来（原插件用 bindClock(api.now)）。
 */
/** 当前时钟。默认系统时间，宿主可在启动时通过 setClock 换成自己的单调时钟。 */
let clock = () => Date.now();
/** 绑定宿主时钟。非法入参忽略，保持上一次的时钟。 */
export function setClock(fn) {
    if (typeof fn === "function")
        clock = fn;
}
/** 兼容原插件命名：bindClock 与 setClock 等价。 */
export const bindClock = setClock;
/** 当前毫秒时间戳（经宿主时钟）。 */
export function now() {
    return Number(clock());
}
/** 生成带前缀的本地 id：prefix_<36 进制时间>_<8 位随机>。 */
export function newId(prefix) {
    return prefix + "_" + now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
}
/** 宽松 JSON 解析：失败返回 fallback，不抛错。 */
export function parseJson(raw, fallback) {
    try {
        return JSON.parse(String(raw));
    }
    catch {
        return fallback;
    }
}
/** 手工事务：BEGIN / COMMIT / 失败 ROLLBACK；与源码一致，不使用 IMMEDIATE。 */
export function tx(db, fn) {
    db.exec("BEGIN");
    try {
        const out = fn();
        db.exec("COMMIT");
        return out;
    }
    catch (error) {
        try {
            db.exec("ROLLBACK");
        }
        catch {
            /* ignore */
        }
        throw error;
    }
}
/** host_automation_rule 行 → 规则对象。 */
export function ruleRow(row) {
    return {
        id: row.id,
        name: row.name,
        enabled: Boolean(row.enabled),
        execMode: row.exec_mode === "agent" ? "agent" : "action",
        agent: parseJson(row.agent_json, null),
        scheduleId: row.schedule_id || "",
        triggerType: row.trigger_type,
        triggerConfig: parseJson(row.trigger_config, {}),
        condition: parseJson(row.condition, null),
        actionName: row.action_name,
        actionArgs: parseJson(row.action_args, {}),
        nextRunAt: row.next_run_at || 0,
        lastRunAt: row.last_run_at || null,
        lastStatus: row.last_status,
        runCount: row.run_count || 0,
        errorCount: row.error_count || 0,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        rev: row.rev,
        origin: row.origin === "plugin" ? "plugin" : "user",
        ownerDomain: row.owner_domain || "",
        ruleKey: row.rule_key || "",
        originVersion: row.origin_version || "",
    };
}
/** host_automation_run 行 → 运行记录对象。 */
export function runRow(row) {
    return {
        id: row.id,
        ruleId: row.rule_id,
        trigger: row.trigger,
        status: row.status,
        startedAt: row.started_at,
        finishedAt: row.finished_at || null,
        result: row.result || "",
        error: row.error || "",
    };
}
/** 读 host_automation_meta；不存在返回 null。 */
export function metaGet(db, key) {
    const row = db.prepare("SELECT value FROM host_automation_meta WHERE key=?").get(key);
    return row ? row.value : null;
}
/** 删 host_automation_meta 的一个键；不存在返回 false。 */
export function metaDelete(db, key) {
    const out = db.prepare("DELETE FROM host_automation_meta WHERE key=?").run(String(key));
    return Number(out.changes ?? 0) > 0;
}
/** 写 host_automation_meta（upsert）。 */
export function metaSet(db, key, value) {
    db.prepare("INSERT INTO host_automation_meta(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(String(key), String(value));
}
