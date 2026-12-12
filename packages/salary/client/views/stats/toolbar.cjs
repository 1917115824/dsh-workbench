"use strict";
/**
 * 统计页工具条：桌面/中档一行摆齐口径与年份，小尺寸只留标题、年份与「口径」。
 * 窄档的口径入口必须常驻：口径决定所有图表的含义，不能藏进「⋯」二级菜单。
 *
 * 两种摆法对应两种壳结构，不靠宽度判断在同一个函数里切换。
 */
function render(h, C, P, ctrl) {
  var st = ctrl.state;
  var year = st.year;
  function setBasis(value) { ctrl.actions.setBasis(value); }
  function setYear(value) { ctrl.actions.setYear(value); }
  return h("div", { className: "wbsal-toolbar wbsal-toolbar-plain" },
    h("div", { className: "wbsal-toolbar-end" },
      h("div", { className: "wbsal-metric", role: "group", "aria-label": "工资归月口径" },
        [["arrival", "按到账月"], ["income", "按所属月"]].map(function (option) {
          return h("button", {
            key: option[0],
            type: "button",
            "aria-pressed": st.basis === option[0],
            className: st.basis === option[0] ? "on" : "",
            onClick: function () { setBasis(option[0]); },
          }, option[1]);
        })),
      P.segGroup(h, [["net", "实发"], ["gross", "应发"]], st.amount, ctrl.actions.setAmount, "趋势金额口径"),
      h("div", { className: "wbsal-seg" },
        h(C.Btn, { h: h, kind: "ghost", onClick: function () { setYear(Math.max(2000, year - 1)); } }, "‹"),
        h("span", { className: "wbsal-seg-year" }, year + " 年"),
        h(C.Btn, { h: h, kind: "ghost", onClick: function () { setYear(Math.min(2100, year + 1)); } }, "›"))));
}

function topbar(h, C, ctrl, drawers) {
  var year = ctrl.state.year;
  return h("div", { className: "wbsal-topbar" },
    h("div", { className: "wbsal-topbar-title" }, "工资统计"),
    h(C.Btn, { h: h, className: "wbsal-topbar-year", onClick: drawers.openYearPanel, "aria-label": "选择年份" }, year + " 年 ▾"),
    h(C.Btn, { h: h, className: "wbsal-topbar-more", onClick: drawers.openCaliberPanel, "aria-label": "统计口径" }, "口径"));
}

module.exports = { render: render, topbar: topbar };
