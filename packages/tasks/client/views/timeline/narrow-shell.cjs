"use strict";
/**
 * 任务时间线 · 窄屏壳（≤519）。
 *
 * 与宽档视图的结构差异：宽档是「左列表 + 右成员」的两列工作台；窄屏一列放不下两件事，
 * 所以主平面只做一件事——按最近活动排序的时间线列表，点一行把成员清单压进整屏面板栈。
 * 成员通常在几十条以上，单独成屏才保得住每行标题与状态。
 *
 * 壳里不读宽度、不量元素：结构由变体决定，这里只按已下发的 props 渲染。
 */
var panelHost = require("../../../../lib/panel-host.cjs");
var SW = require("../../../../lib/switch.cjs");

module.exports = function createTimelineNarrowShell(deps) {
  var React = deps.React, h = React.createElement;
  var COPY = deps.COPY, statusInfo = deps.statusInfo, Icon = deps.Icon;
  // 窄壳可能单独挂载（切到时间线页签时 tasks 视图并不在树上），样式必须自己注入一次。
  var injectCss = deps.injectCss;

  function result(r) {
    if (!r || !r.ok) throw new Error((r && r.error) || "Request failed");
    return r.result;
  }

  return function TimelineNarrowView(props) {
    React.useEffect(function () { if (injectCss) injectCss(); }, []);
    var lang = props.lang === "en" ? "en" : "zh", t = COPY[lang], api = props.api;
    var stackRef = React.useRef(null);
    if (!stackRef.current) stackRef.current = panelHost.createStore();
    var stack = stackRef.current;
    var queryS = React.useState(""), query = queryS[0], setQuery = queryS[1];
    var searchS = React.useState(false), searching = searchS[0], setSearching = searchS[1];
    var singleS = React.useState(true), single = singleS[0], setSingle = singleS[1];
    var pageS = React.useState(1), page = pageS[0], setPage = pageS[1];
    var dataS = React.useState({ records: [], total: 0 }), data = dataS[0], setData = dataS[1];
    var busyS = React.useState(true), busy = busyS[0], setBusy = busyS[1];
    var errS = React.useState(""), error = errS[0], setError = errS[1];
    var tickS = React.useState(0), tick = tickS[0], setTick = tickS[1];
    var membersS = React.useState(null), members = membersS[0], setMembers = membersS[1];
    var memberErrS = React.useState(""), memberErr = memberErrS[0], setMemberErr = memberErrS[1];

    React.useEffect(function () {
      var cancelled = false;
      setBusy(true); setError("");
      api.call("tasks.timelines", { titleKey: query, includeSingletons: single, pageNumber: page, pageSize: 20 })
        .then(result)
        .then(function (r) {
          if (cancelled) return;
          setData({ records: (r && r.records) || [], total: Number(r && r.total) || 0 });
          setBusy(false);
        })
        .catch(function (e) { if (!cancelled) { setBusy(false); setError(String((e && e.message) || e)); } });
      return function () { cancelled = true; };
    }, [api, query, single, page, tick]);

    function openDetail(item) {
      setMembers(null); setMemberErr("");
      stack.push({
        id: "timeline-detail",
        kind: "full",
        title: item.title || t.previewUntitled,
        render: function () {
          return h("div", { className: "wbn-tl-detail", "data-wb-region": "timeline-members" },
            h("div", { className: "wbn-meta" },
              h("span", null, t.timelineTasks + " " + (item.taskCount || 0)),
              h("span", null, t.timelineOpen + " " + (item.openCount || 0)),
              h("span", null, t.timelineDone + " " + (item.doneCount || 0)),
              h("span", null, item.lastActivityDate || "—")),
            memberErr ? h("div", { className: "wbn-error", role: "alert" }, memberErr) : null,
            !members && !memberErr ? h("div", { className: "wbn-hint" }, t.loading) : null,
            !members || !members.length ? null : h("ol", { className: "wbn-tl-members" }, members.map(function (task) {
              var status = statusInfo(task.status);
              return h("li", { key: task.id, className: "wbn-tl-member" },
                h("span", { className: "wbn-tl-date" }, task.publishDate || "—"),
                h("button", {
                  type: "button",
                  className: "wbn-link wbn-tl-member-title",
                  onClick: function () { props.onNavigate("tasks", { titleKey: task.title || "" }); },
                }, task.title || t.previewUntitled),
                h("span", { className: "wbn-badge" }, status[lang]));
            })));
        },
      });
      api.call("tasks.timeline", { timelineKey: item.timelineKey })
        .then(result)
        .then(function (rows) { setMembers(Array.isArray(rows) ? rows : []); })
        .catch(function (e) { setMemberErr(String((e && e.message) || e)); });
    }

    var records = data.records;
    var lastPage = Math.max(1, Math.ceil(data.total / 20));

    return h("div", { className: "wbn-root wbn-timeline", "data-wb-layout": "narrow" },
      h("div", { className: "wbn-topbar" },
        h("button", {
          type: "button", className: "wbn-icon", "aria-pressed": searching,
          "aria-label": t.timelineSearch, onClick: function () { setSearching(!searching); },
        }, h(Icon, { name: "search", size: 16 })),
        h("div", { className: "wbn-topbar-title" },
          h("strong", null, t.timelineTitle),
          h("span", { className: "wbn-path" }, records.length + " / " + data.total)),
        h("button", { type: "button", className: "wbn-icon", "aria-label": t.refresh, onClick: function () { setTick(tick + 1); } }, h(Icon, { name: "refresh", size: 16 }))),
      searching ? h("div", { className: "wbn-searchbar" },
        h("input", {
          className: "wbn-input", value: query, placeholder: t.timelineSearch,
          "aria-label": t.timelineSearch,
          onChange: function (event) { setQuery(event.target.value); setPage(1); },
        }),
        h("label", { className: "wbn-switch" },
          h(SW.Switch, { h: h, checked: single, onChange: function () { setSingle(!single); setPage(1); }, label: "" }),
          h("span", null, t.timelineSingletons))) : null,
      h(panelHost.PanelHost, { h: h, React: React, store: stack },
        h("div", { className: "wbn-screen" },
          h("div", { className: "wbn-scroll wbn-tl-list", "data-wb-region": "timeline-list" },
            error ? h("div", { className: "wbn-error", role: "alert" }, error) : null,
            busy && !records.length ? h("div", { className: "wbn-hint" }, t.loading) : null,
            !busy && !error && !records.length ? h("div", { className: "wbn-hint" }, t.timelineEmpty) : null,
            records.map(function (item) {
              return h("button", {
                key: item.timelineKey, type: "button",
                className: "wbn-card wbn-tl-row",
                "data-timeline-key": item.timelineKey,
                onClick: function () { openDetail(item); },
              },
                h("span", { className: "wbn-tl-row-title" }, item.title || t.previewUntitled),
                h("span", { className: "wbn-meta" },
                  h("span", null, t.timelineTasks + " " + (item.taskCount || 0)),
                  h("span", null, t.timelineOpen + " " + (item.openCount || 0)),
                  h("span", null, item.lastActivityDate || "—")));
            }),
            h("nav", { className: "wbn-page" },
              h("button", { type: "button", className: "wbn-btn", disabled: busy || page <= 1, "aria-label": t.timelinePrevious, onClick: function () { setPage(page - 1); } }, "‹"),
              h("span", null, t.page + " " + page + " / " + lastPage),
              h("button", { type: "button", className: "wbn-btn", disabled: busy || page >= lastPage, "aria-label": t.timelineNext, onClick: function () { setPage(page + 1); } }, "›"))))));
  };
};
