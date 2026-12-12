"use strict";
// 统计图表：基件由 lib/stats-charts.cjs 提供，这里只注入本插件自己的图标表。
var lib = require("../../../lib/stats-charts.cjs");
var G = require("../ui/icons.cjs").ICONS;

module.exports = {
  colors: lib.colors,
  makeCharts: function (prefix) {
    return lib.makeCharts(prefix, { icons: G });
  },
};
