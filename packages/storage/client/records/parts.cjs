// 记录页的共享件：顶栏搜索框、数量步进器、整屏状态、提示条、删除确认、分页。
// 这里只做「每档都要用、结构相同」的部分；每一档的布局差异写在各档壳里。
var React = require("react");
var ui = require("../ui/ui.cjs");
var NF = require("../../../lib/number-field.cjs");
var SP = require("../../../lib/state-panel.cjs");
var ListPager = require("../../../lib/list-pager.cjs");
var Highlight = require("../ui/highlight.cjs")(React);

var h = ui.h;

/** 顶栏里的搜索框：回车提交，清空即恢复。 */
function SearchInput(props) {
  var store = props.store;
  var state = store.state;
  return h("input", {
    className: "wbi-search" + (props.className ? " " + props.className : ""),
    type: "search",
    value: state.text,
    placeholder: state.t.searchPh,
    "aria-label": state.t.search,
    onChange: function (event) {
      store.setText(event.target.value);
    },
    onKeyDown: function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        store.applySearch(state.text);
      } else if (event.key === "Escape" && state.text) {
        event.preventDefault();
        store.setText("");
        store.applySearch("");
      }
    },
  });
}

function IconAction(props) {
  return h(
    ui.Button,
    {
      icon: props.icon,
      iconOnly: true,
      className: "wbi-iconbtn" + (props.className ? " " + props.className : ""),
      "aria-label": props.label,
      title: props.label,
      disabled: props.disabled,
      "data-on": props.on ? "1" : undefined,
      onClick: props.onClick,
    },
    props.label,
  );
}

/** 单行数量步进器：`-` 数字 `+`。数字本身可点、可直接输入（失焦或回车提交）。 */
function Quantity(props) {
  var store = props.store;
  var row = props.row;
  var state = store.state;
  var st = state.t;
  var kind = store.stockState(row).kind;
  var shown = store.displayValue(row);
  var low = store.isLow(row);
  var textOnly = kind === "text";
  var blank = shown === "" && kind === "empty";
  return h(
    "div",
    {
      className: "wbi-qty" + (props.size ? " is-" + props.size : "") + (textOnly ? " is-text" : ""),
      "data-low": low ? "1" : undefined,
      "data-pending": state.saving[String(row.id)] || hasDraft(state, row) ? "1" : undefined,
      role: "group",
      "aria-label": st.quantity,
    },
    h(IconAction, {
      icon: "minus",
      label: st.minus,
      disabled: textOnly,
      onClick: function () {
        store.bumpStock(row, -1);
      },
    }),
    textOnly
      ? h("span", { className: "wbi-qty-text", title: st.stockText }, String(shown))
      : h(NF.NumberField, {
          h: h,
          lang: state.lang,
          value: blank ? "" : String(shown),
          min: 0,
          integer: true,
          hint: false,
          wide: false,
          className: "wbi-qty-field",
          placeholder: "-",
          ariaLabel: st.quantity,
          onCommit: function (next) {
            store.commitStock(row, next === null ? "" : String(next));
          },
        }),
    h(IconAction, {
      icon: "plus",
      label: st.plus,
      disabled: textOnly,
      onClick: function () {
        store.bumpStock(row, 1);
      },
    }),
    state.rowErrors[String(row.id)]
      ? h("span", { className: "wbi-qty-err", role: "alert" }, state.rowErrors[String(row.id)])
      : null,
  );
}

function hasDraft(state, row) {
  return Object.prototype.hasOwnProperty.call(state.drafts, String(row.id));
}

/** 整屏状态：空 / 骨架 / 错误 / 离线 / 锁定，文案来自设计稿 §7。 */
function StateBlock(props) {
  var state = props.store.state;
  var st = state.t;
  var kind = props.kind;
  var copy = {
    empty: { title: st.emptyTitle, description: st.emptyText, actionLabel: st.emptyAction, onAction: props.onCreate },
    filtered: { title: st.filteredTitle, description: st.filteredText, actionLabel: st.clearFilter, onAction: props.onClear },
    error: { title: st.errorTitle, description: st.errorText, actionLabel: st.retry, onAction: props.onRetry },
    offline: { title: st.offlineTitle, description: st.offlineText, actionLabel: st.retry, onAction: props.onRetry },
    locked: { title: st.lockedTitle, description: st.lockedText, actionLabel: st.retry, onAction: props.onRetry },
  }[kind] || {};
  return h(SP.StatePanel, {
    h: h,
    lang: state.lang,
    kind: kind === "filtered" ? "empty" : kind,
    prefix: "wbi",
    title: copy.title,
    description: copy.description,
    actionLabel: copy.actionLabel,
    onAction: copy.onAction,
    onRetry: copy.onAction,
    retryLabel: copy.actionLabel,
    className: "wbi-state",
  });
}

/** 轻提示：数量改完给一句「已保存」，失败由行内红字说明。 */
function Toast(props) {
  var message = props.store.state.toast;
  if (!message) return null;
  return h("div", { className: "wbi-toast", role: "status", "aria-live": "polite" }, message);
}

/** 删除二次确认：写清「删的是哪件、影响是什么」；批量删除同层确认，列前几件名字。 */
function DeleteDialog(props) {
  var store = props.store;
  var state = store.state;
  var st = state.t;
  var row = state.confirmRow;
  var bulk = state.confirmBulk;
  if (!row && !bulk) return null;
  var body;
  if (bulk) {
    var names = bulk
      .map(function (id) {
        var hit = store.row(id);
        return hit ? hit.name || "" : "";
      })
      .filter(Boolean);
    var shown = names.slice(0, 5).join("、");
    if (names.length > 5) shown += " 等 " + names.length + " 件";
    body = [
      h("p", { className: "wbi-dialog-text", key: "t" }, st.bulkDelete + " · " + names.length + " 件"),
      h("p", { className: "wbi-dialog-note", key: "n" }, shown),
      h("p", { className: "wbi-dialog-note", key: "w" }, st.deleteWarn),
    ];
  } else {
    body = [
      h("p", { className: "wbi-dialog-text" }, (row.name || "") + (row.location ? " · " + row.location : "")),
      h("p", { className: "wbi-dialog-note" }, st.deleteWarn),
    ];
  }
  return h(
    ui.Modal,
    {
      title: st.confirmDel,
      onClose: function () {
        store.cancelDelete();
      },
    },
    body,
    h(
      "div",
      { className: "wbi-dialog-foot" },
      h(
        ui.Button,
        {
          onClick: function () {
            store.cancelDelete();
          },
        },
        st.cancel,
      ),
      h(
        ui.Button,
        {
          kind: "danger",
          disabled: state.deleting,
          onClick: function () {
            if (bulk) store.removeSelected();
            else store.remove(row);
          },
        },
        state.deleting ? st.deleting : bulk ? st.bulkDelete : st.del,
      ),
    ),
  );
}

/** 选择模式的操作条：已选计数 + 全选本页 / 删除所选 / 退出选择。 */
function SelBar(props) {
  var store = props.store;
  var state = store.state;
  var st = state.t;
  return h(
    "div",
    { className: "wbi-selbar", "data-wbi-selbar": "1" },
    h("span", { className: "wbi-selbar-count" }, st.selected + " " + state.selIds.length),
    h("span", { className: "wbi-selbar-hint" }, st.selHint),
    h("span", { className: "wbi-grow" }),
    h(
      ui.Button,
      {
        className: "wbi-selbar-btn",
        disabled: state.deleting,
        onClick: function () {
          store.selectAll();
        },
      },
      st.selectAll,
    ),
    h(
      ui.Button,
      {
        className: "wbi-selbar-btn",
        kind: "danger",
        disabled: state.deleting || !state.selIds.length,
        onClick: function () {
          store.askDeleteSelected();
        },
      },
      st.bulkDelete,
    ),
    h(
      ui.Button,
      {
        className: "wbi-selbar-btn",
        disabled: state.deleting,
        onClick: function () {
          store.exitSelect();
        },
      },
      st.exitSelect,
    ),
  );
}

function Pager(props) {
  var store = props.store;
  var state = store.state;
  if (state.pages <= 1) return null;
  return h(ListPager, {
    h: h,
    total: state.total,
    pageSize: state.pageSize,
    page: state.page,
    label: state.t.title,
    prevText: state.t.prevPage,
    nextText: state.t.nextPage,
    className: "wbi-pager",
    onChange: function (page) {
      store.load(page, false);
    },
  });
}

/** 生效中的筛选：一行文字 + 清掉，不占第二排 chip。 */
function FilterSummary(props) {
  var store = props.store;
  var state = store.state;
  var st = state.t;
  if (!state.query && !state.location && !state.tagIds.length) return null;
  var parts = [];
  if (state.location) parts.push(state.location);
  if (state.tagIds.length) parts.push(st.tags + " " + state.tagIds.length);
  return h(
    "div",
    { className: "wbi-filtsum" },
    h("span", { className: "wbi-filtsum-label" }, state.query ? "“" + state.query + "”" : "") ,
    parts.length ? h("span", { className: "wbi-filtsum-parts" }, parts.join(" · ")) : null,
    h(
      "button",
      {
        type: "button",
        className: "wbi-filtsum-clear",
        onClick: function () {
          store.clearSearch();
        },
      },
      st.clearFilter,
    ),
  );
}

/** 三档共用的一行物品：左边名称与 meta，右边数量步进器（就地改，不跳详情）。
 * 选择模式下点行变勾选（长按 contextmenu 同样进入），勾选框放右侧顶替步进器。 */
function ItemRow(props) {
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
    else props.onOpen(row);
  };
  var meta = [];
  if (row.location) meta.push(row.location);
  if (row.brand) meta.push(row.brand);
  if (row.unit) meta.push(row.unit);
  if (kind === "text") meta.push(st.stockText);
  return h(
    "div",
    {
      className: "wbi-item" + (props.className ? " " + props.className : ""),
      "data-low": low ? "1" : undefined,
      "data-sel": selMode && selected ? "1" : undefined,
      "data-id": row.id,
      role: "button",
      tabIndex: 0,
      onClick: pick,
      onContextMenu: props.onLongPress
        ? function (event) {
            event.preventDefault();
            props.onLongPress(String(row.id));
          }
        : undefined,
      onKeyDown: function (event) {
        if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
          event.preventDefault();
          pick();
        }
      },
    },
    h(
      "div",
      { className: "wbi-item-main" },
      h(
        "div",
        { className: "wbi-item-name" },
        low ? h("span", { className: "wbi-dot", "aria-hidden": "true" }) : null,
        h(Highlight, { text: String(row.name || ""), keyword: state.query || "" }),
      ),
      meta.length
        ? h(
            "div",
            { className: "wbi-item-meta" },
            meta.map(function (text, index) {
              // 位置/品牌参与搜索口径，跟着高亮；单位与「数量是文本」提示不参与搜索。
              var hit = index < 2 && state.query;
              return h(
                "span",
                { key: index },
                hit ? h(Highlight, { text: text, keyword: state.query }) : text,
              );
            }),
          )
        : null,
      props.extra || null,
    ),
    selMode
      ? h(
          "div",
          {
            className: "wbi-item-side",
            onClick: function (event) {
              event.stopPropagation();
            },
            onKeyDown: function (event) {
              event.stopPropagation();
            },
          },
          h("input", {
            className: "wbi-check",
            type: "checkbox",
            checked: selected,
            "aria-label": st.select + "：" + String(row.name || ""),
            onChange: function () {
              pick();
            },
          }),
          low ? h("span", { className: "wbi-low" }, st.lowStock) : null,
        )
      : h(
          "div",
          {
            className: "wbi-item-side",
            onClick: function (event) {
              event.stopPropagation();
            },
            onKeyDown: function (event) {
              event.stopPropagation();
            },
          },
          h(Quantity, { store: store, row: row, size: props.size }),
          low ? h("span", { className: "wbi-low" }, st.lowStock) : null,
        ),
  );
}

module.exports = {
  SearchInput: SearchInput,
  ItemRow: ItemRow,
  IconAction: IconAction,
  Quantity: Quantity,
  StateBlock: StateBlock,
  Toast: Toast,
  DeleteDialog: DeleteDialog,
  SelBar: SelBar,
  Pager: Pager,
  FilterSummary: FilterSummary,
  hasDraft: hasDraft,
};
