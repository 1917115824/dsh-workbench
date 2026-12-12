"use strict";
// 弹幕插件与界面层相关的 action：主题色同步、桌面层控制与运行状态。
// 配置本身由宿主统一配置中心维护（wb.configCenterGet / Set / Reset / Scheme*），
// 本插件不再注册 danmaku.config*（旧配置兼容 action） 一类兼容 action。

import { configValues } from "../config.js";

export function registerOverlayActions(api, deps) {
  api.action("danmaku.theme", {
    description: "由界面层上报当前 DSH 主题色，桌面透明窗据此换色；不写库",
    input: {
      type: "object",
      properties: {
        colors: {
          type: "object",
          description: "形如 {fg,bg,border,accent,ok,warn,danger,dark} 的 CSS 颜色",
          additionalProperties: true,
        },
      },
      required: ["colors"],
      additionalProperties: false,
    },
    execute: (args) => {
      const colors = args.colors && typeof args.colors === "object" ? args.colors : {};
      deps.desktop.theme(colors);
      return { synced: deps.desktop.status().themeSynced };
    },
    render: (r) => (r.synced ? "桌面主题已同步" : "桌面层尚未启动，主题已缓存"),
  });

  api.action("danmaku.desktop", {
    description: "桌面弹幕层控制：status 查询状态，restart 重启，stop 本次停止，resume 恢复",
    input: {
      type: "object",
      properties: {
        op: {
          type: "string",
          enum: ["status", "restart", "stop", "resume"],
          description: "操作；默认 status",
        },
      },
      additionalProperties: false,
    },
    execute: (args) => {
      const op = args.op || "status";
      if (op === "restart") deps.desktop.restart();
      else if (op === "stop") deps.desktop.suppress();
      else if (op === "resume") deps.desktop.resume();
      return deps.desktop.status();
    },
    render: (r) => `桌面弹幕：${r.phase}`,
  });

  api.action("danmaku.status", {
    description: "弹幕运行状态：调度器节奏、下一个播放时间、启用条数与当前显示端",
    input: { type: "object", properties: {}, additionalProperties: false },
    execute: () => {
      const values = configValues();
      return Object.assign({ config: values }, deps.player.status(), { desktop: deps.desktop.status() });
    },
    render: (r) => `弹幕运行中 ${r.enabled} 条，间隔 ${r.intervalMs}ms`,
  });
}
