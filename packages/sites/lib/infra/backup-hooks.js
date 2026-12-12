/**
 * 站点备份的列映射、标签来源门禁（域 hooks）。
 */
import { NODE_MAPPING_TABLE, NODE_TABLE, SITE_TABLE, tableExists } from "../db/db.js";
import {
  TAG_SOURCE,
  TAG_SOURCE_OWNER,
  TAG_SOURCE_TITLE,
  ensureTagSource,
  tagSourceReady,
  tagSourceError,
} from "../tagging/source.js";
import { integer, rowFrom, text } from "../../lib/backend/backup-core.js";

export { NODE_MAPPING_TABLE, NODE_TABLE, SITE_TABLE };
export const TAG_MAPPING_TABLE = "tag_mapping";

const SITE_COLUMNS = ["id", "site_name", "description", "bindable", "site_link", "created_at", "updated_at", "deleted_at", "rev"];
const NODE_COLUMNS = ["id", "name", "description", "parent_id", "path", "sort", "depth", "created_at", "updated_at", "deleted_at", "rev"];
const NODE_MAPPING_COLUMNS = ["id", "site_id", "node_id", "created_at", "updated_at", "deleted_at", "rev"];
const TAG_MAPPING_COLUMNS = ["id", "tag_id", "item_id", "item_type", "created_at", "updated_at", "deleted_at", "rev"];

function siteValues(row) {
  const id = text(row && row.id).trim();
  if (!id) throw new Error("site.id 为空");
  const updated = integer(row.updated_at, Date.now());
  const links = row.site_link === null || row.site_link === undefined ? null : String(row.site_link);
  return [
    id,
    text(row.site_name, "未命名"),
    text(row.description),
    integer(row.bindable, 1) === 0 ? 0 : 1,
    links,
    integer(row.created_at, updated),
    updated,
    row.deleted_at === null || row.deleted_at === undefined ? null : integer(row.deleted_at, updated),
    Math.max(1, integer(row.rev, 1)),
  ];
}

function nodeValues(row) {
  const id = text(row && row.id).trim();
  if (!id) throw new Error("site_node.id 为空");
  const updated = integer(row.updated_at, Date.now());
  return [
    id,
    text(row.name, "未命名"),
    text(row.description),
    text(row.parent_id, "0"),
    text(row.path),
    integer(row.sort, 0),
    integer(row.depth, 0),
    integer(row.created_at, updated),
    updated,
    row.deleted_at === null || row.deleted_at === undefined ? null : integer(row.deleted_at, updated),
    Math.max(1, integer(row.rev, 1)),
  ];
}

function nodeMappingValues(row) {
  const id = text(row && row.id).trim();
  const siteId = text(row.site_id).trim();
  const nodeId = text(row.node_id).trim();
  if (!id || !siteId || !nodeId) throw new Error("site_node_mapping 字段不完整：" + (id || "?"));
  const updated = integer(row.updated_at, Date.now());
  return [
    id,
    siteId,
    nodeId,
    integer(row.created_at, updated),
    updated,
    row.deleted_at === null || row.deleted_at === undefined ? null : integer(row.deleted_at, updated),
    Math.max(1, integer(row.rev, 1)),
  ];
}

function tagMappingValues(row) {
  const id = text(row && row.id).trim();
  const tagId = text(row.tag_id).trim();
  const itemId = text(row.item_id).trim();
  if (!id || !tagId || !itemId) throw new Error("tag_mapping 字段不完整：" + (id || "?"));
  const updated = integer(row.updated_at, Date.now());
  return [
    id,
    tagId,
    itemId,
    "site",
    integer(row.created_at, updated),
    updated,
    row.deleted_at === null || row.deleted_at === undefined ? null : integer(row.deleted_at, updated),
    Math.max(1, integer(row.rev, 1)),
  ];
}

export const TABLES = [
  { table: SITE_TABLE, key: "sites", columns: SITE_COLUMNS, convert: (row) => rowFrom(SITE_COLUMNS, siteValues(row)) },
  { table: NODE_TABLE, key: "nodes", columns: NODE_COLUMNS, convert: (row) => rowFrom(NODE_COLUMNS, nodeValues(row)) },
  { table: NODE_MAPPING_TABLE, key: "nodeMappings", columns: NODE_MAPPING_COLUMNS, convert: (row) => rowFrom(NODE_MAPPING_COLUMNS, nodeMappingValues(row)) },
  {
    table: TAG_MAPPING_TABLE,
    key: "tagMappings",
    columns: TAG_MAPPING_COLUMNS,
    convert: (row) => rowFrom(TAG_MAPPING_COLUMNS, tagMappingValues(row)),
    skipIf: (row) => String(row && row.item_type) !== "site",
    enabled: (ctx) => tableExists(ctx.db, TAG_MAPPING_TABLE),
  },
];

/** 标签来源冲突属于「拒绝导入」而非「单行失败」：整批不写，failed 仍为 0。 */
export function guard(ctx) {
  const mappings = ctx.data.tagMappings;
  if (!tableExists(ctx.db, TAG_MAPPING_TABLE) || !mappings.length || !tableExists(ctx.db, "tag_source")) return undefined;
  ensureTagSource(ctx.db, TAG_SOURCE, TAG_SOURCE_OWNER, TAG_SOURCE_TITLE);
  const ready = tagSourceReady(ctx.db, TAG_SOURCE);
  if (ready.ok) return undefined;
  return { ok: false, imported: 0, skipped: 0, failed: 0, message: tagSourceError(ctx.db, TAG_SOURCE).message };
}
