export function emptyDelta() {
    return { inserted: 0, updated: 0, deleted: 0 };
}
export function addDelta(into, from) {
    into.inserted += from.inserted;
    into.updated += from.updated;
    into.deleted += from.deleted;
}
/** 行内容指纹：键排序后的 JSON，用来判断「这一行是不是真的改过」。 */
function fingerprint(row) {
    const keys = Object.keys(row).sort();
    return JSON.stringify(keys.map((k) => [k, row[k] ?? null]));
}
/**
 * 两份行集合的增删改差异。树表用它算真实差异：整表上传的行数不是变更量。
 * updated_at 也算内容（reconcile 会保留较新一侧的时间戳）。
 */
export function diffRows(before, after) {
    const delta = emptyDelta();
    const beforeMap = new Map();
    for (const row of before)
        beforeMap.set(String(row.id), row);
    const afterIds = new Set();
    for (const row of after) {
        const id = String(row.id);
        afterIds.add(id);
        const prev = beforeMap.get(id);
        if (!prev)
            delta.inserted += 1;
        else if (fingerprint(prev) !== fingerprint(row))
            delta.updated += 1;
    }
    for (const id of beforeMap.keys())
        if (!afterIds.has(id))
            delta.deleted += 1;
    return delta;
}
