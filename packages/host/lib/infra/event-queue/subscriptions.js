import { ACTION_RE, MAX_QUERY_TYPES, TYPE_RE, withTimeout, } from "./types.js";
export const subKey = (sub) => sub.domain + "\u0000" + sub.action;
/** 登记某个域声明的发布清单：定向类型从此处分得清，定向投递据此校验白名单。 */
export function declarePublishes(state, domain, publishes) {
    for (const item of publishes || []) {
        if (!item || !item.type)
            continue;
        const mode = item.mode === "targeted" ? "targeted" : "broadcast";
        const targets = mode === "targeted" && Array.isArray(item.targets) ? item.targets.map(String) : [];
        state.publishes.set(String(item.type), { domain, mode, targets });
    }
}
/**
 * 登记运行时订阅查询入口。action 名不合法只记日志、不阻断域注册：
 * 该域会退回「不订阅」，对账里能看到查询失败的原因。
 */
export function declareSubscriptionQuery(state, domain, action) {
    if (action === undefined || action === null || action === "")
        return;
    const name = String(action).trim();
    if (!ACTION_RE.test(name)) {
        state.opts.log("事件订阅查询 action 名不合法，已忽略（该域按不订阅处理）：", domain, name);
        return;
    }
    state.queryDomains.set(domain, name);
}
/** 定向目标的 onEvent 入口；没注入解析器时退回「域 id.onEvent」的命名约定。 */
export function resolveTarget(state, domain) {
    const hit = state.opts.resolveOnEvent?.(domain);
    if (hit && hit.action)
        return hit.action;
    if (state.opts.resolveOnEvent)
        return null;
    return domain + ".onEvent";
}
/** 定向收件人：按清单顺序去重；未安装或没有 onEvent 的直接跳过并记日志，不计投递、不进死信。 */
export function targetedSubs(state, type, requested) {
    const out = [];
    const seen = new Set();
    for (const raw of requested) {
        const domain = String(raw ?? "").trim();
        if (!domain || seen.has(domain))
            continue;
        seen.add(domain);
        if (state.opts.hasDomain && !state.opts.hasDomain(domain)) {
            state.opts.log("事件定向目标未安装，跳过投递", type, domain);
            continue;
        }
        const action = resolveTarget(state, domain);
        if (!action) {
            state.opts.log("事件定向目标没有 onEvent 入口，跳过投递", type, domain);
            continue;
        }
        out.push({ domain, action });
    }
    return out;
}
/** 定向清单校验：必须非空且全部在发布方声明的白名单内（白名单是唯一授权边界）。 */
export function validateTargets(type, requested, allowed) {
    if (!requested.length) {
        throw new Error("定向事件必须指定收件人：传入 options.targets（非空）（事件 " + type + "）");
    }
    const outside = requested.filter((domain) => !allowed.includes(domain));
    if (outside.length) {
        throw new Error("定向投递目标不在发布方声明的白名单内：" + outside.join("、") + "（事件 " + type + "，允许：" + allowed.join("、") + "）");
    }
}
/**
 * 归一化查询返回值：接受 string[] 或 { types: string[] }。
 * 非法项直接忽略（插件 bug 不应把整轮 drain 拖垮），去重排序后截断到上限。
 */
export function queryTypes(raw) {
    const list = Array.isArray(raw)
        ? raw
        : raw && typeof raw === "object" && Array.isArray(raw.types)
            ? raw.types
            : [];
    const out = new Set();
    for (const item of list) {
        const type = String(item ?? "").trim();
        if (!type)
            continue;
        if (type !== "*" && !TYPE_RE.test(type))
            continue;
        out.add(type);
        if (out.size >= MAX_QUERY_TYPES)
            break;
    }
    return [...out].sort();
}
/** 查询快照落库：宿主页面在进程重启后仍能看到最近一次查询结果。 */
export function recordProbe(state, domain, snap) {
    try {
        state.db
            .prepare("INSERT OR REPLACE INTO host_event_subscription_probe (domain, action, types, queried_at, duration_ms, error) VALUES (?, ?, ?, ?, ?, ?)")
            .run(domain, snap.action, JSON.stringify(snap.types), snap.queriedAt, snap.durationMs, snap.error);
    }
    catch (error) {
        state.opts.log("事件订阅查询快照写入失败：", String(error?.message ?? error));
    }
}
/** 读回最近一次查询快照；没有记录时返回 null。 */
export function readProbe(state, domain) {
    try {
        const row = state.db
            .prepare("SELECT action, types, queried_at, duration_ms, error FROM host_event_subscription_probe WHERE domain = ?")
            .get(domain);
        if (!row)
            return null;
        let types = [];
        try {
            const parsed = JSON.parse(row.types ?? "[]");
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
function checkQueryAction(state, domain, action) {
    const def = state.opts.resolveAction?.(domain, action) ?? null;
    if (!state.opts.resolveAction)
        return null;
    if (!def)
        throw new Error("订阅查询 action 未注册：" + action + "（DomainDef.events.subscriptionAction 必须指向本域已注册 action）");
    const origins = Array.isArray(def.origins) ? def.origins : [];
    if (origins.length !== 1 || origins[0] !== "plugin") {
        throw new Error("订阅查询 action 必须声明 origins: [\"plugin\"]（与 onEvent 同一权限边界）：" + action);
    }
    return def;
}
/** 问一个域此刻订阅什么；任何失败都降级成「未订阅」，不抛出。 */
export async function queryDomain(state, domain, action) {
    const started = state.opts.now();
    let types = [];
    let error = null;
    try {
        checkQueryAction(state, domain, action);
        const out = await withTimeout(state.opts.invoke(action, {}, "plugin"), state.opts.subscriptionQueryTimeoutMs, () => "订阅查询超时（" + state.opts.subscriptionQueryTimeoutMs + "ms）：" + action);
        // 宿主 invoke 返回 { ok, result } 包封，测试与其它调用方也可能直接给结果：
        // 有 result 就解包，保持「查询 action 返回值」这一个语义。
        const raw = out && typeof out === "object" && Object.prototype.hasOwnProperty.call(out, "result") ? out.result : out;
        types = queryTypes(raw);
    }
    catch (err) {
        error = String(err?.message ?? err).slice(0, 500);
        types = [];
        state.opts.log("事件订阅查询失败，按未订阅降级：", domain, action, error);
    }
    const snap = {
        action,
        types,
        queriedAt: state.opts.now(),
        durationMs: state.opts.now() - started,
        error,
    };
    recordProbe(state, domain, snap);
    return snap;
}
/**
 * 本轮快照：每域只查一次，并行查询；结果缓存在 state.round，drain 结束清空。
 * 不缓存时同一轮里 N 个事件会把 M 个域问 N×M 次。
 */
export async function ensureRound(state) {
    if (state.round)
        return state.round;
    const snapshots = new Map();
    await Promise.all([...state.queryDomains].map(async ([domain, action]) => {
        snapshots.set(domain, await queryDomain(state, domain, action));
    }));
    state.round = snapshots;
    return snapshots;
}
export function clearRound(state) {
    state.round = null;
}
/** 该域本轮是否订阅了这个类型（查询失败按未订阅处理）。 */
export function subscribed(state, domain, type) {
    const snap = state.round?.get(domain) ?? readProbe(state, domain);
    if (!snap || snap.error)
        return false;
    return snap.types.includes(type) || snap.types.includes("*");
}
