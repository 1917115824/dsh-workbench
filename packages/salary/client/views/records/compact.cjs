"use strict";
/**
 * 工资记录页 · 紧凑档壳（520–759px，窄面板与小平板）。
 *
 * 与窄档同一套信息顺序，但账单卡排两列、记一笔条跟在内容流末（不悬浮、不盖内容），
 * 筛选仍在顶栏按钮后的底面板里。壳只读 props.variant 与 display 字段。
 */
var controller = require("./controller.cjs");
var parts = require("./parts.cjs");
var frame = require("./frame.cjs");
var drawers = require("./drawers.cjs");
var icons = require("../../ui/icons.cjs");

module.exports = function RecordsCompact(props) {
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
      onCreate: actions.openCreate,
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
      h("p", null, "滑月份条换一个月，或在下面直接记一笔。"));
  } else {
    body = parts.bills(h, C, F, {
      days: ctrl.days,
      className: "wbsal-v2-bills-2",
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
    flow: "inline",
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
    shellClass: "wbsal-shell-compact",
    sheetForm: true,
    lang: props.lang,
    bottomBar: bottom,
    placeBottom: "inline",
  });
};
