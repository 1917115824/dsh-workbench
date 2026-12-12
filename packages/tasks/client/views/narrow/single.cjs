// ≤519：单任务流。一屏一件事——顶栏、分段任务流、拇指区页脚。
//
// 主平面只放「任务行」，其余全部进面板：目录/筛选是 full 面板，动作是底 sheet，
// 详情与新建是整屏压栈。理由写在 docs/specs/narrow/tasks.md，不再在这里重复。
"use strict";

var G = require("../../../../lib/gestures.cjs");
var CL = require("../../../../lib/card-list.cjs");

module.exports = function createSingleFlow(deps) {
  var React = deps.React;
  var h = React.createElement;
  var kit = require("./flow-kit.cjs")(deps);

  function SingleFlow(props) {
    var m = props.model;
    var lang = props.lang === "en" ? "en" : "zh";
    var flow = kit.useFlow(m, lang);
    var screen = flow.screenNode();
    var scrollRef = React.useRef ? React.useRef(null) : { current: null };

    // 右滑返回：只在有屏/面板时生效，主平面横滑留给未来。
    G.useEdgeSwipeBack(React, {
      enabled: !!(flow.screen || flow.panels.depth),
      onBack: flow.back,
      ignoreSelector: "[data-no-swipe-back],.wbn-chips,.wbn-actions",
    });

    // 退屏回来把滚动位置还回去；滚动位置存在导航状态里，换档也不丢。
    React.useEffect(function () {
      if (flow.screen) return;
      var el = scrollRef.current;
      if (el) el.scrollTop = flow.nav.scrollOf("flow");
    }, [flow.screen]);

    var main = screen
      ? screen
      : h(
          "div",
          { className: "wbn-screen", "data-wb-screen": "flow" },
          flow.topbarNode(),
          // 下拉刷新仍是窄档标配：清单要能手动拉一次，但数据请求永远走状态层。
          h(
            CL.PullRefresh,
            {
              h: h,
              React: React,
              scrollRef: scrollRef,
              onRefresh: function () { m.refreshList(); },
              onScroll: function (event) { flow.nav.saveScroll("flow", event.currentTarget.scrollTop); },
            },
            flow.recordsNode({ row: flow.rows.NarrowRow, checkable: false })
          ),
          flow.footerNode()
        );

    return flow.host(
      h("div", { className: "wbn-root wbn-single", "data-wb-layout": "narrow" }, main, flow.quickNode(), flow.overlaysNode())
    );
  }

  return SingleFlow;
};
