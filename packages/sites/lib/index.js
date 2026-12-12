/**
 * 站点业务插件（DSH 原生插件）。
 * 业务全部本地；云端只备份数据。标签能力通过 host.hasDomain 探测。
 * 当前版本：1.20.1（以 package.json 为准）。
 * 版本历史见 CHANGELOG.md。
 */

import { bindClock, ensureSchema } from "./db/db.js";
import { createRequire } from "node:module";

// 版本号只认 package.json：首页插件卡读的就是这里注册的 version。
const ADDON_VERSION = createRequire(import.meta.url)("../package.json").version;
import { ensureSiteTagSource } from "./domain/sites-mappings.js";
import { exportSitesData, importSitesData } from "./infra/backup.js";
import { siteSync } from "./infra/sync.js";
import { registerSiteTreeActions } from "./tree/tree.js";
import { registerOverviewAction } from "./stats/overview.js";
import { registerSiteActions } from "./domain/sites.js";
import { registerSiteBulkActions } from "./domain/sites-bulk.js";
import { registerVaultGroupActions } from "./domain/vault-groups.js";
import { SITE_ROLES } from "./session/roles.js";
import { bindHostConfig, configDecl } from "./infra/config.js";
import { bindVault, registerSiteSubject } from "./infra/vault-link.js";

export const inject = ["workbench"];

let domainApi = null;
function requireApi() {
  if (!domainApi) throw new Error("站点模块尚未初始化");
  return domainApi;
}


export function setup(api) {
  domainApi = api;
  // 配置所有权在宿主统一配置中心：先接住 api.config 的读取缓存与变更通知，
  // 兼容 action 才会把旧调用转调到 wb.configCenter*。
  bindHostConfig(api);
  if (typeof api.call === "function") bindVault(api.call);
  // 向保险箱登记 site 这个对象类型：只在装了保险箱时生效，失败不影响站点域启动。
  void registerSiteSubject();
  if (typeof api.now === "function") bindClock(api.now);
  ensureSchema(api.db, api.log);
  // 标签来源登记：标签域（tags ≥ 1.7.1）要求 item_type 先注册才能写 tag_mapping。
  ensureSiteTagSource(api.db, api.log);
  registerSiteTreeActions(api);
  registerOverviewAction(api);
  registerSiteActions(api);
  registerSiteBulkActions(api);
  registerVaultGroupActions(api);
  if (typeof api.registerSearchProvider === "function") {
    api.registerSearchProvider({
      domainId: "wb-addon-sites",
      search(q, { limit }) {
        const like = "%" + String(q).replace(/[\\%_]/g, "\\$&") + "%";
        const rows = api.db
          .prepare("SELECT id,site_name,description,site_link,updated_at FROM site WHERE deleted_at IS NULL AND (site_name LIKE ? ESCAPE '\\' OR description LIKE ? ESCAPE '\\' OR site_link LIKE ? ESCAPE '\\') ORDER BY updated_at DESC LIMIT ?")
          .all(like, like, like, Math.max(1, Math.min(50, Number(limit) || 20)));
        return rows.map((r) => ({ id: r.id, title: r.site_name, snippet: String(r.description || "").slice(0, 160), url: r.site_link || undefined, view: "sites", at: r.updated_at }));
      },
    });
  }
  api.log("sites domain ready");
}

export function apply(ctx) {
  const host = ctx.workbench;
  if (!host) throw new Error("dsh-workbench 未加载：缺少 workbench 服务");
  ctx.effect(
    () =>
      host.registerDomain({
        id: "wb-addon-sites",
        title: "站点",
        description: "站点收藏：目录树、链接与标签（标签需安装标签插件）；含统计/记录两个视图，配置项声明给宿主统一配置中心",
        version: ADDON_VERSION,
        // 更新来源：宿主「插件」页按它查新版本并安装（只认官方 npm registry）。
        update: { source: "npm", package: "dsh-workbench-sites" },
        // 会话角色：站点收录者（只写 instructions 做边界约束，actions 仅供展示检索）。
        roles: SITE_ROLES,
        category: "assets",
        // 只声明本域自建的表：tag_mapping 归标签域（tags）独占，站点仅读写 item_type='site' 的行。
        // 站点、节点映射与节点树都随同步/备份走。
        tables: [
          { name: "site", persistence: "persistent", backupKey: "sites" },
          { name: "site_node", persistence: "persistent", backupKey: "nodes" },
          { name: "site_node_mapping", persistence: "persistent", backupKey: "nodeMappings" },
        ],
        // 标签表属 wb-addon-tags：站点只读标签名，读写站点-标签映射并在启动时登记来源。
        sharedTables: [
          { name: "tag", access: "read" },
          { name: "tag_mapping", access: "write" },
          { name: "tag_source", access: "write" },
        ],
        // 配置项声明给宿主统一配置中心；旧 site_config_scheme 由其登记时自动迁移。
        config: configDecl(),
        sync: siteSync,
        // 提供落点：站点记录行渲染「条目操作」插槽，凭据分组的入口与弹窗由保险箱贡献。
        slotHosts: ["item.actions"],
        views: [
          { id: "stats", title: { zh: "统计", en: "Stats" } },
          { id: "sites", title: { zh: "记录", en: "Records" } },
        ],
        capability: {
          taskOwnership: { boundary: "站点收藏记录使用 sites.create；开发、修复站点插件的工作项使用 tasks.create。", query: "sites" },
          summary: "记录值得再次访问的站点（URL + 目录 + 标签），不记录本地开发地址和内网临时页面。",
          requires: ["wb-addon-tags"],
          records: [
            {
              kind: "site",
              title: "站点",
              description: "一个可收藏的网站或页面，归入至少一个目录，可选标签。",
              when: [
                "用户明确说收藏 / 记录这个站点",
                "会话中产出了以后还会访问的外部站点或文档入口",
                "站点与当前任务相关，且不是一次性搜索结果",
              ],
              notFor: [
                "localhost、127.0.0.1、内网 IP、临时调试地址",
                "一次性的搜索结果页、登录页、未确认可访问的链接",
                "没有目录归属的站点；sites.create 要求 dirIds",
              ],
              primaryAction: "sites.create",
              keyArgs: ["siteName", "description", "siteLinks", "dirIds", "tagIds", "bindable"],
              dedupe: "没有 dedupeKey；先用 sites.list 按标题/URL 查重，再决定创建。",
              relations: [
                { kind: "tag", via: "tagIds / sites.update", description: "用标签做主题归类；标签需先存在。" },
                { kind: "siteNode", via: "dirIds", description: "先 siteNodes.overview 再 sites.create 选 dirIds，不要凭感觉选目录；各层 folder 均可直接放站点，count 为子树去重站点数。overview 默认返回目录全文描述，可用 maxDescriptionLength 精简。" },
              ],
              examples: [
                {
                  purpose: "收藏一个外部文档站点",
                  args: {
                    siteName: "DSH 文档",
                    description: "DeepSeek Harness 使用文档",
                    siteLinks: [{ link: "https://example.com/docs", description: "文档首页", isDefault: true }],
                    dirIds: ["1"],
                  },
                },
              ],
            },
          ],
          fields: [
            { name: "siteName", type: "string", description: "站点标题（必填，新建站点时不能为空）" },
            { name: "description", type: "string", description: "站点说明/备注，可空" },
            { name: "siteLinks", type: "array", description: "链接列表，元素是 url 字符串；缺省表示还没有链接；健康度检查以这些 url 为准" },
            { name: "dirIds", type: "string[]", description: "所属站点目录 id 列表；写入时整体替换该站点的目录映射，传空数组等于移出所有目录" },
            { name: "nodeId / dirId", type: "string|number", description: "查询时只列直接挂在该目录的站点（不含子目录）；0 或省略表示全部目录" },
            { name: "tagIds", type: "string[]", description: "站点标签 id 列表；写入时整体替换，查询时命中任一即可" },
            { name: "bindable", type: "0|1", description: "是否允许被绑定/展示（缺省取插件配置 form.defaultBindable）；0 表示只在列表里留着但不参与绑定" },
            { name: "text / titleKey", type: "string", description: "关键词，匹配站点标题与描述" },
            { name: "pageNumber / pageSize", type: "number", description: "分页，页码从 1 开始；pageSize 有上限（默认 12，最大 200）" },
            { name: "sortColumn / sortOrder", type: "string", description: "排序列：site_name / create_time / update_time（缺省 update_time）；方向 asc|desc（缺省 desc）。未知列名会回落到 update_time" },
            { name: "range / from / to", type: "7d|30d|90d|365d|all / YYYY-MM-DD", description: "仅统计类 action：range 缺省 30d；from+to 是闭区间 [from,to]，两端都含" },
          ],
          notFor: ["不要用它记录本地页面或未验证的链接"],
          notes: [
            "sites.create 必填 siteName 与 dirIds；没有目录时先创建目录。",
            "siteLinks 的元素结构为 { link, description, isDefault }。",
          ],
        },
        setup,
        exportData: () => exportSitesData(requireApi()),
        importData: (raw, _ctx, options) => importSitesData(requireApi(), raw, options),
      }),
    "sites-domain",
  );
}