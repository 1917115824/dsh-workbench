/**
 * 弹幕业务插件（DSH 原生插件）。
 * 把用户维护的弹幕清单持续轮播在 DSH 界面，并可叠加到整个桌面。
 * 节奏只由宿主调度器决定（lib/player.js）：界面走 SSE domain-event，桌面走 helper stdin。
 * 配置由宿主统一配置中心维护，本插件只声明 configDecl() 并通过 api.config 读生效值。
 * 与其他插件弱耦合：不 import 任何业务插件，agent 通过 danmaku.* action 操作弹幕库。
 * 当前版本：0.4.14（以 package.json 为准）。
 * 版本历史见 CHANGELOG.md。
 */

import { bindClock, ensureSchema } from "./db/db.js";
import { exportDanmakuData, importDanmakuData } from "./backup.js";
import { createRequire } from "node:module";

// 版本号只认 package.json：首页插件卡读的就是这里注册的 version。
const ADDON_VERSION = createRequire(import.meta.url)("../package.json").version;
import { DOMAIN, bindHostConfig, configDecl, loadConfig } from "./config.js";
import { createPlayer } from "./player.js";
import { createSupervisor } from "./desktop/supervisor.js";
import { registerManageActions } from "./actions/manage.js";
import { registerBulkActions } from "./actions/bulk.js";
import { registerOverlayActions } from "./actions/config.js";

export const inject = ["workbench"];

const TABLES = ["danmaku"];

export function setup(api) {
  const log = (message, detail) => {
    if (typeof api.log === "function") api.log(String(message), detail === undefined ? "" : String(detail));
  };
  if (typeof api.now === "function") bindClock(api.now);

  let schemaError = "";
  try {
    ensureSchema(api.db, api.log);
  } catch (error) {
    schemaError = String((error && error.message) || error);
    log("danmaku schema 初始化失败：", schemaError);
  }

  const emit = (event, data) => {
    try {
      api.emit(event, data);
    } catch (error) {
      /* 宿主事件通道不可用时不影响播放 */
    }
  };

  // 先绑定宿主统一配置中心（读生效值 + 订阅本域变更），再按生效值起播放器；
  // 变更通知会走 changed()，重新读缓存并刷新两个显示端。
  const unbindConfig = bindHostConfig(api, () => changed("config-center", ""));
  let config = loadConfig();
  const player = createPlayer({ db: api.db, log, emit, config: config.values });
  const desktop = createSupervisor({
    log,
    version: "",
    onEvent: (event, data) => emit(event, data),
  });
  player.attachDesktop(desktop);

  function changed(reason, id) {
    try {
      config = loadConfig();
      player.refresh(config.values);
      desktop.applyConfig(config.values);
    } catch (error) {
      log("danmaku 配置刷新失败：", String((error && error.message) || error));
    }
    emit("changed", { reason: reason || "changed", id: id || "" });
  }

  const deps = { db: api.db, player, desktop, log, changed };
  registerManageActions(api, deps);
  registerBulkActions(api, deps);
  registerOverlayActions(api, deps);

  // 按当前配置启动调度器；桌面层只在 surface 需要时起步，失败也不影响界面层。
  try {
    player.start();
  } catch (error) {
    log("danmaku 调度器启动失败：", String((error && error.message) || error));
  }
  try {
    desktop.applyConfig(config.values);
  } catch (error) {
    log("danmaku 桌面层启动失败：", String((error && error.message) || error));
  }

  api.log("danmaku domain ready", api.addon.version);
  return function dispose() {
    try {
      unbindConfig();
    } catch (error) {
      /* 已退订 */
    }
    try {
      player.stop();
    } catch (error) {
      /* 已停止 */
    }
    try {
      desktop.dispose();
    } catch (error) {
      /* 已释放 */
    }
  };
}

export function apply(ctx) {
  const host = ctx.workbench;
  if (!host) throw new Error("dsh-workbench 未加载：缺少 workbench 服务");
  ctx.effect(
    () => {
      return host.registerDomain({
        id: DOMAIN,
        title: "弹幕",
        description:
          "把自建弹幕轮播在整个 DSH 界面，并可叠加到整个桌面；单一宿主调度、SSE 与 Electron helper 双投递，含弹幕库与 Action 视图（配置页由宿主统一配置中心按声明渲染）",
        version: ADDON_VERSION,
        // 更新来源：宿主「插件」页按它查新版本并安装（只认官方 npm registry）。
        update: { source: "npm", package: "dsh-workbench-danmaku" },
        category: "comm",
        // 弹幕库跟着云同步与备份走（表里已有 updated_at/deleted_at，可直接走行级 LWW）。
        tables: [{ name: TABLES[0], persistence: "persistent", backupKey: TABLES[0] }],
        // 只同步/备份弹幕库本体；播放节奏与桌面层开关属于本机配置，留在配置中心。
        sync: { tables: [{ name: TABLES[0] }] },
        exportData: () => exportDanmakuData(host.db),
        importData: (payload, _ctx, options) => importDanmakuData(host.db, payload, options && options.policy),
        config: configDecl(),
        views: [{ id: "library", title: { zh: "弹幕库", en: "Library" } }],
        capability: {
          taskOwnership: {
            boundary: "维护弹幕清单与显示效果用 danmaku.*；开发或修复弹幕插件本身的工作项用 tasks.create。",
            query: "danmaku",
          },
          summary: "个人弹幕清单的维护与轮播：只管「飘在界面/桌面上的那句短话」，不负责任务、消息或站点。",
          records: [
            {
              kind: "danmaku",
              title: "弹幕",
              description: "一条会被轮播的短句，含语气色、启用开关与排序。",
              when: ["想常驻提醒自己的一句话", "需要显眼但不会打断操作的提示"],
              notFor: ["需要留待处理的事项仍建任务", "给用户的通知走 message.send，不占用弹幕"],
              primaryAction: "danmaku.create",
              keyArgs: ["body", "tone", "enabled"],
              dedupe: "同一内容（忽略大小写与首尾空白）在未删除时唯一，重复创建会被拒绝。",
              relations: [
                { kind: "plugin", via: 'host.invoke("danmaku.create", args, "ui")', description: "子插件或 agent 维护弹幕清单。" },
              ],
              examples: [{ purpose: "加一条提醒", args: { body: "先喝水再继续", tone: "accent" } }],
            },
          ],
          fields: [
            { name: "body", type: "string", description: "弹幕正文，最长 100 字" },
            { name: "tone", type: "string", description: "语气色：normal/accent/success/warn/danger" },
            { name: "enabled", type: "boolean", description: "是否参与轮播" },
          ],
          notFor: ["不要在弹幕里放长文或链接，弹幕只适合一句话"],
          notes: [
            "轮播节奏与是否显示桌面层由配置决定；配置项在宿主统一配置中心里改；预览不会写库。",
            "成批整理弹幕用 danmaku.bulkCreate / bulkUpdate / bulkRemove：整批单事务、任一条失败整批回滚，dryRun 可预演。",
          ],
        },
        setup,
      });
    },
    "danmaku-domain",
  );
}
