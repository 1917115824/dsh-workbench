"use strict";
/**
 * 凭据库 · 大屏手机 / 小平板档（520–759，两栏）。
 *
 * 与窄档的真实差异：列表与详情同屏可见，点行只换右栏、不换屏，所以不需要返回键；
 * 与中档的真实差异：没有第三栏的凭据集导航，集合筛选收进页头「筛选」抽屉。
 * 编辑仍是对话框（这一档宽到 759，键盘弹起后对话框仍能完整露出字段）。
 */
var C = require("../../ui/common.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var P = require("../../ui/page.cjs");
var LockScreen = require("../lock-screen.cjs");
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var Screen = require("./screen.cjs");

module.exports = function SecretsCompact(props) {
  var M = State.useModel(props, "compact");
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
          h(C.Btn, { h: h, key: "filter", onClick: M.openFilters }, "筛选"),
          h(C.Btn, { h: h, key: "create", kind: "primary", onClick: M.startCreate }, "新增凭据"),
        ],
      }),
      Parts.renderErrorNotice(M),
      h("div", { className: "wbv-panes" },
        h("div", { className: "wbv-pane-list" }, Screen.renderListPane(M, { search: true })),
        h("div", { className: "wbv-pane-detail" }, Screen.renderDetailPane(M, {})))),
    M.reveal.view,
    Parts.renderOverlays(M)));
};
