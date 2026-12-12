"use strict";
/**
 * 工具清单模型：分组、搜索、选中工具与执行通道。壳只读这份模型，
 * 结构差异（清单页 / 工具页、单列 / 两列、rail / 主区）全部由变体组件自己决定，
 * 模型里没有任何宽度判断。
 */
var React = require("react");
var i18n = require("../../ui/i18n.cjs");
var registry = require("../../units/registry.cjs");
var session = require("../../ui/session.cjs");

var GROUPS = [
  { id: "json", labelKey: "groupJson" },
  { id: "enc", labelKey: "groupEnc" },
  { id: "crypto", labelKey: "groupCrypto" },
  { id: "time", labelKey: "groupTime" },
];

// 只有这三个工具是「按一下才算」，其余 7 个输入即算、结果实时跟着输入变，
// 没有独立的执行时刻，所以工具页底条只为它们出现执行按钮。
var RUN_TOOLS = { bcrypt: true, rsa: true, pwd: true };

function unitById(id) {
  for (var i = 0; i < registry.length; i += 1) {
    if (registry[i].id === id) return registry[i];
  }
  return null;
}

function titleOf(T, unit) {
  return T[unit.titleKey] || unit.id;
}

function descOf(T, unit) {
  return T[unit.descKey] || "";
}

/** 过滤：搜索命中工具名、一句用途或英文 id。 */
function matchUnit(T, unit, keyword) {
  if (!keyword) return true;
  var haystack = (titleOf(T, unit) + " " + descOf(T, unit) + " " + unit.id).toLowerCase();
  return haystack.indexOf(keyword) >= 0;
}

function buildModel(props) {
  var lang = props.lang || "zh";
  var T = i18n.pick(lang);
  var state = session.snapshot();
  var toolId = unitById(state.toolId) ? state.toolId : registry[0].id;
  var tool = unitById(toolId);
  var keyword = String(state.query || "").trim().toLowerCase();
  var groups = [];
  var total = 0;
  GROUPS.forEach(function (group) {
    var items = registry.filter(function (unit) {
      return unit.group === group.id && matchUnit(T, unit, keyword);
    });
    if (!items.length) return;
    total += items.length;
    groups.push({ key: group.id, title: T[group.labelKey] || group.id, count: items.length, items: items });
  });
  var runner = session.runnerOf(toolId);
  return {
    lang: lang,
    T: T,
    toolId: toolId,
    tool: tool,
    // 清单型壳（≤759）用 onList 区分「清单页」与「工具页」；双栏型壳一直是工具页。
    onList: !state.toolId,
    query: state.query || "",
    groups: groups,
    total: total,
    canRun: !!RUN_TOOLS[toolId],
    runLabel: (runner && runner.label) || T.run,
    status: session.statusOf(toolId),
    visited: state.visited,
    select: session.select,
    back: session.back,
    setQuery: session.setQuery,
    run: function () {
      session.runTool(toolId);
    },
  };
}

function useModel(props) {
  // 订阅会话：选工具、改搜索、执行状态变化都会让壳重渲染。
  session.useSession(React);
  return buildModel(props);
}

module.exports = {
  GROUPS: GROUPS,
  RUN_TOOLS: RUN_TOOLS,
  unitById: unitById,
  titleOf: titleOf,
  descOf: descOf,
  buildModel: buildModel,
  useModel: useModel,
};
