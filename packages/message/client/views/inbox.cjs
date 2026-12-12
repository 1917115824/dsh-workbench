"use strict";

/**
 * 收件箱宽档（≥900px）：桌面列表 + 工具条 + 分页。
 *
 * 与三档窄屏共用同一份 store（按 api 弱引用），所以从 899 拉到 900 时展开集合、
 * 选择集合与滚动位都还在，也不会重发一轮 list。工具条只在这一档存在：
 * 窄档把搜索/筛选收进顶栏图标，避免第二行把首屏高度吃掉。
 */

var React = require("react");
var h = React.createElement;
var PS = require("../../../lib/panel-host.cjs");
var SW = require("../../../lib/switch.cjs");
// 级别筛选走共享下拉：原生 select 的弹出层不跟主题、窄档还会溢出窗口。
var DS = require("../../../lib/dropdown-select.cjs");
var Store = require("./inbox/store.cjs");
var P = require("./inbox/parts.cjs");

module.exports = function InboxWide(props) {
  var m = Store.useInbox(props);
  var t = m.t;
  var pages = Math.max(1, Math.ceil((m.total || 0) / (m.st.pageSize || 20)));
  var levels = [["", t.levelAll]];
  Object.keys(t.level || {}).forEach(function (name) { levels.push([name, t.level[name]]); });

  var toolbar = h("div", { className: "wbm-toolbar wbm-toolbar-inbox", key: "toolbar" }, [
    h(SW.Switch, {
      key: "unread",
      h: h,
      checked: !!m.filters.unreadOnly,
      label: t.unreadOnly,
      onChange: function (next) { m.actions.setFilter({ unreadOnly: next }); },
    }),
    h(DS.Select, {
      key: "level",
      className: "wbm-select",
      value: m.filters.level || "",
      "aria-label": t.filterLevel,
      onChange: function (event) { m.actions.setFilter({ level: event.target.value }); },
    }, levels.map(function (pair) {
      return h("option", { key: pair[0] || "all", value: pair[0] }, pair[1]);
    })),
    h("input", {
      key: "search",
      className: "wbm-input",
      type: "search",
      value: m.st.draft,
      placeholder: t.searchPlaceholder,
      "aria-label": t.search,
      onChange: function (event) { m.actions.setText(event.target.value); },
    }),
    h("span", { className: "wbm-sumbox", key: "sum" }, t.unreadCount.replace("{n}", String(m.unread)) + " · " + t.total.replace("{n}", String(m.total))),
    h("span", { className: "wbm-grow", key: "grow" }),
    m.selecting ? h(P.Btn, { key: "selnone", onClick: function () { m.actions.setSelecting(false); } }, t.selectNone)
      : h(P.Btn, { key: "sel", onClick: function () { m.actions.setSelecting(true); } }, t.select),
    h(P.Btn, {
      key: "readall",
      kind: "primary",
      disabled: !m.unread,
      onClick: function () { m.actions.markAll(); },
    }, t.markAll),
    h(P.Btn, { key: "refresh", icon: "refresh", onClick: function () { m.actions.refresh(); } }, t.retry),
  ]);

  var selection = m.selecting
    ? h("div", { className: "wbm-toolbar wbm-selectbar", key: "selbar" }, [
      h("span", { className: "wbm-sumbox", key: "n" }, P.fmt(t.selectedCount, { n: Object.keys(m.selected).length })),
      h("span", { className: "wbm-grow", key: "g" }),
      h(P.Btn, { key: "all", onClick: function () { m.actions.selectAll(); } }, t.selectAll),
      h(P.Btn, { key: "read", onClick: function () { m.actions.markRead(m.actions.selectedIds()); } }, t.read),
      h(P.Btn, { key: "unread", onClick: function () { m.actions.markUnread(m.actions.selectedIds()); } }, t.unread),
      h(P.Btn, {
        key: "del",
        className: "wbm-btn-danger",
        onClick: function () { P.openDelete(m, m.actions.selectedIds()); },
      }, t.delete),
    ])
    : null;

  var pager = h("div", { className: "wbm-pager", key: "pager" }, [
    h(P.Btn, {
      key: "prev",
      disabled: m.st.page <= 1,
      onClick: function () { m.actions.load(m.st.page - 1, false); },
    }, t.prev),
    h("span", { className: "wbm-pageinfo", key: "info" }, t.pageInfo.replace("{page}", String(m.st.page)).replace("{pages}", String(pages))),
    h(P.Btn, {
      key: "next",
      disabled: m.st.page >= pages,
      onClick: function () { m.actions.load(m.st.page + 1, false); },
    }, t.next),
  ]);

  return h(
    "div",
    { className: "wbm-root wbm-shell wbm-shell-wide", "data-wb-layout": "wide", "data-wb-view": "inbox" },
    h(PS.PanelHost, { h: h, React: React, store: m.panels },
      h("div", { className: "wbm-screen", key: "screen" }, [
        toolbar,
        selection,
        P.listFlow(m, { group: false, clamp: 99, selectable: false }),
        pager,
      ])),
  );
};
