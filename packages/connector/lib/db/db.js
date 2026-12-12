/**
 * 连接器四表：source 参与云同步，state/item/run 只在本机。
 * 详见 docs/specs/46-连接器与凭据保险箱方案.md 第 8 节。
 */
import { createTableSql, defineTable, ensureTable } from "../../lib/backend/schema.js";

const SOURCE_TABLE = defineTable({
  name: "connector_source",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "driver", type: "TEXT", notNull: true },
    { name: "config", type: "TEXT", notNull: true, default: "{}" },
    { name: "enabled", type: "INTEGER", notNull: true, default: 1 },
    { name: "schedule_sec", type: "INTEGER", notNull: true, default: 900 },
    { name: "sink", type: "TEXT", notNull: true, default: "none" },
    { name: "sink_config", type: "TEXT", notNull: true, default: "{}" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: [
    "CREATE UNIQUE INDEX IF NOT EXISTS uk_connector_source_name ON connector_source(name) WHERE deleted_at IS NULL;",
    "CREATE INDEX IF NOT EXISTS idx_connector_source_due ON connector_source(deleted_at, enabled);",
  ],
});

const STATE_TABLE = defineTable({
  name: "connector_source_state",
  columns: [
    { name: "source_id", type: "TEXT", primaryKey: true },
    { name: "secret_id", type: "TEXT" },
    { name: "cursor", type: "TEXT", notNull: true, default: "" },
    { name: "next_run_at", type: "INTEGER", notNull: true, default: 0 },
    { name: "last_run_at", type: "INTEGER" },
    { name: "last_status", type: "TEXT", notNull: true, default: "idle" },
    { name: "last_error", type: "TEXT" },
    { name: "fail_count", type: "INTEGER", notNull: true, default: 0 },
    { name: "delivery_enabled", type: "INTEGER", notNull: true, default: 0 },
    { name: "updated_at", type: "INTEGER", notNull: true },
  ],
});

const ITEM_TABLE = defineTable({
  name: "connector_item",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "source_id", type: "TEXT", notNull: true },
    { name: "external_id", type: "TEXT", notNull: true },
    { name: "title", type: "TEXT", notNull: true, default: "" },
    { name: "url", type: "TEXT", notNull: true, default: "" },
    { name: "summary", type: "TEXT", notNull: true, default: "" },
    { name: "content", type: "TEXT", notNull: true, default: "" },
    { name: "author", type: "TEXT", notNull: true, default: "" },
    { name: "published_at", type: "INTEGER" },
    { name: "fetched_at", type: "INTEGER", notNull: true },
    { name: "hash", type: "TEXT", notNull: true, default: "" },
    { name: "raw", type: "TEXT", notNull: true, default: "" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
  ],
  indexes: [
    "CREATE UNIQUE INDEX IF NOT EXISTS uk_connector_item_ext ON connector_item(source_id, external_id);",
    "CREATE INDEX IF NOT EXISTS idx_connector_item_time ON connector_item(source_id, published_at DESC, fetched_at DESC);",
  ],
});

const RUN_TABLE = defineTable({
  name: "connector_run",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "source_id", type: "TEXT", notNull: true },
    { name: "trigger", type: "TEXT", notNull: true, default: "manual" },
    { name: "started_at", type: "INTEGER", notNull: true },
    { name: "finished_at", type: "INTEGER" },
    { name: "status", type: "TEXT", notNull: true, default: "running" },
    { name: "fetched", type: "INTEGER", notNull: true, default: 0 },
    { name: "inserted", type: "INTEGER", notNull: true, default: 0 },
    { name: "updated", type: "INTEGER", notNull: true, default: 0 },
    { name: "skipped", type: "INTEGER", notNull: true, default: 0 },
    { name: "error", type: "TEXT" },
  ],
  indexes: ["CREATE INDEX IF NOT EXISTS idx_connector_run_source ON connector_run(source_id, started_at DESC);"],
});

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const SCHEMA_TABLES = [SOURCE_TABLE, STATE_TABLE, ITEM_TABLE, RUN_TABLE];

/** 兼容既有导出：按「建表 → 该表索引」的旧顺序展开，内容与声明同源。 */
export const CONNECTOR_DDL = SCHEMA_TABLES.flatMap(function (table) {
  return [createTableSql(table)].concat(table.indexes);
});

let clock = null;
let last = 0;

export function bindClock(fn) {
  clock = typeof fn === "function" ? fn : null;
}

export function now() {
  if (clock) return clock();
  const t = Date.now();
  last = t > last ? t : last + 1;
  return last;
}

export function newId(prefix) {
  let tail = "";
  for (let i = 0; i < 10; i += 1) tail += Math.floor(Math.random() * 36).toString(36);
  return String(prefix || "id") + "_" + now().toString(36) + "_" + tail;
}

export function ensureSchema(db) {
  for (const table of SCHEMA_TABLES) ensureTable(db, table);
}

export function tx(db, fn) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const value = fn();
    db.exec("COMMIT");
    return value;
  } catch (error) {
    try {
      db.exec("ROLLBACK");
    } catch {
      /* ignore */
    }
    throw error;
  }
}

export function parseJson(raw, fallback) {
  try {
    return JSON.parse(String(raw));
  } catch {
    return fallback;
  }
}

export function sourceRow(row, state) {
  return {
    id: row.id,
    name: row.name,
    driver: row.driver,
    config: parseJson(row.config, {}),
    enabled: Boolean(row.enabled),
    scheduleSec: row.schedule_sec,
    sink: row.sink,
    sinkConfig: parseJson(row.sink_config, {}),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    rev: row.rev,
    state: state
      ? {
          secretId: state.secret_id || null,
          cursor: state.cursor || "",
          nextRunAt: state.next_run_at || 0,
          lastRunAt: state.last_run_at || null,
          lastStatus: state.last_status || "idle",
          lastError: state.last_error || "",
          failCount: state.fail_count || 0,
          deliveryEnabled: Boolean(state.delivery_enabled),
        }
      : null,
  };
}

export function itemRow(row) {
  return {
    id: row.id,
    sourceId: row.source_id,
    externalId: row.external_id,
    title: row.title,
    url: row.url,
    summary: row.summary,
    content: row.content,
    author: row.author,
    publishedAt: row.published_at || null,
    fetchedAt: row.fetched_at,
    hash: row.hash,
  };
}
