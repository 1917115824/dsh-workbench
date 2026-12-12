"use strict";
/**
 * 记录页四个形态壳共用的外框：唯一滚动叶子、筛选 chip、提示、弹层、抽屉层与滚动恢复。
 *
 * 壳只决定 toolbar 与 body 的结构；外框不读宽度，也不做任何 if (宽度) 分支。
 */
var panelHost = require("../../../../lib/panel-host.cjs");
var filterSheet = require("./filter.cjs");
var form = require("./form.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");

/**
 * opts: { ctrl, props, toolbar, body, shellClass?, sheetForm?, chips?,
 *         bottomBar?, placeBottom?: "fixed" | "inline", lang? }
 *
 * 底条只有「记一笔」一处：窄档贴视口底（fixed），紧凑档跟在内容流末（inline）。
 * 筛选只从顶栏按钮进入同一个底部面板；chip 横滑条在 v2 里不再使用。
 */
function frame(h, React, C, F, opts) {
  var ctrl = opts.ctrl;
  var props = opts.props;
  var state = ctrl.state;
  var actions = ctrl.actions;
  var pageRef = React.useRef ? React.useRef(null) : { current: null };

  // 换壳重挂后把上一次的滚动位置还回去；滚动过程不写回 React 状态，避免每帧重渲染。
  React.useEffect(function () {
    if (pageRef.current) pageRef.current.scrollTop = actions.getScroll();
  }, []);

  function onScroll(event) {
    actions.setScroll(event.currentTarget.scrollTop);
  }

  var chips = opts.chips && ctrl.activeFilters.length
    ? h("div", { className: "wbsal-chips" }, ctrl.activeFilters.map(function (item) {
      return h("span", { key: item.key, className: "wbsal-chip" }, item.label,
        h("button", {
          type: "button", className: "wbsal-chip-x", "aria-label": "移除筛选：" + item.label,
          onClick: function () { actions.clearFilter(item.key); },
        }, "×"));
    }))
    : null;

  var fixed = !!opts.bottomBar && opts.placeBottom !== "inline";
  var page = h("div", {
    className: "wbsal-page",
    ref: pageRef,
    onScroll: onScroll,
    // 贴底底条会盖住最后一张卡：给滚动区补一段安全留白。
    style: fixed ? SB.spacerStyle() : undefined,
  },
    opts.toolbar,
    chips,
    h(C.Notice, { h: h, kind: state.msg && state.msg.kind, text: state.msg && !state.form ? state.msg.text : "" }),
    opts.body,
    fixed ? null : opts.bottomBar,
    form.renderModal(h, React, C, F, props, state, actions, {
      items: ctrl.items,
      sheet: !!opts.sheetForm,
    }));

  return h("div", { className: "wbsal-shell" + (opts.shellClass ? " " + opts.shellClass : "") },
    h(panelHost.PanelHost, { h: h, React: React, store: ctrl.panels }, page),
    fixed ? opts.bottomBar : null,
    filterSheet.renderFilterSheet({
      h: h, React: React, C: C,
      open: state.filterOpen,
      draft: state.draftFilter,
      changed: ctrl.filterChanged,
      total: ctrl.total,
      lang: opts.lang,
      setDraft: actions.setDraftFilter,
      onClose: function () { actions.setFilterOpen(false); },
      onApply: actions.applyFilters,
    }));
}

module.exports = { frame: frame };
