/**
 * wb-addon-bookmarks：本地书签管理，保存名称、地址与图标，支持搜索、备份与云同步。
 * 当前版本：0.1.0（以 package.json 为准）。
 * 版本历史见 CHANGELOG.md。
 */
import { createRequire } from "node:module";
import { bindClock, ensureSchema } from "./db/db.js";
import { createBookmarks } from "./domain/bookmarks.js";
import { registerBookmarkActions } from "./domain/actions.js";

// 版本号只认 package.json：首页插件卡读的就是这里注册的 version。
const ADDON_VERSION = createRequire(import.meta.url)("../package.json").version;

export const inject = ["workbench"];
export const BOOKMARKS_DOMAIN = "wb-addon-bookmarks";
let engine = null;

export function setup(api) {
  const log = typeof api.log === "function" ? api.log : () => {};
  if (typeof api.now === "function") bindClock(api.now);
  const schema = ensureSchema(api.db);
  engine = createBookmarks({ db: api.db, host: api, log });
  if (schema && schema.created) engine.seedDefaults();
  registerBookmarkActions(api, engine);
  if (typeof api.registerSearchProvider === "function") {
    api.registerSearchProvider({
      domainId: BOOKMARKS_DOMAIN,
      search: (q, opts) => engine.search(q, opts),
    });
  }
  log("bookmarks domain ready", (api.addon && api.addon.version) || ADDON_VERSION);
}

export function apply(ctx) {
  const host = ctx.workbench;
  if (!host) throw new Error("dsh-workbench 未加载：缺少 workbench 服务");
  ctx.effect(
    () =>
      host.registerDomain({
        id: BOOKMARKS_DOMAIN,
        title: "书签",
        description: "书签管理器：保存名称、地址与图标，支持搜索、备份与云同步",
        version: ADDON_VERSION,
        update: { source: "npm", package: "dsh-workbench-bookmarks" },
        category: "assets",
        tables: [
          {
            name: "bookmark",
            persistence: "persistent",
            label: "书签",
            backupKey: "bookmarks",
          },
        ],
        sync: { tables: [{ name: "bookmark" }] },
        views: [{ id: "bookmarks", title: { zh: "书签", en: "Bookmarks" } }],
        capability: {
          taskOwnership: {
            boundary: "书签用 bookmarks.create；需要跟进的行动项用 tasks.create。",
            query: "bookmarks",
          },
          summary: "保存书签名称、地址与图标，支持搜索；不提供站点目录树或云书签。",
          records: [
            {
              kind: "bookmark",
              title: "书签",
              description: "名称 + 地址 + 图标。",
              when: ["需要长期保存常用网页地址"],
              notFor: ["站点目录树", "任务或待办"],
              primaryAction: "bookmarks.create",
              keyArgs: ["name", "url", "icon"],
            },
          ],
          fields: [
            { name: "name", type: "string", description: "书签名称，必填" },
            { name: "url", type: "string", description: "书签地址，仅支持 http/https，必填" },
            { name: "icon", type: "string", description: "表情、短文本或图片 URL，可选" },
          ],
          notFor: ["不做站点目录树", "不做云书签服务"],
        },
        exportData: () => ({
          schemaVersion: 1,
          bookmarks: engine ? engine.exportAll() : [],
        }),
        importData: (payload, _ctx, options) =>
          engine.importBackup(payload, options && options.policy),
        setup,
      }),
    "bookmarks-domain",
  );
}
