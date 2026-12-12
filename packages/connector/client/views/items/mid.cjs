"use strict";
// 内容中档（760–899）：左边内容清单、右边选中内容详情，列表与详情并存；
// 列表只留标题/来源/时间/可打开徽标，摘要与正文放到右侧，不产生第二层 push。
var C = require("../../ui/common.cjs");
var S = require("../../shared/session.cjs");
var P = require("../../shared/parts.cjs");
var PL = require("../../shared/panels.cjs");
var PS = require("../../../../lib/panel-host.cjs");

module.exports = function ItemsMid(props) {
  var h = props.h, React = props.React, api = props.api, lang = props.lang || "zh";
  var pair = S.useViewState(React, api, "items", { source: "", status: "", days: "0", q: "", selected: "" });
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
  var current = rows.filter(function (x) { return x.id === vs.selected; })[0] || rows[0] || null;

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
            {
              key: "days",
              title: "时间",
              options: [
                { key: "7", label: "最近 7 天", hint: "" },
                { key: "30", label: "最近 30 天", hint: "" },
                { key: "0", label: "全部时间", hint: "" },
              ],
            },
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
      title: "还没有内容",
      description: "先去来源页运行一次抓取，抓到的新内容会出现在这里。",
    });
  } else if (!rows.length) {
    list = h(P.EmptyState, {
      h: h,
      React: React,
      lang: lang,
      title: "没有符合筛选的内容",
      description: "换一个来源、可打开状态或时间范围，或清除筛选看全部。",
      actionLabel: "清除筛选",
      onAction: function () { patch({ source: "", status: "", days: "0" }); },
    });
  } else {
    list = h("div", { className: "wbc-item-rows" }, rows.map(function (it) {
      var on = current && current.id === it.id;
      return h("div", {
        key: it.id,
        className: "wbc-item-row",
        "data-active": on ? "1" : "0",
        role: "button",
        tabIndex: 0,
        onClick: function () { patch({ selected: it.id }); },
        onKeyDown: function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); patch({ selected: it.id }); } },
      }, [
        h("strong", { key: "t", className: "wbc-item-row-title" }, it.title || "（无标题）"),
        h("span", { key: "m", className: "wbc-item-row-meta" }, (it.sourceName || "未知来源") + " · " + P.shortTime(it.publishedAt || it.fetchedAt, lang)),
        h(C.Pill, { key: "b", h: h, kind: P.itemTone(it) === "link" ? "ok" : "warn" }, P.itemBadge(it)),
      ]);
    }));
  }

  var detail;
  if (!current) {
    detail = h("div", { className: "wbc-item-detail-empty" }, h(C.Empty, { h: h, text: "选中左侧内容查看详情" }));
  } else {
    detail = h("div", { className: "wbc-item-detail" }, h(PL.ItemDetail, {
      key: "d",
      h: h,
      parts: P,
      item: current,
      lang: lang,
    }));
  }

  var page = h("div", { className: "wbc-wrap wbc-narrow-page" }, [
    h(P.TopBar, {
      key: "bar",
      h: h,
      title: "内容",
      sub: all.length + " 条" + (filtered ? "（已筛选）" : ""),
      actions: [
        h(C.Btn, { key: "f", h: h, className: filtered ? "is-on" : undefined, onClick: openFilter }, filtered ? "筛选 · 已筛选" : "筛选"),
        h(C.Btn, { key: "r", h: h, "aria-label": "刷新内容", onClick: q.refresh }, "刷新"),
      ],
    }),
    h(P.NoticeBar, { key: "notice", h: h, C: C, notice: S.sessionOf(api).notice, onDismiss: function () { S.setNotice(api, null); } }),
    q.error && q.hasData ? h(C.Notice, { key: "err", h: h, kind: "error", text: q.error }) : null,
    h("div", { key: "split", className: "wbc-items-split" }, [list, detail]),
  ]);

  return h("div", { className: "wbc-shell wbc-items-mid" }, h(PS.PanelHost, { h: h, React: React, store: ps }, page));
};
