"use strict";
/**
 * 三种形态壳共用的骨架：顶栏 / 日期区 / 唯一滚动页 / 贴底条 + 面板栈。
 *
 * 壳只决定「放哪些区、哪一档显示什么」，滚动容器、滚动记忆、消息条、面板宿主都在这里收口，
 * 所以切档换壳时滚动位置与面板栈都不会丢。
 */
var PS = require("../../../../lib/panel-host.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");
var common = require("../../ui/common.cjs");

/** 骨架本身。 */
function Frame(props) {
  var h = props.h;
  var React = props.React;
  var ctrl = props.ctrl;
  var actions = ctrl.actions;
  var pageRef = React.useRef(null);
  var saved = actions.getScroll();
  var msgKey = ctrl.state.msg ? ctrl.state.msg.text : "";

  // 只在壳挂载时恢复一次：同档内换日期不滚动复位，换档重挂载时回到用户上次的位置。
  React.useEffect(function () {
    var node = pageRef.current;
    if (node && saved) node.scrollTop = saved;
  }, []);

  // 写操作的结果提示自己消失，不占常驻空间。
  React.useEffect(
    function () {
      if (!msgKey) return undefined;
      var timer = setTimeout(function () {
        actions.clearMsg();
      }, 2600);
      return function () {
        clearTimeout(timer);
      };
    },
    [msgKey],
  );

  function onScroll(event) {
    actions.setScroll(event.currentTarget.scrollTop);
  }

  var page = h(
    "div",
    {
      className: "wbca-page " + (props.pageClass || ""),
      ref: pageRef,
      onScroll: onScroll,
      style: props.bottom ? SB.spacerStyle(props.extraPad) : null,
    },
    [
      ctrl.state.msg ? h(common.Notice, { key: "msg", h: h, kind: ctrl.state.msg.kind, text: ctrl.state.msg.text }) : null,
      props.body,
    ],
  );

  return h(PS.PanelHost, { h: h, React: React, store: ctrl.panels }, [
    h(
      "div",
      { key: "shell", className: "wbca-shell " + (props.className || ""), "data-shell": props.variant },
      [props.top, props.datebar || null, page, props.bottom || null],
    ),
  ]);
}

/** 顶栏一行：左标题（可带回退），右动作。 */
function TopBar(props) {
  var h = props.h;
  return h("div", { className: "wbca-top" }, [
    props.title !== undefined
      ? h("div", { key: "title", className: "wbca-top-title" }, props.title)
      : null,
    props.sub ? h("span", { key: "sub", className: "wbca-top-sub" }, props.sub) : null,
    props.children,
  ]);
}

/** 日/周/月分段切换：只换主平面，选中日不变。 */
function Segmented(props) {
  var h = props.h;
  var items = [
    { key: "day", label: "日" },
    { key: "week", label: "周" },
    { key: "month", label: "月" },
  ];
  if (props.lang === "en") {
    items = [
      { key: "day", label: "Day" },
      { key: "week", label: "Week" },
      { key: "month", label: "Month" },
    ];
  }
  return h(
    "div",
    { className: "wbca-seg", role: "tablist", "aria-label": props.lang === "en" ? "Range" : "跨度" },
    items.map(function (item) {
      return h(
        "button",
        {
          key: item.key,
          type: "button",
          role: "tab",
          className: "wbca-seg-btn",
          "data-active": props.span === item.key ? "1" : undefined,
          "aria-selected": props.span === item.key ? "true" : "false",
          onClick: function () {
            props.onPick(item.key);
          },
        },
        item.label,
      );
    }),
  );
}

module.exports = { Frame: Frame, TopBar: TopBar, Segmented: Segmented };
