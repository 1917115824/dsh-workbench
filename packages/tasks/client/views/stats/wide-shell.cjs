"use strict";
/**
 * 任务统计页 · 宽档壳（≥900）。
 *
 * 一个尺寸段一个独立壳：本文件只声明「宽档的结构」，不读宽度、不做媒体查询；
 * 完整顶栏（时间范围 + 刷新 + 节点范围）内联在页面顶部，KPI 四列、栅格 12 列全开。
 * 结构与文案都在 views/stats.cjs 的 body 里，这里只注入壳级白名单 shellOpts。
 */
var statsView = require("../stats.cjs");

module.exports = function TasksStatsWideShell(props) {
  return statsView.TasksStatsBody(Object.assign({}, props, { shellOpts: {} }));
};
