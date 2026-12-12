// 标签统计页 · 中档壳（760–899）：去掉两栏，Top 榜成为普通整宽卡，KPI 仍 4 列。
"use strict";

var statsView = require("../stats.cjs");
var SPEC = require("../../stats/spec.cjs").SPEC;

function TagsStatsMid(props) {
  return statsView.TagsStatsBody(Object.assign({}, props, { shellOpts: SPEC.mid }));
}

module.exports = TagsStatsMid;
