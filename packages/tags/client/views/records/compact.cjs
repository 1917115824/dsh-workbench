// 标签记录页 · 双列档壳（520–759，两列卡）。名称行内直编，改色 / 改分组走卡内二级入口。
// 与窄档的真差异是列数与信息密度：两列卡、分区头带计数、底条只有加载更多。
"use strict";

var React = require("react");
var h = React.createElement;
var shell = require("../../records/shell.cjs");
var parts = require("../../records/parts.cjs");

function CompactLayout(props) {
  var ctx = props.ctx;
  var store = ctx.store, t = ctx.t;
  return h("div", { className: "wbg-groups" },
    store.sections().map(function (section) {
      return h(parts.GroupSection, {
        key: section.name || "__none__", store: store, t: t, section: section,
        layout: "two", onViewAll: ctx.onViewAll,
      });
    }),
    h(parts.BottomBar, { store: store, t: t, onCreate: ctx.onCreate })
  );
}

function TagsRecordsCompact(props) {
  return h(shell.RecordsScreen, Object.assign({}, props, {
    variant: "compact", layout: CompactLayout, searchInline: false,
  }));
}

module.exports = TagsRecordsCompact;
