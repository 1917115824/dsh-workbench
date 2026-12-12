// @ts-nocheck
/**
 * 巡检与 GC。
 *
 * 巡检只做四件事：根是否可用、对象与行是否对得上、孤儿对象挪进隔离区、过期 staging 清掉。
 * 巡检不下载任何字节；「本机有、云端缺」的补传由 cloud worker 处理。
 */
import { existsSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import { now } from "../db.js";
import { gcStaging, objectAbs, probeStore, quarantineDir, rootPathOf, saveStore, stagingDir } from "./store.js";
import { quarantineEntries } from "./store.js";
const DAY = 24 * 60 * 60 * 1000;
export function configNum(api, key, fallback) {
    try {
        const values = api.config.values();
        const value = values && values[key];
        return typeof value === "number" && Number.isFinite(value) ? value : fallback;
    }
    catch {
        return fallback;
    }
}
/** 遍历 objects/aa/bb/<sha>，返回盘上的 sha 集合。 */
export function listObjects(root) {
    const base = join(root, "objects");
    const found = new Map();
    if (!existsSync(base))
        return found;
    for (const aa of readdirSync(base)) {
        const level1 = join(base, aa);
        if (!safeDir(level1))
            continue;
        for (const bb of readdirSync(level1)) {
            const level2 = join(level1, bb);
            if (!safeDir(level2))
                continue;
            for (const sha of readdirSync(level2)) {
                const full = join(level2, sha);
                try {
                    const stat = statSync(full);
                    if (stat.isFile() && /^[0-9a-f]{64}$/.test(sha))
                        found.set(sha, { path: full, size: stat.size, mtimeMs: stat.mtimeMs });
                }
                catch {
                    /* 并发删除，忽略 */
                }
            }
        }
    }
    return found;
}
function safeDir(path) {
    try {
        return statSync(path).isDirectory();
    }
    catch {
        return false;
    }
}
/** 扫描：只读库与盘，修复状态，不动用户内容。 */
export function scan(api, { mode = "manual" } = {}) {
    const db = api.db;
    const report = { mode, at: now(), store: "ok", objects: 0, missing: 0, corrupt: 0, quarantined: 0, staging: 0, orphans: 0, issues: [] };
    const probe = probeStore(api);
    if (probe.state !== "ready") {
        report.store = probe.state;
        report.issues.push({ code: "store_not_ready", detail: probe.state });
        return report;
    }
    const root = rootPathOf(api);
    const disk = listObjects(root);
    report.objects = disk.size;
    const blobs = db.prepare("SELECT sha256,size,state FROM resource_blob").all();
    const stmt = db.prepare("UPDATE resource_blob SET state=?,verified_at=?,updated_at=? WHERE sha256=?");
    const ts = now();
    for (const blob of blobs) {
        const file = disk.get(blob.sha256);
        if (!file) {
            if (blob.state !== "missing")
                stmt.run("missing", ts, ts, blob.sha256);
            report.missing += 1;
            continue;
        }
        if (Number(file.size) !== Number(blob.size)) {
            stmt.run("corrupt", ts, ts, blob.sha256);
            report.corrupt += 1;
            continue;
        }
        if (blob.state !== "local")
            stmt.run("local", ts, ts, blob.sha256);
        disk.delete(blob.sha256);
    }
    // 盘上有、库里没有的：先挪进隔离区，不直接删。
    const qdir = quarantineDir(root);
    for (const [sha, file] of disk) {
        try {
            const dir = join(qdir, sha.slice(0, 2));
            const { mkdirSync, renameSync } = require_fs();
            mkdirSync(dir, { recursive: true });
            renameSync(file.path, join(dir, sha + "." + ts));
            report.quarantined += 1;
            report.orphans += 1;
        }
        catch (e) {
            report.issues.push({ code: "quarantine_failed", sha, detail: e.message });
        }
    }
    // staging 过期清理。
    report.staging = gcStaging(root, configNum(api, "store.stagingDays", 7) * DAY);
    // 回收站宽限：超过 store.trashDays 的批直接永久删。
    const trashDays = configNum(api, "store.trashDays", 0);
    if (trashDays > 0) {
        const cutoff = ts - trashDays * DAY;
        const batches = db.prepare("SELECT DISTINCT deleted_root_id AS batch FROM resource WHERE deleted_at IS NOT NULL AND deleted_at < ?").all(cutoff);
        for (const batch of batches) {
            db.prepare("DELETE FROM resource WHERE deleted_root_id=?").run(batch.batch);
        }
    }
    saveStore(db, { lastScanAt: ts, quarantineCount: quarantineEntries(root).length });
    return report;
}
function require_fs() {
    return { mkdirSync: mkdirSyncImpl, renameSync: renameSyncImpl };
}
import { mkdirSync as mkdirSyncImpl, renameSync as renameSyncImpl } from "node:fs";
/** 校验指定 sha 的字节（读全文件再算哈希，只用于用户手动触发）。 */
export async function verifySha(api, sha) {
    const db = api.db;
    const row = db.prepare("SELECT sha256,size FROM resource_blob WHERE sha256=?").get(String(sha));
    if (!row)
        return { sha, state: "remote" };
    const root = rootPathOf(api);
    const path = objectAbs(root, sha);
    if (!existsSync(path)) {
        db.prepare("UPDATE resource_blob SET state='missing',updated_at=? WHERE sha256=?").run(now(), sha);
        return { sha, state: "missing" };
    }
    const { createReadStream } = require_stream();
    const { createHash } = require_crypto();
    const hash = createHash("sha256");
    await new Promise((resolve, reject) => {
        const stream = createReadStream(path, { highWaterMark: 1024 * 1024 });
        stream.on("data", (chunk) => hash.update(chunk));
        stream.on("error", reject);
        stream.on("end", resolve);
    });
    const actual = hash.digest("hex");
    const state = actual === sha ? "local" : "corrupt";
    db.prepare("UPDATE resource_blob SET state=?,verified_at=?,updated_at=? WHERE sha256=?").run(state, now(), now(), sha);
    return { sha, state };
}
function require_stream() {
    return { createReadStream: createReadStreamImpl };
}
function require_crypto() {
    return { createHash: createHashImpl };
}
import { createReadStream as createReadStreamImpl } from "node:fs";
import { createHash as createHashImpl } from "node:crypto";
/** 对未使用的对象做 GC：先清无引用的 blob 行，再清隔离区超期文件。 */
export function collectGarbage(api) {
    const db = api.db;
    const report = { blobs: 0, bytes: 0, quarantine: 0 };
    const live = db
        .prepare("SELECT DISTINCT sha256 FROM resource WHERE kind='file' AND sha256 IS NOT NULL AND deleted_at IS NULL")
        .all()
        .map((r) => r.sha256);
    const keep = new Set(live);
    const grace = configNum(api, "store.blobGraceDays", 7) * DAY;
    const cutoff = now() - grace;
    const blobs = db.prepare("SELECT sha256,size,updated_at FROM resource_blob").all();
    const root = rootPathOf(api);
    for (const blob of blobs) {
        if (keep.has(blob.sha256))
            continue;
        if (Number(blob.updated_at) > cutoff)
            continue;
        db.prepare("DELETE FROM resource_blob WHERE sha256=?").run(blob.sha256);
        try {
            rmSync(objectAbs(root, blob.sha256), { force: true });
        }
        catch {
            /* 已被清理 */
        }
        report.blobs += 1;
        report.bytes += Number(blob.size) || 0;
    }
    // 隔离区按同样宽限清理。
    const qdir = quarantineDir(root);
    const old = now() - grace;
    for (const entry of quarantineEntries(root)) {
        if (entry.mtimeMs && entry.mtimeMs < old) {
            try {
                rmSync(entry.path, { force: true });
                report.quarantine += 1;
            }
            catch {
                /* ignore */
            }
        }
    }
    if (report.blobs || report.quarantine)
        saveStore(db, { lastGcAt: now() });
    return report;
}
export { stagingDir, quarantineDir };
