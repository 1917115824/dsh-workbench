/**
 * 本地账号与企业微信登录。
 *
 * 账号类型只有 local（本地）与 wecom（企业微信登录），不依赖共享云端：
 * 企业微信应用配置、登录结果都只落在宿主本机（文件权限 0600），
 * 共享云端的同步账号仍单独保存在 cloud-creds.json。
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

export const ACCOUNT_TYPES = ["local", "wecom"];
export const ACCOUNT_FILE = "account.json";
export const WECOM_CONFIG_FILE = "wecom-config.json";

export function isAccountType(value) {
    return typeof value === "string" && ACCOUNT_TYPES.includes(value);
}

function readJson(file, fallback) {
    try {
        return JSON.parse(readFileSync(file, "utf8"));
    }
    catch {
        return fallback;
    }
}

function writeJson(file, value) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify(value, null, 2), { mode: 0o600 });
}

export function normalizeWecomUser(raw) {
    const u = raw && typeof raw === "object" ? raw : {};
    const departments = Array.isArray(u.department) ? u.department : [];
    return {
        corp_id: String(u.corp_id ?? u.corpId ?? ""),
        agent_id: String(u.agent_id ?? u.agentId ?? ""),
        userid: String(u.userid ?? u.userId ?? ""),
        name: String(u.name ?? ""),
        email: String(u.email ?? ""),
        mobile: String(u.mobile ?? ""),
        avatar: String(u.avatar ?? ""),
        department: departments.map((x) => Number(x)).filter((x) => Number.isFinite(x)),
        position: String(u.position ?? ""),
        logged_in_at: Number(u.logged_in_at ?? u.loggedInAt ?? 0) || 0,
    };
}

export function loadAccount(home) {
    const raw = readJson(join(home, ACCOUNT_FILE), {}) || {};
    const type = isAccountType(raw.type) ? raw.type : "local";
    const normalized = normalizeWecomUser(raw.wecom);
    const wecom = normalized.userid ? normalized : null;
    return { type, wecom };
}

export function saveAccount(home, account) {
    const normalized = normalizeWecomUser(account?.wecom);
    const value = {
        type: isAccountType(account?.type) ? account.type : "local",
        wecom: normalized.userid ? normalized : null,
    };
    writeJson(join(home, ACCOUNT_FILE), value);
    return value;
}

export function publicAccount(account) {
    const type = isAccountType(account?.type) ? account.type : "local";
    const normalized = normalizeWecomUser(account?.wecom);
    const wecom = normalized.userid ? normalized : null;
    return {
        type,
        logged_in: type === "wecom" && Boolean(wecom),
        wecom_logged_in: Boolean(wecom),
        wecom,
    };
}

export function loadWecomConfig(home) {
    const raw = readJson(join(home, WECOM_CONFIG_FILE), {}) || {};
    return {
        corpId: String(raw.corpId ?? raw.corp_id ?? "").trim(),
        agentId: String(raw.agentId ?? raw.agent_id ?? "").trim(),
        secret: String(raw.secret ?? "").trim(),
        redirectUri: String(raw.redirectUri ?? raw.redirect_uri ?? "").trim(),
    };
}

export function saveWecomConfig(home, config) {
    const value = {
        corpId: String(config?.corpId ?? "").trim(),
        agentId: String(config?.agentId ?? "").trim(),
        secret: String(config?.secret ?? "").trim(),
        redirectUri: String(config?.redirectUri ?? "").trim(),
    };
    writeJson(join(home, WECOM_CONFIG_FILE), value);
    return value;
}

export function publicWecomConfig(config, defaultRedirect = "") {
    const redirectUri = String(config?.redirectUri || defaultRedirect || "").trim();
    return {
        configured: Boolean(config?.corpId && config?.agentId && config?.secret && redirectUri),
        corp_id: String(config?.corpId ?? ""),
        agent_id: String(config?.agentId ?? ""),
        redirect_uri: redirectUri,
        has_secret: Boolean(config?.secret),
    };
}

function validateHttpUrl(raw, label) {
    let url;
    try {
        url = new URL(raw);
    }
    catch {
        throw new Error(label + "不是合法的完整地址：" + raw);
    }
    if (url.protocol !== "http:" && url.protocol !== "https:")
        throw new Error(label + "只支持 http:// 或 https://");
    return url.toString();
}

export function applyWecomConfigPatch(base, body) {
    const corpId = body?.corp_id !== undefined ? String(body.corp_id).trim() : base.corpId;
    const agentId = body?.agent_id !== undefined ? String(body.agent_id).trim() : base.agentId;
    let secret = base.secret;
    if (typeof body?.secret === "string" && body.secret.trim())
        secret = body.secret.trim();
    let redirectUri = body?.redirect_uri !== undefined ? String(body.redirect_uri).trim() : base.redirectUri;
    if (!corpId)
        throw new Error("请填写企业 ID");
    if (!agentId)
        throw new Error("请填写应用 ID（AgentId）");
    if (!secret)
        throw new Error("请填写应用 Secret");
    if (redirectUri)
        redirectUri = validateHttpUrl(redirectUri, "回调地址");
    return { corpId, agentId, secret, redirectUri };
}

export function wecomConfigError(config, defaultRedirect = "") {
    if (!config?.corpId)
        return "请先填写企业 ID";
    if (!config?.agentId)
        return "请先填写应用 ID（AgentId）";
    if (!config?.secret)
        return "请先填写应用 Secret";
    if (!(config.redirectUri || defaultRedirect))
        return "请先填写回调地址";
    return "";
}

export function wecomAuthorizeUrl(config, state, defaultRedirect = "") {
    const redirectUri = config.redirectUri || defaultRedirect;
    const query = new URLSearchParams({
        login_type: "CorpApp",
        appid: config.corpId,
        agentid: config.agentId,
        redirect_uri: redirectUri,
        state,
    });
    return "https://login.work.weixin.qq.com/wwlogin/sso/login?" + query.toString();
}

/** 工作台内嵌扫码页：用企业微信 jssdk 模式的二维码页，页面会通过 postMessage 回传回调地址。 */
export function wecomQrUrl(config, state, defaultRedirect = "") {
    const redirectUri = config.redirectUri || defaultRedirect;
    const query = new URLSearchParams({
        appid: config.corpId,
        agentid: config.agentId,
        redirect_uri: redirectUri,
        state,
        version: "1.2.7",
        login_type: "jssdk",
    });
    return "https://open.work.weixin.qq.com/wwopen/sso/qrConnect?" + query.toString();
}

export function wecomApiBase() {
    return String(process.env.WB_WECOM_API_BASE || "https://qyapi.weixin.qq.com").replace(/\/+$/, "");
}

export function wecomTimeoutMs() {
    const value = Number(process.env.WB_WECOM_TIMEOUT_MS);
    if (Number.isFinite(value) && value >= 3000)
        return Math.min(60_000, value);
    return 15_000;
}

function wecomProxyLabel() {
    const raw = String(process.env.HTTPS_PROXY || process.env.https_proxy
        || process.env.HTTP_PROXY || process.env.http_proxy || "").trim();
    if (!raw)
        return "";
    try {
        const url = new URL(raw);
        return url.protocol + "//" + url.host;
    }
    catch {
        return "已配置";
    }
}

function wecomFetchFailureDetail(error) {
    let cause = error?.cause;
    if (Array.isArray(cause?.errors) && cause.errors.length)
        cause = cause.errors[0];
    if (!cause)
        return "";
    const code = String(cause.code ?? cause.errno ?? "").trim();
    const message = String(cause.message ?? "").trim();
    if (code && message)
        return message.includes(code) ? message : code + " " + message;
    return message || code || String(cause);
}

function wecomFetchFailureHint(detail) {
    const text = String(detail || "").toUpperCase();
    const proxy = wecomProxyLabel();
    const proxyHint = proxy
        ? "；当前代理 " + proxy + "，若宿主在 WSL/容器内，127.0.0.1 指向宿主自身，请改用宿主机可达地址或开启镜像网络"
        : "；如宿主需经代理上网，请在 DSH 启动环境或 ~/.dsh/.env 配置 HTTPS_PROXY";
    if (/ENOTFOUND|EAI_AGAIN|EAI_NODATA/.test(text))
        return "（无法解析 qyapi.weixin.qq.com，请检查 DNS/网络" + proxyHint + "）";
    if (/ECONNREFUSED|ECONNRESET/.test(text))
        return "（连接被拒绝，请确认网络可用、代理已启动且地址端口可达" + proxyHint + "）";
    if (/ETIMEDOUT|UND_ERR_CONNECT_TIMEOUT|UND_ERR_HEADERS_TIMEOUT|UND_ERR_BODY_TIMEOUT/.test(text))
        return "（连接超时，请检查网络或代理" + proxyHint + "）";
    if (/CERT|SELF_SIGNED|UNABLE_TO_VERIFY|ERR_TLS/.test(text))
        return "（TLS 证书校验失败，请检查代理或网关是否拦截 HTTPS）";
    return "（请确认宿主能访问 qyapi.weixin.qq.com" + proxyHint + "）";
}

function wecomApiError(data) {
    const code = Number(data?.errcode ?? 0);
    const raw = String(data?.errmsg || "");
    let hint = "";
    if (code === 40001 || code === 40013)
        hint = "（企业 ID 或应用 Secret 不正确）";
    else if (code === 40014 || code === 42001)
        hint = "（access_token 无效或已过期）";
    else if (code === 40029 || code === 42003)
        hint = "（授权码无效或已过期，请重新扫码）";
    else if (code === 60020)
        hint = "（宿主出口 IP 不在该自建应用的「企业可信IP」列表：请到企业微信管理后台 → 应用管理 → 自建应用 → 应用详情 → 企业可信IP 添加）";
    else if (code === 60011)
        hint = "（应用没有读取该成员的权限）";
    else if (code === 60111)
        hint = "（企业成员不存在）";
    const error = new Error("企业微信接口失败（" + code + "）" + hint + (raw ? "：" + raw : ""));
    error.errcode = code;
    return error;
}

export async function wecomFetchJson(url, fetchImpl = globalThis.fetch, timeoutMs = wecomTimeoutMs()) {
    if (typeof fetchImpl !== "function")
        throw new Error("当前运行环境不支持网络请求");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        let res;
        try {
            res = await fetchImpl(url, { signal: controller.signal });
        }
        catch (e) {
            const aborted = e?.name === "AbortError" || controller.signal.aborted;
            if (aborted)
                throw new Error("企业微信接口请求失败：请求超时" + wecomFetchFailureHint(""));
            const detail = wecomFetchFailureDetail(e);
            const message = String(e?.message || e);
            const shown = detail && !message.includes(detail) ? message + "（" + detail + "）" : message;
            throw new Error("企业微信接口请求失败：" + shown + wecomFetchFailureHint(detail));
        }
        if (!res || !res.ok)
            throw new Error("企业微信接口返回 HTTP " + (res ? res.status : 0));
        let data;
        try {
            data = await res.json();
        }
        catch {
            if (controller.signal.aborted)
                throw new Error("企业微信接口请求失败：请求超时（读取响应超时）");
            throw new Error("企业微信接口返回格式不正确");
        }
        if (data && Number(data.errcode ?? 0) !== 0)
            throw wecomApiError(data);
        return data || {};
    }
    finally {
        clearTimeout(timer);
    }
}

/** 用扫码得到的 code 换企业微信成员资料；拒绝访客与停用成员。 */
export async function wecomExchangeCode(config, code, fetchImpl = globalThis.fetch) {
    const base = wecomApiBase();
    const token = await wecomFetchJson(base + "/cgi-bin/gettoken?corpid=" + encodeURIComponent(config.corpId)
        + "&corpsecret=" + encodeURIComponent(config.secret), fetchImpl);
    const accessToken = String(token.access_token || "");
    if (!accessToken)
        throw new Error("企业微信没有返回 access_token");
    const identity = await wecomFetchJson(base + "/cgi-bin/auth/getuserinfo?access_token=" + encodeURIComponent(accessToken)
        + "&code=" + encodeURIComponent(code), fetchImpl);
    if (identity.openid || identity.OpenId || identity.external_userid || identity.ExternalUserId)
        throw new Error("仅支持企业内部成员登录，企业微信访客不能作为登录账号");
    const userid = String(identity.userid ?? identity.UserId ?? "");
    if (!userid)
        throw new Error("企业微信没有返回成员账号（userid）");
    let detail = null;
    let warning = "";
    try {
        detail = await wecomFetchJson(base + "/cgi-bin/user/get?access_token=" + encodeURIComponent(accessToken)
            + "&userid=" + encodeURIComponent(userid), fetchImpl);
    }
    catch (e) {
        if (e?.errcode === 60011)
            warning = "应用没有读取成员资料的权限，仅保存成员账号";
        else
            throw e;
    }
    if (detail) {
        const status = detail.status === undefined ? 1 : Number(detail.status);
        if (status !== 1)
            throw new Error("企业微信成员未激活或已禁用，不能登录");
    }
    return {
        corp_id: config.corpId,
        agent_id: config.agentId,
        userid,
        name: String(detail?.name || userid),
        email: String(detail?.email || ""),
        mobile: String(detail?.mobile || ""),
        avatar: String(detail?.avatar || ""),
        department: Array.isArray(detail?.department) ? detail.department : [],
        position: String(detail?.position || ""),
        logged_in_at: Date.now(),
        warning,
    };
}
