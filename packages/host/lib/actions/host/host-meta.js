/**
 * 宿主 meta 记忆层的读写入口（wb-shell 域）。
 *
 * 为什么要有这两个 action：meta 表原来对所有插件敞开，谁都能 `INSERT INTO meta(k,v)`，
 * 于是同名 key 互相覆盖、卸载残留、也没法审计。改造后表按 (domain, key) 分区，
 * 插件只能经宿主注入的 `api.meta` 句柄读写自己那一份；界面与 agent 走这里的两个 action：
 *
 * - `wb.metaDataGet`：只读，ui / agent 都可用（agent 需要读配置指针、迁移标记这类状态）；
 * - `wb.metaDataSet`：写，**只给 ui**。写操作会改变插件行为（例如把某个域指到另一个配置方案），
 *   按「不允许 agent 直接改本机状态」的约定，agent 看不到也调不到。
 *
 * 这两个 action 是 meta 的唯一外部入口：插件侧句柄与这里共用 core/meta.ts 的实现，
 * 全仓库其余地方一条 meta SQL 都不该有。
 */
import { HOST_META_DOMAIN, metaDomains, metaGet, metaGetMany, metaList, metaSetMany } from "../../core/index.js";
/** 单次批量读 / 写的条数上限：够用，且不至于把整张表塞进一次返回。 */
export const META_BATCH_LIMIT = 200;
function domainOf(args) {
    const domain = args && args.domain;
    if (typeof domain !== "string" || !domain.trim()) {
        throw new Error("metaData 需要 domain（完整插件包名，例如 wb-addon-tasks；宿主自身是 wb-shell）");
    }
    return domain.trim();
}
function asWrite(item, index) {
    if (!item || typeof item !== "object")
        throw new Error("第 " + (index + 1) + " 条记录不是对象");
    const key = item.key;
    if (typeof key !== "string" || !key)
        throw new Error("第 " + (index + 1) + " 条记录缺少 key");
    const value = item.value === undefined ? null : item.value;
    if (value !== null && typeof value !== "string") {
        throw new Error("第 " + (index + 1) + " 条记录的 value 必须是字符串或 null（null 表示删除）");
    }
    return { key, value };
}
export function createHostMetaActions(db) {
    return new Map([
        [
            "wb.metaDataGet",
            {
                description: "读本机 meta 记忆层（按 domain 分区的键值表，重启不丢、不参与云同步与备份）。三种读法：给 key 读一条；给 keys 批量读；给 prefix 列一组（不给 key/keys/prefix 时列出该域全部）。" +
                    "domain 用完整插件包名（如 wb-addon-tasks、wb-addon-sites），宿主自身是 wb-shell。",
                origins: ["ui", "agent"],
                input: {
                    type: "object",
                    required: ["domain"],
                    additionalProperties: false,
                    properties: {
                        domain: { type: "string", description: "归属域：完整插件包名，宿主自身为 wb-shell" },
                        key: { type: "string", description: "读单个键" },
                        keys: { type: "array", maxItems: META_BATCH_LIMIT, items: { type: "string" }, description: "批量读多个键" },
                        prefix: { type: "string", description: "按键前缀列出（例如 configScheme.）" },
                    },
                },
                examples: [
                    { domain: "wb-shell", key: "configScheme.wb-addon-tasks.active" },
                    { domain: "wb-shell", prefix: "configScheme." },
                    { domain: "wb-addon-tasks", keys: ["task_schema_version"] },
                ],
                execute: (args) => {
                    const domain = domainOf(args);
                    const key = typeof args.key === "string" && args.key ? args.key : "";
                    const keys = Array.isArray(args.keys) ? args.keys.filter((k) => typeof k === "string" && k) : [];
                    const prefix = typeof args.prefix === "string" && args.prefix ? args.prefix : "";
                    const given = [key, keys.length, prefix].filter(Boolean).length;
                    if (given > 1)
                        throw new Error("key / keys / prefix 只能给一个");
                    if (key)
                        return { domain, mode: "key", key, value: metaGet(db, domain, key) };
                    if (keys.length) {
                        if (keys.length > META_BATCH_LIMIT)
                            throw new Error("一次最多读 " + META_BATCH_LIMIT + " 个键");
                        const values = metaGetMany(db, domain, keys);
                        return { domain, mode: "keys", entries: keys.map((k) => ({ key: k, v: values[k] })) };
                    }
                    const entries = metaList(db, domain, prefix || undefined).map((row) => ({ key: row.key, v: row.v }));
                    return { domain, mode: prefix ? "prefix" : "all", prefix: prefix || null, entries, count: entries.length };
                },
                render: (r) => {
                    if (r.mode === "key")
                        return r.domain + " / " + r.key + " = " + (r.value === null ? "（不存在）" : r.value);
                    const head = r.domain + (r.prefix ? " / " + r.prefix + "*" : "") + "：" + r.count + " 条";
                    return head + (r.count ? "\n" + r.entries.map((e) => e.key + " = " + (e.v === null ? "（不存在）" : e.v)).join("\n") : "");
                },
            },
        ],
        [
            "wb.metaDataSet",
            {
                description: "写本机 meta 记忆层：单条（key + value）或批量（entries），value 传 null 表示删除，整批在一个事务里。仅界面可调用，agent 无权写。" +
                    "domain 用完整插件包名，宿主自身是 wb-shell。改插件状态前请确认它读的就是这个键。",
                origins: ["ui"],
                input: {
                    type: "object",
                    required: ["domain"],
                    additionalProperties: false,
                    properties: {
                        domain: { type: "string", description: "归属域：完整插件包名，宿主自身为 wb-shell" },
                        key: { type: "string", description: "单条写入的键" },
                        value: { type: ["string", "null"], description: "单条写入的值；null 表示删除该键" },
                        entries: {
                            type: "array",
                            maxItems: META_BATCH_LIMIT,
                            description: "批量写入：[{key, value}]，value 为 null 表示删除",
                            items: {
                                type: "object",
                                required: ["key"],
                                additionalProperties: false,
                                properties: { key: { type: "string" }, value: { type: ["string", "null"] } },
                            },
                        },
                    },
                },
                examples: [
                    { domain: "wb-shell", key: "audit.retentionDays", value: "7" },
                    { domain: "wb-addon-tasks", entries: [{ key: "task_schema_version", value: "6" }] },
                    { domain: "wb-shell", key: "configScheme.wb-addon-tasks.active", value: null },
                ],
                execute: (args) => {
                    const domain = domainOf(args);
                    const hasSingle = args.key !== undefined && args.key !== null && args.key !== "";
                    const list = Array.isArray(args.entries) ? args.entries : [];
                    if (hasSingle && list.length)
                        throw new Error("单条写入与批量 entries 不能同时给");
                    if (!hasSingle && !list.length)
                        throw new Error("需要 key + value，或者 entries");
                    if (hasSingle && typeof args.key !== "string")
                        throw new Error("key 必须是字符串");
                    if (list.length > META_BATCH_LIMIT)
                        throw new Error("一次最多写 " + META_BATCH_LIMIT + " 条");
                    const writes = hasSingle
                        ? [asWrite({ key: args.key, value: args.value }, 0)]
                        : list.map(asWrite);
                    const total = metaSetMany(db, domain, writes);
                    const deleted = writes.filter((w) => w.value === null).length;
                    return { domain, total, written: total - deleted, deleted, keys: writes.map((w) => w.key) };
                },
                render: (r) => r.domain + "：写入 " + r.written + " 条、删除 " + r.deleted + " 条",
            },
        ],
        [
            "wb.metaDataDomains",
            {
                description: "列出本机 meta 里出现过的归属域及各自的键数量（不返回值），供界面排查迁移与残留。",
                origins: ["ui", "agent"],
                input: { type: "object", additionalProperties: false, properties: {} },
                examples: [{}],
                execute: () => {
                    const domains = metaDomains(db);
                    return { hostDomain: HOST_META_DOMAIN, domains, total: domains.reduce((sum, d) => sum + d.count, 0) };
                },
                render: (r) => r.domains.map((d) => d.domain + "：" + d.count + " 条").join("\n") || "meta 还是空的",
            },
        ],
    ]);
}
