"use strict";
/**
 * 日期条：窄屏日历的横向轴。
 *
 * 横滑在这里是红线允许的少数场景——横向轴是「日期」，不是「同类卡片」。
 * 每天一枚 chip：星期 + 日号 + 事件计数点；点一下只换选中日，不 push、不请求。
 */
var SS = require("../../../../lib/scroll-strip.cjs");
var F = require("../../ui/format.cjs");
var I = require("../../ui/icons.cjs");

function dayChip(h, day, count, active, lang) {
  var dot = null;
  if (count) {
    dot = h("span", {
      key: "dot",
      className: "wbca-day-dot",
      "data-n": count > 9 ? "9+" : String(count),
      "aria-label": (lang === "en" ? count + " events" : count + " 件"),
    });
  }
  return h("span", { className: "wbca-day", key: day }, [
    h("span", { key: "w", className: "wbca-day-w" }, F.weekdayLabel(day, lang)),
    h("span", { key: "n", className: "wbca-day-n" }, String(Number(day.slice(8)))),
    active ? h("span", { key: "today", className: "wbca-day-mark", "aria-hidden": "true" }) : null,
    dot,
  ]);
}

/**
 * 日期条。weeks=1（窄档 7 天）或 2（中档 14 天）；跨周时分组名带上月份。
 */
function DateBar(props) {
  var h = props.h;
  var React = props.React;
  var lang = props.lang;
  var anchor = props.anchor;
  var counts = props.counts || {};
  var weeks = props.weeks || 1;
  var first = F.weekStart(anchor);
  // 直接用共享 Chip 并把它作为 children 传入：label 走 children 通道，
  // 不依赖 ScrollStrip 的 groups 项结构，分组与选中态仍是共享件那套类名与属性。
  var stripChildren = [];
  for (var i = 0; i < weeks; i += 1) {
    var start = F.addDays(first, i * 7);
    var days = F.weekDays(start);
    stripChildren.push(
      h("div", { key: start, className: "wbstrip-group", "data-group": start }, [
        i === 0 ? h("span", { key: "label", className: "wbstrip-group-label" }, F.fmtWeekRange(start, lang)) : null,
      ].concat(days.map(function (day) {
        return h(SS.Chip, {
          key: day,
          h: h,
          active: day === anchor,
          onClick: function () {
            props.onPick(day);
          },
        }, dayChip(h, day, counts[day] || 0, day === anchor, lang));
      }))),
    );
  }

  var from = F.addDays(first, 0);
  var to = F.addDays(first, weeks * 7 - 1);

  function rangeLabel() {
    var a = String(from).split("-");
    var b = String(to).split("-");
    if (lang === "en") {
      return new Date(F.startOfDay(from)).toLocaleDateString("en-US", { month: "short", day: "numeric" }) +
        " – " + new Date(F.startOfDay(to)).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }
    if (a[1] === b[1]) return Number(a[1]) + "月" + Number(a[2]) + "日 – " + Number(b[2]) + "日";
    return Number(a[1]) + "月" + Number(a[2]) + "日 – " + Number(b[1]) + "月" + Number(b[2]) + "日";
  }
  return h("div", { className: "wbca-datebar" }, [
    h("div", { key: "tools", className: "wbca-datetools" }, [
      h(
        "button",
        {
          key: "prev",
          type: "button",
          className: "wbca-iconbtn",
          "aria-label": lang === "en" ? "Previous week" : "上一周",
          onClick: function () {
            props.onStep(-1);
          },
        },
        h(I.Icon, { h: h, name: "chevron-left", size: 16 }),
      ),
      h(
        "span",
        { key: "label", className: "wbca-datetools-label" },
        rangeLabel(),
      ),
      h(
        "button",
        {
          key: "next",
          type: "button",
          className: "wbca-iconbtn",
          "aria-label": lang === "en" ? "Next week" : "下一周",
          onClick: function () {
            props.onStep(1);
          },
        },
        h(I.Icon, { h: h, name: "chevron-right", size: 16 }),
      ),
    ]),
    h(SS.ScrollStrip, {
      key: "strip",
      h: h,
      React: React,
      snap: true,
      label: lang === "en" ? "Dates" : "日期",
      activeKey: anchor,
    }, stripChildren),
  ]);
}

/** 月跨度的日期区：月份标题 + 前后翻月，日期本身在正文的「有事件日期」清单里。 */
function MonthBar(props) {
  var h = props.h;
  var lang = props.lang;
  return h("div", { className: "wbca-datebar" }, [
    h("div", { key: "tools", className: "wbca-datetools" }, [
      h(
        "button",
        {
          key: "prev",
          type: "button",
          className: "wbca-iconbtn",
          "aria-label": lang === "en" ? "Previous month" : "上一月",
          onClick: function () {
            props.onStep(-1);
          },
        },
        h(I.Icon, { h: h, name: "chevron-left", size: 16 }),
      ),
      h("span", { key: "label", className: "wbca-datetools-label" }, F.fmtMonth(props.anchor, lang)),
      h(
        "button",
        {
          key: "next",
          type: "button",
          className: "wbca-iconbtn",
          "aria-label": lang === "en" ? "Next month" : "下一月",
          onClick: function () {
            props.onStep(1);
          },
        },
        h(I.Icon, { h: h, name: "chevron-right", size: 16 }),
      ),
    ]),
  ]);
}

module.exports = { DateBar: DateBar, MonthBar: MonthBar };
