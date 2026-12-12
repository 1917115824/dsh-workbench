/**
 * 数据备份：宿主只做三件事——收集各业务插件导出的数据、打成 ZIP、按 manifest 路由回去。
 * 各业务插件自己负责数据格式、解析与校验；宿主不解释 modules/<id>.json。
 *
 * v2 起备份的单位从「模块」变成「表」：manifest.tables 逐条记录本次带了哪些表（域、表名、
 * payload 键、行数），导出按表过滤 payload，导入按表归组回放。文件仍按模块落盘
 * （一个模块的若干表共享 modules/<id>.json），这样插件不需要改导出格式，标量上下文字段
 * （schemaVersion 等）也不会在拆分时丢失。
 */
import { createHash } from "node:crypto";
import { zipCreate, zipRead } from "./zip.js";
import { backupStamp, buildReadableExport, exportPartsOf, filterExportTables, normalizeBackupFormat } from "./backup-export.js";
import { declaredTables } from "./data/persistence.js";
export { normalizeBackupFormat } from "./backup-export.js";
/** 当前备份格式：2=按表记录（仍兼容读 v1 模块级备份）。 */
export const BACKUP_FORMAT_VERSION = 2;
/** 可读入的历史格式。v1 没有 tables 清单，按模块整包导入。 */
const READABLE_FORMAT_VERSIONS = new Set([1, 2]);
/**
 * 旧备份里的模块 id → 当前模块 id。
 * 自动化内化为宿主能力时，备份模块 id 从插件域 wb-addon-automation 改成了宿主域 wb-shell；
 * 老备份照常能导回（数据格式没变），不会因为「当前未安装该模块」被整块跳过。
 */
const LEGACY_MODULE_IDS = {
    "wb-addon-automation": "wb-shell",
};
/** 模块 id 规范化：老 id 映射到新 id，其它原样返回。 */
export function canonicalModuleId(id) {
    return LEGACY_MODULE_IDS[id] || id;
}
export class BackupError extends Error {
    code;
    constructor(message, code = "invalid") {
        super(message);
        this.name = "BackupError";
        this.code = code;
    }
}
export function normalizeImportPolicy(value) {
    return value === "skip" || value === "overwrite" || value === "newest" ? value : "newest";
}
function sha256(buf) {
    return createHash("sha256").update(buf).digest("hex");
}
function contextOf(manifest) {
    return {
        shellVersion: manifest.shellVersion,
        formatVersion: manifest.formatVersion,
        exportedAt: manifest.exportedAt,
    };
}
const MODULE_ID_RE = /^[a-z][a-z0-9_-]{2,63}$/;
const TABLE_NAME_RE = /^[A-Za-z_][A-Za-z0-9_]{0,63}$/;
const TABLE_REF_RE = /^([a-z][a-z0-9_-]{2,63})\.([A-Za-z_][A-Za-z0-9_]{0,63})$/;
function safePath(file) {
    return !!file && !file.startsWith("/") && !file.includes("\\") && !file.split("/").some((p) => p === ".." || p === ".");
}
function validateTables(value) {
    const out = [];
    const seen = new Set();
    for (const raw of value) {
        if (!raw || typeof raw !== "object")
            throw new BackupError("表清单格式不正确");
        const domain = String(raw.domain || "");
        const table = String(raw.table || "");
        const key = String(raw.key || "");
        const label = String(raw.label || table);
        const rows = Number(raw.rows);
        const file = String(raw.file || "");
        const size = Number(raw.size);
        const digest = String(raw.sha256 || "");
        const ref = domain + "." + table;
        if (!MODULE_ID_RE.test(domain))
            throw new BackupError("表清单里的模块 id 不合法：" + domain);
        if (!TABLE_NAME_RE.test(table))
            throw new BackupError("表名不合法：" + table);
        if (!key || key.length > 64)
            throw new BackupError("表导出键不合法：" + ref);
        if (seen.has(ref))
            throw new BackupError("表清单重复：" + ref);
        seen.add(ref);
        // 备份只收持久表：清单声称带了临时/未声明表就整包拒绝，避免「看起来能恢复、其实被丢」。
        if (raw.persistence !== "persistent")
            throw new BackupError("备份包声称包含非持久表，已拒绝导入：" + ref);
        if (!safePath(file))
            throw new BackupError("表文件路径不合法：" + file);
        if (!Number.isInteger(rows) || rows < 0)
            throw new BackupError("表行数不合法：" + ref);
        if (!Number.isInteger(size) || size < 0)
            throw new BackupError("文件大小不合法：" + domain);
        if (!/^[a-f0-9]{64}$/.test(digest))
            throw new BackupError("文件校验值不合法：" + domain);
        out.push({ domain, table, key, label, persistence: "persistent", rows, file, size, sha256: digest });
    }
    return out;
}
function validateManifest(value) {
    if (!value || typeof value !== "object")
        throw new BackupError("备份包缺少 manifest.json 或格式不正确");
    if (value.kind !== "dsh-workbench-backup")
        throw new BackupError("不是个人工作台备份文件");
    if (!Number.isInteger(value.formatVersion))
        throw new BackupError("备份包缺少格式版本");
    if (!READABLE_FORMAT_VERSIONS.has(value.formatVersion)) {
        throw new BackupError("备份格式版本 " + value.formatVersion + " 不兼容，当前工作台支持版本 " + [...READABLE_FORMAT_VERSIONS].join(" / ") +
            "。请升级工作台，或使用对应版本导出。", "incompatible");
    }
    if (typeof value.exportedAt !== "string" || Number.isNaN(Date.parse(value.exportedAt))) {
        throw new BackupError("备份包缺少有效的导出时间");
    }
    if (typeof value.shellVersion !== "string" || !value.shellVersion)
        throw new BackupError("备份包缺少壳版本");
    if (!Array.isArray(value.modules))
        throw new BackupError("备份包缺少模块清单");
    if (value.modules.length > 100)
        throw new BackupError("备份包模块数超过上限");
    const seen = new Set();
    const modules = value.modules.map((raw) => {
        if (!raw || typeof raw !== "object")
            throw new BackupError("模块清单格式不正确");
        const id = String(raw.id || "");
        const title = String(raw.title || id);
        const version = String(raw.version || "");
        const file = String(raw.file || "");
        const size = Number(raw.size);
        const digest = String(raw.sha256 || "");
        if (!MODULE_ID_RE.test(id))
            throw new BackupError("模块 id 不合法：" + id);
        if (seen.has(id))
            throw new BackupError("模块 id 重复：" + id);
        seen.add(id);
        if (!safePath(file))
            throw new BackupError("模块文件路径不合法：" + file);
        if (!Number.isInteger(size) || size < 0)
            throw new BackupError("模块文件大小不合法：" + id);
        if (!/^[a-f0-9]{64}$/.test(digest))
            throw new BackupError("模块校验值不合法：" + id);
        return { id, title, version, file, size, sha256: digest };
    });
    const manifest = {
        kind: "dsh-workbench-backup",
        formatVersion: value.formatVersion,
        shellVersion: value.shellVersion,
        exportedAt: value.exportedAt,
        modules,
    };
    if (value.formatVersion >= 2) {
        if (!Array.isArray(value.tables))
            throw new BackupError("备份包缺少表清单");
        if (value.tables.length > 1000)
            throw new BackupError("备份包表数超过上限");
        manifest.tables = validateTables(value.tables);
    }
    return manifest;
}
/** 解析 `域.表名`；格式不对直接报错，不做猜测。 */
function parseTableIds(ids) {
    const out = [];
    const seen = new Set();
    for (const raw of ids ?? []) {
        const id = String(raw || "").trim();
        if (!id || id === "all")
            continue;
        const hit = TABLE_REF_RE.exec(id);
        if (!hit)
            throw new BackupError("表标识不合法（应为「域名.表名」）：" + id);
        if (seen.has(id))
            continue;
        seen.add(id);
        out.push({ domain: hit[1], table: hit[2] });
    }
    return out;
}
export async function createBackup(opts) {
    const known = new Map(opts.domains.map((d) => [d.def.id, d]));
    const askedModules = (opts.moduleIds ?? []).filter((id) => id && id !== "all");
    const wantedModules = askedModules.length ? new Set(askedModules) : null;
    const askedTables = parseTableIds(opts.tableIds);
    const wantedTables = askedTables.length ? new Set(askedTables.map((t) => t.domain + "." + t.table)) : null;
    if (wantedModules) {
        for (const id of wantedModules) {
            const rec = known.get(id);
            if (!rec)
                throw new BackupError("模块未安装：" + id);
            if (!rec.def.exportData)
                throw new BackupError("模块未实现数据导出：" + rec.def.title, "not_exportable");
        }
    }
    if (wantedTables) {
        for (const ref of askedTables) {
            const rec = known.get(ref.domain);
            if (!rec)
                throw new BackupError("模块未安装：" + ref.domain);
            if (!rec.enabled)
                throw new BackupError("模块未启用：" + rec.def.title);
            if (!rec.def.exportData)
                throw new BackupError("模块未实现数据导出：" + rec.def.title, "not_exportable");
            const decl = declaredTables(rec.def.tables).find((t) => t.name === ref.table);
            if (!decl)
                throw new BackupError("表未声明，不在备份白名单：" + ref.domain + "." + ref.table);
            if (decl.persistence !== "persistent")
                throw new BackupError("该表未声明为持久表，不参与备份：" + ref.domain + "." + ref.table);
            if (decl.key === null)
                throw new BackupError("该表随所属记录一并导出，不能单独勾选：" + ref.domain + "." + ref.table);
        }
    }
    const skipped = [];
    const warnings = [];
    const entries = [];
    const modules = [];
    const tables = [];
    const files = [];
    const format = normalizeBackupFormat(opts.format);
    const now = new Date();
    const exportedAt = now.toISOString();
    const shellVersion = opts.shellVersion;
    const ctx = { shellVersion, formatVersion: BACKUP_FORMAT_VERSION, exportedAt };
    for (const rec of opts.domains) {
        const def = rec.def;
        if (!rec.enabled) {
            if (wantedModules?.has(def.id) || askedTables.some((t) => t.domain === def.id)) {
                throw new BackupError("模块未启用：" + def.title);
            }
            continue;
        }
        const decls = declaredTables(def.tables);
        const exportable = typeof def.exportData === "function";
        if (!exportable) {
            if (wantedModules?.has(def.id) || askedTables.some((t) => t.domain === def.id)) {
                throw new BackupError("模块未实现数据导出：" + def.title, "not_exportable");
            }
            if (!wantedModules || wantedModules.has(def.id))
                skipped.push({ id: def.id, title: def.title, reason: "no-export" });
            continue;
        }
        // 备份只认「持久 + 有独立导出键」的表
        let picked = decls.filter((t) => t.persistence === "persistent" && t.key !== null);
        if (wantedModules && !wantedModules.has(def.id))
            picked = [];
        if (wantedTables)
            picked = picked.filter((t) => wantedTables.has(def.id + "." + t.name));
        if (!picked.length) {
            if (askedTables.some((t) => t.domain === def.id)) {
                throw new BackupError("选中的表都不可单表备份：" + def.title);
            }
            // 显式只选了别的模块/表时，这属于「没被选中」而不是「不可备份」，不进 skipped。
            if (!wantedModules || wantedModules.has(def.id))
                skipped.push({ id: def.id, title: def.title, reason: "no-tables" });
            continue;
        }
        let data;
        try {
            data = await def.exportData(ctx);
        }
        catch (e) {
            throw new BackupError("模块「" + def.title + "」导出失败：" + String((e && e.message) || e), "export");
        }
        // payload 里认得出的表键 → 声明；认不出的数组键（如 sites 的 tagMappings）始终随包带上。
        const parts = exportPartsOf(data);
        const byKey = new Map();
        for (const part of parts.tables) {
            const decl = decls.find((t) => t.key === part.name) ?? null;
            byKey.set(part.name, decl);
        }
        const keptKeys = new Set(picked.map((t) => t.key));
        for (const part of parts.tables) {
            const decl = byKey.get(part.name) ?? null;
            if (!decl) {
                keptKeys.add(part.name);
                continue;
            }
            if (decl.persistence !== "persistent") {
                warnings.push({ domain: def.id, table: decl.name, reason: "non-persistent" });
            }
        }
        const filtered = filterExportTables(data, keptKeys);
        const text = typeof filtered === "string" ? filtered : JSON.stringify(filtered);
        if (!text)
            throw new BackupError("模块「" + def.title + "」没有可导出的数据", "export");
        const buf = Buffer.from(text, "utf8");
        const file = "modules/" + def.id + ".json";
        if (format === "zip")
            files.push({ name: file, data: buf });
        entries.push({ id: def.id, title: def.title, version: def.version, data: filtered });
        const digest = sha256(buf);
        modules.push({ id: def.id, title: def.title, version: def.version, file, size: buf.length, sha256: digest });
        const filteredParts = exportPartsOf(filtered);
        for (const decl of picked) {
            const part = filteredParts.tables.find((p) => p.name === decl.key);
            tables.push({
                domain: def.id,
                table: decl.name,
                key: decl.key,
                label: decl.label,
                persistence: "persistent",
                rows: part ? part.rows.length : 0,
                file,
                size: buf.length,
                sha256: digest,
            });
        }
    }
    if (!entries.length) {
        throw new BackupError(wantedTables ? "选中的表都不参与备份" : "没有可备份的持久表");
    }
    const manifest = {
        kind: "dsh-workbench-backup",
        formatVersion: BACKUP_FORMAT_VERSION,
        shellVersion,
        exportedAt,
        modules,
        tables,
    };
    if (skipped.length)
        manifest.skipped = skipped;
    if (warnings.length)
        manifest.warnings = warnings;
    if (format !== "zip") {
        // 表都没有时明确报错：产出只有 metadata.json 的空包比报错更难排查。
        if (!entries.some((m) => exportPartsOf(m.data).tables.length)) {
            throw new BackupError("选中的表没有可导出的数据", "invalid");
        }
        return {
            ...buildReadableExport({ format, modules: entries, shellVersion, formatVersion: BACKUP_FORMAT_VERSION, exportedAt: now }),
            manifest,
        };
    }
    files.unshift({ name: "manifest.json", data: Buffer.from(JSON.stringify(manifest, null, 2), "utf8") });
    return { filename: "dsh-workbench-backup-" + backupStamp(now) + ".zip", buffer: zipCreate(files), contentType: "application/zip", manifest };
}
/** 按已安装域的依赖稳定排序；每轮选择清单中最早的可执行模块。 */
function orderImports(modules, byId) {
    const pending = [...modules];
    const present = new Set(modules.map((item) => item.id));
    const done = new Set();
    const ordered = [];
    while (pending.length) {
        const index = pending.findIndex((item) => (byId.get(item.id)?.def.backupAfter ?? []).every((id) => !present.has(id) || done.has(id)));
        if (index < 0)
            throw new BackupError("备份模块导入依赖存在循环：" + pending.map((item) => item.id).join(", "));
        const [item] = pending.splice(index, 1);
        ordered.push(item);
        done.add(item.id);
    }
    return ordered;
}
/** 同一模块的多张表是否给了互不相同的策略（插件只接受一个，需要提示用户）。 */
function mixedTablePolicies(manifest, moduleId, policies) {
    const picked = new Set();
    for (const item of manifest.tables ?? []) {
        if (item.domain !== moduleId)
            continue;
        const raw = policies ? policies[item.domain + "." + item.table] : undefined;
        if (raw !== undefined)
            picked.add(normalizeImportPolicy(raw));
    }
    return picked.size > 1;
}
/**
 * 解析一次导入要用的策略：优先按表策略（`域.表名`），退回模块策略；
 * 同一模块的表策略不一致时取 newest 并在回执里说明——插件只接受一个策略。
 */
function pickPolicy(manifest, moduleId, policies) {
    const picked = new Set();
    for (const item of manifest.tables ?? []) {
        if (item.domain !== moduleId)
            continue;
        const raw = policies ? policies[item.domain + "." + item.table] : undefined;
        if (raw !== undefined)
            picked.add(normalizeImportPolicy(raw));
    }
    if (!picked.size)
        return normalizeImportPolicy(policies ? policies[moduleId] : undefined);
    if (picked.size === 1)
        return [...picked][0];
    return "newest";
}
/** 解压并按域声明依赖分发导入；单个模块失败不会阻断其他模块。 */
export async function importBackup(opts) {
    let files;
    try {
        files = zipRead(opts.buffer);
    }
    catch (e) {
        throw new BackupError("无法读取备份压缩包：" + String((e && e.message) || e));
    }
    const manifestBuf = files.get("manifest.json");
    if (!manifestBuf)
        throw new BackupError("备份包缺少 manifest.json");
    let rawManifest;
    try {
        rawManifest = JSON.parse(manifestBuf.toString("utf8"));
    }
    catch {
        throw new BackupError("备份包 manifest.json 不是有效 JSON");
    }
    const manifest = validateManifest(rawManifest);
    const ctx = contextOf(manifest);
    const byId = new Map();
    for (const rec of opts.domains)
        byId.set(rec.def.id, rec);
    const results = [];
    const seen = new Set();
    for (const item of orderImports(manifest.modules, byId)) {
        const policy = pickPolicy(manifest, item.id, opts.policies);
        const base = {
            id: item.id,
            title: item.title,
            moduleVersion: item.version,
            status: "failed",
            policy,
        };
        const moduleId = canonicalModuleId(item.id);
        if (seen.has(moduleId)) {
            results.push({ ...base, status: "skipped", message: "模块清单重复，已跳过" });
            continue;
        }
        seen.add(moduleId);
        const rec = byId.get(moduleId);
        if (!rec) {
            results.push({ ...base, status: "skipped", message: "当前未安装该模块，已跳过" });
            continue;
        }
        if (!rec.enabled || !rec.def.importData) {
            results.push({ ...base, status: "failed", message: rec.error || "模块未启用或未实现数据导入" });
            continue;
        }
        const data = files.get(item.file);
        if (!data) {
            results.push({ ...base, status: "failed", message: "备份包缺少模块文件：" + item.file });
            continue;
        }
        if (data.length !== item.size || sha256(data) !== item.sha256) {
            results.push({ ...base, status: "failed", message: "模块文件校验失败：" + item.file });
            continue;
        }
        const tablesHere = (manifest.tables ?? []).filter((t) => t.domain === item.id).map((t) => t.table);
        // 拒收临时/未声明表：payload 里认得出的非持久表键一律清空，只回放持久表与附带键。
        const decls = declaredTables(rec.def.tables);
        const dropKeys = new Set(decls.filter((t) => t.persistence !== "persistent" && t.key !== null).map((t) => t.key));
        const text = data.toString("utf8");
        let payload = text;
        if (dropKeys.size) {
            try {
                const parsed = JSON.parse(text);
                const kept = new Set();
                for (const part of exportPartsOf(parsed).tables)
                    if (!dropKeys.has(part.name))
                        kept.add(part.name);
                const filtered = filterExportTables(parsed, kept);
                if (JSON.stringify(filtered) !== JSON.stringify(parsed))
                    payload = JSON.stringify(filtered);
            }
            catch {
                // 非 JSON payload 交给插件自己判断，宿主不替它解释格式。
            }
        }
        let report;
        try {
            report = await rec.def.importData(payload, ctx, { policy });
        }
        catch (e) {
            results.push({ ...base, status: "failed", message: String((e && e.message) || e) });
            continue;
        }
        const imported = Number(report && report.imported) || 0;
        const failed = Number(report && report.failed) || 0;
        const skippedCount = Number(report && report.skipped) || 0;
        const status = failed > 0 ? (imported > 0 ? "partial" : "failed") : report && report.ok ? "ok" : imported > 0 ? "partial" : "failed";
        const notes = [];
        if (report && report.message)
            notes.push(String(report.message));
        if (manifest.formatVersion >= 2 && !tablesHere.length)
            notes.push("清单未列具体表，按模块整体导入");
        if (manifest.formatVersion < 2)
            notes.push("旧版模块级备份，已按模块整体导入");
        if (mixedTablePolicies(manifest, item.id, opts.policies))
            notes.push("该模块多张表策略不一致，统一按 newest 导入");
        results.push({
            ...base,
            status,
            imported,
            skipped: skippedCount,
            failed,
            message: notes.length ? notes.join("；") : undefined,
            tables: tablesHere.length ? tablesHere : undefined,
        });
    }
    const summary = { total: results.length, ok: 0, partial: 0, failed: 0, skipped: 0 };
    for (const r of results)
        summary[r.status] += 1;
    return {
        ok: summary.failed === 0 && summary.partial === 0,
        shellVersion: manifest.shellVersion,
        formatVersion: manifest.formatVersion,
        exportedAt: manifest.exportedAt,
        summary,
        results,
    };
}
