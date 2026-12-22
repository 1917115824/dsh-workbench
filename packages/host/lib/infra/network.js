import { sessionKey } from "../session/roles.js";
import { actionErrorText } from "../actions/action-output.js";
import { randomUUID } from "node:crypto";
import { getSyncStateText, setSyncStateText } from "../core/index.js";
import { SyncEngine, SyncHttpError, listConflicts, pruneConflicts, resolveConflict } from "../sync/sync.js";
import { createBackup, importBackup, normalizeBackupFormat, normalizeImportPolicy } from "./backup.js";
import { publicCategories } from "./categories.js";
import { normalizeUrl } from "./cloud-config.js";
import { buildDeviceInfo } from "./device/info.js";
import { hostname } from "node:os";
import { CLEAR_CONFIRM } from "./data-clear.js";
import { shortDomain, stampOf } from "./migration/guard.js";
import { applyWecomConfigPatch, isAccountType, loadAccount, loadWecomConfig, publicAccount, publicWecomConfig, saveAccount, saveWecomConfig, wecomAuthorizeUrl, wecomConfigError, wecomExchangeCode, wecomQrUrl } from "./account.js";
/**
 * 云端请求的默认超时。云端地址配错、或者私人云服务没起来时，TCP 会一直挂着等内核超时，
 * 页面就会一直停在加载态；所以每个云端请求都必须带 deadline，内置探测用 3s，普通数据
 * 请求给 5s。
 */
const CLOUD_TIMEOUT_MS = 5_000;
const CLOUD_PROBE_TIMEOUT_MS = 3_000;
/** 把超时与网络错误收敛成一句能读懂的原因，交给 /sync/account 的 cloud_error 回显。 */
function cloudRequestError(error, timeoutMs) {
    const e = error;
    const message = String(e?.message ?? error ?? "");
    const aborted = e?.name === "AbortError" || /abort/i.test(message);
    if (aborted)
        return Object.assign(new Error("cloud request timed out after " + timeoutMs + "ms"), { code: "CLOUD_TIMEOUT" });
    const cause = e?.cause ? String(e.cause.code ?? e.cause.message ?? "") : "";
    return Object.assign(new Error("cloud request failed: " + message + (cause ? " (" + cause + ")" : "")), { code: "CLOUD_UNREACHABLE" });
}
export function installNetwork({ ctx, state, saveCreds, clock, domains, emit, subscribers, listDomains, SHELL_VERSION, sessionRoles, audit, backupDomains, actionNames, invoke, log, schemaSnapshot, applyCloudConfig, reloadCloudConfigFromDisk, publicCloudConfig, clearAllData, extraSyncDomains, getSyncSchedule, onCredsChanged, dbPath, dataDir, resourcesContent }) {
    /**
     * 云端 fetch 封装（带 access token；401 时尝试 refresh 一次）。
     * 第四个参数是超时预算：它保证请求一定有结果，调用方拿到的要么是数据、要么是带原因的异常。
     */
    async function cloudFetch(path, init, retry = true, timeoutMs = CLOUD_TIMEOUT_MS) {
        const headers = {
            "content-type": "application/json",
            ...init?.headers,
        };
        if (state.creds)
            headers.authorization = "Bearer " + state.creds.accessToken;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        let res;
        try {
            res = await fetch(state.cloudUrl + path, {
                ...init,
                headers,
                body: init?.json ? JSON.stringify(init.json) : init?.body,
                signal: init?.signal ?? controller.signal,
            });
        }
        catch (e) {
            throw cloudRequestError(e, timeoutMs);
        }
        finally {
            clearTimeout(timer);
        }
        if (res.status === 401 && retry && state.creds?.refreshToken) {
            const refreshController = new AbortController();
            const refreshTimer = setTimeout(() => refreshController.abort(), timeoutMs);
            const r = await fetch(state.cloudUrl + "/v1/auth/refresh", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ refresh_token: state.creds.refreshToken }),
                signal: refreshController.signal,
            }).catch((e) => { throw cloudRequestError(e, timeoutMs); }).then((x) => { clearTimeout(refreshTimer); return x; }).then((x) => x.json());
            if (r.ok) {
                state.creds = {
                    accessToken: r.accessToken,
                    refreshToken: r.refreshToken,
                    userId: r.userId,
                    deviceId: r.deviceId,
                };
                saveCreds(state.creds);
                return cloudFetch(path, init, false, timeoutMs);
            }
            state.creds = null;
            saveCreds(null);
        }
        return res.json();
    }
    /**
     * 原始 Response 版本：给业务域的 setup.cloud 用。业务域自己读状态码与字节流，
     * 宿主只负责带令牌、401 刷新一次；不设固定超时，长下载由调用方给 signal。
     */
    async function cloudRequest(path, init = {}, retry = true) {
        const headers = { ...init.headers };
        if (state.creds)
            headers.authorization = "Bearer " + state.creds.accessToken;
        let res;
        try {
            res = await fetch(state.cloudUrl + path, { ...init, headers });
        }
        catch (e) {
            throw cloudRequestError(e, CLOUD_TIMEOUT_MS);
        }
        if (res.status === 401 && retry && state.creds?.refreshToken) {
            const refreshed = await fetch(state.cloudUrl + "/v1/auth/refresh", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ refresh_token: state.creds.refreshToken }),
            })
                .then((x) => x.json())
                .catch(() => null);
            if (refreshed?.ok) {
                state.creds = {
                    accessToken: refreshed.accessToken,
                    refreshToken: refreshed.refreshToken,
                    userId: refreshed.userId,
                    deviceId: refreshed.deviceId,
                };
                saveCreds(state.creds);
                return cloudRequest(path, init, false);
            }
            state.creds = null;
            saveCreds(null);
        }
        return res;
    }
    /** 云端健康检查缓存：首页/同步页共用，避免同步事件风暴时反复探测。 */
    let cloudHealthCache = null;
    /** 轻量探测云端是否可达；结果缓存 10s，失败不抛异常。 */
    async function cloudHealth() {
        const now = Date.now();
        if (cloudHealthCache && now - cloudHealthCache.at < 10_000)
            return cloudHealthCache.value;
        const started = now;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), CLOUD_PROBE_TIMEOUT_MS);
        let value;
        try {
            const res = await fetch(state.cloudUrl + "/v1/health", { signal: controller.signal });
            value = {
                reachable: res.ok,
                status: res.status,
                checked_at: Date.now(),
                latency_ms: Date.now() - started,
            };
        }
        catch (e) {
            value = {
                reachable: false,
                status: 0,
                checked_at: Date.now(),
                latency_ms: Date.now() - started,
                error: String((e && e.message) || e),
            };
        }
        finally {
            clearTimeout(timer);
        }
        cloudHealthCache = { at: now, value };
        return value;
    }
    /** 把 /v1/sync/* 的错误响应转成可判别的 SyncHttpError。 */
    async function syncCall(path, json) {
        const r = await cloudFetch(path, { method: "POST", json });
        if (r && r.ok === false) {
            const code = String(r.code ?? "sync_error");
            // 409 只留给「另一台设备正在同步」；会话失效类错误走 401，宿主据此重新 open，
            // 不再像 v2 那样把会话过期的 401 当成 409 去重试树表版本。
            const status = code === "sync_locked" ? 409 : code.startsWith("session_") ? 401 : Number(r.status) || 400;
            throw new SyncHttpError(status, code, String(r.error ?? code), r);
        }
        return r;
    }
    const syncTransport = {
        open: (protocol, deviceId) => syncCall("/v1/sync/open", { protocol, device_id: deviceId }),
        summary: (body) => syncCall("/v1/sync/summary", body),
        rows: (body) => syncCall("/v1/sync/rows", body),
        push: (body) => syncCall("/v1/sync/push", body),
        full: (body) => syncCall("/v1/sync/full", body),
        close: (body) => syncCall("/v1/sync/close", body),
    };
    function syncDomains() {
        // 业务域之后接上宿主自己的伪域（统一配置方案）：它们不是可注册插件，
        // 但同样需要按「域 → 表」参与同步。
        const extra = typeof extraSyncDomains === "function" ? extraSyncDomains() : [];
        return [
            ...[...domains.values()].map((rec) => ({
                id: rec.def.id,
                tables: rec.def.tables,
                sync: rec.def.sync,
            })),
            ...extra,
        ];
    }
    function ensureSyncIdentity() {
        if (!state.creds)
            throw new Error("not logged in");
        const bound = getSyncStateText(state.db, "account_user_id");
        if (!bound)
            setSyncStateText(state.db, "account_user_id", state.creds.userId);
        let epoch = getSyncStateText(state.db, "sync_epoch");
        if (!epoch) {
            epoch = randomUUID();
            setSyncStateText(state.db, "sync_epoch", epoch);
        }
        return { userId: state.creds.userId, deviceId: state.creds.deviceId, epoch };
    }
    let syncBusy = false;
    // 进度快照：engine 每轮都新建，进度只能留在模块里，/sync/status 与顶栏才有同一份。
    let syncProgress = null;
    const onSyncEvent = (event, data) => {
        if (event === "sync-status")
            syncProgress = data;
        emit(event, data);
    };
    async function runSync() {
        if (syncBusy)
            return { ok: false, error: "sync already running", skipped: true };
        syncBusy = true;
        try {
            const identity = ensureSyncIdentity();
            const engine = new SyncEngine({
                db: state.db,
                domains: syncDomains(),
                transport: syncTransport,
                clock,
                userId: identity.userId,
                deviceId: identity.deviceId,
                epoch: identity.epoch,
                onEvent: onSyncEvent,
            });
            const report = await engine.run();
            return report;
        }
        finally {
            syncBusy = false;
        }
    }
    /**
     * 本地账号与企业微信登录（不依赖共享云端）。
     *
     * 企业微信应用配置、账号结果都落在宿主本机 dataDir；扫码回调走
     * /workbench/wecom/callback，由宿主用 code 直接换企业微信成员资料。
     * pending 只存在内存里，供账号页轮询。
     */
    const WECOM_LOGIN_TTL_MS = 10 * 60_000;
    const WECOM_LOGIN_MAX = 8;
    const wecomLogins = new Map();
    const ACCOUNT_HOME = String(dataDir ?? "");
    function accountHome() {
        if (!ACCOUNT_HOME)
            throw new Error("宿主数据目录不可用，无法保存本机账号");
        return ACCOUNT_HOME;
    }
    function pruneWecomLogins(now = Date.now()) {
        for (const [id, rec] of wecomLogins) {
            if (rec.expiresAt <= now)
                wecomLogins.delete(id);
        }
        while (wecomLogins.size > WECOM_LOGIN_MAX) {
            const oldest = [...wecomLogins.entries()].sort((a, b) => a[1].startedAt - b[1].startedAt)[0];
            if (!oldest)
                break;
            wecomLogins.delete(oldest[0]);
        }
    }
    function wecomDefaultCallback(req) {
        const proto = String(req?.headers?.["x-forwarded-proto"] ?? "").split(",")[0].trim() || "http";
        const host = String(req?.headers?.["x-forwarded-host"] ?? req?.headers?.host ?? "").split(",")[0].trim();
        return host ? proto + "://" + host + "/workbench/wecom/callback" : "";
    }
    function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
    }
    function safeReturnUrl(value) {
        const text = String(value ?? "").trim();
        return /^https?:\/\//i.test(text) ? text : "";
    }
    function wecomResultHtml({ ok, error, account, warning, returnUrl, lang }) {
        const isEn = lang === "en";
        const name = account?.wecom?.name || account?.wecom?.userid || "";
        const title = ok
            ? (isEn ? "WeCom sign-in succeeded" : "企业微信登录成功")
            : (isEn ? "WeCom sign-in failed" : "企业微信登录失败");
        const message = ok
            ? (isEn ? (name ? "Signed in as " + name : "Signed in") : (name ? "已登录：" + name : "登录成功"))
            : String(error || (isEn ? "Sign-in failed" : "登录失败"));
        const warningLine = ok && warning ? '<p class="hint">' + escapeHtml(warning) + "</p>" : "";
        const link = returnUrl
            ? '<p><a href="' + escapeHtml(returnUrl) + '">' + (isEn ? "Back to workbench" : "返回工作台") + "</a></p>"
            : "";
        const script = ok
            ? "<script>if (window.opener) { setTimeout(function () { try { window.close(); } catch (e) {} }, 1200); }</script>"
            : "";
        return "<!doctype html><html lang=\"" + (isEn ? "en" : "zh-CN") + "\"><head><meta charset=\"utf-8\">"
            + "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>" + escapeHtml(title) + "</title>"
            + "<style>body{font:14px/1.6 system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;margin:0;padding:40px 20px;background:#f6f7f9;color:#1f2328}"
            + "main{max-width:420px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;background:#fff;text-align:center}"
            + "h1{font-size:18px;margin:0 0 12px}.hint{color:#6b7280;font-size:12px}p{margin:8px 0}"
            + "a{color:#0f766e;text-decoration:none}</style></head><body><main>"
            + "<h1>" + escapeHtml(title) + "</h1><p>" + escapeHtml(message) + "</p>" + warningLine + link
            + "</main>" + script + "</body></html>";
    }
    async function completeWecomLogin(stateToken, code) {
        pruneWecomLogins();
        const key = String(stateToken || "");
        const pending = key ? wecomLogins.get(key) : null;
        if (!pending)
            return { ok: false, error: "登录会话不存在或已过期，请回到工作台重新发起" };
        if (pending.status === "done")
            return { ok: true, account: loadAccount(accountHome()) };
        if (pending.status === "error")
            return { ok: false, error: pending.error || "企业微信登录失败" };
        if (!String(code || "").trim()) {
            pending.status = "error";
            pending.error = "企业微信没有返回授权码";
            return { ok: false, error: pending.error };
        }
        const config = loadWecomConfig(accountHome());
        if (!config.corpId || !config.agentId || !config.secret) {
            pending.status = "error";
            pending.error = "企业微信应用配置不完整，请回到工作台检查配置";
            return { ok: false, error: pending.error };
        }
        try {
            const user = await wecomExchangeCode(config, String(code).trim());
            const saved = saveAccount(accountHome(), { type: "wecom", wecom: user });
            pending.status = "done";
            pending.error = "";
            pending.account = publicAccount(saved);
            pending.warning = user.warning || "";
            emit("account-changed", { type: "wecom", logged_in: true, provider: "wecom" });
            return { ok: true, account: pending.account, warning: pending.warning };
        }
        catch (e) {
            const message = actionErrorText(e);
            pending.status = "error";
            pending.error = message;
            log("企业微信登录失败", message);
            return { ok: false, error: message };
        }
    }
    async function handleWecomCallbackRequest(req, res, url) {
        const method = req.method ?? "GET";
        const sendHtml = (code, html) => {
            res.writeHead(code, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
            res.end(method === "HEAD" ? "" : html);
        };
        if (method !== "GET" && method !== "HEAD")
            return sendHtml(405, "<!doctype html><meta charset=\"utf-8\"><p>Method not allowed</p>");
        try {
            const stateToken = String(url.searchParams.get("state") ?? "");
            const code = String(url.searchParams.get("code") ?? "");
            const pending = stateToken ? wecomLogins.get(stateToken) : null;
            const result = await completeWecomLogin(stateToken, code);
            // 登录失败也返回 200 的说明页，避免浏览器/反向代理把用户引到原始 400 错误。
            return sendHtml(200, wecomResultHtml({
                ok: result.ok,
                error: result.error,
                account: result.account,
                warning: result.warning,
                returnUrl: safeReturnUrl(pending?.returnUrl),
                lang: pending?.lang === "en" ? "en" : "zh",
            }));
        }
        catch (e) {
            const message = actionErrorText(e);
            log("企业微信回调处理失败", message);
            return sendHtml(500, wecomResultHtml({ ok: false, error: message, returnUrl: "", lang: "zh" }));
        }
    }
    /** 云端返回的令牌形状与 /v1/auth/login 对齐；兼容 snake_case 和直接完成的分支。 */
    function adoptCloudCreds(r, fallbackDeviceId) {
        const payload = r && r.tokens && typeof r.tokens === "object" ? { ...r, ...r.tokens } : r;
        const accessToken = payload?.accessToken ?? payload?.access_token;
        const refreshToken = payload?.refreshToken ?? payload?.refresh_token ?? "";
        const userId = payload?.userId ?? payload?.user_id;
        const deviceId = payload?.deviceId ?? payload?.device_id ?? fallbackDeviceId;
        if (!accessToken || !userId || !deviceId)
            return false;
        state.creds = {
            accessToken: String(accessToken),
            refreshToken: String(refreshToken || ""),
            userId: String(userId),
            deviceId: String(deviceId),
        };
        saveCreds(state.creds);
        cloudHealthCache = null;
        emit("account-changed", { logged_in: true });
        onCredsChanged?.();
        void runSync().catch((e) => log("登录后首轮同步失败", e));
        return true;
    }
    // ── HTTP：/workbench/hooks/*（外部入口，不经过 DSH connection 门）──
    // 鉴权由业务插件负责（token/HMAC/IP）；宿主只保证默认只监听本机回环。
    ctx.effect?.(() => ctx.webServer?.register({
        kind: "prefix",
        path: "/workbench/hooks",
        handler: async (req, res) => {
            const send = (code, obj, headers = {}) => {
                res.writeHead(code, { "content-type": "application/json", ...headers });
                res.end(JSON.stringify(obj));
            };
            try {
                const url = new URL(req.url ?? "", "http://local");
                const p = url.pathname.replace(/^\/workbench\/hooks/, "");
                const m = req.method ?? "GET";
                if (m !== "POST" && m !== "GET")
                    return send(405, { ok: false, error: "method not allowed" });
                const hookM = /^\/([^/]+)\/([^/]+)$/.exec(p);
                if (!hookM)
                    return send(404, { ok: false, error: "no hook route " + p });
                const domainId = decodeURIComponent(hookM[1]);
                const hookName = decodeURIComponent(hookM[2]);
                // 允许 /hooks/connector/inbound 这样的短域名；内部 id 仍是 wb-addon-connector。
                const rec = domains.get(domainId) ?? domains.get("wb-addon-" + domainId);
                const handler = rec?.hooks?.get(hookName);
                if (!handler)
                    return send(404, { ok: false, error: "no hook " + domainId + "/" + hookName });
                const remote = String(req.socket?.remoteAddress ?? "");
                const loopback = remote === "127.0.0.1" || remote === "::1" || remote === "::ffff:127.0.0.1";
                if (!loopback)
                    return send(403, { ok: false, error: "hook is local-only (use a reverse proxy)" });
                const chunks = [];
                let total = 0;
                for await (const c of req) {
                    const buf = c;
                    total += buf.length;
                    if (total > 1024 * 1024)
                        return send(413, { ok: false, error: "body too large" });
                    chunks.push(buf);
                }
                const body = Buffer.concat(chunks.map((c) => Buffer.from(c)));
                const out = await handler({
                    method: m,
                    path: p,
                    query: Object.fromEntries(url.searchParams),
                    headers: req.headers,
                    remoteAddress: remote,
                    body,
                });
                const status = Number(out?.status ?? 200);
                const headers = out?.headers ?? {};
                const payload = out?.body ?? { ok: true };
                if (Buffer.isBuffer(payload) || payload instanceof Uint8Array) {
                    res.writeHead(status, { "content-type": "application/octet-stream", ...headers });
                    res.end(Buffer.from(payload));
                    return;
                }
                if (typeof payload === "string") {
                    res.writeHead(status, { "content-type": "text/plain; charset=utf-8", ...headers });
                    res.end(payload);
                    return;
                }
                send(status, payload, headers);
            }
            catch (e) {
                return send(500, { ok: false, error: String((e && e.message) || e) });
            }
        },
    }, "workbench-hooks"), "workbench-hooks");
    // ── HTTP：/workbench/wecom/callback（企业微信扫码回调，不经过 DSH connection 门）──
    // 只认当前宿主发起的随机 state，回调只写本机账号文件，不向浏览器返回令牌。
    ctx.effect?.(() => ctx.webServer?.register({
        kind: "prefix",
        path: "/workbench/wecom",
        // 企业微信扫码完成后由外部站点跳回，浏览器不一定带 DSH 会话；
        // 回调只认登录发起时生成的随机 state，不暴露令牌，允许匿名访问。
        auth: "anonymous",
        handler: async (req, res) => {
            const url = new URL(req.url ?? "", "http://local");
            const p = url.pathname.replace(/^\/workbench\/wecom/, "");
            if (p !== "/callback") {
                res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
                res.end("<!doctype html><meta charset=\"utf-8\"><p>Not found</p>");
                return;
            }
            return handleWecomCallbackRequest(req, res, url);
        },
    }, "workbench-wecom"), "workbench-wecom");
    // ── HTTP：/workbench/api/*（同域 cookie 之外的连接门由 host connection.requestRejection 兜底）──
    ctx.effect?.(() => ctx.webServer?.register({
        kind: "prefix",
        path: "/workbench/api",
        handler: async (req, res) => {
            const rejection = ctx.connection?.requestRejection?.(req);
            if (rejection !== undefined) {
                res.statusCode = rejection;
                res.end(JSON.stringify({ ok: false, error: "connection rejected" }));
                return;
            }
            const url = new URL(req.url ?? "", "http://local");
            const p = url.pathname.replace(/^\/workbench\/api/, "");
            const m = req.method ?? "GET";
            const bodyOf = async () => {
                const chunks = [];
                for await (const c of req)
                    chunks.push(c);
                try {
                    return JSON.parse(Buffer.concat(chunks).toString() || "{}");
                }
                catch {
                    return {};
                }
            };
            const rawBodyOf = async (maxBytes = 64 * 1024 * 1024) => {
                const chunks = [];
                let total = 0;
                for await (const c of req) {
                    const buf = c;
                    total += buf.length;
                    if (total > maxBytes)
                        throw new Error("请求体超过上限（" + Math.round(maxBytes / 1024 / 1024) + "MB）");
                    chunks.push(buf);
                }
                return Buffer.concat(chunks);
            };
            const send = (code, obj) => {
                res.writeHead(code, { "content-type": "application/json" });
                res.end(JSON.stringify(obj));
            };
            try {
                if (p === "/events" && m === "GET") {
                    res.writeHead(200, {
                        "content-type": "text/event-stream",
                        "cache-control": "no-cache",
                        connection: "keep-alive",
                    });
                    const sub = (event, data) => res.write("event: " + event + "\ndata: " + JSON.stringify(data) + "\n\n");
                    subscribers.add(sub);
                    req.on?.("close", () => subscribers.delete(sub));
                    return;
                }
                if (p === "/domains" && m === "GET") {
                    // categories 是宿主定义的栏目表（顺序即首页顺序）；客户端缺它时回退单网格渲染。
                    return send(200, { ok: true, domains: listDomains(), categories: publicCategories(), shellVersion: SHELL_VERSION });
                }
                if (p === "/role-catalog" && (m === "GET" || m === "POST")) {
                    try {
                        const result = m === "GET" ? { roles: sessionRoles.catalog.list() } : sessionRoles.catalog.mutate(JSON.parse((await rawBodyOf(256 * 1024)).toString()));
                        return send(200, { ok: true, ...result });
                    }
                    catch (error) {
                        return send(400, { ok: false, error: error instanceof Error ? error.message : String(error) });
                    }
                }
                if (p === "/session-role" && (m === "GET" || m === "POST")) {
                    try {
                        const body = m === "POST" ? await bodyOf() : undefined;
                        const sid = sessionKey(m === "GET" ? url.searchParams.get("sessionId") : body?.sessionId);
                        const cfg = m === "GET" ? sessionRoles.info(sid) : sessionRoles.patch(sid, body);
                        return send(200, { ok: true, ...cfg });
                    }
                    catch (error) {
                        return send(400, { ok: false, error: error instanceof Error ? error.message : String(error) });
                    }
                }
                if (p === "/audit" && m === "GET") {
                    // 审计页数据：列表 + 可选统计。参数与 audit.list 保持一致，便于同一套筛选复用到 UI。
                    try {
                        const q = url.searchParams;
                        const pick = (key) => (q.get(key) === null ? undefined : String(q.get(key)));
                        const result = audit.list({
                            action: pick("action"),
                            actionPrefix: pick("actionPrefix"),
                            actor: pick("actor"),
                            domain: pick("domain"),
                            ok: pick("ok"),
                            q: pick("q"),
                            target: pick("target"),
                            since: pick("since"),
                            until: pick("until"),
                            page: pick("page"),
                            pageSize: pick("pageSize"),
                        });
                        const stats = q.get("stats") === "1" ? audit.stats(pick("rangeDays") ?? 30) : null;
                        return send(200, { ok: true, shellVersion: SHELL_VERSION, ...result, stats });
                    }
                    catch (e) {
                        return send(500, { ok: false, error: String((e && e.message) || e) });
                    }
                }
                if (p === "/resources/content" && (m === "GET" || m === "HEAD")) {
                    // 资源库内容出口：宿主内置能力，不在子插件 hook 链路上，支持 Range 续传。
                    if (typeof resourcesContent !== "function")
                        return send(503, { ok: false, error: "resources unavailable" });
                    const out = await resourcesContent(Object.fromEntries(url.searchParams), req.headers.range);
                    res.writeHead(out.status, out.headers || {});
                    if (out.body && typeof out.body.pipe === "function") {
                        out.body.pipe(res);
                    }
                    else {
                        res.end(out.body ? JSON.stringify(out.body) : "");
                    }
                    return;
                }
                if (p === "/schema" && m === "GET") {
                    // 只读 schema 快照：Action 页用它渲染运行时注册，不经过 action 执行链路。
                    try {
                        const domain = String(url.searchParams.get("domain") ?? "").trim();
                        return send(200, { ok: true, readonly: true, ...schemaSnapshot(domain || undefined) });
                    }
                    catch (e) {
                        return send(500, { ok: false, error: String((e && e.message) || e) });
                    }
                }
                if (p === "/backup/domain-db" && m === "GET") {
                    // 「导出本域库」：迁移失败的域不能用 modules 导出（backup 会挡 enabled=false），
                    // 这里直接给整库快照文件，保证用户在任何失败形态下都能把数据拿出去。
                    const domainId = String(url.searchParams.get("domain") ?? "").trim();
                    if (!domainId)
                        return send(400, { ok: false, error: "需要 domain" });
                    if (!domains.has(domainId))
                        return send(404, { ok: false, error: "没有这个业务域：" + domainId });
                    try {
                        const raw = state.db.serialize();
                        const buffer = Buffer.from(raw);
                        const filename = "workbench-" + shortDomain(domainId) + "-" + stampOf(clock.now()) + ".db";
                        res.writeHead(200, {
                            "content-type": "application/vnd.sqlite3",
                            "content-disposition": "attachment; filename=\"" + filename + "\"",
                            "content-length": buffer.length,
                            "cache-control": "no-store",
                        });
                        res.end(buffer);
                        return;
                    }
                    catch (e) {
                        log("业务域整库导出失败", domainId, e);
                        return send(500, { ok: false, code: "export", error: String((e && e.message) || e) });
                    }
                }
                if (p === "/backup/export" && m === "GET") {
                    const raw = url.searchParams.get("modules");
                    const ids = raw && raw !== "all" ? raw.split(",").map((x) => x.trim()).filter(Boolean) : null;
                    // v2：按表导出，`tables=域.表名,...`；旧调用方的 `modules` 仍接受，等价于该模块全部持久表。
                    const rawTables = url.searchParams.get("tables");
                    const tableIds = rawTables && rawTables !== "all" ? rawTables.split(",").map((x) => x.trim()).filter(Boolean) : null;
                    // format 缺省 zip（可回导）；json/csv/txt 是只读导出，MIME 由导出侧给出。
                    const format = normalizeBackupFormat(url.searchParams.get("format"));
                    try {
                        const backup = await createBackup({ domains: backupDomains(), shellVersion: SHELL_VERSION, moduleIds: ids, tableIds, format });
                        res.writeHead(200, {
                            "content-type": backup.contentType,
                            "content-disposition": "attachment; filename=\"" + backup.filename + "\"",
                            "content-length": backup.buffer.length,
                            "cache-control": "no-store",
                        });
                        res.end(backup.buffer);
                        return;
                    }
                    catch (e) {
                        const err = e;
                        const code = err && err.name === "BackupError" && err.code ? String(err.code) : "export";
                        // 调用方可纠正的问题给 4xx（带 machine-readable code），导出执行期异常才算 500。
                        const status = code === "incompatible" ? 422 : code === "export" ? 500 : 400;
                        log("备份导出失败", code, ids && ids.length ? ids.join(",") : "all");
                        return send(status, { ok: false, code, error: String((e && e.message) || e) });
                    }
                }
                if (p === "/backup/import" && m === "POST") {
                    try {
                        const buf = await rawBodyOf();
                        const policies = {};
                        const rawPolicy = req.headers?.["x-wb-backup-policy"];
                        if (typeof rawPolicy === "string" && rawPolicy) {
                            try {
                                const parsed = JSON.parse(rawPolicy);
                                if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
                                    for (const key of Object.keys(parsed))
                                        policies[key] = normalizeImportPolicy(parsed[key]);
                                }
                            }
                            catch {
                                // 策略头损坏时按默认 newest 处理，不阻断备份导入
                            }
                        }
                        const result = await importBackup({ buffer: buf, domains: backupDomains(), policies });
                        emit("backup-imported", { summary: result.summary, exportedAt: result.exportedAt });
                        return send(200, result);
                    }
                    catch (e) {
                        const err = e;
                        const code = err && err.code ? err.code : "invalid";
                        return send(code === "incompatible" ? 422 : 400, {
                            ok: false,
                            code,
                            error: String((e && e.message) || e),
                        });
                    }
                }
                if (p === "/data/clear" && m === "POST") {
                    const body = await bodyOf();
                    const confirm = String((body && body.confirm) || "").trim();
                    if (confirm !== CLEAR_CONFIRM) {
                        return send(400, {
                            ok: false,
                            code: "confirm_required",
                            error: "请先输入「" + CLEAR_CONFIRM + "」确认",
                            confirm: CLEAR_CONFIRM,
                        });
                    }
                    if (syncBusy) {
                        return send(409, { ok: false, code: "sync_running", error: "正在同步，请稍后再试" });
                    }
                    try {
                        const result = clearAllData();
                        return send(200, { ok: true, ...result });
                    }
                    catch (e) {
                        log("数据清空失败", String((e && e.message) || e));
                        return send(500, { ok: false, code: "clear_failed", error: String((e && e.message) || e) });
                    }
                }
                const actionM = /^\/domains\/([^/]+)\/actions\/([^/]+)$/.exec(p);
                if (actionM && m === "POST") {
                    const id = decodeURIComponent(actionM[1]);
                    const action = decodeURIComponent(actionM[2]);
                    const owner = actionNames().find((a) => a.name === action);
                    if (!owner || owner.domainId !== id) {
                        return send(404, { ok: false, error: "业务插件未注册该 action：" + action });
                    }
                    const body = await bodyOf();
                    const r = await invoke(action, body, "ui");
                    return send(200, { ok: true, result: r.result, text: r.text });
                }
                if (p === "/sync/now" && m === "POST") {
                    if (!state.creds)
                        return send(400, { ok: false, error: "not logged in" });
                    const r = await runSync();
                    return send(200, { ok: true, ...r });
                }
                if (p === "/sync/status" && m === "GET") {
                    const identity = state.creds ? ensureSyncIdentity() : null;
                    const engine = new SyncEngine({
                        db: state.db,
                        domains: syncDomains(),
                        transport: syncTransport,
                        clock,
                        userId: identity?.userId ?? "",
                        deviceId: identity?.deviceId ?? "",
                        epoch: identity?.epoch ?? "",
                        onEvent: onSyncEvent,
                    });
                    const cloud = state.creds
                        ? await cloudHealth()
                        : { reachable: null, status: 0, checked_at: 0 };
                    return send(200, {
                        ok: true,
                        logged_in: Boolean(state.creds),
                        ...engine.status(),
                        // 声明为临时/未声明的表：同步页把它们列出来并说明「不参与同步」。
                        excluded: engine.skippedTables(),
                        running: syncBusy,
                        progress: syncProgress,
                        cloud,
                        // 自动同步的排期：页面据此显示「下次同步」或「已暂停」。
                        schedule: getSyncSchedule ? getSyncSchedule() : null,
                    });
                }
                if (p === "/sync/conflicts" && m === "GET") {
                    const limit = Number(url.searchParams.get("limit") ?? "100");
                    return send(200, { ok: true, conflicts: listConflicts(state.db, limit) });
                }
                // 清理「已自动处置」的冲突留档：只删本地记录，不碰业务数据。
                if (p === "/sync/conflicts/prune" && m === "POST") {
                    const removed = pruneConflicts(state.db);
                    return send(200, { ok: true, removed });
                }
                const conflictM = /^\/sync\/conflicts\/(\d+)\/resolve$/.exec(p);
                if (conflictM && m === "POST") {
                    const body = await bodyOf();
                    const action = String(body.action ?? "");
                    if (action !== "keep_local" && action !== "keep_server" && action !== "dismiss") {
                        return send(400, { ok: false, error: "action 必须是 keep_local/keep_server/dismiss" });
                    }
                    const ok = resolveConflict(state.db, Number(conflictM[1]), action, clock.now(), syncDomains());
                    return send(ok ? 200 : 404, { ok });
                }
                if (p === "/cloud/config" && m === "GET") {
                    // 命令行或别的进程可能刚改过配置文件，先对齐再回显。
                    reloadCloudConfigFromDisk?.();
                    return send(200, {
                        ok: true,
                        ...publicCloudConfig(state.cloudConfig),
                        cloud_url: state.cloudUrl,
                        logged_in: Boolean(state.creds),
                    });
                }
                if (p === "/cloud/config" && m === "POST") {
                    const b = await bodyOf();
                    try {
                        const cfg = applyCloudConfig(b);
                        cloudHealthCache = null;
                        return send(200, { ok: true, ...cfg });
                    }
                    catch (e) {
                        return send(400, { ok: false, error: actionErrorText(e) });
                    }
                }
                if (p === "/cloud/test" && m === "POST") {
                    // 允许带草稿配置：设置页点“测试连接”时还没保存，必须按输入框里的地址与密钥探测，
                    // 否则测的永远是上一次保存的地址。缺省才回落到已保存配置。
                    const draft = await bodyOf().catch(() => ({}));
                    const draftPrivate = (draft && draft.private) || {};
                    let baseUrl = state.cloudConfig.sharedUrl;
                    let token = "";
                    let probeMode = state.cloudConfig.mode;
                    if (draft && (draft.mode === "private" || draft.mode === "shared" || draft.mode === "none")) {
                        probeMode = draft.mode;
                    }
                    if (probeMode === "none")
                        return send(200, { ok: true, reachable: false, status: 0, mode: "none" });
                    if (probeMode === "private")
                        baseUrl = state.cloudConfig.private.url;
                    if (probeMode === "private" && typeof draftPrivate.url === "string" && draftPrivate.url.trim()) {
                        try {
                            baseUrl = normalizeUrl(draftPrivate.url);
                        }
                        catch (e) {
                            return send(200, {
                                ok: true,
                                reachable: false,
                                status: 0,
                                error: actionErrorText(e),
                                mode: probeMode,
                                base_url: draftPrivate.url,
                            });
                        }
                    }
                    if (probeMode === "private" && typeof draftPrivate.secret === "string" && draftPrivate.secret.trim()) {
                        token = draftPrivate.secret.trim();
                    }
                    else if (probeMode === "private" && baseUrl === state.cloudConfig.private.url) {
                        token = state.cloudConfig.private.secret;
                    }
                    else if (probeMode === "shared" && state.cloudConfig.mode === "shared") {
                        token = state.creds?.accessToken || "";
                    }
                    const reasonOf = (e) => {
                        const err = e;
                        const cause = err && err.cause ? err.cause : null;
                        const detail = (cause && (cause.code || cause.message)) || (err && err.message) || String(e);
                        return String(detail);
                    };
                    const controller = new AbortController();
                    const timer = setTimeout(() => controller.abort(), CLOUD_PROBE_TIMEOUT_MS);
                    const started = Date.now();
                    let health;
                    try {
                        const res = await fetch(baseUrl + "/v1/health", { signal: controller.signal });
                        health = { reachable: res.ok, status: res.status, ...(res.ok ? await res.json() : {}) };
                    }
                    catch (e) {
                        health = { reachable: false, status: 0, error: reasonOf(e) };
                    }
                    finally {
                        clearTimeout(timer);
                    }
                    let account = null;
                    if (token) {
                        try {
                            const res = await fetch(baseUrl + "/v1/me", {
                                headers: { authorization: "Bearer " + token },
                            });
                            if (res.ok)
                                account = await res.json();
                            else if (res.status === 401)
                                account = { unauthorized: true };
                        }
                        catch {
                            account = null;
                        }
                    }
                    return send(200, {
                        ok: true,
                        ...health,
                        base_url: baseUrl,
                        latency_ms: Date.now() - started,
                        authorized: Boolean(account && !account.unauthorized),
                        unauthorized: Boolean(account && account.unauthorized),
                        user: account && !account.unauthorized ? account.user : null,
                        devices: account && !account.unauthorized && Array.isArray(account.devices) ? account.devices : [],
                        mode: probeMode,
                    });
                }
                if (p === "/account/wecom/callback" && (m === "GET" || m === "HEAD")) {
                    return handleWecomCallbackRequest(req, res, url);
                }
                if (p === "/account" && m === "GET") {
                    try {
                        const home = accountHome();
                        const account = loadAccount(home);
                        const config = loadWecomConfig(home);
                        return send(200, {
                            ok: true,
                            ...publicAccount(account),
                            wecom_configured: publicWecomConfig(config, wecomDefaultCallback(req)).configured,
                        });
                    }
                    catch (e) {
                        return send(500, { ok: false, error: actionErrorText(e) });
                    }
                }
                if (p === "/sync/account" && m === "GET") {
                    reloadCloudConfigFromDisk?.();
                    // 云端连不上不等于「没配置云端」：类型照已保存的配置回显，另用 cloud_reachable
                    // 说明这一轮探测结果，界面才能区分「仅本机」与「私人云端但服务没起来」。
                    const cloudMode = state.cloudConfig.mode;
                    if (!state.creds)
                        return send(200, { ok: true, logged_in: false, mode: cloudMode, cloud_reachable: null });
                    try {
                        const me = await cloudFetch("/v1/me", undefined, true, CLOUD_PROBE_TIMEOUT_MS);
                        return send(200, { ok: true, logged_in: true, mode: cloudMode, cloud_reachable: true, user: me.user, devices: me.devices });
                    }
                    catch (e) {
                        return send(200, {
                            ok: true,
                            logged_in: false,
                            mode: cloudMode,
                            cloud_reachable: false,
                            cloud_error: actionErrorText(e),
                        });
                    }
                }
                if (p === "/device" && m === "GET") {
                    // 只读本机、不探测云端：云端连不上时这张卡仍要能说清「这台机器是谁」。
                    // 字段由 buildDeviceInfo 逐个挑，密钥/令牌一律不进入返回体。
                    const identity = state.creds ? ensureSyncIdentity() : null;
                    const status = new SyncEngine({
                        db: state.db,
                        domains: syncDomains(),
                        transport: syncTransport,
                        clock,
                        userId: identity?.userId ?? "",
                        deviceId: identity?.deviceId ?? "",
                        epoch: identity?.epoch ?? "",
                        onEvent: onSyncEvent,
                    }).status();
                    return send(200, buildDeviceInfo({
                        db: state.db,
                        dbPath: String(dbPath ?? ""),
                        dataDir: String(dataDir ?? ""),
                        shellVersion: SHELL_VERSION,
                        cloudConfig: state.cloudConfig,
                        creds: state.creds ? { userId: state.creds.userId, deviceId: state.creds.deviceId } : null,
                        sync: status,
                        hostname: hostname(),
                        env: process.env,
                    }));
                }
                if ((p === "/sync/login" || p === "/account/login") && m === "POST") {
                    if (state.cloudConfig.mode !== "shared") {
                        return send(400, { ok: false, error: "当前云端类型不是共享云端" });
                    }
                    const b = await bodyOf();
                    const deviceId = state.creds?.deviceId ?? "shell-" + Math.random().toString(36).slice(2, 10);
                    const r = await cloudFetch(b.signup ? "/v1/auth/signup" : "/v1/auth/login", {
                        method: "POST",
                        json: { email: b.email, password: b.password, device_id: deviceId, device_name: "DSH Web" },
                    });
                    if (r.ok) {
                        if (!adoptCloudCreds(r, deviceId))
                            return send(502, { ok: false, code: "bad_login_response", error: "云端登录响应缺少凭据" });
                    }
                    return send(r.ok ? 200 : 401, r);
                }
                if (p === "/account/type" && m === "POST") {
                    try {
                        const home = accountHome();
                        const b = await bodyOf();
                        const type = String(b.type ?? "");
                        if (!isAccountType(type))
                            return send(400, { ok: false, error: "账号类型只能是 local 或 wecom" });
                        const current = loadAccount(home);
                        const saved = saveAccount(home, { type, wecom: current.wecom });
                        if (type === "local")
                            wecomLogins.clear();
                        emit("account-changed", { type, logged_in: type === "wecom" && Boolean(saved.wecom) });
                        return send(200, { ok: true, ...publicAccount(saved) });
                    }
                    catch (e) {
                        return send(500, { ok: false, error: actionErrorText(e) });
                    }
                }
                if (p === "/account/wecom/config" && m === "GET") {
                    try {
                        const home = accountHome();
                        const config = loadWecomConfig(home);
                        const callback = wecomDefaultCallback(req);
                        return send(200, {
                            ok: true,
                            ...publicWecomConfig(config, callback),
                            callback_url: callback,
                        });
                    }
                    catch (e) {
                        return send(500, { ok: false, error: actionErrorText(e) });
                    }
                }
                if (p === "/account/wecom/config" && m === "POST") {
                    try {
                        const home = accountHome();
                        const b = await bodyOf();
                        const next = applyWecomConfigPatch(loadWecomConfig(home), b);
                        const saved = saveWecomConfig(home, next);
                        wecomLogins.clear();
                        const callback = wecomDefaultCallback(req);
                        return send(200, {
                            ok: true,
                            ...publicWecomConfig(saved, callback),
                            callback_url: callback,
                        });
                    }
                    catch (e) {
                        return send(400, { ok: false, error: actionErrorText(e) });
                    }
                }
                if (p === "/account/wecom/start" && m === "POST") {
                    try {
                        const home = accountHome();
                        const b = await bodyOf();
                        const config = loadWecomConfig(home);
                        const defaultCallback = wecomDefaultCallback(req);
                        const problem = wecomConfigError(config, defaultCallback);
                        if (problem)
                            return send(400, { ok: false, code: "wecom_not_configured", error: problem });
                        const stateToken = randomUUID();
                        const authorizeUrl = wecomAuthorizeUrl(config, stateToken, defaultCallback);
                        const qrUrl = wecomQrUrl(config, stateToken, defaultCallback);
                        const now = Date.now();
                        wecomLogins.set(stateToken, {
                            state: stateToken,
                            status: "pending",
                            error: "",
                            startedAt: now,
                            expiresAt: now + WECOM_LOGIN_TTL_MS,
                            returnUrl: safeReturnUrl(b.return_url),
                            lang: b.lang === "en" ? "en" : "zh",
                        });
                        pruneWecomLogins(now);
                        return send(200, {
                            ok: true,
                            status: "pending",
                            login_id: stateToken,
                            authorize_url: authorizeUrl,
                            qr_url: qrUrl,
                            expires_in: Math.floor(WECOM_LOGIN_TTL_MS / 1000),
                        });
                    }
                    catch (e) {
                        return send(500, { ok: false, error: actionErrorText(e) });
                    }
                }
                if (p === "/account/wecom/status" && m === "GET") {
                    try {
                        const id = String(url.searchParams.get("id") ?? url.searchParams.get("login_id") ?? url.searchParams.get("state") ?? "");
                        pruneWecomLogins();
                        const pending = id
                            ? wecomLogins.get(id)
                            : wecomLogins.size === 1 ? [...wecomLogins.values()][0] : null;
                        if (!pending) {
                            return send(404, { ok: false, code: "wecom_expired", status: "expired", error: "企业微信登录已过期，请重新扫码" });
                        }
                        if (pending.status === "done") {
                            return send(200, {
                                ok: true,
                                status: "done",
                                logged_in: true,
                                account: publicAccount(loadAccount(accountHome())),
                                warning: pending.warning || "",
                            });
                        }
                        if (pending.status === "error")
                            return send(200, { ok: false, status: "error", error: pending.error || "企业微信登录失败" });
                        return send(200, { ok: true, status: "pending" });
                    }
                    catch (e) {
                        return send(500, { ok: false, error: actionErrorText(e) });
                    }
                }
                if (p === "/account/wecom/complete" && m === "POST") {
                    const b = await bodyOf();
                    const stateToken = String(b.state ?? b.login_id ?? "");
                    const code = String(b.code ?? "");
                    if (!stateToken || !code)
                        return send(400, { ok: false, error: "缺少企业微信授权码或 state" });
                    const result = await completeWecomLogin(stateToken, code);
                    if (!result.ok)
                        return send(400, { ok: false, error: result.error });
                    return send(200, {
                        ok: true,
                        status: "done",
                        logged_in: true,
                        account: result.account,
                        warning: result.warning || "",
                    });
                }
                if (p === "/account/wecom/cancel" && m === "POST") {
                    const b = await bodyOf();
                    const id = String(b.login_id ?? b.loginId ?? b.id ?? b.state ?? "");
                    if (id)
                        wecomLogins.delete(id);
                    else
                        wecomLogins.clear();
                    return send(200, { ok: true });
                }
                if (p === "/account/wecom/logout" && m === "POST") {
                    try {
                        const saved = saveAccount(accountHome(), { type: "local", wecom: null });
                        wecomLogins.clear();
                        emit("account-changed", { type: "local", logged_in: false });
                        return send(200, { ok: true, ...publicAccount(saved) });
                    }
                    catch (e) {
                        return send(500, { ok: false, error: actionErrorText(e) });
                    }
                }
                if ((p === "/sync/logout" || p === "/account/logout") && m === "POST") {
                    if (state.cloudConfig.mode === "private") {
                        return send(400, { ok: false, error: "私人云端不需要退出登录，请在云端设置中停用" });
                    }
                    state.creds = null;
                    saveCreds(null);
                    cloudHealthCache = null;
                    emit("account-changed", { logged_in: false });
                    onCredsChanged?.();
                    return send(200, { ok: true });
                }
                return send(404, { ok: false, error: "no route " + m + " " + p });
            }
            catch (e) {
                return send(500, { ok: false, error: actionErrorText(e) });
            }
        },
    }, "workbench-http"), "workbench-http");
    return { runSync, cloudRequest };
}
