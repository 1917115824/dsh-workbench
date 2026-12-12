"use strict";
/**
 * 跨形态壳共享状态的最小实现。
 *
 * 形态变体是「一个尺寸段一个独立壳」，换档时宿主会卸载旧壳、挂载新壳；如果年份、筛选、
 * 选中记录、滚动位置还留在壳内的 React.useState 里，换一次档就会丢一次。这里把这份状态
 * 放到模块级 store，壳只订阅、不拥有：
 *
 * - 计数变化才通知，壳重渲染；
 * - set 接受补丁对象或函数，避免闭包拿到旧值；
 * - 不碰 DOM，脚本渲染测试可以直接驱动。
 */
function create(initial) {
  var state = initial;
  var listeners = [];

  function get() {
    return state;
  }

  function set(patch) {
    // 函数式补丁也只返回差异；这里统一合并，避免把整份 state 覆盖成补丁本身。
    var next = typeof patch === "function" ? Object.assign({}, state, patch(state)) : Object.assign({}, state, patch);
    if (next === state) return;
    state = next;
    var list = listeners.slice();
    for (var i = 0; i < list.length; i += 1) {
      try {
        list[i]();
      } catch (error) {
        if (typeof console !== "undefined") console.error("[salary-store] 订阅者抛错", error);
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

/** 组件订阅：store 变一次，壳重渲染一次；卸载时退订。 */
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
