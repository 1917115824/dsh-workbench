// @ts-nocheck
/** 资源库的 SQLite 小工具：时钟、id、事务、分页与存在性判断。 */
import { randomBytes } from "node:crypto";
import { ensureResourceSchema } from "./schema.js";
let clockBase = 0;
let clockTick = 0;
/** 绑定宿主时钟；同一毫秒内多次写入仍然单调递增。 */
export function bindClock(nowFn) {
    clockBase = 0;
    clockTick = 0;
    if (typeof nowFn !== "function")
        return;
    const probe = Number(nowFn());
    clockBase = Number.isFinite(probe) ? probe : Date.now();
}
export function now() {
    const real = Date.now();
    const base = clockBase || real;
    const value = Math.max(base, real) + clockTick;
    clockTick += 0.001;
    return Math.floor(value) || real;
}
export function newId() {
    const ts = Date.now().toString(16).padStart(12, "0");
    return ts + "-" + randomBytes(10).toString("hex");
}
export function tx(db, fn) {
    db.exec("BEGIN IMMEDIATE");
    try {
        const out = fn();
        db.exec("COMMIT");
        return out;
    }
    catch (e) {
        try {
            db.exec("ROLLBACK");
        }
        catch {
            /* 回滚失败交给上层诊断 */
        }
        throw e;
    }
}
export function tableExists(db, name) {
    const row = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(name);
    return !!row;
}
export function pageInfo(total, page, size) {
    const pages = Math.ceil(total / Number(size)) || 0;
    const current = Math.min(Math.max(1, Math.floor(Number(page) || 1)), Math.max(1, pages));
    return {
        total,
        current,
        size: Number(size),
        pages,
        pageable: { pageNumber: current, pageSize: Number(size), offset: (current - 1) * Number(size) },
    };
}
export function sizeOf(value, fallback = 20, max = 200) {
    const n = Number(value);
    return Number.isFinite(n) && n >= 1 ? Math.min(max, Math.floor(n)) : fallback;
}
export function ensureSchema(db) {
    ensureResourceSchema(db);
}
