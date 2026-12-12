// @ts-nocheck
/**
 * 整表同步的树收敛：resource 用 strategy "whole"，
 * 宿主把远端整表与本机整表交进来，这里合并、修孤儿、断环、重算 path/depth/sort，
 * 同级同名直接抛 PATH_AMBIGUOUS 拒绝收敛——树不允许歧义。
 */
import { domainError } from "./kernel/names.js";
function mergeRows(remoteRows, localRows) {
    const byId = new Map();
    for (const row of localRows || [])
        byId.set(String(row.id), row);
    for (const row of remoteRows || []) {
        const id = String(row.id);
        const mine = byId.get(id);
        if (!mine) {
            byId.set(id, row);
            continue;
        }
        const revA = Number(row.rev) || 0;
        const revB = Number(mine.rev) || 0;
        const atA = Number(row.updated_at) || 0;
        const atB = Number(mine.updated_at) || 0;
        if (revA > revB || (revA === revB && atA >= atB))
            byId.set(id, row);
    }
    return [...byId.values()];
}
/** 从 id 向上找祖先；遇到不存在的父视为根，遇到环返回 null 由调用方挂根。 */
function ancestorChain(rowsById, id) {
    const chain = [];
    const seen = new Set();
    let current = rowsById.get(String(id));
    while (current && current.parent_id && current.parent_id !== "0") {
        const parentId = String(current.parent_id);
        if (seen.has(parentId))
            return null;
        seen.add(parentId);
        const parent = rowsById.get(parentId);
        if (!parent)
            return chain;
        chain.push(parent);
        current = parent;
    }
    return chain;
}
function normalize(rows) {
    const live = rows.filter((row) => !row.deleted_at);
    const byId = new Map(live.map((row) => [String(row.id), row]));
    const result = rows.map((row) => ({ ...row }));
    const index = new Map(result.map((row) => [String(row.id), row]));
    const tombstoned = new Set(result.filter((row) => row.deleted_at).map((row) => String(row.id)));
    // 1. 修孤儿：父不在活集合里（被永久删除或从未同步到）就挂到库根。
    for (const row of result) {
        if (row.deleted_at)
            continue;
        row.parent_id = row.parent_id || "0";
        if (row.parent_id !== "0") {
            const parent = index.get(String(row.parent_id));
            if (!parent || parent.deleted_at)
                row.parent_id = "0";
        }
    }
    // 2. 断环：祖先链出现重复就挂根。
    for (const row of result) {
        if (row.deleted_at || row.parent_id === "0")
            continue;
        if (ancestorChain(index, row.id) === null)
            row.parent_id = "0";
    }
    // 3. 同级同名检查（只算活行）。
    const seen = new Map();
    for (const row of result) {
        if (row.deleted_at)
            continue;
        const key = row.parent_id + "\u0000" + row.name_key;
        const other = seen.get(key);
        if (other) {
            throw domainError("path_ambiguous", "同一目录下出现同名项：" + row.name, { ids: [other, row.id] });
        }
        seen.set(key, row.id);
    }
    // 4. 计算 path/depth 与兄弟顺序。
    const children = new Map();
    for (const row of result) {
        if (row.deleted_at)
            continue;
        const key = String(row.parent_id);
        if (!children.has(key))
            children.set(key, []);
        children.get(key).push(row);
    }
    const order = (a, b) => Number(a.sort) - Number(b.sort) || String(a.id).localeCompare(String(b.id));
    for (const list of children.values())
        list.sort(order);
    const walk = (parentId, basePath, depth) => {
        for (const row of children.get(parentId) || []) {
            row.path = basePath + row.id + "/";
            row.depth = depth;
            if (row.kind === "dir")
                walk(row.id, row.path, depth + 1);
        }
    };
    walk("0", "/", 0);
    // 5. 兄弟 sort 重排成 0..n-1，避免远端传来的空洞影响插入位置。
    for (const [parentId, list] of children) {
        list.forEach((row, i) => {
            row.sort = i;
        });
        void parentId;
    }
    void byId;
    void tombstoned;
    return result;
}
export function reconcileResourceTree(remoteRows, localRows) {
    return normalize(mergeRows(remoteRows, localRows));
}
