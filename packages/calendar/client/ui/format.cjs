"use strict";
/**
 * 日期与时间格式化：日历只处理「本机时区」的日期键（YYYY-MM-DD）与毫秒时间戳。
 *
 * 为什么要单独一份：日期条、议程分组、周段、月点选都要按本地零点切天，
 * 用 `toISOString().slice(0,10)` 会在东八区把「今天」算成前一天。
 */

function pad(n) {
  return String(n).length < 2 ? "0" + n : String(n);
}

/** 时间戳 → 本地日期键。 */
function keyOf(ts) {
  var d = new Date(Number(ts) || 0);
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

/** 本地日期键 → 当地零点时间戳。 */
function startOfDay(key) {
  var parts = String(key || "").split("-");
  return new Date(Number(parts[0]) || 1970, Number(parts[1]) - 1 || 0, Number(parts[2]) || 1).getTime();
}

function addDays(key, n) {
  var d = new Date(startOfDay(key));
  d.setDate(d.getDate() + n);
  return keyOf(d.getTime());
}

/** 周一为一周起点（与周视图七列的顺序一致）。 */
function weekStart(key) {
  var d = new Date(startOfDay(key));
  var offset = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - offset);
  return keyOf(d.getTime());
}

function weekDays(key) {
  var out = [];
  var start = weekStart(key);
  for (var i = 0; i < 7; i += 1) out.push(addDays(start, i));
  return out;
}

function monthStart(key) {
  return String(key).slice(0, 7) + "-01";
}

/** 下个月一号：月跨度窗口的右边界，不依赖 Date 的月份进位细节。 */
function monthNext(key) {
  var parts = String(key).split("-");
  var year = Number(parts[0]);
  var month = Number(parts[1]);
  if (month === 12) return year + 1 + "-01-01";
  return year + "-" + pad(month + 1) + "-01";
}

function shiftMonth(key, n) {
  var parts = String(key).split("-");
  var d = new Date(Number(parts[0]), Number(parts[1]) - 1 + n, 1);
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-01";
}

function daysInMonth(key) {
  var parts = String(key).split("-");
  return new Date(Number(parts[0]), Number(parts[1]), 0).getDate();
}

function todayKey() {
  return keyOf(Date.now());
}

function isToday(key) {
  return key === todayKey();
}

function fmtTime(ts, lang) {
  if (!ts) return "—";
  var d = new Date(Number(ts));
  if (lang === "en") return pad(d.getHours()) + ":" + pad(d.getMinutes());
  return pad(d.getHours()) + ":" + pad(d.getMinutes());
}

function weekdayLabel(key, lang) {
  var names = lang === "en" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["一", "二", "三", "四", "五", "六", "日"];
  var d = new Date(startOfDay(key));
  return names[(d.getDay() + 6) % 7];
}

function fmtDay(key, lang) {
  var d = new Date(startOfDay(key));
  if (lang === "en") return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " " + weekdayLabel(key, lang);
  return d.getMonth() + 1 + "月" + d.getDate() + "日 周" + weekdayLabel(key, lang);
}

function fmtMonth(key, lang) {
  var parts = String(key).split("-");
  if (lang === "en") return new Date(Number(parts[0]), Number(parts[1]) - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  return parts[0] + "年" + Number(parts[1]) + "月";
}

/** 周跨度标题：12月8日 – 14日（跨月时补月份）。 */
function fmtWeekRange(key, lang) {
  var days = weekDays(key);
  var from = days[0];
  var to = days[6];
  if (lang === "en") {
    return new Date(startOfDay(from)).toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " – " + new Date(startOfDay(to)).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }
  var a = String(from).split("-");
  var b = String(to).split("-");
  var head = a[1] === b[1] ? a[1] + "月" + Number(a[2]) : a[1] + "月" + Number(a[2]);
  return head + "日 – " + (a[1] === b[1] ? "" : b[1] + "月") + Number(b[2]) + "日";
}

/** datetime-local 输入框的值（本地时间，不带时区）。 */
function toLocalInput(ts) {
  var d = new Date(Number(ts) || Date.now());
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes());
}

/** datetime-local 的值 → 时间戳；非法返回 NaN。 */
function fromLocalInput(value) {
  if (!value) return NaN;
  var m = String(value).match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return NaN;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), 0, 0).getTime();
}

/** 某天某点的时间戳：快速录入默认「10:00」。 */
function atTime(key, hour) {
  var d = new Date(startOfDay(key));
  d.setHours(hour || 10, 0, 0, 0);
  return d.getTime();
}

module.exports = {
  pad: pad,
  keyOf: keyOf,
  startOfDay: startOfDay,
  addDays: addDays,
  weekStart: weekStart,
  weekDays: weekDays,
  monthStart: monthStart,
  monthNext: monthNext,
  shiftMonth: shiftMonth,
  daysInMonth: daysInMonth,
  todayKey: todayKey,
  isToday: isToday,
  fmtTime: fmtTime,
  weekdayLabel: weekdayLabel,
  fmtDay: fmtDay,
  fmtMonth: fmtMonth,
  fmtWeekRange: fmtWeekRange,
  toLocalInput: toLocalInput,
  fromLocalInput: fromLocalInput,
  atTime: atTime,
};
