"use strict";
// 运行记录中档（760–899）：左边时间线、右边选中运行详情，列表与详情并存。
// 时间线依然是主结构，右侧只补展开内容，不把记录压回表格。
var C = require("../../ui/common.cjs");
var S = require("../../shared/session.cjs");
var P = require("../../shared/parts.cjs");
var PL = require("../../shared/panels.cjs");
var PS = require("../../../../lib/panel-host.cjs");

module.exports = function RunsMid(props) {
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
  var current = rows.filter(function (r) { return r.id === vs.detail; })[0] || rows[0] || null;
  var currentName = current ? P.sourceNameOf(sources, current.sourceId) : "";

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

  var list;
  if (q.error && !q.hasData) {
    list = h(P.ErrorState, { h: h, React: React, lang: lang, error: q.error, onRetry: q.refresh });
  } else if (q.loading && !q.hasData) {
    list = h(P.LoadingState, { h: h, React: React, lang: lang });
  } else if (!all.length) {
    list = h(P.EmptyState, {
      h: h,
      React: React,
      lang: lang,
      title: "还没有运行记录",
      description: "在来源页点一次「运行全部」或「重跑」，这里会按时间倒序记录每次抓取。",
    });
  } else if (!rows.length) {
    list = h(P.EmptyState, {
      h: h,
      React: React,
      lang: lang,
      title: "没有符合筛选的运行",
      description: "换一个状态或来源，或清除筛选看全部记录。",
      actionLabel: "清除筛选",
      onAction: function () { patch({ status: "", source: "" }); },
    });
  } else {
    list = h("div", { className: "wbc-timeline" }, groups.map(function (g) {
      return h("section", { key: g.key, className: "wbc-day" }, [
        h("h3", { key: "h", className: "wbc-day-head" }, [g.label, h("span", { key: "c", className: "wbc-day-count" }, g.items.length + " 次")]),
        g.items.map(function (run) {
          var on = current && current.id === run.id;
          return h("div", { key: run.id, className: "wbc-run-wrap", "data-active": on ? "1" : "0" }, h(P.RunItem, {
            h: h,
            C: C,
            run: run,
            lang: lang,
            open: false,
            sourceName: P.sourceNameOf(sources, run.sourceId),
            onToggle: function (id) { patch({ detail: id }); },
            onRerun: rerun,
          }));
        }),
      ]);
    }));
  }

  var detail;
  if (!current) {
    detail = h("div", { className: "wbc-runs-detail-empty" }, h(C.Empty, { h: h, text: "选中左侧一条记录查看详情" }));
  } else {
    detail = h("div", { className: "wbc-runs-detail" }, [
      h("div", { key: "h", className: "wbc-runs-detail-head" }, [
        h("span", { key: "d", className: "wbc-run-dot", "data-tone": P.runTone(current.status), "aria-hidden": "true" }),
        h("strong", { key: "t" }, P.runStatusLabel(current.status)),
        h("span", { key: "s", className: "wbc-muted" }, currentName),
      ]),
      h(PL.RunDetail, { key: "b", h: h, parts: P, run: current, sourceName: currentName, lang: lang }),
      current.status === "error" ? h(C.Btn, { key: "r", h: h, kind: "danger", onClick: function () { rerun(current); } }, "重跑这条来源") : null,
    ]);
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
    h("div", { key: "split", className: "wbc-runs-split" }, [list, detail]),
  ]);

  return h("div", { className: "wbc-shell wbc-runs-mid" }, h(PS.PanelHost, { h: h, React: React, store: ps }, page));
};
