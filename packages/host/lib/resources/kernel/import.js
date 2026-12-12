// @ts-nocheck
/**
 * 导入管线：把本机文件/目录纳管进对象库。
 *
 * 顺序（设计稿 §6.5）：预检 → 流式复制并算 sha → 校验 → 提交对象与行 → move 时删源。
 * 先提交再删源：最坏是「两边各一份」，由用户重试删源，而不是既没入库又丢了源。
 */
import { createReadStream, createWriteStream, lstatSync, readdirSync, rmSync, statSync } from "node:fs";
import { basename, dirname, join, resolve, sep } from "node:path";
import { createHash } from "node:crypto";
import { pipeline } from "node:stream/promises";
import { newId, now } from "../db.js";
import { cleanName, conflictName, domainError, ensureDirPath, placement, siblingExists } from "./names.js";
import { assertRoom, commitStaged, fsyncDir, rootPathOf, withTx, markBlob, requireReadyStore, } from "./store.js";
export const MAX_NODES = 20000;
/** 判断 path 是否在 root 内（含 root 本身）。 */
export function insideRoot(root, pathText) {
    const rootAbs = resolve(root) + sep;
    const target = resolve(pathText);
    return target === resolve(root) || target.startsWith(rootAbs);
}
function statKind(path) {
    let stat;
    try {
        stat = lstatSync(path);
    }
    catch (e) {
        if (e && e.code === "ENOENT")
            throw domainError("source_not_found", "源不存在：" + path);
        throw domainError("source_permission_denied", "无法读取源：" + path);
    }
    if (stat.isSymbolicLink())
        throw domainError("unsupported_source", "不支持符号链接：" + path);
    if (stat.isFile())
        return { kind: "file", size: stat.size, stat };
    if (stat.isDirectory())
        return { kind: "dir", size: 0, stat };
    throw domainError("unsupported_source", "只支持普通文件与目录：" + path);
}
/** 预扫描目录：文件数、字节数、隐藏项与不支持的项。 */
function scanDirectory(path, { includeHidden = false, limit = 5000, followSymlinks = false } = {}) {
    const files = [];
    const dirs = [];
    const errors = [];
    let bytes = 0;
    const walk = (dir, rel) => {
        let entries;
        try {
            entries = readdirSync(dir, { withFileTypes: true });
        }
        catch {
            errors.push({ path: dir, code: "source_permission_denied" });
            return;
        }
        for (const entry of entries) {
            if (!includeHidden && entry.name.startsWith("."))
                continue;
            const full = join(dir, entry.name);
            const relNext = rel ? rel + "/" + entry.name : entry.name;
            if (entry.isSymbolicLink()) {
                if (!followSymlinks) {
                    errors.push({ path: full, code: "unsupported_source" });
                    continue;
                }
            }
            if (entry.isDirectory()) {
                dirs.push(relNext);
                walk(full, relNext);
            }
            else if (entry.isFile()) {
                const size = statSync(full).size;
                bytes += size;
                files.push({ path: full, rel: relNext, size });
                if (files.length > limit)
                    throw domainError("too_many_files", "文件数超过上限（" + limit + "），请缩小范围");
            }
            else if (!entry.isSymbolicLink()) {
                errors.push({ path: full, code: "unsupported_source" });
            }
        }
    };
    walk(path, "");
    return { files, dirs, bytes, errors };
}
/** 复制一个文件到 staging，同时算 sha256；返回 { stagingPath, sha256, size } 或 dedupe 命中。 */
export async function stageFile(root, sourcePath, shaHint) {
    const rel = join("staging", newId() + ".part");
    const target = join(root, rel);
    const hash = createHash("sha256");
    let bytes = 0;
    const reader = createReadStream(sourcePath, { highWaterMark: 1024 * 1024 });
    reader.on("data", (chunk) => {
        hash.update(chunk);
        bytes += chunk.length;
    });
    await pipeline(reader, createWriteStream(target, { mode: 0o600 }));
    return { stagingPath: target, sha256: hash.digest("hex"), size: bytes };
}
function conflictTarget(db, parentId, name, kind, strategy) {
    let clean = cleanName(name, kind);
    if (!siblingExists(db, parentId, clean.nameKey))
        return { ...clean, conflict: false };
    if (strategy === "skip")
        throw "skip";
    if (strategy !== "rename")
        throw domainError("conflict", "目标位置已有同名项：" + name);
    for (let n = 2; n <= 999; n += 1) {
        const candidate = conflictName(clean.name, n);
        const next = cleanName(candidate, kind);
        if (!siblingExists(db, parentId, next.nameKey))
            return { ...next, conflict: true };
    }
    throw domainError("conflict", "同名项过多，无法自动改名");
}
/** 插入文件行；对象已在根里时直接写行（dedupe 命中）。 */
function insertFileRow(db, { parentId, name, size, sha256, origin, note = "" }) {
    const clean = cleanName(name, "file");
    const place = placement(db, parentId, "file");
    if (place.depth > 8)
        throw domainError("too_deep", "层级超过 8 层");
    const ts = now();
    const id = newId();
    db.prepare("INSERT INTO resource(id,parent_id,path,sort,depth,name,name_key,kind,ext,mime,size,sha256,origin,note,created_at,updated_at,deleted_at,deleted_root_id,rev) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)").run(id, place.parentId, place.basePath + id + "/", place.sort, place.depth, clean.name, clean.nameKey, "file", clean.ext, clean.mime, size, sha256, origin, note, ts, ts, null, null, 1);
    markBlob(db, sha256, size, "local");
    return id;
}
/** 目标目录的库内 id；createDirs 时缺的目录就地补。 */
function targetDir(db, args) {
    let target = { id: "0", path: "/", depth: -1 };
    if (args.targetDirId && args.targetDirId !== "0") {
        const row = db.prepare("SELECT id,kind,path,depth FROM resource WHERE id=? AND deleted_at IS NULL").get(String(args.targetDirId));
        if (!row || row.kind !== "dir")
            throw domainError("target_dir_not_found", "目标目录不存在");
        target = { id: row.id, path: row.path, depth: Number(row.depth) };
    }
    else if (args.targetDirPath) {
        const segments = String(args.targetDirPath).split("/").filter(Boolean);
        let current = "0";
        for (const segment of segments) {
            const clean = cleanName(segment, "dir");
            const found = db
                .prepare("SELECT id,kind,path,depth FROM resource WHERE parent_id=? AND name_key=? AND kind='dir' AND deleted_at IS NULL")
                .get(current, clean.nameKey);
            if (found) {
                current = found.id;
                continue;
            }
            if (!args.createDirs)
                throw domainError("target_dir_not_found", "目标目录不存在：" + args.targetDirPath);
            const created = ensureDirPath(db, current, [clean.name]);
            current = created.id;
        }
        const row = db.prepare("SELECT id,path,depth FROM resource WHERE id=?").get(current);
        target = row ? { id: row.id, path: row.path, depth: Number(row.depth) } : target;
    }
    return target;
}
function writeOp(db, op) {
    db.prepare("INSERT INTO resource_op(id,request_key,type,mode,state,cancel_requested,phase,parent_id,resource_id,source_path,target_path,target_dir_path,bytes_total,bytes_done,files_total,files_done,error_code,error,attempts,created_at,updated_at,started_at,finished_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)").run(op.id, op.requestKey || null, op.type || "import", op.mode || "copy", op.state || "queued", 0, op.phase || "check", op.parentId || null, op.resourceId || null, op.sourcePath || null, op.targetPath || null, op.targetDirPath || null, op.bytesTotal || 0, op.bytesDone || 0, op.filesTotal || 0, op.filesDone || 0, op.errorCode || null, op.error || null, 0, now(), now(), null, null);
}
function finishOp(db, id, patch) {
    const ts = now();
    db.prepare("UPDATE resource_op SET state=?,phase=?,bytes_done=?,files_done=?,error_code=?,error=?,updated_at=?,finished_at=? WHERE id=?").run(patch.state, patch.phase || null, patch.bytesDone || 0, patch.filesDone || 0, patch.errorCode || null, patch.error || null, ts, ts, id);
}
/** 删源前确认 ino/dev/size/mtime 没变，避免误删被替换过的文件。 */
function safeDeleteSource(path, before) {
    const stat = lstatSync(path);
    if (before && (stat.ino !== before.ino || stat.dev !== before.dev || stat.size !== before.size || stat.mtimeMs !== before.mtimeMs)) {
        throw domainError("source_changed", "源文件在导入过程中被修改，已保留");
    }
    rmSync(path, { force: true });
}
/**
 * 导入入口。返回 opId 与预览摘要（dryRun 时只返回预览）。
 * 单文件同步等待（宿主进程内直接跑），目录也同步跑但逐文件回报进度事件。
 */
export async function importPath(api, args = {}) {
    const db = api.db;
    const root = rootPathOf(api);
    const source = String(args.sourcePath || "").trim();
    if (!source || !source.startsWith("/"))
        throw domainError("bad_source_path", "源路径必须是绝对路径");
    if (insideRoot(root, source))
        throw domainError("already_managed", "源已经在资源库根里");
    requireReadyStore(api);
    const mode = args.mode === "move" ? "move" : "copy";
    const info = statKind(source);
    const ops = [];
    // dryRun：只预检，不建 staging、不写行。
    if (args.dryRun) {
        if (info.kind === "file") {
            const preview = { files: 1, bytes: info.size, conflicts: 0, errors: [] };
            return { opId: null, state: "dryRun", preview };
        }
        const scan = scanDirectory(source, { includeHidden: args.includeHidden, followSymlinks: args.followSymlinks });
        return {
            opId: null,
            state: "dryRun",
            preview: { files: scan.files.length, bytes: scan.bytes, dirs: scan.dirs.length, conflicts: 0, errors: scan.errors },
        };
    }
    if (info.kind === "file") {
        const opId = args.requestId || newId();
        writeOp(db, {
            id: opId,
            requestKey: args.requestId,
            type: "import",
            mode,
            state: "running",
            phase: "copy",
            sourcePath: source,
            targetDirPath: args.targetDirPath || "",
            bytesTotal: info.size,
            filesTotal: 1,
        });
        const before = info.stat;
        const parent = targetDir(db, args);
        assertRoom(api, db, info.size);
        let staged;
        try {
            staged = await stageFile(root, source);
        }
        catch (e) {
            finishOp(db, opId, { state: "failed", errorCode: e.code || "io_error", error: e.message });
            throw e;
        }
        if (args.expectedSha && args.expectedSha !== staged.sha256) {
            finishOp(db, opId, { state: "failed", errorCode: "source_changed", error: "哈希与预期不一致" });
            throw domainError("source_changed", "哈希与预期不一致");
        }
        const committed = commitStaged(root, staged.stagingPath, staged.sha256);
        fsyncDir(dirname(committed.path));
        let resourceId;
        let target;
        try {
            target = conflictTarget(db, parent.id, args.name || basename(source), "file", args.onConflict || "rename");
        }
        catch (e) {
            if (e === "skip") {
                finishOp(db, opId, { state: "canceled", phase: "done" });
                return { opId, state: "skip" };
            }
            finishOp(db, opId, { state: "failed", errorCode: e.code || "conflict", error: e.message });
            throw e;
        }
        try {
            resourceId = withTx(db, () => insertFileRow(db, {
                parentId: parent.id,
                name: target.name,
                size: staged.size,
                sha256: staged.sha256,
                origin: mode === "move" ? "move" : "copy",
                note: "",
            }));
        }
        catch (e) {
            finishOp(db, opId, { state: "failed", errorCode: e.code || "io_error", error: e.message });
            throw e;
        }
        if (mode === "move") {
            const { rememberOrigin } = await import("./origin.js");
            rememberOrigin(api, resourceId, source);
        }
        finishOp(db, opId, { state: "done", phase: "done", bytesDone: staged.size, filesDone: 1 });
        if (mode === "move") {
            try {
                safeDeleteSource(source, before);
            }
            catch (e) {
                // 已入库，删源失败只标记 partial，绝不回滚资源行。
                db.prepare("UPDATE resource_op SET state='failed',error_code='source_delete_failed',error=?,updated_at=? WHERE id=?").run(e.message, now(), opId);
                throw domainError("source_delete_failed", "已入库，但删除源文件失败：" + e.message);
            }
        }
        api.emit("resources.changed", { id: resourceId, op: "import" });
        return { opId, state: "done", resourceId, sha256: staged.sha256, deduped: committed.deduped, name: displayNameOf(db, resourceId) };
    }
    // 目录导入：预扫描 → 逐文件导入；父 op 记录总量。
    const scan = scanDirectory(source, { includeHidden: args.includeHidden, followSymlinks: args.followSymlinks });
    const existing = Number(db.prepare("SELECT COUNT(*) n FROM resource WHERE deleted_at IS NULL").get().n) || 0;
    if (existing + scan.files.length > MAX_NODES)
        throw domainError("too_many", "资源节点将超过 2 万软上限");
    const parentOp = args.requestId || newId();
    writeOp(db, {
        id: parentOp,
        requestKey: args.requestId,
        type: "import",
        mode,
        state: "running",
        phase: "copy",
        sourcePath: source,
        targetDirPath: args.targetDirPath || "",
        bytesTotal: scan.bytes,
        filesTotal: scan.files.length,
    });
    const targetRoot = targetDir(db, { ...args, createDirs: true });
    const keepTree = args.keepTree !== false;
    const strategy = args.onConflict || "rename";
    // keepTree 保留顶层目录名：先把源目录本身挂到目标下，再把内层相对路径接在它下面。
    let treeRoot = targetRoot.id;
    if (keepTree) {
        const top = ensureDirPath(db, targetRoot.id, [cleanName(basename(source), "dir").name]);
        treeRoot = top.id;
    }
    const results = [];
    let bytesDone = 0;
    const createdDirs = new Set();
    for (const file of scan.files) {
        const relDir = keepTree ? dirname(file.rel) : ".";
        const segments = relDir === "." ? [] : relDir.split("/");
        try {
            let parentId = treeRoot;
            if (segments.length) {
                const ensured = ensureDirPath(db, treeRoot, segments);
                parentId = ensured.id;
                if (ensured.created)
                    createdDirs.add(ensured.id);
            }
            const target = conflictTarget(db, parentId, basename(file.path), "file", strategy);
            const staged = await stageFile(root, file.path);
            const committed = commitStaged(root, staged.stagingPath, staged.sha256);
            const resourceId = withTx(db, () => insertFileRow(db, {
                parentId,
                name: target.name,
                size: staged.size,
                sha256: staged.sha256,
                origin: mode === "move" ? "move" : "copy",
            }));
            results.push({ resourceId, source: file.path, name: target.name, ok: true, deduped: committed.deduped });
            bytesDone += staged.size;
            db.prepare("UPDATE resource_op SET bytes_done=?,files_done=?,updated_at=? WHERE id=?").run(bytesDone, results.length, now(), parentOp);
            api.emit("resources.op", {
                opId: parentOp,
                state: "running",
                phase: "copy",
                bytesDone,
                bytesTotal: scan.bytes,
                filesDone: results.length,
                filesTotal: scan.files.length,
            });
            if (mode === "move") {
                const { rememberOrigin } = await import("./origin.js");
                rememberOrigin(api, resourceId, file.path);
                safeDeleteSource(file.path, statSync(file.path));
            }
        }
        catch (e) {
            if (e === "skip") {
                results.push({ source: file.path, ok: false, skipped: true });
                continue;
            }
            results.push({ source: file.path, ok: false, error: e.message, code: e.code || "io_error" });
        }
    }
    // 空目录不保留；有文件的目录已随文件建出。
    const failed = results.filter((r) => !r.ok && !r.skipped).length;
    finishOp(db, parentOp, {
        state: failed === 0 ? "done" : failed === results.length ? "failed" : "partial",
        phase: "done",
        bytesDone,
        filesDone: results.filter((r) => r.ok).length,
        errorCode: failed ? "partial" : null,
    });
    api.emit("resources.changed", { op: "import-dir" });
    return { opId: parentOp, state: failed === 0 ? "done" : "partial", files: results.length, failed };
}
function displayNameOf(db, id) {
    const row = db.prepare("SELECT name FROM resource WHERE id=?").get(id);
    return row ? row.name : "";
}
export { scanDirectory, targetDir, conflictTarget, insertFileRow };
