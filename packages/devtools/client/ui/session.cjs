"use strict";
/**
 * devtools 会话层：选中工具、清单搜索、参数草稿、执行结果与执行通道都放在
 * 模块级存储里，壳只负责读。这样换壳（变体组件互换、整棵树重挂）之后
 * 草稿、结果与访问过的工具都还在，不会把用户刚输入的内容清掉。
 *
 * 这里不做任何宽度判断：档位由宿主解析出的 variant 决定，壳各自读自己那份。
 * 执行中的结果也写回这里，所以即使壳在执行途中被换掉，计算完成后回来仍能看到结果。
 */

var STATE = {
  toolId: null,
  query: "",
  // 键 → 值：参数草稿、执行结果、执行中标记与错误文案，键形如 "bcrypt.text"。
  values: Object.create(null),
  // 工具 id → 该工具注册的执行函数（单元渲染时写入，底条按钮调用）。
  runners: Object.create(null),
  // 工具 id → 最近一次访问时间戳，用来决定哪些单元的实例要常驻。
  visited: Object.create(null),
  // 工具 id → 执行状态 { state, title, description } ，null 表示无状态。
  statuses: Object.create(null),
};

var listeners = [];

function snapshot() {
  return STATE;
}

function notify() {
  listeners.slice().forEach(function (fn) {
    if (typeof fn === "function") fn();
  });
}

function subscribe(fn) {
  listeners.push(fn);
  return function () {
    var index = listeners.indexOf(fn);
    if (index >= 0) listeners.splice(index, 1);
  };
}

function set(patch) {
  if (!patch) return STATE;
  Object.keys(patch).forEach(function (key) {
    STATE[key] = patch[key];
  });
  notify();
  return STATE;
}

function read(key, initial) {
  return key in STATE.values ? STATE.values[key] : initial;
}

function write(key, value) {
  STATE.values[key] = value;
  return value;
}

/** 选中工具：清单页 → 工具页；壳自己决定这两个平面怎么摆。 */
function select(id) {
  if (!id) return;
  STATE.toolId = id;
  STATE.visited[id] = Date.now();
  notify();
}

/** 回到清单（只有清单型壳才用得到）。 */
function back() {
  STATE.toolId = null;
  notify();
}

function setQuery(query) {
  STATE.query = String(query || "");
  notify();
}

/** 单元渲染时注册自己的执行入口与按钮文案，底条按钮直接调用它。 */
function setRunner(id, run, label) {
  STATE.runners[id] = { run: run, label: label };
}

function runnerOf(id) {
  return STATE.runners[id] || null;
}

function runTool(id) {
  var runner = STATE.runners[id];
  if (!runner || typeof runner.run !== "function") return false;
  runner.run();
  return true;
}

function setStatus(id, status) {
  STATE.statuses[id] = status || null;
  notify();
}

function statusOf(id) {
  return STATE.statuses[id] || null;
}

/**
 * 组件里的「持久 useState」：真源在会话里，组件只是镜像。
 * 换壳重挂时初值直接读到上一份草稿/结果；执行中换壳时旧实例写回会话、
 * 新实例订阅会话后跟上，所以既不会丢结果，也不会把草稿清空。
 */
function useStored(React, key, initial) {
  var pair = React.useState(read(key, initial));
  var value = pair[0];
  var setValue = pair[1];
  if (!(key in STATE.values)) write(key, value);
  React.useEffect(function () {
    return subscribe(function () {
      var next = read(key, value);
      if (next !== value) setValue(next);
    });
  }, [key]);
  return [
    value,
    function (next) {
      var resolved = typeof next === "function" ? next(read(key, value)) : next;
      write(key, resolved);
      setValue(resolved);
      notify();
    },
  ];
}

/** 壳订阅会话变化：选工具、改搜索、执行状态变化都会让壳重渲染。 */
function useSession(React) {
  var tick = React.useState(0);
  var bump = tick[1];
  React.useEffect(function () {
    return subscribe(function () {
      bump(function (value) {
        return value + 1;
      });
    });
  }, []);
  return STATE;
}

module.exports = {
  snapshot: snapshot,
  subscribe: subscribe,
  set: set,
  read: read,
  write: write,
  select: select,
  back: back,
  setQuery: setQuery,
  setRunner: setRunner,
  runnerOf: runnerOf,
  runTool: runTool,
  setStatus: setStatus,
  statusOf: statusOf,
  useStored: useStored,
  useSession: useSession,
};
