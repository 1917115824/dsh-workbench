/**
 * @wb/sdk：DSH 原生业务插件与工作台宿主之间的契约。
 * dsh-workbench 是宿主；各业务插件是普通 cordis 插件，inject ["workbench"] 后在 apply 里调
 * ctx.workbench.registerDomain({...}) 注册自己的 action / view / 表。
 */
export { parseDomainRoles } from "./roles.js";
import { validateSharedTables } from "./domain-tables.js";
export * from "./domain-tables.js";
export * from "./display.js";
/** 全部来源，供默认值与界面多选使用。 */
export const ALL_ACTION_ORIGINS = ["ui", "plugin", "agent", "sync"];
/**
 * 声明形状自检：dev（NODE_ENV !== "production"）只 warn 并返回 false，production 直接抛错，
 * 免得带病声明上线。返回是否合法；宿主 registerDomain 另有一层同类校验。
 */
export function assertDomainDef(def) {
    const d = (def || {});
    const bad = [];
    const fail = (msg) => bad.push(msg);
    const badTable = (t) => (typeof t === "string" ? !t : !t || typeof t.name !== "string");
    const records = d.capability && d.capability.records;
    const id = String(d.id || "");
    if (!/^wb-addon-[a-z0-9][a-z0-9_-]*$/.test(id))
        fail("id 必须以 wb-addon- 开头，如 wb-addon-tasks");
    if (!String(d.title ?? "").trim())
        fail("title 不能为空");
    if (!String(d.version ?? "").trim())
        fail("version 不能为空");
    if (!Array.isArray(d.tables) || d.tables.length === 0)
        fail("tables 必须是非空数组");
    else if (d.tables.some(badTable))
        fail("tables 每项须是表名或带 name 的对象");
    const sharedError = validateSharedTables(d.sharedTables);
    if (sharedError)
        fail(sharedError);
    if (d.actions !== undefined && !Array.isArray(d.actions))
        fail("actions 必须是数组");
    if (d.sync !== undefined && !Array.isArray(d.sync && d.sync.tables))
        fail("sync.tables 必须是数组");
    if (records !== undefined && !Array.isArray(records))
        fail("capability.records 必须是数组");
    if (!bad.length)
        return true;
    const msg = "DomainDef " + String(d.id || "(缺 id)") + " 形状有问题：" + bad.join("；");
    const env = globalThis.process?.env?.NODE_ENV;
    if (env === "production")
        throw new Error(msg);
    console.warn("[wb-sdk]", msg);
    return false;
}
