"use strict";
/**
 * 桌面兜底（≥900）：按日分组的 14 天日程 + 页内新建表单。
 *
 * 不声明 display，只作为宽档之外的兜底；取数与面板仍走共享 store，
 * 所以从窄屏拉宽到桌面时选中日、日历开关、窗口缓存都还在。
 */
var controller = require("./events/controller.cjs");
var frame = require("./events/frame.cjs");
var agenda = require("./events/agenda.cjs");
var panels = require("./events/panels.cjs");
var C = require("../ui/common.cjs");
var I = require("../ui/icons.cjs");
var F = require("../ui/format.cjs");

module.exports = function DesktopEvents(props) {
  var h = props.h;
  var React = props.React;
  var lang = props.lang;
  var ctrl = controller.useEvents(React, props);
  var st = ctrl.state;
  var ctx = { h: h, React: React, C: C, api: props.api, lang: lang, ctrl: ctrl };

  var openS = React.useState(false);
  var open = openS[0];
  var setOpen = openS[1];
  var titleS = React.useState("");
  var title = titleS[0];
  var setTitle = titleS[1];
  var startS = React.useState("");
  var start = startS[0];
  var setStart = startS[1];
  var locS = React.useState("");
  var loc = locS[0];
  var setLoc = locS[1];
  var errS = React.useState("");
  var err = errS[0];
  var setErr = errS[1];

  function begin() {
    setOpen(true);
    setStart(F.toLocalInput(F.atTime(st.anchor, 10)));
    setErr("");
  }

  function submit() {
    var startTs = F.fromLocalInput(start);
    if (!String(title).trim() || !isFinite(startTs)) {
      setErr(lang === "en" ? "Title and a valid time are required" : "请填写标题与合法时间");
      return;
    }
    ctrl.actions
      .createEvent({ title: String(title).trim(), startAt: startTs, endAt: startTs + 3600000, location: loc })
      .then(function () {
        setOpen(false);
        setTitle("");
        setLoc("");
        setErr("");
      })
      .catch(function (e) {
        setErr(String((e && e.message) || e));
      });
  }

  var form = open
    ? h("div", { className: "wbca-form", key: "form" }, [
      h("label", { key: "t", className: "wbca-field" }, [
        h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Title" : "标题"),
        h("input", { key: "i", className: "wbca-input", value: title, autoFocus: true, onChange: function (e) { setTitle(e.target.value); } }),
      ]),
      h("div", { key: "row", className: "wbca-form-grid" }, [
        h("label", { key: "s", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Starts" : "开始"),
          h("input", { key: "i", className: "wbca-input", type: "datetime-local", value: start, onChange: function (e) { setStart(e.target.value); } }),
        ]),
        h("label", { key: "l", className: "wbca-field" }, [
          h("span", { key: "l2", className: "wbca-label" }, lang === "en" ? "Location" : "地点"),
          h("input", { key: "i", className: "wbca-input", value: loc, onChange: function (e) { setLoc(e.target.value); } }),
        ]),
      ]),
      err ? h("div", { key: "e", className: "wbca-form-error" }, err) : null,
      h("div", { key: "acts", className: "wbca-detail-actions" }, [
        h("button", { key: "ok", type: "button", className: "wbca-btn", onClick: submit }, lang === "en" ? "Add" : "添加"),
        h("button", { key: "no", type: "button", className: "wbca-btn", onClick: function () { setOpen(false); } }, lang === "en" ? "Cancel" : "取消"),
      ]),
    ])
    : null;

  var days = [];
  for (var i = -1; i <= 13; i += 1) days.push(F.addDays(F.todayKey(), i));
  var blocks = days.map(function (day) {
    var items = ctrl.eventsOn(day);
    if (!items.length && i < 0) return null;
    return h("div", { key: day, className: "wbca-dayblock" },
      h(agenda.DayAgenda, agenda.bind(ctx, {
        dayKey: day,
        events: items,
        showHead: true,
        density: "D2",
      })));
  }).filter(Boolean);

  var top = frame.TopBar({
    h: h,
    title: lang === "en" ? "Calendar" : "日程",
    sub: F.fmtWeekRange(st.anchor, lang),
    children: [
      h("button", { key: "cal", type: "button", className: "wbca-iconbtn", onClick: function () { panels.openCalendarPick(ctx); } }, h(I.Icon, { h: h, name: "calendar", size: 16 }), h("span", null, lang === "en" ? "Calendars" : "日历")),
      h("button", { key: "add", type: "button", className: "wbca-iconbtn", "data-primary": "1", onClick: open ? function () { setOpen(false); } : begin }, h(I.Icon, { h: h, name: open ? "chevron-left" : "plus", size: 16 }), h("span", null, open ? (lang === "en" ? "Back" : "收起") : lang === "en" ? "New" : "新建")),
    ],
  });

  return h(frame.Frame, {
    h: h,
    React: React,
    ctrl: ctrl,
    variant: "desktop",
    top: top,
    body: h("div", { className: "wbca-agenda" }, [form].concat(blocks)),
  });
};
