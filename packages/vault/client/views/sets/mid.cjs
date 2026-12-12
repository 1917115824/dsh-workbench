"use strict";
/**
 * 凭据集页（中档，760–899）：三栏——凭据集组导航 / 列表 / 详情。
 *
 * 这一档屏幕够放一条常驻组导航，所以「按组筛选」从列表里的折叠分区升格成左栏；
 * 列表本身因此回归平铺（分组已由左栏表达，再折叠就是同一件事说两遍）。
 */
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var Screen = require("./screen.cjs");
var C = require("../../ui/common.cjs");
var P = require("../../ui/page.cjs");
var Lock = require("../../ui/lock.cjs");

module.exports = function SetsMid(props) {
  var h = props.h;
  var M = State.useModel(props, "mid");
  var GLYPHS = require("../../ui/icons.cjs").ICONS;
  var iconLabel = require("../../../../lib/icon-label.cjs");

  if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h: h, text: "正在读取保险箱状态…" }));
  if (M.guard.locked) return h(Lock.Panel, { h: h, C: C, lang: M.lang, error: M.guard.error });

  return M.stage.host(h(M.React.Fragment, null,
    h("div", Object.assign({ className: "wbv" }, M.scroll),
      h(P.PageHead, {
        h: h,
        count: M.snap.loading ? "" : M.items.length + " 个凭据集",
        actions: [
          h(C.Btn, { h: h, key: "refresh", onClick: M.load }, iconLabel(h, GLYPHS["refresh-cw"], "刷新", { short: true })),
          Parts.renderCreateBtn(M, true),
        ],
      }),
      h("div", { className: "wbv-toolbar" }, Parts.renderSearch(M)),
      Parts.renderNotice(M),
      h("div", { className: "wbv-panes wbv-panes-3" },
        Screen.renderRail(M),
        h("div", { className: "wbv-pane-list" },
          h("div", { className: "wbv-list-body" },
            M.snap.loading ? Parts.renderLoading(M)
              : M.items.length === 0 ? Parts.renderEmpty(M)
                : h("div", { className: "wbv-cards" }, M.items.map(function (setRow) { return Screen.renderSetRow(M, setRow, M.openSet); })),
            Parts.renderPager(M))),
        h("div", { className: "wbv-pane-detail" }, Screen.renderDetailPane(M, {})))),
    M.reveal.view,
    Parts.renderFormDialog(M),
    Parts.renderDeleteConfirm(M)));
};
