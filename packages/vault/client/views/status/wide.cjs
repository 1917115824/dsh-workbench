"use strict";
/**
 * 保险箱首页 · 宽档（≥900）：桌面三块——概览 / 指纹 / 说明，一屏看完。
 *
 * 锁定态用独立的整屏锁页（views/lock-screen.cjs），不继承本壳的页头与指标：
 * 锁着的时候用户只有一件事要做，指标与说明都属于「解锁之后」的信息。
 */
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var C = require("../../ui/common.cjs");
var iconLabel = require("../../../../lib/icon-label.cjs");

module.exports = function StatusWide(props) {
  var M = State.useModel(props, "wide");
  if (M.loading) return Parts.renderLoading(M);
  if (M.error) return Parts.renderError(M);
  if (!M.status || !M.status.initialized) return Parts.renderSetup(M);

  var h = M.h;
  // 锁定态：本页就是全库的锁定屏，直接铺锁形 + 主口令表单（含忘记主口令入口）。
  if (M.status.locked) return Parts.renderLocked(M);

  return h("div", { className: "wbv" },
    Parts.renderHead(M, "明文只在本机解锁后可见；下方是概况与快捷操作。", [
      h(C.Pill, { h: h, kind: "ok", key: "state" }, iconLabel(h, GLYPHS["lock-open"], "已解锁")),
      h(C.Btn, { h: h, key: "lock", onClick: function () { M.run(function () { return C.call(M.api, "vault.lock"); }); } },
        iconLabel(h, GLYPHS["lock"], "立即锁定", { short: true })),
    ]),
    Parts.renderStats(M, false),
    Parts.renderFingerprint(M, false),
    Parts.renderLegacy(M),
    Parts.renderMsg(M));
};
