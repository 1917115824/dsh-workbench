/** 联系人域数据层：联系人、分组、多值字段、分组成员。 */
import { defineTable, ensureTable } from "../../lib/backend/schema.js";

let clock = () => Date.now();
export function bindClock(fn) { clock = typeof fn === "function" ? fn : () => Date.now(); }
export function now() { return clock(); }
export function newId(prefix) { return prefix + "_" + now().toString(36) + Math.random().toString(36).slice(2, 8); }

const CONTACT_TABLE = defineTable({
  name: "contact",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "org", type: "TEXT", notNull: true, default: "" },
    { name: "title", type: "TEXT", notNull: true, default: "" },
    { name: "note", type: "TEXT", notNull: true, default: "" },
    { name: "birthday", type: "TEXT", notNull: true, default: "" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: [
    "CREATE INDEX IF NOT EXISTS idx_contact_name ON contact(name)",
    "CREATE INDEX IF NOT EXISTS idx_contact_updated ON contact(updated_at)",
  ],
});

const GROUP_TABLE = defineTable({
  name: "contact_group",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "color", type: "TEXT", notNull: true, default: "" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
});

/**
 * 多值字段与分组成员的形状要和行级同步对得上：updated_at 用来比新旧，deleted_at 存墓碑。
 * 「先 DELETE 再 INSERT」的整组替换必须改成墓碑，否则别的设备下一轮拉取会把旧行拉回来。
 * 分组成员有 UNIQUE(group_id, contact_id)，墓碑行仍占这个唯一键，重新加组时要唤醒旧行而不是再插一条。
 */
const FIELD_TABLE = defineTable({
  name: "contact_field",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "contact_id", type: "TEXT", notNull: true },
    { name: "kind", type: "TEXT", notNull: true },
    { name: "label", type: "TEXT", notNull: true, default: "" },
    { name: "value", type: "TEXT", notNull: true },
    { name: "primary_flag", type: "INTEGER", notNull: true, default: 0 },
    { name: "sort", type: "INTEGER", notNull: true, default: 0 },
    { name: "updated_at", type: "INTEGER", notNull: true, default: 0 },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: ["CREATE INDEX IF NOT EXISTS idx_contact_field ON contact_field(contact_id)"],
});

const MEMBER_TABLE = defineTable({
  name: "contact_group_member",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "group_id", type: "TEXT", notNull: true },
    { name: "contact_id", type: "TEXT", notNull: true },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true, default: 0 },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  constraints: ["UNIQUE(group_id, contact_id)"],
  indexes: ["CREATE INDEX IF NOT EXISTS idx_contact_group_member ON contact_group_member(contact_id)"],
});

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const SCHEMA_TABLES = [CONTACT_TABLE, GROUP_TABLE, FIELD_TABLE, MEMBER_TABLE];

export function ensureSchema(db) {
  for (const table of SCHEMA_TABLES) ensureTable(db, table);
}

export function contactRow(row) {
  if (!row) return null;
  return { id: row.id, name: row.name, org: row.org, title: row.title, note: row.note, birthday: row.birthday, createdAt: row.created_at, updatedAt: row.updated_at };
}
export function groupRow(row) {
  if (!row) return null;
  return { id: row.id, name: row.name, color: row.color, createdAt: row.created_at, updatedAt: row.updated_at };
}
