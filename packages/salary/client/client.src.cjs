"use strict";
var GLYPHS = require("./ui/icons.cjs").ICONS;

(function () {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    if (typeof console !== "undefined") console.error("[dsh-workbench-salary] 宿主前端未就绪");
    module.exports = { name: "dsh-workbench-salary", inject: [], apply: function () {} };
    return;
  }
  // React 从宿主共享模块表取：构建 external 掉 react，运行时由 factory(require) 解析。
  var React = require("react");
  var h = React.createElement;
  var CSS = require("./ui/styles.cjs");
  var ICONS = {
    records: GLYPHS["wallet"],
    stats: GLYPHS["chart-column"],
    actions: GLYPHS["list"],
  };
  function Icon(props) { var C = ICONS[props.name] || ICONS.records; return h(C, { size: props.size || 14, strokeWidth: 2, "aria-hidden": "true", className: "wbsal-svg" }); }
  function tabIcon(name) { return function () { return h(Icon, { name: name, size: 14 }); }; }
  // 视图 props 由共享助手统一透传：display / variant / density / active 原样到达视图，
  // 注册壳只覆盖自己负责的 h / React / title / lang（见 packages/addons/lib/view-props.cjs）。
  // 手写白名单曾把 display 吃掉，导致窄面板里视图读不到形态、整条窄档断链。
  var withProps = require("../../lib/view-props.cjs")(h, React, host.Slot);
  // 一个尺寸段一个独立壳：每条变体指向自己的组件文件，状态在模块级 store 里跨壳共享。
  // 所有壳都在同一个 views/<域>/ 目录下按壳拆文件，换档只换壳，不重取数据、不丢选中。
  var StatsWide = withProps(require("./views/stats.cjs"), "统计");
  var StatsMid = withProps(require("./views/stats/mid.cjs"), "统计");
  var StatsCompact = withProps(require("./views/stats/compact.cjs"), "统计");
  var StatsNarrow = withProps(require("./views/stats/narrow.cjs"), "统计");
  var RecordsWide = withProps(require("./views/records.cjs"), "记录");
  var RecordsMid = withProps(require("./views/records/mid.cjs"), "记录");
  var RecordsCompact = withProps(require("./views/records/compact.cjs"), "记录");
  var RecordsNarrow = withProps(require("./views/records/narrow.cjs"), "记录");
  var RecordsShort = withProps(require("./views/records/short.cjs"), "记录");
  // 样式模块可能返回数组（基础样式层），统一交给共享注入器规范化，避免逗号拼接成非法 CSS。
  var injectStyles = require("../../lib/inject-styles.cjs");
  function ensureStyles() {
    injectStyles({ id: "wb-salary-style", css: CSS, addon: "wb-addon-salary" });
  }
  ensureStyles();
  host.registerAddon({
    id: "wb-addon-salary",
    version: __ADDON_VERSION__,
    icon: GLYPHS["wallet"],
    views: [
      {
        id: "stats", icon: tabIcon("stats"), title: { zh: "统计", en: "Stats" }, component: StatsWide,
        // 宽度三档：谓词都是单叶 maxWidth，具体度相同，引擎同分取后写者。
        // 因此从宽到窄依次书写，≤519 才会落到 narrow。
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: StatsMid },
          { id: "compact", when: { maxWidth: 759 }, component: StatsCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: StatsNarrow },
        ],
      },
      {
        id: "records", icon: tabIcon("records"), title: { zh: "记录", en: "Records" }, component: RecordsWide,
        // short 是「矮屏」而不是「窄屏」：手机横屏 844×390 与矮窗 1280×520 宽度都不小，
        // 但高度只剩三百来像素，表格连同月头只能露出两行。用 maxHeight+minWidth 两叶拿到 2 分，
        // 同分时压过宽度档；宽度不足 760 时 short 不命中，让位给 compact/narrow 的卡片流。
        // 宽度档仍按从宽到窄书写，窄档最后写，保证 ≤519 命中 narrow。
        display: [
          { id: "short", when: { maxHeight: 560, minWidth: 760 }, component: RecordsShort },
          { id: "mid", when: { maxWidth: 899 }, component: RecordsMid },
          { id: "compact", when: { maxWidth: 759 }, component: RecordsCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: RecordsNarrow },
        ],
      },
    ],
  });
  module.exports = { name: "dsh-workbench-salary", inject: [], apply: function () {} };
})();
