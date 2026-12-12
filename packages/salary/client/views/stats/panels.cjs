"use strict";
/**
 * 统计页的底部抽屉：年份选择与统计口径。
 *
 * 只在小尺寸壳里用；抽屉内容与壳无关，宽档不挂载这两个入口。
 */
function createPanels(h, C, ctrl) {
  var actions = ctrl.actions;

  function openYearPanel() {
    var year = ctrl.state.year;
    var choices = [year - 2, year - 1, year, year + 1];
    ctrl.panels.push({
      id: "stats-year",
      kind: "bottom",
      title: "年份",
      render: function (ctx) {
        return h("div", { className: "wbsal-pick-list" }, choices.map(function (value) {
          return h("button", {
            key: value,
            type: "button",
            className: "wbsal-pick-item" + (value === year ? " on" : ""),
            onClick: function () {
              actions.setYear(value);
              ctx.close();
            },
          }, value + " 年", value === year ? h("span", { className: "wbsal-pick-flag" }, "当前") : null);
        }));
      },
    });
  }

  function basisRow(current) {
    return h("div", { className: "wbsal-pick-list" }, [
      ["arrival", "按到账月"],
      ["income", "按所属月"],
    ].map(function (option) {
      return h("button", {
        key: option[0],
        type: "button",
        className: "wbsal-pick-item" + (option[0] === current ? " on" : ""),
        onClick: function () { actions.setBasis(option[0]); },
      }, option[1], option[0] === current ? h("span", { className: "wbsal-pick-flag" }, "当前") : null);
    }));
  }

  function amountRow(current) {
    return h("div", { className: "wbsal-pick-list" }, [
      ["net", "实发"],
      ["gross", "应发"],
    ].map(function (option) {
      return h("button", {
        key: option[0],
        type: "button",
        className: "wbsal-pick-item" + (option[0] === current ? " on" : ""),
        onClick: function () { actions.setAmount(option[0]); },
      }, option[1], option[0] === current ? h("span", { className: "wbsal-pick-flag" }, "当前") : null);
    }));
  }

  function openCaliberPanel() {
    ctrl.panels.push({
      id: "stats-caliber",
      kind: "bottom",
      title: "统计口径",
      render: function () {
        return h("div", { className: "wbsal-drawer-body" },
          h("div", { className: "wbsal-sheet-label" }, "工资归月"),
          basisRow(ctrl.state.basis),
          h("div", { className: "wbsal-sheet-label" }, "趋势金额"),
          amountRow(ctrl.state.amount));
      },
      footer: function (ctx) {
        return h("div", { className: "wbsal-drawer-actions" },
          h(C.Btn, { h: h, kind: "primary", onClick: function () { ctx.close(); } }, "完成"));
      },
    });
  }

  return { openYearPanel: openYearPanel, openCaliberPanel: openCaliberPanel };
}

module.exports = { createPanels: createPanels };
