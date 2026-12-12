// 标签记录页 · 宽档壳（>899，表格 + 全选批量 + 创建时间 + 分页）。
// 与紧凑表档的真差异：多出选择列、批量条、创建时间列与分页条。
"use strict";

var React = require("react");
var h = React.createElement;
var shell = require("../../records/shell.cjs");
var parts = require("../../records/parts.cjs");
var copy = require("../../records/copy.cjs");

var COLS = "22px minmax(0,1fr) 64px 148px 132px";

function WideLayout(props) {
  var ctx = props.ctx;
  var store = ctx.store, t = ctx.t;
  var rows = store.rows || [];
  var selState = React.useState({});
  var sel = selState[0] || {};
  var keys = Object.keys(sel).filter(function (key) { return sel[key]; });
  var allChecked = rows.length > 0 && keys.length === rows.length;

  function toggle(row) {
    var next = Object.assign({}, sel);
    if (next[String(row.id)]) delete next[String(row.id)];
    else next[String(row.id)] = true;
    selState[1](next);
  }
  function toggleAll() {
    if (allChecked) { selState[1]({}); return; }
    var next = {};
    rows.forEach(function (row) { next[String(row.id)] = true; });
    selState[1](next);
  }

  return h("div", { className: "wbg-wide" },
    keys.length ? h("div", { className: "wbg-batch" },
      h("span", null, t.selected + " " + keys.length),
      h("button", {
        className: "wbg-btn danger", type: "button",
        onClick: function () {
          store.batchRemove(keys.map(Number));
          selState[1]({});
        },
      }, t.confirmBatch),
      h("button", { className: "wbg-btn ghost", type: "button", onClick: function () { selState[1]({}); } }, t.cancel),
      h("span", { className: "wbg-hint" }, t.batchHint)
    ) : null,
    h("div", { className: "wbg-listhead", style: { "--wbg-cols": COLS } },
      h("input", {
        type: "checkbox", className: "wbg-check", checked: allChecked,
        "aria-label": t.selectAll, onChange: toggleAll,
      }),
      h("span", null, t.name),
      h("span", null, t.references),
      h("span", null, t.createTime),
      h("span", null, t.ops)
    ),
    h("div", { className: "wbg-list" },
      rows.map(function (row) {
        var checked = !!sel[String(row.id)];
        return h(parts.TagTableRow, {
          key: String(row.id), store: store, t: t, row: row,
          columns: COLS, showGroup: false, showTime: true, showColor: false,
          rowClass: "wbg-row", selectable: true, checked: checked,
          onToggle: function () { toggle(row); },
        });
      })
    ),
    h(parts.Pager, {
      store: store, t: t, page: store.page, pages: store.pages, total: store.total,
    })
  );
}

function TagsRecordsWide(props) {
  return h(shell.RecordsScreen, Object.assign({}, props, {
    variant: "wide", layout: WideLayout, searchInline: true,
  }));
}

module.exports = TagsRecordsWide;
