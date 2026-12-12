var DS = require("../../../lib/dropdown-select.cjs");
// 时间线统计区块：一次拉取 tasks.timelineStats，排行、分布与逾期独立成卡。
// 成员明细按需调用 tasks.timeline，不在排行里逐条预取。
var React = require("react");
var h = React.createElement;
var Icon = require("../ui/icons.cjs").Icon;

// 排行条数：默认 20，避免 100+ 条线在统计页里刷屏；上限与后端 topLimit 一致。
var LIMIT_OPTIONS = [10, 20, 50, 100];
var DEFAULT_LIMIT = 20;
// 展开后的成员用分片展示，最多 10 个，其余收进「还有 N 条」。
var MEMBER_CHIP_LIMIT = 10;

var COPY = {
  zh: {
    title: "时间线", note: "当前存量；已重启任务不计入，无时间线不是错误",
    lines: "时间线", withTasks: "有任务", empty: "空线", emptyRatio: "空线占比",
    tasks: "有效任务", coverage: "归属覆盖率", unassigned: "未归属 {n} 条",
    distribution: "规模分布", distributionNote: "按每条线有效任务数",
    ranking: "时间线排行", rankingNote: "按有效任务数降序，同数按 id 升序",
    limitLabel: "显示", limitUnit: "条", limitAria: "排行显示条数",
    countAll: "共 {n} 条有任务的时间线", countShown: "显示前 {m} 条",
    hintWithTasks: "有任务 {n}",
    overdue: "逾期时间线", overdueNote: "按逾期任务数降序，最多 20 条",
    trend: "范围内趋势", trendNote: "只统计范围内事件，不改变存量",
    colName: "时间线", colTotal: "任务", colOpen: "已开启", colDone: "已完成", colShutdown: "已关闭", colRate: "完成率", colOverdue: "逾期", colActivity: "最近活动",
    openLabel: "展开成员", closeLabel: "收起成员",
    members: "成员", memberCount: "成员 {n}", moreMembers: "还有 {n} 条", memberEmpty: "没有有效成员",
    loadFail: "时间线统计暂不可用", noData: "还没有时间线。在「时间线」里创建后会出现在这里",
    noOverdue: "没有逾期时间线",
    newLines: "新增时间线", newTasks: "新增任务", doneTasks: "完成任务",
  },
  en: {
    title: "Timelines", note: "Current stock; restarted tasks excluded, no timeline is not an error",
    lines: "Timelines", withTasks: "With tasks", empty: "Empty", emptyRatio: "Empty share",
    tasks: "Active tasks", coverage: "Coverage", unassigned: "{n} unassigned",
    distribution: "Size distribution", distributionNote: "By active tasks per line",
    ranking: "Timeline ranking", rankingNote: "Sorted by active tasks, ties by id",
    limitLabel: "Show", limitUnit: "rows", limitAria: "Ranking rows shown",
    countAll: "{n} timelines with tasks", countShown: "showing first {m}",
    hintWithTasks: "{n} with tasks",
    overdue: "Overdue timelines", overdueNote: "By overdue count, up to 20",
    trend: "In-range trend", trendNote: "Events only; stock unchanged",
    colName: "Timeline", colTotal: "Tasks", colOpen: "Active", colDone: "Done", colShutdown: "Closed", colRate: "Completion", colOverdue: "Overdue", colActivity: "Last activity",
    openLabel: "Show members", closeLabel: "Hide members",
    members: "Members", memberCount: "{n} members", moreMembers: "{n} more", memberEmpty: "No active members",
    loadFail: "Timeline stats unavailable", noData: "No timelines yet. Create one and it appears here.",
    noOverdue: "No overdue timelines",
    newLines: "New timelines", newTasks: "New tasks", doneTasks: "Done tasks",
  },
};

function text(lang) { return COPY[lang === "en" ? "en" : "zh"]; }
function fmt(v) { return v === null || v === undefined ? "—" : v; }
function fill(template, key, value) { return String(template).replace("{" + key + "}", String(value)); }

// 数字格：0 收敛为弱化色，避免「已开启 0 / 逾期 0」这类列把有效信息淹掉。
function numCell(value, extra) {
  var zero = !value;
  return h("td", { className: "num" + (zero ? " wbt-tl-zero" : "") + (extra ? " " + extra : "") }, zero ? 0 : value);
}

// 完成率：保留百分比文本，再用一条进度条表达强弱；空线（null）只给破折号。
function rateCell(ch, line) {
  if (line.doneRate === null || line.doneRate === undefined) {
    return h("td", { className: "num wbt-tl-zero" }, "—");
  }
  var pct = Math.max(0, Math.min(100, Number(line.doneRate)));
  var tone = pct >= 100 ? " full" : pct >= 60 ? " ok" : " low";
  return h("td", { className: "num wbt-tl-rate-cell" },
    h("span", { className: "wbt-tl-rate" + tone },
      h("span", { className: "wbt-tl-rate-track", "aria-hidden": "true" },
        h("span", { className: "wbt-tl-rate-fill", style: { width: pct + "%" } })),
      h("span", { className: "wbt-tl-rate-v" }, ch.pct(pct / 100))));
}

// 逾期：只有 >0 才给红色徽标，0 与其它零值一样弱化。
function overdueCell(count) {
  if (!count) return h("td", { className: "num wbt-tl-zero" }, 0);
  return h("td", { className: "num" }, h("span", { className: "wbt-tl-badge" }, count));
}

// 成员分片：最多 10 个 chip，其余显示「还有 N 条」，不再把全部标题拼成长串。
function memberBlock(ch, t, line, memberRows) {
  if (memberRows === undefined) return h("div", { className: "wbt-tl-members" }, h("span", { className: "wbt-tl-mem-hint" }, "…"));
  if (!memberRows.length) return h("div", { className: "wbt-tl-members" }, h("span", { className: "wbt-tl-mem-hint" }, t.memberEmpty));
  var shown = memberRows.slice(0, MEMBER_CHIP_LIMIT);
  var rest = memberRows.length - shown.length;
  return h("div", { className: "wbt-tl-members" },
    h("span", { className: "wbt-tl-mem-label" }, fill(t.memberCount, "n", memberRows.length)),
    h("span", { className: "wbt-tl-chips" }, shown.map(function (task, i) {
      return h("span", { key: (task && task.id) || i, className: "wbt-tl-chip", title: task && task.title ? String(task.title) : "" },
        (task && task.title) || "—");
    })),
    rest > 0 ? h("span", { className: "wbt-tl-mem-more" }, fill(t.moreMembers, "n", rest)) : null);
}

// 纯渲染：输入统计回执与展开状态，输出卡片数组，便于无浏览器断言。
function buildSection(data, ctx) {
  var ch = ctx.ch, t = ctx.t, lang = ctx.lang;
  var members = ctx.members || {}, openId = ctx.openId || "", toggle = ctx.toggle || function () {};
  var limit = Number(ctx.limit) > 0 ? Number(ctx.limit) : DEFAULT_LIMIT;
  var onLimit = typeof ctx.onLimit === "function" ? ctx.onLimit : function () {};
  var totals = data.totals || {};
  var top = data.top || {};
  var rows = top.records || [];
  var withTasks = top.total === undefined || top.total === null ? rows.length : Number(top.total);
  var truncated = top.truncated === true || withTasks > rows.length;
  var children = [];
  children.push(h(ch.Card, {
    key: "tl", span: 12, title: t.title, note: t.note,
    right: h("label", { className: "wbt-tl-limit" },
      h("span", { className: "wbt-tl-limit-l" }, t.limitLabel),
      h(DS.Select, {
        className: "wbt-select wbt-tl-select", value: String(limit), "aria-label": t.limitAria,
        onChange: function (e) { onLimit(Number(e.target.value)); },
      }, LIMIT_OPTIONS.map(function (n) { return h("option", { key: n, value: String(n) }, n + " " + t.limitUnit); }))),
  },
    h("div", { className: "wbt-kpis" },
      h(ch.Kpi, { label: t.lines, value: fmt(totals.timelines), hint: t.emptyRatio + " " + fmt(totals.emptyRatio) + (totals.emptyRatio === null ? "" : "%"), lang: lang }),
      h(ch.Kpi, { label: t.withTasks, value: fmt(totals.timelinesWithTasks), hint: t.empty + " " + fmt(totals.emptyTimelines), lang: lang }),
      h(ch.Kpi, { label: t.empty, value: fmt(totals.emptyTimelines), tone: totals.emptyTimelines > 0 ? "warn" : "", hint: fill(t.hintWithTasks, "n", fmt(totals.timelinesWithTasks)), lang: lang }),
      h(ch.Kpi, { label: t.coverage, value: totals.coverage === null || totals.coverage === undefined ? "—" : ch.pct(totals.coverage / 100), hint: fill(t.unassigned, "n", fmt(totals.unassignedTasks)) + " / " + fmt(totals.tasks), lang: lang }),
    ),
    totals.timelines === 0 ? h(ch.Empty, { text: t.noData }) : null,
    totals.timelines > 0 ? h("div", { className: "wbt-tl-count" },
      h("span", null, fill(t.countAll, "n", withTasks)),
      truncated ? h("span", { className: "wbt-tl-trunc" }, "· " + fill(t.countShown, "m", rows.length)) : null) : null,
    totals.timelines > 0 ? h("div", { className: "wbt-tl-scroll", tabIndex: 0, role: "region", "aria-label": t.ranking },
      h("table", { className: "wbt-table wbt-tl-table", "data-ranking": t.ranking },
        h("thead", null, h("tr", null,
          h("th", { className: "wbt-tl-th-name" }, t.colName), h("th", { className: "num" }, t.colTotal),
          h("th", { className: "num" }, t.colOpen), h("th", { className: "num" }, t.colDone),
          h("th", { className: "num" }, t.colShutdown), h("th", { className: "num" }, t.colRate),
          h("th", { className: "num" }, t.colOverdue), h("th", { className: "wbt-tl-th-act" }, t.colActivity))),
        h("tbody", null, rows.map(function (line, index) {
          var expanded = openId === line.id;
          return h(React.Fragment, { key: line.id },
            h("tr", { className: "wbt-tl-row" + (expanded ? " on" : "") + (index % 2 ? " alt" : "") },
              h("td", { className: "wbt-tl-name" }, h("button", {
                type: "button", className: "wbt-tl-toggle", "aria-expanded": expanded,
                "aria-label": (expanded ? t.closeLabel : t.openLabel) + "：" + (line.title || line.id),
                onClick: function () { toggle(line); },
              },
                h(Icon, { name: expanded ? "down" : "right", size: 13 }),
                h("span", { className: "wbt-tl-title" }, line.title || line.id))),
              numCell(line.taskCount),
              numCell(line.openCount),
              numCell(line.doneCount),
              numCell(line.shutdownCount),
              rateCell(ch, line),
              overdueCell(line.overdueCount),
              h("td", { className: "wbt-tl-act" }, line.lastActivityDate || h("span", { className: "wbt-tl-zero" }, "—"))),
            expanded ? h("tr", { key: line.id + "-members", className: "wbt-tl-members-row" },
              h("td", { colSpan: 8 }, memberBlock(ch, t, line, members[line.id]))) : null);
        })))) : null,
  ));

  if (totals.timelines > 0) {
    children.push(h(ch.Card, { key: "tldist", span: 6, title: t.distribution, note: t.distributionNote },
      h(ch.Histogram, { data: data.distribution || [], lang: lang, color: ch.colors[3] })));
    var overdue = (data.overdue && data.overdue.lines) || [];
    children.push(h(ch.Card, { key: "tloverdue", span: 6, title: t.overdue, note: t.overdueNote },
      h(ch.DataTable, {
        rows: overdue, lang: lang, empty: t.noOverdue,
        columns: [
          { key: "title", label: t.colName },
          { key: "taskCount", label: t.colTotal, num: true },
          { key: "overdueCount", label: t.colOverdue, num: true },
          { key: "lastActivityDate", label: t.colActivity },
        ],
      })));
  }
  if (data.trend) {
    children.push(h(ch.Card, { key: "tltrend", span: 12, title: t.trend, note: t.trendNote },
      h("div", { className: "wbt-kpis" },
        h(ch.Kpi, { label: t.newLines, value: data.trend.newTimelines, hint: data.trend.from + " ~ " + data.trend.to, lang: lang }),
        h(ch.Kpi, { label: t.newTasks, value: data.trend.newTasks, lang: lang }),
        h(ch.Kpi, { label: t.doneTasks, value: data.trend.doneTasks, lang: lang }),
      )));
  }
  return children;
}

function TimelineSection(props) {
  var api = props.api;
  var ch = props.ch;
  var lang = props.lang;
  var t = text(lang);
  var state = React.useState(null);
  var data = state[0], setData = state[1];
  var failPair = React.useState("");
  var err = failPair[0], setErr = failPair[1];
  var openPair = React.useState("");
  var openId = openPair[0], setOpenId = openPair[1];
  var memberPair = React.useState({});
  var members = memberPair[0], setMembers = memberPair[1];
  var limitPair = React.useState(DEFAULT_LIMIT);
  var limit = limitPair[0], setLimit = limitPair[1];

  var load = React.useCallback(function () {
    return Promise.resolve(api.call("tasks.timelineStats", { topLimit: limit }))
      .then(function (r) { return r && r.result !== undefined ? r.result : r; })
      .then(function (d) { setData(d || null); setErr(""); })
      .catch(function (e) { setErr(String((e && e.message) || e || "load failed")); });
  }, [api, limit]);

  React.useEffect(function () { if (props.active !== false) load(); }, [load, props.active]);

  React.useEffect(function () {
    if (props.active === false || !api || typeof api.subscribe !== "function") return undefined;
    var timer = null;
    var off = api.subscribe(function (payload) {
      var ev = payload && payload.event;
      if (ev !== "tasks-changed" && ev !== "task-timelines-changed") return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { load(); }, 800);
    });
    return function () { if (timer) clearTimeout(timer); if (typeof off === "function") off(); };
  }, [api, load, props.active]);

  function toggle(line) {
    var next = openId === line.id ? "" : line.id;
    setOpenId(next);
    if (!next || members[next]) return;
    Promise.resolve(api.call("tasks.timeline", { timelineId: line.id, pageNumber: 1, pageSize: 100 }))
      .then(function (r) { return r && r.result !== undefined ? r.result : r; })
      .then(function (r) { setMembers(function (prev) { var copy = Object.assign({}, prev); copy[next] = (r && r.records) || []; return copy; }); })
      .catch(function () { setMembers(function (prev) { var copy = Object.assign({}, prev); copy[next] = []; return copy; }); });
  }

  if (err && !data) {
    return h(ch.Card, { key: "tlerr", span: 12, title: t.title }, h(ch.Empty, { text: t.loadFail }));
  }
  if (!data) return h(ch.Card, { key: "tlsk", span: 12, title: t.title }, h(ch.Skeleton, {}));
  return h(React.Fragment, null, buildSection(data, {
    ch: ch, t: t, lang: lang, members: members, openId: openId, toggle: toggle,
    limit: limit, onLimit: setLimit,
  }));
}

module.exports = { TimelineSection: TimelineSection, buildSection: buildSection, text: text, LIMIT_OPTIONS: LIMIT_OPTIONS, DEFAULT_LIMIT: DEFAULT_LIMIT, MEMBER_CHIP_LIMIT: MEMBER_CHIP_LIMIT };
