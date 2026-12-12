"use strict";
// 主平面零件：顶栏一行、卡片列表、屏底发送条、行内错误条与 toast。
//
// 四个壳只决定「这些零件怎么摆」，零件本身只认 store 与 variant 的两个事实
// （列表密度、发送条是 fixed 还是 inline），不做任何宽度判断。

var CL = require("../../../lib/card-list.cjs");
var SB = require("../../../lib/sticky-bar.cjs");
var SP = require("../../../lib/state-panel.cjs");
var LP = require("../../../lib/list-pager.cjs");
var I = require("../ui/icons.cjs");
var storeMod = require("./store.cjs");
var copy = require("../ui/copy.cjs");

/** 一页多少条：三档一致，超过就给分页条（70 §6「超长列表」）。 */
var PAGE_SIZE = 30;

var DOT = { normal: "muted", accent: "accent", success: "ok", warn: "warn", danger: "danger" };

function iconBtn(h, name, label, onClick, extra) {
  return h("button", Object.assign({
    type: "button",
    className: "wbdm-ibtn",
    "aria-label": label,
    title: label,
    onClick: onClick,
  }, extra || {}), I.Icon({ name: name, size: 16 }));
}

/** 顶栏：标题 + 一行副标（条数/筛选摘要）+ 右侧三个图标（筛选/排序/更多）。 */
function TopBar(props) {
  var h = props.h;
  var t = props.t || {};
  var store = props.store;
  var state = store.state;
  var filters = store.activeFilters();
  var sub = t.kpiLine
    ? copy.fmt(t.kpiLine, { total: state.total, on: state.enabledTotal })
    : state.total + " 条";
  return h("div", { className: "wbdm-top" }, [
    h("div", { key: "row", className: "wbdm-top-row" }, [
      h("h2", { key: "title", className: "wbdm-title" }, t.title || "弹幕库"),
      h("div", { key: "acts", className: "wbdm-top-acts" }, [
        iconBtn(h, "sliders-horizontal", t.filter || "筛选", props.onFilter,
          { "aria-pressed": filters ? "true" : "false", "data-on": filters ? "1" : "0" }),
        iconBtn(h, "arrow-down", t.sortTitle || "排序", props.onSort),
        iconBtn(h, "more-horizontal", t.more || "更多", props.onMore),
      ]),
    ]),
    h("div", { key: "sub", className: "wbdm-top-sub" }, [
      h("span", { key: "t", className: "wbdm-sub-text" }, sub),
      filters
        ? h("button", {
          key: "clear",
          type: "button",
          className: "wbdm-link",
          onClick: function () { store.resetFilter(); },
        }, t.filterReset || "清除筛选")
        : null,
    ]),
  ]);
}

/** 一条弹幕：颜色点 + 样式徽标（字号/模式）+ 文本 + 时间 + 启用开关。长按开 quick-menu。 */
function RowCard(props) {
  var h = props.h;
  var t = props.t || {};
  var row = props.row || {};
  var style = storeMod.styleOf(row);
  var meta = ["#" + (props.index + 1), props.timeText || ""].filter(Boolean);
  var badges = [
    { text: style.fontSize ? style.fontSize + "px" : (t.followGlobal || "默认") },
    { text: style.card ? (t.cardOn || "卡片") : (t.cardOff || "纯文字") },
  ];
  return h(CL.Card, {
    h: h,
    density: props.density,
    dot: DOT[style.tone] || "muted",
    title: "",
    meta: meta,
    badges: badges,
    body: String(row.body || ""),
    active: props.active,
    className: "wbdm-row",
    actions: props.switchNode ? [props.switchNode] : [],
  });
}

/**
 * 列表：下拉刷新 + card-list + 分页条 + 就地六态。
 * 错误不顶掉已有数据（行内条 + 重试），空态与筛选空态分开。
 */
function ListPane(props) {
  var h = props.h;
  var React = props.React;
  var t = props.t || {};
  var store = props.store;
  var state = store.state;
  var rows = store.visibleRows();
  var pageSize = props.pageSize || PAGE_SIZE;
  var page = LP.clampPage(state.page, rows.length, pageSize);
  var slice = LP.pageSlice(rows, page, pageSize);
  var scrollRef = React.useRef ? React.useRef(null) : { current: null };
  var restored = React.useRef ? React.useRef(false) : { current: false };

  // 换壳会重建这个组件：首次挂载时把滚动位置放回去（不重发请求，只还原视口）。
  React.useEffect(function () {
    if (restored.current) return;
    restored.current = true;
    var node = scrollRef.current;
    if (node && state.scrollTop > 0) node.scrollTop = state.scrollTop;
  }, []);

  function onScroll(event) {
    store.setScroll(event && event.currentTarget ? event.currentTarget.scrollTop : 0);
  }

  var empty = null;
  if (!state.loading && !rows.length) {
    empty = state.filter && store.activeFilters()
      ? h(SP.StatePanel, {
        h: h, React: React, kind: "empty", lang: state.lang,
        title: t.filterTitle || "没有匹配结果",
        description: t.filterReset || "清除筛选",
        actionLabel: t.filterReset || "清除筛选",
        onAction: function () { store.resetFilter(); },
      })
      : h(SP.StatePanel, {
        h: h, React: React, kind: "empty", lang: state.lang,
        title: t.emptyTitle || "还没有弹幕",
        description: t.emptyHint || "在下面写一句，发出去就有了",
        actionLabel: t.emptyAction || "写一条",
        onAction: function () { store.newDraft(""); },
      });
  }

  var list = h(CL.CardList, {
    h: h,
    React: React,
    items: slice,
    keyOf: function (row) { return row.id; },
    loading: state.loading,
    density: props.density,
    empty: empty,
    renderItem: function (row, index) {
      return h(RowCard, {
        h: h,
        t: t,
        row: row,
        index: (page - 1) * pageSize + index,
        density: props.density,
        timeText: props.showTime === false ? "" : String(row.createdAt || "").slice(0, 10),
        active: String(state.draft.id) === String(row.id),
        switchNode: props.switchOf ? props.switchOf(row) : null,
      });
    },
    onItemClick: function (row) { store.select(row.id); },
    onItemLongPress: props.onLongPress,
  });

  var body = props.pull === false
    ? h("div", { className: "wbdm-scroll", onScroll: onScroll, ref: function (node) { scrollRef.current = node; } }, list)
    : h(CL.PullRefresh, {
      h: h,
      React: React,
      scrollRef: scrollRef,
      onScroll: onScroll,
      disabled: props.pullDisabled,
      onRefresh: function () { return store.refresh(); },
      refreshingLabel: t.loading || "刷新中…",
      releaseLabel: t.retry || "松开刷新",
    }, list);

  return h("div", { className: "wbdm-list" }, [
    props.errorBar || null,
    body,
    rows.length > pageSize
      ? h("div", { key: "pager", className: "wbdm-pager-wrap" }, h(LP, {
        h: h,
        total: rows.length,
        page: page,
        pageSize: pageSize,
        onChange: function (next) { store.setPage(next); },
        label: t.title || "弹幕库",
        prevText: t.back || "‹ 上一页",
        nextText: t.more || "下一页 ›",
      }))
      : null,
  ]);
}

/**
 * 发送条：一颗主操作（发送 / 保存），输入框字号 ≥16px 防缩放。
 * 空文本时按钮 disabled，回车走 store.send() 由它就地红字，两条路都不产生请求。
 */
function SendBar(props) {
  var h = props.h;
  var t = props.t || {};
  var store = props.store;
  var state = store.state;
  var draft = state.draft || {};
  var editing = Boolean(draft.id);
  var canSend = String(draft.body || "").trim().length > 0 && !state.busy;
  var err = state.err && state.err.field === "body" ? state.err : null;

  // 编辑态提示带行号（「正在编辑第 2 条」）；draft 没存行号，按 id 从全量行里现查。
  var editingIndex = editing
    ? (state.rows || []).findIndex(function (item) { return String(item.id) === String(state.draft.id); }) + 1
    : 0;
  var hint = editing
    ? copy.fmt(t.editingLine || "正在编辑第 {n} 条", { n: editingIndex > 0 ? editingIndex : "" })
    : (t.sendHint || "");

  var input = h("input", {
    key: "input",
    className: "wbdm-send-input",
    type: "text",
    inputMode: "text",
    enterKeyHint: "send",
    maxLength: storeMod.MAX_BODY,
    value: String(draft.body || ""),
    placeholder: editing ? hint : t.addPlaceholder,
    "aria-label": t.sectionContent || "弹幕内容",
    "aria-invalid": err ? "true" : undefined,
    disabled: state.busy,
    onChange: function (event) { store.setBody(event.target.value); },
    onKeyDown: function (event) {
      if (event.key !== "Enter" || event.shiftKey) return;
      event.preventDefault();
      store.send();
    },
  });

  var primary = h("button", {
    key: "send",
    type: "button",
    className: "wbdm-send-btn",
    "data-primary": "1",
    disabled: canSend ? undefined : true,
    onClick: function () { store.send(); },
  }, [
    I.Icon({ key: "i", name: editing ? "check" : "send", size: 16 }),
    h("span", { key: "l" }, editing ? (state.busy ? (t.saving || "保存中…") : (t.save || "保存")) : (state.busy ? (t.sending || "发送中…") : (t.send || "发送"))),
  ]);

  var lines = [
    h("div", { key: "row", className: "wbdm-send-row" }, [
      input,
      editing
        ? h("button", {
          key: "new",
          type: "button",
          className: "wbdm-send-alt",
          onClick: function () { store.newDraft(""); },
        }, t.newLine || "新建")
        : null,
      primary,
    ]),
    err
      ? h("p", { key: "err", className: "wbdm-send-err", role: "alert" }, err.text)
      : h("p", { key: "hint", className: "wbdm-send-hint" }, hint),
  ];

  return h(SB.StickyBar, {
    h: h,
    className: "wbdm-send",
    flow: props.flow === "inline" ? "inline" : "fixed",
    label: editing ? (t.edit || "编辑弹幕") : (t.send || "发送弹幕"),
  }, [h("div", { key: "in", className: "wbdm-send-in" }, lines)]);
}

/** 就地错误条：保留旧数据，只提示一次失败并可重试。 */
function ErrorBar(props) {
  var h = props.h;
  var t = props.t || {};
  var state = props.store.state;
  if (!state.error) return null;
  return h("div", { className: "wbdm-errbar", role: "alert" }, [
    h("span", { key: "t", className: "wbdm-errbar-text" }, state.error),
    h("button", {
      key: "r",
      type: "button",
      className: "wbdm-btn ghost",
      onClick: function () { props.store.refresh(); },
    }, t.retry || "重试"),
  ]);
}

/** 离线：顶栏状态点 + 可关闭提示，写操作由 store 自行拦住。 */
function OfflineNotice(props) {
  var h = props.h;
  var React = props.React;
  var t = props.t || {};
  var state = props.store.state;
  var hidden = React.useState(false);
  if (state.online !== false || hidden[0]) return null;
  return h("div", { className: "wbdm-notice", role: "status" }, [
    h("span", { key: "d", className: "wbdm-notice-dot", "aria-hidden": "true" }),
    h("span", { key: "t", className: "wbdm-notice-text" }, (t.offlineTitle || "离线") + " · " + (t.offlineHint || "写操作暂不可用")),
    h("button", {
      key: "x",
      type: "button",
      className: "wbdm-ibtn sm",
      "aria-label": t.gotIt || "知道了",
      onClick: function () { hidden[1](true); },
    }, I.Icon({ name: "x", size: 14 })),
  ]);
}

/** 选择模式底条：批量删除是唯一的多选动作，选中集合在壳之上。 */
function SelectBar(props) {
  var h = props.h;
  var t = props.t || {};
  var store = props.store;
  var state = store.state;
  var n = (state.selection || []).length;
  return h(SB.StickyBar, {
    h: h,
    className: "wbdm-select",
    flow: "fixed",
    label: t.selectMode || "选择模式",
  }, [h("div", { key: "in", className: "wbdm-select-in" }, [
    h("span", { key: "n", className: "wbdm-select-n" }, copy.fmt(t.selected || "已选 {n} 条", { n: n })),
    h("button", {
      key: "all",
      type: "button",
      className: "wbdm-btn ghost",
      onClick: function () { store.selectAllVisible(); },
    }, t.selectAll || "全选"),
    h("button", {
      key: "done",
      type: "button",
      className: "wbdm-btn ghost",
      onClick: function () { store.exitSelect(); },
    }, t.cancel || "取消"),
    h("button", {
      key: "rm",
      type: "button",
      className: "wbdm-btn danger",
      disabled: !n || state.busy ? true : undefined,
      onClick: function () { store.removeSelected(); },
    }, t.remove || "删除"),
  ])]);
}

/** 轻提示：抄写成功、样式已复制、删除完成都走这一条。 */
function Toast(props) {
  var h = props.h;
  var toast = props.store.state.toast;
  if (!toast || !toast.text) return null;
  return h("div", {
    className: "wbdm-toast",
    "data-tone": toast.tone || "default",
    role: "status",
    "aria-live": "polite",
  }, toast.text);
}

module.exports = {
  PAGE_SIZE: PAGE_SIZE,
  TopBar: TopBar,
  RowCard: RowCard,
  ListPane: ListPane,
  SendBar: SendBar,
  SelectBar: SelectBar,
  ErrorBar: ErrorBar,
  OfflineNotice: OfflineNotice,
  Toast: Toast,
};
