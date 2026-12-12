// 520–759：单栏摘要列表（宽度只用来让一行多说一句）。
//
// 这一档多出来的宽度不用来开第二栏——520 宽分两栏每栏不到 260，标题必换行、日期必省略，
// 比单栏更难读。宽度用在「一行里多说一句」：剩余天数、优先级、标签数、工作区数都在行内。
// 记录不分组：顺序就是数据层的顺序（与服务端分页一致），用户在手机上要的是「有哪些任务」，
// 不是先认一遍段头再展开。
"use strict";

var G = require("../../../../lib/gestures.cjs");

module.exports = function createTwoTierFlow(deps) {
  var React = deps.React;
  var h = React.createElement;
  var kit = require("./flow-kit.cjs")(deps);

  function TwoTierFlow(props) {
    var m = props.model;
    var lang = props.lang === "en" ? "en" : "zh";
    var flow = kit.useFlow(m, lang);
    var t = flow.t;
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
      if (el) el.scrollTop = flow.nav.scrollOf("flow");
    }, [flow.screen]);

    // 记录平铺：520–759 比单栏多出来的宽度用在「一行多说一句」（剩余天数/优先级/标签数），
    // 不再按日期切段。新建统一走页脚主按钮（footerNode 的 new-task），不再按段预填日期。
    var list = flow.recordsNode({
      row: flow.rows.CompactRow,
      checkable: false,
      onOpen: flow.openDetail,
    });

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
              onScroll: function (event) { flow.nav.saveScroll("flow", event.currentTarget.scrollTop); },
            },
            h("div", { className: "wbn-list" }, list)
          ),
          flow.footerNode()
        );

    return flow.host(
      h("div", { className: "wbn-root wbn-two-tier", "data-wb-layout": "compact" }, main, flow.quickNode(), flow.overlaysNode())
    );
  }

  return TwoTierFlow;
};
