"use strict";
/**
 * 工资统计页 · 中档壳（760–899）。
 *
 * 结构：完整口径工具条 + 三列 KPI + 九段图表；与宽档只差 KPI 列数，
 * 因此单独成壳，靠壳类名收敛列数，不在容器查询里改结构。
 */
var controller = require("./controller.cjs");
var sections = require("./sections.cjs");
var toolbar = require("./toolbar.cjs");
var frame = require("./frame.cjs");
var P = require("../stats-parts.cjs");

module.exports = function StatsMid(props) {
  var h = props.h;
  var React = props.React;
  var C = require("../../ui/common.cjs");
  var F = require("../../ui/fields.cjs");
  var ctrl = controller.useStats(React, props);

  return frame.render(h, React, C, ctrl, {
    toolbar: toolbar.render(h, C, P, ctrl),
    body: sections.build(h, C, F, P, props, ctrl, { left: 60, kpiClass: "wbsal-kpis-3" }),
    shellClass: "wbsal-shell-mid",
  });
};
