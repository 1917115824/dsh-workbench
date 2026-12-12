"use strict";
/**
 * 提示条：共享层 client-common 的 Notice 只有底色没有图标，诊断类提示（指纹说明、旧版
 * 数据、错误回执）靠一行纯文字，扫视时容易漏。这里在保外壳类名不变的前提下补一枚
 * 语义图标，四态与图标一一对应：
 *   info  → info            说明、口径
 *   ok    → circle-check    成功
 *   warn  → triangle-alert  需要注意但不阻断
 *   error → circle-alert    失败、被拒
 * 图标随 client.js 打包，颜色沿用 .wbv-notice.* 的 currentColor。
 */
var Icons = require("./icons.cjs");
var GLYPHS = Icons.ICONS;

var NOTICE_GLYPH = {
  info: "info",
  ok: "circle-check",
  warn: "triangle-alert",
  error: "circle-alert",
};

function Notice(props) {
  var h = props.h;
  var text = props.text || props.children;
  if (!text) return null;
  var kind = NOTICE_GLYPH[props.kind] ? props.kind : "info";
  var Glyph = GLYPHS[NOTICE_GLYPH[kind]];
  return h(
    "div",
    { className: "wbv-notice " + kind, role: kind === "error" ? "alert" : "status" },
    h(Glyph, { size: Icons.SIZES.inline, "aria-hidden": true, focusable: false }),
    h("span", { className: "wbv-notice-text" }, text),
  );
}

module.exports = { Notice: Notice, NOTICE_GLYPH: NOTICE_GLYPH };
