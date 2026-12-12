/** 日历域数据层。事件时间存 UTC 毫秒，另存 IANA 时区；RRULE 只存原文。 */
import { defineTable, ensureTable } from "../../lib/backend/schema.js";

let clock = () => Date.now();
export function bindClock(fn) { clock = typeof fn === "function" ? fn : () => Date.now(); }
export function now() { return clock(); }
export function newId(prefix) { return prefix + "_" + now().toString(36) + Math.random().toString(36).slice(2, 8); }

const CALENDAR_TABLE = defineTable({
  name: "calendar",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "color", type: "TEXT", notNull: true, default: "" },
    { name: "tz", type: "TEXT", notNull: true, default: "Asia/Shanghai" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
});

const EVENT_TABLE = defineTable({
  name: "calendar_event",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "calendar_id", type: "TEXT", notNull: true },
    { name: "title", type: "TEXT", notNull: true },
    { name: "description", type: "TEXT", notNull: true, default: "" },
    { name: "location", type: "TEXT", notNull: true, default: "" },
    { name: "start_at", type: "INTEGER", notNull: true },
    { name: "end_at", type: "INTEGER", notNull: true },
    { name: "all_day", type: "INTEGER", notNull: true, default: 0 },
    { name: "tz", type: "TEXT", notNull: true, default: "Asia/Shanghai" },
    { name: "rrule", type: "TEXT", notNull: true, default: "" },
    { name: "status", type: "TEXT", notNull: true, default: "confirmed" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: [
    "CREATE INDEX IF NOT EXISTS idx_event_start ON calendar_event(start_at)",
    "CREATE INDEX IF NOT EXISTS idx_event_calendar ON calendar_event(calendar_id)",
  ],
});

/**
 * 参与人与提醒是事件的行级子表：要跟着事件一起上云，就得有 updated_at（行级策略按它比新旧）
 * 与 deleted_at（整组替换时旧行改墓碑，物理删除会被别的设备把旧行再拉回来）。
 * 新列一律带默认值：老库补列走 ALTER TABLE，NOT NULL 又没有默认值会直接报错。
 */
const ATTENDEE_TABLE = defineTable({
  name: "calendar_attendee",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "event_id", type: "TEXT", notNull: true },
    { name: "name", type: "TEXT", notNull: true, default: "" },
    { name: "email", type: "TEXT", notNull: true, default: "" },
    { name: "role", type: "TEXT", notNull: true, default: "required" },
    { name: "status", type: "TEXT", notNull: true, default: "needs-action" },
    { name: "updated_at", type: "INTEGER", notNull: true, default: 0 },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: ["CREATE INDEX IF NOT EXISTS idx_attendee_event ON calendar_attendee(event_id)"],
});

const REMINDER_TABLE = defineTable({
  name: "calendar_reminder",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "event_id", type: "TEXT", notNull: true },
    { name: "minutes_before", type: "INTEGER", notNull: true, default: 15 },
    { name: "channel", type: "TEXT", notNull: true, default: "message" },
    { name: "enabled", type: "INTEGER", notNull: true, default: 1 },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true, default: 0 },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: ["CREATE INDEX IF NOT EXISTS idx_reminder_event ON calendar_reminder(event_id)"],
});

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const SCHEMA_TABLES = [CALENDAR_TABLE, EVENT_TABLE, ATTENDEE_TABLE, REMINDER_TABLE];

export function ensureSchema(db) {
  for (const table of SCHEMA_TABLES) ensureTable(db, table);
}
export function calRow(r) { return r ? { id: r.id, name: r.name, color: r.color, tz: r.tz, createdAt: r.created_at, updatedAt: r.updated_at } : null; }
export function eventRow(r) {
  if (!r) return null;
  return { id: r.id, calendarId: r.calendar_id, title: r.title, description: r.description, location: r.location, startAt: r.start_at, endAt: r.end_at, allDay: !!r.all_day, tz: r.tz, rrule: r.rrule, status: r.status, createdAt: r.created_at, updatedAt: r.updated_at };
}
