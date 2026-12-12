"use strict";
// 内容页的窄档与紧凑档共用这套正文：同一份查询、筛选、面板与详情，只换列表排布。
// layout="single" 单列（≤519），layout="two" 两列（520–759）；壳文件只负责声明档位。
var C = require("../../ui/common.cjs");
var S = require("../../shared/session.cjs");
var P = require("../../shared/parts.cjs");
var PL = require("../../shared/panels.cjs");
var PS = require("../../../../lib/panel-host.cjs");

var DAY_OPTS = [
  { key: "7", label: "最近 7 天", hint: "" },
  { key: "30", label: "最近 30 天", hint: "" },
  { key: "0", label: "全部时间", hint: "" },
];

module.exports = function ItemsFrame(props, layout) {
  var two = layout === "two";
  var h = props.h, React = props.React, api = props.api, lang = props.lang || "zh";
  var pair = S.useViewState(React, api, "items", { source: "", status: "", days: "0", q: "" });
  var vs = pair[0], patch = pair[1];
  var args = { q: vs.q, limit: 100 };
  if (vs.source) args.sourceId = vs.source;
  var q = S.useQuery(React, api, "connector.itemList", args);
  var srcQ = S.useQuery(React, api, "connector.sourceList", {});
  var ps = S.panelsOf(api, "items");
  var tick = React.useState(0);
  React.useEffect(function () {
    return ps.subscribe(function () {
      tick[1](function (n) {
        return n + 1;
      });
    });
  }, [ps]);

  var sources = (srcQ.data && srcQ.data.sources) || [];
  var all = (q.data && q.data.items) || [];
  var rows = all.filter(function (it) {
    if (vs.status && P.itemTone(it) !== vs.status) return false;
    if (vs.days && !P.withinDays(it.publishedAt || it.fetchedAt, Number(vs.days))) return false;
    return true;
  });
  var filtered = !!(vs.source || vs.status || vs.days !== "0");

  function openItem(it) {
    ps.push({
      id: "item-detail",
      kind: "full",
      title: it.title || "内容详情",
      subtitle: it.sourceName || "",
      hideBase: true,
      render: function (ctx) {
        return h(PL.ItemDetail, { h: h, parts: P, item: it, lang: lang, close: ctx.close });
      },
    });
  }

  function openFilter() {
    var srcOpts = [{ key: "", label: "全部来源", hint: "不按来源筛选" }].concat(sources.map(function (s) {
      return { key: s.id, label: s.name, hint: s.driver || "" };
    }));
    ps.push({
      id: "items-filter",
      kind: "bottom",
      title: "筛选内容",
      height: "72%",
      render: function (ctx) {
        return h(PL.OptionSheet, {
          h: h,
          C: C,
          React: React,
          value: { source: vs.source, status: vs.status, days: vs.days },
          groups: [
            { key: "source", title: "来源", options: srcOpts },
            {
              key: "status",
              title: "可打开",
              options: [
                { key: "", label: "全部", hint: "" },
                { key: "link", label: "有原文链接", hint: "点开能跳原文" },
                { key: "text", label: "只有摘要", hint: "没有原文链接" },
              ],
            },
            { key: "days", title: "时间", options: DAY_OPTS },
          ],
          onPick: function (group, key) {
            var next = {};
            next[group] = key;
            patch(next);
            if (group === "source") ctx.close();
          },
        });
      },
    });
  }

  var body;
  if (q.error && !q.hasData) {
    body = h(P.ErrorState, { h: h, React: React, lang: lang, error: q.error, onRetry: q.refresh });
  } else if (q.loading && !q.hasData) {
    body = h(P.LoadingState, { h: h, React: React, lang: lang });
  } else if (!rows.length) {
    // 先判筛选空：来源筛完筛空不是「还没有内容」，提示要更精确（换筛选/清筛选）。
    body = h(P.EmptyState, {
      h: h,
      React: React,
      lang: lang,
      title: "没有符合筛选的内容",
      description: "换一个来源、可打开状态或时间范围，或清除筛选看全部。",
      actionLabel: "清除筛选",
      onAction: function () { patch({ source: "", status: "", days: "0" }); },
    });
  } else if (!all.length) {
    body = h(P.EmptyState, {
      h: h,
      React: React,
      lang: lang,
      title: "还没有内容",
      description: "先去来源页运行一次抓取，抓到的新内容会出现在这里。",
    });
  } else {
    body = h("div", { className: two ? "wbc-items-list wbc-items-grid-2" : "wbc-items-list" }, rows.map(function (it) {
      return h(P.ItemCard, { key: it.id, h: h, C: C, item: it, lang: lang, onOpen: openItem });
    }));
  }

  var page = h("div", { className: "wbc-wrap wbc-narrow-page" }, [
    h(P.TopBar, {
      key: "bar",
      h: h,
      title: "内容",
      sub: all.length + " 条" + (filtered ? "（已筛选）" : ""),
      actions: [
        h(C.Btn, { key: "s", h: h, "aria-label": "搜索内容", onClick: function () {
          ps.push({
            id: "items-search",
            kind: "full",
            title: "搜索内容",
            hideBase: true,
            render: function (ctx) {
              return h(PL.SearchSheet, {
                h: h,
                C: C,
                React: React,
                value: vs.q,
                label: "标题或摘要关键词",
                placeholder: "输入关键词",
                onSubmit: function (v) { patch({ q: v }); ctx.close(); },
                onClear: function () { patch({ q: "" }); },
              });
            },
          });
        } }, "搜索"),
        h(C.Btn, { key: "f", h: h, className: filtered ? "is-on" : undefined, onClick: openFilter }, filtered ? "筛选 · 已筛选" : "筛选"),
        h(C.Btn, { key: "r", h: h, "aria-label": "刷新内容", onClick: q.refresh }, "刷新"),
      ],
    }),
    h(P.NoticeBar, { key: "notice", h: h, C: C, notice: S.sessionOf(api).notice, onDismiss: function () { S.setNotice(api, null); } }),
    q.error && q.hasData ? h(C.Notice, { key: "err", h: h, kind: "error", text: q.error }) : null,
    body,
    h("div", { key: "gap", className: "wbc-narrow-gap" }),
  ]);

  return h("div", { className: two ? "wbc-shell wbc-items-compact" : "wbc-shell wbc-items-narrow" }, h(PS.PanelHost, { h: h, React: React, store: ps }, page));
};
