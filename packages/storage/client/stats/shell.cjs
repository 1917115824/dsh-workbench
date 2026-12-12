// 统计页外壳：状态门、样式注入、面板栈都收在这里；各档只负责摆结构。
var React = require("react");
var ui = require("../ui/ui.cjs");
var panelHost = require("../../../lib/panel-host.cjs");
var inject = require("../../../lib/inject-styles.cjs");
var chartsLib = require("../../../lib/stats-charts.cjs");
var statePanel = require("../../../lib/state-panel.cjs");
var storeMod = require("./store.cjs");
var panels = require("./panels.cjs");
var parts = require("./parts.cjs");
var styles = require("./styles.cjs");

var h = ui.h;
var STYLE_ID = "wb-addon-storage-stats-css";

function ensureStyles() {
  if (typeof document === "undefined") return;
  inject({ id: STYLE_ID, css: styles.CSS, addon: "wb-addon-storage" });
  inject({ id: "wbst-charts-css", css: chartsLib.css("wbst", {}), addon: "wb-addon-storage" });
  inject({ id: "wb-addon-storage-state-css", css: statePanel.styles, addon: "wb-addon-storage" });
  inject({ id: "wb-addon-storage-panel-css", css: panelHost.styles, addon: "wb-addon-storage" });
}

function StatsScreen(props) {
  ensureStyles();
  var st = storeMod.useStatsStore(React, props);
  var store = st.store;
  var state = store.state;
  var variant = props.variant || "wide";
  var rootAttrs = { className: "wbi-root wbi-stats wbi-stats-" + variant, "data-wb-stats": variant, "data-wbi-variant": variant };
  var panelRef = React.useRef(null);
  if (!panelRef.current) panelRef.current = panelHost.createStore();
  var panelStore = panelRef.current;
  var Layout = props.layout;
  var t = state.t;

  var content;
  if (state.error && !state.loaded) {
    content = h(parts.StateBlock, { store: store, kind: state.offline ? "offline" : "error", onRetry: store.load });
  } else if (!state.loaded) {
    content = h(parts.StateBlock, { store: store, kind: "skeleton" });
  } else if (!state.data || !state.data.total) {
    content = h(parts.StateBlock, { store: store, kind: "empty" });
  } else {
    content = h(Layout, {
      ctx: {
        h: h,
        React: React,
        store: store,
        t: t,
        variant: variant,
        onAbout: function () {
          panels.openAbout(panelStore, store);
        },
        onRefresh: store.load,
      },
    });
  }

  return h(
    "div",
    rootAttrs,
    h(panelHost.PanelHost, { h: h, React: React, store: panelStore }, h("div", { className: "wbi-body" }, content)),
  );
}

module.exports = { StatsScreen: StatsScreen, ensureStyles: ensureStyles, STYLE_ID: STYLE_ID };
