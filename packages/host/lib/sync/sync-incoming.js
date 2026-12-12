import { applyRemoteUpsert, writeConflict } from "../core/index.js";
/** All inbound paths, including manual resolution, share atomic domain validation. */
export function incomingTransaction(db, fn) {
    db.exec("SAVEPOINT sync_incoming");
    try {
        const result = fn();
        db.exec("RELEASE sync_incoming");
        return result;
    }
    catch (error) {
        db.exec("ROLLBACK TO sync_incoming; RELEASE sync_incoming");
        throw error;
    }
}
/**
 * 远端行缺列时用本机同 id 行补齐。
 * 旧版本推送过「只含 id 与少数字段」的变更日志 payload，云端照存，回传时整行替换就会
 * 撞上 NOT NULL 列缺失，导致整张表每轮同步都失败（tag_mapping 就是因为 9 条缺
 * created_at 的记录被卡死）。补齐只补远端没给的列，远端给了的值一律优先。
 */
function fillMissingFromLocal(remote, local) {
    const missing = Object.keys(local).filter((column) => remote[column] === undefined);
    if (!missing.length)
        return remote;
    const merged = { ...remote };
    for (const column of missing)
        merged[column] = local[column];
    return merged;
}
const columnCache = new WeakMap();
/** 读表结构（缓存），用于丢掉远端行里表里并不存在的列。 */
function tableColumns(db, table) {
    let perDb = columnCache.get(db);
    if (!perDb) {
        perDb = new Map();
        columnCache.set(db, perDb);
    }
    let columns = perDb.get(table);
    if (!columns) {
        const info = db.prepare("PRAGMA table_info(" + table + ")").all();
        columns = new Set(info.map((column) => column.name));
        perDb.set(table, columns);
    }
    return columns;
}
/**
 * 远端行可能带表里不存在的列：早期版本把接口入参（camelCase）直接写进变更日志，
 * 这种 payload 回传到某台宿主机上再 INSERT 会报 no such column。未知列一律丢弃，
 * 缺失的列交给 fillMissingFromLocal 用本机行补齐。
 */
function dropUnknownColumns(db, table, row) {
    const columns = tableColumns(db, table);
    let dirty = false;
    const cleaned = {};
    for (const key of Object.keys(row)) {
        if (columns.has(key))
            cleaned[key] = row[key];
        else
            dirty = true;
    }
    return dirty ? cleaned : row;
}
export function applyIncoming(db, table, input, serverTs, repair, force = false) {
    return incomingTransaction(db, () => {
        const local = db.prepare("SELECT * FROM " + table.name + " WHERE id=?").get(String(input.id));
        const context = { db, row: input, local: local ?? null };
        const normalized = table.normalizeIncoming?.(context) ?? input;
        const cleaned = dropUnknownColumns(db, table.name, normalized);
        const row = local ? fillMissingFromLocal(cleaned, local) : cleaned;
        if (row.id !== input.id)
            throw new Error("SYNC_ROW_ID_CHANGED");
        const keys = table.uniqueKeys;
        if (keys?.length && (table.uniquePolicy ?? "lww-tombstone") === "lww-tombstone" && row.deleted_at === null) {
            for (const key of keys) {
                if (!key.length || key.some(c => row[c] == null))
                    continue;
                const other = db.prepare("SELECT * FROM " + table.name + " WHERE deleted_at IS NULL AND " + key.map(c => c + "=?").join(" AND ") + " AND id<>? ORDER BY updated_at DESC LIMIT 1")
                    .get(...key.map(c => row[c]), String(row.id));
                if (!other)
                    continue;
                const localTs = Number(other.updated_at) || 0, remoteTs = Number(row.updated_at) || serverTs;
                if (localTs > remoteTs) {
                    writeConflict(db, table.name, row.id, "unique", "local", other, row, remoteTs, localTs);
                    return false;
                }
                const ts = Math.max(localTs, remoteTs);
                db.prepare("UPDATE " + table.name + " SET deleted_at=?,updated_at=?,rev=rev+1 WHERE id=?").run(ts, ts, other.id);
                const tomb = db.prepare("SELECT * FROM " + table.name + " WHERE id=?").get(other.id);
                repair?.(tomb);
                writeConflict(db, table.name, row.id, "unique", "server", other, row, remoteTs, localTs);
            }
        }
        // 远端更旧就别覆盖本机：LWW 里「更新的一方胜」，云端送来比本机旧的行只可能是
        // 云端那份还没被本机最新改动追上（例如本机刚回填、云端仍是旧副本）。此时保住本机，
        // 下一轮推送会把云端抬到同一版本——反过来直接落地就会丢掉本机刚写入的字段
        // （2026-12-02 的「接取时间被旧云端副本抹掉」就是这条路径）。
        if (!force && local) {
            const remoteTs = Number(row.updated_at) || Number(serverTs) || 0;
            const localTs = Number(local.updated_at) || 0;
            if (remoteTs < localTs)
                return false;
        }
        let applied;
        if (force) {
            const cols = Object.keys(row);
            db.prepare("DELETE FROM " + table.name + " WHERE id=?").run(row.id);
            db.prepare("INSERT INTO " + table.name + " (" + cols.join(",") + ") VALUES(" + cols.map(() => "?").join(",") + ")").run(...cols.map(c => row[c]));
            applied = true;
        }
        else
            applied = applyRemoteUpsert(db, table.name, row, serverTs);
        if (applied)
            table.afterApply?.({ db, row, local: local ?? null });
        return applied;
    });
}
