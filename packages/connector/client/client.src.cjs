"use strict";
var GLYPHS = require("./ui/icons.cjs").ICONS;

// 连接器客户端：概览 / 来源 / 内容 / 运行记录 / 设置 / 数据 / Action 七个视图。
(function () {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    if (typeof console !== "undefined") console.error("[dsh-workbench-connector] 宿主前端未就绪");
    module.exports = { name: "dsh-workbench-connector", inject: [], apply: function () {} };
    return;
  }
  // React 从宿主共享模块表取：构建 external 掉 react，运行时由 factory(require) 解析。
  var React = require("react");
  var h = React.createElement;
  var CSS = require("./ui/styles.cjs");

  // 注册壳用共享 view-props：display/variant 等形态字段原样透传到视图，
  // 各尺寸段的壳只读 props.variant 与 display 字段，不自己量宽度。
  var withProps = require("../../lib/view-props.cjs")(h, React);

  // 每个尺寸段一个独立壳：结构差异全靠变体，同组谓词从宽到窄、最窄档写最后。
  var StatsNarrow = require("./views/stats/narrow.cjs");
  var SourcesMid = require("./views/sources/mid.cjs");
  var SourcesCompact = require("./views/sources/compact.cjs");
  var SourcesNarrow = require("./views/sources/narrow.cjs");
  var ItemsMid = require("./views/items/mid.cjs");
  var ItemsCompact = require("./views/items/compact.cjs");
  var ItemsNarrow = require("./views/items/narrow.cjs");
  var RunsMid = require("./views/runs/mid.cjs");
  var RunsCompact = require("./views/runs/compact.cjs");
  var RunsNarrow = require("./views/runs/narrow.cjs");
  var ConfigNarrow = require("./views/config/narrow.cjs");

  // 注册组件：宽档兜底与各变体都过同一层 withProps，但必须是不同的函数值（审计按标识判重）。
  var StatsWide = withProps(require("./views/stats.cjs"), "概览");
  var StatsNarrowView = withProps(StatsNarrow, "概览");
  var SourcesWide = withProps(require("./views/sources.cjs"), "来源");
  var SourcesMidView = withProps(SourcesMid, "来源");
  var SourcesCompactView = withProps(SourcesCompact, "来源");
  var SourcesNarrowView = withProps(SourcesNarrow, "来源");
  var ItemsWide = withProps(require("./views/items.cjs"), "内容");
  var ItemsMidView = withProps(ItemsMid, "内容");
  var ItemsCompactView = withProps(ItemsCompact, "内容");
  var ItemsNarrowView = withProps(ItemsNarrow, "内容");
  var RunsWide = withProps(require("./views/runs.cjs"), "运行记录");
  var RunsMidView = withProps(RunsMid, "运行记录");
  var RunsCompactView = withProps(RunsCompact, "运行记录");
  var RunsNarrowView = withProps(RunsNarrow, "运行记录");
  var ConfigWide = withProps(require("./views/config.cjs"), "设置");
  var ConfigNarrowView = withProps(ConfigNarrow, "设置");


  var ICONS = {
    activity: GLYPHS["activity"],
    rss: GLYPHS["rss"],
    inbox: GLYPHS["inbox"],
    history: GLYPHS["history"],
    sliders: GLYPHS["sliders-horizontal"],
    list: GLYPHS["list"],
  };

  function Icon(props) {
    var C = ICONS[props.name] || ICONS.rss;
    return h(C, { size: props.size || 14, strokeWidth: 2, "aria-hidden": "true", className: "wbg-svg" });
  }
  function tabIcon(name) { return function () { return h(Icon, { name: name, size: 14 }); }; }
  // 样式模块可能返回数组（基础样式层），交给共享注入器规范化，避免逗号拼接成非法 CSS。
  var injectStyles = require("../../lib/inject-styles.cjs");
  function ensureStyles() {
    injectStyles({ id: "wb-connector-style", css: CSS, addon: "wb-addon-connector" });
  }
  ensureStyles();

  host.registerAddon({
    id: "wb-addon-connector",
    version: __ADDON_VERSION__,
    icon: GLYPHS["rss"],
    views: [
      {
        id: "stats",
        icon: tabIcon("activity"),
        title: { zh: "概览", en: "Overview" },
        component: StatsWide,
        // 窄中合并档：≤759 都用同一套 KPI 两列 + 趋势单列，再窄没有结构差异可做。
        display: [{ id: "narrow", when: { maxWidth: 759 }, component: StatsNarrowView }],
      },
      {
        id: "sources",
        icon: tabIcon("rss"),
        title: { zh: "来源", en: "Sources" },
        component: SourcesWide,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: SourcesMidView },
          { id: "compact", when: { maxWidth: 759 }, component: SourcesCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: SourcesNarrowView },
        ],
      },
      {
        id: "items",
        icon: tabIcon("inbox"),
        title: { zh: "内容", en: "Items" },
        component: ItemsWide,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: ItemsMidView },
          { id: "compact", when: { maxWidth: 759 }, component: ItemsCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: ItemsNarrowView },
        ],
      },
      {
        id: "runs",
        icon: tabIcon("history"),
        title: { zh: "运行记录", en: "Runs" },
        component: RunsWide,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: RunsMidView },
          { id: "compact", when: { maxWidth: 759 }, component: RunsCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: RunsNarrowView },
        ],
      },
      {
        id: "config",
        icon: tabIcon("sliders"),
        title: { zh: "设置", en: "Settings" },
        component: ConfigWide,
        display: [{ id: "narrow", when: { maxWidth: 899 }, component: ConfigNarrowView }],
      },
    ],
  });

  module.exports = { name: "dsh-workbench-connector", inject: [], apply: function () {} };
})();
