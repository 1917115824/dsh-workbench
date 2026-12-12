"use strict";
/**
 * 凭据集组页（手机竖屏档，≤519）：列表 → 详情两屏 push。
 *
 * 分区明细里每段是「集合名 · N 条」+ 命中凭据行，一屏只铺一个组，
 * 所以详情必须是整屏而不是抽屉——抽屉会把它自己的段标题压到折叠线以下。
 */
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var C = require("../../ui/common.cjs");
var P = require("../../ui/page.cjs");
var Lock = require("../../ui/lock.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;

State.bindParts(Parts);

module.exports = function GroupsNarrow(props) {
  var h = props.h;
  var M = State.useModel(props, "narrow");

  if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h: h, text: "正在读取保险箱状态…" }));
  if (M.guard.locked) return h(Lock.Panel, { h: h, C: C, lang: M.lang, error: M.guard.error });

  var body;
  if (M.active) {
    body = h("div", Object.assign({ className: "wbv" }, M.scroll),
      h("div", { className: "wbv-screen-head" },
        h(P.IconAction, { h: h, Icon: GLYPHS["arrow-left"], label: "返回凭据集组列表", onClick: function () { M.clearActive(); } }),
        h("span", { className: "wbv-screen-title" }, M.active.name)),
      h("div", { className: "wbv-body" }, Parts.renderDetailBody(M)),
      h("div", { className: "wbv-sec-actions" }, Parts.renderDetailFoot(M)));
  } else {
    body = h("div", Object.assign({ className: "wbv" }, M.scroll),
      h(P.PageHead, { h: h, count: Parts.renderCount(M), actions: [Parts.renderCreateBtn(M, true)] }),
      Parts.renderNotice(M),
      h("div", { className: "wbv-body" },
        Parts.renderListPane(M, Parts.renderListBody(M, Parts.renderCards(M, false, M.openDetailPanel)))));
  }

  return M.stage.host(h(M.React.Fragment, null,
    body,
    M.reveal.view,
    Parts.renderForm(M),
    Parts.renderDeleteConfirm(M),
    Parts.renderSubjects(M)));
};
