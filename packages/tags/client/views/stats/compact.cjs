// 标签统计页 · 紧凑壳（520–759）：单列流，KPI 2 列、圆环图例下置、排行表只留名称 + 1 个数值列。
"use strict";

var statsView = require("../stats.cjs");
var SPEC = require("../../stats/spec.cjs").SPEC;

function TagsStatsCompact(props) {
  return statsView.TagsStatsBody(Object.assign({}, props, { shellOpts: SPEC.compact }));
}

module.exports = TagsStatsCompact;
