"use strict";
/**
 * 紧凑档壳（520–759）：清单两列、密度 D1，点一项换成整屏工具页。
 * 与最窄档的真实差别有三处：清单两列、工具页顶栏多一行用途、执行条从底边挪到贴顶
 * （平板竖屏与分屏窄窗里，手腕离底边远，贴顶更顺手）。三处都是结构差异，不靠宽度规则。
 */
var React = require("react");
var h = React.createElement;
var P = require("./parts.cjs");
var tools = require("./index.cjs");

function ToolsCompact(props) {
  var m = tools.useModel(props);
  function backTo() {
    tools.session.back();
  }
  if (m.onList) {
    return h(
      P.Root,
      { tier: "compact", layout: "list" },
      h(P.ListScreen, { m: m, cols: 2, density: "D1" }),
    );
  }
  return h(
    P.Root,
    { tier: "compact", layout: "tool" },
    h(P.ToolScreen, {
      m: m,
      showSub: true,
      stacked: true,
      bar: true,
      barPlacement: "top",
      onBack: backTo,
    }),
  );
}

module.exports = { ToolsCompact: ToolsCompact };
