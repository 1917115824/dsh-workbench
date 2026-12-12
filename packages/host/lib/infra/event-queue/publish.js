/**
 * 发布侧：push 校验与落库。
 *
 * 广播事件只写 host_event（status=queued），收件人留到 drain 时按各域「此刻」的
 * 订阅集合展开；定向事件的收件人在 push 时就由 options.targets 点名落 delivery，
 * 语义不变（目标未安装/没有 onEvent 的直接跳过）。
 */
import { randomUUID } from "node:crypto";
import { schedule } from "./consume.js";
import { targetedSubs, validateTargets } from "./subscriptions.js";
import { TYPE_RE } from "./types.js";
export function insertDelivery(state, eventId, sub, ts) {
    state.db
        .prepare("INSERT INTO host_event_delivery (id, event_id, domain, action, status, attempts, next_at, started_at, last_error, updated_at) VALUES (?, ?, ?, ?, 'pending', 0, ?, NULL, NULL, ?)")
        .run(randomUUID(), eventId, sub.domain, sub.action, ts, ts);
}
/**
 * 推一条事件：只落库并调度一次后台 drain，立即返回。
 *
 * 广播：本次返回的 deliveries 恒为 0（投递行在 drain 展开时才知道收件人）；
 * 定向：返回实际点名到的投递数，收件人必须是发布方声明 targets 的非空子集
 * （白名单即授权边界，越界直接抛错、零落库）。
 */
export function pushEvent(state, type, payload, source, publishes, options) {
    const name = String(type ?? "").trim();
    if (!TYPE_RE.test(name))
        throw new Error("非法事件类型（小写字母开头，允许数字/._-，最长 80）：" + name);
    // 发布授权：业务域必须先声明；宿主调用方显式传入清单（HOST_EVENT_DECLS）时同样按清单校验。
    const from = String(source || "host");
    const decl = (publishes || []).find((item) => item && item.type === name);
    if (!decl && (from !== "host" || Array.isArray(publishes))) {
        throw new Error("事件未声明，不允许发布：" + name + "（先在 " + from + " 的 DomainDef.events.publishes 里声明）");
    }
    const requested = Array.isArray(options?.targets) ? options.targets.map(String) : [];
    let mode = "broadcast";
    if (decl?.mode === "targeted") {
        mode = "targeted";
        const allowed = Array.isArray(decl.targets) ? decl.targets.map(String) : [];
        if (!allowed.length)
            throw new Error("定向事件声明缺少 targets 白名单：" + name);
        validateTargets(name, requested, allowed);
    }
    else if (requested.length) {
        // 一个类型只能有一种模式：广播类型不接受收件人清单，避免同一条事件双投。
        throw new Error(from === "host"
            ? "宿主定向推送需先把类型声明成 mode: \"targeted\"（事件 " + name + "）"
            : "广播事件不能指定定向目标：" + name + "（先在 " + from + " 的 DomainDef.events.publishes 里声明 mode: \"targeted\"）");
    }
    let body = "null";
    if (payload !== undefined) {
        try {
            body = JSON.stringify(payload);
        }
        catch {
            throw new Error("事件 payload 必须可 JSON 序列化：" + name);
        }
        if (typeof body !== "string")
            throw new Error("事件 payload 必须可 JSON 序列化：" + name);
    }
    const id = randomUUID();
    const ts = state.opts.now();
    // 定向收件人必须在事务开始前定下来：校验/解析失败时一行都不许写（零落库）。
    const targets = mode === "targeted" ? targetedSubs(state, name, requested) : [];
    state.db.exec("BEGIN IMMEDIATE");
    try {
        state.db
            .prepare("INSERT INTO host_event (id, type, source, payload, mode, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
            .run(id, name, from, body, mode, mode === "broadcast" || targets.length ? "queued" : "done", ts);
        for (const sub of targets)
            insertDelivery(state, id, sub, ts);
        state.db.exec("COMMIT");
    }
    catch (error) {
        state.db.exec("ROLLBACK");
        throw error;
    }
    // 广播即使当前看起来无人订阅也要调度：收件人由 drain 时的查询结果决定。
    schedule(state);
    return { id, deliveries: targets.length };
}
