"use strict";
/**
 * 工资统计页 · 紧凑档壳（520–759）。
 *
 * 结构：完整口径工具条 + 两列 KPI + 九段图表；金额类 KPI 两列能保住
 * tabular-nums 与千分位，三列会把数字挤到换行。
 */
var controller = require("./controller.cjs");
var sections = require("./sections.cjs");
var toolbar = require("./toolbar.cjs");
var frame = require("./frame.cjs");
var P = require("../stats-parts.cjs");

module.exports = function StatsCompact(props) {
  var h = props.h;
  var React = props.React;
  var C = require("../../ui/common.cjs");
  var F = require("../../ui/fields.cjs");
  var ctrl = controller.useStats(React, props);

  return frame.render(h, React, C, ctrl, {
    toolbar: toolbar.render(h, C, P, ctrl),
    body: sections.build(h, C, F, P, props, ctrl, { left: 60, kpiClass: "wbsal-kpis-2" }),
    shellClass: "wbsal-shell-compact",
  });
};
