"use strict";

/** 收件箱的文案与字段小工具：不依赖 React，也不读宽度。 */
var LONG_CHARS = 240;
var LONG_LINES = 6;


/** 长文判定：超过 240 字、超过 6 行、或带附件时，展开仍可能读不完，才值得 push 全屏。 */
var LONG_CHARS = 240;
var LONG_LINES = 6;

function fmt(template, vars) {
  return String(template || "").replace(/\{(\w+)\}/g, function (m, key) {
    return vars[key] === undefined ? m : String(vars[key]);
  });
}

function timeText(ts, lang) {
  if (!ts) return "";
  try {
    return new Date(ts).toLocaleString(lang === "en" ? "en-US" : "zh-CN", { hour12: false });
  } catch (e) {
    return String(ts);
  }
}

function levelOf(rec) {
  return rec && rec.level ? rec.level : "info";
}

function levelLabel(t, rec) {
  var level = levelOf(rec);
  return (t.level && t.level[level]) || level;
}

function metaOf(rec) {
  if (!rec || !rec.meta) return null;
  if (typeof rec.meta === "object") return rec.meta;
  try {
    return JSON.parse(rec.meta);
  } catch (e) {
    return null;
  }
}

function attachmentsOf(rec) {
  var meta = metaOf(rec);
  return meta && Array.isArray(meta.attachments) ? meta.attachments : [];
}

/** 正文超过阈值就别在行内硬撑：这是唯一允许 push 阅读页的内容条件之一。 */
function isLong(rec) {
  var body = String((rec && rec.body) || "");
  if (body.length > LONG_CHARS) return true;
  if (body.split("\n").length > LONG_LINES) return true;
  return attachmentsOf(rec).length > 0;
}

function sourceLabel(t, rec) {
  return (rec && rec.source) || t.noSource;
}

function iconBtn(m, name, label, onClick, extra) {
  return m.h(Btn, Object.assign({
    icon: name,
    iconOnly: true,
    className: "wbm-icon-btn",
    "aria-label": label,
    title: label,
    onClick: onClick,
  }, extra || {}));
}

module.exports = {
  fmt: fmt,
  timeText: timeText,
  levelOf: levelOf,
  levelLabel: levelLabel,
  metaOf: metaOf,
  attachmentsOf: attachmentsOf,
  sourceLabel: sourceLabel,
  LONG_CHARS: LONG_CHARS,
  LONG_LINES: LONG_LINES,
  isLong: isLong,
};
