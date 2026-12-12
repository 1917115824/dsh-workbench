"use strict";
/**
 * 桌面兜底设置页：概况 / 数据与同步 / 当前数据三段平铺（窄档改用可折叠分段）。
 */
var C = require("../ui/common.cjs");
var I = require("../ui/icons.cjs");

var BOUNDARY = [
  "事件时间以 UTC 毫秒存储，界面按本机时区显示与切天。",
  "重复规则（RRULE）只存原文，不在客户端展开。",
  "日历删除是软删：事件保留，但不再出现在任何视图。",
  "单次查询上限 500 条，日程按「当前跨度前后各一周」取窗口。",
];

function kv(h, label, value) {
  return h("div", { key: label, className: "wbca-kv-row" }, [
    h("span", { key: "k", className: "wbca-kv-key" }, label),
    h("strong", { key: "v", className: "wbca-kv-val" }, value === undefined || value === null ? "—" : String(value)),
  ]);
}

module.exports = function DesktopConfig(props) {
  var h = props.h;
  var React = props.React;
  var lang = props.lang;
  var api = props.api;
  var load = C.useLoad(React, api, "calendar.stats", {}, []);
  var stats = load.data || {};

  return h("div", { className: "wbca-shell", "data-shell": "config-desktop" }, [
    h("div", { key: "top", className: "wbca-top" }, [
      h("div", { key: "t", className: "wbca-top-title" }, lang === "en" ? "Settings" : "设置"),
      h("button", { key: "r", type: "button", className: "wbca-iconbtn", "aria-label": lang === "en" ? "Refresh" : "刷新", onClick: load.refresh }, h(I.Icon, { h: h, name: "refresh-cw", size: 16 })),
    ]),
    h("div", { key: "page", className: "wbca-page" }, [
      load.error ? h(C.Notice, { key: "e", h: h, kind: "error", text: String(load.error) }) : null,
      h("div", { key: "s", className: "wbca-config" }, [
        h("section", { key: "overview", className: "wbca-config-sec" }, [
          h("h3", { key: "h" }, lang === "en" ? "Overview" : "概况"),
          kv(h, lang === "en" ? "Version" : "数据版本", stats.version),
          kv(h, lang === "en" ? "Calendars" : "日历数", stats.calendars),
          kv(h, lang === "en" ? "Events" : "事件数", stats.events),
          kv(h, lang === "en" ? "Upcoming" : "待开始", stats.upcoming),
          kv(h, lang === "en" ? "Next 7 days" : "未来 7 天", stats.next7d),
        ]),
        h("section", { key: "sync", className: "wbca-config-sec" }, [
          h("h3", { key: "h" }, lang === "en" ? "Data & sync" : "数据与同步"),
          h("ul", { key: "u", className: "wbca-ul" }, BOUNDARY.map(function (line, index) {
            return h("li", { key: index }, line);
          })),
        ]),
        h("section", { key: "raw", className: "wbca-config-sec" }, [
          h("h3", { key: "h" }, lang === "en" ? "Raw" : "当前数据"),
          h(C.Json, { key: "j", h: h, value: stats }),
        ]),
      ]),
    ]),
  ]);
};
