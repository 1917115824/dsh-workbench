"use strict";
// 520–759：单列，预览常显（不可折叠）+ 样式条（色点/字号/背景/速度）+ 列表 + 贴屏底发送条。
//
// 预览不折叠的理由：这个宽度仍能一屏放下「预览 + 样式条 + 两条列表 + 发送条」，
// 折叠反而多点一次。窄档（≤519）高度紧张才折起来。

var React = require("react");
var h = React.createElement;
var shell = require("../shell.cjs");

function CompactLayout(ctx) {
  return h("div", { className: "wbdm-screen wbdm-compact" }, [
    h("div", { key: "head", className: "wbdm-head" }, [
      ctx.top(),
      ctx.offline(),
    ]),
    h("div", { key: "pv", className: "wbdm-pv-wrap" }, ctx.preview({ height: 120, foldable: false })),
    h("div", { key: "strip", className: "wbdm-strip-wrap" }, ctx.strip({ speed: true })),
    h("div", { key: "body", className: "wbdm-body" }, ctx.list("D2", true)),
    h("div", { key: "bar", className: "wbdm-bar" },
      ctx.state.selecting ? ctx.selectionBar() : ctx.send("fixed")),
  ]);
}

function DanmakuLibraryCompact(props) {
  return h(shell.LibraryScreen, Object.assign({}, props, { variant: "compact", layout: CompactLayout }));
}

module.exports = DanmakuLibraryCompact;
