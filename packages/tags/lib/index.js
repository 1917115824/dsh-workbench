/**
 * 标签业务插件（DSH 原生插件）。
 * 所有业务逻辑都在本地 SQLite 完成；云端只负责备份。
 * 当前版本以 package.json 为准。
 * 版本历史见 CHANGELOG.md。
 */

import { bindClock, ensureSchema } from "./db/db.js";
import { createRequire } from "node:module";

// 版本号只认 package.json：首页插件卡读的就是这里注册的 version。
const ADDON_VERSION = createRequire(import.meta.url)("../package.json").version;
import { exportTagsData, importTagsData } from "./infra/backup.js";
import { tagSync } from "./infra/sync.js";
import { registerTagActions } from "./domain/tags.js";
import { ensureSourceSchema, registerSourceActions } from "./domain/sources.js";
import { bindHostConfig, configDecl } from "./infra/config.js";

export const inject = ["workbench"];

let domainApi = null;
function requireApi() {
  if (!domainApi) throw new Error("标签模块尚未初始化");
  return domainApi;
}


export function setup(api) {
  domainApi = api;
  // 配置读取全部走宿主 api.config（声明值 + 当前方案覆盖项），先绑定再注册业务 action。
  bindHostConfig(api);
  if (typeof api.now === "function") bindClock(api.now);
  ensureSchema(api.db, api.log);
  ensureSourceSchema(api.db, api.log);
  registerTagActions(api);
  registerSourceActions(api);
  if (typeof api.registerSearchProvider === "function") {
    api.registerSearchProvider({
      domainId: "wb-addon-tags",
      search(q, { limit }) {
        const like = "%" + String(q).replace(/[\\%_]/g, "\\$&") + "%";
        const rows = api.db
          .prepare("SELECT id,name,updated_at FROM tag WHERE deleted_at IS NULL AND name LIKE ? ESCAPE '\\' ORDER BY updated_at DESC LIMIT ?")
          .all(like, Math.max(1, Math.min(50, Number(limit) || 20)));
        return rows.map((r) => ({ id: r.id, title: r.name, snippet: "标签", view: "tags", at: r.updated_at }));
      },
    });
  }
  api.log("tags domain ready", api.addon.version);
}

export function apply(ctx) {
  const host = ctx.workbench;
  if (!host) throw new Error("dsh-workbench 未加载：缺少 workbench 服务");
  ctx.effect(
    () =>
      host.registerDomain({
        id: "wb-addon-tags",
        title: "标签",
        description: "创建与管理标签，为站点等业务提供标签归类；含统计/记录两个视图，配置项声明给宿主统一配置中心",
        version: ADDON_VERSION,
        // 更新来源：宿主「插件」页按它查新版本并安装（只认官方 npm registry）。
        update: { source: "npm", package: "dsh-workbench-tags" },
        category: "work",
        // 标签与映射都随同步/备份走。
        tables: [
          { name: "tag", persistence: "persistent", backupKey: "tags" },
          { name: "tag_mapping", persistence: "persistent", backupKey: "mappings" },
          // 来源注册表只在本机 meta 库，不参与同步与备份；声明为 ephemeral 是给 db 白名单代理看的。
          { name: "tag_source", persistence: "ephemeral" },
        ],
        sync: tagSync,
        // 配置项交给宿主配置中心：宿主负责表、方案、迁移与客户端配置视图。
        config: configDecl(),
        views: [
          { id: "stats", title: { zh: "统计", en: "Stats" } },
          { id: "tags", title: { zh: "记录", en: "Records" } },
        ],
        capability: {
          taskOwnership: { boundary: "标签归类记录使用 tags.create；开发、修复标签插件的工作项使用 tasks.create。", query: "tags" },
          summary: "维护跨业务对象的标签；只做归类，不负责记录任务或站点。",
          records: [
            {
              kind: "tag",
              title: "标签",
              description: "一个可复用的主题或分类名，可挂到任务或站点上。",
              when: [
                "已有任务或站点需要一组稳定、可复用的主题分类",
                "用户明确要求创建或复用某个标签",
                "多个记录共享同一主题，且以后还会继续使用",
              ],
              notFor: [
                "一次性描述、状态词或日期不要造标签",
                "不要为了给单个对象加说明而新建标签；优先复用已有标签",
              ],
              primaryAction: "tags.create",
              keyArgs: ["name"],
              dedupe: "标签名唯一（uk_tag_name，软删除的不占位）：同名再调 tags.create 幂等返回已有 id（existing=true），不会新建第二条；tags.update 改名撞名会被拒绝并返回占用者 id。",
              relations: [
                { kind: "task", via: "tags.link(itemType=task)", description: "给任务批量挂标签。" },
                { kind: "site", via: "sites.create(tagIds) / sites.update(tagIds)", description: "站点插件存在时，由站点写入自己的标签映射。" },
              ],
              examples: [{ purpose: "先查后建", args: { name: "DSH" } }],
            },
          ],
          fields: [
            { name: "name / text", type: "string", description: "标签名。tags.create 用 name，同名幂等返回已有 id（existing=true）；查询用 text 做模糊匹配；tags.update 改名撞名会被拒绝" },
            { name: "id / tagId", type: "string|number", description: "标签 id；多数 action 两者等价，id 是首选字段" },
            { name: "tagIds", type: "string[]", description: "批量操作的标签 id 列表（tags.link / tags.unlink）" },
            { name: "itemIds", type: "string[]", description: "要挂/解标签的业务对象 id 列表；与 tagIds 做笛卡尔积写入" },
            { name: "itemType", type: "string", description: "业务对象类型，缺省 task；站点用 site。未知类型会被拒绝，task/site 之外的类型不会自动出现在站点或任务视图里" },
            { name: "pageNumber / pageSize", type: "number", description: "分页，页码从 1 开始；pageSize 上限由插件配置决定（默认 12）" },
            { name: "color", type: "string", description: "调色板下标 0–7（tags.setStyle）；空串表示跟随按名字派生取色，不存死色值" },
            { name: "group / groupName", type: "string", description: "分组名（tags.setStyle / tags.list 过滤）；空串=未分组，list 过滤用 __none__ 表示只看未分组，最长 32 字符" },
            { name: "sourceId / targetId", type: "string", description: "tags.merge 的两端：sourceId 的关联并入 targetId 后源标签软删；目标已有的同一对象关联会被跳过" },
            { name: "range / from / to", type: "7d|30d|90d|365d|all / YYYY-MM-DD", description: "仅统计类 action：range 缺省 30d；from+to 是闭区间 [from,to]，两端都含" },
          ],
          notFor: ["不要用标签代替任务标题或站点描述"],
          notes: ["颜色与分组是表现层字段：颜色只存调色板下标（0–7），分组空串表示未分组；删除标签不会影响业务对象。", "tags.merge 在单事务内改挂关联并软删源标签，目标缺少颜色/分组时继承源标签的样式。", "tags.references 只回 itemType + itemId（不跨域取名），前端自行展示业务对象标识。", "标签名最大 64 字符且同一时刻唯一（软删的不占位）；存量重名在插件升级时按 created_at 最早者自动合并，映射改挂到保留者。", "备份导入遇到「不同 id、同名」的标签时按名字合并并计入 skipped。", "tags.link 的 itemType 默认 task；站点标签由站点插件写入。"],
        },
        setup,
        exportData: () => exportTagsData(requireApi()),
        importData: (raw, _ctx, options) => importTagsData(requireApi(), raw, options),
      }),
    "tags-domain",
  );
}