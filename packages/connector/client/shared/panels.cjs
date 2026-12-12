"use strict";
// 面板正文：来源动作、搜索、筛选选项、运行详情与内容详情。
// 这些组件只收数据与回调，打开/关闭由各壳的 panelHost store 管，正文不自己造抽屉。
function OptionSheet(props) {
  var h = props.h;
  var value = props.value || {};
  return h("div", { className: "wbc-sheet" }, (props.groups || []).map(function (g) {
    return h("div", { key: g.key, className: "wbc-sheet-group" }, [
      h("div", { key: "t", className: "wbc-sheet-title" }, g.title),
      h("div", { key: "o", className: "wbc-opts" }, (g.options || []).map(function (op) {
        var on = value[g.key] === op.key;
        return h("button", {
          key: op.key,
          type: "button",
          className: "wbc-opt",
          "data-on": on ? "1" : "0",
          onClick: function () { props.onPick(g.key, op.key); },
        }, [
          h("span", { key: "l", className: "wbc-opt-label" }, op.label),
          op.hint ? h("span", { key: "h", className: "wbc-opt-hint" }, op.hint) : null,
          h("span", { key: "c", className: "wbc-opt-check", "aria-hidden": "true" }, on ? "✓" : ""),
        ]);
      })),
    ]);
  }));
}

function SearchSheet(props) {
  var h = props.h, C = props.C;
  var q = props.React.useState(props.value || "");
  return h("div", { className: "wbc-sheet" }, [
    h("label", { key: "l", className: "wbc-sheet-search" }, [
      h("span", { key: "s", className: "wbc-sheet-title" }, props.label || "搜索"),
      h("input", {
        key: "i",
        type: "search",
        value: q[0],
        autoFocus: true,
        placeholder: props.placeholder || "输入关键词",
        onChange: function (e) { q[1](e.target.value); },
        onKeyDown: function (e) { if (e.key === "Enter") props.onSubmit(q[0]); },
      }),
    ]),
    h("div", { key: "a", className: "wbc-sheet-acts" }, [
      h(C.Btn, { key: "c", h: h, onClick: function () { q[1](""); props.onClear(); } }, "清除"),
      h(C.Btn, { key: "s", h: h, kind: "primary", onClick: function () { props.onSubmit(q[0]); } }, "搜索"),
    ]),
  ]);
}

/** 来源动作面板：四个动作，删除走确认浮层，不在这里直接删。 */
function SourceActions(props) {
  var h = props.h, C = props.C, src = props.src;
  var paused = src.enabled === false;
  function act(key, label, onClick, danger) {
    return h(C.Btn, { key: key, h: h, kind: danger ? "danger" : undefined, className: "wbc-sheet-act", onClick: onClick }, label);
  }
  return h("div", { className: "wbc-sheet" }, [
    h("div", { key: "m", className: "wbc-sheet-meta" }, [
      (src.driver || "—") + " · " + (src.scheduleSec ? "每 " + src.scheduleSec + " 秒" : "仅手动/推送"),
      h("span", { key: "d", className: "wbc-sheet-dot" }),
      "上次 " + (props.lastRunText || "—"),
    ]),
    h("div", { key: "a", className: "wbc-sheet-acts" }, [
      act("edit", "编辑来源", props.onEdit),
      act("runs", "查看运行记录", props.onRuns),
      act("pause", paused ? "启用来源" : "暂停来源", props.onPause),
      act("del", "删除来源", props.onDelete, true),
    ]),
  ]);
}

function RunDetail(props) {
  var h = props.h, P = props.parts;
  var run = props.run;
  return h("div", { className: "wbc-detail" }, [
    h("div", { key: "h", className: "wbc-detail-head" }, [
      h("span", { key: "s", className: "wbc-run-dot", "data-tone": P.runTone(run.status), "aria-hidden": "true" }),
      h("strong", { key: "t" }, P.runStatusLabel(run.status)),
      h("span", { key: "m", className: "wbc-detail-meta" }, props.sourceName || ""),
    ]),
    h("dl", { key: "d", className: "wbc-detail-list" }, [
      h("div", { key: "start", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "开始"), h("dd", { key: "v" }, P.shortTime(run.startedAt, props.lang))]),
      h("div", { key: "fin", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "完成"), h("dd", { key: "v" }, run.finishedAt ? P.shortTime(run.finishedAt, props.lang) : "—")]),
      h("div", { key: "dur", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "耗时"), h("dd", { key: "v" }, P.duration(run) || "—")]),
      h("div", { key: "tr", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "触发"), h("dd", { key: "v" }, P.triggerLabel(run.trigger))]),
      h("div", { key: "cnt", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "抓取/新增/更新/跳过"), h("dd", { key: "v" }, [run.fetched || 0, run.inserted || 0, run.updated || 0, run.skipped || 0].join(" / "))]),
    ]),
    run.error ? h("pre", { key: "e", className: "wbc-detail-error" }, run.error) : null,
  ]);
}

function ItemDetail(props) {
  var h = props.h, P = props.parts;
  var item = props.item;
  return h("div", { className: "wbc-detail" }, [
    h("h3", { key: "t", className: "wbc-detail-title" }, item.title || "（无标题）"),
    h("div", { key: "m", className: "wbc-detail-meta" }, [
      item.sourceName || "未知来源",
      " · ",
      P.shortTime(item.publishedAt || item.fetchedAt, props.lang),
    ]),
    item.url ? h("a", { key: "u", className: "wbc-link wbc-detail-link", href: item.url, target: "_blank", rel: "noreferrer" }, "打开原文") : null,
    item.summary ? h("p", { key: "s", className: "wbc-detail-sum" }, item.summary) : null,
    h("div", { key: "c", className: "wbc-detail-body" }, item.content || item.summary || "这条内容没有正文，只有摘要。"),
  ]);
}

module.exports = {
  OptionSheet: OptionSheet,
  SearchSheet: SearchSheet,
  SourceActions: SourceActions,
  RunDetail: RunDetail,
  ItemDetail: ItemDetail,
};
