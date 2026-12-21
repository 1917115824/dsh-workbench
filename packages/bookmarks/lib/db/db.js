/** 书签域数据层：声明式建表与行映射。 */
import { defineTable, ensureTable } from "../backend/schema.js";

let clock = () => Date.now();

export function bindClock(fn) {
  clock = typeof fn === "function" ? fn : () => Date.now();
}

export function now() {
  return clock();
}

export function newId(prefix) {
  return prefix + "_" + now().toString(36) + Math.random().toString(36).slice(2, 8);
}

const BOOKMARK_TABLE = defineTable({
  name: "bookmark",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "url", type: "TEXT", notNull: true },
    { name: "icon", type: "TEXT", notNull: true, default: "" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: [
    "CREATE INDEX IF NOT EXISTS idx_bookmark_name ON bookmark(name)",
    "CREATE INDEX IF NOT EXISTS idx_bookmark_url ON bookmark(url)",
    "CREATE INDEX IF NOT EXISTS idx_bookmark_updated ON bookmark(updated_at)",
  ],
});

export const SCHEMA_TABLES = [BOOKMARK_TABLE];

export function ensureSchema(db) {
  let created = false;
  for (const table of SCHEMA_TABLES) {
    const result = ensureTable(db, table);
    if (result && result.created) created = true;
  }
  return { created };
}

export function bookmarkRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    url: row.url,
    icon: row.icon || "",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
