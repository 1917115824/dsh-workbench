/**
 * 保险箱全部表声明（建表、补列、索引同源）。
 *
 * 表结构见 docs/specs/46-连接器与凭据保险箱方案.md 7.3。
 * 这里只描述“当前应该是什么形状”；历史结构差异由 db.js 的迁移与形状探测处理。
 */
import { createTableSql, defineTable } from "../../lib/backend/schema.js";

export const VAULT_HEADER_TABLE = defineTable({
  name: "vault_header",
  columns: [
    { name: "id", type: "INTEGER", primaryKey: true },
    { name: "schema_version", type: "INTEGER", notNull: true, default: 3 },
    { name: "salt", type: "TEXT", notNull: true },
    { name: "kdf", type: "TEXT", notNull: true },
    { name: "wrapped_dek", type: "TEXT", notNull: true },
    { name: "passphrase_fp", type: "TEXT", notNull: true, default: "" },
    { name: "passphrase_rev", type: "INTEGER", notNull: true, default: 1 },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  constraints: ["CHECK (id = 1)"],
});

export const VAULT_DEVICE_TABLE = defineTable({
  name: "vault_device",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "idle_timeout_sec", type: "INTEGER", notNull: true, default: 900 },
    { name: "last_unlock_at", type: "INTEGER" },
    { name: "passphrase_rev_seen", type: "INTEGER", notNull: true, default: 0 },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
});

export const VAULT_GROUP_TABLE = defineTable({
  name: "vault_group",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "description", type: "TEXT", notNull: true, default: "" },
    { name: "color", type: "TEXT" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: ["CREATE UNIQUE INDEX IF NOT EXISTS uk_vault_group_name ON vault_group(name) WHERE deleted_at IS NULL;"],
});

export const VAULT_SECRET_TABLE = defineTable({
  name: "vault_secret",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "meta", type: "TEXT", notNull: true, default: "{}" },
    { name: "ciphertext", type: "TEXT", notNull: true },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: ["CREATE UNIQUE INDEX IF NOT EXISTS uk_vault_secret_name ON vault_secret(name) WHERE deleted_at IS NULL;"],
});

export const VAULT_SECRET_KIND_TABLE = defineTable({
  name: "vault_secret_kind",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "secret_id", type: "TEXT", notNull: true },
    { name: "kind", type: "TEXT", notNull: true },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: [
    "CREATE UNIQUE INDEX IF NOT EXISTS uk_vault_secret_kind ON vault_secret_kind(secret_id, kind) WHERE deleted_at IS NULL;",
    "CREATE INDEX IF NOT EXISTS idx_vault_secret_kind_secret ON vault_secret_kind(secret_id);",
  ],
});

export const VAULT_SET_TABLE = defineTable({
  name: "vault_set",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "description", type: "TEXT", notNull: true, default: "" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: ["CREATE UNIQUE INDEX IF NOT EXISTS uk_vault_set_name ON vault_set(name) WHERE deleted_at IS NULL;"],
});

export const VAULT_GROUP_SET_TABLE = defineTable({
  name: "vault_group_set",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "group_id", type: "TEXT", notNull: true },
    { name: "set_id", type: "TEXT", notNull: true },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: [
    "CREATE UNIQUE INDEX IF NOT EXISTS uk_vault_group_set ON vault_group_set(group_id, set_id) WHERE deleted_at IS NULL;",
    "CREATE INDEX IF NOT EXISTS idx_vault_group_set_group ON vault_group_set(group_id);",
    "CREATE INDEX IF NOT EXISTS idx_vault_group_set_set ON vault_group_set(set_id);",
  ],
});

export const VAULT_SET_SECRET_TABLE = defineTable({
  name: "vault_set_secret",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "set_id", type: "TEXT", notNull: true },
    { name: "secret_id", type: "TEXT", notNull: true },
    { name: "note", type: "TEXT", notNull: true, default: "" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: [
    "CREATE UNIQUE INDEX IF NOT EXISTS uk_vault_set_secret ON vault_set_secret(set_id, secret_id) WHERE deleted_at IS NULL;",
    "CREATE INDEX IF NOT EXISTS idx_vault_set_secret_set ON vault_set_secret(set_id);",
    "CREATE INDEX IF NOT EXISTS idx_vault_set_secret_secret ON vault_set_secret(secret_id);",
  ],
});

export const VAULT_BINDING_TABLE = defineTable({
  name: "vault_binding",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "subject_type", type: "TEXT", notNull: true },
    { name: "subject_id", type: "TEXT", notNull: true },
    { name: "group_id", type: "TEXT", notNull: true },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: [
    "CREATE UNIQUE INDEX IF NOT EXISTS uk_vault_binding ON vault_binding(subject_type, subject_id, group_id) WHERE deleted_at IS NULL;",
    "CREATE INDEX IF NOT EXISTS idx_vault_binding_subject ON vault_binding(subject_type, subject_id);",
    "CREATE INDEX IF NOT EXISTS idx_vault_binding_group ON vault_binding(group_id);",
  ],
});

export const VAULT_SUBJECT_TYPE_TABLE = defineTable({
  name: "vault_subject_type",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "type", type: "TEXT", notNull: true },
    { name: "title", type: "TEXT", notNull: true },
    { name: "description", type: "TEXT", notNull: true, default: "" },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: ["CREATE UNIQUE INDEX IF NOT EXISTS uk_vault_subject_type ON vault_subject_type(type);"],
});

// 重建时选择「保留旧凭据」才会写入的旧口令包裹：只留本机（声明为 ephemeral），
// 不进云同步、不进备份。它让「以后想起旧主口令还能救回来」这件事成立。
export const VAULT_HEADER_LEGACY_TABLE = defineTable({
  name: "vault_header_legacy",
  columns: [
    { name: "id", type: "INTEGER", primaryKey: true },
    { name: "salt", type: "TEXT", notNull: true },
    { name: "kdf", type: "TEXT", notNull: true },
    { name: "wrapped_dek", type: "TEXT", notNull: true },
    { name: "passphrase_fp", type: "TEXT", notNull: true, default: "" },
    { name: "passphrase_rev", type: "INTEGER", notNull: true, default: 1 },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  constraints: ["CHECK (id = 1)"],
});

export const VAULT_SECRET_USAGE_TABLE = defineTable({
  name: "vault_secret_usage",
  columns: [
    { name: "secret_id", type: "TEXT", primaryKey: true },
    { name: "last_used_at", type: "INTEGER", notNull: true },
  ],
});

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const VAULT_SCHEMA_TABLES = [
  VAULT_HEADER_TABLE,
  VAULT_DEVICE_TABLE,
  VAULT_GROUP_TABLE,
  VAULT_SECRET_TABLE,
  VAULT_SECRET_KIND_TABLE,
  VAULT_SET_TABLE,
  VAULT_GROUP_SET_TABLE,
  VAULT_SET_SECRET_TABLE,
  VAULT_BINDING_TABLE,
  VAULT_SUBJECT_TYPE_TABLE,
  VAULT_HEADER_LEGACY_TABLE,
  VAULT_SECRET_USAGE_TABLE,
];

/** 兼容既有导出：按「建表 → 该表索引」顺序展开。 */
export const VAULT_DDL = VAULT_SCHEMA_TABLES.flatMap(function (table) {
  return [createTableSql(table)].concat(table.indexes);
});
