/**
 * wb-addon-contacts：本地联系人、分组与 vCard 导入导出。
 * 当前版本：0.1.24（以 package.json 为准）。
 * 版本历史见 CHANGELOG.md。
 */
import { bindClock, ensureSchema } from "./db/db.js";
import { createRequire } from "node:module";

// 版本号只认 package.json：首页插件卡读的就是这里注册的 version。
const ADDON_VERSION = createRequire(import.meta.url)("../package.json").version;
import { createContacts } from "./domain/contacts.js";
import { registerContactActions } from "./domain/actions.js";

export const inject = ["workbench"];
let engine = null;

export function setup(api) {
  if (typeof api.now === "function") bindClock(api.now);
  ensureSchema(api.db);
  engine = createContacts({ db: api.db, host: api, log: api.log });
  registerContactActions(api, engine);
  if (typeof api.registerSearchProvider === "function") {
    api.registerSearchProvider({ domainId: "wb-addon-contacts", search: (q, opts) => engine.search(q, opts) });
  }
  api.log("contacts domain ready", api.addon.version);
}

export function apply(ctx) {
  const host = ctx.workbench;
  if (!host) throw new Error("dsh-workbench 未加载：缺少 workbench 服务");
  ctx.effect(() => host.registerDomain({
    id: "wb-addon-contacts",
    title: "联系人",
    description: "本地联系人、分组、多值字段与 vCard 导入导出；支持跨域搜索",
    version: ADDON_VERSION,
    // 更新来源：宿主「插件」页按它查新版本并安装（只认官方 npm registry）。
    update: { source: "npm", package: "dsh-workbench-contacts" },
    category: "comm",
    // 联系人数据是本机主数据：随宿主备份导出，也参与云同步（字段与分组成员按行、靠墓碑传播删除）。
    tables: [
      { name: "contact", persistence: "persistent", label: "联系人", backupKey: "contacts" },
      { name: "contact_group", persistence: "persistent", label: "联系人群组", backupKey: "groups" },
      { name: "contact_field", persistence: "persistent", label: "联系人字段", backupKey: null },
      { name: "contact_group_member", persistence: "persistent", label: "群组成员", backupKey: null },
    ],
    sync: {
      tables: [
        { name: "contact" },
        { name: "contact_group" },
        { name: "contact_field" },
        // 分组成员有 UNIQUE(group_id, contact_id)：同一个「人-组」两端各插一条时按唯一键收敛。
        { name: "contact_group_member", uniqueKeys: [["group_id", "contact_id"]], uniquePolicy: "lww-tombstone" },
      ],
    },
    views: [
      { id: "contacts", title: { zh: "联系人", en: "Contacts" } },
      { id: "groups", title: { zh: "分组", en: "Groups" } },
      { id: "importExport", title: { zh: "导入导出", en: "Import / Export" } },
      { id: "config", title: { zh: "设置", en: "Settings" } },
    ],
    capability: {
      taskOwnership: { boundary: "联系人用 contacts.create；跟进联系人的工作项用 tasks.create。", query: "contacts" },
      summary: "保存本地联系人与分组，支持 vCard 导入导出；不提供邮件发送或日历。",
      records: [{ kind: "contact", title: "联系人", description: "姓名 + 邮箱/电话等字段 + 分组。", when: ["需要长期保存某人的联系方式", "从 vCard 批量导入"], notFor: ["一次性地址", "把联系人当任务"], primaryAction: "contacts.create", keyArgs: ["name", "fields", "groups"] }],
      fields: [
        { name: "name", type: "string", description: "姓名，必填" },
        { name: "fields", type: "array", description: "[{kind:email|phone|im|url|other,label,value,primary}]" },
        { name: "groups", type: "array", description: "分组 id 列表" },
      ],
      notFor: ["不做 CardDAV 同步", "不做邮件发送"],
      notes: ["联系人、分组与多值字段会随云同步在多台设备间收敛；备份同样包含联系人与分组。", "vCard 导入最多 500 条，导出默认最多 200 条。"],
    },
    exportData: () => ({ contacts: engine.list({ limit: 200 }).items, groups: engine.groups() }),
    importData: (payload, _ctx, options) => {
      // 逐行 UPSERT：同一份备份重复导入不产生第二份联系人（策略由宿主传入）。
      return engine.importBackup(payload, options && options.policy);
    },
    setup,
  }), "contacts-domain");
}

export const CONTACTS_DOMAIN = "wb-addon-contacts";
