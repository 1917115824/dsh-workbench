"use strict";
/**
 * ≤759 的设置页：三段可折叠（概况 / 数据与同步 / 当前数据），展开态按 localStorage 记住。
 *
 * 只用共享 section-fold，不手写 <details>；错误与空态走 state-panel。
 */
var SP = require("../../../../lib/state-panel.cjs");
var SF = require("../../../../lib/section-fold.cjs");
var C = require("../../ui/common.cjs");
var I = require("../../ui/icons.cjs");

function kvRows(h, stats, lang) {
  var rows = [
    [lang === "en" ? "Version" : "数据版本", stats.version || "—"],
    [lang === "en" ? "Calendars" : "日历数", stats.calendars],
    [lang === "en" ? "Events" : "事件数", stats.events],
    [lang === "en" ? "Upcoming" : "待开始", stats.upcoming],
    [lang === "en" ? "Next 7 days" : "未来 7 天", stats.next7d],
  ];
  return h("dl", { className: "wbca-kv" }, rows.map(function (row) {
    return h("div", { key: row[0], style: { display: "contents" } }, [
      h("dt", { key: "k" }, row[0]),
      h("dd", { key: "v" }, row[1] === undefined || row[1] === null ? "—" : String(row[1])),
    ]);
  }));
}

var BOUNDARY = [
  "事件时间以 UTC 毫秒存储，界面按本机时区显示与切天。",
  "重复规则（RRULE）只存原文，不在客户端展开。",
  "日历删除是软删：事件保留，但不再出现在任何视图。",
  "单次查询上限 500 条，日程按「当前跨度前后各一周」取窗口。",
];

module.exports = function NarrowConfig(props) {
  var h = props.h;
  var React = props.React;
  var lang = props.lang;
  var api = props.api;
  var load = C.useLoad(React, api, "calendar.stats", {}, []);
  var Folds = SF.createSectionFold(React);
  var stats = load.data || {};

  var top = h("div", { className: "wbca-top" }, [
    h("div", { key: "t", className: "wbca-top-title" }, lang === "en" ? "Settings" : "设置"),
    h("button", { key: "r", type: "button", className: "wbca-iconbtn", "aria-label": lang === "en" ? "Refresh" : "刷新", onClick: load.refresh }, h(I.Icon, { h: h, name: "refresh-cw", size: 16 })),
  ]);

  var body;
  if (load.loading && !load.data) {
    body = h(SP.StatePanel, { h: h, React: React, kind: "skeleton", prefix: "wbca", label: lang === "en" ? "Loading" : "加载设置" });
  } else if (load.error && !load.data) {
    body = h(SP.StatePanel, { h: h, React: React, kind: "error", title: lang === "en" ? "Load failed" : "加载失败", description: String(load.error).slice(0, 40), onRetry: load.refresh });
  } else {
    body = h("div", { className: "wbca-config" }, [
      h(Folds.SectionFold, {
        key: "overview",
        h: h,
        id: "overview",
        title: lang === "en" ? "Overview" : "概况",
        strategy: "always",
        storageKey: "wbca-config",
      }, kvRows(h, stats, lang)),
      h(Folds.SectionFold, {
        key: "sync",
        h: h,
        id: "sync",
        title: lang === "en" ? "Data & sync" : "数据与同步",
        strategy: "never",
        storageKey: "wbca-config",
      }, h("ul", { className: "wbca-ul" }, BOUNDARY.map(function (line, index) {
        return h("li", { key: index }, line);
      }))),
      h(Folds.SectionFold, {
        key: "raw",
        h: h,
        id: "raw",
        title: lang === "en" ? "Raw" : "当前数据",
        strategy: "never",
        storageKey: "wbca-config",
      }, h(C.Json, { h: h, value: stats })),
    ]);
  }

  return h("div", { className: "wbca-shell", "data-shell": "config-narrow" }, [
    top,
    h("div", { key: "page", className: "wbca-page" }, [
      load.error && load.data ? h(C.Notice, { key: "e", h: h, kind: "error", text: String(load.error) }) : null,
      body,
    ]),
  ]);
};
