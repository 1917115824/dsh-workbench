/**
 * 宿主「事件队列」页的 action。
 *
 * 队列是宿主平台能力，不属于任何业务插件，所以这些接口同样挂在 wb-shell 元 action 名下的
 * wb.event* 前缀（与 wb.dataTables / wb.configGet 同构），界面与 agent 走同一套 schema。
 *
 * 只做读与两类运维动作：重投单条投递、清理已终结的历史事件。不做「凭空造事件」，
 * 否则队列会变成手工触发下游的旁路。
 */
import { HOST_DOMAIN, HOST_EVENT_DECLS } from "../../infra/host-events-decl.js";
const PAGE_SIZES = [20, 50, 100, 200];
const EVENT_STATUS = ["queued", "done", "dead"];
const DELIVERY_STATUS = ["pending", "running", "done", "dead", "skipped"];
const MAX_PREVIEW = 200;
const EVENT_COLUMNS = "id, type, source, mode, status, created_at, payload";
const MODES = ["broadcast", "targeted"];
const DELIVERY_COLUMNS = "id, event_id, domain, action, status, attempts, next_at, started_at, last_error, updated_at";
function clampPage(value, pages) {
    const n = Number(value);
    if (!Number.isFinite(n))
        return 1;
    return Math.min(Math.max(Math.trunc(n), 1), Math.max(pages, 1));
}
function sizeOf(value) {
    const n = Number(value);
    return PAGE_SIZES.includes(n) ? n : 50;
}
function preview(text) {
    const s = typeof text === "string" ? text : String(text ?? "");
    return s.length > MAX_PREVIEW ? s.slice(0, MAX_PREVIEW) + "…" : s;
}
function paging(total, page, pageSize) {
    return { page, pageSize, total, pages: Math.max(1, Math.ceil(total / pageSize)) };
}
function whereOf(filters, allowed, prefix = "") {
    const parts = [];
    const params = [];
    for (const [column, value] of filters) {
        if (value === undefined || value === null || value === "")
            continue;
        if (!allowed.includes(column))
            continue;
        parts.push(prefix + column + " = ?");
        params.push(String(value));
    }
    return { sql: parts.length ? " WHERE " + parts.join(" AND ") : "", params };
}
const EVENT_STATUSES = ["queued", "done", "dead"];
const DELIVERY_STATUSES = ["pending", "running", "done", "dead", "skipped"];
/** 声明了运行时订阅查询入口的域：domain -> 查询 action 名。 */
function runtimeDomains(domains) {
    const out = new Map();
    for (const rec of domains.values()) {
        const id = rec && rec.def ? rec.def.id : "";
        const action = rec && rec.def && rec.def.events ? rec.def.events.subscriptionAction : "";
        if (id && typeof action === "string" && action)
            out.set(id, action);
    }
    return out;
}
/** 读某个域最近一次订阅查询快照；旧库没有该表时按「还没查过」处理。 */
function probeOf(db, domain) {
    try {
        const row = db
            .prepare("SELECT action, types, queried_at, duration_ms, error FROM host_event_subscription_probe WHERE domain = ?")
            .get(domain);
        if (!row)
            return null;
        let types = [];
        try {
            const parsed = JSON.parse(row.types || "[]");
            types = Array.isArray(parsed) ? parsed.map(String) : [];
        }
        catch {
            types = [];
        }
        return {
            action: row.action,
            types,
            queriedAt: row.queried_at,
            durationMs: row.duration_ms,
            error: row.error || null,
        };
    }
    catch {
        return null;
    }
}
function overview(db, domains) {
    // 每个状态先落 0 再累加：空队列时不能只返回空对象，
    // 否则页面读 stats.events.queued 会拿到 undefined 而整页崩掉。
    const events = {};
    for (const status of EVENT_STATUSES)
        events[status] = 0;
    for (const row of db.prepare("SELECT status, COUNT(*) AS n FROM host_event GROUP BY status").all()) {
        events[row.status] = row.n;
    }
    const deliveries = {};
    for (const status of DELIVERY_STATUSES)
        deliveries[status] = 0;
    for (const row of db
        .prepare("SELECT status, COUNT(*) AS n FROM host_event_delivery GROUP BY status")
        .all()) {
        deliveries[row.status] = row.n;
    }
    const modes = { broadcast: 0, targeted: 0 };
    for (const row of db.prepare("SELECT mode, COUNT(*) AS n FROM host_event GROUP BY mode").all()) {
        modes[row.mode] = row.n;
    }
    const runtime = runtimeDomains(domains);
    let probes = 0;
    try {
        probes = db.prepare("SELECT COUNT(*) AS n FROM host_event_subscription_probe").get()?.n ?? 0;
    }
    catch {
        probes = 0;
    }
    const types = db
        .prepare("SELECT type, COUNT(*) AS n FROM host_event GROUP BY type ORDER BY n DESC LIMIT 12")
        .all();
    return {
        events,
        deliveries,
        modes,
        // 订阅只有一个来源：声明了 subscriptionAction 的域。probes 是已落库的查询快照数。
        queryDomains: runtime.size,
        probes,
        types: types.map((row) => ({ type: row.type, count: row.n })),
    };
}
function listEvents(db, args) {
    const pageSize = sizeOf(args.pageSize);
    const filter = whereOf([
        ["status", args.status],
        ["type", args.type],
        ["source", args.source],
        ["mode", args.mode],
    ], ["status", "type", "source", "mode"]);
    const total = db.prepare("SELECT COUNT(*) AS n FROM host_event" + filter.sql).get(...filter.params)?.n ?? 0;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const page = clampPage(args.page, pages);
    const rows = db
        .prepare("SELECT " + EVENT_COLUMNS + " FROM host_event" + filter.sql + " ORDER BY created_at DESC LIMIT ? OFFSET ?")
        .all(...filter.params, pageSize, (page - 1) * pageSize);
    return {
        items: rows.map((row) => Object.assign({}, row, {
            payload: preview(row.payload),
            // 列表只给预览；界面据此决定是否再取一次完整载荷（wb.eventGet）。
            payloadTruncated: String(row.payload ?? "").length > MAX_PREVIEW,
        })),
        ...paging(total, page, pageSize),
    };
}
function listDeliveries(db, args) {
    const pageSize = sizeOf(args.pageSize);
    // 投递方式存在事件行上：过滤要连事件表，所以投递表自己的列必须带 d. 前缀，否则 status 有歧义。
    const filter = whereOf([
        ["status", args.status],
        ["domain", args.domain],
    ], ["status", "domain"], "d.");
    const mode = MODES.includes(String(args.mode)) ? String(args.mode) : "";
    const where = filter.sql
        ? filter.sql + (mode ? " AND e.mode = ?" : "")
        : mode
            ? " WHERE e.mode = ?"
            : "";
    const params = mode ? [...filter.params, mode] : filter.params;
    const from = " FROM host_event_delivery d LEFT JOIN host_event e ON e.id = d.event_id";
    const total = db.prepare("SELECT COUNT(*) AS n" + from + where).get(...params)?.n ?? 0;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const page = clampPage(args.page, pages);
    const rows = db
        .prepare("SELECT d." +
        DELIVERY_COLUMNS.replace(/\s*,\s*/g, ", d.") +
        ", e.type AS event_type, e.mode AS delivery_mode" +
        from +
        where +
        " ORDER BY d.updated_at DESC LIMIT ? OFFSET ?")
        .all(...params, pageSize, (page - 1) * pageSize);
    return { items: rows, ...paging(total, page, pageSize) };
}
/** 订阅对账：只列查询入口 + 最近一次查询结果/时间/错误，不保留任何登记表口径。 */
function listSubscriptions(db, domains) {
    const runtime = runtimeDomains(domains);
    const queries = [...runtime].map(([domain, action]) => {
        const rec = domains.get(domain);
        const actions = rec && rec.actions ? [...rec.actions.keys()] : [];
        const consumer = actions.find((name) => name.endsWith(".onEvent")) || "";
        const probe = probeOf(db, domain);
        return {
            domain,
            title: (rec && rec.def && rec.def.title) || domain,
            action,
            consumer,
            types: probe ? probe.types : [],
            queriedAt: probe ? probe.queriedAt : null,
            durationMs: probe ? probe.durationMs : null,
            error: probe ? probe.error : null,
            degraded: !!(probe && probe.error),
            subscribed: !!(probe && probe.types.length),
        };
    });
    return { queries, items: queries, total: queries.length };
}
/** 重投：把一条终态投递退回队列；事件本身若已 dead 也拉回 queued。 */
function replayDelivery(db, queueRef, args) {
    const id = String(args.deliveryId || "");
    if (!id)
        throw new Error("缺少 deliveryId");
    const row = db
        .prepare("SELECT id, event_id, status FROM host_event_delivery WHERE id = ?")
        .get(id);
    if (!row)
        throw new Error("投递不存在：" + id);
    if (row.status === "done")
        throw new Error("该投递已成功，不需要重投");
    if (row.status === "running")
        throw new Error("该投递正在执行，稍后再试");
    db.exec("BEGIN IMMEDIATE");
    try {
        db.prepare("UPDATE host_event_delivery SET status = 'pending', attempts = 0, next_at = ?, started_at = NULL, last_error = '', updated_at = ? WHERE id = ?").run(Date.now(), Date.now(), id);
        db.prepare("UPDATE host_event SET status = 'queued' WHERE id = ? AND status <> 'queued'").run(row.event_id);
        db.exec("COMMIT");
    }
    catch (e) {
        try {
            db.exec("ROLLBACK");
        }
        catch {
            /* ignore */
        }
        throw e;
    }
    const queue = queueRef.value;
    if (queue && typeof queue.drain === "function")
        void queue.drain();
    return { ok: true, deliveryId: id, eventId: row.event_id };
}
/** 清理：只删已经终结（done/dead）的事件，连同它们的投递；默认 7 天前。 */
function cleanupEvents(db, args) {
    const days = Number(args.olderThanDays);
    const keepDays = Number.isFinite(days) && days > 0 ? Math.min(days, 365) : 7;
    const before = Date.now() - keepDays * 24 * 3600 * 1000;
    const events = db
        .prepare("SELECT COUNT(*) AS n FROM host_event WHERE status IN ('done','dead') AND created_at < ?")
        .get(before);
    const total = events?.n ?? 0;
    if (!total)
        return { deleted: 0, olderThanDays: keepDays };
    db.exec("BEGIN IMMEDIATE");
    try {
        db.prepare("DELETE FROM host_event_delivery WHERE event_id IN (SELECT id FROM host_event WHERE status IN ('done','dead') AND created_at < ?)").run(before);
        db.prepare("DELETE FROM host_event WHERE status IN ('done','dead') AND created_at < ?").run(before);
        db.exec("COMMIT");
    }
    catch (e) {
        try {
            db.exec("ROLLBACK");
        }
        catch {
            /* ignore */
        }
        throw e;
    }
    return { deleted: total, olderThanDays: keepDays };
}
/** 插件一栏：每个域声明的发布/监听事件 + 运行对账（未声明的推不出去，所以清单就是全貌）。 */
function domainsPayload(domains, queueRef) {
    const queue = queueRef.value;
    if (!queue || typeof queue.describe !== "function")
        return { domains: [] };
    const items = [...domains.values()]
        .filter((rec) => rec && rec.def && rec.def.id)
        .map((rec) => {
        const info = queue.describe(rec.def.id, rec.def.events);
        return {
            domain: rec.def.id,
            title: rec.def.title || rec.def.id,
            description: rec.def.description || "",
            publishes: info.publishes,
            receives: info.receives || [],
            listens: info.listens,
            subscriptions: info.subscriptions,
            query: info.query,
            error: rec.error || "",
        };
    })
        .sort((a, b) => String(a.title).localeCompare(String(b.title), "zh"));
    // 宿主自己也是发布方：卡片置顶，和业务插件用同一套对账口径（发布/收件/监听三行都保留）。
    const hostInfo = queue.describe(HOST_DOMAIN, { publishes: HOST_EVENT_DECLS });
    const hostCard = {
        domain: HOST_DOMAIN,
        host: true,
        title: "宿主",
        description: "宿主平台自身；在所有业务域注册完毕、异步 setup 落定后广播 host.ready，不订阅业务事件。",
        publishes: hostInfo.publishes,
        receives: hostInfo.receives || [],
        listens: hostInfo.listens || [],
        subscriptions: hostInfo.subscriptions || [],
        error: "",
    };
    return { domains: [hostCard, ...items] };
}
/** 把事件队列的读/运维 action 并进元 action 表。 */
export function createHostEventActions(db, queueRef, domains) {
    return new Map([
        [
            "wb.eventOverview",
            {
                description: "事件队列总览：事件与投递按状态计数、订阅数、按类型的事件量。只读，供宿主「事件队列」页顶部统计。",
                input: { type: "object", properties: {} },
                examples: [{}],
                execute: () => overview(db, domains),
                render: (r) => "事件 " +
                    Object.entries(r.events).map(([k, v]) => k + "=" + v).join("、") +
                    "；投递 " +
                    Object.entries(r.deliveries).map(([k, v]) => k + "=" + v).join("、"),
            },
        ],
        [
            "wb.eventList",
            {
                description: "分页列出事件（type/source/mode/status/时间/payload 预览），可按状态、类型、来源、投递方式过滤，按时间倒序。",
                input: {
                    type: "object",
                    properties: {
                        status: { type: "string", enum: EVENT_STATUS, description: "事件状态" },
                        type: { type: "string", description: "事件类型，精确匹配" },
                        source: { type: "string", description: "推送方：域 id 或 host" },
                        mode: { type: "string", enum: MODES, description: "投递方式：broadcast 广播 / targeted 定向" },
                        page: { type: "number", description: "页码，从 1 开始，越界自动夹取" },
                        pageSize: { type: "number", enum: PAGE_SIZES, description: "每页条数，默认 50" },
                    },
                },
                examples: [{ status: "dead", pageSize: 20 }, { type: "mail.messages-synced" }],
                execute: (args) => listEvents(db, args || {}),
                render: (r) => "事件 第 " + r.page + "/" + r.pages + " 页，共 " + r.total + " 条",
            },
        ],
        [
            "wb.eventGet",
            {
                description: "按事件 id 读取单条事件的完整载荷；列表里的 payload 截到 200 字，详情用这个接口取原文。只读。",
                input: {
                    type: "object",
                    properties: { id: { type: "string", description: "事件 id（来自 wb.eventList 的 items[].id）" } },
                    required: ["id"],
                },
                examples: [{ id: "6f1d0a3e-0c5b-4c0a-9c37-0f3c0b7d2a11" }],
                execute: (args) => {
                    const id = String(args?.id ?? "").trim();
                    if (!id)
                        throw new Error("wb.eventGet 需要事件 id");
                    const row = db
                        .prepare("SELECT " + EVENT_COLUMNS + " FROM host_event WHERE id = ?")
                        .get(id);
                    if (!row)
                        throw new Error("找不到事件：" + id);
                    return {
                        id: row.id,
                        type: row.type,
                        source: row.source,
                        mode: row.mode,
                        status: row.status,
                        createdAt: row.created_at,
                        payload: String(row.payload ?? ""),
                    };
                },
                render: (r) => "事件 " + r.type + "（" + r.source + "，" + String(r.payload || "").length + " 字）",
            },
        ],
        [
            "wb.eventDeliveryList",
            {
                description: "分页列出投递（按收件人拆出的下游任务）：状态、投递方式、尝试次数、下次重试时间、最近错误，可按状态、域、投递方式过滤。",
                input: {
                    type: "object",
                    properties: {
                        status: { type: "string", enum: DELIVERY_STATUS, description: "投递状态" },
                        domain: { type: "string", description: "收件域 id" },
                        mode: { type: "string", enum: MODES, description: "投递方式：broadcast 广播 / targeted 定向" },
                        page: { type: "number", description: "页码，从 1 开始，越界自动夹取" },
                        pageSize: { type: "number", enum: PAGE_SIZES, description: "每页条数，默认 50" },
                    },
                },
                examples: [{ status: "dead", pageSize: 20 }],
                execute: (args) => listDeliveries(db, args || {}),
                render: (r) => "投递 第 " + r.page + "/" + r.pages + " 页，共 " + r.total + " 条",
            },
        ],
        [
            "wb.eventSubscriptionList",
            {
                description: "列出当前所有事件订阅：每个域给出订阅查询入口、消费入口、最近一次查询结果/时间/错误。没有声明 subscriptionAction 的域不订阅，不出现在列表里。",
                input: { type: "object", properties: {} },
                examples: [{}],
                execute: () => listSubscriptions(db, domains),
                render: (r) => r.queries.length
                    ? r.queries
                        .map((x) => x.domain +
                        " 查询 " +
                        x.action +
                        " → [" +
                        x.types.join(", ") +
                        "]" +
                        (x.degraded ? "（降级：" + x.error + "）" : ""))
                        .join("\n")
                    : "没有声明订阅查询入口的域",
            },
        ],
        [
            "wb.eventDomains",
            {
                description: "按宿主与插件列出事件授权清单与运行对账：声明发布的类型（含投递方式与定向白名单）及实发统计、定向收到的事件、声明监听的类型与是否已登记、真实订阅与投递计数。宿主卡片固定置顶。",
                input: { type: "object", properties: {} },
                examples: [{}],
                execute: () => domainsPayload(domains, queueRef),
                render: (r) => r.domains
                    .map((d) => d.title +
                    "：" +
                    (d.publishes
                        .map((p) => "发布 " + p.type + (p.mode === "targeted" ? "(定向→" + (p.targets || []).join(",") + ")" : ""))
                        .join("、") || "无发布") +
                    " / " +
                    (d.receives.map((r) => "定向收件 " + r.type + "(来自 " + r.from + ")").join("、") || "无定向收件") +
                    " / " +
                    (d.listens.map((l) => "监听 " + l.type + (l.registered ? "" : "(未登记)")).join("、") || "无监听"))
                    .join("\n"),
            },
        ],
        [
            "wb.eventReplay",
            {
                description: "重投一条未成功的投递（pending/running 之外）：把尝试次数与错误清空重新排队，若事件已 dead 一并拉回 queued。",
                input: {
                    type: "object",
                    required: ["deliveryId"],
                    properties: { deliveryId: { type: "string", description: "投递 id（见 wb.eventDeliveryList）" } },
                },
                origins: ["ui", "plugin"],
                examples: [{ deliveryId: "00000000-0000-0000-0000-000000000000" }],
                execute: (args) => replayDelivery(db, queueRef, args || {}),
                render: (r) => "已重新排队：" + r.deliveryId,
            },
        ],
        [
            "wb.eventCleanup",
            {
                description: "清理已经终结（done/dead）的历史事件及其投递，默认保留最近 7 天，最多 365 天。",
                input: {
                    type: "object",
                    properties: { olderThanDays: { type: "number", description: "保留天数，默认 7，范围 1–365" } },
                },
                origins: ["ui", "plugin"],
                examples: [{ olderThanDays: 7 }],
                execute: (args) => cleanupEvents(db, args || {}),
                render: (r) => "已清理 " + r.deleted + " 条（保留最近 " + r.olderThanDays + " 天）",
            },
        ],
    ]);
}
