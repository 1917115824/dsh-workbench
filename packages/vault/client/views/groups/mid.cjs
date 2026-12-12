"use strict";
/**
 * 凭据集组页（520–899，两栏）：左列表、右详情，点一条只换右栏。
 *
 * 为什么把原 520–759 与 760–899 合成一档：这一页没有第三块能放的内容——
 * 组的明细就是「组内凭据集各一段」，两栏已经放下；再拆一档只是同一份版面换宽度。
 * 真正的分档在两边：窄档（≤519）详情要整屏 push，宽档（≥900）变成三段式分段明细。
 */
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var C = require("../../ui/common.cjs");
var P = require("../../ui/page.cjs");
var Lock = require("../../ui/lock.cjs");

State.bindParts(Parts);

module.exports = function GroupsMid(props) {
  var h = props.h;
  var M = State.useModel(props, "mid");

  if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h: h, text: "正在读取保险箱状态…" }));
  if (M.guard.locked) return h(Lock.Panel, { h: h, C: C, lang: M.lang, error: M.guard.error });

  return M.stage.host(h(M.React.Fragment, null,
    h("div", Object.assign({ className: "wbv" }, M.scroll),
      h(P.PageHead, { h: h, count: Parts.renderCount(M), sub: "把凭据集归组，再把业务模块的对象关联到组。", actions: [Parts.renderRefreshBtn(M, true), Parts.renderCreateBtn(M, true)] }),
      Parts.renderNotice(M),
      h("div", { className: "wbv-panes" },
        h("div", { className: "wbv-pane-list" }, Parts.renderListPane(M, Parts.renderListBody(M, Parts.renderItems(M, M.openDetail)))),
        h("div", { className: "wbv-pane-detail" },
          h("div", { className: "wbv-body" }, Parts.renderDetailBody(M)),
          h("div", { className: "wbv-sec-actions" }, Parts.renderDetailFoot(M))))),
    M.reveal.view,
    Parts.renderForm(M),
    Parts.renderDeleteConfirm(M),
    Parts.renderSubjects(M)));
};
