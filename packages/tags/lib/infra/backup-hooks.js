/**
 * 标签备份的列映射与导入前置（域 hooks）。
 *
 * 列收敛保持旧实现语义：id/name 必填并 trim，时间戳缺省回退 updated_at。
 */
import { MAPPING_TABLE, TAG_TABLE } from "../db/db.js";
import { ensureSourceRegistered } from "../domain/sources.js";
import { integer, rowFrom, text } from "../../lib/backend/backup-core.js";
import { canonicalizeTagNames } from "./backup-names.js";

export { MAPPING_TABLE, TAG_TABLE };

const TAG_COLUMNS = ["id", "name", "color", "group_name", "created_at", "updated_at", "deleted_at", "rev"];
const MAPPING_COLUMNS = ["id", "tag_id", "item_id", "item_type", "created_at", "updated_at", "deleted_at", "rev"];

function tagValues(row) {
  const id = text(row && row.id).trim();
  if (!id) throw new Error("tag.id 为空");
  const name = text(row.name).trim();
  if (!name) throw new Error("tag.name 为空：" + id);
  const updated = integer(row.updated_at, Date.now());
  return [
    id,
    name,
    row.color === undefined || row.color === null ? "" : String(row.color),
    row.group_name === undefined || row.group_name === null ? "" : String(row.group_name),
    integer(row.created_at, updated),
    updated,
    row.deleted_at === null || row.deleted_at === undefined ? null : integer(row.deleted_at, updated),
    Math.max(1, integer(row.rev, 1)),
  ];
}

function mappingValues(row) {
  const id = text(row && row.id).trim();
  const tagId = text(row.tag_id).trim();
  const itemId = text(row.item_id).trim();
  const itemType = text(row.item_type).trim();
  if (!id || !tagId || !itemId || !itemType) throw new Error("tag_mapping 字段不完整：" + (id || "?"));
  const updated = integer(row.updated_at, Date.now());
  return [
    id,
    tagId,
    itemId,
    itemType,
    integer(row.created_at, updated),
    updated,
    row.deleted_at === null || row.deleted_at === undefined ? null : integer(row.deleted_at, updated),
    Math.max(1, integer(row.rev, 1)),
  ];
}

export const TABLES = [
  { table: TAG_TABLE, key: "tags", columns: TAG_COLUMNS, convert: (row) => rowFrom(TAG_COLUMNS, tagValues(row)) },
  {
    table: MAPPING_TABLE,
    key: "mappings",
    columns: MAPPING_COLUMNS,
    convert: (row) => rowFrom(MAPPING_COLUMNS, mappingValues(row)),
    skipIf: (row) => ["site", "storage"].includes(String(row && row.item_type)),
    resolve: (ctx, row) => {
      ensureSourceRegistered(ctx.db, row.item_type);
    },
  },
];

/** 同名标签先合并再写，映射按最终标签去重；合并数计入 skipped。 */
export function prepare(ctx) {
  const normalized = canonicalizeTagNames(ctx.db, ctx.data);
  ctx.data = Object.assign({}, ctx.data, { tags: normalized.tags, mappings: normalized.mappings });
  ctx.merged = normalized.mergedTags;
  ctx.skipped += normalized.mergedTags + normalized.mergedMappings;
}
