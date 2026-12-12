/**
 * 站点模块的备份导出/导入（薄声明）。
 *
 * 去重、策略与错误聚合在 packages/addons/lib/backend/backup-core.js；
 * 四张表的列映射与标签来源门禁见 ./backup-hooks.js。
 */
import { assertBackupVersion, exportBackup, importBackup } from "../../lib/backend/backup-core.js";
import { NODE_MAPPING_TABLE, NODE_TABLE, SITE_TABLE, TABLES, TAG_MAPPING_TABLE, guard } from "./backup-hooks.js";

export const SCHEMA_VERSION = 2;

const spec = {
  schemaVersion: SCHEMA_VERSION,
  mode: "rows",
  parse: (raw) => JSON.parse(String(raw || "{}")),
  validate(ctx) {
    assertBackupVersion(ctx.data.schemaVersion, { min: 1, max: SCHEMA_VERSION, label: "站点" });
    const data = ctx.data;
    if (!Array.isArray(data.sites) || !Array.isArray(data.nodes) || !Array.isArray(data.nodeMappings) || !Array.isArray(data.tagMappings))
      throw new Error("站点备份结构不完整");
  },
  structureMessage: () => "站点备份结构不完整",
  guard,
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
      message: ctx.failed ? "部分站点行导入失败：" + ctx.errors.join("；") : undefined,
    };
  },
  emit(api) {
    api.emit?.("sites-changed", { source: "import" });
    api.emit?.("site-nodes-changed", { source: "import" });
  },
};

export function exportSitesData(api) {
  return exportBackup(api, {
    schemaVersion: SCHEMA_VERSION,
    tables: [
      { table: SITE_TABLE, key: "sites", orderBy: "created_at ASC,id ASC" },
      { table: NODE_TABLE, key: "nodes", orderBy: "depth ASC,sort ASC,id ASC" },
      { table: NODE_MAPPING_TABLE, key: "nodeMappings", orderBy: "created_at ASC,id ASC" },
      { table: TAG_MAPPING_TABLE, key: "tagMappings", where: "item_type='site'", orderBy: "created_at ASC,id ASC" },
    ],
  });
}

export function importSitesData(api, raw, options) {
  return importBackup(api, raw, options, spec);
}
