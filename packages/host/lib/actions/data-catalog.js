import { readPersistence } from "../infra/data/persistence.js";
/** 宿主内置平台表：列 shell 自己的库、审计、同步、事件队列与自动化运行记录。 */
export const PLATFORM_TABLES = [
    { persistence: "ephemeral", name: "meta", label: "键值（meta）", sort: "domain", desc: "按 domain 分区的本机键值记忆（不参与同步与备份）", columns: [{ name: "domain", label: "归属域" }, { name: "key", label: "键" }, { name: "v", label: "值" }] },
    { persistence: "ephemeral", name: "conflict_shadow", label: "冲突留档", sort: "id", desc: "LWW 输方版本留档" },
    { persistence: "ephemeral", name: "sync_dead_letter", label: "同步死信", sort: "id", desc: "单行/单表连续失败" },
    { persistence: "ephemeral", name: "sync_state", label: "同步水位", sort: "k", desc: "水位、时钟、最后状态" },
    { persistence: "persistent", name: "user_role", label: "用户角色", sort: "id", desc: "用户自定义角色目录：版本号 + 定义 JSON（随云同步与备份，会话里选中的角色仍留本机）", columns: [{ name: "id", label: "角色 ID" }, { name: "version", label: "版本" }, { name: "definition", label: "定义（JSON）" }] },
    { persistence: "ephemeral", name: "session_role", label: "会话角色", sort: "session_id", desc: "只影响本机当前会话", columns: [{ name: "session_id", label: "会话 ID" }, { name: "role_id", label: "角色 ID" }, { name: "role_version", label: "角色版本" }, { name: "updated_at", label: "更新时间" }] },
    { persistence: "ephemeral", name: "session_message_role", label: "消息级角色绑定", sort: "session_id", desc: "单条消息绑定的角色与版本，回放时按它取定义；仅本机生效", columns: [{ name: "session_id", label: "会话 ID" }, { name: "message_id", label: "消息 ID" }, { name: "role_id", label: "角色 ID" }, { name: "role_version", label: "角色版本" }] },
    { persistence: "ephemeral", name: "audit_log", label: "审计日志", sort: "id", desc: "action 调用账本" },
    { persistence: "ephemeral", name: "host_event", label: "事件队列", sort: "created_at", desc: "push 进来的事件（queued/done/dead）" },
    { persistence: "ephemeral", name: "host_event_delivery", label: "事件投递", sort: "updated_at", desc: "按订阅集合展开的投递：pending/running/done/dead/skipped" },
    { persistence: "ephemeral", name: "host_event_subscription_probe", label: "订阅查询快照", sort: "domain", desc: "各域最近一次订阅查询的结果、时间与错误" },
    { persistence: "persistent", name: "host_automation_rule", label: "自动化规则", sort: "created_at", desc: "触发条件 + 已启用 action（或交给 AI 的提示词）" },
    { persistence: "ephemeral", name: "host_automation_run", label: "自动化运行记录", sort: "started_at", desc: "每次触发的成败与错误，仅本机" },
    { persistence: "persistent", name: "host_automation_meta", label: "自动化设置", sort: "key", desc: "可调用 action 白名单等本机配置" },
];
const TABLE_NAME_RE = /^[A-Za-z_][A-Za-z0-9_]{0,63}$/;
const HOST_DOMAIN = "wb-shell";
/** 把声明的表归一成对象形式；字符串写法等价于只给名字。非法名字直接丢弃。 */
export function normalizeTableDecl(raw) {
    // 字符串写法只给名字、没给 persistence，产物按「未声明」处理（见 infra/data/persistence）。
    const decl = typeof raw === "string" ? { name: raw } : raw || {};
    const name = String(decl.name ?? "").trim();
    if (!TABLE_NAME_RE.test(name))
        return null;
    const columns = [];
    for (const col of Array.isArray(decl.columns) ? decl.columns : []) {
        const item = typeof col === "string" ? { name: col } : col;
        const colName = String(item?.name ?? "").trim();
        if (!TABLE_NAME_RE.test(colName))
            continue;
        columns.push(typeof col === "string" ? colName : { ...item, name: colName });
    }
    const out = { name, persistence: readPersistence(decl.persistence), domainId: HOST_DOMAIN, source: "declared" };
    if (decl.label)
        out.label = String(decl.label);
    if (decl.desc)
        out.desc = String(decl.desc);
    if (decl.sort && TABLE_NAME_RE.test(String(decl.sort)))
        out.sort = String(decl.sort);
    if (decl.readonly)
        out.readonly = true;
    if (columns.length)
        out.columns = columns;
    return out;
}
/** 一个域声明的表：字符串与对象混写都接受，重名只留第一条。 */
export function declaredTablesOf(domainId, tables) {
    const out = [];
    const seen = new Set();
    for (const raw of Array.isArray(tables) ? tables : []) {
        const entry = normalizeTableDecl(raw);
        if (!entry || seen.has(entry.name))
            continue;
        seen.add(entry.name);
        entry.domainId = domainId;
        out.push(entry);
    }
    return out;
}
/**
 * 只靠声明就能得到的目录：宿主内置一组 + 每个声明了表的域一组。
 * 可选发现（域自己的 dataTables）由调用方补进对应分组。
 */
export function declaredCatalog(domains) {
    const groups = [];
    const platform = declaredTablesOf(HOST_DOMAIN, PLATFORM_TABLES);
    if (platform.length)
        groups.push({ id: HOST_DOMAIN, title: "宿主平台表", tables: platform });
    for (const rec of domains.values()) {
        const declared = declaredTablesOf(rec.def.id, rec.def.tables);
        if (declared.length)
            groups.push({ id: rec.def.id, title: rec.def.title || rec.def.id, tables: declared });
    }
    return groups;
}
/** 把可选发现的表并进目录：未声明的按 discovered 记，已声明的只补 label 不覆盖来源。 */
export function mergeDiscovered(groups, domainId, title, tables) {
    const list = Array.isArray(tables) ? tables : [];
    if (!list.length)
        return;
    let group = groups.filter((g) => g.id === domainId)[0];
    if (!group) {
        group = { id: domainId, title: title || domainId, tables: [] };
        groups.push(group);
    }
    for (const raw of list) {
        const name = String(raw?.name ?? "").trim();
        if (!TABLE_NAME_RE.test(name))
            continue;
        const hit = group.tables.filter((t) => t.name === name)[0];
        if (hit) {
            if (!hit.label && raw?.label)
                hit.label = typeof raw.label === "string" ? raw.label : raw.label.zh || raw.label.en;
            continue;
        }
        // 只由插件 dataTables 暴露的表没有声明，数据性质同样是「未声明」。
        const entry = { name, persistence: "undeclared", domainId, source: "discovered" };
        if (raw?.label)
            entry.label = typeof raw.label === "string" ? raw.label : raw.label.zh || raw.label.en;
        if (raw?.desc)
            entry.desc = String(raw.desc);
        group.tables.push(entry);
    }
}
/** 按 (表, 域) 查目录项；不给域时要求表名在全目录里唯一。 */
export function findCatalogTable(groups, name, domainId) {
    const hits = [];
    for (const g of groups)
        for (const t of g.tables)
            if (t.name === name)
                hits.push(t);
    if (!hits.length)
        return null;
    if (domainId)
        return hits.filter((t) => t.domainId === domainId)[0] ?? null;
    return hits.length === 1 ? hits[0] : null;
}
/** 声明的列元信息：按列名索引，供宿主把真实列与中文名/掩码对齐。 */
export function columnDecls(table) {
    const map = new Map();
    for (const col of Array.isArray(table.columns) ? table.columns : []) {
        const item = typeof col === "string" ? { name: col } : col;
        if (item?.name)
            map.set(String(item.name), item);
    }
    return map;
}
const TEXT_TYPES = /CHAR|CLOB|TEXT/i;
const NUM_TYPES = /INT|REAL|FLOA|DOUB|NUM|DEC/i;
/** 由列名与声明类型猜渲染用的 kind（与业务插件数据页的口径一致）。 */
export function kindOf(name, type) {
    if (/^(id|.*_id)$/i.test(name))
        return "id";
    if (/_(at|time)$|^created_at$|^updated_at$/i.test(name))
        return "timestamp";
    if (/^(deleted_at|.*_at)$/i.test(name) && !/^(created|updated)/i.test(name))
        return "timestamp";
    if (TEXT_TYPES.test(type))
        return "text";
    if (NUM_TYPES.test(type))
        return "number";
    if (/BLOB/i.test(type))
        return "text";
    return "text";
}
/** 去掉换行等控制字符，避免 SQL 里拼进奇怪的东西（列名本来也只来自 PRAGMA）。 */
export function safeIdent(name) {
    return TABLE_NAME_RE.test(name) ? name : "";
}
