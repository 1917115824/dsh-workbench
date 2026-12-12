// @ts-nocheck
/**
 * 资源树的增删改移。
 *
 * 与任务域 task_node 的路径模型一致：path 只含 id 链，改名不动 path，
 * 移动一次改写整棵子树的前缀，删除只打墓碑、不动对象。
 */
import { now, tx } from "../db.js";
import { cleanName, displayPath, domainError, insertDir, placement, resequence, siblingExists } from "./names.js";
import { liveRefs } from "./store.js";
export function getRow(db, id, { includeDeleted = false } = {}) {
    const row = db.prepare("SELECT * FROM resource WHERE id=?").get(String(id));
    if (!row)
        throw domainError("not_found", "资源不存在");
    if (!includeDeleted && row.deleted_at)
        throw domainError("not_found", "资源已在回收站");
    return row;
}
export function childrenOf(db, parentId, { includeDeleted = false } = {}) {
    const where = includeDeleted ? "" : " AND deleted_at IS NULL";
    return db
        .prepare("SELECT * FROM resource WHERE parent_id=?" + where + " ORDER BY kind='dir' DESC, sort, id")
        .all(String(parentId || "0"));
}
/** 整棵子树（含自己）：path 前缀必须带尾斜杠，避免 a 前缀误中 ab。 */
export function subtreeOf(db, row) {
    return db.prepare("SELECT * FROM resource WHERE id=? OR path LIKE ? ORDER BY depth, sort, id").all(row.id, row.path + "%");
}
export function mkdir(api, { parentId, parentPath, name }) {
    const db = api.db;
    return tx(db, () => {
        let pid = "0";
        if (parentId && parentId !== "0") {
            const parent = getRow(db, parentId);
            if (parent.kind !== "dir")
                throw domainError("not_a_dir", "目标不是目录");
            pid = parent.id;
        }
        else if (parentPath) {
            pid = resolveDirId(db, parentPath);
        }
        const id = insertDir(db, pid, name, now());
        return { id, path: displayPath(db, id) };
    });
}
function resolveDirId(db, pathText) {
    const segments = String(pathText || "").split("/").filter(Boolean);
    let parent = "0";
    for (const segment of segments) {
        const clean = cleanName(segment, "dir");
        const row = db
            .prepare("SELECT id FROM resource WHERE parent_id=? AND name_key=? AND kind='dir' AND deleted_at IS NULL")
            .get(parent, clean.nameKey);
        if (!row)
            throw domainError("target_dir_not_found", "目录不存在：" + pathText);
        parent = row.id;
    }
    return parent;
}
export function rename(api, { id, name }) {
    const db = api.db;
    return tx(db, () => {
        const row = getRow(db, id);
        const clean = cleanName(name, row.kind);
        if (siblingExists(db, row.parent_id, clean.nameKey, row.id))
            throw domainError("name_conflict", "同一目录下已有同名项");
        const ts = now();
        db.prepare("UPDATE resource SET name=?,name_key=?,ext=?,mime=?,updated_at=?,rev=rev+1 WHERE id=?").run(clean.name, clean.nameKey, clean.ext, clean.mime, ts, row.id);
        return { id: row.id, name: clean.name, path: displayPath(db, row.id) };
    });
}
/**
 * 批量移动。目录连整棵子树一起走：
 * - 环检测 target.path 以 source.path 开头 → cycle；
 * - newPath = target.path + source.id + "/"，delta = target.depth + 1 - source.depth；
 * - 子树每行换 path 前缀、depth += delta，根行改 parent_id；
 * - 一个事务完成，再重排新旧父的 sort。
 */
export function move(api, { ids, targetDirId, targetDirPath }) {
    const db = api.db;
    const list = (Array.isArray(ids) ? ids : [ids]).map(String).filter(Boolean);
    if (!list.length)
        throw domainError("bad_request", "ids 不能为空");
    if (list.length > 1000)
        throw domainError("too_many", "一次最多移动 1000 个节点");
    return tx(db, () => {
        const target = resolveDirId(db, targetDirPath || "") || "0";
        const targetRow = target === "0" ? { id: "0", path: "/", depth: -1, kind: "dir" } : getRow(db, target);
        if (targetRow.kind !== "dir")
            throw domainError("not_a_dir", "目标不是目录");
        if (target !== "0" && targetRow.depth + 1 > 8)
            throw domainError("too_deep", "移动后超过 8 层");
        const ts = now();
        const oldParents = new Set();
        for (const id of list) {
            const source = getRow(db, id);
            if (source.id === targetRow.id)
                throw domainError("cycle", "不能把目录移动到它自己里面");
            if (source.kind === "dir" && targetRow.path.startsWith(source.path))
                throw domainError("cycle", "不能移动到自己的子树里");
            if (siblingExists(db, targetRow.id, source.name_key, source.id))
                throw domainError("name_conflict", "目标目录下已有同名项");
            const newPath = targetRow.path + source.id + "/";
            const delta = targetRow.depth + 1 - Number(source.depth);
            oldParents.add(source.parent_id);
            db.prepare("UPDATE resource SET parent_id=?,path=?,depth=depth+?,updated_at=?,rev=rev+1 WHERE id=?").run(targetRow.id, newPath, delta, ts, source.id);
            const children = db.prepare("SELECT id,path FROM resource WHERE path LIKE ? AND id<>?").all(source.path + "%", source.id);
            const stmt = db.prepare("UPDATE resource SET path=?,depth=depth+?,updated_at=?,rev=rev+1 WHERE id=?");
            for (const child of children) {
                stmt.run(newPath + String(child.path).slice(source.path.length), delta, ts, child.id);
            }
            // 目标目录里的顺序接在末尾。
            const last = db.prepare("SELECT COALESCE(MAX(sort),-1)+1 AS n FROM resource WHERE parent_id=? AND deleted_at IS NULL AND id<>?").get(targetRow.id, source.id);
            db.prepare("UPDATE resource SET sort=? WHERE id=?").run(Number(last.n), source.id);
        }
        resequence(db, targetRow.id);
        for (const pid of oldParents)
            resequence(db, pid);
        return { moved: list.length, targetDirId: targetRow.id };
    });
}
/** 递归删除：整棵子树打同一个 deleted_root_id，恢复按批还原。 */
export function remove(api, { ids, recursive = false }) {
    const db = api.db;
    const list = (Array.isArray(ids) ? ids : [ids]).map(String).filter(Boolean);
    return tx(db, () => {
        const ts = now();
        let count = 0;
        for (const id of list) {
            const row = getRow(db, id);
            const subtree = subtreeOf(db, row);
            if (row.kind === "dir" && subtree.length > 1 && !recursive)
                throw domainError("not_empty", "目录里还有内容，需要递归删除");
            const batch = row.id;
            const stmt = db.prepare("UPDATE resource SET deleted_at=?,deleted_root_id=?,updated_at=?,rev=rev+1 WHERE id=? AND deleted_at IS NULL");
            for (const node of subtree) {
                if (node.deleted_at)
                    continue;
                stmt.run(ts, batch, ts, node.id);
                count += 1;
            }
        }
        return { deleted: count };
    });
}
/** 按批恢复：之前被单独删过的子节点（批号是它自己）不会跟着回来。 */
export function restore(api, { ids }) {
    const db = api.db;
    const list = (Array.isArray(ids) ? ids : [ids]).map(String).filter(Boolean);
    return tx(db, () => {
        const ts = now();
        let count = 0;
        for (const id of list) {
            const row = db.prepare("SELECT * FROM resource WHERE id=?").get(String(id));
            if (!row || !row.deleted_at)
                continue;
            const batchId = row.deleted_root_id || row.id;
            const batch = db.prepare("SELECT * FROM resource WHERE deleted_root_id=? AND deleted_at IS NOT NULL ORDER BY depth, id").all(batchId);
            let parentId = row.parent_id;
            const parent = db.prepare("SELECT id,kind,path,depth FROM resource WHERE id=? AND deleted_at IS NULL AND kind='dir'").get(parentId);
            if (!parent)
                parentId = "0";
            const base = parent ? parent.path : "/";
            const baseDepth = parent ? Number(parent.depth) : -1;
            for (const node of batch) {
                if (siblingExists(db, node.parent_id, node.name_key, node.id) && node.id !== batchId) {
                    throw domainError("name_conflict", "原位置已有同名项，无法整批恢复");
                }
                const path = node.id === batchId ? base + node.id + "/" : String(node.path);
                db.prepare("UPDATE resource SET deleted_at=NULL,deleted_root_id=NULL,parent_id=?,path=?,depth=?,updated_at=?,rev=rev+1 WHERE id=?").run(node.id === batchId ? (parent ? parent.id : "0") : node.parent_id, path, node.id === batchId ? baseDepth + 1 : Number(node.depth), ts, node.id);
                count += 1;
            }
            resequence(db, parent ? parent.id : "0");
        }
        return { restored: count };
    });
}
/** 永久删除行；对象与 blob 行由 GC 按引用回收。 */
export function purge(api, { ids, recursive = false }) {
    const db = api.db;
    const list = (Array.isArray(ids) ? ids : [ids]).map(String).filter(Boolean);
    return tx(db, () => {
        let count = 0;
        for (const id of list) {
            const row = db.prepare("SELECT * FROM resource WHERE id=?").get(String(id));
            if (!row)
                continue;
            const subtree = subtreeOf(db, row);
            if (row.kind === "dir" && subtree.length > 1 && !recursive)
                throw domainError("not_empty", "目录里还有内容，需要递归删除");
            for (const node of subtree) {
                db.prepare("DELETE FROM resource WHERE id=?").run(node.id);
                db.prepare("DELETE FROM resource_origin_local WHERE resource_id=?").run(node.id);
                count += 1;
            }
        }
        return { purged: count };
    });
}
/** 回收站列表：按批次（deleted_root_id）聚合，给出根节点与数量。 */
export function trashBatches(db) {
    const rows = db
        .prepare("SELECT deleted_root_id AS batch, COUNT(*) AS n, SUM(COALESCE(size,0)) AS bytes, MAX(deleted_at) AS at FROM resource WHERE deleted_at IS NOT NULL GROUP BY deleted_root_id ORDER BY at DESC")
        .all();
    return rows.map((row) => {
        const head = db.prepare("SELECT id,name,kind,parent_id FROM resource WHERE id=?").get(row.batch);
        return {
            batch: row.batch,
            name: head ? head.name : "(已清理)",
            kind: head ? head.kind : "file",
            path: head ? displayPath(db, head.parent_id) : "/",
            count: Number(row.n),
            bytes: Number(row.bytes) || 0,
            deletedAt: Number(row.at) || 0,
        };
    });
}
/** 目录详情里的「N 项 · 总大小」。 */
export function dirSummary(db, id) {
    const row = db.prepare("SELECT COUNT(*) n, COALESCE(SUM(size),0) bytes FROM resource WHERE parent_id=? AND deleted_at IS NULL").get(String(id));
    return { count: Number(row.n), bytes: Number(row.bytes) };
}
/** 删除/清空后，把本机无引用的 blob 行标出来，交给 GC。 */
export function unreferencedBlobs(db) {
    return db
        .prepare("SELECT b.sha256,b.size FROM resource_blob b WHERE NOT EXISTS (SELECT 1 FROM resource r WHERE r.sha256=b.sha256 AND r.kind='file' AND (r.deleted_at IS NULL OR r.deleted_at > ?))")
        .all(0);
}
export { displayPath, liveRefs, placement };
