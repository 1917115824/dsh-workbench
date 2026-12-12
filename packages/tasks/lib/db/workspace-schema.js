/**
 * 工作区实体与任务关联的 DDL。
 *
 * 任务与工作区是多对多：一个任务可挂 0..n 个工作区，一个工作区可挂 0..n 个任务。
 * link 的 id 是确定性的 workspace_id + ":" + task_id（多设备同步幂等），
 * 唯一索引只覆盖存活行，软删后允许重新建立同一条关联。
 */
import { createTableSql, defineTable } from "../../lib/backend/schema.js";

const WORKSPACE_TABLE = defineTable({
  name: "task_workspace",
  columns: [
    { name: "id", type: "TEXT", notNull: true, primaryKey: true },
    { name: "title", type: "TEXT", notNull: true, default: "" },
    { name: "name", type: "TEXT", notNull: true, default: "" },
    { name: "description", type: "TEXT", notNull: true, default: "" },
    { name: "dir", type: "TEXT" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  constraints: ["CHECK(rev>=1)"],
  indexes: ["CREATE INDEX IF NOT EXISTS idx_task_workspace_updated_at ON task_workspace(updated_at)"],
});

const WORKSPACE_LINK_TABLE = defineTable({
  name: "task_workspace_link",
  columns: [
    { name: "id", type: "TEXT", notNull: true, primaryKey: true },
    { name: "workspace_id", type: "TEXT", notNull: true },
    { name: "task_id", type: "TEXT", notNull: true },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  constraints: ["CHECK(rev>=1)"],
  indexes: [
    "CREATE UNIQUE INDEX IF NOT EXISTS uk_task_workspace_link ON task_workspace_link(workspace_id,task_id) WHERE deleted_at IS NULL",
    "CREATE INDEX IF NOT EXISTS idx_task_workspace_link_task_id ON task_workspace_link(task_id)",
    "CREATE INDEX IF NOT EXISTS idx_task_workspace_link_workspace_id ON task_workspace_link(workspace_id)",
  ],
});

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const WORKSPACE_SCHEMA_TABLES = [WORKSPACE_TABLE, WORKSPACE_LINK_TABLE];

/** 兼容既有导出：按「建表 → 该表索引」顺序展开（备份/同步脚本会直接 exec）。 */
export const WORKSPACE_DDL = WORKSPACE_SCHEMA_TABLES.flatMap(function (table) {
  return [createTableSql(table)].concat(table.indexes);
});
