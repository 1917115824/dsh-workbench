"use strict";
/**
 * 工资记录页 · 窄档壳（≤519px，手机竖屏）。
 *
 * 结构（自上而下）：一行顶栏（年份/筛选/记一笔）→ 月份条 → 当月三数汇总 → 按日分组的单列账单卡 →
 * 贴视口底的「记一笔」条。账单卡点开就地展开，月份横滑切换，两者都不离开本屏。
 * 壳只读 props.variant 与 display 字段，不做任何宽度判断。
 */
var controller = require("./controller.cjs");
var parts = require("./parts.cjs");
var frame = require("./frame.cjs");
var drawers = require("./drawers.cjs");
var icons = require("../../ui/icons.cjs");

module.exports = function RecordsNarrow(props) {
  var h = props.h;
  var React = props.React;
  var C = require("../../ui/common.cjs");
  var F = require("../../ui/fields.cjs");
  var ctrl = controller.useRecords(React, props);
  var state = ctrl.state;
  var actions = ctrl.actions;

  var drawer = drawers.createDrawers(h, C, F, ctrl.panels, {
    state: state,
    actions: actions,
    yearOptions: ctrl.yearOptions,
    detailKind: "bottom",
    lang: props.lang,
  });

  var toolbar = h("div", { className: "wbsal-v2-head" },
    parts.v2Topbar(h, C, {
      title: "工资记录",
      yearLabel: state.filter.year ? state.filter.year + " 年" : "全部年份",
      onYear: drawer.openYearPanel,
      onFilter: actions.openFilters,
      filterOpen: state.filterOpen,
      filterCount: ctrl.activeFilters.length,
    }),
    parts.monthStrip(h, React, C, F, {
      months: ctrl.months,
      month: ctrl.month,
      onPick: actions.selectMonth,
      onStep: actions.stepMonth,
    }),
    parts.summaryBar(h, C, F, { summary: ctrl.summary, monthLabel: F.monthLabel(ctrl.month) }));

  var body;
  if (state.list.loading) body = parts.skeleton(h);
  else if (state.list.error) body = parts.errorBlock(h, C, state.list.error, actions.loadList);
  else if (!ctrl.items.length) {
    body = parts.emptyBlock(h, C, icons, {
      hasFilter: ctrl.hasFilter,
      onClear: function () { actions.setFilter({ year: "", cycle: "", employmentType: "", from: "", to: "" }); },
      onCreate: actions.openCreate,
    });
  } else if (!ctrl.monthItems.length) {
    body = h("div", { className: "wbsal-v2-empty" },
      h("b", null, F.monthLabel(ctrl.month) + "还没有记录"),
      h("p", null, "左右滑月份条换一个月，或直接记一笔。"),
      h(C.Btn, { h: h, kind: "primary", onClick: actions.openCreate }, "记一笔"));
  } else {
    body = parts.bills(h, C, F, {
      days: ctrl.days,
      icons: icons,
      lang: props.lang,
      openId: state.openId,
      savingId: ctrl.savingId,
      confirmId: state.confirmId,
      onToggle: actions.toggleOpen,
      onEdit: actions.openEdit,
      onRemove: actions.remove,
      onConfirm: actions.setConfirm,
      onCancelConfirm: function () { actions.setConfirm(""); },
      onAmount: function (id, raw) { actions.inlineAmount(id, raw, props.lang); },
    });
  }

  var bottom = parts.quickAdd(h, React, C, F, {
    flow: "fixed",
    lang: props.lang,
    amount: ctrl.quick.amount,
    cycle: ctrl.quick.cycle,
    saving: ctrl.savingQuick,
    onDraft: function (raw) { actions.setQuick({ amount: raw }); },
    onCycle: function (cycle) { actions.setQuick({ cycle: cycle }); },
    onSubmit: function () { actions.submitQuick(props.lang); },
  });

  return frame.frame(h, React, C, F, {
    ctrl: ctrl,
    props: props,
    toolbar: toolbar,
    body: body,
    shellClass: "wbsal-shell-narrow",
    sheetForm: true,
    lang: props.lang,
    bottomBar: bottom,
    placeBottom: "fixed",
  });
};
