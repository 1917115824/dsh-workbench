"use strict";
// 四个壳共用的屏：样式注入、面板栈、长按菜单、toast，以及「零件怎么摆」的那几个构造函数。
//
// 壳内只认 `props.variant` 这一个结构事实：它决定密度（D2/D3）、预览是否可折叠、
// 发送条是 fixed 还是 inline。没有任何宽度判断，也不自量容器。

var React = require("react");
var h = React.createElement;

var panelHost = require("../../../lib/panel-host.cjs");
var quickMenu = require("../../../lib/quick-menu.cjs");
var SW = require("../../../lib/switch.cjs");
var SB = require("../../../lib/sticky-bar.cjs");

var copy = require("../ui/copy.cjs");
var I = require("../ui/icons.cjs");
var storeMod = require("./store.cjs");
var parts = require("./parts.cjs");
var panels = require("./panels.cjs");
var form = require("./form.cjs");
var preview = require("./preview.cjs");

/** 每档列表密度：宽档 D3（多一行日期），其余 D2。 */
function densityOf(variant) {
  return variant === "wide" ? "D3" : "D2";
}

function LibraryScreen(props) {
  var store = storeMod.useLibrary(React, { api: props.api, lang: props.lang });
  var state = store.state;
  var t = copy.pick(state.lang);
  var variant = props.variant || "wide";
  var menu = React.useState(null);
  var previewOf = store.previewOf();

  function openFilter() {
    store.panels.push(panels.filterPanel({ h: h, React: React, t: t, store: store }));
  }

  function openStyle() {
    store.panels.push(panels.stylePanel({ h: h, React: React, t: t, store: store }));
  }

  function openImport() {
    store.panels.push(panels.importPanel({ h: h, React: React, t: t, store: store }));
  }

  function openMore() {
    store.panels.push(panels.morePanel({
      h: h,
      React: React,
      t: t,
      store: store,
      onImport: openImport,
    }));
  }

  /** 长按卡片：贴触点的 quick-menu，不动面板栈（70 §8）。 */
  function openMenu(row, point) {
    menu[1]({ row: row, point: point || {} });
  }

  function switchOf(row) {
    if (state.selecting) return null;
    return h(SW.Switch, {
      h: h,
      checked: row.enabled !== false,
      ariaLabel: (row.enabled !== false ? t.disable : t.enable) || "启用",
      onChange: function () { store.toggle(row.id); },
    });
  }

  var ctx = {
    h: h,
    React: React,
    t: t,
    store: store,
    state: state,
    variant: variant,
    density: densityOf(variant),
    openFilter: openFilter,
    openStyle: openStyle,
    openMore: openMore,
    openImport: openImport,
    openMenu: openMenu,
    switchOf: switchOf,
    /** 顶栏：窄档把标题缩短成「弹幕」。 */
    top: function (title) {
      return h(parts.TopBar, {
        h: h,
        t: title ? Object.assign({}, t, { title: title }) : t,
        store: store,
        onFilter: openFilter,
        onMore: openMore,
      });
    },
    errBar: function () {
      return h(parts.ErrorBar, { h: h, t: t, store: store });
    },
    list: function (density, pull) {
      return h(parts.ListPane, {
        h: h,
        React: React,
        t: t,
        store: store,
        density: density || densityOf(variant),
        pull: pull,
        pullDisabled: state.busy,
        errorBar: h(parts.ErrorBar, { h: h, t: t, store: store }),
        onLongPress: openMenu,
        switchOf: switchOf,
      });
    },
    selectionBar: function () {
      return h(parts.SelectBar, { h: h, t: t, store: store });
    },
    send: function (flow) {
      return h(parts.SendBar, { h: h, t: t, store: store, flow: flow });
    },
    preview: function (opts) {
      var options = opts || {};
      return h(preview.PreviewPane, {
        h: h,
        t: t,
        style: previewOf.style,
        body: previewOf.body,
        height: options.height,
        foldable: options.foldable,
        open: state.previewOpen,
        onToggle: function () { store.togglePreview(); },
        foldableLabel: t.previewCollapsed,
      });
    },
    strip: function (opts) {
      return h(form.StyleStrip, {
        h: h,
        t: t,
        lang: state.lang,
        draft: state.draft,
        onPatch: function (field, value) { store.patch(field, value); },
        speed: Boolean(opts && opts.speed),
        onMore: (opts && opts.more) === false ? null : openStyle,
      });
    },
    fields: function (columns) {
      return h(form.MoreFields, {
        h: h,
        t: t,
        lang: state.lang,
        draft: state.draft,
        columns: columns,
        onPatch: function (field, value) { store.patch(field, value); },
      });
    },
    content: function (rows) {
      return h(form.ContentField, {
        h: h,
        t: t,
        draft: state.draft,
        rows: rows,
        onPatch: function (field, value) { store.patch(field, value); },
      });
    },
    offline: function () {
      return h(parts.OfflineNotice, { h: h, React: React, t: t, store: store });
    },
    toast: function () {
      return h(parts.Toast, { h: h, store: store });
    },
  };

  var menuNode = menu[0]
    ? h(quickMenu.QuickMenu, {
      h: h,
      React: React,
      x: menu[0].point && menu[0].point.clientX,
      y: menu[0].point && menu[0].point.clientY,
      label: t.rowTitle || "弹幕操作",
      items: [
        { key: "edit", label: t.edit, icon: function () { return I.Icon({ name: "pencil", size: 15 }); }, onSelect: function () { store.select(menu[0].row.id); } },
        { key: "copy-text", label: t.copyText, icon: function () { return I.Icon({ name: "copy", size: 15 }); }, onSelect: function () { store.copyText(menu[0].row.id); } },
        { key: "copy-style", label: t.copyStyle, icon: function () { return I.Icon({ name: "check", size: 15 }); }, onSelect: function () { store.copyStyle(menu[0].row.id); } },
        { key: "up", label: t.moveUp, icon: function () { return I.Icon({ name: "arrow-up", size: 15 }); }, onSelect: function () { store.move(menu[0].row.id, -1); } },
        { key: "down", label: t.moveDown, icon: function () { return I.Icon({ name: "arrow-down", size: 15 }); }, onSelect: function () { store.move(menu[0].row.id, 1); } },
        {
          key: "remove",
          label: t.remove,
          tone: "danger",
          icon: function () { return I.Icon({ name: "trash-2", size: 15 }); },
          confirm: { text: t.confirmRemove },
          onSelect: function () { store.remove(menu[0].row.id); },
        },
      ],
      onClose: function () { menu[1](null); },
    })
    : null;

  return h("div", { className: "wbdm wbdm-v-" + variant, "data-variant": variant }, [
    h(panelHost.PanelHost, { key: "host", h: h, React: React, store: store.panels }, props.layout(ctx)),
    menuNode,
    ctx.toast(),
  ]);
}

module.exports = {
  LibraryScreen: LibraryScreen,
  densityOf: densityOf,
  spacerStyle: SB.spacerStyle,
};
