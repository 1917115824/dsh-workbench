"use strict";
// 兜底档（≥900）：列表 + 编辑栏两栏并排。
//
// 这是本次改造才真做出来的桌面形态：改造前桌面是「hero + 单列表卡 + 遮罩弹窗」，
// 编辑与列表不同屏。两栏之后样式字段常显、发送条在右栏底部 inline，编辑与预览同屏。

var React = require("react");
var h = React.createElement;
var shell = require("../shell.cjs");

function WideLayout(ctx) {
  return h("div", { className: "wbdm-screen wbdm-wide" }, [
    h("div", { key: "head", className: "wbdm-head" }, ctx.top()),
    h("div", { key: "two", className: "wbdm-two" }, [
      h("div", { key: "left", className: "wbdm-col wbdm-col-list" }, ctx.list("D3", false)),
      h("div", { key: "right", className: "wbdm-col wbdm-col-edit" }, [
        h("div", { key: "pv", className: "wbdm-edit-pv" }, ctx.preview({ height: 160, foldable: false })),
        h("div", { key: "form", className: "wbdm-edit" }, [ctx.content(2), ctx.strip()]),
        h("div", { key: "fields", className: "wbdm-edit-fields" }, ctx.fields(2)),
        h("div", { key: "bar", className: "wbdm-edit-bar" },
          ctx.state.selecting ? ctx.selectionBar() : ctx.send("inline")),
      ]),
    ]),
  ]);
}

function DanmakuLibraryWide(props) {
  return h(shell.LibraryScreen, Object.assign({}, props, { variant: "wide", layout: WideLayout }));
}

module.exports = DanmakuLibraryWide;
