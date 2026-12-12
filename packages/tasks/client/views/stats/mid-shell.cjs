"use strict";
/**
 * 任务统计页 · 中档壳（≤899）。
 *
 * 与宽档的真结构差异只有排行/风险区从两栏并排改单列堆叠——由根类名
 * .wbt-stats-mid 下的样式承担（charts.cjs），壳内不写任何宽度判断。
 * 顶栏与图表保持宽档形态，取数状态走模块级 store，切壳不重发请求。
 */
var statsView = require("../stats.cjs");

module.exports = function TasksStatsMidShell(props) {
  return statsView.TasksStatsBody(Object.assign({}, props, { shellOpts: { shellClass: "wbt-stats-mid", layoutTag: "mid" } }));
};
