/**
 * 储物业务插件：记录物品、库存文本、存放位置、图片 URL 与可选标签。
 * 当前版本：1.7.6（以 package.json 为准）。
 * 版本历史见 CHANGELOG.md。
 */
import { bindClock, ensureSchema } from "./db/db.js";
import { createRequire } from "node:module";

// 版本号只认 package.json：首页插件卡读的就是这里注册的 version。
const ADDON_VERSION = createRequire(import.meta.url)("../package.json").version;
import { ensureStorageTagSource } from "./domain/tags.js";
import { registerStorageActions } from "./domain/storage.js";
// 配置声明由宿主统一配置中心登记；插件不再注册 storage.config* 兼容 action，读写只走 wb.configCenter*。
import { bindHostConfig, configDecl } from "./infra/config.js";
import { exportStorageData, importStorageData } from "./infra/backup.js";
export const inject = ["workbench"];
// 配置方案归宿主配置中心（host_config_scheme），本域只同步物品行。
export const storageSync = { tables: [{ name: "storage" }] };

export function setup(api) {
  bindClock(typeof api.now === "function" ? api.now : null);
  // 先绑宿主配置中心：后面的业务 action 与读取都走它的缓存。
  bindHostConfig(api);
  ensureSchema(api.db);
  // 标签来源登记：标签域（tags ≥ 1.7.1）要求 item_type 先注册才能写 tag_mapping。
  ensureStorageTagSource(api.db, api.log);
  registerStorageActions(api);
  api.log("storage domain ready");
}
export function apply(ctx) {
  const host = ctx.workbench;
  if (!host) throw new Error("dsh-workbench 未加载：缺少 workbench 服务");
  let domainApi;
  ctx.effect(
    () =>
      host.registerDomain({
        id: "wb-addon-storage",
        title: "储物",
        description: "储物：记录物品名称、品牌、单位、库存文本、存放位置、图片URL、备注与可选标签；配置已交给宿主统一配置中心",
        version: ADDON_VERSION,
        // 更新来源：宿主「插件」页按它查新版本并安装（只认官方 npm registry）。
        update: { source: "npm", package: "dsh-workbench-storage" },
        category: "assets",
        // 物品记录随同步/备份走。
        tables: [
          { name: "storage", persistence: "persistent" },
        ],
        // 标签表属 wb-addon-tags：物品只读标签名，读写物品-标签映射并在启动/备份时登记来源。
        sharedTables: [
          { name: "tag", access: "read" },
          { name: "tag_mapping", access: "write" },
          { name: "tag_source", access: "write" },
        ],
        sync: storageSync,
        backupAfter: ["wb-addon-tags"],
        // 配置声明交给宿主：方案存 host_config_scheme，旧的 storage_config_scheme 由宿主注册时迁移。
        config: configDecl(),
        views: [
          { id: "stats", title: { zh: "统计", en: "Statistics" } },
          { id: "storage", title: { zh: "记录", en: "Records" } },
        ],
        capability: {
          taskOwnership: { boundary: "物品登记使用 storage.create；开发、修复 storage 功能的工作项使用 tasks.create，不把物品记成任务。", query: "storage" },
          summary: "记录储物条目，库存可为 1~2 等文本，可记录存放位置；图片只保存HTTP(S) URL，不上传。标签为可选能力。",
          requires: [],
          records: [
            {
              kind: "storage",
              title: "储物",
              description: "储物条目：物品与当前库存文本",
              when: ["用户记录储物条目"],
              notFor: ["库存流水、自动扣减、文件上传"],
              primaryAction: "storage.create",
              keyArgs: ["name", "brand", "unit", "stock", "location", "imgList", "remark", "tagIds"],
              dedupe: "先用 storage.list 按名称查询",
              relations: [{ kind: "tag", via: "tagIds", description: "可选标签，需标签插件启用" }],
              examples: [{ purpose: "记录物品", args: { name: "电池", stock: "1~2", unit: "盒", location: "储物柜 A 层" } }],
            },
          ],
          fields: [
            { name: "name", type: "string", description: "必填物品名称" },
            { name: "stock", type: "string", description: "库存文本，支持范围" },
            { name: "location", type: "string", description: "存放位置，最多200字" },
            { name: "imgList", type: "string[]", description: "HTTP(S)图片URL" },
            { name: "remark", type: "string", description: "保存的备注" },
          ],
          notes: ["标签映射同步归标签域；物品行同步归本域。"],
          warnings: [],
        },
        setup: (api) => {
          domainApi = api;
          setup(api);
        },
        exportData: () => exportStorageData(domainApi),
        importData: (raw, _ctx, options) => importStorageData(domainApi, raw, options),
      }),
    "storage-domain",
  );
}
