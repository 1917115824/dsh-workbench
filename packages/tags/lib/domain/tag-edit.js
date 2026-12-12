/**
 * 标签的表现层三字段与合并 / 引用详情：颜色、分组、引用。
 *
 * 为什么单开一个域模块：这三件事只读写 tag / tag_mapping 的少量列，和 tags.js 的
 * 创建、改名、删除主流程没有共享状态，拆开后 tags.js 才能留在单文件规模以内。
 * 口径：颜色只存调色板下标（0–7），不存死色值；分组空串=未分组。
 */
import { now, idOf, tx, rowTag, formatTime } from "../db/db.js";

/** 取存活标签；软删的不算。 */
function getTag(db, id) {
  const key = idOf(id);
  if (!key) return null;
  return db.prepare("SELECT * FROM tag WHERE id=? AND deleted_at IS NULL").get(key) || null;
}

const MAX_GROUP = 32;

/** 分组名规整：空串表示未分组，去掉首尾空白，超长直接拒绝。 */
function groupArg(raw) {
  const value = String(raw === undefined || raw === null ? "" : raw).trim();
  if (value.length > MAX_GROUP) throw new Error("分组名不能超过 " + MAX_GROUP + " 个字符");
  return value;
}

/** 颜色索引规整：空串=跟随后端取色规则，否则必须是 0–7 的调色板下标（不存死色值）。 */
function colorArg(raw) {
  if (raw === undefined || raw === null || raw === "") return "";
  const text = String(raw).trim();
  if (!/^[0-7]$/.test(text)) throw new Error("颜色必须是 0–7 的调色板下标或空");
  return text;
}

/** 就地改色 / 改分组：只动表现层两个字段，名称与映射不受影响。 */
export function setStyleTag(db, args, origin, api) {
  const id = idOf(args && (args.id || args.tagId));
  if (!id) throw new Error("id 不能为空");
  const row = getTag(db, id);
  if (!row) throw new Error("标签不存在：" + id);
  const hasColor = args && args.color !== undefined;
  const hasGroup = args && (args.group !== undefined || args.groupName !== undefined);
  if (!hasColor && !hasGroup) throw new Error("至少要提供 color 或 group 之一");
  const color = hasColor ? colorArg(args.color) : String(row.color === null || row.color === undefined ? "" : row.color);
  const group = hasGroup ? groupArg(args.group !== undefined ? args.group : args.groupName) : String(row.group_name || "");
  if (color === String(row.color || "") && group === String(row.group_name || "")) {
    return { id: id, tag: rowTag(row), changed: false };
  }
  const ts = now();
  db.prepare("UPDATE tag SET color=?, group_name=?, updated_at=?, rev=rev+1 WHERE id=?").run(color, group, ts, id);
  api.emit("tags-changed", { id: id, op: "style", name: String(row.name || ""), color: color, group: group });
  return { id: id, tag: rowTag(getTag(db, id)), changed: true };
}

/**
 * 合并标签：把源标签的存活映射改挂到目标标签，再软删源标签。
 * 目标已有同一对象的映射时，源映射直接软删（跳过），不会产生重复关联。
 */
export function mergeTags(db, args, origin, api) {
  const sourceId = idOf(args && (args.sourceId || args.id || args.from));
  const targetId = idOf(args && (args.targetId || args.to || args.into));
  if (!sourceId || !targetId) throw new Error("sourceId 与 targetId 都不能为空");
  if (sourceId === targetId) throw new Error("不能把标签合并到自己");
  const source = getTag(db, sourceId);
  const target = getTag(db, targetId);
  if (!source) throw new Error("标签不存在：" + sourceId);
  if (!target) throw new Error("标签不存在：" + targetId);
  const ts = now();
  let moved = 0;
  let skipped = 0;
  tx(db, function () {
    const rows = db.prepare("SELECT * FROM tag_mapping WHERE tag_id=? AND deleted_at IS NULL").all(sourceId);
    for (const mapping of rows) {
      const taken = db.prepare(
        "SELECT id FROM tag_mapping WHERE tag_id=? AND item_id=? AND item_type=? AND deleted_at IS NULL",
      ).get(targetId, String(mapping.item_id), String(mapping.item_type));
      if (taken) {
        db.prepare("UPDATE tag_mapping SET deleted_at=?, updated_at=?, rev=rev+1 WHERE id=?").run(ts, ts, String(mapping.id));
        skipped += 1;
        continue;
      }
      db.prepare("UPDATE tag_mapping SET tag_id=?, updated_at=?, rev=rev+1 WHERE id=?").run(targetId, ts, String(mapping.id));
      moved += 1;
    }
    // 目标没有颜色/分组时继承源标签的表现层字段，避免合并后看起来「样式丢了」。
    const nextColor = String(target.color || "") || String(source.color || "");
    const nextGroup = String(target.group_name || "") || String(source.group_name || "");
    db.prepare("UPDATE tag SET color=?, group_name=?, updated_at=?, rev=rev+1 WHERE id=?").run(nextColor, nextGroup, ts, targetId);
    db.prepare("UPDATE tag SET deleted_at=?, updated_at=?, rev=rev+1 WHERE id=?").run(ts, ts, sourceId);
  });
  api.emit("tags-changed", { id: sourceId, op: "merge", name: String(source.name || ""), mergedInto: targetId });
  return {
    id: sourceId,
    mergedInto: targetId,
    movedMappings: moved,
    skippedMappings: skipped,
    tag: rowTag(getTag(db, targetId)),
  };
}
