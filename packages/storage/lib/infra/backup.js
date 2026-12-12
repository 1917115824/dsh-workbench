/**
 * 物品模块的备份导出/导入（薄声明）。
 *
 * 整体事务、标签快照回退与冲突保护在 packages/addons/lib/backend/backup-core.js；
 * 两张表的列映射与来源门禁见 ./backup-hooks.js。
 */
import { tx } from "../db/db.js";
import { assertBackupVersion, exportBackup, importBackup } from "../../lib/backend/backup-core.js";
import { TABLES, beforeTx, prepare, tagReferencesOf } from "./backup-hooks.js";

export const SCHEMA_VERSION = 2;

export function exportStorageData(api) {
  return exportBackup(api, {
    schemaVersion: SCHEMA_VERSION,
    extras: () => ({ tagReferences: tagReferencesOf(api.db) }),
    tables: [
      { table: "storage", key: "storage", orderBy: "created_at,id" },
      { table: "tag_mapping", key: "tagMappings", where: "item_type='storage'", orderBy: "created_at,id" },
    ],
  });
}

const spec = {
  schemaVersion: SCHEMA_VERSION,
  mode: "atomic",
  transaction: (db, fn) => tx(db, fn),
  checkOptions(options) {
    if (!["newest", "skip", "overwrite"].includes(options.policy || "newest")) throw new Error("未知导入策略");
  },
  parse: (raw) => JSON.parse(String(raw)),
  validate(ctx) {
    const data = ctx.data;
    if (!data || !Array.isArray(data.storage) || !Array.isArray(data.tagMappings)) throw new Error("物品备份版本或结构不兼容");
    assertBackupVersion(data.schemaVersion, { min: 1, max: SCHEMA_VERSION, label: "物品" });
  },
  prepare,
  beforeTx,
  tables: TABLES,
  fail(ctx, message) {
    return { ok: false, imported: 0, skipped: ctx.skipped, failed: 1, message };
  },
  success(ctx) {
    return { ok: ctx.failed === 0, imported: ctx.imported, skipped: ctx.skipped, failed: ctx.failed };
  },
  emit(api) {
    api.emit?.("storage-changed", { source: "import" });
  },
};

export function importStorageData(api, raw, options = {}) {
  return importBackup(api, raw, options, spec);
}
