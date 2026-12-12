"use strict";
/**
 * 事件相关的面板：详情（bottom）、快速新建（bottom）、完整编辑（full）、删除确认（dialog）、
 * 日历显示开关（bottom）。
 *
 * 详情 → 编辑用 `replace`，栈里仍只有一层：返回一定是回列表，而不是退回详情再退一层。
 * 写操作成功后的重取由 store 负责（只刷当前窗口），面板只关心「关掉自己」。
 */
var F = require("../../ui/format.cjs");
var I = require("../../ui/icons.cjs");
var SP = require("../../../../lib/state-panel.cjs");
var DS = require("../../../../lib/dropdown-select.cjs");

function calendarOptions(calendars, lang) {
  return (calendars || []).map(function (cal) {
    return { value: cal.id, label: cal.name || cal.id };
  });
}

function firstCalendarId(calendars) {
  return calendars && calendars.length ? calendars[0].id : "";
}

function detailRows(h, detail, event, calendar, lang) {
  var rows = [];
  rows.push(["时间", h("span", { key: "t" }, F.fmtDay(F.keyOf(event.startAt), lang) + " " + (event.allDay ? (lang === "en" ? "All day" : "全天") : F.fmtTime(event.startAt, lang) + (event.endAt > event.startAt ? " – " + F.fmtTime(event.endAt, lang) : "")))]);
  if (event.location) rows.push([lang === "en" ? "Where" : "地点", event.location]);
  if (calendar) rows.push([lang === "en" ? "Calendar" : "日历", calendar.name]);
  if (event.description) rows.push([lang === "en" ? "Notes" : "说明", event.description]);
  var attendees = (detail && detail.attendees) || [];
  if (attendees.length) {
    rows.push([
      lang === "en" ? "People" : "参与人",
      attendees.map(function (person) {
        return (person.name || person.email || "?") + (person.status && person.status !== "accepted" ? (lang === "en" ? " (" + person.status + ")" : "（" + person.status + "）") : "");
      }).join("、"),
    ]);
  }
  var reminders = (detail && detail.reminders) || [];
  if (reminders.length) {
    rows.push([
      lang === "en" ? "Remind" : "提醒",
      reminders.map(function (item) {
        return item.minutesBefore + (lang === "en" ? " min" : " 分钟");
      }).join("、"),
    ]);
  }
  return rows.map(function (row) {
    return h("div", { key: row[0], className: "wbca-detail-row" }, [
      h("b", { key: "k" }, row[0]),
      typeof row[1] === "string" ? h("span", { key: "v" }, row[1]) : row[1],
    ]);
  });
}

function DetailPanel(props) {
  var ctx = props.ctx;
  var h = ctx.h;
  var lang = ctx.lang;
  var event = props.event;
  var cached = (ctx.ctrl.state.detail || {})[event.id] || {};
  var detail = cached.data;
  var calendar = ctx.ctrl.calendarOf(event.calendarId);
  return h("div", { className: "wbca-detail" }, [
    h("div", { key: "title", className: "wbca-detail-title" }, event.title || "（未命名）"),
    cached.loading && !detail ? h(SP.StatePanel, { key: "load", h: h, React: ctx.React, kind: "skeleton", prefix: "wbca", label: lang === "en" ? "Loading" : "加载详情" }) : null,
    cached.error ? h("div", { key: "err", className: "wbca-form-error" }, cached.error) : null,
    h("div", { key: "rows", className: "wbca-detail" }, detailRows(h, detail, event, calendar, lang)),
    h("div", { key: "acts", className: "wbca-detail-actions" }, [
      h("button", { key: "edit", type: "button", className: "wbca-btn", onClick: function () { openEdit(ctx, event, detail); } }, lang === "en" ? "Edit" : "编辑"),
      h("button", { key: "del", type: "button", className: "wbca-btn", onClick: function () { openDelete(ctx, event); } }, lang === "en" ? "Delete" : "删除"),
      h("button", { key: "close", type: "button", className: "wbca-btn", onClick: function () { props.close(); } }, lang === "en" ? "Close" : "关闭"),
    ]),
  ]);
}

/** 快速录入：标题 + 开始 + 时长 + 日历，一步到底，不做多步向导。 */
function QuickCreatePanel(props) {
  var ctx = props.ctx;
  var h = ctx.h;
  var React = ctx.React;
  var lang = ctx.lang;
  var anchor = ctx.ctrl.state.anchor;
  var calendars = ctx.ctrl.calendars;
  var titleS = React.useState("");
  var title = titleS[0];
  var setTitle = titleS[1];
  var startS = React.useState(F.toLocalInput(F.atTime(anchor, 10)));
  var start = startS[0];
  var setStart = startS[1];
  var minutesS = React.useState(60);
  var minutes = minutesS[0];
  var setMinutes = minutesS[1];
  var calS = React.useState(firstCalendarId(calendars));
  var calId = calS[0];
  var setCalId = calS[1];
  var errS = React.useState("");
  var err = errS[0];
  var setErr = errS[1];

  function submit() {
    if (!String(title).trim()) {
      setErr(lang === "en" ? "Title is required" : "请填写标题");
      return;
    }
    var startTs = F.fromLocalInput(start);
    if (!isFinite(startTs)) {
      setErr(lang === "en" ? "Pick a valid time" : "开始时间不合法");
      return;
    }
    var span = Number(minutes);
    if (!(span >= 5 && span <= 1440)) {
      setErr(lang === "en" ? "Duration 5–1440 min" : "时长需在 5–1440 分钟");
      return;
    }
    setErr("");
    ctx.ctrl.actions
      .createEvent({
        title: String(title).trim(),
        startAt: startTs,
        endAt: startTs + span * 60000,
        calendarId: calId || undefined,
      })
      .then(function () {
        props.close();
      })
      .catch(function (e) {
        setErr(String((e && e.message) || e));
      });
  }

  return h("div", { className: "wbca-form" }, [
    h("label", { key: "title", className: "wbca-field" }, [
      h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Title" : "标题"),
      h("input", {
        key: "i",
        className: "wbca-input",
        value: title,
        autoFocus: true,
        placeholder: lang === "en" ? "What is it?" : "要做什么",
        onChange: function (e) { setTitle(e.target.value); },
      }),
    ]),
    h("label", { key: "start", className: "wbca-field" }, [
      h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Starts" : "开始"),
      h("input", {
        key: "i",
        className: "wbca-input",
        type: "datetime-local",
        value: start,
        onChange: function (e) { setStart(e.target.value); },
      }),
    ]),
    h("label", { key: "dur", className: "wbca-field" }, [
      h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Minutes" : "时长"),
      h(ctx.C.NumberField, {
        key: "i",
        h: h,
        React: React,
        lang: lang,
        value: minutes,
        min: 5,
        max: 1440,
        step: 5,
        unit: lang === "en" ? "min" : "分钟",
        ariaLabel: lang === "en" ? "Duration in minutes" : "时长（分钟）",
        onCommit: function (next) { setMinutes(next === null ? "" : next); },
      }),
    ]),
    calendars.length > 1
      ? h("label", { key: "cal", className: "wbca-field" }, [
        h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Calendar" : "日历"),
        h(DS.Select, { key: "s", value: calId, options: calendarOptions(calendars, lang), onChange: function (e) { setCalId(e.target.value); } }),
      ])
      : null,
    err ? h("div", { key: "err", className: "wbca-form-error", role: "alert" }, err) : null,
    h("div", { key: "acts", className: "wbca-detail-actions" }, [
      h("button", { key: "save", type: "button", className: "wbca-btn", onClick: submit }, lang === "en" ? "Add" : "添加"),
      h("button", { key: "cancel", type: "button", className: "wbca-btn", onClick: function () { props.close(); } }, lang === "en" ? "Cancel" : "取消"),
    ]),
  ]);
}

/** 完整编辑：字段多、可能长时间停留、要能中途退出再回来 → full 面板。 */
function EditPanel(props) {
  var ctx = props.ctx;
  var h = ctx.h;
  var React = ctx.React;
  var lang = ctx.lang;
  var event = props.event;
  var titleS = React.useState(event.title || "");
  var title = titleS[0];
  var setTitle = titleS[1];
  var startS = React.useState(F.toLocalInput(event.startAt));
  var start = startS[0];
  var setStart = startS[1];
  var endS = React.useState(F.toLocalInput(event.endAt || event.startAt));
  var end = endS[0];
  var setEnd = endS[1];
  var allDayS = React.useState(!!event.allDay);
  var allDay = allDayS[0];
  var setAllDay = allDayS[1];
  var locS = React.useState(event.location || "");
  var loc = locS[0];
  var setLoc = locS[1];
  var descS = React.useState(event.description || "");
  var desc = descS[0];
  var setDesc = descS[1];
  var errS = React.useState("");
  var err = errS[0];
  var setErr = errS[1];
  var cal = ctx.ctrl.calendarOf(event.calendarId);

  function submit() {
    var startTs = F.fromLocalInput(start);
    var endTs = F.fromLocalInput(end);
    if (!String(title).trim()) {
      setErr(lang === "en" ? "Title is required" : "请填写标题");
      return;
    }
    if (!isFinite(startTs) || !isFinite(endTs) || endTs < startTs) {
      setErr(lang === "en" ? "End must be after start" : "结束时间必须不早于开始时间");
      return;
    }
    setErr("");
    ctx.ctrl.actions
      .updateEvent(event.id, {
        title: String(title).trim(),
        startAt: startTs,
        endAt: endTs,
        allDay: !!allDay,
        location: loc,
        description: desc,
      })
      .then(function () {
        props.close();
      })
      .catch(function (e) {
        setErr(String((e && e.message) || e));
      });
  }

  return h("div", { className: "wbca-form" }, [
    h("label", { key: "title", className: "wbca-field" }, [
      h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Title" : "标题"),
      h("input", { key: "i", className: "wbca-input", value: title, onChange: function (e) { setTitle(e.target.value); } }),
    ]),
    h("div", { key: "time", className: "wbca-form-grid" }, [
      h("label", { key: "s", className: "wbca-field" }, [
        h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Starts" : "开始"),
        h("input", { key: "i", className: "wbca-input", type: "datetime-local", value: start, onChange: function (e) { setStart(e.target.value); } }),
      ]),
      h("label", { key: "e", className: "wbca-field" }, [
        h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Ends" : "结束"),
        h("input", { key: "i", className: "wbca-input", type: "datetime-local", value: end, onChange: function (e) { setEnd(e.target.value); } }),
      ]),
    ]),
    h("label", { key: "all", className: "wbca-check" }, [
      h("input", { key: "i", type: "checkbox", checked: allDay, onChange: function (e) { setAllDay(e.target.checked); } }),
      h("span", { key: "t" }, lang === "en" ? "All day" : "全天"),
    ]),
    h("label", { key: "loc", className: "wbca-field" }, [
      h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Location" : "地点"),
      h("input", { key: "i", className: "wbca-input", value: loc, onChange: function (e) { setLoc(e.target.value); } }),
    ]),
    cal ? h("div", { key: "cal", className: "wbca-form-hint" }, (lang === "en" ? "Calendar: " : "日历：") + cal.name) : null,
    h("label", { key: "desc", className: "wbca-field" }, [
      h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Notes" : "说明"),
      h("textarea", { key: "i", className: "wbca-textarea", value: desc, onChange: function (e) { setDesc(e.target.value); } }),
    ]),
    err ? h("div", { key: "err", className: "wbca-form-error", role: "alert" }, err) : null,
    h("div", { key: "acts", className: "wbca-detail-actions" }, [
      h("button", { key: "save", type: "button", className: "wbca-btn", onClick: submit }, lang === "en" ? "Save" : "保存"),
      h("button", { key: "del", type: "button", className: "wbca-btn", onClick: function () { openDelete(ctx, event); } }, lang === "en" ? "Delete" : "删除"),
    ]),
  ]);
}

/** 删除确认：dialog 不占返回栈位置，Esc/遮罩关闭即取消。 */
function openDelete(ctx, event) {
  var h = ctx.h;
  var lang = ctx.lang;
  ctx.ctrl.panels.push({
    id: "confirm-delete-" + event.id,
    kind: "dialog",
    title: lang === "en" ? "Delete event" : "删除事件",
    render: function (api) {
      return h("div", { className: "wbca-detail" }, [
        h("div", { key: "q" }, lang === "en" ? "Delete “" + (event.title || "") + "”? This cannot be undone." : "删除「" + (event.title || "") + "」？删除后无法恢复。"),
        h("div", { key: "acts", className: "wbca-detail-actions" }, [
          h("button", { key: "ok", type: "button", className: "wbca-btn", onClick: function () {
            ctx.ctrl.actions
              .removeEvent(event.id)
              .then(function () { api.close(); })
              .catch(function () { api.close(); });
          } }, lang === "en" ? "Delete" : "删除"),
          h("button", { key: "no", type: "button", className: "wbca-btn", onClick: function () { api.close(); } }, lang === "en" ? "Cancel" : "取消"),
        ]),
      ]);
    },
  });
}

/** 日历显示开关：勾选只影响本地过滤，不重取事件。 */
function CalendarPickPanel(props) {
  var ctx = props.ctx;
  var h = ctx.h;
  var React = ctx.React;
  var lang = ctx.lang;
  var state = ctx.ctrl.state;
  var calendars = ctx.ctrl.calendars;
  if (!calendars.length) {
    return h(SP.StatePanel, { h: h, React: React, kind: "empty", title: lang === "en" ? "No calendars" : "还没有日历", description: lang === "en" ? "Create one on the Calendars page." : "去「日历」页新建一个", actionLabel: lang === "en" ? "Close" : "关闭", onAction: props.close });
  }
  return h(
    "div",
    { className: "wbca-pick" },
    calendars.map(function (cal) {
      var hidden = !!(state.hiddenCal || {})[cal.id];
      return h("label", { key: cal.id, className: "wbca-pick-row" }, [
        h("input", { key: "i", type: "checkbox", checked: !hidden, onChange: function () { ctx.ctrl.actions.toggleCalendar(cal.id); } }),
        cal.color ? h("span", { key: "d", className: "wbca-pick-dot", style: { background: cal.color } }) : null,
        h("span", { key: "n" }, cal.name || cal.id),
      ]);
    }),
  );
}

function openDetail(ctx, event) {
  var h = ctx.h;
  ctx.ctrl.actions.loadDetail(event.id);
  ctx.ctrl.panels.push({
    id: "detail-" + event.id,
    kind: "bottom",
    height: "half",
    title: ctx.lang === "en" ? "Event" : "事件详情",
    render: function (api) {
      return h(DetailPanel, { ctx: ctx, event: event, close: api.close });
    },
  });
}

function openQuickCreate(ctx) {
  var h = ctx.h;
  ctx.ctrl.panels.push({
    id: "quick-create",
    kind: "bottom",
    height: "half",
    title: ctx.lang === "en" ? "New event" : "快速新建",
    render: function (api) {
      return h(QuickCreatePanel, { ctx: ctx, close: api.close });
    },
  });
}

function openEdit(ctx, event, detail) {
  var h = ctx.h;
  ctx.ctrl.panels.replace({
    id: "edit-" + event.id,
    kind: "full",
    mask: "strong",
    title: ctx.lang === "en" ? "Edit event" : "编辑事件",
    render: function (api) {
      return h(EditPanel, { ctx: ctx, event: event, detail: detail, close: api.close });
    },
  });
}

function openCalendarPick(ctx) {
  var h = ctx.h;
  ctx.ctrl.panels.push({
    id: "calendar-pick",
    kind: "bottom",
    height: "half",
    title: ctx.lang === "en" ? "Calendars" : "显示哪些日历",
    render: function (api) {
      return h(CalendarPickPanel, { ctx: ctx, close: api.close });
    },
  });
}

module.exports = {
  openDetail: openDetail,
  openQuickCreate: openQuickCreate,
  openEdit: openEdit,
  openDelete: openDelete,
  openCalendarPick: openCalendarPick,
  QuickCreatePanel: QuickCreatePanel,
  EditPanel: EditPanel,
  DetailPanel: DetailPanel,
  CalendarPickPanel: CalendarPickPanel,
};
