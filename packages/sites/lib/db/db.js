/**
 * 站点子插件：schema、迁移、通用行转换。
 *
 * 全部业务数据在本地 SQLite；云端只负责备份。
 * 目录树使用邻接表 + 路径枚举（path）+ sort + depth，根节点是虚拟的 0，不落库。
 * 标签本体与 tag_mapping 归 wb-addon-tags 所有；本插件只读写 item_type='site' 的映射。
 */

import { createTableSql, defineTable, ensureTable, tableColumns } from "../../lib/backend/schema.js";

export const SITE_TABLE = "site";
export const NODE_TABLE = "site_node";
export const NODE_MAPPING_TABLE = "site_node_mapping";

const SITE_SCHEMA = [
  defineTable({
    name: SITE_TABLE,
    columns: [
      { name: "id", type: "TEXT", primaryKey: true },
      { name: "site_name", type: "TEXT", notNull: true, default: "未命名" },
      { name: "description", type: "TEXT", notNull: true, default: "" },
      { name: "bindable", type: "INTEGER", notNull: true, default: 1 },
      { name: "site_link", type: "TEXT" },
      { name: "created_at", type: "INTEGER", notNull: true },
      { name: "updated_at", type: "INTEGER", notNull: true },
      { name: "deleted_at", type: "INTEGER" },
      { name: "rev", type: "INTEGER", notNull: true, default: 1 },
    ],
    indexes: [
      "CREATE INDEX IF NOT EXISTS idx_site_updated_at ON site(updated_at);",
      "CREATE INDEX IF NOT EXISTS idx_site_created_at ON site(created_at);",
      "CREATE INDEX IF NOT EXISTS idx_site_name ON site(site_name);",
    ],
  }),
  defineTable({
    name: NODE_TABLE,
    columns: [
      { name: "id", type: "TEXT", primaryKey: true },
      { name: "name", type: "TEXT", notNull: true },
      { name: "description", type: "TEXT", notNull: true, default: "" },
      { name: "parent_id", type: "TEXT", notNull: true, default: "0" },
      { name: "path", type: "TEXT", notNull: true },
      { name: "sort", type: "INTEGER", notNull: true, default: 0 },
      { name: "depth", type: "INTEGER", notNull: true, default: 0 },
      { name: "created_at", type: "INTEGER", notNull: true },
      { name: "updated_at", type: "INTEGER", notNull: true },
      { name: "deleted_at", type: "INTEGER" },
      { name: "rev", type: "INTEGER", notNull: true, default: 1 },
    ],
    indexes: [
      "CREATE INDEX IF NOT EXISTS idx_site_node_parent ON site_node(parent_id);",
      "CREATE INDEX IF NOT EXISTS idx_site_node_path ON site_node(path);",
      "CREATE INDEX IF NOT EXISTS idx_site_node_sort ON site_node(parent_id, sort);",
    ],
  }),
  defineTable({
    name: NODE_MAPPING_TABLE,
    columns: [
      { name: "id", type: "TEXT", primaryKey: true },
      { name: "site_id", type: "TEXT", notNull: true },
      { name: "node_id", type: "TEXT", notNull: true },
      { name: "created_at", type: "INTEGER", notNull: true },
      { name: "updated_at", type: "INTEGER", notNull: true },
      { name: "deleted_at", type: "INTEGER" },
      { name: "rev", type: "INTEGER", notNull: true, default: 1 },
    ],
    indexes: [
      "CREATE INDEX IF NOT EXISTS idx_site_node_mapping_site ON site_node_mapping(site_id);",
      "CREATE INDEX IF NOT EXISTS idx_site_node_mapping_node ON site_node_mapping(node_id);",
      "CREATE UNIQUE INDEX IF NOT EXISTS uk_site_node_mapping ON site_node_mapping(site_id, node_id) WHERE deleted_at IS NULL;",
    ],
  }),
];

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const SCHEMA_TABLES = SITE_SCHEMA;

/** 兼容既有导出：由同一份声明生成。 */
export const SITE_DDL = [createTableSql(SITE_SCHEMA[0])].concat(SITE_SCHEMA[0].indexes);
export const NODE_DDL = [createTableSql(SITE_SCHEMA[1])].concat(SITE_SCHEMA[1].indexes);
export const NODE_MAPPING_DDL = [createTableSql(SITE_SCHEMA[2])].concat(SITE_SCHEMA[2].indexes);

let lastTs = 0;
let clockNow = null;

/** 宿主注入同步时钟；未注入时退回本地单调时钟。 */
export function bindClock(fn) {
  clockNow = typeof fn === "function" ? fn : null;
}

export function now() {
  if (clockNow) return clockNow();
  const t = Date.now();
  if (t <= lastTs) {
    lastTs += 1;
    return lastTs;
  }
  lastTs = t;
  return t;
}

export function newId() {
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  let ts = Date.now();
  for (let i = 5; i >= 0; i--) {
    bytes[i] = ts % 256;
    ts = Math.floor(ts / 256);
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, function (b) {
    return b.toString(16).padStart(2, "0");
  }).join("");
  return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
}

export function idOf(v) {
  if (v === undefined || v === null || v === "") return "";
  return String(v);
}

export function tableExists(db, name) {
  try {
    return !!db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(String(name));
  } catch {
    return false;
  }
}

function quoteIdent(name) {
  return '"' + String(name).replace(/"/g, '""') + '"';
}

export function columnsOf(db, name) {
  return tableColumns(db, name).map(function (item) {
    return item.name;
  });
}

export function tx(db, fn) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (e) {
    try {
      db.exec("ROLLBACK");
    } catch {
      /* ignore rollback failure */
    }
    throw e;
  }
}

export function formatTime(ms) {
  const n = Number(ms);
  if (!Number.isFinite(n) || n <= 0) return "";
  const d = new Date(n);
  const pad = function (x) { return String(x).padStart(2, "0"); };
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
}

export function parseLinks(raw) {
  if (!raw) return [];
  try {
    const data = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!Array.isArray(data)) return [];
    return data.map(function (item) {
      const x = item && typeof item === "object" ? item : {};
      return {
        description: x.description === undefined || x.description === null ? "" : String(x.description),
        link: x.link === undefined || x.link === null ? "" : String(x.link),
        isDefault: x.isDefault === true || x.is_default === true,
      };
    });
  } catch {
    return [];
  }
}

export function encodeLinks(links) {
  const list = Array.isArray(links) ? links : [];
  const clean = [];
  let defaultSeen = false;
  for (const item of list) {
    const x = item && typeof item === "object" ? item : {};
    const link = x.link === undefined || x.link === null ? "" : String(x.link).trim();
    const description = x.description === undefined || x.description === null ? "" : String(x.description).trim();
    let isDefault = x.isDefault === true;
    if (isDefault && defaultSeen) isDefault = false;
    if (isDefault) defaultSeen = true;
    clean.push({ description: description, link: link, isDefault: isDefault });
  }
  return clean.length ? JSON.stringify(clean) : null;
}

export function defaultLinkOf(links) {
  const list = Array.isArray(links) ? links : [];
  for (const l of list) {
    if (l && l.isDefault && l.link) return String(l.link);
  }
  for (const l of list) {
    if (l && l.link) return String(l.link);
  }
  return "";
}

export function rowSite(row, links) {
  if (!row) return null;
  const siteLinks = Array.isArray(links) ? links : parseLinks(row.site_link);
  return {
    id: String(row.id),
    key: String(row.id),
    siteName: String(row.site_name || ""),
    description: row.description === undefined || row.description === null ? "" : String(row.description),
    bindable: Number(row.bindable) === 0 ? 0 : 1,
    siteLinks: siteLinks,
    defaultLink: defaultLinkOf(siteLinks),
    createTime: formatTime(row.created_at),
    updateTime: formatTime(row.updated_at),
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at),
    tags: [],
    dirs: [],
  };
}

export function rowNode(row, children) {
  if (!row) return null;
  return {
    id: String(row.id),
    name: String(row.name || ""),
    description: row.description == null ? "" : String(row.description),
    parent: String(row.parent_id || "0"),
    parentId: String(row.parent_id || "0"),
    path: String(row.path || ""),
    sort: Number(row.sort || 0),
    depth: Number(row.depth || 0),
    children: Array.isArray(children) ? children : [],
  };
}

export function childrenOf(db, parentId) {
  return db.prepare(
    "SELECT * FROM site_node WHERE parent_id=? AND deleted_at IS NULL ORDER BY sort ASC, id ASC",
  ).all(String(parentId));
}

export function nodeById(db, id, includeDeleted) {
  const key = idOf(id);
  if (!key) return null;
  const sql = "SELECT * FROM site_node WHERE id=?" + (includeDeleted ? "" : " AND deleted_at IS NULL");
  return db.prepare(sql).get(key) || null;
}

export function subtreeRows(db, node) {
  return db.prepare(
    "SELECT * FROM site_node WHERE deleted_at IS NULL AND path LIKE ? ORDER BY depth ASC, sort ASC, id ASC",
  ).all(String(node.path) + "%");
}

export function subtreeIds(db, node) {
  return subtreeRows(db, node).map(function (r) { return String(r.id); });
}

export function insertNode(db, row) {
  db.prepare(
    "INSERT INTO site_node(id,name,description,parent_id,path,sort,depth,created_at,updated_at,deleted_at,rev) " +
      "VALUES(?,?,?,?,?,?,?,?,?,?,?)",
  ).run(
    String(row.id),
    String(row.name),
    row.description == null ? "" : String(row.description),
    String(row.parent_id || "0"),
    String(row.path),
    Number(row.sort || 0),
    Number(row.depth || 0),
    Number(row.created_at || now()),
    Number(row.updated_at || row.created_at || now()),
    row.deleted_at === undefined ? null : row.deleted_at,
    Number(row.rev || 1),
  );
}

export function ensureSchema(db, log) {
  // meta 是宿主的平台表（按 domain 分区）：站点插件没有任何要记的键，也不许自建或直连它。
  // 目前没有旧版 site 表；若检测到旧结构，拒绝混用而不是静默破坏数据。
  if (tableExists(db, SITE_TABLE)) {
    const cols = columnsOf(db, SITE_TABLE);
    if (cols.indexOf("created_at") < 0 || cols.indexOf("updated_at") < 0 || cols.indexOf("rev") < 0) {
      throw new Error("检测到旧版 site 表结构，当前迁移器尚未覆盖，请先备份 workbench.db");
    }
  }
  if (tableExists(db, NODE_TABLE)) {
    const cols = columnsOf(db, NODE_TABLE);
    if (cols.indexOf("parent_id") < 0 || cols.indexOf("path") < 0) {
      throw new Error("检测到旧版 site_node（MPTT）表结构，当前迁移器尚未覆盖，请先备份 workbench.db");
    }
  }
  for (const table of SITE_SCHEMA) ensureTable(db, table);
  // 1.13.0 起站点不再维护账号实体：账号与外联两张表直接下线，历史数据不迁移。
  // 账号、登录名与凭据统一放在保险箱的分组/集合里，映射表 vault_binding 也归 vault 所有。
  for (const name of ["site_account", "site_account_external"]) {
    if (!tableExists(db, name)) continue;
    db.exec("DROP TABLE " + name);
    if (log) log("sites: 已删除 " + name + "（站点账号概念下线）");
  }
  if (log) log("sites schema ready");
}

export function hasTagDomain(db) {
  return tableExists(db, "tag") && tableExists(db, "tag_mapping");
}
