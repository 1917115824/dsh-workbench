// 标签统计页 · 宽档壳（≥900）：唯一保留「左 Top 榜 + 右统计」两栏的尺寸段。
// 壳只注入形态口径，取数与筛选状态在 client/stats/store.cjs，正文在 ../stats.cjs。
"use strict";

var statsView = require("../stats.cjs");
var SPEC = require("../../stats/spec.cjs").SPEC;

function TagsStatsWide(props) {
  return statsView.TagsStatsBody(Object.assign({}, props, { shellOpts: SPEC.wide }));
}

module.exports = TagsStatsWide;
