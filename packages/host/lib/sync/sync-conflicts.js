import { applyIncoming, incomingTransaction } from "./sync-incoming.js";
import { parseObject } from "./sync-values.js";
/**
 * 冲突留档：v3 的 LWW 是自动裁决的，写进来时 resolved_at 就是「自动处置时间」，
 * 因此这里不是「待办列表」而是「云端曾覆盖本地的记录」，按时间倒序给出最近的若干条。
 */
export function listConflicts(db, limit = 100) {
    return db.prepare("SELECT * FROM conflict_shadow ORDER BY id DESC LIMIT ?").all(Math.max(1, Math.min(500, Number(limit) || 100)));
}
/** 清理已自动处置的留档：只删本地记录，不动任何业务数据；返回删除条数。 */
export function pruneConflicts(db) {
    const result = db.prepare("DELETE FROM conflict_shadow WHERE resolved_at IS NOT NULL").run();
    return Number(result.changes ?? 0);
}
/** Domain declarations are required for domain-specific validation during manual resolution. */
export function resolveConflict(db, id, action, now, domains = []) {
    return incomingTransaction(db, () => {
        const shadow = db.prepare("SELECT * FROM conflict_shadow WHERE id=?").get(id);
        if (!shadow)
            return false;
        if (action === "dismiss") {
            db.prepare("DELETE FROM conflict_shadow WHERE id=?").run(id);
            return true;
        }
        const name = String(shadow.table_name);
        const table = domains.flatMap(d => d.sync?.tables ?? []).find(t => t.name === name) ?? { name };
        const row = parseObject(action === "keep_server" ? shadow.server_payload : shadow.local_payload);
        if (!row)
            return false;
        if (row.id !== shadow.row_id)
            throw new Error("SYNC_ROW_ID_MISMATCH");
        if (action === "keep_local") {
            row.updated_at = Math.max(Number(row.updated_at) || 0, Number(shadow.server_updated_at) || 0, now) + 1;
            row.rev = (Number(row.rev) || 1) + 1;
        }
        if (!applyIncoming(db, table, row, Number(row.updated_at) || now, undefined, true))
            return false;
        db.prepare("DELETE FROM conflict_shadow WHERE id=?").run(id);
        return true;
    });
}
