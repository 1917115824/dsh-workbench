"use strict";
/**
 * 跨壳共享状态槽（模块级存储）。
 *
 * 形态变体是「一个尺寸段一个独立壳」：宿主换档时会卸载旧壳、挂载新壳。数据请求、选中项、
 * 搜索词、抽屉栈这些状态如果活在某一个壳里，换档就会重发请求、丢选中
 * （见 docs/specs/63-多端适配概念手册.md §2.5「状态必须在壳之上」）。
 *
 * 这里把状态放到壳之上：按宿主的 api 句柄分桶，一个宿主实例一桶。api 句柄在整个应用生命周期内
 * 是同一个对象（packages/shell/client/client.src.cjs 的 apiFor 有缓存），换档只换渲染树，
 * 桶里的状态原样保留；单测各自造一份 api 对象，天然互不串味。
 */

var buckets = typeof WeakMap === "function" ? new WeakMap() : null;

/** 退化成一次性槽（宿主桩没给 api 时用）：不共享，但也不抛错。 */
function looseSlot() {
  return { value: {}, version: 0, bump: null };
}

/**
 * 取本视图的状态槽；第一个参数是宿主的 api 句柄。
 * @param {*} api 宿主 api 句柄（稳定对象）
 * @param {string} key 视图自己的稳定 key，避免同一插件内多个视图互相覆盖
 * @param {() => object} init 首次创建时的初始状态
 */
function slot(api, key, init) {
  if (!buckets || !api || (typeof api !== "object" && typeof api !== "function")) return looseSlot();
  var bucket = buckets.get(api);
  if (!bucket) {
    bucket = {};
    buckets.set(api, bucket);
  }
  if (!bucket[key]) {
    var fresh = looseSlot();
    fresh.value = typeof init === "function" ? init() : {};
    bucket[key] = fresh;
  }
  return bucket[key];
}

function read(state) {
  return state.value;
}

/**
 * 写入状态：接受新对象或「旧值 → 新对象」的更新函数。
 * 对象按浅合并处理，写完版本号 +1 并让当前挂载的壳重绘。
 */
function write(state, patch) {
  var next = typeof patch === "function" ? patch(state.value) : patch;
  if (next && typeof next === "object" && !Array.isArray(next)) {
    state.value = Object.assign({}, state.value, next);
  } else {
    state.value = next;
  }
  state.version += 1;
  if (typeof state.bump === "function") state.bump(state.version);
  return state.value;
}

/**
 * 在壳里绑定状态槽：返回当前快照，并把「让当前壳重绘」的入口登记到槽上。
 * 同一时刻只有一个壳挂载，所以槽上只留最新的 setter。
 */
function use(React, state) {
  var pair = React.useState(state.version);
  state.bump = pair[1];
  return state.value;
}


/**
 * 滚动位置也活在壳之上：宿主换变体是卸载 + 挂载，内层滚动叶子会重建，
 * 所以把偏移记在不参与渲染的请求台账上（写它不触发重绘），新的壳挂载后按它回位。
 * 滚轮事件从内层叶子冒泡到壳根，按命中的叶子类名记偏移，回位时找同一个叶子。
 */
var SCROLL_LEAVES = ".wbv-table-wrap,.wbv-cards,.wbv-list-body,.wbv-body";

function scrollLeaf(host) {
  return host && host.querySelector ? host.querySelector(SCROLL_LEAVES) : null;
}

function scrollProps(React, ledger) {
  var ref = React.useRef(null);
  React.useEffect(function () {
    var leaf = scrollLeaf(ref.current);
    if (leaf && ledger && ledger.scrollTop) leaf.scrollTop = ledger.scrollTop;
  }, []);
  return {
    ref: ref,
    onScroll: function (e) {
      var host = ref.current;
      var leaf = scrollLeaf(host);
      var target = (e && e.target) || leaf;
      if (!leaf || !target || target !== leaf) return;
      ledger.scrollTop = leaf.scrollTop || 0;
    },
  };
}

module.exports = { slot: slot, read: read, write: write, use: use, scrollProps: scrollProps };
