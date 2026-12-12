/** 任务时间线两张表的声明（建表、补列、索引同源）。 */
import { createTableSql, defineTable } from "../../lib/backend/schema.js";

const TIMELINE_TABLE = defineTable({
  name: "task_timeline",
  columns: [
    { name: "id", type: "TEXT", notNull: true, primaryKey: true },
    { name: "title", type: "TEXT", notNull: true, default: "" },
    { name: "description", type: "TEXT", notNull: true, default: "" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  constraints: ["CHECK(rev>=1)"],
  indexes: ["CREATE INDEX IF NOT EXISTS idx_task_timeline_updated_at ON task_timeline(updated_at)"],
});

const TIMELINE_LINK_TABLE = defineTable({
  name: "task_timeline_link",
  columns: [
    { name: "id", type: "TEXT", notNull: true, primaryKey: true },
    { name: "task_id", type: "TEXT", notNull: true },
    { name: "timeline_id", type: "TEXT", notNull: true },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  constraints: ["UNIQUE(task_id)", "CHECK(rev>=1)"],
  indexes: [
    "CREATE INDEX IF NOT EXISTS idx_task_timeline_link_timeline_id ON task_timeline_link(timeline_id)",
    "CREATE INDEX IF NOT EXISTS idx_task_timeline_link_updated_at ON task_timeline_link(updated_at)",
  ],
});

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const TIMELINE_SCHEMA_TABLES = [TIMELINE_TABLE, TIMELINE_LINK_TABLE];

/** 兼容既有导出：按「建表 → 该表索引」顺序展开（备份/同步脚本会直接 exec）。 */
export const TIMELINE_DDL = TIMELINE_SCHEMA_TABLES.flatMap(function (table) {
  return [createTableSql(table)].concat(table.indexes);
});
