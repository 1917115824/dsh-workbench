/**
 * 标签模块的备份导出/导入（薄声明）。
 *
 * 通用骨架在 packages/addons/lib/backend/backup-core.js；
 * 这里只保留标签域的版本、回执形状与导出白名单。
 */
import { assertBackupVersion, exportBackup, importBackup } from "../../lib/backend/backup-core.js";
import { MAPPING_TABLE, TABLES, TAG_TABLE, prepare } from "./backup-hooks.js";

export const SCHEMA_VERSION = 2;

const spec = {
  schemaVersion: SCHEMA_VERSION,
  mode: "rows",
  parse: (raw) => JSON.parse(String(raw || "{}")),
  validate(ctx) {
    assertBackupVersion(ctx.data.schemaVersion, { min: 1, max: SCHEMA_VERSION, label: "标签" });
    if (!Array.isArray(ctx.data.tags) || !Array.isArray(ctx.data.mappings)) throw new Error("标签备份结构不完整");
  },
  structureMessage: () => "标签备份结构不完整",
  prepare,
  tables: TABLES,
  fail(ctx, message) {
    return { ok: false, imported: 0, skipped: 0, failed: 0, message };
  },
  success(ctx) {
    return {
      ok: ctx.failed === 0,
      imported: ctx.imported,
      skipped: ctx.skipped,
      failed: ctx.failed,
      merged: ctx.merged,
      message: ctx.failed ? "部分标签行导入失败：" + ctx.errors.join("；") : undefined,
    };
  },
  emit(api) {
    api.emit?.("tags-changed", { source: "import" });
  },
};

export function exportTagsData(api) {
  return exportBackup(api, {
    schemaVersion: SCHEMA_VERSION,
    tables: [
      { table: TAG_TABLE, key: "tags", orderBy: "created_at ASC,id ASC" },
      { table: MAPPING_TABLE, key: "mappings", where: "item_type NOT IN ('site','storage')", orderBy: "created_at ASC,id ASC" },
    ],
  });
}

export function importTagsData(api, raw, options) {
  return importBackup(api, raw, options, spec);
}
