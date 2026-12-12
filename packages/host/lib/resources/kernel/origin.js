// @ts-nocheck
/**
 * 本机来源记录（仅本机表）：move 导入后删源失败、或源被外部恢复时，
 * 用来提示「这个资源是从这台机器的某个路径迁移来的」，不参与同步。
 */
import { lstatSync } from "node:fs";
import { now } from "../db.js";
export function rememberOrigin(api, resourceId, sourcePath) {
    const db = api.db;
    let stat = null;
    try {
        stat = lstatSync(sourcePath);
    }
    catch {
        stat = null;
    }
    db.prepare("INSERT INTO resource_origin_local(resource_id,source_path,source_dev,source_ino,size,mtime,created_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(resource_id) DO UPDATE SET source_path=excluded.source_path,source_dev=excluded.source_dev,source_ino=excluded.source_ino,size=excluded.size,mtime=excluded.mtime").run(resourceId, sourcePath, stat ? stat.dev : null, stat ? stat.ino : null, stat ? stat.size : null, stat ? stat.mtimeMs : null, now());
}
export function originOf(db, resourceId) {
    return db.prepare("SELECT * FROM resource_origin_local WHERE resource_id=?").get(String(resourceId)) || null;
}
export function forgetOrigin(db, resourceId) {
    db.prepare("DELETE FROM resource_origin_local WHERE resource_id=?").run(String(resourceId));
}
