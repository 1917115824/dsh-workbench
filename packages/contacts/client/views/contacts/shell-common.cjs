"use strict";
/**
 * 四个壳共用的屏骨架：顶栏、列表主体、选中条、面板层与轻提示。
 *
 * 壳只决定「这些块怎么摆」（单列 / 左右并列 / 三栏），骨架本身不读宽度。
 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var icons = require("../../ui/icons.cjs");
var cardList = require("../../../../lib/card-list.cjs");
var panelHost = require("../../../../lib/panel-host.cjs");
var statePanel = require("../../../../lib/state-panel.cjs");
var quickMenu = require("../../../../lib/quick-menu.cjs");
var parts = require("./parts.cjs");
var panels = require("./panels.cjs");

var Icon = icons.Icon;
var L = parts.L;

/** 顶栏动作：搜索、分组、新建；宽窄档共用同一组入口，位置由壳决定。 */
function topActions(store, lang, event) {
  var rect = event && event.currentTarget && event.currentTarget.getBoundingClientRect
    ? event.currentTarget.getBoundingClientRect()
    : null;
  return [
    { key: "search", icon: "search", label: L(lang, "search"), onClick: function () { panels.openSearch(store, lang); } },
    { key: "groups", icon: "folder", label: L(lang, "groups"), pressed: Boolean(store.state.groupId), onClick: function () { panels.openGroups(store, lang); } },
    { key: "add", icon: "user-plus", label: L(lang, "addContact"), onClick: function () { panels.openEditor(store, null, lang); } },
    { key: "select", icon: "check", label: L(lang, "select"), onClick: function () { store.beginSelect(null); } },
    { key: "more", icon: "more-horizontal", label: L(lang, "more"), onClick: function (e) {
      var box = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : rect;
      store.setMenu({
        x: box ? box.left : 0,
        y: box ? box.bottom : 0,
        anchorRect: box || null,
        items: [
          { key: "search", label: L(lang, "search"), onSelect: function () { store.closeMenu(); panels.openSearch(store, lang); } },
          { key: "groups", label: L(lang, "groups"), onSelect: function () { store.closeMenu(); panels.openGroups(store, lang); } },
          { key: "add", label: L(lang, "addContact"), onSelect: function () { store.closeMenu(); panels.openEditor(store, null, lang); } },
          { key: "select", label: L(lang, "select"), onSelect: function () { store.closeMenu(); store.beginSelect(null); } },
          { key: "refresh", label: L(lang, "retry"), onSelect: function () { store.closeMenu(); store.refresh(); } },
        ],
      });
    } },
  ];
}

/** 顶栏标题：有分组筛选时把组名亮出来（筛选不是常驻第二行，状态必须在顶栏可见）。 */
function barTitle(store, lang) {
  var st = store.state;
  if (!st.groupId) return parts.L(lang, "contactsTitle");
  var g = (st.groups || []).filter(function (x) { return x.id === st.groupId; })[0];
  return g && g.name ? parts.L(lang, "contactsTitle") + " · " + g.name : parts.L(lang, "contactsTitle");
}

function TopBar(props) {
  var lang = props.lang;
  var actions = props.actions || [];
  return h("header", { className: "wbct-bar" },
    props.onBack ? h("button", { type: "button", className: "wbct-ico", "aria-label": L(lang, "back"), onClick: props.onBack }, h(Icon, { name: "arrow-left", size: 18 })) : null,
    props.title ? h("h2", null, props.title) : null,
    h("span", { className: "wbct-grow" }),
    actions.map(function (action) {
      return h("button", {
        key: action.key,
        type: "button",
        className: "wbct-ico",
        "aria-label": action.label,
        title: action.label,
        "aria-pressed": action.pressed ? "true" : undefined,
        onClick: action.onClick,
      }, h(Icon, { name: action.icon, size: 18 }));
    }));
}

function SelectHead(props) {
  var store = props.store;
  var lang = props.lang;
  var count = store.pickedCount();
  return h("div", { className: "wbct-sel-head" },
    h("b", null, count ? L(lang, "selected", { n: count }) : L(lang, "select")),
    h("span", { className: "wbct-grow" }),
    h(C.Btn, { h: h, onClick: store.selectAll }, L(lang, "selectAll")),
    h(C.Btn, { h: h, onClick: store.cancelSelect }, L(lang, "clear")));
}

/**
 * 列表主体：骨架 / 空 / 搜索无结果 / 分组空 / 错误 / 锁定 / 离线 / 正常。
 * 行是「人卡」，长按进多选；点行由调用方决定是打开详情还是切换选中。
 */
function ListBody(props) {
  var store = props.store;
  var lang = props.lang;
  var st = store.state;
  var scrollRef = React.useRef(null);
  React.useEffect(function () {
    var node = scrollRef.current;
    if (node && st.scrollTop) node.scrollTop = st.scrollTop;
  }, []);
  var rows = store.visibleRows();
  var offline = typeof navigator !== "undefined" && navigator.onLine === false;
  var body;
  if (st.loading && !st.rows.length) {
    body = h(statePanel.StatePanel, { h: h, kind: "skeleton", prefix: "wbct", label: L(lang, "loading") });
  } else if (st.errorKind === "locked") {
    body = h(statePanel.StatePanel, { h: h, kind: "locked", prefix: "wbct", title: L(lang, "locked"), description: st.error || L(lang, "lockedHint"), onAction: props.onSettings, actionLabel: L(lang, "open") });
  } else if (st.error) {
    body = h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: L(lang, "error"), description: st.error, onRetry: store.refresh, actionLabel: L(lang, "retry") });
  } else if (offline) {
    body = h(statePanel.StatePanel, { h: h, kind: "offline", prefix: "wbct", title: L(lang, "offline"), description: L(lang, "emptyHint"), onRetry: store.refresh, actionLabel: L(lang, "retry") });
  } else if (!rows.length && st.groupId) {
    body = h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: L(lang, "emptyGroup"), description: L(lang, "emptyHint") });
  } else if (!rows.length) {
    body = h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: L(lang, "empty"), description: L(lang, "emptyHint"), onAction: function () { panels.openEditor(store, null, lang); }, actionLabel: L(lang, "addContact") });
  } else {
    body = h(cardList.CardList, {
      h: h,
      React: React,
      items: rows,
      density: props.density || "D2",
      skeletonCount: 4,
      onItemClick: function (item, event) {
        if (st.selecting) store.togglePick(item.id);
        else props.onOpen(item, event);
      },
      onItemLongPress: function (item, point) {
        if (st.selecting) return;
        store.beginSelect(item);
        props.onLongPress && props.onLongPress(item, point);
      },
      renderItem: function (item) {
        return parts.ContactCard({
          row: item,
          lang: lang,
          store: store,
          density: props.density || "D2",
          selection: st.selecting,
          selecting: st.selecting,
          picked: Boolean(st.picked[item.id]),
          active: st.activeId === item.id,
          maxGroups: props.maxGroups || 2,
        });
      },
    });
  }
  return h("div", {
    className: "wbct-scroll" + (props.className ? " " + props.className : ""),
    ref: scrollRef,
    "data-selecting": st.selecting ? "true" : "false",
    onScroll: function (event) { store.setScrollTop(event.currentTarget.scrollTop); },
  }, body);
}

/** 中/宽档右栏：有选中人显示详情，否则给空态。 */
function DetailPane(props) {
  var store = props.store;
  var lang = props.lang;
  var row = store.state.activeId ? store.rowById(store.state.activeId) : null;
  if (!row) {
    return h("div", { className: "wbct-paneempty" }, h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: L(lang, "contactsTitle"), description: L(lang, "pickHint") }));
  }
  return h(parts.DetailBody, {
    store: store,
    lang: lang,
    row: row,
    onEdit: function (current) { panels.openEditor(store, current || row, lang); },
    onDeleted: function () {},
  });
}

/** 面板层：PanelHost 包住底下的主平面，QuickMenu 与 toast 叠在最上。 */
function Overlays(props) {
  var store = props.store;
  var lang = props.lang;
  var st = store.state;
  var menu = st.menu;
  return h("div", { className: "wbct-shell-root", style: { display: "contents" } },
    h(panelHost.PanelHost, { h: h, React: React, store: store.panels }, props.children),
    menu ? h(quickMenu.QuickMenu, {
      h: h,
      React: React,
      x: menu.x,
      y: menu.y,
      anchorRect: menu.anchorRect,
      onClose: store.closeMenu,
      items: menu.items || [],
    }) : null,
    st.toast ? h("div", { className: "wbct-toast", role: "status" }, st.toast) : null);
}

module.exports = {
  topActions: topActions,
  barTitle: barTitle,
  TopBar: TopBar,
  SelectHead: SelectHead,
  ListBody: ListBody,
  DetailPane: DetailPane,
  Overlays: Overlays,
  Icon: Icon,
};
