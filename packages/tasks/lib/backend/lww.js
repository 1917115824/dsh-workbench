/**
 * 跨插件共享的 LWW 合并骨架：tasks 与 sites 的整表同步都按 updated_at 取最新一版。
 *
 * 两个域的差异只有增强项，统一用 hooks 注入，骨架本身不感知业务字段：
 * - hooks.missingColumn(row, localRow)：远端行胜出时的缺列保护。旧端省略某列（如 description）
 *   时用本地值补回，避免升级后新列被整列覆盖成空；只有远端胜出才需要处理。
 * - hooks.normalizeRow(row)：合并完成后逐行归一（补默认值、统一类型），返回新行对象。
 * - hooks.checkSiblingConflicts(liveRows)：存活行的同级同名冲突检测；抛错即阻断本次收敛，
 *   调用方保证传入的行对象不会被改写，失败后可直接重试。
 *
 * 约定：胜负只看 updated_at，时间戳相等时远端胜出（与历史实现一致）；合并不修改入参行，
 * 也不写数据库，调用方负责落库与推送。
 */

/** 行是否存活（没有软删墓碑）。墓碑仍参与 stableTs 与合并，只是不参与冲突检测。 */
export function isLiveRow(row) {
  return !!row && (row.deleted_at === null || row.deleted_at === undefined);
}

/** 合并基准时间戳：所有行（含墓碑）updated_at 的最大值，缺失按 0 计。 */
export function stableTs(rows) {
  let max = 0;
  for (const row of rows) max = Math.max(max, Number(row.updated_at) || 0);
  return max;
}

/**
 * 把远端行按 updated_at 合并进本地行集合。
 * @param {Array<object>} remoteRows 远端快照行。
 * @param {Array<object>} localRows 本地行；同 id 时作为被比较的一方。
 * @param {{ missingColumn?: Function, normalizeRow?: Function, checkSiblingConflicts?: Function }} [hooks]
 * @returns {Array<object>} 合并后的行，顺序为本地先插入、远端新行随后插入。
 */
export function mergeRows(remoteRows, localRows, hooks = {}) {
  const { missingColumn, normalizeRow, checkSiblingConflicts } = hooks || {};
  const map = new Map();
  for (const row of localRows || []) if (row && row.id) map.set(String(row.id), row);
  for (const row of remoteRows || []) {
    if (!row || !row.id) continue;
    const id = String(row.id);
    const cur = map.get(id);
    // 远端严格更新或时间戳相同才覆盖；时间戳更旧的行直接丢弃，交给 stableTs 判断快照版本。
    if (!cur || (Number(row.updated_at) || 0) >= (Number(cur.updated_at) || 0)) {
      map.set(id, missingColumn ? missingColumn(row, cur) : row);
    }
  }
  let merged = [...map.values()];
  if (normalizeRow) merged = merged.map((row) => normalizeRow(row));
  if (checkSiblingConflicts) checkSiblingConflicts(merged.filter(isLiveRow));
  return merged;
}
