/**
 * 任务模块的备份导出/导入（薄声明）。
 *
 * 通用骨架在 packages/addons/lib/backend/backup-core.js；任务域的严格时间戳、
 * 时间线归属重算与旧类型标签见 ./backup-hooks.js。
 */
import { metaListPrefix, tx } from "../db/db.js";
import { assertBackupVersion, exportBackup, importBackup } from "../../lib/backend/backup-core.js";
import { TABLES, afterWrite, checkMigrationRecords, legacySkip, optionalTable, prepareImport, successOf } from "./backup-hooks.js";

const SCHEMA_VERSION = 6;

const spec = {
  schemaVersion: SCHEMA_VERSION,
  mode: "atomic",
  transaction: tx,
  invalidMessage: "任务备份内容不是对象，请确认导出文件完整",
  validate(ctx) {
    assertBackupVersion(ctx.data.schemaVersion, { min: 1, max: SCHEMA_VERSION, label: "任务" });
  },
  structureMessage: (key) => "任务备份结构不完整：" + key,
  prepare: prepareImport,
  beforeTx: checkMigrationRecords,
  tables: TABLES.map((table) => ({
    ...table,
    unique: true,
    skipIdentical: true,
    duplicateMessage: (id) => "备份行 ID 重复：" + table.table + "/" + id,
    optional: optionalTable(table.table),
    skipWhen: legacySkip(table.table),
  })),
  afterWrite,
  fail(ctx, message, stage, extra) {
    return {
      ok: false,
      imported: 0,
      skipped: 0,
      failed: 1,
      ...(extra && extra.rolledBack ? { rolledBack: true } : {}),
      message,
      errors: [message],
    };
  },
  success: successOf,
  emit(api) {
    api.emit?.("tasks-changed", { source: "import" });
    api.emit?.("task-nodes-changed", { source: "import" });
    api.emit?.("task-timelines-changed", { source: "import" });
  },
};

export function exportTasksData(api) {
  return exportBackup(api, {
    schemaVersion: SCHEMA_VERSION,
    transaction: tx,
    extras: (ctx) => ({
      timelineMigrationVersion: 1,
      timelineMigrationRecords: metaListPrefix(ctx.db, "task_timeline_migration:"),
    }),
    tables: TABLES.map((table) => ({ table: table.table, key: table.key, orderBy: "id ASC" })),
  });
}

export function importTasksData(api, raw, options) {
  return importBackup(api, raw, options, spec);
}
