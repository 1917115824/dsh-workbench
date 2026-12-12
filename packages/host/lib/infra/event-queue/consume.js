import { clearRound, ensureRound, resolveTarget, subKey } from "./subscriptions.js";
import { withTimeout, } from "./types.js";
export function schedule(state) {
    if (state.draining) {
        state.again = true;
        return;
    }
    if (state.timer)
        return;
    state.timer = setTimeout(() => {
        state.timer = undefined;
        void drain(state);
    }, 0);
    state.timer.unref?.();
}
function recoverStale(state, ts) {
    state.db
        .prepare("UPDATE host_event_delivery SET status = 'pending', started_at = NULL, updated_at = ? WHERE status = 'running' AND (started_at IS NULL OR started_at < ?)")
        .run(ts, ts - state.opts.staleRunningMs);
}
/** 有排队中的广播事件，或有即将到期的广播投递（需要重新确认订阅）时返回 true。 */
function pendingWork(state, ts) {
    const queued = !!state.db
        .prepare("SELECT 1 FROM host_event e WHERE e.status = 'queued' AND e.mode = 'broadcast' AND NOT EXISTS (SELECT 1 FROM host_event_delivery d WHERE d.event_id = e.id) LIMIT 1")
        .get();
    const due = !!state.db
        .prepare("SELECT 1 FROM host_event_delivery d JOIN host_event e ON e.id = d.event_id WHERE d.status = 'pending' AND d.next_at <= ? AND e.mode = 'broadcast' LIMIT 1")
        .get(ts);
    return { queued, query: queued || due };
}
/** 广播事件的收件人：各域本轮查询结果，按 domain+action 去重。 */
function recipients(state, type) {
    const out = new Map();
    for (const [domain, snap] of state.round ?? []) {
        if (snap.error)
            continue;
        if (!snap.types.includes(type) && !snap.types.includes("*"))
            continue;
        if (state.opts.hasDomain && !state.opts.hasDomain(domain)) {
            state.opts.log("事件订阅域未安装，跳过投递", type, domain);
            continue;
        }
        const action = resolveTarget(state, domain);
        if (!action) {
            state.opts.log("事件订阅域没有 onEvent 入口，跳过投递", type, domain);
            continue;
        }
        out.set(subKey({ domain, action }), { domain, action });
    }
    return [...out.values()];
}
function insertDelivery(state, eventId, sub, ts) {
    state.db
        .prepare("INSERT INTO host_event_delivery (id, event_id, domain, action, status, attempts, next_at, started_at, last_error, updated_at) VALUES (?, ?, ?, ?, 'pending', 0, ?, NULL, NULL, ?)")
        .run(
    // 用事件 id + 收件人拼出确定性 id：同一事件重复展开也只会有一条投递。
    eventId + ":" + sub.domain + ":" + sub.action, eventId, sub.domain, sub.action, ts, ts);
}
/** 把排队中的广播事件展开成投递行；返回本批展开的条数。 */
function expandBroadcast(state, ts) {
    const rows = state.db
        .prepare("SELECT e.id, e.type FROM host_event e WHERE e.status = 'queued' AND e.mode = 'broadcast' AND NOT EXISTS (SELECT 1 FROM host_event_delivery d WHERE d.event_id = e.id) ORDER BY e.created_at, e.rowid LIMIT ?")
        .all(state.opts.batchSize);
    for (const row of rows) {
        const targets = recipients(state, row.type);
        if (!targets.length) {
            state.db.prepare("UPDATE host_event SET status = 'done' WHERE id = ?").run(row.id);
            continue;
        }
        state.db.exec("BEGIN IMMEDIATE");
        try {
            for (const sub of targets)
                insertDelivery(state, row.id, sub, ts);
            state.db.exec("COMMIT");
        }
        catch (error) {
            state.db.exec("ROLLBACK");
            throw error;
        }
    }
    return rows.length;
}
function finalizeEvent(state, eventId) {
    const row = state.db
        .prepare("SELECT SUM(CASE WHEN status IN ('pending', 'running') THEN 1 ELSE 0 END) AS live, SUM(CASE WHEN status = 'dead' THEN 1 ELSE 0 END) AS dead FROM host_event_delivery WHERE event_id = ?")
        .get(eventId);
    if (row.live)
        return;
    state.db.prepare("UPDATE host_event SET status = ? WHERE id = ?").run(row.dead ? "dead" : "done", eventId);
}
/**
 * 这条广播投递是否已经失去订阅：本轮快照明确不含该类型才算退订；
 * 查询失败（快照缺失/有 error）不当作退订——故障与主动退订是两件事。
 */
function confirmedUnsubscribed(state, row, type) {
    const snap = state.round?.get(row.domain);
    if (!snap || snap.error)
        return false;
    return !snap.types.includes(type) && !snap.types.includes("*");
}
async function deliverOne(state, row) {
    const event = state.db
        .prepare("SELECT id, type, source, payload, mode, created_at FROM host_event WHERE id = ?")
        .get(row.event_id);
    const ts = state.opts.now();
    if (event && event.mode !== "targeted" && confirmedUnsubscribed(state, row, event.type)) {
        state.db
            .prepare("UPDATE host_event_delivery SET status = 'skipped', last_error = ?, updated_at = ? WHERE id = ?")
            .run("域已退订（运行时订阅集合不含该类型）", ts, row.id);
        state.opts.log("事件投递因域退订被跳过", row.action, event.type);
        finalizeEvent(state, row.event_id);
        return;
    }
    const attempts = row.attempts + 1;
    state.db
        .prepare("UPDATE host_event_delivery SET status = 'running', attempts = ?, started_at = ?, updated_at = ? WHERE id = ?")
        .run(attempts, ts, ts, row.id);
    try {
        if (!event)
            throw new Error("事件已不存在：" + row.event_id);
        const mode = event.mode === "targeted" ? "targeted" : "broadcast";
        // 定向投递每次重新解析目标入口：目标可能在这一轮被卸载/热重载改了 action 名，
        // 解析不到就按失败处理（进重试/死信），绝不悄悄改投给别人。
        let action = row.action;
        if (mode === "targeted" && state.opts.resolveOnEvent) {
            const hit = state.opts.resolveOnEvent(row.domain);
            if (!hit)
                throw new Error("定向投递目标已不可用（未安装或缺少 onEvent 消费入口）：" + row.domain);
            action = hit.action;
        }
        let payload = null;
        try {
            payload = JSON.parse(event.payload ?? "null");
        }
        catch {
            payload = event.payload;
        }
        await withTimeout(state.opts.invoke(action, {
            eventId: event.id,
            deliveryId: row.id,
            type: event.type,
            source: event.source,
            payload,
            createdAt: event.created_at,
            deliveryMode: mode,
        }, "plugin"), state.opts.deliveryTimeoutMs, () => "消费 action 执行超时（" + state.opts.deliveryTimeoutMs + "ms）");
        state.db
            .prepare("UPDATE host_event_delivery SET status = 'done', updated_at = ?, last_error = NULL WHERE id = ?")
            .run(state.opts.now(), row.id);
    }
    catch (error) {
        const message = String(error?.message ?? error).slice(0, 500);
        const time = state.opts.now();
        if (attempts >= state.opts.maxAttempts) {
            state.db
                .prepare("UPDATE host_event_delivery SET status = 'dead', last_error = ?, updated_at = ? WHERE id = ?")
                .run(message, time, row.id);
            state.opts.log("事件投递进入死信", row.action, message);
        }
        else {
            const delay = state.opts.retryBaseMs * 2 ** (attempts - 1);
            state.db
                .prepare("UPDATE host_event_delivery SET status = 'pending', next_at = ?, last_error = ?, updated_at = ? WHERE id = ?")
                .run(time + delay, message, time, row.id);
        }
    }
    finalizeEvent(state, row.event_id);
}
/** 后台分发：单飞，不抛错；批满了继续下一批。 */
export async function drain(state) {
    if (state.draining) {
        state.again = true;
        return;
    }
    state.draining = true;
    try {
        for (;;) {
            const ts = state.opts.now();
            recoverStale(state, ts);
            const work = pendingWork(state, ts);
            if (work.query) {
                try {
                    await ensureRound(state);
                }
                catch (error) {
                    state.opts.log("事件订阅查询整批失败，本轮按未订阅降级：", String(error?.message ?? error));
                }
            }
            const expanded = work.queued ? expandBroadcast(state, ts) : 0;
            const rows = state.db
                .prepare("SELECT id, event_id, domain, action, attempts FROM host_event_delivery WHERE status = 'pending' AND next_at <= ? ORDER BY next_at, rowid LIMIT ?")
                .all(ts, state.opts.batchSize);
            if (rows.length) {
                await Promise.all(rows.map((row) => deliverOne(state, row)));
            }
            if (!rows.length && expanded < state.opts.batchSize)
                break;
        }
    }
    catch (error) {
        state.opts.log("事件队列分发异常", String(error?.message ?? error));
    }
    finally {
        clearRound(state);
        state.draining = false;
        if (state.again) {
            state.again = false;
            schedule(state);
        }
    }
}
/** 清理终态事件与投递；失败不影响队列。 */
export function prune(state) {
    const cutoff = state.opts.now() - state.opts.retentionMs;
    try {
        state.db
            .prepare("DELETE FROM host_event_delivery WHERE event_id IN (SELECT id FROM host_event WHERE status IN ('done', 'dead') AND created_at < ?)")
            .run(cutoff);
        state.db.prepare("DELETE FROM host_event WHERE status IN ('done', 'dead') AND created_at < ?").run(cutoff);
    }
    catch (error) {
        state.opts.log("事件队列清理失败", String(error?.message ?? error));
    }
}
export function stats(state) {
    const events = {};
    for (const row of state.db.prepare("SELECT status, COUNT(*) AS n FROM host_event GROUP BY status").all()) {
        events[row.status] = row.n;
    }
    const deliveries = {};
    for (const row of state.db
        .prepare("SELECT status, COUNT(*) AS n FROM host_event_delivery GROUP BY status")
        .all()) {
        deliveries[row.status] = row.n;
    }
    return { queryDomains: state.queryDomains.size, events, deliveries };
}
/** 启动补扫：立刻分发一次，之后按间隔补捞重试。 */
export function start(state) {
    prune(state);
    state.lastPrune = state.opts.now();
    void drain(state);
    if (!state.sweep) {
        state.sweep = setInterval(() => {
            if (state.opts.now() - state.lastPrune > 3600_000) {
                state.lastPrune = state.opts.now();
                prune(state);
            }
            void drain(state);
        }, state.opts.sweepIntervalMs);
        state.sweep.unref?.();
    }
}
export function stop(state) {
    if (state.timer) {
        clearTimeout(state.timer);
        state.timer = undefined;
    }
    if (state.sweep) {
        clearInterval(state.sweep);
        state.sweep = undefined;
    }
}
