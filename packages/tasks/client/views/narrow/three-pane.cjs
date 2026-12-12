// 760–899 与粗指针平板：三栏。左目录、中列表、右详情——贴近桌面，但每栏都按触屏给命中区。
//
// 为什么和 ≤759 的两档不是同一个壳：这三档解决的是不同问题。窄档「一次一件事」，
// 中档「一屏多看一行信息」，这一档「不用来回跳，目录/列表/详情同时可见」。
// 粗指针平板（1112×834、834×1112）宽度已经能放下三栏，唯一的差异是命中区与 hover，
// 交给密度令牌与 pointer:coarse 样式，不再单独造一档只改行高的空壳。
"use strict";

module.exports = function createThreePaneFlow(deps) {
  var React = deps.React;
  var h = React.createElement;
  var Icon = deps.Icon;
  var TXT = require("./narrow-text.cjs");
  var kit = require("./flow-kit.cjs")(deps);

  function ThreePaneFlow(props) {
    var m = props.model;
    var lang = props.lang === "en" ? "en" : "zh";
    var flow = kit.useFlow(m, lang);
    var t = flow.t;
    var screen = flow.screenNode();
    var selectedId = flow.snap.selected;
    var selected = selectedId ? flow.taskOf(selectedId) : null;

    // 新建/编辑是整屏页：分步表单需要完整宽度，三栏放到背后只做上下文。
    var main;
    if (screen) {
      main = screen;
    } else {
      main = h(
        "div",
        { className: "wbn-panes", "data-wb-screen": "flow" },
        h(
          "aside",
          { className: "wbn-pane-tree" },
          h(
            "div",
            { className: "wbn-pane-head" },
            h("strong", null, t.tree),
            h(
              "button",
              {
                type: "button",
                className: "wbn-icon",
                "aria-label": t.manage,
                onClick: function () { m.setManager(!m.manager); },
              },
              h(Icon, { name: "settings", size: 15 })
            )
          ),
          h(
            "form",
            { className: "wbn-search", onSubmit: function (event) { event.preventDefault(); } },
            h("input", {
              className: "wbn-input",
              value: m.treeQuery,
              placeholder: t.treeSearch,
              "aria-label": t.treeSearch,
              onChange: function (event) { m.setTreeQuery(event.target.value); },
            })
          ),
          h("div", { className: "wbn-tree-body" }, m.treeBody)
        ),
        h(
          "section",
          { className: "wbn-pane-list" },
          flow.topbarNode(),
          h(
            "div",
            { className: "wbn-scroll" },
            h("div", { className: "wbn-pane-rows" }, flow.recordsNode({
              row: flow.rows.CompactRow,
              checkable: true,
              onOpen: function (task) { flow.nav.setSelected(task.id); },
            }))
          ),
          flow.footerNode()
        ),
        h(
          "section",
          { className: "wbn-pane-detail" },
          selected
            ? h(flow.detail.DetailScreen, {
                model: m,
                nav: flow.nav,
                task: selected,
                lang: lang,
                txt: t,
                onBack: function () { flow.nav.setSelected(null); },
                onMore: function (event, target) { flow.openActions(target); },
                onToggle: flow.toggle,
                onReschedule: function (event, target) {
                  flow.pushPanel({ id: "reschedule:" + target.id, kind: "bottom", panel: "reschedule", title: t.reschedule, taskId: String(target.id) });
                },
                onTimeline: flow.openTimeline,
              })
            : h("p", { className: "wbn-hint wbn-pane-empty" }, t.pickTask)
        )
      );
    }

    return flow.host(
      h(
        "div",
        { className: "wbn-root wbn-pad", "data-wb-layout": "pad" },
        main,
        flow.quickNode(),
        flow.overlaysNode()
      )
    );
  }

  return ThreePaneFlow;
};
