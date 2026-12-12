/**
 * 备份的可读导出：把各模块 exportData 的结果按表拆成 json / csv / txt 文件。
 *
 * 产物始终是 zip：`metadata.json` 放元数据，每张表一个文件（表级导出）。
 * zip 仍是唯一可回导的形态；这三种格式只解决「看得懂、能直接进表格」。
 * 「表」的判定：顶层数组算一张表，对象里每个「对象数组」字段算一张表，
 * 纯配置对象（没有数组字段）整体当作一行。
 */
import { zipCreate } from "./zip.js";
export function normalizeBackupFormat(value) {
    return value === "json" || value === "csv" || value === "txt" ? value : "zip";
}
/**
 * 把模块数据拆成「表 + 外形」；与 exportTablesOf 的判定一致，但额外给出重建所需的形状信息。
 * 空表不产出条目，避免 zip 里出现空文件；object 形态的 keys 仍保留全部数组字段名。
 */
export function exportPartsOf(data) {
    if (Array.isArray(data)) {
        return { shape: "array", keys: [], tables: data.length ? [{ name: "rows", rows: rowsOf(data) }] : [] };
    }
    if (!isPlainObject(data)) {
        return { shape: "record", keys: [], tables: [{ name: "record", rows: [{ value: data }] }] };
    }
    const keys = Object.keys(data).filter((key) => Array.isArray(data[key]));
    if (!keys.length)
        return { shape: "record", keys: [], tables: [{ name: "record", rows: [data] }] };
    const tables = [];
    for (const key of keys) {
        const rows = data[key];
        if (rows.length)
            tables.push({ name: key, rows: rowsOf(rows) });
    }
    return { shape: "object", keys, tables };
}
/**
 * 用选中的表拼回插件 payload；没选中的表按空数组补位，保持插件 importData 认识的形状。
 * 未知形状按 record 处理，避免返回 undefined 让上游静默丢数据。
 */
export function rebuildExportData(shape, keys, parts) {
    if (shape === "array") {
        const hit = parts.find((part) => part.name === "rows") || parts[0];
        return hit ? hit.rows : [];
    }
    if (shape === "object") {
        const byName = new Map(parts.map((part) => [part.name, part.rows]));
        const out = {};
        for (const key of keys)
            out[key] = byName.get(key) || [];
        // 文件里出现但声明的 keys 里没有的表也要带上，宁可多给插件一列也不能丢。
        for (const part of parts)
            if (!(part.name in out))
                out[part.name] = part.rows;
        return out;
    }
    const hit = parts.find((part) => part.name === "record") || parts[0];
    return hit && hit.rows.length ? hit.rows[0] : {};
}
/** 可读导出的 kind：与 dsh-workbench-backup 区分开，导入侧会明确拒绝它。 */
export const READABLE_EXPORT_KIND = "dsh-workbench-export";
const CSV_BOM = "\uFEFF";
export function backupStamp(value) {
    const p = (n) => String(n).padStart(2, "0");
    return value.getFullYear() + p(value.getMonth() + 1) + p(value.getDate()) + "-" +
        p(value.getHours()) + p(value.getMinutes()) + p(value.getSeconds());
}
function isPlainObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
}
function rowsOf(value) {
    return value.map((row) => (isPlainObject(row) ? row : { value: row }));
}
/** 把模块数据拆成可读表；没有任何数据时返回空数组。 */
export function exportTablesOf(data) {
    return exportPartsOf(data).tables;
}
/**
 * 按选中的导出键过滤模块 payload：未选中的数组字段清空成 `[]`，标量字段原样保留
 * （schemaVersion、迁移版本一类是插件导入时的必需上下文，不能丢）。
 * array 形态按 `rows` 键判断；record（纯配置对象）没有可拆的表，整体保留。
 */
export function filterExportTables(data, kept) {
    if (Array.isArray(data))
        return kept.has("rows") ? data : [];
    if (!isPlainObject(data))
        return data;
    const out = {};
    for (const key of Object.keys(data)) {
        const value = data[key];
        out[key] = Array.isArray(value) ? (kept.has(key) ? value : []) : value;
    }
    return out;
}
function columnsOf(rows) {
    const columns = [];
    const seen = new Set();
    for (const row of rows) {
        for (const key of Object.keys(row)) {
            if (seen.has(key))
                continue;
            seen.add(key);
            columns.push(key);
        }
    }
    return columns;
}
function csvCell(value) {
    if (value === undefined || value === null)
        return "";
    const text = typeof value === "object" ? JSON.stringify(value) : String(value);
    return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}
export function toCsv(table) {
    const columns = columnsOf(table.rows);
    const lines = [columns.map(csvCell).join(",")];
    for (const row of table.rows)
        lines.push(columns.map((key) => csvCell(row[key])).join(","));
    // BOM 让 Excel 直接按 UTF-8 打开，中文不乱码。
    return CSV_BOM + lines.join("\r\n") + "\r\n";
}
function txtCell(value) {
    if (value === undefined || value === null)
        return "";
    const text = typeof value === "object" ? JSON.stringify(value) : String(value);
    return text.replace(/\r?\n/g, "\\n").replaceAll("|", "\\|");
}
function txtTable(table) {
    const columns = columnsOf(table.rows);
    const lines = [
        "## " + table.name + "（" + table.rows.length + " 行）",
        columns.join(" | "),
        "-".repeat(56),
    ];
    for (const row of table.rows)
        lines.push(columns.map((key) => txtCell(row[key])).join(" | "));
    return lines.join("\n");
}
/**
 * 产出可读导出包：始终是 zip，元数据固定为 metadata.json，每张表一个文件。
 *
 * - json：`<模块id>.<表名>.json`，内容是行对象数组；
 * - csv：`<模块id>.<表名>.csv`，UTF-8 BOM + RFC4180；
 * - txt：`<模块id>.<表名>.txt`，列用 ` | ` 分隔的纯文本表。
 *
 * metadata.json 记录 kind / format / 版本 / 导出时间与每张表的文件、行数、列名；
 * 没有 manifest.json，所以导入接口会把它当无效备份拒绝。
 */
export function buildReadableExport(opts) {
    const stamp = backupStamp(opts.exportedAt);
    const files = [];
    const modules = [];
    for (const m of opts.modules) {
        const tables = exportTablesOf(m.data).map((table) => {
            const file = m.id + "." + table.name + "." + opts.format;
            const text = opts.format === "json"
                ? JSON.stringify(table.rows, null, 2) + "\n"
                : opts.format === "csv"
                    ? toCsv(table)
                    : txtTable(table) + "\n";
            files.push({ name: file, data: Buffer.from(text, "utf8") });
            return { name: table.name, file, rows: table.rows.length, columns: columnsOf(table.rows) };
        });
        modules.push({ id: m.id, title: m.title, version: m.version, tables });
    }
    const metadata = {
        kind: READABLE_EXPORT_KIND,
        format: opts.format,
        formatVersion: opts.formatVersion,
        shellVersion: opts.shellVersion,
        exportedAt: opts.exportedAt.toISOString(),
        note: "只读导出，按表拆分，元数据在 metadata.json；不能导入恢复，需要恢复数据请导出 zip 备份包。",
        modules,
    };
    files.unshift({ name: "metadata.json", data: Buffer.from(JSON.stringify(metadata, null, 2), "utf8") });
    return {
        filename: "dsh-workbench-export-" + stamp + "-" + opts.format + ".zip",
        contentType: "application/zip",
        buffer: zipCreate(files),
    };
}
