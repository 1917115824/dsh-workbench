"use strict";
/**
 * 任务统计页 · 手机竖屏壳（≤519）。
 *
 * 与紧凑壳的真结构差异：顶栏收成一行（刷新 + 「筛选」按钮），时间范围选择器与
 * 「任务节点」全局范围一起收进底部面板（panel-host 栈），正文单列、KPI 两列、
 * 环形图图例移到下方（样式挂根类名 .wbt-stats-narrow，见 stats/charts.cjs）。
 * 壳内不读宽度；取数状态在模块级 store，切壳重挂不重发请求、面板关闭即弃。
 */
var statsView = require("../stats.cjs");
var panelHost = require("../../../../lib/panel-host.cjs");

module.exports = function TasksStatsNarrowShell(props) {
  // React/h 与 views/stats.cjs 同一取法：require("react")（构建 external、运行时共享模块表）。
  var React = require("react");
  var h = props.h || React.createElement;
  // 面板栈放 ref：换壳重挂即新栈；壳内的「筛选」按钮只 push，语义与 salary 抽屉一致。
  var stackRef = React.useRef(null);
  if (!stackRef.current) stackRef.current = panelHost.createStore();
  var stack = stackRef.current;

  function openFilters(parts) {
    stack.push({
      id: "stats-filters",
      kind: "bottom",
      title: (props.lang === "en" ? "Filters" : "统计范围"),
      render: function () {
        // 面板内控件纵向重排：RangeSwitch 根节点是 flex-wrap 横排，这里收成单列（像素级排布）。
        return h("div", { className: "wbt-stats-panel", style: { display: "flex", flexDirection: "column", gap: "12px", padding: "12px" } }, parts.picker, parts.nodePicker);
      },
    });
  }

  var body = statsView.TasksStatsBody(Object.assign({}, props, {
    shellOpts: {
      shellClass: "wbt-stats-narrow",
      // 柱形图总高 128 = 16 顶部留白 + 数值行 16 + 柱形区 70 + 标签行 16 + 两个 5px 间距；
      // 柱形区留到 70px，展开折叠区后柱高差异仍看得清，不会被压成一条。
      histHeight: 128,
      donutLegendBottom: true,
      toolbarMode: "panel",
      inlineNodePicker: false,
      layoutTag: "narrow",
      // 窄档图表逐项展开：正文只留今日与健康度，其余四个分析分区收成折叠头。
      foldSections: true,
      openFilters: openFilters,
    },
  }));
  return h(panelHost.PanelHost, { h: h, React: React, store: stack }, body);
};
