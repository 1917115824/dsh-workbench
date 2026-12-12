"use strict";
// 弹幕库的表结构与基础工具（node:sqlite DatabaseSync）。

import { createTableSql, defineTable, ensureTable } from "../../lib/backend/schema.js";

const DANMAKU_TABLE = defineTable({
  name: "danmaku",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "body", type: "TEXT", notNull: true },
    { name: "tone", type: "TEXT", notNull: true, default: "normal" },
    { name: "enabled", type: "INTEGER", notNull: true, default: 1 },
    { name: "card", type: "INTEGER", notNull: true, default: 1 },
    { name: "font_size", type: "INTEGER" },
    { name: "speed", type: "INTEGER" },
    { name: "opacity", type: "REAL" },
    { name: "font_weight", type: "INTEGER" },
    { name: "font_family", type: "TEXT" },
    { name: "band", type: "TEXT" },
    { name: "prefix", type: "TEXT" },
    { name: "chance", type: "INTEGER", notNull: true, default: 1 },
    { name: "sort_order", type: "INTEGER", notNull: true, default: 0 },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: [
    "CREATE INDEX IF NOT EXISTS idx_danmaku_live ON danmaku(deleted_at, sort_order, id)",
    "CREATE UNIQUE INDEX IF NOT EXISTS idx_danmaku_body ON danmaku(body) WHERE deleted_at IS NULL",
  ],
});

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const SCHEMA_TABLES = [DANMAKU_TABLE];

/** 兼容既有导出：由同一份声明生成（备份/同步脚本会直接 exec）。 */
export const DANMAKU_DDL = [createTableSql(DANMAKU_TABLE)];
export const DANMAKU_INDEX_DDL = DANMAKU_TABLE.indexes;

let clock = null;
let last = 0;

export function bindClock(fn) {
  clock = typeof fn === "function" ? fn : null;
}

export function now() {
  const raw = clock ? Number(clock()) : Date.now();
  const value = Number.isFinite(raw) ? raw : Date.now();
  last = value > last ? value : last + 1;
  return last;
}

export function newId(prefix) {
  return `${prefix}_${now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function tableExists(db, name) {
  try {
    return Boolean(db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?").get(name));
  } catch (error) {
    return false;
  }
}

export function ensureSchema(db) {
  for (const table of SCHEMA_TABLES) ensureTable(db, table);
}

let savepointSeq = 0;

/**
 * 事务：顶层用 BEGIN IMMEDIATE；宿主迁移守卫已经在事务里时退到 SAVEPOINT。
 * 迁移期 setup 被宿主单事务包住，内层再 BEGIN 会直接报
 * 「cannot start a transaction within a transaction」，而运行期 action 仍需要真事务。
 */
export function tx(db, fn) {
  if (db.isTransaction) {
    const name = "wb_danmaku_tx_" + ++savepointSeq;
    db.exec("SAVEPOINT " + name);
    try {
      const value = fn();
      db.exec("RELEASE " + name);
      return value;
    } catch (error) {
      try {
        db.exec("ROLLBACK TO " + name + "; RELEASE " + name);
      } catch (rollbackError) {
        /* 事务可能已结束 */
      }
      throw error;
    }
  }
  db.exec("BEGIN IMMEDIATE");
  try {
    const value = fn();
    db.exec("COMMIT");
    return value;
  } catch (error) {
    try {
      db.exec("ROLLBACK");
    } catch (rollbackError) {
      /* 事务可能已结束 */
    }
    throw error;
  }
}

function numeric(value) {
  if (value === undefined || value === null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    body: row.body,
    tone: row.tone,
    enabled: row.enabled === 1,
    card: row.card === undefined || row.card === null ? true : row.card === 1,
    fontSize: numeric(row.font_size),
    speed: numeric(row.speed),
    opacity: numeric(row.opacity),
    fontWeight: numeric(row.font_weight),
    fontFamily: row.font_family || "",
    band: row.band || "",
    prefix: row.prefix || "",
    chance: numeric(row.chance) || 1,
    sortOrder: Number(row.sort_order) || 0,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    rev: row.rev,
  };
}

export function liveRows(db) {
  return db.prepare("SELECT * FROM danmaku WHERE deleted_at IS NULL ORDER BY sort_order ASC, id ASC").all();
}

export function findLive(db, id) {
  const row = db.prepare("SELECT * FROM danmaku WHERE id = ? AND deleted_at IS NULL").get(id);
  return mapRow(row);
}
