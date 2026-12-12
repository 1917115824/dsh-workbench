/** 只认这两个字面量；其它值（含缺省、空串、大小写变体）一律按未声明处理。 */
export function readPersistence(value) {
    return value === "persistent" || value === "ephemeral" ? value : "undeclared";
}
/**
 * 把一份声明（字符串与对象混写）归一成「表名 → 性质」。
 * 重名只留第一条：声明顺序即优先级，与目录聚合的口径一致。
 */
export function declaredPersistence(tables) {
    const out = new Map();
    for (const raw of Array.isArray(tables) ? tables : []) {
        const decl = typeof raw === "string" ? { name: raw } : raw;
        const name = String(decl?.name ?? "").trim();
        if (!name || out.has(name))
            continue;
        out.set(name, readPersistence(decl?.persistence));
    }
    return out;
}
/** 只有显式声明为 persistent 的表才允许进同步与备份。 */
export function isPersistent(value) {
    return readPersistence(value) === "persistent";
}
/** 声明里所有持久表的表名集合，供同步引擎按声明过滤。 */
export function persistentTableNames(tables) {
    const out = new Set();
    for (const [name, persistence] of declaredPersistence(tables)) {
        if (persistence === "persistent")
            out.add(name);
    }
    return out;
}
/**
 * 把声明归一成备份用的表清单。
 * `backupKey` 缺省取表名；显式 null 表示内嵌（如日历出席人随事件导出），不可单表勾选。
 */
export function declaredTables(tables) {
    const out = [];
    const seen = new Set();
    for (const raw of Array.isArray(tables) ? tables : []) {
        const decl = typeof raw === "string" ? { name: raw } : raw;
        const name = String(decl?.name ?? "").trim();
        if (!name || seen.has(name))
            continue;
        seen.add(name);
        const persistence = readPersistence(decl?.persistence);
        const backupKey = decl?.backupKey;
        const key = backupKey === null ? null : typeof backupKey === "string" && backupKey.trim() ? backupKey.trim() : name;
        out.push({ name, persistence, key, label: String(decl?.label ?? "").trim() || name });
    }
    return out;
}
