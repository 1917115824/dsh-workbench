// maxHeight≤560：短屏（横屏手机、矮窗口）。结构与单任务流一致，只压缩头区与行高，
// 额外的真实差异是把分段铺进自适应多列网格——宽度够时一次看两列，矮屏最缺的是纵向空间。
// 列数由 CSS 的 auto-fill 决定（普通选择器，不是媒体查询），壳里不读任何宽度。
"use strict";

var G = require("../../../../lib/gestures.cjs");

module.exports = function createShortFlow(deps) {
  var React = deps.React;
  var h = React.createElement;
  var kit = require("./flow-kit.cjs")(deps);

  function ShortFlow(props) {
    var m = props.model;
    var lang = props.lang === "en" ? "en" : "zh";
    var flow = kit.useFlow(m, lang);
    var screen = flow.screenNode();
    var scrollRef = React.useRef ? React.useRef(null) : { current: null };

    G.useEdgeSwipeBack(React, {
      enabled: !!(flow.screen || flow.panels.depth),
      onBack: flow.back,
      ignoreSelector: "[data-no-swipe-back],.wbn-chips,.wbn-actions",
    });

    React.useEffect(function () {
      if (flow.screen) return;
      var el = scrollRef.current;
      if (el) el.scrollTop = flow.nav.scrollOf("short");
    }, [flow.screen]);

    var main = screen
      ? screen
      : h(
          "div",
          { className: "wbn-screen", "data-wb-screen": "flow" },
          flow.topbarNode(),
          h(
            "div",
            {
              className: "wbn-scroll",
              ref: scrollRef,
              onScroll: function (event) { flow.nav.saveScroll("short", event.currentTarget.scrollTop); },
            },
            h("div", { className: "wbn-grid" }, flow.recordsNode({ row: flow.rows.NarrowRow, checkable: true }))
          ),
          flow.footerNode()
        );

    return flow.host(
      h("div", { className: "wbn-root wbn-single wbn-short", "data-wb-layout": "short" }, main, flow.quickNode(), flow.overlaysNode())
    );
  }

  return ShortFlow;
};
