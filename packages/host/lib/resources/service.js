// @ts-nocheck
/**
 * 资源库的宿主内置装配：表、action、同步/备份伪域与内容出口。
 *
 * 资源不是子插件（与事件队列、自动化同属宿主能力）：动作直接进宿主元 action 表，
 * 同步与备份走宿主伪域 wb-shell-resources，库根路径配置只存本机。
 */
import { ensureSchema, bindClock } from "./db.js";
import { registerResourceActions } from "./actions/actions.js";
import { configDecl } from "./config.js";
import { reconcileResourceTree } from "./sync.js";
import { RESOURCE_TABLES } from "./schema.js";
import { probeStore, openObjectStream } from "./kernel/store.js";
import { scan } from "./kernel/scan.js";
import { drain } from "./kernel/cloud.js";
export const RESOURCE_DOMAIN_ID = "wb-shell-resources";
export function createHostResources(deps) {
    const actions = new Map();
    let registered = false;
    function adapter() {
        const api = {
            db: deps.db,
            now: deps.now,
            log: deps.log,
            emit: deps.emit,
            config: { values: () => deps.configValues() },
            action: (name, def) => actions.set(name, def),
            registerHook: () => { },
        };
        Object.defineProperty(api, "cloud", { get: () => deps.cloud() });
        return api;
    }
    function ensure() {
        ensureSchema(deps.db);
        if (!registered) {
            bindClock(deps.now);
            registerResourceActions(adapter());
            registered = true;
        }
    }
    /** 启动收尾：库就绪时做一次巡检，并把队列里的在途传输接着跑。 */
    let timer = null;
    function start() {
        try {
            ensure();
            if (probeStore(adapter()).state === "ready") {
                try {
                    scan(adapter(), { mode: "startup" });
                }
                catch (e) {
                    deps.log("[resources] 启动巡检跳过：" + (e && e.message));
                }
                drain(adapter()).catch((e) => deps.log("[resources] 启动补传失败：" + (e && e.message)));
                // 队列无人入队时也会定时自愈：失败传输按退避时间重试、断点续传的下一段继续。
                if (!timer) {
                    timer = setInterval(() => {
                        try {
                            drain(adapter()).catch(() => { });
                        }
                        catch {
                            /* 定时器里不抛错 */
                        }
                    }, 20000);
                    if (typeof timer.unref === "function")
                        timer.unref();
                }
            }
        }
        catch (e) {
            deps.log("[resources] 初始化失败：" + (e && e.message));
        }
    }
    function syncDomain() {
        return {
            id: RESOURCE_DOMAIN_ID,
            tables: RESOURCE_TABLES,
            sync: {
                tables: [
                    { name: "resource", strategy: "whole", reconcile: reconcileResourceTree },
                    { name: "resource_link", strategy: "row", uniqueKeys: [["resource_id", "owner_type", "owner_id"]] },
                ],
            },
        };
    }
    function backupDomain() {
        const db = deps.db;
        return {
            id: RESOURCE_DOMAIN_ID,
            title: "资源",
            description: "资源目录树与资源元数据；字节只在本机库或云端，不随备份走",
            version: "1",
            category: "assets",
            tables: RESOURCE_TABLES.filter((t) => t.persistence === "persistent"),
            sync: { tables: [] },
            exportData: () => ({
                formatVersion: 1,
                resources: db.prepare("SELECT * FROM resource ORDER BY path ASC, sort ASC").all(),
                links: db.prepare("SELECT * FROM resource_link ORDER BY id ASC").all(),
            }),
            importData: (raw) => {
                let payload = raw;
                if (typeof raw === "string") {
                    try {
                        payload = JSON.parse(raw);
                    }
                    catch {
                        return { ok: false, imported: 0, failed: 0, skipped: 0, message: "备份内容不是合法 JSON" };
                    }
                }
                const resources = Array.isArray(payload && payload.resources) ? payload.resources : [];
                const links = Array.isArray(payload && payload.links) ? payload.links : [];
                const upsert = db.prepare("INSERT INTO resource (id,parent_id,path,sort,depth,name,name_key,kind,ext,mime,size,sha256,origin,note,created_at,updated_at,deleted_at,deleted_root_id,rev) " +
                    "VALUES (@id,@parent_id,@path,@sort,@depth,@name,@name_key,@kind,@ext,@mime,@size,@sha256,@origin,@note,@created_at,@updated_at,@deleted_at,@deleted_root_id,@rev) " +
                    "ON CONFLICT(id) DO UPDATE SET parent_id=excluded.parent_id,path=excluded.path,sort=excluded.sort,depth=excluded.depth,name=excluded.name,name_key=excluded.name_key,kind=excluded.kind,ext=excluded.ext,mime=excluded.mime,size=excluded.size,sha256=excluded.sha256,origin=excluded.origin,note=excluded.note,updated_at=excluded.updated_at,deleted_at=excluded.deleted_at,deleted_root_id=excluded.deleted_root_id,rev=excluded.rev");
                const upsertLink = db.prepare("INSERT INTO resource_link (id,resource_id,owner_type,owner_id,created_at,updated_at,deleted_at,rev) VALUES (@id,@resource_id,@owner_type,@owner_id,@created_at,@updated_at,@deleted_at,@rev) " +
                    "ON CONFLICT(id) DO UPDATE SET resource_id=excluded.resource_id,owner_type=excluded.owner_type,owner_id=excluded.owner_id,updated_at=excluded.updated_at,deleted_at=excluded.deleted_at,rev=excluded.rev");
                let imported = 0;
                const failed = 0;
                db.exec("BEGIN IMMEDIATE");
                try {
                    for (const row of resources) {
                        upsert.run(normalizeRow(row));
                        imported += 1;
                    }
                    for (const row of links) {
                        upsertLink.run(normalizeRow(row));
                        imported += 1;
                    }
                    db.exec("COMMIT");
                }
                catch (e) {
                    try {
                        db.exec("ROLLBACK");
                    }
                    catch {
                        /* ignore */
                    }
                    return { ok: false, imported: 0, failed: imported, skipped: 0, message: String(e && e.message) };
                }
                return { ok: true, imported, failed, skipped: 0 };
            },
        };
    }
    /** 内容出口：GET /workbench/api/resources/content?id=...（支持 Range，供预览/下载）。 */
    async function readContent(query = {}, rangeHeader) {
        ensure();
        const id = query.id;
        if (!id)
            return { status: 400, headers: jsonHeaders(), body: { ok: false, error: "missing id" } };
        const row = deps.db.prepare("SELECT * FROM resource WHERE id=? AND kind='file'").get(String(id));
        if (!row)
            return { status: 404, headers: jsonHeaders(), body: { ok: false, error: "not_found" } };
        const api = adapter();
        let root;
        try {
            root = (await import("./kernel/store.js")).rootPathOf(api);
        }
        catch (e) {
            return { status: 409, headers: jsonHeaders(), body: { ok: false, error: e && e.message } };
        }
        const { objectAbs } = await import("./kernel/store.js");
        const path = objectAbs(root, row.sha256);
        let start = 0;
        let end;
        if (rangeHeader) {
            const m = /^bytes=(\d*)-(\d*)$/.exec(String(rangeHeader));
            if (m) {
                start = m[1] ? Number(m[1]) : 0;
                end = m[2] ? Number(m[2]) : undefined;
            }
        }
        try {
            const stream = openObjectStream(path, start, end);
            return { status: rangeHeader ? 206 : 200, headers: streamHeaders(row, start, end, rangeHeader), body: stream };
        }
        catch (e) {
            return { status: 404, headers: jsonHeaders(), body: { ok: false, error: "blob_missing" } };
        }
    }
    return { ensure, start, actions, syncDomain, backupDomain, readContent, configDecl };
}
function normalizeRow(row) {
    const out = {};
    for (const [k, v] of Object.entries(row || {}))
        out[k] = v === undefined ? null : v;
    for (const k of ["deleted_at", "deleted_root_id"])
        if (!(k in out))
            out[k] = null;
    return out;
}
function jsonHeaders() {
    return { "content-type": "application/json" };
}
function streamHeaders(row, start, end, range) {
    const size = Number(row.size) || 0;
    const last = end === undefined ? size - 1 : Math.min(end, size - 1);
    const headers = {
        "content-type": row.mime || "application/octet-stream",
        "accept-ranges": "bytes",
        "content-length": String(Math.max(0, last - start + 1)),
    };
    if (range)
        headers["content-range"] = "bytes " + start + "-" + last + "/" + size;
    return headers;
}
