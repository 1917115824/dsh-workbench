// 标签统计页的轻量状态总线：壳与正文重挂时共享同一份状态。
// 写法与 tasks 的 stats/bus.cjs 对齐（同一套语义），订阅者抛错只打日志、不影响其它订阅者。
"use strict";

function create(initial) {
  var state = initial;
  var listeners = [];
  return {
    get: function () {
      return state;
    },
    set: function (patch) {
      var next = typeof patch === "function" ? patch(state) : Object.assign({}, state, patch);
      if (next === state) return state;
      state = next;
      listeners.slice().forEach(function (fn) {
        try {
          fn(state);
        } catch (e) {
          console.error("[tags-stats-store] 订阅者抛错", e);
        }
      });
      return state;
    },
    subscribe: function (fn) {
      if (typeof fn !== "function") return function () {};
      listeners.push(fn);
      return function () {
        var i = listeners.indexOf(fn);
        if (i >= 0) listeners.splice(i, 1);
      };
    },
  };
}

// React 侧只关心「状态变了」，具体字段由组件自己从 get() 读，避免每次展开整份状态。
function useSnapshot(React, bus) {
  var pair = React.useState(0);
  var bump = pair[1];
  React.useEffect(function () {
    return bus.subscribe(function () {
      bump(function (n) {
        return n + 1;
      });
    });
  }, [bus]);
  return bus.get();
}

module.exports = { create: create, useSnapshot: useSnapshot };
