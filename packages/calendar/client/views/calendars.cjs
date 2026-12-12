"use strict";
/**
 * 桌面兜底日历页：列表 + 页内新建表单（窄档另有卡片/面板形态）。
 */
var C = require("../ui/common.cjs");
var I = require("../ui/icons.cjs");

module.exports = function DesktopCalendars(props) {
  var h = props.h;
  var React = props.React;
  var lang = props.lang;
  var api = props.api;
  var load = C.useLoad(React, api, "calendar.calendarList", {}, []);
  var stats = C.useLoad(React, api, "calendar.stats", {}, []);
  var items = (load.data && load.data.items) || [];
  var nameS = React.useState("");
  var name = nameS[0];
  var setName = nameS[1];
  var colorS = React.useState("");
  var color = colorS[0];
  var setColor = colorS[1];
  var errS = React.useState("");
  var err = errS[0];
  var setErr = errS[1];

  function refresh() {
    load.refresh();
    stats.refresh();
  }

  function add() {
    if (!String(name).trim()) {
      setErr(lang === "en" ? "Name is required" : "请填写名称");
      return;
    }
    C.call(api, "calendar.calendarCreate", { name: String(name).trim(), color: color })
      .then(function () {
        setName("");
        setColor("");
        setErr("");
        refresh();
      })
      .catch(function (e) {
        setErr(String((e && e.message) || e));
      });
  }

  function remove(cal) {
    C.call(api, "calendar.calendarDelete", { id: cal.id }).then(refresh).catch(function (e) {
      setErr(String((e && e.message) || e));
    });
  }

  return h("div", { className: "wbca-shell", "data-shell": "calendars-desktop" }, [
    h("div", { key: "top", className: "wbca-top" }, [
      h("div", { key: "t", className: "wbca-top-title" }, lang === "en" ? "Calendars" : "日历"),
      h("span", { key: "s", className: "wbca-top-sub" }, (stats.data && stats.data.events !== undefined ? stats.data.events : items.length) + (lang === "en" ? " events" : " 个事件")),
      h("button", { key: "r", type: "button", className: "wbca-iconbtn", onClick: refresh, "aria-label": lang === "en" ? "Refresh" : "刷新" }, h(I.Icon, { h: h, name: "refresh-cw", size: 16 })),
    ]),
    h("div", { key: "page", className: "wbca-page" }, [
      h("div", { key: "form", className: "wbca-form-grid" }, [
        h("input", { key: "n", className: "wbca-input", value: name, placeholder: lang === "en" ? "Calendar name" : "日历名称", onChange: function (e) { setName(e.target.value); } }),
        h("input", { key: "c", className: "wbca-input", value: color, placeholder: "#11a89b", onChange: function (e) { setColor(e.target.value); } }),
      ]),
      err ? h("div", { key: "err", className: "wbca-form-error" }, err) : null,
      h("div", { key: "acts", className: "wbca-detail-actions" }, [
        h("button", { key: "add", type: "button", className: "wbca-btn", onClick: add }, lang === "en" ? "Add calendar" : "添加日历"),
      ]),
      load.error ? h(C.Notice, { key: "err2", h: h, kind: "error", text: String(load.error) }) : null,
      h("div", { key: "list", className: "wbca-agenda" }, items.length
        ? items.map(function (cal) {
          return h("div", { key: cal.id, className: "wbca-cal-card" }, [
            cal.color ? h("span", { key: "s", className: "wbca-cal-swatch", style: { background: cal.color } }) : null,
            h("div", { key: "m", className: "wbca-cal-main" }, [
              h("div", { key: "n", className: "wbca-cal-name" }, cal.name || cal.id),
              h("div", { key: "t", className: "wbca-cal-meta" }, (cal.tz || "Asia/Shanghai") + " · " + cal.id),
            ]),
            h("div", { key: "a", className: "wbca-cal-acts" }, [
              h("button", { key: "del", type: "button", className: "wbca-btn", onClick: function () { remove(cal); } }, lang === "en" ? "Delete" : "删除"),
            ]),
          ]);
        })
        : h(C.Empty, { key: "none", h: h, text: lang === "en" ? "No calendars yet" : "还没有日历" })),
    ]),
  ]);
};
