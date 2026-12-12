"use strict";
/**
 * 凭据集页（手机竖屏档，≤519）：主平面是按凭据集组折叠的列表，点一条换屏看详情。
 *
 * 与上一版的差别不是「换了个卡片」：分组在这里是结构（爹/子两层），不是筛选器；
 * 详情是整屏 push 而不是面板栈，返回键在屏头，退回后列表滚动位置仍在共享状态里。
 */
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var Screen = require("./screen.cjs");
var C = require("../../ui/common.cjs");
var P = require("../../ui/page.cjs");
var Lock = require("../../ui/lock.cjs");

module.exports = function SetsNarrow(props) {
  var h = props.h;
  var M = State.useModel(props, "narrow");

  if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h: h, text: "正在读取保险箱状态…" }));
  if (M.guard.locked) return h(Lock.Panel, { h: h, C: C, lang: M.lang, error: M.guard.error });

  var body;
  if (M.active) {
    body = h("div", Object.assign({ className: "wbv" }, M.scroll), Screen.renderDetailPane(M, { narrow: true }));
  } else {
    body = h("div", Object.assign({ className: "wbv" }, M.scroll),
      h(P.PageHead, { h: h, count: M.snap.loading ? "" : M.items.length + " 个凭据集", actions: [Parts.renderCreateBtn(M, true)] }),
      h("div", { className: "wbv-toolbar" }, Parts.renderSearch(M)),
      Parts.renderNotice(M),
      h("div", { className: "wbv-body" }, Screen.renderGroupedList(M, { onPick: M.openSet, foldScope: "vault-sets-narrow" })));
  }

  return M.stage.host(h(M.React.Fragment, null,
    body,
    M.reveal.view,
    Parts.renderFormDialog(M),
    Parts.renderDeleteConfirm(M)));
};
