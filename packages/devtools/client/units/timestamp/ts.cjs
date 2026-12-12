"use strict";
/**
 * 时间戳换算的纯函数：解析（秒/毫秒/日期字符串）、格式化（本地/UTC/ISO）、相对时间。
 * 不依赖 Intl，输出格式固定，测试可直接断言字符串。
 */

function pad(n, width) {
  var text = String(Math.abs(n));
  while (text.length < (width || 2)) text = "0" + text;
  return (n < 0 ? "-" : "") + text;
}

function parts(date) {
  return {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    hh: date.getHours(),
    mm: date.getMinutes(),
    ss: date.getSeconds(),
  };
}

function formatLocal(ms) {
  var p = parts(new Date(ms));
  return p.y + "-" + pad(p.m) + "-" + pad(p.d) + " " + pad(p.hh) + ":" + pad(p.mm) + ":" + pad(p.ss);
}

function formatUtc(ms) {
  var d = new Date(ms);
  return (
    d.getUTCFullYear() +
    "-" +
    pad(d.getUTCMonth() + 1) +
    "-" +
    pad(d.getUTCDate()) +
    " " +
    pad(d.getUTCHours()) +
    ":" +
    pad(d.getUTCMinutes()) +
    ":" +
    pad(d.getUTCSeconds()) +
    " UTC"
  );
}

function toIso(ms) {
  try {
    return new Date(ms).toISOString();
  } catch (error) {
    return "";
  }
}

/**
 * 解析输入：
 *   - 纯数字：<= 10 位按秒、> 10 位按毫秒（1700000000 → 2023-11-15）；
 *     支持负数与小数秒；
 *   - `YYYY-MM-DD HH:mm[:ss]` 按**本地时区**解析（与 json.site 一致，符合直觉）；
 *   - 其它字符串交给 Date 解析（ISO 8601 等）。
 */
function parse(text) {
  var raw = String(text == null ? "" : text).trim();
  if (!raw) return { ok: false, empty: true, error: "empty" };

  if (/^[+-]?\d+(?:\.\d+)?$/.test(raw)) {
    var num = Number(raw);
    if (!isFinite(num)) return { ok: false, error: "bad-number" };
    var magnitude = Math.abs(num);
    var isSeconds = magnitude < 1e11; // 1973-03-03 之前用秒；再大基本是毫秒
    var ms = Math.round(isSeconds ? num * 1000 : num);
    if (!isFinite(new Date(ms).getTime())) return { ok: false, error: "out-of-range" };
    return { ok: true, ms: ms, unit: isSeconds ? "s" : "ms" };
  }

  var local = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?)?$/.exec(raw);
  if (local) {
    var date = new Date(
      Number(local[1]),
      Number(local[2]) - 1,
      Number(local[3]),
      Number(local[4] || 0),
      Number(local[5] || 0),
      Number(local[6] || 0),
      Number((local[7] || "0").padEnd(3, "0")),
    );
    if (isNaN(date.getTime())) return { ok: false, error: "bad-date" };
    // Date 会把 2023-13-45 这类值顺延成下个月，这里回读组件确认没有溢出。
    if (
      date.getFullYear() !== Number(local[1]) ||
      date.getMonth() !== Number(local[2]) - 1 ||
      date.getDate() !== Number(local[3]) ||
      date.getHours() !== Number(local[4] || 0) ||
      date.getMinutes() !== Number(local[5] || 0) ||
      date.getSeconds() !== Number(local[6] || 0)
    ) {
      return { ok: false, error: "bad-date" };
    }
    return { ok: true, ms: date.getTime(), unit: "date" };
  }

  var parsed = new Date(raw);
  if (isNaN(parsed.getTime())) return { ok: false, error: "bad-date" };
  return { ok: true, ms: parsed.getTime(), unit: "date" };
}

/** 相对时间：返回 {n, unit, dir}，由视图按语言拼文案。unit ∈ second|minute|hour|day */
function relative(ms, nowMs) {
  var diff = ms - (typeof nowMs === "number" ? nowMs : Date.now());
  var dir = diff < 0 ? "past" : "future";
  var abs = Math.abs(diff);
  if (abs < 1000) return { n: 0, unit: "second", dir: "now" };
  if (abs < 60 * 1000) return { n: Math.round(abs / 1000), unit: "second", dir: dir };
  if (abs < 60 * 60 * 1000) return { n: Math.round(abs / 60000), unit: "minute", dir: dir };
  if (abs < 24 * 60 * 60 * 1000) return { n: Math.round(abs / 3600000), unit: "hour", dir: dir };
  return { n: Math.round(abs / 86400000), unit: "day", dir: dir };
}

module.exports = {
  pad: pad,
  formatLocal: formatLocal,
  formatUtc: formatUtc,
  toIso: toIso,
  parse: parse,
  relative: relative,
};
