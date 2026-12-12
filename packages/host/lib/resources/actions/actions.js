// @ts-nocheck
/**
 * 资源域 action 层：只做参数校验与编排，读写下沉到 kernel。
 */
import { existsSync, statSync } from "node:fs";
import { dirname, basename } from "node:path";
import { newId, pageInfo, sizeOf } from "../db.js";
import { domainError } from "../kernel/names.js";
import { childrenOf, dirSummary, getRow, mkdir, move, purge, remove, rename, restore, trashBatches, } from "../kernel/tree.js";
import { importPath } from "../kernel/import.js";
import { blobState, configValues, initRoot, probeStore, quotaBytes, rootPathOf, storeRow, usedBytes } from "../kernel/store.js";
import { collectGarbage, scan, verifySha } from "../kernel/scan.js";
import { cancelTransfer, checkHashes, drain, quota as cloudQuota, reconcile, retryTransfer, toCloud, toLocal, transfers, uploadAfterImport, } from "../kernel/cloud.js";
import { originOf } from "../kernel/origin.js";
const object = (properties = {}, required = []) => ({ type: "object", properties, required, additionalProperties: false });
const str = (description) => ({ type: "string", description });
const num = (description) => ({ type: "number", description });
const bool = (description) => ({ type: "boolean", description });
const strList = (description) => ({ type: "array", items: { type: "string" }, description });
function requireStore(api) {
    const probe = probeStore(api);
    if (probe.state !== "ready")
        return probe;
    return probe;
}
function rowView(api, row, { withChildren = false } = {}) {
    const db = api.db;
    const blob = row.kind === "file" && row.sha256 ? blobState(db, row.sha256) : "none";
    const out = {
        id: row.id,
        parentId: row.parent_id,
        name: row.name,
        kind: row.kind,
        ext: row.ext || "",
        mime: row.mime || "",
        size: row.size === null ? null : Number(row.size),
        sha256: row.sha256 || null,
        origin: row.origin,
        note: row.note || "",
        path: row.path,
        depth: Number(row.depth),
        sort: Number(row.sort),
        createdAt: Number(row.created_at),
        updatedAt: Number(row.updated_at),
        deletedAt: row.deleted_at === null ? null : Number(row.deleted_at),
        blobState: blob,
        synced: blob === "local",
    };
    if (withChildren)
        out.children = childrenOf(db, row.id).map((child) => rowView(api, child));
    return out;
}
function requireIds(args) {
    const ids = (args && args.ids) || [];
    if (!Array.isArray(ids) || !ids.length)
        throw domainError("bad_request", "ids 不能为空");
    return ids.slice(0, 1000).map(String);
}
/** 注册全部 action；返回名称清单供能力页展示。 */
export function registerResourceActions(api) {
    const actions = {};
    const def = (name, defn) => {
        actions[name] = defn;
        api.action(name, defn);
    };
    def("resources.capabilities", {
        description: "列出资源域能力、表与配置键",
        input: object({}),
        execute: () => ({
            domain: "wb-shell-resources",
            version: "0.1.0",
            actions: Object.keys(actions),
            tables: ["resource", "resource_link", "resource_blob", "resource_transfer", "resource_transfer_part", "resource_op"],
            configKeys: Object.keys(configValues(api)),
            notes: ["字节按需同步；元数据随账号对账", "本地库路径由用户选择"],
        }),
    });
    def("resources.storeStatus", {
        description: "查看本机对象库状态、用量与配额",
        input: object({}),
        execute: () => {
            const probe = probeStore(api);
            if (probe.state === "ready")
                initRoot(probe.rootPath);
            const row = storeRow(api.db);
            return {
                state: probe.state,
                rootPath: probe.rootPath,
                layout: probe.layout,
                usedBytes: usedBytes(api.db),
                quotaBytes: quotaBytes(api),
                blobs: Number(api.db.prepare("SELECT COUNT(*) n FROM resource_blob").get().n),
                nodes: Number(api.db.prepare("SELECT COUNT(*) n FROM resource WHERE deleted_at IS NULL").get().n),
                trash: trashBatches(api.db).length,
                lastScanAt: row ? row.last_scan_at : null,
                cloud: api.cloud && api.cloud.available() ? { available: true, mode: api.cloud.mode() } : { available: false, mode: "none" },
            };
        },
    });
    def("resources.import", {
        description: "把本机文件或目录复制/迁移进资源库（move 成功后才删源）",
        input: object({
            sourcePath: str("源绝对路径"),
            mode: { type: "string", enum: ["copy", "move"] },
            targetDirId: str("目标目录 id，缺省为库根"),
            targetDirPath: str("目标目录逻辑路径，如 /照片/2024"),
            createDirs: bool("目标目录不存在时自动创建"),
            keepTree: bool("目录导入时保留源目录结构，默认 true"),
            onConflict: { type: "string", enum: ["rename", "skip", "fail"] },
            includeHidden: bool("是否包含隐藏文件"),
            dryRun: bool("只预检，不写入"),
            requestId: str("幂等键"),
        }, ["sourcePath"]),
        execute: async (args) => {
            const result = await importPath(api, args || {});
            if (result && result.sha256 && result.state === "done") {
                uploadAfterImport(api, [result.sha256]);
            }
            return result;
        },
    });
    def("resources.tree", {
        description: "读取某目录下的子节点（目录在前，按 sort）",
        input: object({ parentId: str("目录 id，缺省为库根"), page: num("页码"), size: num("每页条数") }),
        execute: (args) => {
            const parentId = args && args.parentId ? String(args.parentId) : "0";
            const size = sizeOf(args && args.size, 200, 500);
            const rows = childrenOf(api.db, parentId);
            const page = Number(args && args.page) || 1;
            const offset = (page - 1) * size;
            return {
                parentId,
                total: rows.length,
                page: pageInfo(rows.length, page, size),
                items: rows.slice(offset, offset + size).map((row) => rowView(api, row)),
            };
        },
    });
    def("resources.list", {
        description: "扁平搜索资源（文件名/备注），可按类型与本机同步状态过滤",
        input: object({
            q: str("关键字"),
            kind: { type: "string", enum: ["file", "dir"] },
            blobState: { type: "string", enum: ["local", "remote", "corrupt", "missing", "any"] },
            page: num("页码"),
            size: num("每页条数"),
            sort: { type: "string", enum: ["name", "size", "updated"] },
        }),
        execute: (args) => {
            const db = api.db;
            const q = String((args && args.q) || "").trim();
            const size = sizeOf(args && args.size, 50, 200);
            const page = Number(args && args.page) || 1;
            const where = ["r.deleted_at IS NULL"];
            const params = [];
            if (q) {
                where.push("(r.name LIKE ? OR r.note LIKE ?)");
                params.push("%" + q + "%", "%" + q + "%");
            }
            if (args && args.kind) {
                where.push("r.kind=?");
                params.push(args.kind);
            }
            // 本机状态过滤必须作用在 join 结果上：remote=左连接为空，local=有行且 state 命中。
            let stateFilter = "";
            const whereParams = params.slice();
            if (args && args.blobState && args.blobState !== "any") {
                if (args.blobState === "local")
                    stateFilter = " AND b.state='local'";
                else if (args.blobState === "remote")
                    stateFilter = " AND b.sha256 IS NULL";
                else {
                    stateFilter = " AND b.state=?";
                    whereParams.push(args.blobState);
                }
            }
            const total = Number(db
                .prepare("SELECT COUNT(*) n FROM resource r LEFT JOIN resource_blob b ON b.sha256=r.sha256 WHERE " +
                where.join(" AND ") +
                stateFilter)
                .get(...whereParams).n);
            const order = args && args.sort === "size" ? "r.size DESC" : args && args.sort === "name" ? "r.name_key" : "r.updated_at DESC";
            const sql = "SELECT r.*, b.state AS blob_state FROM resource r LEFT JOIN resource_blob b ON b.sha256=r.sha256 WHERE " +
                where.join(" AND ") +
                stateFilter +
                " ORDER BY " +
                order +
                " LIMIT ? OFFSET ?";
            const offset = (pageInfo(total, page, size).current - 1) * size;
            const rows = db.prepare(sql).all(...whereParams, size, offset);
            return { total, page: pageInfo(total, page, size), items: rows.map((row) => rowView(api, row)) };
        },
    });
    def("resources.get", {
        description: "读取单个资源详情（含来源、目录摘要与子节点）",
        input: object({ id: str("资源 id") }, ["id"]),
        execute: (args) => {
            const row = getRow(api.db, args.id, { includeDeleted: true });
            const out = rowView(api, row, { withChildren: row.kind === "dir" });
            if (row.kind === "dir")
                out.summary = dirSummary(api.db, row.id);
            out.originLocal = originOf(api.db, row.id);
            return out;
        },
    });
    def("resources.update", {
        description: "改名或修改备注",
        input: object({ id: str("资源 id"), name: str("新名字"), note: str("备注") }, ["id"]),
        execute: (args) => {
            const db = api.db;
            if (args.name)
                return rename(api, { id: args.id, name: args.name });
            const row = getRow(db, args.id);
            db.prepare("UPDATE resource SET note=?,updated_at=?,rev=rev+1 WHERE id=?").run(String(args.note || ""), Date.now(), row.id);
            return { id: row.id, note: String(args.note || "") };
        },
    });
    def("resources.mkdir", {
        description: "新建目录",
        input: object({ parentId: str("父目录 id，缺省根"), parentPath: str("父目录逻辑路径"), name: str("目录名") }, ["name"]),
        execute: (args) => mkdir(api, args || {}),
    });
    def("resources.rename", {
        description: "重命名资源或目录（Path 不变）",
        input: object({ id: str("资源 id"), name: str("新名字") }, ["id", "name"]),
        execute: (args) => rename(api, args),
    });
    def("resources.move", {
        description: "移动资源/目录到目标目录（目录整棵子树一起走）",
        input: object({ ids: strList("要移动的 id 列表"), targetDirId: str("目标目录 id"), targetDirPath: str("目标目录逻辑路径") }, ["ids"]),
        execute: (args) => move(api, { ids: requireIds(args), targetDirId: args.targetDirId, targetDirPath: args.targetDirPath }),
    });
    def("resources.delete", {
        description: "删除到回收站（目录默认要求 recursive）",
        input: object({ ids: strList("资源 id 列表"), recursive: bool("目录连同内容一起删") }, ["ids"]),
        execute: (args) => remove(api, { ids: requireIds(args), recursive: !!args.recursive }),
    });
    def("resources.restore", {
        description: "从回收站恢复（按删除批次整批恢复）",
        input: object({ ids: strList("资源 id 列表") }, ["ids"]),
        execute: (args) => restore(api, { ids: requireIds(args) }),
    });
    def("resources.purge", {
        description: "永久删除（对象交给 GC 按引用回收）",
        input: object({ ids: strList("资源 id 列表"), recursive: bool("目录连同内容一起删") }, ["ids"]),
        execute: (args) => purge(api, { ids: requireIds(args), recursive: !!args.recursive }),
    });
    def("resources.scan", {
        description: "巡检根、对象与行的一致性（不下载字节）",
        input: object({ mode: { type: "string", enum: ["startup", "manual"] } }),
        execute: (args) => scan(api, { mode: (args && args.mode) || "manual" }),
    });
    def("resources.verify", {
        description: "校验本机对象字节（给 sha 或资源 id，不给则抽样）",
        input: object({ sha: str("sha256"), ids: strList("资源 id 列表"), limit: num("抽样上限，默认 3") }),
        execute: async (args) => {
            const db = api.db;
            const shas = new Set();
            if (args && args.sha)
                shas.add(args.sha);
            for (const id of (args && args.ids) || []) {
                const row = db.prepare("SELECT sha256 FROM resource WHERE id=? AND kind='file'").get(String(id));
                if (row && row.sha256)
                    shas.add(row.sha256);
            }
            if (!shas.size) {
                const limit = Number((args && args.limit) || 3);
                for (const row of db.prepare("SELECT sha256 FROM resource_blob WHERE state='local' LIMIT ?").all(limit))
                    shas.add(row.sha256);
            }
            const results = [];
            for (const sha of shas)
                results.push(await verifySha(api, sha));
            return { results };
        },
    });
    def("resources.gc", {
        description: "回收无引用对象与过期隔离区文件",
        input: object({}),
        execute: () => collectGarbage(api),
    });
    def("resources.stats", {
        description: "资源库统计：数量、体积、按扩展名与来源分布",
        input: object({}),
        execute: () => {
            const db = api.db;
            const total = db.prepare("SELECT COUNT(*) n, COALESCE(SUM(size),0) bytes FROM resource WHERE kind='file' AND deleted_at IS NULL").get();
            const dirs = db.prepare("SELECT COUNT(*) n FROM resource WHERE kind='dir' AND deleted_at IS NULL").get();
            const local = db.prepare("SELECT COUNT(*) n FROM resource_blob WHERE state='local'").get();
            const byExt = db
                .prepare("SELECT COALESCE(NULLIF(ext,''),'(none)') AS ext, COUNT(*) n, COALESCE(SUM(size),0) bytes FROM resource WHERE kind='file' AND deleted_at IS NULL GROUP BY ext ORDER BY n DESC LIMIT 12")
                .all();
            return {
                files: Number(total.n),
                bytes: Number(total.bytes),
                dirs: Number(dirs.n),
                localBlobs: Number(local.n),
                trash: trashBatches(db).length,
                byExt,
                quota: { used: usedBytes(db), limit: quotaBytes(api) },
            };
        },
    });
    def("resources.os", {
        description: "返回资源在磁盘上的真实位置（浏览器不能直接打开本地路径）",
        input: object({ id: str("资源 id") }, ["id"]),
        execute: (args) => {
            const row = getRow(api.db, args.id, { includeDeleted: true });
            if (row.kind !== "file" || !row.sha256)
                return { id: row.id, localPath: null, state: "none" };
            const blob = blobState(api.db, row.sha256);
            let root;
            try {
                root = rootPathOf(api);
            }
            catch {
                return { id: row.id, localPath: null, state: blob };
            }
            return { id: row.id, sha256: row.sha256, localPath: objectPath(root, row.sha256), state: blob };
        },
    });
    def("resources.cloud", {
        description: "云端字节操作：状态、拉到本机、推到云端、手动 drain、取消、重试、对账",
        input: object({
            action: { type: "string", enum: ["status", "toLocal", "toCloud", "drain", "reconcile", "cancel", "retry", "check"] },
            ids: strList("资源 id 列表"),
            sha: str("sha256"),
            transferId: str("传输任务 id"),
            hashes: strList("要 check 的 sha 列表"),
        }, ["action"]),
        execute: async (args) => {
            const action = args.action;
            if (action === "status") {
                let q = null;
                try {
                    q = await cloudQuota(api);
                }
                catch {
                    q = null;
                }
                return {
                    available: !!(api.cloud && api.cloud.available()),
                    mode: api.cloud && api.cloud.available() ? api.cloud.mode() : "none",
                    quota: q,
                    pending: transfers(api, { state: "queued" }).length,
                    running: transfers(api, { state: "running" }).length,
                    failed: transfers(api, { state: "failed" }).length,
                };
            }
            if (action === "toLocal")
                return toLocal(api, { ids: args.ids || [], sha: args.sha });
            if (action === "toCloud")
                return toCloud(api, { ids: args.ids || [] });
            if (action === "drain")
                return drain(api);
            if (action === "reconcile")
                return reconcile(api);
            if (action === "cancel")
                return cancelTransfer(api, args.transferId);
            if (action === "retry")
                return retryTransfer(api, args.transferId);
            if (action === "check")
                return checkHashes(api, args.hashes || []);
            throw domainError("bad_request", "未知 action");
        },
    });
    def("resources.transfers", {
        description: "传输队列",
        input: object({ state: str("状态过滤"), direction: { type: "string", enum: ["upload", "download"] }, limit: num("条数") }),
        execute: (args) => ({ items: transfers(api, args || {}) }),
    });
    def("resourcesTags.search", {
        description: "标签联动占位：资源暂不支持标签",
        input: object({ q: str("关键字") }),
        execute: () => ({ items: [] }),
    });
    def("resourcesTags.byIds", {
        description: "标签联动占位：资源暂不支持标签",
        input: object({ ids: strList("资源 id") }),
        execute: () => ({ items: {} }),
    });
    return Object.keys(actions);
}
function objectPath(root, sha) {
    return root + "/objects/" + sha.slice(0, 2) + "/" + sha.slice(2, 4) + "/" + sha;
}
export { existsSync, statSync, basename, dirname, newId };
