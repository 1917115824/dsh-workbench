"use strict";
/**
 * 跨形态壳共享状态的最小实现（与 salary 同构，插件内各留一份，避免跨插件依赖）。
 *
 * 形态变体是「一个尺寸段一个独立壳」，换档时宿主卸载旧壳、挂载新壳；选中日期、跨度、
 * 滚动位置、展开态如果留在壳内的 useState 里，换一次档就全丢。这里放到模块级 store，
 * 壳只订阅、不拥有。
 */
function create(initial) {
  var state = initial;
  var listeners = [];

  function get() {
    return state;
  }

  function set(patch) {
    var next = typeof patch === "function" ? Object.assign({}, state, patch(state)) : Object.assign({}, state, patch);
    if (next === state) return;
    state = next;
    var list = listeners.slice();
    for (var i = 0; i < list.length; i += 1) {
      try {
        list[i]();
      } catch (error) {
        if (typeof console !== "undefined") console.error("[calendar-store] 订阅者抛错", error);
      }
    }
  }

  function subscribe(fn) {
    listeners.push(fn);
    return function () {
      var index = listeners.indexOf(fn);
      if (index >= 0) listeners.splice(index, 1);
    };
  }

  return { get: get, set: set, subscribe: subscribe };
}

/** 组件订阅：store 变一次，壳（或面板）重渲染一次；卸载时退订。 */
function useSnapshot(React, store) {
  var pair = React.useState(0);
  var bump = pair[1];
  React.useEffect(function () {
    return store.subscribe(function () {
      bump(function (n) {
        return n + 1;
      });
    });
  }, []);
  return store.get();
}

module.exports = { create: create, useSnapshot: useSnapshot };
