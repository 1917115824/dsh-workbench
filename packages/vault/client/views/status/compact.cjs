"use strict";
/**
 * 保险箱首页 · 中档（520–899）：与宽档的真实差异是「指标两列」。
 *
 * 四张指标卡横排在 520–899 会把数字挤到换行；两列两行是一眼能对比的排法。
 * 指纹说明仍铺开（这一档纵向空间够），折叠只属于手机竖屏那一档。
 */
var State = require("./state.cjs");
var Parts = require("./parts.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var C = require("../../ui/common.cjs");
var iconLabel = require("../../../../lib/icon-label.cjs");

module.exports = function StatusCompact(props) {
  var M = State.useModel(props, "compact");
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
    Parts.renderFingerprint(M, false),
    Parts.renderLegacy(M),
    Parts.renderMsg(M));
};
