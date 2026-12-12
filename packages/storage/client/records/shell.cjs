// 记录页的公共外壳：样式注入、配置门、状态分层、面板栈、提示与删除确认。
// 四档壳只提供「版式」函数（props.layout），外壳本身不读宽度、不判断设备；
// 结构差异全部来自 client.src.cjs 的 display 变体声明。
var React = require("react");
var h = React.createElement;
var injectStyles = require("../../../lib/inject-styles.cjs");
var panelHost = require("../../../lib/panel-host.cjs");
var statePanel = require("../../../lib/state-panel.cjs");
var stickyBar = require("../../../lib/sticky-bar.cjs");
var numberField = require("../../../lib/number-field.cjs");
var ListPager = require("../../../lib/list-pager.cjs");
var filterStyles = require("../../../lib/filter-checklist-styles.cjs");
var storeMod = require("./store.cjs");
var parts = require("./parts.cjs");
var styles = require("./styles.cjs");
var legacyStyles = require("../ui/styles.cjs");

var STYLE_ID = "wb-addon-storage-records-css";

function ensureStyles() {
  injectStyles({ id: "wb-addon-storage-style", css: legacyStyles, addon: "wb-addon-storage" });
  injectStyles({
    id: STYLE_ID,
    css: [
      styles.CSS,
      numberField.styles.join("\n"),
      statePanel.styles,
      stickyBar.styles,
      ListPager.styles,
      filterStyles.join("\n"),
      // 详情备注的 Markdown 体与逐块切换按钮共用 tasks 同款样式。
      require("../../../lib/body-styles.cjs"),
    ].join("\n"),
    addon: "wb-addon-storage",
  });
  injectStyles({ id: "wb-addon-storage-panel-css", css: panelHost.styles, addon: "wb-addon-storage" });
}

function RecordsScreen(props) {
  ensureStyles();
  var st = storeMod.useRecordsStore(React, props);
  var variant = props.variant || "wide";
  var store = st.store;
  var t = st.t || (store && store.state.t) || {};
  var rootClass = "wbi-root wbi-records wbi-records-" + variant;
  var rootAttrs = { className: rootClass, "data-wb-records": variant, "data-wbi-variant": variant };

  if (!store) {
    return h("div", rootAttrs, h("div", { className: "wbi-loading" }, "…"));
  }
  if (!st.ready) {
    return h("div", rootAttrs, h(parts.StateBlock, { store: store, kind: "skeleton" }));
  }

  var state = store.state;
  var Layout = props.layout;
  var ctx = {
    h: h,
    React: React,
    store: store,
    t: t,
    variant: variant,
    onSearch: function () {
      store.panels.openSearch();
    },
    onFilter: function () {
      store.panels.openFilter();
    },
    onCreate: function () {
      store.panels.openCreate();
    },
    onDetail: function (row) {
      store.panels.openDetail(row);
    },
    onRefresh: function () {
      store.refresh();
    },
    onAbout: function () {
      store.panels.openAbout();
    },
  };

  var filtersOn = !!(state.query || state.location || state.tagIds.length);
  var content;
  if (state.error && !state.loaded) {
    content = h(parts.StateBlock, {
      store: store,
      kind: state.offline ? "offline" : "error",
      onRetry: function () {
        store.refresh();
      },
    });
  } else if (!state.loaded && state.loading) {
    content = h(parts.StateBlock, { store: store, kind: "skeleton" });
  } else if (state.loaded && !state.rows.length) {
    content = filtersOn
      ? h(parts.StateBlock, {
          store: store,
          kind: "filtered",
          onClear: function () {
            store.clearSearch();
          },
        })
      : h(parts.StateBlock, {
          store: store,
          kind: "empty",
          onCreate: ctx.onCreate,
        });
  } else {
    content = h(Layout, { ctx: ctx });
  }

  var body = h("div", { className: "wbi-body" }, content);

  return h(
    "div",
    rootAttrs,
    h(panelHost.PanelHost, { h: h, React: React, store: store.panelStore }, body),
    h(parts.Toast, { store: store }),
    h(parts.DeleteDialog, { store: store }),
  );
}

module.exports = { RecordsScreen: RecordsScreen, ensureStyles: ensureStyles, STYLE_ID: STYLE_ID };
