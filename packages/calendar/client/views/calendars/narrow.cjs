"use strict";
/**
 * ≤759 的日历页：卡片列表 + 状态面板 + bottom 面板新建/重命名/删除确认。
 *
 * 源健康与同步状态用共享 state-panel 表达；配置项不在这里，避免把设置塞进列表页。
 */
var panelHost = require("../../../../lib/panel-host.cjs");
var PS = require("../../../../lib/panel-host.cjs");
var CL = require("../../../../lib/card-list.cjs");
var SP = require("../../../../lib/state-panel.cjs");
var C = require("../../ui/common.cjs");
var I = require("../../ui/icons.cjs");

var panels = panelHost.createStore();

function CalFormPanel(props) {
  var ctx = props.ctx;
  var h = ctx.h;
  var React = ctx.React;
  var lang = ctx.lang;
  var cal = props.calendar || {};
  var nameS = React.useState(cal.name || "");
  var name = nameS[0];
  var setName = nameS[1];
  var colorS = React.useState(cal.color || "");
  var color = colorS[0];
  var setColor = colorS[1];
  var tzS = React.useState(cal.tz || "Asia/Shanghai");
  var tz = tzS[0];
  var setTz = tzS[1];
  var errS = React.useState("");
  var err = errS[0];
  var setErr = errS[1];

  function submit() {
    if (!String(name).trim()) {
      setErr(lang === "en" ? "Name is required" : "请填写名称");
      return;
    }
    var payload = { name: String(name).trim(), color: color, tz: tz };
    var job = cal.id
      ? C.call(ctx.api, "calendar.calendarUpdate", Object.assign({ id: cal.id }, payload))
      : C.call(ctx.api, "calendar.calendarCreate", payload);
    job
      .then(function () {
        props.onDone();
        props.close();
      })
      .catch(function (e) {
        setErr(String((e && e.message) || e));
      });
  }

  return h("div", { className: "wbca-form" }, [
    h("label", { key: "name", className: "wbca-field" }, [
      h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Name" : "名称"),
      h("input", { key: "i", className: "wbca-input", value: name, autoFocus: true, onChange: function (e) { setName(e.target.value); } }),
    ]),
    h("label", { key: "color", className: "wbca-field" }, [
      h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Color" : "颜色（如 #11a89b）"),
      h("input", { key: "i", className: "wbca-input", value: color, placeholder: "#11a89b", onChange: function (e) { setColor(e.target.value); } }),
    ]),
    h("label", { key: "tz", className: "wbca-field" }, [
      h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Time zone" : "时区"),
      h("input", { key: "i", className: "wbca-input", value: tz, onChange: function (e) { setTz(e.target.value); } }),
    ]),
    err ? h("div", { key: "err", className: "wbca-form-error", role: "alert" }, err) : null,
    h("div", { key: "acts", className: "wbca-detail-actions" }, [
      h("button", { key: "ok", type: "button", className: "wbca-btn", onClick: submit }, cal.id ? (lang === "en" ? "Save" : "保存") : lang === "en" ? "Create" : "创建"),
      h("button", { key: "no", type: "button", className: "wbca-btn", onClick: function () { props.close(); } }, lang === "en" ? "Cancel" : "取消"),
    ]),
  ]);
}

function openForm(ctx, calendar, onDone) {
  var h = ctx.h;
  panels.push({
    id: calendar && calendar.id ? "cal-edit-" + calendar.id : "cal-create",
    kind: "bottom",
    height: "half",
    title: calendar && calendar.id ? (ctx.lang === "en" ? "Rename calendar" : "编辑日历") : ctx.lang === "en" ? "New calendar" : "新建日历",
    render: function (api) {
      return h(CalFormPanel, { ctx: ctx, calendar: calendar, onDone: onDone, close: api.close });
    },
  });
}

function openDelete(ctx, calendar, onDone) {
  var h = ctx.h;
  var lang = ctx.lang;
  panels.push({
    id: "cal-del-" + calendar.id,
    kind: "dialog",
    title: lang === "en" ? "Delete calendar" : "删除日历",
    render: function (api) {
      return h("div", { className: "wbca-detail" }, [
        h("div", { key: "q" }, lang === "en"
          ? "Delete “" + (calendar.name || "") + "”? Its events stay but are hidden."
          : "删除「" + (calendar.name || "") + "」？其中事件会保留但不再显示。"),
        h("div", { key: "a", className: "wbca-detail-actions" }, [
          h("button", { key: "ok", type: "button", className: "wbca-btn", onClick: function () {
            C.call(ctx.api, "calendar.calendarDelete", { id: calendar.id })
              .then(function () { onDone(); api.close(); })
              .catch(function () { api.close(); });
          } }, lang === "en" ? "Delete" : "删除"),
          h("button", { key: "no", type: "button", className: "wbca-btn", onClick: function () { api.close(); } }, lang === "en" ? "Cancel" : "取消"),
        ]),
      ]);
    },
  });
}

module.exports = function NarrowCalendars(props) {
  var h = props.h;
  var React = props.React;
  var lang = props.lang;
  var api = props.api;
  var load = C.useLoad(React, api, "calendar.calendarList", {}, []);
  var stats = C.useLoad(React, api, "calendar.stats", {}, []);
  var items = (load.data && load.data.items) || [];
  var ctx = { h: h, React: React, C: C, api: api, lang: lang };

  function refresh() {
    load.refresh();
    stats.refresh();
  }

  var top = h("div", { className: "wbca-top" }, [
    h("div", { key: "t", className: "wbca-top-title" }, lang === "en" ? "Calendars" : "日历"),
    h("button", { key: "r", type: "button", className: "wbca-iconbtn", "aria-label": lang === "en" ? "Refresh" : "刷新", onClick: refresh }, h(I.Icon, { h: h, name: "refresh-cw", size: 16 })),
    h("button", { key: "add", type: "button", className: "wbca-iconbtn", "data-primary": "1", onClick: function () { openForm(ctx, null, refresh); } }, h(I.Icon, { h: h, name: "plus", size: 18 }), h("span", null, lang === "en" ? "New" : "新建")),
  ]);

  var body;
  if (load.loading && !items.length) {
    body = h(SP.StatePanel, { h: h, React: React, kind: "skeleton", prefix: "wbca", label: lang === "en" ? "Loading calendars" : "加载日历" });
  } else if (load.error && !items.length) {
    body = h(SP.StatePanel, { h: h, React: React, kind: "error", title: lang === "en" ? "Load failed" : "加载失败", description: String(load.error).slice(0, 40), onRetry: refresh });
  } else if (!items.length) {
    body = h(SP.StatePanel, {
      h: h,
      React: React,
      kind: "empty",
      title: lang === "en" ? "No calendars" : "还没有日历",
      description: lang === "en" ? "Create one to start adding events." : "建一个日历，就能开始加事件了",
      actionLabel: lang === "en" ? "New" : "新建",
      onAction: function () { openForm(ctx, null, refresh); },
    });
  } else {
    var overall = (stats.data && stats.data.calendars) || items.length;
    body = h(CL.CardList, {
      h: h,
      React: React,
      items: items,
      density: "D2",
      keyOf: function (cal) { return cal.id; },
      footnote: (lang === "en" ? "Calendars: " : "共 ") + overall + (lang === "en" ? "" : " 个日历"),
      onItemClick: function (cal) { openForm(ctx, cal, refresh); },
      renderItem: function (cal) {
        return h(CL.Card, {
          h: h,
          title: cal.name || cal.id,
          meta: [cal.tz || "Asia/Shanghai", (lang === "en" ? "ID " : "编号 ") + cal.id],
          body: cal.color ? h("span", { className: "wbca-cal-swatch", style: { background: cal.color } }) : null,
          actions: [
            h("button", { key: "edit", type: "button", className: "wbca-btn", onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); openForm(ctx, cal, refresh); } }, lang === "en" ? "Edit" : "编辑"),
            h("button", { key: "del", type: "button", className: "wbca-btn", onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); openDelete(ctx, cal, refresh); } }, lang === "en" ? "Delete" : "删除"),
          ],
        });
      },
    });
  }

  return h(PS.PanelHost, { h: h, React: React, store: panels }, [
    h("div", { key: "shell", className: "wbca-shell", "data-shell": "calendars-narrow" }, [
      top,
      h("div", { key: "page", className: "wbca-page" }, [load.error && items.length ? h(C.Notice, { key: "err", h: h, kind: "error", text: String(load.error) }) : null, body]),
    ]),
  ]);
};
