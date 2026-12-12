"use strict";
/**
 * 议程主平面：当日时间流、七段周议程、有事件日期清单、760–899 的七列周视图。
 *
 * 四种形态共用同一套事件卡；差异只在「摆几列、显示哪些字段、密度档」，
 * 时间轴只有一根——不做月网格，重叠事件最多并排两列，第三件起折叠成「+N」。
 */
var F = require("../../ui/format.cjs");
var SP = require("../../../../lib/state-panel.cjs");
var SF = require("../../../../lib/section-fold.cjs");

function timeText(event, lang) {
  if (event.allDay) return lang === "en" ? "All day" : "全天";
  return F.fmtTime(event.startAt, lang);
}

function rangeText(event, lang) {
  if (event.allDay) return lang === "en" ? "All day" : "全天";
  if (!event.endAt || event.endAt <= event.startAt) return F.fmtTime(event.startAt, lang);
  return F.fmtTime(event.startAt, lang) + " – " + F.fmtTime(event.endAt, lang);
}

/** 一张事件卡：左侧时间刻度 + 日历色条 + 标题/地点。 */
function EventCard(props) {
  var h = props.h;
  var lang = props.lang;
  var event = props.event;
  var cal = props.calendar;
  var density = props.density || "D2";
  var expanded = !!props.expanded;
  var meta = [];
  if (density !== "D1") {
    if (event.location) {
      meta.push(h("span", { key: "loc", className: "wbca-ev-loc" }, event.location));
    }
    if (cal && cal.name) meta.push(h("span", { key: "cal" }, cal.name));
  }
  var extra = expanded
    ? h("div", { key: "extra", className: "wbca-ev-extra" }, [
      h("span", { key: "range" }, rangeText(event, lang)),
      event.location ? h("span", { key: "loc" }, event.location) : null,
      cal && cal.name ? h("span", { key: "cal" }, cal.name) : null,
      event.description ? h("span", { key: "desc" }, event.description) : null,
    ])
    : null;
  return h(
    "div",
    {
      className: "wbca-ev",
      "data-active": props.active ? "1" : undefined,
      "data-muted": event.status && event.status !== "confirmed" ? "1" : undefined,
      role: "button",
      tabIndex: 0,
      onClick: function () {
        props.onOpen(event);
      },
      onKeyDown: function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          props.onOpen(event);
        }
      },
    },
    [
      cal && cal.color ? h("span", { key: "bar", className: "wbca-ev-bar", style: { background: cal.color } }) : null,
      h("span", { key: "time", className: "wbca-ev-time" }, timeText(event, lang)),
      h("div", { key: "main", className: "wbca-ev-main" }, [
        h("span", { key: "title", className: "wbca-ev-title" }, event.title || (lang === "en" ? "(untitled)" : "（未命名）")),
        meta.length ? h("div", { key: "meta", className: "wbca-ev-meta" }, meta) : null,
        extra,
        props.onToggle
          ? h(
            "button",
            {
              key: "toggle",
              type: "button",
              className: "wbca-more",
              onClick: function (e) {
                if (e && e.stopPropagation) e.stopPropagation();
                props.onToggle(event);
              },
            },
            expanded ? (lang === "en" ? "Less" : "收起") : lang === "en" ? "More" : "展开",
          )
          : null,
      ]),
    ],
  );
}

/**
 * 重叠归并：时间上相交的事件并为一段，段内最多并排两列，第三件起折叠。
 * 返回 [{ key, items }]，顺序按首次开始时间。
 */
function clusterize(events) {
  var out = [];
  var current = null;
  var end = 0;
  (events || []).forEach(function (event, index) {
    var start = Number(event.startAt) || 0;
    var finish = Math.max(Number(event.endAt) || start, start + 1);
    if (!current || start >= end) {
      current = { key: "c" + index + "-" + start, items: [event] };
      end = finish;
      out.push(current);
      return;
    }
    current.items.push(event);
    if (finish > end) end = finish;
  });
  return out;
}

function countText(n, lang) {
  if (!n) return lang === "en" ? "No events" : "没有安排";
  return lang === "en" ? n + (n === 1 ? " event" : " events") : n + " 件安排";
}

/** 当日时间流；周段/月点选复用同一个正文（不显示日头）。 */
function DayAgenda(props) {
  var h = props.h;
  var lang = props.lang;
  var items = props.events || [];
  var allDay = items.filter(function (event) {
    return !!event.allDay;
  });
  var timed = items.filter(function (event) {
    return !event.allDay;
  });

  var nodes = [];
  if (props.showHead) {
    nodes.push(
      h("div", { key: "head", className: "wbca-dayhead" }, [
        h("b", { key: "day" }, F.fmtDay(props.dayKey, lang)),
        h("span", { key: "count" }, countText(items.length, lang)),
      ]),
    );
  }

  if (!items.length) {
    nodes.push(
      h(SP.StatePanel, {
        key: "empty",
        h: h,
        React: props.React,
        kind: "empty",
        title: props.emptyTitle || (lang === "en" ? "No plans today" : "今天没有安排"),
        description: lang === "en" ? "Pick another day above, or add one now." : "点日期条换一天，或现在加一件",
        actionLabel: lang === "en" ? "New" : "新建",
        onAction: props.onCreate,
      }),
    );
    if (!props.showHead) return h("div", { className: "wbca-agenda" }, nodes);
    return h("div", { className: "wbca-agenda" }, nodes);
  }

  allDay.forEach(function (event) {
    nodes.push(
      h(
        "div",
        {
          key: "ad-" + event.id,
          className: "wbca-allday",
          role: "button",
          tabIndex: 0,
          onClick: function () {
            props.onOpen(event);
          },
          onKeyDown: function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              props.onOpen(event);
            }
          },
        },
        [
          h("span", { key: "tag", className: "wbca-allday-tag" }, lang === "en" ? "All day" : "全天"),
          h("span", { key: "title", className: "wbca-ev-title" }, event.title || "（未命名）"),
        ],
      ),
    );
  });

  clusterize(timed).forEach(function (cluster) {
    var open = !!(props.clusterOpen && props.clusterOpen[cluster.key]);
    var many = cluster.items.length > 2;
    var shown = many && !open ? cluster.items.slice(0, 2) : cluster.items;
    var hidden = cluster.items.length - shown.length;
    var cells = shown.map(function (event) {
      return h(EventCard, {
        key: event.id,
        h: h,
        lang: lang,
        C: props.C,
        density: props.density,
        event: event,
        calendar: props.calendarOf(event.calendarId),
        active: props.activeId === event.id,
        expanded: !!(props.expanded && props.expanded[event.id]),
        onOpen: props.onOpen,
        onToggle: props.onToggle,
      });
    });
    if (hidden > 0) {
      cells.push(
        h(
          "button",
          {
            key: "more",
            type: "button",
            className: "wbca-more",
            onClick: function () {
              props.onToggleCluster(cluster.key);
            },
          },
          "+" + hidden,
        ),
      );
    } else if (many && open) {
      cells.push(
        h(
          "button",
          {
            key: "less",
            type: "button",
            className: "wbca-more",
            onClick: function () {
              props.onToggleCluster(cluster.key);
            },
          },
          lang === "en" ? "Less" : "收起",
        ),
      );
    }
    nodes.push(
      h(
        "div",
        { key: cluster.key, className: "wbca-cluster", "data-cols": shown.length > 1 ? "2" : "1" },
        cells,
      ),
    );
  });

  if (items.length > 20) {
    nodes.push(
      h("div", { key: "foot", className: "wbca-form-hint" }, lang === "en" ? "Only the first 20 shown; pick another day." : "还有更多安排，点日期条看其他天"),
    );
  }
  return h("div", { className: "wbca-agenda" }, nodes);
}

/** 520–759 的周议程：七段可折叠，默认只展开选中日。 */
function WeekAgenda(props) {
  var h = props.h;
  var React = props.React;
  var Folds = SF.createSectionFold(React);
  var lang = props.lang;
  var days = props.days || [];
  return h(
    "div",
    { className: "wbca-week" },
    days.map(function (day) {
      var items = props.eventsOn(day);
      var open = props.openOf(day);
      return h(
        "div",
        { key: day, className: "wbca-week-seg", "data-today": F.isToday(day) ? "1" : undefined },
        h(
          Folds.SectionFold,
          {
            h: h,
            id: "week-" + day,
            title: F.fmtDay(day, lang),
            count: items.length,
            strategy: "never",
            open: open,
            onToggle: function () {
              props.onToggle(day);
            },
          },
          h(DayAgenda, {
            h: h,
            React: React,
            lang: lang,
            C: props.C,
            dayKey: day,
            events: items,
            density: props.density,
            showHead: false,
            emptyTitle: lang === "en" ? "Nothing planned" : "这天没有安排",
            expanded: props.expanded,
            clusterOpen: props.clusterOpen,
            calendarOf: props.calendarOf,
            onOpen: props.onOpen,
            onToggle: props.onToggleEvent,
            onToggleCluster: props.onToggleCluster,
            onCreate: props.onCreate,
          }),
        ),
      );
    }),
  );
}

/** 月跨度：只列「有事件的日期」，点一下把选中日切过去，正文仍是当日议程。 */
function MonthList(props) {
  var h = props.h;
  var lang = props.lang;
  var days = props.days || [];
  if (!days.length) {
    return h(SP.StatePanel, {
      h: h,
      React: props.React,
      kind: "empty",
      title: lang === "en" ? "Nothing this month" : "本月还没有安排",
      description: lang === "en" ? "Switch month, or add one now." : "换个月看看，或现在加一件",
      actionLabel: lang === "en" ? "New" : "新建",
      onAction: props.onCreate,
    });
  }
  return h(
    "div",
    { className: "wbca-month" },
    [
      h("div", { key: "cap", className: "wbca-form-hint" }, lang === "en" ? "Days with events" : "有安排的日子"),
    ].concat(
      days.map(function (day) {
        return h(
          "button",
          {
            key: day.key,
            type: "button",
            className: "wbca-month-row",
            "data-active": day.key === props.anchor ? "1" : undefined,
            onClick: function () {
              props.onPick(day.key);
            },
          },
          [
            h("span", { key: "date", className: "wbca-month-date" }, Number(day.key.slice(8))),
            h("span", { key: "week", className: "wbca-month-week" }, F.weekdayLabel(day.key, lang)),
            h("span", { key: "title", className: "wbca-month-title" }, day.first ? day.first.title : ""),
            h("span", { key: "count", className: "wbca-month-count" }, String(day.count)),
          ],
        );
      }),
    ),
  );
}

/** 760–899：七列周视图，每天一列事件块；不出现月网格。 */
function WideColumns(props) {
  var h = props.h;
  var lang = props.lang;
  var days = props.days || [];
  return h(
    "div",
    { className: "wbca-cols" },
    days.map(function (day) {
      var items = props.eventsOn(day);
      var head = h("button", {
        key: "head",
        type: "button",
        className: "wbca-col-head",
        "aria-label": F.fmtDay(day, lang),
        onClick: function () {
          props.onPick(day);
        },
      }, [
        h("span", { key: "w" }, F.weekdayLabel(day, lang)),
        h("span", { key: "n", className: "wbca-col-num" }, String(Number(day.slice(8)))),
      ]);
      var blocks = items.map(function (event) {
        var cal = props.calendarOf(event.calendarId);
        return h(
          "button",
          {
            key: event.id,
            type: "button",
            className: "wbca-block",
            style: cal && cal.color ? { borderLeftColor: cal.color } : null,
            onClick: function () {
              props.onOpen(event);
            },
          },
          [
            h("span", { key: "t", className: "wbca-block-time" }, timeText(event, lang)),
            h("span", { key: "n", className: "wbca-block-title" }, event.title || "（未命名）"),
          ],
        );
      });
      if (!blocks.length) {
        blocks.push(h("span", { key: "none", className: "wbca-form-hint" }, "—"));
      }
      return h(
        "div",
        { key: day, className: "wbca-col", "data-today": F.isToday(day) ? "1" : undefined },
        [head, h("div", { key: "body", className: "wbca-col-body" }, blocks)],
      );
    }),
  );
}

/**
 * 把控制器与面板入口绑成一组议程 props：四个壳传同样的调用面，差异只在 extra
 * （density / showHead / days 之类），避免各壳各写一份 onOpen/onToggle。
 */
function bind(ctx, extra) {
  return Object.assign(
    {
      h: ctx.h,
      React: ctx.React,
      C: ctx.C,
      lang: ctx.lang,
      calendarOf: ctx.ctrl.calendarOf,
      expanded: ctx.ctrl.state.expanded,
      clusterOpen: ctx.ctrl.state.clusterOpen,
      onOpen: function (event) {
        require("./panels.cjs").openDetail(ctx, event);
      },
      onToggle: function (event) {
        ctx.ctrl.actions.toggleExpanded(event.id);
      },
      onToggleEvent: function (event) {
        ctx.ctrl.actions.toggleExpanded(event.id);
      },
      onToggleCluster: function (key) {
        ctx.ctrl.actions.toggleCluster(key);
      },
      onCreate: function () {
        require("./panels.cjs").openQuickCreate(ctx);
      },
    },
    extra || {},
  );
}

module.exports = {
  bind: bind,
  EventCard: EventCard,
  clusterize: clusterize,
  DayAgenda: DayAgenda,
  WeekAgenda: WeekAgenda,
  MonthList: MonthList,
  WideColumns: WideColumns,
  timeText: timeText,
  rangeText: rangeText,
};
