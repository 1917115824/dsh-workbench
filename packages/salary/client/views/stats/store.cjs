"use strict";
/**
 * 统计页的模块级状态：年度、归月口径、金额口径、图表线开关、悬停与当前数据。
 *
 * 四个形态壳共用这一份；换壳重挂不重发 salary.stats（数据按 year+basis 记在 store 里），
 * 四张趋势图的开关与悬停也不会丢。
 */
var storeLib = require("../store.cjs");
var panelHost = require("../../../../lib/panel-host.cjs");
var C = require("../../ui/common.cjs");

var DEFAULT_VISIBLE = { netPay: true, grossPay: true, basePay: true, performancePay: true, allowance: true, performanceBonus: true };
var DEFAULT_SOCIAL = { pension: true, medical: true, unemployment: true, housingFund: true, incomeTax: true, deductTotal: true };

/** 初始 props（年份/口径/开关/悬停）签名：宿主换了初始参数才重置，普通重挂不重置。 */
function seedKeyOf(props) {
  props = props || {};
  return JSON.stringify([
    props.initialYear, props.initialBasis, props.initialAmount, props.initialMetric,
    props.initialVisible, props.initialSocialVisible, props.initialHover, props.initialSocialHover,
  ]);
}

function seed(api, props) {
  props = props || {};
  return {
    seedKey: seedKeyOf(props),
    api: api || null,
    loaded: false,
    year: props.initialYear || new Date().getFullYear(),
    basis: props.initialBasis || "arrival",
    amount: props.initialAmount || "net",
    metric: props.initialMetric || "netPay",
    visible: Object.assign({}, DEFAULT_VISIBLE, props.initialVisible || {}),
    socialVisible: Object.assign({}, DEFAULT_SOCIAL, props.initialSocialVisible || {}),
    yearVisible: { total: true, max: true, avg: true },
    quarterVisible: { total: true, max: true, avg: true },
    yoyVisible: { now: true, prior: true },
    // 月度六线用「月份号」，社保与个税也用月份号；年度/季度/同比用行下标。
    hover: typeof props.initialHover === "number" ? props.initialHover : null,
    socialHover: typeof props.initialSocialHover === "number" ? props.initialSocialHover : null,
    yearHover: null,
    quarterHover: null,
    yoyHover: null,
    autoNarrow: false,
    data: { loading: true, payload: null, error: "", key: "" },
  };
}

var bus = storeLib.create(seed(null, null));
var panels = panelHost.createStore();
var seq = 0;

function get() {
  return bus.get();
}

function set(patch) {
  if (patch && typeof patch === "object" && Object.keys(patch).length === 0) return;
  bus.set(patch);
}

function load() {
  var state = get();
  if (!state.api) return;
  var key = state.year + "|" + state.basis;
  var my = ++seq;
  set({ data: { loading: true, payload: state.data.payload, error: "", key: state.data.key } });
  C.call(state.api, "salary.stats", { year: state.year, basis: state.basis })
    .then(function (payload) {
      if (my !== seq) return;
      set({ data: { loading: false, payload: payload, error: "", key: key } });
    })
    .catch(function (e) {
      if (my !== seq) return;
      set({ data: { loading: false, payload: null, error: C.errText(e), key: "" } });
    });
}

function ensure(api, props) {
  var state = get();
  if (state.api !== api || state.seedKey !== seedKeyOf(props)) {
    panels.closeAll();
    bus.set(seed(api, props));
    state = get();
  }
  if (state.loaded) return;
  set({ loaded: true });
  load();
}

function refresh() {
  load();
}

function clearHovers() {
  set({ hover: null, socialHover: null, yearHover: null, quarterHover: null, yoyHover: null });
}

function setYear(year) {
  set({ year: year });
  clearHovers();
  load();
}

function setBasis(basis) {
  set({ basis: basis });
  clearHovers();
  load();
}

function setAmount(amount) {
  set({ amount: amount });
}

function setMetric(metric) {
  set({ metric: metric });
}

function toggle(key, series, prop) {
  set(function (state) {
    var current = state[prop];
    var next = {};
    series.forEach(function (item) { next[item.key] = current[item.key] !== false; });
    next[key] = !next[key];
    var patch = {};
    patch[prop] = next;
    return patch;
  });
}

/** 悬停：year / quarter / yoy 存行下标，month 与 social 存月份号。 */
function setHover(value, which) {
  var key = which === "social" ? "socialHover"
    : which === "year" ? "yearHover"
      : which === "quarter" ? "quarterHover"
        : which === "yoy" ? "yoyHover"
          : "hover";
  var patch = {};
  patch[key] = value;
  set(patch);
}

/** 窄档首次进入时只留实发/应发两条线；用户手动开关过就不再改。 */
function autoNarrowLines(props) {
  if (props.initialVisible) return;
  set(function (state) {
    if (state.autoNarrow) return {};
    return {
      autoNarrow: true,
      visible: { netPay: true, grossPay: true, basePay: false, performancePay: false, allowance: false, performanceBonus: false },
    };
  });
}

function reset() {
  seq = 0;
  panels.closeAll();
  bus.set(seed(null, null));
}

module.exports = {
  bus: bus,
  panels: panels,
  get: get,
  set: set,
  ensure: ensure,
  refresh: refresh,
  setYear: setYear,
  setBasis: setBasis,
  setAmount: setAmount,
  setMetric: setMetric,
  toggle: toggle,
  setHover: setHover,
  autoNarrowLines: autoNarrowLines,
  reset: reset,
};
