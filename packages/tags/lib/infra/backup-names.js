/**
 * 标签备份的导入前置整理：同名合并与映射去重。
 *
 * 从 231 行的旧 backup.js 原样搬出，语义不变：
 *  - 库内已有的活标签名只认创建最早的那一个，备份里后来的同名标签并入它；
 *  - 映射按「标签 + 对象 + 类型」去重，已有活映射的重复行计为合并；
 *  - 软删行不参与合并，也不占唯一索引位。
 */
import { MAPPING_TABLE, TAG_TABLE, tableExists } from "../db/db.js";
import { text } from "../../lib/backend/backup-core.js";

export function canonicalizeTagNames(db, data) {
  const keep = new Map();
  if (tableExists(db, TAG_TABLE)) {
    const live = db.prepare("SELECT id,name FROM tag WHERE deleted_at IS NULL ORDER BY created_at ASC,id ASC").all();
    for (const row of live) {
      if (!keep.has(String(row.name))) keep.set(String(row.name), String(row.id));
    }
  }
  const ordered = data.tags.slice().sort((a, b) => {
    return Number(a.created_at || 0) - Number(b.created_at || 0) || String(a.id).localeCompare(String(b.id));
  });
  const remap = new Map();
  const keptRows = [];
  let mergedTags = 0;
  for (const row of ordered) {
    const id = text(row && row.id).trim();
    const name = text(row && row.name).trim();
    const deleted = row.deleted_at !== null && row.deleted_at !== undefined;
    if (!id || !name || deleted) {
      keptRows.push(row);
      continue;
    }
    const keeper = keep.get(name);
    if (keeper && keeper !== id) {
      remap.set(id, keeper);
      mergedTags += 1;
      continue;
    }
    keep.set(name, id);
    keptRows.push(row);
  }
  const seen = new Set();
  if (tableExists(db, MAPPING_TABLE)) {
    for (const row of db.prepare("SELECT tag_id,item_id,item_type FROM tag_mapping WHERE deleted_at IS NULL").all()) {
      seen.add(String(row.tag_id) + "\u0001" + String(row.item_id) + "\u0001" + String(row.item_type));
    }
  }
  const mappings = [];
  let mergedMappings = 0;
  for (const row of data.mappings) {
    const rawTagId = text(row && row.tag_id).trim();
    if (remap.has(rawTagId)) row.tag_id = remap.get(rawTagId);
    const deleted = row.deleted_at !== null && row.deleted_at !== undefined;
    if (deleted) {
      mappings.push(row);
      continue;
    }
    const key = String(row.tag_id).trim() + "\u0001" + text(row.item_id).trim() + "\u0001" + text(row.item_type).trim();
    if (seen.has(key)) {
      mergedMappings += 1;
      continue;
    }
    seen.add(key);
    mappings.push(row);
  }
  return { tags: keptRows, mappings, mergedTags, mergedMappings };
}
