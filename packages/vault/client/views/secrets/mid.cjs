"use strict";
/**
 * 凭据库 · 中档壳（760–899，三列：凭据集导航 / 列表 / 详情）。
 *
 * 与两栏档的真实差异不是「多一个盒子」：这一档的屏幕够放一条常驻导航栏，
 * 用户可以直接在集合之间跳，而不用先开筛选抽屉再关掉。所以左栏是可点的集合清单，
 * 中栏是当前集合的列表，右栏是选中行的详情——三块都在一屏，点行只换右栏。
 */
var C = require("../../ui/common.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var P = require("../../ui/page.cjs");
var iconLabel = require("../../../../lib/icon-label.cjs");
var LockScreen = require("../lock-screen.cjs");
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var Screen = require("./screen.cjs");

module.exports = function SecretsMid(props) {
  var M = State.useModel(props, "mid");
  var h = M.h;
  if (!M.guard.ready) return M.stage.host(Parts.renderLoading(M));
  if (M.guard.locked) {
    return M.stage.host(h(LockScreen, {
      h: h,
      React: M.React,
      api: M.api,
      onUnlocked: function () { M.refreshGuard(); M.load(); },
    }));
  }

  return M.stage.host(h(M.React.Fragment, null,
    h("div", Object.assign({ className: "wbv" }, M.scroll),
      h(P.PageHead, {
        h: h,
        count: M.snap.loading ? "" : (M.snap.rows || []).length + " 条凭据",
        actions: [
          h(C.Btn, { h: h, key: "refresh", onClick: M.load }, iconLabel(h, GLYPHS["refresh-cw"], "刷新", { short: true })),
          h(C.Btn, { h: h, key: "create", kind: "primary", onClick: M.startCreate }, iconLabel(h, GLYPHS.plus, "新增凭据", { short: true })),
        ],
      }),
      Parts.renderErrorNotice(M),
      h("div", { className: "wbv-panes wbv-panes-3" },
        Screen.renderRail(M),
        h("div", { className: "wbv-pane-list" }, Screen.renderListPane(M, { search: true })),
        h("div", { className: "wbv-pane-detail" }, Screen.renderDetailPane(M, {})))),
    M.reveal.view,
    Parts.renderOverlays(M)));
};
