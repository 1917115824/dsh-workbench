"use strict";
/**
 * 保险箱首页 · 窄档（≤519）：锁定态是这一档的主形态，所以先给独立锁页。
 *
 * 三处与前两档不同的结构：锁定态换成整屏锁形 + 口令 + 生物入口；
 * 指标固定 2×2（auto-fit 在 390px 会塌成一列四张）；指纹说明折成 disclosure（整段说明吃掉半屏）。
 */
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var C = require("../../ui/common.cjs");
var iconLabel = require("../../../../lib/icon-label.cjs");

module.exports = function StatusNarrow(props) {
  var M = State.useModel(props, "narrow");
  if (M.loading) return Parts.renderLoading(M);
  if (M.error) return Parts.renderError(M);
  if (!M.status || !M.status.initialized) return Parts.renderSetup(M);

  var h = M.h;
  // 锁定态：本页就是全库的锁定屏，直接铺锁形 + 主口令表单（含忘记主口令入口）。
  if (M.status.locked) return Parts.renderLocked(M);

  return h("div", { className: "wbv" },
    Parts.renderHead(M, null, [
      h(C.Pill, { h: h, kind: "ok", key: "state" }, iconLabel(h, GLYPHS["lock-open"], "已解锁")),
      h(C.Btn, { h: h, key: "lock", onClick: function () { M.run(function () { return C.call(M.api, "vault.lock"); }); } },
        iconLabel(h, GLYPHS["lock"], "立即锁定", { short: true })),
    ]),
    Parts.renderStats(M, true),
    Parts.renderFingerprint(M, true),
    Parts.renderLegacy(M),
    Parts.renderMsg(M));
};
