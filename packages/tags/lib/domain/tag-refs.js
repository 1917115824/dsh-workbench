/**
 * 标签引用详情：某个标签挂到了哪些业务对象上。
 *
 * 只有「完整引用列表」需要单独一屏（窄屏 full 页），所以查询放在独立模块里，
 * 与标签本身的读写解耦；返回值带按类型汇总的 counts，前端先用它画类型筛选。
 */

import { idOf, formatTime } from "../db/db.js";
import { pageArgs } from "./paging.js";

/** 引用详情：某标签挂到了哪些业务对象上，按类型汇总 + 分页明细。 */
export function tagReferences(db, args) {
  const id = idOf(args && (args.id || args.tagId));
  if (!id) throw new Error("id 不能为空");
  const { pageNumber, pageSize } = pageArgs(args || {});
  const itemType = args && args.itemType ? String(args.itemType).trim() : "";
  const where = ["m.tag_id=?", "m.deleted_at IS NULL"];
  const params = [id];
  if (itemType) { where.push("m.item_type=?"); params.push(itemType); }
  const whereSql = where.join(" AND ");
  const totalStmt = db.prepare("SELECT COUNT(*) AS n FROM tag_mapping m WHERE " + whereSql);
  const total = Number(totalStmt.get(...params).n || 0);
  const pageStmt = db.prepare(
    "SELECT m.id, m.item_id, m.item_type, m.created_at FROM tag_mapping m WHERE " + whereSql +
      " ORDER BY m.created_at DESC LIMIT ? OFFSET ?",
  );
  const rows = pageStmt.all(...params, pageSize, (pageNumber - 1) * pageSize);
  const counts = db.prepare(
    "SELECT item_type, COUNT(*) AS n FROM tag_mapping WHERE tag_id=? AND deleted_at IS NULL GROUP BY item_type ORDER BY n DESC",
  ).all(id);
  return {
    tagId: id,
    current: pageNumber,
    size: pageSize,
    total: total,
    pages: total ? Math.ceil(total / pageSize) : 0,
    itemType: itemType,
    counts: counts.map(function (row) { return { itemType: String(row.item_type), count: Number(row.n || 0) }; }),
    records: rows.map(function (row) {
      return {
        id: String(row.id),
        itemId: String(row.item_id),
        itemType: String(row.item_type),
        createdAt: Number(row.created_at || 0),
        createTime: formatTime(row.created_at),
      };
    }),
  };
}
