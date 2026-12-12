"use strict";
/**
 * 统计页的模块级状态：时间范围、自定义区间、难度口径、最近维度、节点范围与当前报表。
 *
 * wide/mid/compact/narrow 四个形态壳共用这一份（学 salary/views/stats/store.cjs）；
 * 换壳重挂不重发 tasks.statsReport，range / dimension / nodeId 等筛选也不会丢。
 * api 与 cfg 不进 state：cfg 每渲染现取（configClient.useConfig），api 变化在 ensure 里比较处理。
 */
var busLib = require("./bus.cjs");
var RANGES = ["7d", "30d", "90d", "365d", "all"];

function seed() {
  return {
    loaded: false,
    range: "30d",
    custom: null,
    dimension: "all",
    recentType: "publish",
    nodeId: "",
    data: null,
    error: "",
    loading: true,
    tree: null,
    treeFail: false,
    lastArgsKey: "",
  };
}

var bus = busLib.create(seed());
var runtime = { api: null, seq: 0 };

function get() { return bus.get(); }

function set(patch) {
  if (patch && typeof patch === "object" && Object.keys(patch).length === 0) return;
  bus.set(patch);
}

/** 请求参数指纹：store 里没有 cfg 派生的 top/limits，由调用方传 argsKey 区分。 */
function reportArgs(st) {
  var customFrom = st.custom && st.custom.from ? st.custom.from : "";
  var customTo = st.custom && st.custom.to ? st.custom.to : "";
  var customOk = !!(customFrom && customTo && customFrom <= customTo);
  var args = { dimension: st.dimension };
  if (st.nodeId) args.nodeId = st.nodeId;
  if (customOk) { args.from = customFrom; args.to = customTo; } else { args.range = st.range; }
  return { args: args, customOk: customOk, customFrom: customFrom, customTo: customTo };
}

/** 拉一次 statsReport。extra 携带 cfg 派生参数；sameKey 时视为「补拉」保留旧数据静默刷新。 */
function load(api, extra, silent) {
  if (!api) return Promise.resolve();
  var st = get();
  var prepared = reportArgs(st);
  if ((prepared.customFrom || prepared.customTo) && !prepared.customOk) {
    // 起止日期只填了一半或顺序颠倒时先不发请求，保留上一份结果，避免闪回预设范围；
    // 但要清掉可能挂在途中的 loading，否则骨架屏会一直转。
    set({ loading: false });
    return Promise.resolve();
  }
  var args = Object.assign({}, prepared.args, extra || {});
  var key = JSON.stringify(args);
  var my = ++runtime.seq;
  void st.lastArgsKey;
  if (!silent) set({ loading: true });
  return Promise.resolve(api.call("tasks.statsReport", args))
    .then(function (r) { return r && r.result !== undefined ? r.result : r; })
    .then(function (d) {
      if (my !== runtime.seq) return;
      set({ data: d, error: "", loading: false, lastArgsKey: key });
    })
    .catch(function (e) {
      if (my !== runtime.seq) return;
      set({ error: String((e && e.message) || e || "load failed"), loading: false });
    })
    .then(undefined, function () { /* load 自身不抛 */ });
}

/** 壳挂载时调用：api 变化才重置总线；已取过数就不重发（切壳重挂零请求），仅在从未成功过时补拉。 */
function ensure(api, extra) {
  if (runtime.api !== api) {
    runtime.api = api;
    runtime.seq = 0;
    // cfg 里的默认时间范围只作首挂初值；已有状态（换壳重挂）保留用户当前选择。
    var next = seed();
    if (extra && extra.range && RANGES.indexOf(extra.range) >= 0) next.range = extra.range;
    bus.set(next);
    load(api, extra, true);
    return;
  }
  var st = get();
  if (!st.loaded) set({ loaded: true });
  if (!st.data && !st.loading) load(api, extra, true);
}

/** 事件订阅触发的静默刷新：总是真发请求，不走「同键跳过」。 */
function refresh(api, extra) {
  if (!api) return;
  load(api, extra, true);
}

/** 会改变取数参数的 setter：改完立即重取（沿用既有 body 的行为）。 */
function setRange(api, value, extra) { set({ range: value, custom: null }); load(api, extra); }
function setCustom(api, next, extra) { set({ custom: next }); load(api, extra); }
function setDimension(api, value, extra) { set({ dimension: value }); load(api, extra); }
function setNodeId(api, value, extra) { set({ nodeId: value }); load(api, extra); }

/** 纯前端切换、不触发重取的 setter。 */
function setRecentType(value) { set({ recentType: value }); }

function reset() {
  runtime.api = null;
  runtime.seq = 0;
  bus.set(seed());
}

module.exports = {
  bus: bus,
  useSnapshot: busLib.useSnapshot,
  get: get,
  set: set,
  ensure: ensure,
  refresh: refresh,
  load: load,
  reportArgs: reportArgs,
  setRange: setRange,
  setCustom: setCustom,
  setDimension: setDimension,
  setNodeId: setNodeId,
  setRecentType: setRecentType,
  reset: reset,
};
