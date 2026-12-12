"use strict";
/**
 * 凭据库 · 宽档壳（>899）。
 *
 * 一个尺寸段一个独立壳：宽档有常驻工具条、完整五列表格、锁定态内联在视图里。
 * 数据请求、搜索词、类型筛选、当前详情行、锁定态都在 `secrets/state.cjs` 的共享模型里，
 * 换档只换这个文件，不重发请求、不丢选中。
 */
var C = require("../ui/common.cjs");
var GLYPHS = require("../ui/icons.cjs").ICONS;
var P = require("../ui/page.cjs");
var iconLabel = require("../../../lib/icon-label.cjs");
var State = require("./secrets/state.cjs");
var Parts = require("./secrets/parts.cjs");

module.exports = function SecretsWide(props) {
  var M = State.useModel(props, "wide");
  var h = M.h;
  if (!M.guard.ready) return Parts.renderLoading(M);
  if (M.guard.locked) return Parts.renderGateBase(M);

  return M.stage.host(h("div", Object.assign({ className: "wbv" }, M.scroll),
    Parts.renderReveal(M),
    h(P.PageHead, {
      h: h,
      count: M.snap.loading ? "" : M.rows.length + " 条凭据",
      actions: [
        h(C.Btn, { h: h, key: "refresh", onClick: M.load }, iconLabel(h, GLYPHS["refresh-cw"], "刷新", { short: true })),
        M.locked ? h(C.Btn, { h: h, key: "unlock", kind: "primary", onClick: function () { M.askUnlock(""); } }, iconLabel(h, GLYPHS["lock-open"], "解锁", { short: true })) : null,
        h(C.Btn, { h: h, key: "create", kind: "primary", onClick: M.startCreate }, iconLabel(h, GLYPHS["plus"], "新增凭据", { short: true })),
      ],
    }),
    Parts.renderToolbar(M),
    Parts.renderLockedNotice(M),
    Parts.renderErrorNotice(M),
    Parts.renderListBody(M, M.rows, Parts.renderCreateButton(M)),
    Parts.renderOverlays(M)));
};

module.exports.noteOf = Parts.noteOf;
