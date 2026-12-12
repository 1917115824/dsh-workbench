"use strict";
/**
 * 520–759：周议程为主 + 14 天日期条。
 *
 * 与窄档的真实差异：默认跨度是「周」、日期条一次给两周、事件卡补「地点」、
 * 「今天/新建」回到顶栏（底部不再常驻条子，把高度让给七段议程）。
 */
var controller = require("./controller.cjs");
var frame = require("./frame.cjs");
var datebars = require("./datebar.cjs");
var agenda = require("./agenda.cjs");
var panels = require("./panels.cjs");
var C = require("../../ui/common.cjs");
var I = require("../../ui/icons.cjs");
var F = require("../../ui/format.cjs");

module.exports = function CompactEvents(props) {
  var h = props.h;
  var React = props.React;
  var lang = props.lang;
  var ctrl = controller.useEvents(React, props);
  var st = ctrl.state;
  var ctx = { h: h, React: React, C: C, api: props.api, lang: lang, ctrl: ctrl };

  React.useEffect(function () {
    ctrl.actions.applyDefaultSpan("week");
  }, []);

  function openCreate() {
    panels.openQuickCreate(ctx);
  }

  var top = frame.TopBar({
    h: h,
    title: lang === "en" ? "Calendar" : "日程",
    sub: st.span === "week" ? F.fmtWeekRange(st.anchor, lang) : F.fmtDay(st.anchor, lang),
    children: [
      h(frame.Segmented, {
        key: "seg",
        h: h,
        lang: lang,
        span: st.span,
        onPick: ctrl.actions.setSpan,
      }),
      h(
        "button",
        {
          key: "today",
          type: "button",
          className: "wbca-iconbtn",
          disabled: F.isToday(st.anchor) && st.span === "day",
          onClick: ctrl.actions.goToday,
        },
        lang === "en" ? "Today" : "今天",
      ),
      h(
        "button",
        {
          key: "cal",
          type: "button",
          className: "wbca-iconbtn",
          "aria-label": lang === "en" ? "Visible calendars" : "显示哪些日历",
          onClick: function () {
            panels.openCalendarPick(ctx);
          },
        },
        h(I.Icon, { h: h, name: "calendar", size: 18 }),
      ),
      h(
        "button",
        {
          key: "add",
          type: "button",
          className: "wbca-iconbtn",
          "data-primary": "1",
          "aria-label": lang === "en" ? "New event" : "新建事件",
          onClick: openCreate,
        },
        h(I.Icon, { h: h, name: "plus", size: 18 }),
      ),
    ],
  });

  var datebar =
    st.span === "month"
      ? h(datebars.MonthBar, { h: h, lang: lang, anchor: st.anchor, onStep: ctrl.actions.stepPeriod })
      : h(datebars.DateBar, {
        h: h,
        React: React,
        lang: lang,
        anchor: st.anchor,
        counts: ctrl.counts,
        weeks: 2,
        onPick: ctrl.actions.selectDate,
        onStep: ctrl.actions.stepPeriod,
      });

  var body;
  if (st.span === "week") {
    body = h(agenda.WeekAgenda, agenda.bind(ctx, {
      days: ctrl.weekDays,
      density: "D2",
      eventsOn: ctrl.eventsOn,
      openOf: function (day) {
        return st.weekOpen[day] !== undefined ? st.weekOpen[day] : day === st.anchor;
      },
      onToggle: ctrl.actions.toggleWeek,
    }));
  } else if (st.span === "month") {
    body = h("div", { className: "wbca-config" }, [
      h(agenda.MonthList, {
        key: "list",
        h: h,
        React: React,
        lang: lang,
        days: ctrl.monthDays(),
        anchor: st.anchor,
        onPick: ctrl.actions.selectDate,
        onCreate: openCreate,
      }),
      h(agenda.DayAgenda, agenda.bind(ctx, {
        key: "day",
        dayKey: st.anchor,
        events: ctrl.eventsOn(st.anchor),
        showHead: true,
        density: "D2",
      })),
    ]);
  } else {
    body = h(agenda.DayAgenda, agenda.bind(ctx, {
      dayKey: st.anchor,
      events: ctrl.eventsOn(st.anchor),
      showHead: true,
      density: "D2",
    }));
  }

  return h(frame.Frame, {
    h: h,
    React: React,
    ctrl: ctrl,
    variant: "compact",
    top: top,
    datebar: datebar,
    body: body,
  });
};
