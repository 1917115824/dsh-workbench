// @ts-nocheck
/**
 * 对象库根：配置读取、marker、物理布局与磁盘工具。
 *
 * 物理对象只由 sha256 拼出（`objects/aa/bb/<sha>`），用户名字不进磁盘路径；
 * staging / quarantine 都留在根内，保证 rename 不跨卷。
 */
import { accessSync, chmod, closeSync, constants as fsConstants, createReadStream, existsSync, fstatSync, fsyncSync, mkdirSync, openSync, readFileSync, renameSync, rmSync, statfsSync, statSync, writeFileSync, writeSync, } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { now, tx } from "../db.js";
import { domainError } from "./names.js";
const MARKER = ".wb-resources.json";
export const LAYOUT = "sha256-v1";
export function configValues(api) {
    try {
        return api.config.values() || {};
    }
    catch {
        return {};
    }
}
export function rootPathOf(api) {
    const text = String(configValues(api)["store.rootPath"] || "").trim();
    if (!text)
        throw domainError("store_not_ready", "还没有选择资源库根路径");
    return resolve(text);
}
export function validSha(sha) {
    return typeof sha === "string" && /^[0-9a-f]{64}$/.test(sha);
}
export function objectRel(sha) {
    if (!validSha(sha))
        throw domainError("invalid_sha", "sha256 不合法");
    return join("objects", sha.slice(0, 2), sha.slice(2, 4), sha);
}
export function objectAbs(root, sha) {
    return join(root, objectRel(sha));
}
export function stagingDir(root) {
    return join(root, "staging");
}
export function quarantineDir(root) {
    return join(root, "quarantine");
}
export function markerPath(root) {
    return join(root, MARKER);
}
/** 读 marker；不存在返回 null，坏文件按 null 处理（随后重建）。 */
export function readMarker(root) {
    try {
        const raw = JSON.parse(readFileSync(markerPath(root), "utf8"));
        return raw && typeof raw.layout === "string" ? raw : null;
    }
    catch {
        return null;
    }
}
/** 建立根目录、四个子目录与 marker，权限按 0700 / 0600。 */
export function initRoot(root) {
    mkdirSync(root, { recursive: true, mode: 0o700 });
    for (const sub of ["objects", "staging", "quarantine"])
        mkdirSync(join(root, sub), { recursive: true, mode: 0o700 });
    const marker = readMarker(root);
    if (!marker)
        writeMarker(root);
    return readMarker(root);
}
export function writeMarker(root) {
    writeFileSync(markerPath(root), JSON.stringify({ app: "dsh-workbench-resources", layout: LAYOUT, createdAt: new Date().toISOString() }, null, 2) + "\n", { mode: 0o600 });
    try {
        chmod(markerPath(root), 0o600);
    }
    catch {
        /* 某些文件系统不支持改权限，不阻断 */
    }
}
export function storeRow(db) {
    return db.prepare("SELECT * FROM resource_store_local WHERE id='default'").get() || null;
}
export function saveStore(db, patch) {
    const ts = now();
    const current = storeRow(db);
    if (!current) {
        db.prepare("INSERT INTO resource_store_local(id,root_path,state,layout,fs_id,last_scan_at,last_error,updated_at) VALUES('default',?,?,?,?,?,?,?)").run(patch.root_path || "", patch.state || "uninit", patch.layout || LAYOUT, patch.fs_id || null, patch.last_scan_at || null, patch.last_error || null, ts);
        return;
    }
    const next = { ...current, ...patch };
    db.prepare("UPDATE resource_store_local SET root_path=?,state=?,layout=?,fs_id=?,last_scan_at=?,last_error=?,updated_at=? WHERE id='default'").run(next.root_path, next.state, next.layout, next.fs_id, next.last_scan_at, next.last_error, ts);
}
/** 当场判断根状态：配置为空=uninit，目录不在=offline，marker 布局不符=mismatch，否则 ready。 */
export function probeStore(api) {
    const root = String(configValues(api)["store.rootPath"] || "").trim();
    if (!root)
        return { state: "uninit", rootPath: "", layout: LAYOUT };
    const abs = resolve(root);
    if (!existsSync(abs))
        return { state: "offline", rootPath: abs, layout: LAYOUT };
    try {
        accessSync(abs, fsConstants.W_OK);
    }
    catch {
        return { state: "readonly", rootPath: abs, layout: LAYOUT };
    }
    const marker = readMarker(abs);
    if (marker && marker.layout !== LAYOUT)
        return { state: "mismatch", rootPath: abs, layout: marker.layout };
    return { state: "ready", rootPath: abs, layout: (marker && marker.layout) || LAYOUT };
}
/** 根必须 ready，否则写操作直接拒绝。 */
export function requireReadyStore(api) {
    const probe = probeStore(api);
    if (probe.state !== "ready") {
        const map = {
            uninit: ["store_not_ready", "还没有选择资源库根路径"],
            offline: ["store_offline", "根目录不可访问，可能被移动或拔盘"],
            readonly: ["store_readonly", "根目录不可写"],
            mismatch: ["store_mismatch", "根目录的布局版本与当前插件不一致"],
        };
        const [code, message] = map[probe.state] || ["store_not_ready", "资源库未就绪"];
        throw domainError(code, message);
    }
    // 根刚被用户选中时可能还没有 objects/staging/quarantine 与 marker；写操作前幂等补齐。
    initRoot(probe.rootPath);
    return probe;
}
/** 可用空间（字节）；拿不到时返回 null，调用方降级为不阻断。 */
export function freeBytes(path) {
    try {
        const stat = statfsSync(path);
        return Number(stat.bavail) * Number(stat.bsize);
    }
    catch {
        return null;
    }
}
export function quotaBytes(api) {
    const gb = Number(configValues(api)["store.quotaGB"]);
    return (Number.isFinite(gb) && gb > 0 ? gb : 10) * 1024 ** 3;
}
export function usedBytes(db) {
    return Number(db.prepare("SELECT COALESCE(SUM(size),0) n FROM resource_blob").get().n) || 0;
}
/** 导入前的空间/配额预检。 */
export function assertRoom(api, db, needBytes) {
    const root = rootPathOf(api);
    const free = freeBytes(root);
    if (free !== null && free < needBytes * 1.05 + 256 * 1024 ** 2) {
        throw domainError("insufficient_space", "根所在卷剩余空间不足");
    }
    if (usedBytes(db) + needBytes > quotaBytes(api))
        throw domainError("quota_exceeded", "超过资源库配额");
}
export function fsyncFile(path) {
    const fd = openSync(path, "r");
    try {
        fsyncSync(fd);
    }
    finally {
        closeSync(fd);
    }
}
export function fsyncDir(path) {
    try {
        const fd = openSync(path, "r");
        try {
            fsyncSync(fd);
        }
        finally {
            closeSync(fd);
        }
    }
    catch {
        /* 目录 fsync 在部分平台不支持 */
    }
}
/** 原子落盘：先写临时文件、fsync，再 rename；跨目录 rename 由调用方保证同卷。 */
export function writeFileAtomic(target, data, mode = 0o600) {
    mkdirSync(dirname(target), { recursive: true, mode: 0o700 });
    const part = target + ".part";
    const fd = openSync(part, "w", mode);
    try {
        writeSync(fd, data);
        fsyncSync(fd);
    }
    finally {
        closeSync(fd);
    }
    renameSync(part, target);
    fsyncDir(dirname(target));
}
/** 把 staging 文件提交成对象；目标已存在时删 staging 并返回 deduped。 */
export function commitStaged(root, stagingPath, sha) {
    const target = objectAbs(root, sha);
    mkdirSync(dirname(target), { recursive: true, mode: 0o700 });
    if (existsSync(target)) {
        rmSync(stagingPath, { force: true });
        return { path: target, deduped: true };
    }
    renameSync(stagingPath, target);
    try {
        chmod(target, 0o600);
    }
    catch {
        /* 忽略不支持 chmod 的文件系统 */
    }
    fsyncDir(dirname(target));
    return { path: target, deduped: false };
}
/** 打开只读流（内容 hook 与导出共用，调用方负责 close）。 */
export function openObjectStream(path, start, end) {
    return createReadStream(path, typeof start === "number" ? { start, end } : undefined);
}
export function objectSize(path) {
    try {
        return statSync(path).size;
    }
    catch {
        return null;
    }
}
export function blobState(db, sha) {
    if (!sha)
        return "none";
    const row = db.prepare("SELECT state FROM resource_blob WHERE sha256=?").get(sha);
    return row ? row.state : "none";
}
/** 写本机对象清单：有行=本机持有；state 只会有 local / corrupt。 */
export function markBlob(db, sha, size, state = "local") {
    const ts = now();
    const exists = db.prepare("SELECT sha256 FROM resource_blob WHERE sha256=?").get(sha);
    if (exists) {
        db.prepare("UPDATE resource_blob SET size=?,state=?,verified_at=?,updated_at=? WHERE sha256=?").run(size, state, ts, ts, sha);
    }
    else {
        db.prepare("INSERT INTO resource_blob(sha256,size,state,verified_at,last_access_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?)").run(sha, size, state, ts, ts, ts, ts);
    }
}
export function forgetBlob(db, sha) {
    db.prepare("DELETE FROM resource_blob WHERE sha256=?").run(sha);
}
/** 计算 sha 引用数（只算存活文件行）。 */
export function liveRefs(db, sha) {
    return Number(db.prepare("SELECT COUNT(*) n FROM resource WHERE sha256=? AND kind='file' AND deleted_at IS NULL").get(sha).n) || 0;
}
/** 在事务里做一次「写行 + 写 blob」，导入与恢复共用。 */
export function withTx(db, fn) {
    return tx(db, fn);
}
export { existsSync, fstatSync };
/** 清掉超过 maxAgeMs 的 staging 残留（导入中断、下载中断留下的 .part）。 */
export function gcStaging(root, maxAgeMs) {
    const dir = stagingDir(root);
    let removed = 0;
    let entries = [];
    try {
        entries = readdirSyncImpl(dir);
    }
    catch {
        return 0;
    }
    const cutoff = Date.now() - Math.max(0, Number(maxAgeMs) || 0);
    for (const name of entries) {
        const full = join(dir, name);
        try {
            const stat = statSync(full);
            if (!stat.isFile() || stat.mtimeMs >= cutoff)
                continue;
            rmSync(full, { force: true });
            removed += 1;
        }
        catch {
            /* 并发删除 */
        }
    }
    return removed;
}
/** 隔离区清单：只用于展示与到期清理，不参与引用计算。 */
export function quarantineEntries(root) {
    const base = quarantineDir(root);
    const out = [];
    let dirs = [];
    try {
        dirs = readdirSyncImpl(base);
    }
    catch {
        return out;
    }
    for (const sub of dirs) {
        const dir = join(base, sub);
        let names = [];
        try {
            names = readdirSyncImpl(dir);
        }
        catch {
            continue;
        }
        for (const name of names) {
            const full = join(dir, name);
            try {
                const stat = statSync(full);
                if (stat.isFile())
                    out.push({ path: full, name, mtimeMs: stat.mtimeMs, size: stat.size });
            }
            catch {
                /* 忽略 */
            }
        }
    }
    return out;
}
import { readdirSync as readdirSyncImpl } from "node:fs";
