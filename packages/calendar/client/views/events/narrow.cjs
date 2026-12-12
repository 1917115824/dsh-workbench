"use strict";
/**
 * ≤519：单日议程 + 7 天日期条 + 贴底「今天 / 新建」。
 *
 * 一屏只做一件事——看今天、加一件。周/月跨度是同屏的信息密度切换，不 push、不开新页。
 */
var controller = require("./controller.cjs");
var frame = require("./frame.cjs");
var datebars = require("./datebar.cjs");
var agenda = require("./agenda.cjs");
var panels = require("./panels.cjs");
var C = require("../../ui/common.cjs");
var I = require("../../ui/icons.cjs");
var F = require("../../ui/format.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");

module.exports = function NarrowEvents(props) {
  var h = props.h;
  var React = props.React;
  var lang = props.lang;
  var ctrl = controller.useEvents(React, props);
  var st = ctrl.state;
  var ctx = { h: h, React: React, C: C, api: props.api, lang: lang, ctrl: ctrl };

  React.useEffect(function () {
    ctrl.actions.applyDefaultSpan("day");
  }, []);

  function openCreate() {
    panels.openQuickCreate(ctx);
  }

  var top = frame.TopBar({
    h: h,
    title: lang === "en" ? "Calendar" : "日程",
    sub: F.fmtDay(st.anchor, lang),
    children: [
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

  // 跨度分段切换：与日期条同属「换主平面结构」的第二行；选中日不变，不 push、不请求。
  var strip =
    st.span === "month"
      ? h(datebars.MonthBar, {
        h: h,
        lang: lang,
        anchor: st.anchor,
        onStep: ctrl.actions.stepPeriod,
      })
      : h(datebars.DateBar, {
        h: h,
        React: React,
        lang: lang,
        anchor: st.anchor,
        counts: ctrl.counts,
        weeks: 1,
        onPick: ctrl.actions.selectDate,
        onStep: ctrl.actions.stepPeriod,
      });
  var datebar = h(
    "div",
    { className: "wbca-dateside" },
    [
      h(frame.Segmented, { key: "seg", h: h, lang: lang, span: st.span, onPick: ctrl.actions.setSpan }),
      strip,
    ],
  );

  var body;
  if (st.span === "week") {
    body = h(agenda.WeekAgenda, agenda.bind(ctx, {
      days: ctrl.weekDays,
      density: "D1",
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
        density: "D1",
      })),
    ]);
  } else {
    body = h(agenda.DayAgenda, agenda.bind(ctx, {
      dayKey: st.anchor,
      events: ctrl.eventsOn(st.anchor),
      showHead: true,
      density: "D1",
    }));
  }

  return h(frame.Frame, {
    h: h,
    React: React,
    ctrl: ctrl,
    variant: "narrow",
    top: top,
    datebar: datebar,
    body: body,
    extraPad: 0,
    bottom: h(SB.StickyBar, {
      h: h,
      React: React,
      actions: [
        {
          key: "today",
          label: lang === "en" ? "Today" : "今天",
          disabled: F.isToday(st.anchor) && st.span === "day",
          onClick: ctrl.actions.goToday,
        },
        {
          key: "create",
          label: lang === "en" ? "New" : "新建",
          primary: true,
          onClick: openCreate,
        },
      ],
    }),
  });
};
