// @ts-nocheck
/**
 * 资源库的宿主内置表结构（原 wb-addon-resource 插件表，内化到宿主）。
 *
 * 结构补齐只靠 CREATE ... IF NOT EXISTS 的形状幂等，不读 schema_version：
 * 云同步会把版本号写高，用版本号门控补列会在某台设备上永不执行。
 */
export const RESOURCE_SCHEMA = `
CREATE TABLE IF NOT EXISTS resource (
  id TEXT PRIMARY KEY,
  parent_id TEXT NOT NULL DEFAULT '0',
  path TEXT NOT NULL,
  sort INTEGER NOT NULL DEFAULT 0,
  depth INTEGER NOT NULL DEFAULT 0,
  name TEXT NOT NULL,
  name_key TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'file',
  ext TEXT NOT NULL DEFAULT '',
  mime TEXT,
  size INTEGER,
  sha256 TEXT,
  origin TEXT NOT NULL DEFAULT 'copy',
  note TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER,
  deleted_root_id TEXT,
  rev INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_resource_parent ON resource(parent_id);
CREATE INDEX IF NOT EXISTS idx_resource_path ON resource(path);
CREATE INDEX IF NOT EXISTS idx_resource_sort ON resource(parent_id, sort);
CREATE INDEX IF NOT EXISTS idx_resource_sha ON resource(sha256);
CREATE INDEX IF NOT EXISTS idx_resource_name ON resource(name_key);
CREATE INDEX IF NOT EXISTS idx_resource_updated ON resource(updated_at);
CREATE TABLE IF NOT EXISTS resource_link (
  id TEXT PRIMARY KEY,
  resource_id TEXT NOT NULL,
  owner_type TEXT NOT NULL,
  owner_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER,
  rev INTEGER NOT NULL DEFAULT 1
);
CREATE UNIQUE INDEX IF NOT EXISTS uk_resource_link ON resource_link(resource_id, owner_type, owner_id) WHERE deleted_at IS NULL;
CREATE TABLE IF NOT EXISTS resource_blob (
  sha256 TEXT PRIMARY KEY,
  size INTEGER NOT NULL,
  state TEXT NOT NULL DEFAULT 'local',
  verified_at INTEGER,
  last_access_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS resource_transfer (
  id TEXT PRIMARY KEY,
  direction TEXT NOT NULL,
  sha256 TEXT NOT NULL,
  resource_id TEXT,
  state TEXT NOT NULL,
  bytes_total INTEGER NOT NULL DEFAULT 0,
  bytes_done INTEGER NOT NULL DEFAULT 0,
  etag TEXT,
  upload_id TEXT,
  part_size INTEGER NOT NULL DEFAULT 0,
  chunked INTEGER NOT NULL DEFAULT 1,
  attempts INTEGER NOT NULL DEFAULT 0,
  reason TEXT NOT NULL DEFAULT 'manual',
  next_at INTEGER,
  error TEXT,
  error_code TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  started_at INTEGER,
  finished_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_transfer_state ON resource_transfer(state, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS uk_transfer_live ON resource_transfer(direction, sha256) WHERE state IN ('queued','running');
CREATE TABLE IF NOT EXISTS resource_transfer_part (
  transfer_id TEXT NOT NULL,
  part_no INTEGER NOT NULL,
  bytes INTEGER NOT NULL DEFAULT 0,
  etag TEXT,
  state TEXT NOT NULL DEFAULT 'done',
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (transfer_id, part_no)
);
CREATE TABLE IF NOT EXISTS resource_op (
  id TEXT PRIMARY KEY,
  request_key TEXT,
  type TEXT NOT NULL,
  mode TEXT,
  state TEXT NOT NULL,
  cancel_requested INTEGER NOT NULL DEFAULT 0,
  phase TEXT,
  parent_id TEXT,
  resource_id TEXT,
  source_path TEXT,
  target_path TEXT,
  target_dir_path TEXT,
  bytes_total INTEGER NOT NULL DEFAULT 0,
  bytes_done INTEGER NOT NULL DEFAULT 0,
  files_total INTEGER NOT NULL DEFAULT 0,
  files_done INTEGER NOT NULL DEFAULT 0,
  error_code TEXT,
  error TEXT,
  attempts INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  started_at INTEGER,
  finished_at INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS uk_resource_op_request ON resource_op(request_key) WHERE request_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_resource_op_state ON resource_op(state, created_at);
CREATE TABLE IF NOT EXISTS resource_origin_local (
  resource_id TEXT PRIMARY KEY,
  source_path TEXT NOT NULL,
  source_dev INTEGER,
  source_ino INTEGER,
  size INTEGER,
  mtime INTEGER,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS resource_store_local (
  id TEXT PRIMARY KEY,
  root_path TEXT NOT NULL,
  state TEXT NOT NULL,
  layout TEXT NOT NULL DEFAULT 'sha256-v1',
  fs_id TEXT,
  last_scan_at INTEGER,
  last_error TEXT,
  updated_at INTEGER NOT NULL,
  CHECK(id = 'default')
);
`;
/** 幂等建表：每次宿主启动跑一次。 */
export function ensureResourceSchema(db) {
    db.exec(RESOURCE_SCHEMA);
}
export const RESOURCE_TABLES = [
    { name: "resource", persistence: "persistent", backupKey: "resources", label: "资源与目录" },
    { name: "resource_link", persistence: "persistent", backupKey: "links", label: "资源引用" },
    { name: "resource_blob", persistence: "ephemeral", label: "本机字节索引" },
    { name: "resource_transfer", persistence: "ephemeral", label: "传输队列" },
    { name: "resource_transfer_part", persistence: "ephemeral", label: "分片进度" },
    { name: "resource_op", persistence: "ephemeral", label: "在途操作" },
    { name: "resource_origin_local", persistence: "ephemeral", label: "原路径记忆" },
    { name: "resource_store_local", persistence: "ephemeral", label: "本机库状态" },
];
