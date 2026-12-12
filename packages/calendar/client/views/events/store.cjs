"use strict";
/**
 * 日程视图的跨壳状态与取数策略。
 *
 * 三种形态壳（narrow / compact / wide）与桌面兜底共用这一份 store：选中日期、跨度、
 * 已拉取窗口、展开态、滚动位置、面板栈都在壳之上。换壳只重渲染，不重置、不重发。
 *
 * 取数窗口按跨度给「整段前后各留一周」，保证在日期条上前后翻几天、切日/周/月跨度时
 * 都落在已缓存区间——这就是「切日期不重发事件列表」的依据。
 */
var panelHost = require("../../../../lib/panel-host.cjs");
var storeLib = require("../../ui/store.cjs");
var common = require("../../ui/common.cjs");
var F = require("../../ui/format.cjs");

var DAY = 86400000;

var bus = storeLib.create({
  anchor: F.todayKey(),
  span: "day",
  // 用户手动切过跨度之后，跨壳一路沿用他的选择；没切过时各档给自己的默认（日/周）。
  spanPicked: false,
  calendars: [],
  calendarsLoaded: false,
  list: { loading: false, error: "", items: [] },
  fetched: null,
  hiddenCal: {},
  expanded: {},
  clusterOpen: {},
  weekOpen: {},
  detail: {},
  msg: null,
  saving: false,
  scroll: 0,
});

/** 面板栈也放在模块级：换壳不关面板、不丢返回栈。 */
var panels = panelHost.createStore();

var apiRef = null;
var seq = 0;
var calendarSeq = 0;

function get() {
  return bus.get();
}

function set(patch) {
  bus.set(patch);
}

/** 清掉一次性提示（提示条自己定时消失）。 */
function clearMsg() {
  bus.set({ msg: null });
}

function note(kind, text) {
  bus.set({ msg: { kind: kind, text: text } });
}

/** 当前跨度对应的取数窗口（毫秒）。 */
function windowFor(anchor, span) {
  var dayStart = F.startOfDay(anchor);
  if (span === "week") {
    var weekFrom = F.startOfDay(F.weekStart(anchor));
    return { from: weekFrom - 7 * DAY, to: weekFrom + 21 * DAY };
  }
  if (span === "month") {
    var monthFrom = F.startOfDay(F.monthStart(anchor));
    return { from: monthFrom - 7 * DAY, to: monthFrom + 37 * DAY };
  }
  return { from: dayStart - 7 * DAY, to: dayStart + 14 * DAY };
}

/**
 * 预取余量：一次请求按目标窗口前后各多取两周。
 * 目的是「切日期不重发全量」——在余量里换天只换选中日，不重新请求；越过余量才补一段。
 */
var PREFETCH_DAYS = 14;
function fetchRange(want) {
  return { from: want.from - PREFETCH_DAYS * DAY, to: want.to + PREFETCH_DAYS * DAY };
}

/** 已拉取窗口是否完全覆盖目标窗口。 */
function covers(fetched, want) {
  return !!(fetched && fetched.from <= want.from && fetched.to >= want.to);
}

function loadCalendars(api) {
  if (get().calendarsLoaded || !api) return;
  var my = ++calendarSeq;
  common
    .call(api, "calendar.calendarList", {})
    .then(function (res) {
      if (my !== calendarSeq) return;
      bus.set({ calendars: (res && res.items) || [], calendarsLoaded: true });
    })
    .catch(function (e) {
      if (my !== calendarSeq) return;
      bus.set({ calendarsLoaded: true });
      note("error", common.errText(e));
    });
}

function loadWindow(api, force) {
  if (!api) return;
  var st = get();
  var want = windowFor(st.anchor, st.span);
  if (!force && covers(st.fetched, want)) return;
  var range = fetchRange(want);
  var my = ++seq;
  bus.set({ list: { loading: true, error: st.list.error, items: st.list.items } });
  common
    .call(api, "calendar.eventsBetween", { from: range.from, to: range.to, limit: 500 })
    .then(function (res) {
      if (my !== seq) return;
      bus.set({
        list: { loading: false, error: "", items: (res && res.items) || [] },
        fetched: { from: Number(res && res.from) || range.from, to: Number(res && res.to) || range.to },
      });
    })
    .catch(function (e) {
      if (my !== seq) return;
      // 错误就地显示，保留旧数据：切日期失败时不该把上一屏的安排清空。
      bus.set({ list: { loading: false, error: common.errText(e), items: st.list.items } });
    });
}

/** 壳挂载/换档时调用：同一份 api 只补一次日历列表与一次窗口。 */
function ensure(api) {
  if (!api) return;
  if (apiRef !== api) {
    apiRef = api;
    panels.closeAll();
    bus.set({
      fetched: null,
      calendarsLoaded: false,
      calendars: [],
      list: { loading: false, error: "", items: [] },
      detail: {},
    });
  }
  loadCalendars(api);
  loadWindow(api, false);
}

function selectDate(key) {
  if (!key || key === get().anchor) return;
  bus.set({ anchor: key });
}

function setSpan(span) {
  if (["day", "week", "month"].indexOf(span) < 0) return;
  if (span === get().span) return;
  bus.set({ span: span, spanPicked: true });
}

/** 各档的初始跨度：用户没手动选过才生效，且不把它记成「用户的选择」。 */
function applyDefaultSpan(span) {
  var st = get();
  if (st.spanPicked || !span || st.span === span) return;
  bus.set({ span: span });
}

/** 上一段/下一段：日 ±1、周 ±7、月 ±1，选中日跟着走。 */
function stepPeriod(dir) {
  var st = get();
  var delta = Number(dir) < 0 ? -1 : 1;
  if (st.span === "month") bus.set({ anchor: F.shiftMonth(st.anchor, delta) });
  else bus.set({ anchor: F.addDays(st.anchor, st.span === "week" ? 7 * delta : delta) });
}

function goToday() {
  bus.set({ anchor: F.todayKey() });
}

function toggleCalendar(id) {
  var next = Object.assign({}, get().hiddenCal);
  if (next[id]) delete next[id];
  else next[id] = true;
  bus.set({ hiddenCal: next });
}

function toggleExpanded(id) {
  var next = Object.assign({}, get().expanded);
  if (next[id]) delete next[id];
  else next[id] = true;
  bus.set({ expanded: next });
}

function toggleCluster(key) {
  var next = Object.assign({}, get().clusterOpen);
  if (next[key]) delete next[key];
  else next[key] = true;
  bus.set({ clusterOpen: next });
}

function toggleWeek(key) {
  var st = get();
  var next = Object.assign({}, st.weekOpen);
  var open = next[key] !== undefined ? next[key] : key === st.anchor;
  next[key] = !open;
  bus.set({ weekOpen: next });
}

function setScroll(top) {
  bus.set({ scroll: Number(top) || 0 });
}

function getScroll() {
  return get().scroll;
}

/** 事件详情：按 id 缓存，重复打开不重取；force 用于写操作后刷新。 */
function loadDetail(api, id, force) {
  if (!api || !id) return;
  var cache = get().detail || {};
  var current = cache[id];
  if (!force && current && (current.loading || current.data)) return;
  var next = Object.assign({}, cache);
  next[id] = { loading: true, error: "", data: current ? current.data : null };
  bus.set({ detail: next });
  common
    .call(api, "calendar.eventGet", { id: id })
    .then(function (res) {
      var out = Object.assign({}, get().detail || {});
      out[id] = { loading: false, error: "", data: res };
      bus.set({ detail: out });
    })
    .catch(function (e) {
      var out = Object.assign({}, get().detail || {});
      out[id] = { loading: false, error: common.errText(e), data: current ? current.data : null };
      bus.set({ detail: out });
    });
}

/** 写操作后只刷新当前窗口，不重取日历列表。 */
function refreshWindow(api) {
  loadWindow(api, true);
}

function createEvent(api, input) {
  if (!api) return Promise.reject(new Error("宿主未就绪"));
  bus.set({ saving: true });
  return common
    .call(api, "calendar.eventCreate", input)
    .then(function (res) {
      bus.set({ saving: false });
      if (res && res.startAt !== undefined) bus.set({ anchor: F.keyOf(res.startAt) });
      loadWindow(api, true);
      note("ok", "已创建");
      return res;
    })
    .catch(function (e) {
      bus.set({ saving: false });
      throw e;
    });
}

function updateEvent(api, id, patch) {
  if (!api) return Promise.reject(new Error("宿主未就绪"));
  bus.set({ saving: true });
  return common
    .call(api, "calendar.eventUpdate", Object.assign({ id: id }, patch))
    .then(function (res) {
      bus.set({ saving: false });
      if (res && res.startAt !== undefined) bus.set({ anchor: F.keyOf(res.startAt) });
      if (res && res.id) loadDetail(api, res.id, true);
      loadWindow(api, true);
      return res;
    })
    .catch(function (e) {
      bus.set({ saving: false });
      throw e;
    });
}

function removeEvent(api, id) {
  if (!api) return Promise.reject(new Error("宿主未就绪"));
  return common
    .call(api, "calendar.eventDelete", { id: id })
    .then(function () {
      panels.closeAll();
      loadWindow(api, true);
      note("ok", "已删除");
    })
    .catch(function (e) {
      throw e;
    });
}

module.exports = {
  bus: bus,
  panels: panels,
  get: get,
  set: set,
  note: note,
  clearMsg: clearMsg,
  windowFor: windowFor,
  covers: covers,
  ensure: ensure,
  loadWindow: loadWindow,
  loadCalendars: loadCalendars,
  selectDate: selectDate,
  setSpan: setSpan,
  applyDefaultSpan: applyDefaultSpan,
  stepPeriod: stepPeriod,
  goToday: goToday,
  toggleCalendar: toggleCalendar,
  toggleExpanded: toggleExpanded,
  toggleCluster: toggleCluster,
  toggleWeek: toggleWeek,
  setScroll: setScroll,
  getScroll: getScroll,
  loadDetail: loadDetail,
  refreshWindow: refreshWindow,
  createEvent: createEvent,
  updateEvent: updateEvent,
  removeEvent: removeEvent,
};
