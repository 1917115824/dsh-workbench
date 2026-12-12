"use strict";
/**
 * 工资记录页 · 宽档壳（无宽度上限，桌子/大窗）。
 *
 * 结构：一行完整工具条 + 八列表格 + 行内展开详情 + 居中弹窗。宽档不读宽度，
 * 也不声明任何容器规则；窄档的卡片流与抽屉在 records/narrow.cjs 等独立壳里。
 */
var DS = require("../../../lib/dropdown-select.cjs");
var controller = require("./records/controller.cjs");
var parts = require("./records/parts.cjs");
var frame = require("./records/frame.cjs");
var icons = require("../ui/icons.cjs");

module.exports = function RecordsWide(props) {
  var h = props.h;
  var React = props.React;
  var C = require("../ui/common.cjs");
  var F = require("../ui/fields.cjs");
  var ctrl = controller.useRecords(React, props);
  var state = ctrl.state;
  var actions = ctrl.actions;

  var toolbar = parts.wideToolbar(h, C, F, DS, {
    filter: state.filter,
    yearOptions: ctrl.yearOptions,
    total: ctrl.total,
    onFilter: actions.setFilter,
    onCreate: actions.openCreate,
  });

  var body;
  if (state.list.loading) body = parts.skeleton(h);
  else if (state.list.error) body = parts.errorBlock(h, C, state.list.error, actions.loadList);
  else if (!ctrl.items.length) {
    body = parts.emptyBlock(h, C, icons, {
      hasFilter: ctrl.hasFilter,
      onClear: function () { actions.setFilter({ year: "", cycle: "", employmentType: "" }); },
      onCreate: actions.openCreate,
    });
  } else {
    // 详情回调与抽屉共用同一份，避免四个壳各写一遍。
    body = parts.table(h, C, F, Object.assign({
      columns: "full",
      groups: ctrl.groups,
      periods: ctrl.periods,
      openId: state.openId,
      onToggle: actions.toggleOpen,
    }, controller.detailOptions(ctrl, props.lang, { detailClass: "wbsal-detail-4" })));

  }

  return frame.frame(h, React, C, F, {
    ctrl: ctrl,
    props: props,
    toolbar: toolbar,
    body: body,
    shellClass: "wbsal-shell-wide",
  });
};
