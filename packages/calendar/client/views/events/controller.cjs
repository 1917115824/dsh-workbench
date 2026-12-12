"use strict";
/**
 * 日程视图控制器：把模块级 store 接成壳与面板都能直接用的一个对象。
 *
 * 四个壳（narrow / compact / wide / 桌面兜底）调的是同一个 hook，所以换档时选中日期、
 * 跨度、滚动位置、展开态与面板栈都不会重置；取数只在窗口不覆盖时发生。
 */
var storeLib = require("../../ui/store.cjs");
var store = require("./store.cjs");
var F = require("../../ui/format.cjs");

var DAY = 86400000;

/** 隐藏的日历在本地过滤，不重新请求——多日历开关是「看什么」，不是「取什么」。 */
function visibleEvents(state) {
  var hidden = state.hiddenCal || {};
  return ((state.list && state.list.items) || []).filter(function (ev) {
    return !hidden[ev.calendarId];
  });
}

/** 与某天相交的事件：跨天事件每天都出现，全天事件排在最前。 */
function eventsOn(items, key) {
  var from = F.startOfDay(key);
  var to = from + DAY;
  return items
    .filter(function (ev) {
      var start = Number(ev.startAt) || 0;
      var end = Math.max(Number(ev.endAt) || 0, start);
      return start < to && end >= from;
    })
    .sort(function (a, b) {
      if (!!a.allDay !== !!b.allDay) return a.allDay ? -1 : 1;
      return (Number(a.startAt) || 0) - (Number(b.startAt) || 0) || String(a.title || "").localeCompare(String(b.title || ""));
    });
}

function countByDay(items) {
  var out = {};
  items.forEach(function (ev) {
    var start = Number(ev.startAt) || 0;
    var end = Math.max(Number(ev.endAt) || 0, start);
    // 跨天事件在每一天各计一次；单日事件的 start 与 end 可能相等，至少算当天一次。
    var key = F.keyOf(start);
    var last = F.keyOf(Math.max(end - 1, start));
    var guard = 0;
    while (key <= last && guard < 62) {
      out[key] = (out[key] || 0) + 1;
      key = F.addDays(key, 1);
      guard += 1;
    }
  });
  return out;
}

function useEvents(React, props) {
  var state = storeLib.useSnapshot(React, store.bus);
  React.useEffect(
    function () {
      store.ensure(props.api);
    },
    [props.api, state.anchor, state.span],
  );

  var items = visibleEvents(state);
  var counts = countByDay(items);
  var calendars = state.calendars || [];
  var calendarMap = {};
  calendars.forEach(function (item) {
    calendarMap[item.id] = item;
  });

  /** 有事件的日期（月跨度点选列表）：只列当月，按日期升序。 */
  function monthDays() {
    var start = F.monthStart(state.anchor);
    var total = F.daysInMonth(state.anchor);
    var out = [];
    for (var i = 1; i <= total; i += 1) {
      var key = start.slice(0, 7) + "-" + F.pad(i);
      var list = eventsOn(items, key);
      if (list.length) out.push({ key: key, count: list.length, first: list[0] });
    }
    return out;
  }

  var actions = {
    ensure: function () {
      store.ensure(props.api);
    },
    selectDate: store.selectDate,
    setSpan: store.setSpan,
    applyDefaultSpan: store.applyDefaultSpan,
    stepPeriod: store.stepPeriod,
    goToday: store.goToday,
    toggleCalendar: store.toggleCalendar,
    toggleExpanded: store.toggleExpanded,
    toggleCluster: store.toggleCluster,
    toggleWeek: store.toggleWeek,
    setScroll: store.setScroll,
    getScroll: store.getScroll,
    loadDetail: function (id, force) {
      store.loadDetail(props.api, id, force);
    },
    refresh: function () {
      store.refreshWindow(props.api);
    },
    closeAll: function () {
      store.panels.closeAll();
    },
    clearMsg: store.clearMsg,
    createEvent: function (input) {
      return store.createEvent(props.api, input);
    },
    updateEvent: function (id, patch) {
      return store.updateEvent(props.api, id, patch);
    },
    removeEvent: function (id) {
      return store.removeEvent(props.api, id);
    },
  };

  return {
    state: state,
    actions: actions,
    panels: store.panels,
    items: items,
    counts: counts,
    calendars: calendars,
    calendarOf: function (id) {
      return calendarMap[id] || null;
    },
    eventsOn: function (key) {
      return eventsOn(items, key);
    },
    monthDays: monthDays,
    weekDays: F.weekDays(state.anchor),
    hasCalendars: calendars.length > 0,
  };
}

module.exports = { useEvents: useEvents, eventsOn: eventsOn, countByDay: countByDay, visibleEvents: visibleEvents };
