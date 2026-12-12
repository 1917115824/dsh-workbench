"use strict";
/**
 * 凭据集页（大屏手机 / 小平板档，520–759）：两栏，列表与详情同屏。
 *
 * 与窄档的真实差异：点一条只换右栏、没有返回键；与中档的真实差异：没有第三栏的组导航，
 * 分组信息仍体现在列表的折叠分区里（它不是筛选器，是结构）。
 */
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var Screen = require("./screen.cjs");
var C = require("../../ui/common.cjs");
var P = require("../../ui/page.cjs");
var Lock = require("../../ui/lock.cjs");

module.exports = function SetsCompact(props) {
  var h = props.h;
  var M = State.useModel(props, "compact");

  if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h: h, text: "正在读取保险箱状态…" }));
  if (M.guard.locked) return h(Lock.Panel, { h: h, C: C, lang: M.lang, error: M.guard.error });

  return M.stage.host(h(M.React.Fragment, null,
    h("div", Object.assign({ className: "wbv" }, M.scroll),
      h(P.PageHead, { h: h, count: M.snap.loading ? "" : M.items.length + " 个凭据集", actions: [Parts.renderRefreshBtn(M, true), Parts.renderCreateBtn(M, true)] }),
      h("div", { className: "wbv-toolbar" }, Parts.renderSearch(M)),
      Parts.renderNotice(M),
      h("div", { className: "wbv-panes" },
        h("div", { className: "wbv-pane-list" },
          h("div", { className: "wbv-list-body" }, Screen.renderGroupedList(M, { onPick: M.openSet, foldScope: "vault-sets-compact" }))),
        h("div", { className: "wbv-pane-detail" }, Screen.renderDetailPane(M, {})))),
    M.reveal.view,
    Parts.renderFormDialog(M),
    Parts.renderDeleteConfirm(M)));
};
