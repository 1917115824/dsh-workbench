"use strict";
/**
 * 凭据库 · 窄档壳（≤519，手机单列）。
 *
 * 这一档是「一屏一件事」：列表、详情、表单三屏之间靠状态切换（activeRow / editing），
 * 不是三块版面挤在一屏，也不是把详情再叠一层面板。锁定态由共享的整屏锁页承担，
 * 锁定态与解锁流程是这个模块真正的主场景，所以它不继承列表壳。
 */
var C = require("../../ui/common.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var P = require("../../ui/page.cjs");
var D = require("../secrets-dialogs.cjs");
var LockScreen = require("../lock-screen.cjs");
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var Screen = require("./screen.cjs");
var Form = require("./form-screen.cjs");

module.exports = function SecretsNarrow(props) {
  var M = State.useModel(props, "narrow");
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

  function listScreen() {
    return h("div", Object.assign({ className: "wbv" }, M.scroll),
      h(P.PageHead, {
        h: h,
        count: M.snap.loading ? "" : (M.snap.rows || []).length + " 条凭据",
        actions: [
          h(C.Btn, { h: h, key: "create", kind: "primary", onClick: M.startCreate }, "新增凭据"),
        ],
      }),
      Parts.renderErrorNotice(M),
      Screen.renderListPane(M, { search: true }),
      M.locked ? Parts.renderLockedNotice(M) : null);
  }

  var body;
  if (M.snap.editing) body = Form.renderFormScreen(M);
  else if (M.snap.activeRow) body = h("div", Object.assign({ className: "wbv" }, M.scroll), Screen.renderDetailPane(M, { narrow: true }));
  else body = listScreen();

  return M.stage.host(h(M.React.Fragment, null,
    body,
    M.reveal.view,
    D.renderUnlock({
      h: h, React: M.React, unlockS: M.unlockS, fillPendingS: M.fillPendingS,
      closeForm: M.closeForm, confirmUnlock: M.confirmUnlock, msgS: M.msgS,
    }),
    D.renderSetsOf({ h: h, React: M.React, setsOfS: M.setsOfS, setIndex: M.setIndex }),
    D.renderDelete({ h: h, React: M.React, delS: M.delS, busyS: M.busyS, confirmRemove: M.confirmRemove })));
};
