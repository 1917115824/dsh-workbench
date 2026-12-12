// 标签记录页的公共外壳：配置门、样式注入、面板栈、长按菜单、toast 与六态顺序。
// 四档壳只提供「版式」函数（props.layout），外壳本身不读宽度、不判断设备，
// 结构差异全部来自变体声明（client.src.cjs 的 display）。
var React = require("react");
var h = React.createElement;
var injectStyles = require("../../../lib/inject-styles.cjs");
var panelHost = require("../../../lib/panel-host.cjs");
var quickMenu = require("../../../lib/quick-menu.cjs");
var storeMod = require("./store.cjs");
var COPY = require("./copy.cjs");
var parts = require("./parts.cjs");
var panels = require("./panels.cjs");
var icons = require("../ui/icons.cjs");
var Icon = icons.Icon;
var styles = require("./styles.cjs");

var STYLE_ID = "wb-addon-tags-records-css";

function ensureStyles() {
  injectStyles({ id: STYLE_ID, css: styles.CSS, addon: "wb-addon-tags" });
  // 面板栈的几何与遮罩样式由共享层提供，插件只负责把它注进自己的样式表。
  injectStyles({ id: "wb-addon-tags-panel-css", css: panelHost.styles, addon: "wb-addon-tags" });
}

/** 长按 / 右键菜单：重命名、改色、移动分组、引用、合并、删除（后两者带二次确认）。 */
function menuItems(store, t, row) {
  var count = Number(row && row.count || 0);
  return [
    { key: "rename", label: t.rename, icon: h(Icon, { name: "pencil", size: 16 }),
      onSelect: function () { store.closeMenu(); store.beginRename(row); } },
    { key: "color", label: t.changeColor,
      onSelect: function () { store.closeMenu(); store.openPalette(row); } },
    { key: "group", label: t.moveGroup,
      onSelect: function () { store.closeMenu(); panels.openMove(store, t, row); } },
    { key: "refs", label: t.references,
      onSelect: function () { store.closeMenu(); panels.openRefs(store, t, row); } },
    { key: "merge", label: t.merge,
      onSelect: function () { store.closeMenu(); panels.openMerge(store, t, row); } },
    { key: "delete", label: t.del, tone: "danger",
      confirm: { text: t.deleteWarn + " " + count + " " + t.refCount, label: t.confirmDel },
      onSelect: function () { store.closeMenu(); store.remove(row); } },
  ];
}

function RecordsScreen(props) {
  ensureStyles();
  var st = storeMod.useRecordsStore(React, props);
  var t = (st.store && st.store.t) || COPY.copyFor(props.lang);
  var variant = props.variant || "wide";

  if (!st.ready || !st.store) {
    return h("div", { className: "wbg-root wbg-records-" + variant, "data-wb-records": variant },
      h("div", { className: "wbg-loading" }, t.loading));
  }

  var store = st.store;
  var Layout = props.layout;
  var ctx = {
    h: h, React: React, store: store, t: t, panels: panels, variant: variant,
    onSearch: function () { panels.openSearch(store, t); },
    onFilter: function () { panels.openFilter(store, t); },
    onCreate: function () { panels.openCreate(store, t); },
    onViewAll: function (row) { panels.openRefs(store, t, row); },
  };

  var searching = !!(store.query || store.group);
  var content = [
    store.error ? h(parts.ErrorBar, {
      key: "err", t: t, error: store.error,
      onRetry: function () { store.refresh(); },
    }) : null,
    !store.loaded ? h(parts.Skeleton, { key: "sk" }) : null,
    store.loaded && !store.rows.length ? h(parts.EmptyState, {
      key: "empty", t: t, searching: searching,
      onClear: function () { store.clearSearch(); store.setGroup(""); },
      onCreate: ctx.onCreate,
    }) : null,
    store.loaded && store.rows.length ? h(Layout, { key: "layout", ctx: ctx }) : null,
  ].filter(Boolean);

  var body = h("div", { className: "wbg-body" },
    h(parts.TopBar, {
      store: store, t: t, title: props.title, searchInline: !!props.searchInline,
      onSearch: ctx.onSearch, onFilter: ctx.onFilter, onCreate: ctx.onCreate,
    }),
    content
  );

  var menu = store.menu ? h(quickMenu.QuickMenu, {
    h: h, React: React,
    x: store.menu.rect && store.menu.rect.x,
    y: store.menu.rect && store.menu.rect.y,
    items: menuItems(store, t, store.menu.row),
    onClose: function () { store.closeMenu(); },
    width: 220,
    label: t.more,
  }) : null;

  return h("div", { className: "wbg-root wbg-records-" + variant, "data-wb-records": variant },
    h(panelHost.PanelHost, { h: h, React: React, store: store.panels }, body),
    menu,
    h(parts.Toast, { message: store.toast })
  );
}

module.exports = { RecordsScreen: RecordsScreen, ensureStyles: ensureStyles, menuItems: menuItems };
