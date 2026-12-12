// 标签记录页 · 紧凑表档壳（760–899，表格 + 右侧栏）。
// 与宽档的真差异：没有全选与批量删除、没有创建时间列，筛选与排序常驻右侧栏而不是顶栏。
"use strict";

var React = require("react");
var h = React.createElement;
var shell = require("../../records/shell.cjs");
var parts = require("../../records/parts.cjs");

var COLS = "minmax(0,1fr) 22px 88px 64px 120px";

function SideItem(props) {
  return h("button", {
    className: "wbg-side-item", type: "button",
    "aria-pressed": props.active,
    onClick: props.onClick,
  },
    h("span", { className: "wbg-grow" }, props.label),
    props.count === undefined || props.count === "" || props.count === null
      ? null
      : h("span", { className: "wbg-side-count" }, String(props.count))
  );
}

function MidLayout(props) {
  var ctx = props.ctx;
  var store = ctx.store, t = ctx.t;
  var rows = store.rows || [];
  var ungrouped = rows.filter(function (row) { return !String(row.group || ""); }).length;
  var activeGroup = String(store.group || "");
  return h("div", { className: "wbg-mid" },
    h("div", { className: "wbg-table" },
      h("div", { className: "wbg-thead", style: { "--wbg-cols": COLS } },
        h("span", null, t.name), h("span", null, t.color), h("span", null, t.group),
        h("span", null, t.references), h("span", null, t.ops)
      ),
      rows.map(function (row) {
        return h(parts.TagTableRow, {
          key: String(row.id), store: store, t: t, row: row,
          columns: COLS, showGroup: true, showTime: false, rowClass: "wbg-trow",
        });
      })
    ),
    h("aside", { className: "wbg-side", "aria-label": t.filter },
      h("div", { className: "wbg-side-head" }, t.groups),
      h(SideItem, {
        label: t.allGroups, count: store.total, active: activeGroup === "",
        onClick: function () { store.setGroup(""); },
      }),
      (store.groups || []).map(function (item) {
        var name = String(item.name || "");
        return h(SideItem, {
          key: name, label: name || t.ungrouped, count: item.count,
          active: activeGroup === name,
          onClick: function () { store.setGroup(name); },
        });
      }),
      ungrouped
        ? h(SideItem, {
            label: t.ungrouped, count: ungrouped, active: activeGroup === "__none__",
            onClick: function () { store.setGroup("__none__"); },
          })
        : null,
      h("div", { className: "wbg-side-head" }, t.sort),
      h(SideItem, { label: t.sortUpdated, count: "", active: store.sort === "updated", onClick: function () { store.setSort("updated"); } }),
      h(SideItem, { label: t.sortName, count: "", active: store.sort === "name", onClick: function () { store.setSort("name"); } }),
      h(SideItem, { label: t.sortCount, count: "", active: store.sort === "count", onClick: function () { store.setSort("count"); } }),
      h("div", { className: "wbg-hint" }, t.total + " " + store.total + " " + t.items)
    )
  );
}

function TagsRecordsMid(props) {
  return h(shell.RecordsScreen, Object.assign({}, props, {
    variant: "mid", layout: MidLayout, searchInline: false,
  }));
}

module.exports = TagsRecordsMid;
