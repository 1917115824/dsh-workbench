"use strict";
/**
 * 宽档壳（≥900，兜底）：沿用原来的桌面形态——左侧工具 rail + 右侧主区，
 * 输入与结果在工具页里并排。结构与非宽档一致，只把 intrinsics 交给单元自己摆。
 */
var React = require("react");
var h = React.createElement;
var P = require("./parts.cjs");
var tools = require("./index.cjs");

function ToolsWide(props) {
  var m = tools.useModel(props);
  return h(
    P.Root,
    { tier: "wide", layout: "rail", className: "is-wide is-rail" },
    h(P.Rail, { m: m }),
    h(P.MainArea, { m: m, stacked: false }),
  );
}

module.exports = { ToolsWide: ToolsWide };
