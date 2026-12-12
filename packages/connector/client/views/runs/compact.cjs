"use strict";
// 运行记录紧凑档（520–759）：仍然是一条时间线，但按天分组、行更宽，触发方式与来源名
// 直接写在行上；筛选固定进底面板，不额外占主平面一行。
var C = require("../../ui/common.cjs");
var S = require("../../shared/session.cjs");
var P = require("../../shared/parts.cjs");
var PL = require("../../shared/panels.cjs");
var PS = require("../../../../lib/panel-host.cjs");

module.exports = function RunsCompact(props) {
  var h = props.h, React = props.React, api = props.api, lang = props.lang || "zh";
  var pair = S.useViewState(React, api, "runs", { status: "", source: "", open: "", detail: "" });
  var vs = pair[0], patch = pair[1];
  var q = S.useQuery(React, api, "connector.runList", { limit: 100 });
  var srcQ = S.useQuery(React, api, "connector.sourceList", {});
  var ps = S.panelsOf(api, "runs");
  var tick = React.useState(0);
  React.useEffect(function () {
    return ps.subscribe(function () {
      tick[1](function (n) {
        return n + 1;
      });
    });
  }, [ps]);

  var sources = (srcQ.data && srcQ.data.sources) || [];
  var all = P.runsSorted((q.data && q.data.runs) || []);
  var rows = all.filter(function (r) {
    if (vs.status && P.runTone(r.status) !== vs.status) return false;
    if (vs.source && r.sourceId !== vs.source) return false;
    return true;
  });
  var groups = P.groupRunsByDay(rows, lang);
  var filtered = !!(vs.status || vs.source);

  function openRunDetail(run) {
    var name = P.sourceNameOf(sources, run.sourceId);
    ps.push({
      id: "run-detail",
      kind: "full",
      title: "运行详情",
      subtitle: name + " · " + P.shortTime(run.startedAt, lang),
      hideBase: true,
      render: function (ctx) {
        return h(PL.RunDetail, { h: h, parts: P, run: run, sourceName: name, lang: lang, close: ctx.close });
      },
    });
  }

  function openFilter() {
    var srcOpts = [{ key: "", label: "全部来源", hint: "不按来源筛选" }].concat(sources.map(function (s) {
      return { key: s.id, label: s.name, hint: s.driver || "" };
    }));
    ps.push({
      id: "runs-filter",
      kind: "bottom",
      title: "筛选",
      height: "62%",
      render: function (ctx) {
        return h(PL.OptionSheet, {
          h: h,
          C: C,
          React: React,
          value: { status: vs.status, source: vs.source },
          groups: [
            {
              key: "status",
              title: "运行状态",
              options: [
                { key: "", label: "全部状态", hint: "不按状态筛选" },
                { key: "ok", label: "成功", hint: "只留成功运行" },
                { key: "danger", label: "失败", hint: "只留失败运行" },
              ],
            },
            { key: "source", title: "来源", options: srcOpts },
          ],
          onPick: function (group, key) {
            var next = {};
            next[group] = key;
            patch(next);
            if (group === "status") ctx.close();
          },
        });
      },
    });
  }

  function rerun(run) {
    var src = sources.filter(function (x) { return x.id === run.sourceId; })[0];
    if (!src) {
      S.setNotice(api, { tone: "error", text: "来源已删除，无法重跑" });
      return;
    }
    S.runSource(api, src).then(
      function () { S.setNotice(api, { tone: "ok", text: "已重跑「" + src.name + "」" }); },
      function (e) { S.setNotice(api, { tone: "error", text: C.errText(e) }); },
    );
  }

  var body;
  if (q.error && !q.hasData) {
    body = h(P.ErrorState, { h: h, React: React, lang: lang, error: q.error, onRetry: q.refresh });
  } else if (q.loading && !q.hasData) {
    body = h(P.LoadingState, { h: h, React: React, lang: lang });
  } else if (!all.length) {
    body = h(P.EmptyState, {
      h: h,
      React: React,
      lang: lang,
      title: "还没有运行记录",
      description: "在来源页点一次「运行全部」或「重跑」，这里会按时间倒序记录每次抓取。",
    });
  } else if (!rows.length) {
    body = h(P.EmptyState, {
      h: h,
      React: React,
      lang: lang,
      title: "没有符合筛选的运行",
      description: "换一个状态或来源，或清除筛选看全部记录。",
      actionLabel: "清除筛选",
      onAction: function () { patch({ status: "", source: "" }); },
    });
  } else {
    body = h("div", { className: "wbc-timeline wbc-timeline-wide" }, groups.map(function (g) {
      return h("section", { key: g.key, className: "wbc-day" }, [
        h("h3", { key: "h", className: "wbc-day-head" }, [g.label, h("span", { key: "c", className: "wbc-day-count" }, g.items.length + " 次")]),
        g.items.map(function (run) {
          return h(P.RunItem, {
            key: run.id,
            h: h,
            C: C,
            run: run,
            lang: lang,
            open: vs.open === run.id,
            sourceName: P.sourceNameOf(sources, run.sourceId),
            onToggle: function (id) { patch({ open: vs.open === id ? "" : id }); },
            onRerun: rerun,
            onOpenDetail: openRunDetail,
          });
        }),
      ]);
    }));
  }

  var page = h("div", { className: "wbc-wrap wbc-narrow-page" }, [
    h(P.TopBar, {
      key: "bar",
      h: h,
      title: "运行记录",
      sub: all.length + " 次" + (filtered ? "（已筛选）" : ""),
      actions: [
        h(C.Btn, { key: "f", h: h, className: filtered ? "is-on" : undefined, onClick: openFilter }, filtered ? "筛选 · 已筛选" : "筛选"),
        h(C.Btn, { key: "r", h: h, "aria-label": "刷新运行记录", onClick: q.refresh }, "刷新"),
      ],
    }),
    h(P.NoticeBar, { key: "notice", h: h, C: C, notice: S.sessionOf(api).notice, onDismiss: function () { S.setNotice(api, null); } }),
    q.error && q.hasData ? h(C.Notice, { key: "err", h: h, kind: "error", text: q.error }) : null,
    body,
    h("div", { key: "gap", className: "wbc-narrow-gap" }),
  ]);

  return h("div", { className: "wbc-shell wbc-runs-compact" }, h(PS.PanelHost, { h: h, React: React, store: ps }, page));
};
