// 表格档（760–899）：四条纵列的紧凑表 + 右侧详情侧栏。
// 表头吸顶、行内步进器改数量；点行把该件放进右侧栏，详情面板仍可 push。
var React = require("react");
var ui = require("../../ui/ui.cjs");
var parts = require("../../records/parts.cjs");
var shell = require("../../records/shell.cjs");

var h = ui.h;

function countText(store) {
  var state = store.state;
  return state.total + " " + state.t.count;
}

function TableRow(props) {
  var store = props.store;
  var row = props.row;
  var state = store.state;
  var st = state.t;
  var kind = store.stockState(row).kind;
  var low = store.isLow(row);
  var selMode = !!props.selMode;
  var selected = !!props.selected;
  var pick = function () {
    if (selMode && props.onSelect) props.onSelect(String(row.id));
    else props.onPick(row);
  };
  return h(
    "div",
    {
      className: "wbi-trow",
      "data-id": row.id,
      "data-low": low ? "1" : undefined,
      "data-sel": selMode && selected ? "1" : undefined,
      "data-on": props.active ? "1" : undefined,
      onContextMenu: props.onLongPress
        ? function (event) {
            event.preventDefault();
            props.onLongPress(String(row.id));
          }
        : undefined,
      onClick: pick,
    },
    h(
      "div",
      { className: "wbi-tname" },
      selMode
        ? h("input", {
            className: "wbi-check",
            type: "checkbox",
            checked: selected,
            "aria-label": st.select + "：" + String(row.name || ""),
            onChange: function () {
              pick();
            },
            onClick: function (event) {
              event.stopPropagation();
            },
          })
        : null,
      low ? h("span", { className: "wbi-dot", "aria-hidden": "true" }) : null,
      String(row.name || ""),
    ),
    h("div", { className: "wbi-tloc", title: row.location || "" }, row.location || st.noLocation),
    h(
      "div",
      {
        className: "wbi-tqty",
        onClick: function (event) {
          event.stopPropagation();
        },
      },
      selMode ? null : h(parts.Quantity, { store: store, row: row }),
    ),
    h("div", { className: "wbi-tflag" }, kind === "text" ? st.stockText : low ? st.lowStock : ""),
  );
}

function Side(props) {
  var ctx = props.ctx;
  var store = ctx.store;
  var t = ctx.t;
  var row = props.row;
  if (!row) {
    return h("aside", { className: "wbi-side" }, h("div", { className: "wbi-side-empty" }, t.emptyText));
  }
  var low = store.isLow(row);
  return h(
    "aside",
    { className: "wbi-side", "data-wbi-side": "1" },
    h("h3", null, String(row.name || "")),
    h(
      "div",
      { className: "wbi-detail-line" },
      h("span", { className: "wbi-label" }, t.quantity),
      h(parts.Quantity, { store: store, row: row, size: "lg" }),
    ),
    h("div", { className: "wbi-side-row" }, h("span", null, t.location), h("b", null, row.location || t.noLocation)),
    row.brand ? h("div", { className: "wbi-side-row" }, h("span", null, t.brand), h("b", null, row.brand)) : null,
    row.unit ? h("div", { className: "wbi-side-row" }, h("span", null, t.unitLabel), h("b", null, row.unit)) : null,
    low ? h("div", { className: "wbi-side-row" }, h("span", null, t.lowStock), h("b", { "data-low": "1" }, t.lowStock)) : null,
    row.remark ? h("p", { className: "wbi-detail-text" }, row.remark) : null,
    h(
      "div",
      { className: "wbi-detail-foot" },
      h(
        ui.Button,
        {
          icon: "pencil",
          onClick: function () {
            ctx.store.panels.openEdit(row);
          },
        },
        t.edit,
      ),
      h(
        ui.Button,
        {
          onClick: function () {
            ctx.onDetail(row);
          },
        },
        t.detailTitle,
      ),
    ),
  );
}

function TableLayout(props) {
  var ctx = props.ctx;
  var React = ctx.React;
  var store = ctx.store;
  var state = store.state;
  var t = ctx.t;
  var sel = React.useState(null);
  var selId = sel[0];
  var setSelId = sel[1];
  var selMode = !!state.selMode;
  var current = store.row(selId) || state.rows[0] || null;
  return h(
    "div",
    { className: "wbi-table-screen" },
    h(
      "div",
      { className: "wbi-topbar" },
      h(
        "div",
        { className: "wbi-topbar-title" },
        h("h2", null, t.title),
        h("span", { className: "wbi-count", "data-wbi-count": "1" }, countText(store)),
      ),
      h(parts.SearchInput, { store: store }),
      h(parts.IconAction, { icon: "sort", label: t.filter, onClick: ctx.onFilter }),
      h(parts.IconAction, {
        icon: "check",
        label: t.select,
        on: selMode,
        onClick: function () {
          if (selMode) store.exitSelect();
          else store.enterSelect();
        },
      }),
      h(parts.IconAction, { icon: "settings", label: t.settings, onClick: ctx.onAbout }),
      h(ui.Button, { icon: "plus", className: "wbi-primary", onClick: ctx.onCreate }, t.create),
    ),
    selMode ? h(parts.SelBar, { store: store }) : h(parts.FilterSummary, { store: store }),
    h(
      "div",
      { className: "wbi-wide-split" },
      h(
        "div",
        { className: "wbi-wide-grid" },
        h(
          "div",
          { className: "wbi-table" },
          h(
            "div",
            { className: "wbi-thead" },
            h("span", null, t.name),
            h("span", null, t.location),
            h("span", null, t.quantity),
            h("span", null, t.lowStock),
          ),
          state.rows.map(function (row) {
            return h(TableRow, {
              key: String(row.id),
              store: store,
              row: row,
              active: !selMode && current && String(current.id) === String(row.id),
              selMode: selMode,
              selected: state.selIds.indexOf(String(row.id)) >= 0,
              onSelect: function (id) {
                store.toggleSelect(id);
              },
              onLongPress: function (id) {
                if (!selMode) store.enterSelect();
                store.toggleSelect(id);
              },
              onPick: function (picked) {
                setSelId(picked.id);
              },
            });
          }),
        ),
        h(parts.Pager, { store: store }),
      ),
      h(Side, { ctx: ctx, row: current }),
    ),
  );
}

function RecordsTable(props) {
  return h(shell.RecordsScreen, Object.assign({}, props, { variant: "table", layout: TableLayout }));
}

module.exports = { RecordsTable: RecordsTable, TableLayout: TableLayout };
