// 站点统计页的四个壳：宽档（默认）、中档（≤899）、窄档（≤519）与短屏档（高 ≤560）。
// 每档的差别写死在各自的卡片规格里（网格列数、每张卡占几列、明细用表格还是折叠清单、
// 砍不砍趋势），壳内不看宽度、不量容器，尺寸段由宿主按 client.src.cjs 的 display 声明裁决。
// 窄档不是「像素更小」：它换掉了表格（改折叠清单），短屏档则砍掉趋势图换高度。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../shared/kit.cjs");
var parts = require("./stats-parts.cjs");

var useStats = parts.useStats;
var StatsFrame = parts.StatsFrame;
var CFG_FALLBACK = parts.CFG_FALLBACK;

// 宽档：12 列网格，指标一行最多四个，图表与表格成对排。
var WIDE = {
  kpis: true,
  links: 4, fresh: 4, nodes: 4, trend: 8, topTags: 4,
  stale: 6, dup: 6, orphan: 6, emptyNodes: 6,
};

// 中档：8 列网格，指标一行两个，趋势与列表整宽，表格去掉最右一列。
var MID = {
  kpis: true, kpisCls: "wbs-kpis-2",
  links: 12, fresh: 12, nodes: 12, trend: 12, topTags: 12,
  stale: 12, dup: 12, orphan: 12, emptyNodes: 12,
  cols: { stale: ["name", "ageDays"], dup: ["url"], emptyNodes: ["name"] },
};

// 窄档：单列网格（指标两列），图表逐个整宽，四份明细改成折叠清单——绝不出现横向滚动。
var NARROW = {
  kpis: true, kpisCls: "wbs-kpis-2",
  links: 1, fresh: 1, nodes: 1, trend: 1, topTags: 1,
  lists: true, stale: true, dup: true, orphan: true, emptyNodes: true,
  rangesShort: true, toolbarMode: "panel",
  frameCls: "wbs-stats-narrow", gridCls: "wbs-sgrid-1",
};

// 短屏档：高度换信息——砍掉趋势图，图表两列成对，明细用折叠清单，头区压缩。
var SHORT = {
  kpis: true, kpisCls: "wbs-kpis-2",
  links: 1, fresh: 1, nodes: 1, trend: false, topTags: 1,
  lists: true, stale: true, dup: true, orphan: true, emptyNodes: true,
  rangesShort: true, toolbarMode: "panel",
  frameCls: "wbs-stats-short", gridCls: "wbs-sgrid-2",
};

function StatsWide(props) {
  var m = useStats(props);
  return StatsFrame(m, WIDE);
}

function StatsMid(props) {
  var m = useStats(props);
  return StatsFrame(m, MID);
}

function StatsNarrow(props) {
  var m = useStats(props);
  return StatsFrame(m, NARROW);
}

function StatsShort(props) {
  var m = useStats(props);
  return StatsFrame(m, SHORT);
}

module.exports = {
  SitesStatsView: kit.withConfig(StatsWide, CFG_FALLBACK),
  SitesStatsMid: kit.withConfig(StatsMid, CFG_FALLBACK),
  SitesStatsNarrow: kit.withConfig(StatsNarrow, CFG_FALLBACK),
  SitesStatsShort: kit.withConfig(StatsShort, CFG_FALLBACK),
};
