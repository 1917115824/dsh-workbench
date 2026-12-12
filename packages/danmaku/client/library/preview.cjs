"use strict";
// 预览区：与编辑区共用同一份草稿，所以「改样式 → 预览变」是同一帧里的事，不需要点预览。
//
// 这里刻意不碰 canvas、不建 DOM 节点（旧的 detail.cjs 走 document + 跑马灯 animate）：
// 气泡就是一个普通 div，外观由 `previewStyle()` 这个纯函数算出来，测试可以直接断言它的值。

var TONE_COLOR = {
  normal: "var(--wb-text)",
  accent: "var(--wb-accent)",
  success: "var(--wb-ok)",
  warn: "var(--wb-warn)",
  danger: "var(--wb-danger)",
};

var FONT_STACK = {
  rounded: '"SF Pro Rounded", "PingFang SC", system-ui, sans-serif',
  serif: 'Georgia, "Songti SC", serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
};

/**
 * 草稿样式 → 预览气泡的内联样式。纯函数：同一份草稿永远算出同一份样式，
 * 「改颜色后预览同步」这条断言才有确定的对象。
 */
function previewStyle(style) {
  var s = style || {};
  var size = Number(s.fontSize);
  var opacity = Number(s.opacity);
  var out = {
    color: TONE_COLOR[s.tone] || TONE_COLOR.normal,
    fontSize: (isFinite(size) && size > 0 ? size : 16) + "px",
    background: s.card === false ? "transparent" : "var(--wb-card)",
    borderColor: s.card === false ? "transparent" : "var(--wb-line)",
  };
  if (isFinite(opacity) && opacity > 0) out.opacity = String(opacity);
  if (s.fontWeight) out.fontWeight = String(s.fontWeight);
  if (s.fontFamily && FONT_STACK[s.fontFamily]) out.fontFamily = FONT_STACK[s.fontFamily];
  return out;
}

/** 折叠态里那一行摘要的文案：颜色 + 字号 + 背景开关。 */
function summaryOf(style, t) {
  var s = style || {};
  var parts = [];
  if (t && t.tones && s.tone) parts.push(t.tones[s.tone] || s.tone);
  if (s.fontSize) parts.push(s.fontSize + (t ? t.unitPx : "px"));
  parts.push(s.card === false ? (t ? t.cardOff : "text") : (t ? t.cardOn : "card"));
  return parts.join(" · ");
}

/**
 * 预览条 / 预览区。
 * - `foldable` 为真且收起时只渲染一行折叠条（≤519 专用）；
 * - 展开时渲染 96–160px 的气泡舞台，气泡按 `previewStyle` 上色，走马灯用 CSS 动画（尊重 reduced-motion）。
 */
function PreviewPane(props) {
  var h = props.h;
  var t = props.t || {};
  var style = props.style || {};
  var body = String(props.body || "").trim();
  var collapsed = props.foldable === true && props.open !== true;
  if (collapsed) {
    return h("button", {
      type: "button",
      className: "wbdm-pv-fold",
      "aria-expanded": "false",
      onClick: props.onToggle,
    }, [
      h("span", { key: "dot", className: "wbdm-dot " + (style.tone || "normal"), "aria-hidden": "true" }),
      h("span", { key: "label", className: "wbdm-pv-fold-label" }, t.previewCollapsed || "预览"),
      h("span", { key: "sum", className: "wbdm-pv-fold-sum" }, summaryOf(style, t)),
      h("span", { key: "chev", className: "wbdm-pv-chev", "aria-hidden": "true" }, "▾"),
    ]);
  }
  var chip = h("div", {
    key: "chip",
    className: "wbdm-pv-chip" + (style.card === false ? " wbdm-pv-plain" : ""),
    "data-tone": style.tone || "normal",
    style: previewStyle(style),
  }, body || t.previewPlaceholder || "输入内容，这里会实时预览");
  return h("div", { className: "wbdm-pv", "data-open": "1", style: props.height ? { height: props.height } : undefined }, [
    props.foldable
      ? h("button", {
        key: "fold",
        type: "button",
        className: "wbdm-pv-bar",
        "aria-expanded": "true",
        onClick: props.onToggle,
      }, [
        h("span", { key: "label", className: "wbdm-pv-fold-label" }, t.previewCollapsed || "预览"),
        h("span", { key: "sum", className: "wbdm-pv-fold-sum" }, summaryOf(style, t)),
        h("span", { key: "chev", className: "wbdm-pv-chev", "aria-hidden": "true" }, "▴"),
      ])
      : h("div", { key: "cap", className: "wbdm-pv-cap" }, t.previewStage || "实时预览"),
    h("div", { key: "stage", className: "wbdm-pv-stage" }, chip),
  ]);
}

var styles = [
  // 预览区：底色用 surface（比卡片低一档），气泡用 card 才有「压在内容上」的层次。
  ".wbdm-pv{display:flex;flex-direction:column;min-width:0;box-sizing:border-box;border:1px solid var(--wb-line);",
  "border-radius:12px;background:var(--wb-surface);overflow:hidden}",
  ".wbdm-pv-cap{padding:6px 10px 0;font-size:11px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".wbdm-pv-stage{flex:1;min-height:0;display:flex;align-items:center;padding:8px 12px;overflow:hidden}",
  ".wbdm-pv-chip{max-width:100%;padding:6px 12px;border:1px solid var(--wb-line);border-radius:8px;",
  "background:var(--wb-card);font-size:16px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
  "animation:wbdm-run 9s linear infinite}",
  ".wbdm-pv-chip.wbdm-pv-plain{background:transparent;border-color:transparent;text-shadow:0 1px 2px var(--wb-line)}",
  "@keyframes wbdm-run{0%{transform:translateX(38%)}100%{transform:translateX(-38%)}}",
  // 折叠条：一行高度里塞下「预览 + 颜色 + 字号 + 背景」，点整行展开。
  ".wbdm-pv-fold,.wbdm-pv-bar{display:flex;align-items:center;gap:8px;box-sizing:border-box;width:100%;min-height:40px;",
  "padding:0 10px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface);color:inherit;",
  "font:inherit;text-align:left;cursor:pointer}",
  ".wbdm-pv-bar{border:0;border-bottom:1px solid var(--wb-line);border-radius:0;min-height:32px;background:none}",
  ".wbdm-pv-fold-label{flex:none;font-size:13px}",
  ".wbdm-pv-fold-sum{flex:1;min-width:0;font-size:12px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".wbdm-pv-chev{flex:none;color:var(--wb-muted);font-size:12px}",
  "@media (prefers-reduced-motion: reduce){.wbdm-pv-chip{animation:none;margin:0 auto}}",
].join("\n");

module.exports = {
  PreviewPane: PreviewPane,
  previewStyle: previewStyle,
  summaryOf: summaryOf,
  styles: styles,
  TONE_COLOR: TONE_COLOR,
  FONT_STACK: FONT_STACK,
};
