// 标签记录页 · 窄档壳（≤519，单列卡）。三字段全部行内编辑，长按出 quick-menu。
// 结构差异只写在这里：单列分区 + 底条；不读宽度、不量尺寸。
"use strict";

var React = require("react");
var h = React.createElement;
var shell = require("../../records/shell.cjs");
var parts = require("../../records/parts.cjs");

function NarrowLayout(props) {
  var ctx = props.ctx;
  var store = ctx.store, t = ctx.t;
  return h("div", { className: "wbg-groups" },
    store.sections().map(function (section) {
      return h(parts.GroupSection, {
        key: section.name || "__none__", store: store, t: t, section: section,
        layout: "one", onViewAll: ctx.onViewAll,
      });
    }),
    h("div", { className: "wbg-hint" }, t.menuHint),
    h(parts.BottomBar, { store: store, t: t, onCreate: ctx.onCreate })
  );
}

function TagsRecordsNarrow(props) {
  return h(shell.RecordsScreen, Object.assign({}, props, {
    variant: "narrow", layout: NarrowLayout, searchInline: false,
  }));
}

module.exports = TagsRecordsNarrow;
