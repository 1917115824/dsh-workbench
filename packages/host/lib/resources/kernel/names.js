// @ts-nocheck
/**
 * 名字、MIME、库内目录解析与展示路径。
 *
 * 规则来自设计稿 §6.4 / §11.1：名字单段、NFC 归一、拒绝分隔符与保留名、
 * 目标目录只按 parent_id + name_key 逐段查（path 列里只有 id，不能拿来匹配名字）。
 */
import { now, newId, tx } from "../db.js";
const WINDOWS_RESERVED = new Set([
    "con", "prn", "aux", "nul",
    ...Array.from({ length: 9 }, (_, i) => "com" + (i + 1)),
    ...Array.from({ length: 9 }, (_, i) => "lpt" + (i + 1)),
]);
const MIME_BY_EXT = {
    mp3: "audio/mpeg", m4a: "audio/mp4", wav: "audio/wav", flac: "audio/flac", ogg: "audio/ogg", aac: "audio/aac",
    mp4: "video/mp4", mkv: "video/x-matroska", mov: "video/quicktime", webm: "video/webm", avi: "video/x-msvideo",
    png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml", heic: "image/heic",
    pdf: "application/pdf", zip: "application/zip", "7z": "application/x-7z-compressed", rar: "application/vnd.rar",
    tar: "application/x-tar", gz: "application/gzip", txt: "text/plain", md: "text/markdown",
    json: "application/json", csv: "text/csv", doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ppt: "application/vnd.ms-powerpoint", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};
/** 统一错误：带稳定 code，宿主包装后前端好判断。 */
export function domainError(code, message, details) {
    const error = new Error(message || code);
    error.code = code;
    if (details !== undefined)
        error.details = details;
    return error;
}
export function extensionOf(name) {
    const dot = String(name).lastIndexOf(".");
    if (dot <= 0 || dot === name.length - 1)
        return "";
    return name.slice(dot + 1).toLowerCase();
}
export function mimeOf(ext) {
    return MIME_BY_EXT[String(ext || "").toLowerCase()] || "application/octet-stream";
}
/**
 * 清洗并校验名字；失败一律抛 bad_name，不做「猜一个」。
 * 返回 { name, nameKey, ext, mime }。
 */
export function cleanName(raw, kind = "file") {
    let name = typeof raw === "string" ? raw.normalize("NFC") : "";
    name = name.replace(/[\u0000-\u001f\u007f]/g, "");
    if (!name.trim())
        throw domainError("bad_name", "名字不能为空");
    if (name.includes("/") || name.includes("\\"))
        throw domainError("bad_name", "名字不能包含路径分隔符");
    if (name === "." || name === "..")
        throw domainError("bad_name", "名字不能是 . 或 ..");
    // Windows 不接受结尾的点和空格；这里统一去掉，避免两端设备对同一名字判断不一致。
    name = name.replace(/[. ]+$/, "");
    if (!name)
        throw domainError("bad_name", "名字不能为空");
    const bare = name.split(".")[0].toLowerCase();
    if (WINDOWS_RESERVED.has(bare))
        throw domainError("bad_name", "这是系统保留名：" + name);
    if (Buffer.byteLength(name, "utf8") > 255)
        throw domainError("bad_name", "名字超过 255 字节");
    if (kind === "dir" && name.includes(".") && !name.trim())
        throw domainError("bad_name", "目录名不能为空");
    const ext = kind === "dir" ? "" : extensionOf(name);
    return { name, nameKey: name.toLowerCase(), ext, mime: kind === "dir" ? null : mimeOf(ext) };
}
/** 兄弟冲突时生成 `a (2).mp3`；最多到 (999)。 */
export function conflictName(name, n) {
    const dot = name.lastIndexOf(".");
    const base = dot > 0 ? name.slice(0, dot) : name;
    const ext = dot > 0 ? name.slice(dot) : "";
    return base + " (" + n + ")" + ext;
}
export function siblingExists(db, parentId, nameKey, excludeId) {
    const row = db
        .prepare("SELECT id FROM resource WHERE parent_id=? AND name_key=? AND deleted_at IS NULL AND id<>? LIMIT 1")
        .get(String(parentId || "0"), String(nameKey), String(excludeId || ""));
    return Boolean(row);
}
/** 由父目录 id 与名字算出新节点的 path / depth / sort。 */
export function placement(db, parentId, kind) {
    const parent = parentId && parentId !== "0"
        ? db.prepare("SELECT id,kind,path,depth FROM resource WHERE id=? AND deleted_at IS NULL").get(String(parentId))
        : null;
    if (parentId && parentId !== "0" && !parent)
        throw domainError("target_dir_not_found", "目标目录不存在");
    if (parent && parent.kind !== "dir")
        throw domainError("not_a_dir", "目标不是目录");
    const basePath = parent ? parent.path : "/";
    const baseDepth = parent ? Number(parent.depth) : -1;
    const nextSort = Number(db.prepare("SELECT COALESCE(MAX(sort),-1)+1 AS n FROM resource WHERE parent_id=? AND deleted_at IS NULL").get(parent ? parent.id : "0").n);
    return { parentId: parent ? parent.id : "0", basePath, depth: baseDepth + 1, sort: nextSort, kind };
}
/** 插入一个目录节点（导入建树、mkdir 共用），返回新行 id。 */
export function insertDir(db, parentId, name, ts) {
    const clean = cleanName(name, "dir");
    if (siblingExists(db, parentId, clean.nameKey))
        throw domainError("name_conflict", "同一目录下已有同名项：" + clean.name);
    const place = placement(db, parentId, "dir");
    if (place.depth > 8)
        throw domainError("too_deep", "目录层级超过 8 层");
    const id = newId();
    db.prepare("INSERT INTO resource(id,parent_id,path,sort,depth,name,name_key,kind,ext,mime,size,sha256,origin,note,created_at,updated_at,deleted_at,deleted_root_id,rev) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)").run(id, place.parentId, place.basePath + id + "/", place.sort, place.depth, clean.name, clean.nameKey, "dir", "", null, null, null, "mkdir", "", ts, ts, null, null, 1);
    return id;
}
/**
 * 解析库内目录：targetDirId 优先，否则按 targetDirPath 从根逐段查。
 * 空 = 库根（返回 id '0'、path '/'、depth -1）。
 */
export function resolveDir(db, { targetDirId, targetDirPath, createDirs = false } = {}) {
    if (targetDirId && String(targetDirId) !== "0") {
        const row = db.prepare("SELECT id,kind,path,depth FROM resource WHERE id=? AND deleted_at IS NULL").get(String(targetDirId));
        if (!row)
            throw domainError("target_dir_not_found", "目标目录不存在");
        if (row.kind !== "dir")
            throw domainError("not_a_dir", "目标不是目录");
        return { id: row.id, path: row.path, depth: Number(row.depth) };
    }
    const text = String(targetDirPath || "").trim().replace(/^\/+|\/+$/g, "");
    if (!text)
        return { id: "0", path: "/", depth: -1 };
    let parentId = "0";
    let depth = -1;
    let path = "/";
    for (const segment of text.split("/")) {
        const clean = cleanName(segment, "dir");
        const row = db
            .prepare("SELECT id,path,depth FROM resource WHERE parent_id=? AND name_key=? AND kind='dir' AND deleted_at IS NULL")
            .get(parentId, clean.nameKey);
        if (!row) {
            if (!createDirs)
                throw domainError("target_dir_not_found", "目标目录不存在：" + text);
            const ts = now();
            const id = insertDir(db, parentId, clean.name, ts);
            const created = db.prepare("SELECT id,path,depth FROM resource WHERE id=?").get(id);
            parentId = created.id;
            path = created.path;
            depth = Number(created.depth);
        }
        else {
            parentId = row.id;
            path = row.path;
            depth = Number(row.depth);
        }
    }
    return { id: parentId, path, depth };
}
/** 沿 parent_id 拼出展示路径（最多 8 跳）。 */
export function displayPath(db, id) {
    if (!id || id === "0")
        return "/";
    const names = [];
    let cursor = String(id);
    for (let guard = 0; guard < 12 && cursor && cursor !== "0"; guard += 1) {
        const row = db.prepare("SELECT id,parent_id,name FROM resource WHERE id=?").get(cursor);
        if (!row)
            break;
        names.unshift(row.name);
        cursor = String(row.parent_id || "0");
    }
    return "/" + names.join("/");
}
/** 重排同一父下的 sort 为 0..n-1（增删移动后调用，不留空洞）。 */
export function resequence(db, parentId) {
    const rows = db.prepare("SELECT id FROM resource WHERE parent_id=? AND deleted_at IS NULL ORDER BY sort, id").all(String(parentId || "0"));
    const stmt = db.prepare("UPDATE resource SET sort=? WHERE id=?");
    rows.forEach((row, index) => stmt.run(index, row.id));
}
/** 目录树里挂到某个父下：导入目录时用，缺的目录才建。 */
export function ensureDirPath(db, parentId, segments) {
    let current = parentId || "0";
    let created = 0;
    for (const segment of segments) {
        const clean = cleanName(segment, "dir");
        const found = db
            .prepare("SELECT id FROM resource WHERE parent_id=? AND name_key=? AND kind='dir' AND deleted_at IS NULL")
            .get(current, clean.nameKey);
        if (found) {
            current = found.id;
            continue;
        }
        current = insertDir(db, current, clean.name, now());
        created += 1;
    }
    return { id: current, created };
}
/** 批量建目录放在一个事务里，失败整体回滚。 */
export function ensureDirsTx(db, parentId, segments) {
    return tx(db, () => ensureDirPath(db, parentId, segments));
}
