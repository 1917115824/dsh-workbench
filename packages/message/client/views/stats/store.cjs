"use strict";

/**
 * 统计视图的状态层：数据、口径（days）、加载与错误都放在这里，壳只是渲染。
 *
 * 按 api 做弱引用缓存，所以 ≤519 / 520–759 / 760–899 / ≥900 之间来回切壳时，
 * 口径与已取到的数据都还在，不会每换一次壳就重发一遍 message.stats。
 */

var PS = require("../../../../lib/panel-host.cjs");

var byApi = new WeakMap();
var detached = null;

function unwrap(res) {
  return res && res.result !== undefined ? res.result : res;
}

function createStore(api) {
  var st = {
    api: api,
    days: 14,
    data: null,
    loading: false,
    error: "",
    seq: 0,
    panels: PS.createStore(),
    listeners: [],
  };

  function emit() {
    st.listeners.slice().forEach(function (fn) {
      try { fn(); } catch (err) { /* 单个订阅者抛错不拖垮整屏 */ }
    });
  }

  function load(days) {
    var target = Number(days) > 0 ? Number(days) : st.days;
    st.days = target;
    var seq = (st.seq += 1);
    st.loading = true;
    st.error = "";
    emit();
    return Promise.resolve()
      .then(function () { return api.call("message.stats", { days: target }); })
      .then(function (res) {
        if (seq !== st.seq) return null;
        st.data = unwrap(res) || null;
        st.loading = false;
        emit();
        return st.data;
      })
      .catch(function (err) {
        if (seq !== st.seq) return null;
        st.loading = false;
        st.error = (err && err.message) || String(err || "stats failed");
        emit();
        return null;
      });
  }

  var actions = {
    load: load,
    refresh: function () { return load(st.days); },
    setDays: function (days) { return load(days); },
  };

  return {
    st: st,
    actions: actions,
    subscribe: function (fn) {
      st.listeners.push(fn);
      return function () {
        var i = st.listeners.indexOf(fn);
        if (i >= 0) st.listeners.splice(i, 1);
      };
    },
    ensure: function () {
      if (!st.data && !st.loading && !st.error) load(st.days);
    },
    dispose: function () { st.listeners.length = 0; },
  };
}

function storeFor(api) {
  if (!api) {
    if (!detached) detached = createStore({ call: function () { return Promise.resolve({}); } });
    return detached;
  }
  var store = byApi.get(api);
  if (!store) {
    store = createStore(api);
    byApi.set(api, store);
  }
  return store;
}

function useStats(props) {
  var React = require("react");
  var api = props.api;
  var store = storeFor(api);
  var st = store.st;
  var setTick = React.useState(0)[1];
  React.useEffect(function () { return store.subscribe(function () { setTick(function (n) { return n + 1; }); }); }, []);
  React.useEffect(function () {
    store.ensure();
  }, [api]);
  var t = props.t || {};
  return {
    h: React.createElement,
    React: React,
    api: api,
    lang: props.lang,
    t: t,
    Icon: props.Icon,
    st: st,
    panels: st.panels,
    actions: store.actions,
    data: st.data,
    days: st.days,
    loading: !!st.loading && !st.data,
    busy: !!st.loading,
    error: st.error,
  };
}

module.exports = { useStats: useStats, storeFor: storeFor, unwrap: unwrap };
