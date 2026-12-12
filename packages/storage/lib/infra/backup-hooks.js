/**
 * 物品备份的列映射、标签快照回退与来源门禁（域 hooks）。
 */
import { fieldsOf, tableExists } from "../db/db.js";
import { TAG_SOURCE, TAG_SOURCE_OWNER, TAG_SOURCE_TITLE, ensureTagSource, tagSourceReady, tagSourceError } from "../tagging/source.js";
import { identity, timestamp } from "../../lib/backend/backup-core.js";

const STORAGE_COLUMNS = ["id", "name", "brand", "unit", "stock", "location", "img_list", "remark", "created_at", "updated_at", "deleted_at", "rev"];
const MAPPING_COLUMNS = ["id", "tag_id", "item_id", "item_type", "created_at", "updated_at", "deleted_at", "rev"];

export function tagReferencesOf(db) {
  if (!tableExists(db, "tag") || !tableExists(db, "tag_mapping")) return [];
  return db
    .prepare("SELECT id,name FROM tag WHERE id IN (SELECT tag_id FROM tag_mapping WHERE item_type='storage') ORDER BY id")
    .all();
}

export function system(row) {
  return {
    id: identity(row.id, "id"),
    created_at: timestamp(row.created_at, "created_at"),
    updated_at: timestamp(row.updated_at, "updated_at"),
    deleted_at: timestamp(row.deleted_at, "deleted_at", true),
    rev: Math.max(1, timestamp(row.rev, "rev")),
  };
}

/** 物品行按 fieldsOf 收敛字段；标签快照解析后供映射回退名称。 */
export function prepare(ctx) {
  const data = ctx.data;
  const references = new Map();
  if (data.tagReferences !== undefined) {
    if (!Array.isArray(data.tagReferences)) throw new Error("标签快照必须是数组");
    for (const ref of data.tagReferences) {
      if (!ref || typeof ref !== "object") throw new Error("标签快照无效");
      const id = identity(ref.id, "标签快照 id");
      const name = identity(ref.name, "标签快照 name");
      if (references.has(id)) throw new Error("标签快照 id 重复");
      references.set(id, name);
    }
  }
  ctx.hasReferences = data.tagReferences !== undefined;
  ctx.references = references;
  const seen = new Set();
  const rows = [];
  for (const row of data.storage) {
    if (!row || typeof row !== "object") throw new Error("物品行无效");
    const fields = fieldsOf({ ...row, imgList: JSON.parse(row.img_list) });
    const out = { ...system(row), ...fields };
    if (seen.has(out.id)) throw new Error("备份含重复物品 id");
    seen.add(out.id);
    rows.push(out);
  }
  const ids = new Set();
  const pairs = new Set();
  const mappings = [];
  for (const row of data.tagMappings) {
    if (!row || typeof row !== "object") throw new Error("标签映射无效");
    if (row.item_type !== "storage") {
      ctx.skipped += 1;
      continue;
    }
    const out = {
      ...system(row),
      tag_id: identity(row.tag_id, "tag_id"),
      item_id: identity(row.item_id, "item_id"),
      item_type: "storage",
    };
    if (ids.has(out.id)) throw new Error("备份含重复映射 id");
    ids.add(out.id);
    const key = JSON.stringify([out.item_id, out.tag_id]);
    if (out.deleted_at === null && pairs.has(key)) throw new Error("备份含重复有效标签映射");
    if (out.deleted_at === null) pairs.add(key);
    mappings.push(out);
  }
  ctx.data = Object.assign({}, data, { storage: rows, tagMappings: mappings });
}

export function beforeTx(ctx) {
  const mappings = ctx.data.tagMappings;
  if (mappings.length && (!tableExists(ctx.db, "tag_mapping") || !tableExists(ctx.db, "tag")))
    throw new Error("恢复标签映射需要先安装标签插件并恢复标签备份");
  if (mappings.length && tableExists(ctx.db, "tag_source")) {
    ensureTagSource(ctx.db, TAG_SOURCE, TAG_SOURCE_OWNER, TAG_SOURCE_TITLE);
    if (!tagSourceReady(ctx.db, TAG_SOURCE).ok) throw tagSourceError(ctx.db, TAG_SOURCE);
  }
}

export const TABLES = [
  { table: "storage", key: "storage", columns: STORAGE_COLUMNS, unique: true, duplicateMessage: () => "备份含重复物品 id", convert: (row) => row },
  {
    table: "tag_mapping",
    key: "tagMappings",
    columns: MAPPING_COLUMNS,
    unique: true,
    duplicateMessage: () => "备份含重复映射 id",
    convert: (row) => row,
    resolve(ctx, row) {
      const item = ctx.db.prepare("SELECT * FROM storage WHERE id=?").get(row.item_id);
      let tag = ctx.db.prepare("SELECT * FROM tag WHERE id=?").get(row.tag_id);
      if (ctx.hasReferences) {
        const name = ctx.references.get(row.tag_id);
        if (!name) throw new Error("标签映射缺少名称快照");
        // 标签导入会按名称合并到规范 id，这里按名称回退。
        if (!tag || tag.name !== name || (row.deleted_at === null && tag.deleted_at !== null))
          tag = ctx.db.prepare("SELECT * FROM tag WHERE name=? AND deleted_at IS NULL").get(name);
        if (!tag) throw new Error("标签快照找不到对应标签，请先恢复标签备份");
        row.tag_id = tag.id;
      }
      if (!tag && !ctx.hasReferences)
        throw new Error("旧版物品备份没有标签名称快照，找不到原 tag_id；请先恢复原标签，或从源库重新导出备份");
      if (!item || !tag) throw new Error("标签映射引用不存在的物品或标签");
    },
    conflict(existing, row) {
      if (existing && (existing.item_type !== "storage" || existing.item_id !== row.item_id || existing.tag_id !== row.tag_id))
        throw new Error("标签映射 id 冲突，拒绝覆盖其他关联");
    },
    preWrite(ctx, row) {
      if (row.deleted_at !== null) return undefined;
      const linked = ctx.db
        .prepare("SELECT * FROM tag_mapping WHERE item_type='storage' AND item_id=? AND tag_id=? AND deleted_at IS NULL AND id<>?")
        .get(row.item_id, row.tag_id, row.id);
      // 同名合并可能把两条来源关系折成一条，已存在活映射时跳过。
      return linked ? "skip" : undefined;
    },
  },
];
