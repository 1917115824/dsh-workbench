/**
 * 宿主统一配置中心：配置声明的登记、当前方案与覆盖项的读写、变更定向通知。
 *
 * 所有权：配置项定义与「配置方案」由宿主维护（表 host_config_scheme，按 domain 区分），
 * 插件只在 registerDomain 里声明 schema，并在内存里缓存当前生效值。
 * 插件自带默认方案不入库：values() 的顺序恒为「声明默认值 → 当前方案覆盖项」。
 *
 * 本模块不依赖 HTTP 与 UI，便于单测直接灌一个内存库。
 */
import { randomUUID } from "node:crypto";
import { HOST_META_DOMAIN, metaDelete, metaGet, metaSet } from "../core/index.js";
import { CONFIG_POINTER_KEY, clearLegacyPointers, readLegacyPointer } from "./config-pointer.js";
import { validateConfigConditions } from "./config-condition.js";
/** 统一方案表：一行一个方案，domain 区分归属，data 只存覆盖项。 */
export const CONFIG_TABLE = "host_config_scheme";
export { LEGACY_POINTER_PREFIX } from "./config-pointer.js";
const TABLE_SQL = `CREATE TABLE IF NOT EXISTS ${CONFIG_TABLE} (
  id TEXT PRIMARY KEY,
  domain TEXT NOT NULL,
  name TEXT NOT NULL,
  data TEXT NOT NULL DEFAULT '{}',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER,
  rev INTEGER NOT NULL DEFAULT 1
)`;
function fail(message) {
    throw new Error(message);
}
/** 校验一份声明；非法声明在注册阶段就失败，而不是等到配置页渲染时。 */
export function validateConfigDecl(domain, decl) {
    if (!decl || typeof decl !== "object")
        fail("配置声明必须是对象：" + domain);
    const groups = Array.isArray(decl.groups) ? decl.groups : [];
    const items = Array.isArray(decl.items) ? decl.items : [];
    if (!items.length)
        fail("配置声明没有任何配置项：" + domain);
    const groupKeys = new Set();
    for (const group of groups) {
        const key = String(group?.key ?? "").trim();
        if (!key)
            fail("配置分组缺少 key：" + domain);
        if (groupKeys.has(key))
            fail("配置分组 key 重复：" + domain + " / " + key);
        groupKeys.add(key);
    }
    const seen = new Set();
    for (const item of items) {
        const key = String(item?.key ?? "").trim();
        if (!key)
            fail("配置项缺少 key：" + domain);
        if (seen.has(key))
            fail("配置项 key 重复：" + domain + " / " + key);
        seen.add(key);
        if (!String(item.name ?? "").trim())
            fail("配置项缺少名称：" + domain + " / " + key);
        if (groupKeys.size && !groupKeys.has(String(item.group ?? ""))) {
            fail("配置项分组不存在：" + domain + " / " + key + " -> " + String(item.group ?? ""));
        }
        checkItemShape(domain, item);
    }
    validateConfigConditions(domain, items);
    if (decl.defaultScheme && decl.defaultScheme.data) {
        for (const key of Object.keys(decl.defaultScheme.data)) {
            if (!seen.has(key))
                fail("默认方案引用了未声明的配置项：" + domain + " / " + key);
        }
    }
}
/** 按 valueType 与控件约束校验一个值；写入口与默认值都走这里，避免两套口径。 */
function coerceItemValue(domain, item, raw) {
    const label = "配置项 " + domain + " / " + item.key;
    switch (item.valueType) {
        case "boolean": {
            if (typeof raw === "boolean")
                return raw;
            const text = String(raw === undefined || raw === null ? "" : raw).trim().toLowerCase();
            if (["1", "true", "yes", "on"].includes(text))
                return true;
            if (["0", "false", "no", "off"].includes(text))
                return false;
            fail(label + " 只能是 true/false");
        }
        case "number": {
            const num = Number(raw);
            if (!Number.isFinite(num))
                fail(label + " 必须是数字");
            const value = item.uiType === "slider" || item.step === undefined || item.step === 1 ? Math.round(num) : num;
            if (item.min !== undefined && value < item.min)
                fail(label + " 不能小于 " + item.min);
            if (item.max !== undefined && value > item.max)
                fail(label + " 不能大于 " + item.max);
            return value;
        }
        case "string[]": {
            if (!Array.isArray(raw))
                fail(label + " 必须是字符串数组");
            const list = raw.map((v) => String(v));
            if (item.options && item.options.length) {
                const allowed = new Set(item.options.map((o) => String(o.value)));
                const outside = list.filter((v) => !allowed.has(v));
                if (outside.length)
                    fail(label + " 含非法取值：" + outside.join("、"));
            }
            if (item.maxLength !== undefined && list.length > item.maxLength)
                fail(label + " 最多 " + item.maxLength + " 项");
            return [...new Set(list)];
        }
        default: {
            const text = String(raw ?? "");
            if (item.minLength !== undefined && text.length < item.minLength)
                fail(label + " 至少 " + item.minLength + " 个字符");
            if (item.maxLength !== undefined && text.length > item.maxLength)
                fail(label + " 最多 " + item.maxLength + " 个字符");
            if (item.pattern) {
                let re;
                try {
                    re = new RegExp(item.pattern);
                }
                catch {
                    fail(label + " 的 pattern 不是合法正则：" + item.pattern);
                }
                if (!re.test(text))
                    fail(label + " 不匹配 " + item.pattern);
            }
            if (item.options && item.options.length) {
                const allowed = new Set(item.options.map((o) => String(o.value)));
                if (!allowed.has(text))
                    fail(label + " 含非法取值：" + text);
            }
            return text;
        }
    }
}
function checkItemShape(domain, item) {
    const ui = String(item.uiType ?? "");
    if (!["switch", "slider", "input", "textarea", "select", "multiselect", "modules"].includes(ui)) {
        fail("未知配置控件类型：" + domain + " / " + item.key + " -> " + ui);
    }
    if (!["boolean", "number", "string", "string[]"].includes(String(item.valueType ?? ""))) {
        fail("未知配置值类型：" + domain + " / " + item.key + " -> " + String(item.valueType ?? ""));
    }
    if ((ui === "select" || ui === "multiselect") && !(Array.isArray(item.options) && item.options.length)) {
        fail("枚举类配置项必须声明 options：" + domain + " / " + item.key);
    }
    if (ui === "switch" && item.valueType !== "boolean")
        fail("switch 控件的值类型必须是 boolean：" + domain + " / " + item.key);
    if ((ui === "slider") && item.valueType !== "number")
        fail("slider 控件的值类型必须是 number：" + domain + " / " + item.key);
    // 默认值必须合法：声明写错了在注册阶段就暴露，而不是等用户打开配置页才炸。
    // 未声明默认值时由 values() 按 valueType 给零值（false / 0 / "" / []），不走这里的校验。
    if (item.default !== undefined)
        coerceItemValue(domain, item, item.default);
}
export function createConfigCenter(options) {
    const { db } = options;
    const now = options.now ?? (() => Date.now());
    const log = options.log ?? (() => { });
    let notify = options.notify;
    db.exec(TABLE_SQL);
    db.exec("CREATE INDEX IF NOT EXISTS idx_host_config_scheme_domain ON " + CONFIG_TABLE + "(domain)");
    const decls = new Map();
    const listeners = new Map();
    /**
     * 指针存在**该域自己的 meta 域**下（domain=<域 id>, key=configScheme.active），
     * 也就是「哪个方案是当前」由插件自己持有，宿主只负责按域读写。
     * 仍然按设备成立，不参与云同步、不进备份包。
     */
    function readPointer(domain) {
        const own = metaGet(db, domain, CONFIG_POINTER_KEY);
        if (own)
            return own;
        const legacy = readLegacyPointer(db, domain);
        if (!legacy)
            return null;
        // 兜底命中说明库还没被 openDb 的迁移搬过：就地搬到新位置并清掉旧键，避免每次读都回退。
        writePointer(domain, legacy);
        clearLegacyPointers(db, domain);
        log("[config] 方案指针搬到插件域 " + domain + " → " + legacy);
        return legacy;
    }
    function writePointer(domain, id) {
        if (id === null) {
            metaDelete(db, domain, CONFIG_POINTER_KEY);
            // 回到默认也要把旧布局的残留清掉，否则下一次 readPointer 会把它们当兜底又捡回来。
            clearLegacyPointers(db, domain);
            return;
        }
        metaSet(db, domain, CONFIG_POINTER_KEY, id);
    }
    function toScheme(row) {
        let data = {};
        try {
            const parsed = JSON.parse(String(row.data ?? "{}"));
            if (parsed && typeof parsed === "object" && !Array.isArray(parsed))
                data = parsed;
        }
        catch {
            data = {};
        }
        return {
            id: String(row.id),
            domain: String(row.domain),
            name: String(row.name),
            data,
            createdAt: Number(row.created_at),
            updatedAt: Number(row.updated_at),
            rev: Number(row.rev ?? 1),
        };
    }
    function listSchemes(domain) {
        return db.prepare("SELECT * FROM " + CONFIG_TABLE + " WHERE domain=? AND deleted_at IS NULL ORDER BY created_at ASC, id ASC").all(domain).map(toScheme);
    }
    function findScheme(domain, id) {
        if (!id)
            return null;
        const row = db.prepare("SELECT * FROM " + CONFIG_TABLE + " WHERE id=? AND domain=? AND deleted_at IS NULL").get(id, domain);
        return row ? toScheme(row) : null;
    }
    function activeScheme(domain) {
        const id = readPointer(domain);
        const found = findScheme(domain, id);
        if (id && !found) {
            // 指针指向已删除方案：清掉指针，按默认配置处理（比静默返回空配置更可解释）。
            log("[config] 域 " + domain + " 的当前方案已不存在，" + id + " 指针已清理");
            writePointer(domain, null);
        }
        return found;
    }
    /** 未声明默认值时的零值：类型决定的空值，比 undefined 更好渲染也更好比较。 */
    function zeroValue(item) {
        switch (item.valueType) {
            case "boolean":
                return false;
            case "number":
                return Number(item.min ?? 0);
            case "string[]":
                return [];
            default:
                return "";
        }
    }
    function defaults(domain) {
        const decl = decls.get(domain);
        const out = {};
        if (!decl)
            return out;
        for (const item of decl.items) {
            const raw = decl.defaultScheme && Object.hasOwn(decl.defaultScheme.data ?? {}, item.key)
                ? decl.defaultScheme.data[item.key]
                : item.default === undefined
                    ? zeroValue(item)
                    : item.default;
            try {
                out[item.key] = coerceItemValue(domain, item, raw);
            }
            catch (error) {
                // 默认值声明错误已在 validateConfigDecl 拦下；这里兜底只是不让读路径崩。
                log("[config] " + domain + " / " + item.key + " 默认值非法：" + String(error?.message ?? error));
                out[item.key] = raw;
            }
        }
        return out;
    }
    function values(domain) {
        const base = defaults(domain);
        const scheme = activeScheme(domain);
        if (!scheme)
            return base;
        const decl = decls.get(domain);
        for (const [key, value] of Object.entries(scheme.data)) {
            if (decl && !decl.items.some((item) => item.key === key))
                continue;
            base[key] = value;
        }
        return base;
    }
    function itemOf(domain, key) {
        const decl = decls.get(domain) ?? fail("域 " + domain + " 没有声明配置");
        const item = decl.items.find((it) => it.key === key);
        if (!item)
            fail("未知配置项：" + domain + " / " + key);
        return item;
    }
    function insertScheme(domain, name, data) {
        const ts = now();
        const row = { id: randomUUID(), domain, name, data: JSON.stringify(data), createdAt: ts, updatedAt: ts, rev: 1 };
        db.prepare("INSERT INTO " + CONFIG_TABLE + " (id,domain,name,data,created_at,updated_at,deleted_at,rev) VALUES (?,?,?,?,?,?,NULL,?)")
            .run(row.id, row.domain, row.name, row.data, row.createdAt, row.updatedAt, row.rev);
        return { ...row, data };
    }
    function saveScheme(scheme, data, name) {
        const ts = now();
        const nextRev = scheme.rev + 1;
        db.prepare("UPDATE " + CONFIG_TABLE + " SET name=?, data=?, updated_at=?, rev=? WHERE id=? AND domain=?")
            .run(name ?? scheme.name, JSON.stringify(data), ts, nextRev, scheme.id, scheme.domain);
        scheme.data = data;
        scheme.name = name ?? scheme.name;
        scheme.updatedAt = ts;
        scheme.rev = nextRev;
    }
    function fire(domain, change) {
        const set = listeners.get(domain);
        if (set) {
            for (const listener of [...set]) {
                try {
                    listener(change);
                }
                catch (error) {
                    log("[config] " + domain + " 的配置监听抛错：" + String(error?.message ?? error));
                }
            }
        }
        if (notify) {
            try {
                notify(domain, change);
            }
            catch (error) {
                log("[config] 配置变更通知失败：" + String(error?.message ?? error));
            }
        }
    }
    /** 有效值差异：只报告真的变了的项。空数组表示这次操作对插件没有可见影响。 */
    function diffValues(a, b) {
        const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
        const out = [];
        for (const key of keys) {
            if (JSON.stringify(a[key]) !== JSON.stringify(b[key]))
                out.push(key);
        }
        return out;
    }
    /**
     * 一次写操作后的统一收尾：只有「生效值」真的变了才广播。
     * 重复切换到同一个方案、把同一批值再存一遍都不会产生通知（视觉与事件都不抖）。
     */
    function settle(domain, reason, before) {
        const change = { reason, itemKeys: diffValues(before, values(domain)) };
        if (change.itemKeys.length)
            fire(domain, change);
        return change;
    }
    function ensureWritableScheme(domain) {
        const current = activeScheme(domain);
        if (current)
            return { scheme: current, created: false };
        const scheme = insertScheme(domain, "本机配置", {});
        writePointer(domain, scheme.id);
        return { scheme, created: true };
    }
    const center = {
        CONFIG_TABLE,
        /** 注册（或热重载覆盖）一个域的配置声明。 */
        register(domain, decl) {
            validateConfigDecl(domain, decl);
            decls.set(domain, {
                ...decl,
                groups: [...(decl.groups ?? [])].sort((a, b) => Number(a.order ?? 0) - Number(b.order ?? 0)),
                items: [...(decl.items ?? [])].sort((a, b) => Number(a.order ?? 0) - Number(b.order ?? 0)),
            });
        },
        has(domain) {
            return decls.has(domain);
        },
        decl(domain) {
            return decls.get(domain) ?? null;
        },
        /** 声明了配置的域 id（按注册顺序）。 */
        domains() {
            return [...decls.keys()];
        },
        defaults,
        values,
        listSchemes,
        activeScheme,
        /** 当前值里哪些是当前方案覆盖项（配置页「已改」标记与重置按钮用）。 */
        overrides(domain) {
            const scheme = activeScheme(domain);
            if (!scheme)
                return {};
            const decl = decls.get(domain);
            const out = {};
            for (const [key, value] of Object.entries(scheme.data)) {
                if (decl && !decl.items.some((item) => item.key === key))
                    continue;
                out[key] = value;
            }
            return out;
        },
        set(domain, input) {
            if (!decls.has(domain))
                fail("域 " + domain + " 没有声明配置");
            if (!input || typeof input !== "object" || Array.isArray(input))
                fail("values 必须是对象");
            const entries = Object.entries(input);
            if (!entries.length)
                fail("没有要保存的配置项");
            const before = values(domain);
            const changed = [];
            for (const [key, raw] of entries) {
                changed.push({ key, value: coerceItemValue(domain, itemOf(domain, key), raw) });
            }
            // 一模一样地再存一遍：不写库、不涨 rev、不投递，连创建方案也省掉。
            if (changed.every((entry) => JSON.stringify(before[entry.key]) === JSON.stringify(entry.value))) {
                return { reason: "set", itemKeys: [], changed };
            }
            const { scheme, created } = ensureWritableScheme(domain);
            const data = { ...scheme.data };
            for (const entry of changed)
                data[entry.key] = entry.value;
            saveScheme(scheme, data);
            if (created)
                log("[config] " + domain + " 已创建本机配置方案并激活");
            return { ...settle(domain, "set", before), changed };
        },
        reset(domain, keys) {
            if (!decls.has(domain))
                fail("域 " + domain + " 没有声明配置");
            const decl = decls.get(domain);
            const targets = Array.isArray(keys) && keys.length ? keys.map(String) : decl.items.map((item) => item.key);
            const before = values(domain);
            const scheme = activeScheme(domain);
            if (scheme) {
                const data = { ...scheme.data };
                for (const key of targets) {
                    itemOf(domain, key);
                    delete data[key];
                }
                saveScheme(scheme, data);
            }
            return { ...settle(domain, "reset", before), reset: targets };
        },
        createScheme(domain, name, from = "current") {
            if (!decls.has(domain))
                fail("域 " + domain + " 没有声明配置");
            const title = String(name ?? "").trim();
            if (!title || title.length > 100)
                fail("方案名称须为 1–100 字");
            const before = values(domain);
            const data = from === "default" ? {} : { ...(activeScheme(domain)?.data ?? {}) };
            const scheme = insertScheme(domain, title, data);
            writePointer(domain, scheme.id);
            settle(domain, "scheme", before);
            return scheme;
        },
        renameScheme(domain, id, name) {
            const scheme = findScheme(domain, String(id)) ?? fail("找不到配置方案：" + String(id));
            const title = String(name ?? "").trim();
            if (!title || title.length > 100)
                fail("方案名称须为 1–100 字");
            const before = values(domain);
            saveScheme(scheme, scheme.data, title);
            // 改名不改生效值：settle 不会投递事件，页面靠 action 回执自己刷新。
            settle(domain, "scheme", before);
            return scheme;
        },
        deleteScheme(domain, id) {
            const scheme = findScheme(domain, String(id)) ?? fail("找不到配置方案：" + String(id));
            const before = values(domain);
            const ts = now();
            db.prepare("UPDATE " + CONFIG_TABLE + " SET deleted_at=?, updated_at=?, rev=? WHERE id=? AND domain=?")
                .run(ts, ts, scheme.rev + 1, scheme.id, domain);
            if (readPointer(domain) === scheme.id)
                writePointer(domain, null);
            settle(domain, "scheme", before);
        },
        activateScheme(domain, id) {
            if (id !== null)
                findScheme(domain, String(id)) ?? fail("找不到配置方案：" + String(id));
            const before = values(domain);
            writePointer(domain, id === null ? null : String(id));
            settle(domain, "scheme", before);
        },
        /** 插件侧的配置句柄：读当前值 + 订阅本域变更；不再暴露写入口给插件。 */
        api(domain) {
            return {
                domain,
                values: () => values(domain),
                scheme: () => {
                    const scheme = activeScheme(domain);
                    return scheme ? { id: scheme.id, name: scheme.name } : null;
                },
                onChange: (listener) => {
                    if (typeof listener !== "function")
                        return () => { };
                    let set = listeners.get(domain);
                    if (!set) {
                        set = new Set();
                        listeners.set(domain, set);
                    }
                    set.add(listener);
                    return () => {
                        set.delete(listener);
                    };
                },
            };
        },
        /**
         * 旧表迁移：把各插件 `<domain>_config_scheme` 的行搬进统一表。
         * 幂等：按 (domain, 名称, 创建时间) 去重；旧表的当前方案指针沿用同一个 meta 键，
         * 所以迁移后「哪个方案是当前」无需额外映射。返回每个域搬了多少行。
         */
        migrateLegacy(legacy) {
            const moved = {};
            for (const { domain, table, legacyPointer } of legacy) {
                let rows = [];
                try {
                    rows = db.prepare("SELECT * FROM " + table + " ORDER BY created_at ASC").all();
                }
                catch {
                    continue; // 旧表不存在：该插件本版本已不再建，跳过
                }
                if (!rows.length)
                    continue;
                let count = 0;
                for (const row of rows) {
                    const id = String(row.id);
                    const exists = db.prepare("SELECT 1 FROM " + CONFIG_TABLE + " WHERE id=?").get(id);
                    if (exists)
                        continue;
                    const deleted = row.deleted_at === undefined || row.deleted_at === null ? null : Number(row.deleted_at);
                    let data = "{}";
                    try {
                        const parsed = typeof row.data === "string" ? JSON.parse(row.data) : row.data;
                        data = JSON.stringify(parsed && typeof parsed === "object" ? parsed : {});
                    }
                    catch {
                        data = "{}";
                    }
                    db.prepare("INSERT INTO " + CONFIG_TABLE + " (id,domain,name,data,created_at,updated_at,deleted_at,rev) VALUES (?,?,?,?,?,?,?,?)")
                        .run(id, domain, String(row.name ?? "本机配置"), data, Number(row.created_at ?? now()), Number(row.updated_at ?? now()), deleted, Number(row.rev ?? 1));
                    count += 1;
                }
                // 当前方案指针沿用旧项的语义：旧库里指到哪个方案，升级后还是那个方案。
                if (!readPointer(domain)) {
                    const pointer = legacyPointer
                        ? (metaGet(db, HOST_META_DOMAIN, legacyPointer) ?? metaGet(db, domain, legacyPointer))
                        : null;
                    const wanted = pointer ? pointer : "";
                    if (wanted && findScheme(domain, wanted)) {
                        writePointer(domain, wanted);
                        log("[config] 沿用旧方案指针 " + domain + " → " + wanted + "（" + legacyPointer + "）");
                    }
                    else if (wanted) {
                        log("[config] 旧方案指针指向不存在的方案，忽略：" + domain + " → " + wanted);
                    }
                }
                moved[domain] = count;
                if (count)
                    log("[config] 迁移 " + domain + " 配置方案 " + count + " 条（" + table + " → " + CONFIG_TABLE + "）");
            }
            return moved;
        },
        /**
         * 外部直接落库后（备份导入、云端同步应用）让该域重新广播一次。
         * 这类变更不是从配置中心写入口进来的，没有「之前的值」可比，所以按当前全部配置项广播，
         * 插件据此重建内存缓存；不改库、不涨 rev、不写变更日志。
         */
        poke(domain, reason = "scheme") {
            const decl = decls.get(domain);
            if (!decl)
                return;
            fire(domain, { reason, itemKeys: decl.items.map((item) => item.key) });
        },
        /** 测试与宿主热更新用：替换通知钩子。 */
        setNotify(fn) {
            notify = fn;
        },
    };
    return center;
}
