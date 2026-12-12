"use strict";
/**
 * 任务统计页 · 紧凑壳（≤759）。
 *
 * 与中档的真结构差异：12 列栅格收成单列、KPI 两列一行、排行/明细表裁掉次要列
 * （样式挂根类名 .wbt-stats-compact，见 stats/charts.cjs）；图表整体收矮一档
 * （histHeight 像素注入）。顶栏仍内联，节点范围选择器保留在右侧。
 * 壳内不写宽度判断；取数状态走模块级 store，切壳不重发请求。
 */
var statsView = require("../stats.cjs");

module.exports = function TasksStatsCompactShell(props) {
  return statsView.TasksStatsBody(Object.assign({}, props, {
    shellOpts: { shellClass: "wbt-stats-compact", histHeight: 120, layoutTag: "compact" },
  }));
};
