/**
 * 标签子插件：表结构、迁移与通用行转换。
 *
 * 只依赖 api.db（node:sqlite DatabaseSync），不 import 宿主模块。
 * 表名沿用 _archive/sheepone_v2 的口径：
 *  - tag(id, name, is_deleted, update_time, create_time)
 *  - tag_mapping(id, tag_id, item_id, item_type, is_deleted, update_time, create_time)
 * 落地时统一为平台行级同步列 created_at / updated_at / deleted_at / rev；
 * 上面的 v2 列名只在 ensureSchema 的旧表迁移里识别。
 */

import {
  createTable,
  createTableSql,
  defineTable,
  ensureIndexes,
  tableColumns,
  hasColumn as sharedHasColumn,
} from "../../lib/backend/schema.js";

export const TAG_TABLE = "tag";
export const MAPPING_TABLE = "tag_mapping";

const TAG_SCHEMA = [
  defineTable({
    name: TAG_TABLE,
    columns: [
      { name: "id", type: "TEXT", primaryKey: true },
      { name: "name", type: "TEXT", notNull: true },
      // 颜色与分组是「表现层三字段」里的两个：可空，空值表示跟随后端既有取色规则 / 未分组。
      { name: "color", type: "TEXT" },
      { name: "group_name", type: "TEXT" },
      { name: "created_at", type: "INTEGER", notNull: true },
      { name: "updated_at", type: "INTEGER", notNull: true },
      { name: "deleted_at", type: "INTEGER" },
      { name: "rev", type: "INTEGER", notNull: true, default: 1 },
    ],
    indexes: [
      // 标签名唯一：同一时刻只能有一个未删除的同名标签（软删的不占位）。
      // 老库里可能残存重名，ensureSchema 会先跑 mergeDuplicateTagNames 合并，再建索引。
      "DROP INDEX IF EXISTS idx_tag_name;",
      "CREATE UNIQUE INDEX IF NOT EXISTS uk_tag_name ON tag(name) WHERE deleted_at IS NULL;",
      "CREATE INDEX IF NOT EXISTS idx_tag_updated_at ON tag(updated_at);",
      "CREATE INDEX IF NOT EXISTS idx_tag_created_at ON tag(created_at);",
    ],
  }),
  defineTable({
    name: MAPPING_TABLE,
    columns: [
      { name: "id", type: "TEXT", primaryKey: true },
      { name: "tag_id", type: "TEXT", notNull: true },
      { name: "item_id", type: "TEXT", notNull: true },
      { name: "item_type", type: "TEXT", notNull: true },
      { name: "created_at", type: "INTEGER", notNull: true },
      { name: "updated_at", type: "INTEGER", notNull: true },
      { name: "deleted_at", type: "INTEGER" },
      { name: "rev", type: "INTEGER", notNull: true, default: 1 },
    ],
    indexes: [
      "CREATE INDEX IF NOT EXISTS idx_tag_mapping_tag ON tag_mapping(tag_id) WHERE deleted_at IS NULL;",
      "CREATE INDEX IF NOT EXISTS idx_tag_mapping_item ON tag_mapping(item_type, item_id) WHERE deleted_at IS NULL;",
      "CREATE INDEX IF NOT EXISTS idx_tag_mapping_created_at ON tag_mapping(created_at);",
      "CREATE INDEX IF NOT EXISTS idx_tag_mapping_type_created ON tag_mapping(item_type, created_at);",
      "CREATE UNIQUE INDEX IF NOT EXISTS uk_tag_mapping ON tag_mapping(tag_id, item_id, item_type) WHERE deleted_at IS NULL;",
    ],
  }),
];

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const SCHEMA_TABLES = TAG_SCHEMA;

/** 兼容既有导出：由同一份声明生成（测试脚本会直接 exec）。 */
export const TAG_TABLE_DDL = TAG_SCHEMA.map(createTableSql);
export const TAG_INDEX_DDL = TAG_SCHEMA.flatMap(function (table) {
  return table.indexes;
});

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

export function hasColumn(db, table, column) {
  return sharedHasColumn(db, table, column);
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
  if (!ms) return "";
  const d = new Date(Number(ms));
  if (Number.isNaN(d.getTime())) return "";
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0") +
    " " +
    String(d.getHours()).padStart(2, "0") +
    ":" +
    String(d.getMinutes()).padStart(2, "0")
  );
}

export function rowTag(row) {
  if (!row) return null;
  return {
    id: String(row.id),
    name: String(row.name || ""),
    color: String(row.color === null || row.color === undefined ? "" : row.color),
    group: String(row.group_name === null || row.group_name === undefined ? "" : row.group_name),
    createTime: formatTime(row.created_at),
    updateTime: formatTime(row.updated_at),
    createdAt: Number(row.created_at || 0),
    updatedAt: Number(row.updated_at || 0),
  };
}

/**
 * v2 表使用 is_deleted/update_time/create_time；如果导入的是这种结构，
 * 先改名保留，再按平台列重建并搬数据。旧表保留为 tag_legacy_v2_<ts>。
 */
function migrateV2(db, log) {
  const plans = [];
  for (const table of [TAG_TABLE, MAPPING_TABLE]) {
    if (!tableExists(db, table)) continue;
    if (hasColumn(db, table, "updated_at")) continue;
    if (!hasColumn(db, table, "update_time")) {
      log("tag addon: 跳过未知结构表 " + table);
      continue;
    }
    const legacy = table + "_legacy_v2_" + Date.now();
    db.exec("ALTER TABLE " + quoteIdent(table) + " RENAME TO " + quoteIdent(legacy));
    const indexes = db
      .prepare("SELECT name FROM sqlite_master WHERE type='index' AND tbl_name=? AND name NOT LIKE 'sqlite_%'")
      .all(legacy);
    for (const idx of indexes) db.exec("DROP INDEX IF EXISTS " + quoteIdent(idx.name));
    plans.push({ table: table, legacy: legacy });
    log("tag addon: 检测到 v2 表 " + table + "，已改名为 " + legacy);
  }
  return plans;
}

function copyV2Rows(db, plan, log) {
  try {
    if (plan.table === TAG_TABLE) {
      db.exec(
        "INSERT INTO tag(id,name,created_at,updated_at,deleted_at,rev) " +
          "SELECT id,name,create_time,update_time,CASE WHEN is_deleted<>0 THEN update_time ELSE NULL END,1 FROM " +
          quoteIdent(plan.legacy),
      );
    } else {
      db.exec(
        "INSERT INTO tag_mapping(id,tag_id,item_id,item_type,created_at,updated_at,deleted_at,rev) " +
          "SELECT id,tag_id,item_id,item_type,create_time,update_time,CASE WHEN is_deleted<>0 THEN update_time ELSE NULL END,1 FROM " +
          quoteIdent(plan.legacy),
      );
    }
  } catch (e) {
    log("tag addon: 旧表数据搬迁失败（已保留原表 " + plan.legacy + "）：" + String((e && e.message) || e));
  }
}

/**
 * 存量重名合并（标签名唯一化的一次性迁移）。
 *
 * 标签名唯一之前允许重名，老库里同一名字可能有多条未删除记录。建唯一索引前
 * 先按名字合并：保留 created_at 最早的一条，其余标签的映射改挂到保留者；同一
 * 对象在保留者下已有映射时，重复映射按软删处理；最后软删重复标签本身（保留
 * 墓碑行，同步与审计仍看得到）。只动未删除记录，幂等。
 */
export function mergeDuplicateTagNames(db, log) {
  const logger = typeof log === "function" ? log : function () {};
  if (!tableExists(db, TAG_TABLE)) return { merged: 0 };
  const groups = db.prepare(
    "SELECT name, COUNT(*) AS n FROM tag WHERE deleted_at IS NULL GROUP BY name HAVING COUNT(*) > 1",
  ).all();
  if (!groups.length) return { merged: 0 };
  const ts = now();
  let merged = 0;
  const safeLog = function (table, id, op, payload) {
    try {
    } catch {
      /* ignore */
    }
  };
  tx(db, function () {
    for (const group of groups) {
      const rows = db.prepare(
        "SELECT * FROM tag WHERE name=? AND deleted_at IS NULL ORDER BY created_at ASC, id ASC",
      ).all(group.name);
      const keeper = rows[0];
      for (const dupe of rows.slice(1)) {
        const mappings = db.prepare(
          "SELECT * FROM tag_mapping WHERE tag_id=? AND deleted_at IS NULL",
        ).all(String(dupe.id));
        for (const m of mappings) {
          const hit = db.prepare(
            "SELECT id FROM tag_mapping WHERE tag_id=? AND item_id=? AND item_type=? AND deleted_at IS NULL",
          ).get(String(keeper.id), String(m.item_id), String(m.item_type));
          if (hit) {
            db.prepare("UPDATE tag_mapping SET deleted_at=?, updated_at=?, rev=rev+1 WHERE id=?").run(ts, ts, String(m.id));
            safeLog(MAPPING_TABLE, String(m.id), "delete", Object.assign({}, m, { deleted_at: ts, updated_at: ts, rev: Number(m.rev) + 1 }));
            continue;
          }
          db.prepare("UPDATE tag_mapping SET tag_id=?, updated_at=?, rev=rev+1 WHERE id=?").run(String(keeper.id), ts, String(m.id));
          safeLog(MAPPING_TABLE, String(m.id), "upsert", Object.assign({}, m, { tag_id: String(keeper.id), updated_at: ts, rev: Number(m.rev) + 1 }));
        }
        db.prepare("UPDATE tag SET deleted_at=?, updated_at=?, rev=rev+1 WHERE id=?").run(ts, ts, String(dupe.id));
        safeLog(TAG_TABLE, String(dupe.id), "delete", Object.assign({}, dupe, { deleted_at: ts, updated_at: ts, rev: Number(dupe.rev) + 1 }));
        merged += 1;
      }
    }
  });
  if (merged) logger("tag addon: 已合并 " + merged + " 条重名标签（保留 created_at 最早的一条）");
  return { merged: merged };
}

export function ensureSchema(db, log) {
  const logger = typeof log === "function" ? log : function () {};
  const plans = migrateV2(db, logger);
  for (const table of TAG_SCHEMA) createTable(db, table);
  for (const plan of plans) copyV2Rows(db, plan, logger);
  try {
    mergeDuplicateTagNames(db, logger);
  } catch (e) {
    logger("tag addon: 重名标签合并失败（唯一索引可能建不起来）：" + String((e && e.message) || e));
  }
  for (const table of TAG_SCHEMA) ensureIndexes(db, table.name, table.indexes);
}
