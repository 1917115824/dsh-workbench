import { readProbe } from "./subscriptions.js";
function latestSnapshot(state, domain, action) {
    const round = state.round?.get(domain);
    if (round)
        return round;
    const probe = readProbe(state, domain);
    if (probe)
        return probe;
    return { action, types: [], queriedAt: 0, durationMs: 0, error: null };
}
export function describeDomain(state, domain, events) {
    const publishes = (events?.publishes || []).map((decl) => {
        const mode = decl.mode === "targeted" ? "targeted" : "broadcast";
        const row = state.db
            .prepare("SELECT COUNT(*) AS n, MAX(created_at) AS lastAt FROM host_event WHERE source = ? AND type = ?")
            .get(domain, decl.type);
        const latest = state.db
            .prepare("SELECT status FROM host_event WHERE source = ? AND type = ? ORDER BY created_at DESC LIMIT 1")
            .get(domain, decl.type);
        return {
            type: decl.type,
            description: decl.description,
            mode,
            targets: mode === "targeted" ? (decl.targets || []).map(String) : undefined,
            sent: row?.n ?? 0,
            lastAt: row?.lastAt ?? undefined,
            lastStatus: latest?.status,
        };
    });
    // 定向收件对账：别人按白名单点名发给我的事件，与「我订阅的广播」分开展示。
    const receives = state.db
        .prepare("SELECT e.type AS type, e.source AS source, COUNT(*) AS n, MAX(e.created_at) AS lastAt FROM host_event_delivery d JOIN host_event e ON e.id = d.event_id WHERE d.domain = ? AND e.mode = 'targeted' GROUP BY e.type, e.source ORDER BY lastAt DESC LIMIT 50")
        .all(domain).map((row) => ({ type: row.type, from: row.source, delivered: row.n, lastAt: row.lastAt ?? undefined }));
    const queryAction = state.queryDomains.get(domain);
    if (!queryAction)
        return { domain, publishes, receives, listens: [], subscriptions: [] };
    const snap = latestSnapshot(state, domain, queryAction);
    const counts = {};
    for (const hit of state.db
        .prepare("SELECT d.status AS status, COUNT(*) AS n FROM host_event_delivery d JOIN host_event e ON e.id = d.event_id WHERE d.domain = ? AND d.action = ? AND e.mode = 'broadcast' GROUP BY d.status")
        .all(domain, queryAction)) {
        counts[hit.status] = hit.n;
    }
    const err = state.db
        .prepare("SELECT d.last_error AS last_error FROM host_event_delivery d JOIN host_event e ON e.id = d.event_id WHERE d.domain = ? AND d.action = ? AND e.mode = 'broadcast' AND d.last_error <> '' ORDER BY d.updated_at DESC LIMIT 1")
        .get(domain, queryAction);
    const subscriptions = snap.types.map((type) => ({
        type,
        action: queryAction,
        mode: "broadcast",
        createdAt: snap.queriedAt,
        done: counts.done ?? 0,
        dead: counts.dead ?? 0,
        pending: counts.pending ?? 0,
        lastError: err?.last_error || undefined,
    }));
    const listens = snap.types.map((type) => ({
        type,
        registered: true,
        actions: [queryAction],
    }));
    return {
        domain,
        publishes,
        receives,
        listens,
        subscriptions,
        query: {
            action: queryAction,
            types: snap.types,
            queriedAt: snap.queriedAt || null,
            durationMs: snap.durationMs,
            error: snap.error,
            degraded: !!snap.error,
        },
    };
}
