"use strict";

/**
 * 收件箱的共享部件入口：三档窄屏壳与宽档都从这里拿行、分组、面板与底条。
 *
 * 壳只决定「放在哪、多宽、展开露几行」，部件本身不分档；分档差异通过 opts（例如
 * groupCap、clamp）传进来，而不是在部件里读宽度。
 *
 * 为了守住单文件规模，部件按职责拆成四个文件：
 * - format.cjs：时间/来源/级别等文案小工具；
 * - panels.cjs：面板正文与打开面板的函数（bottom 改条件、full 读一条）；
 * - cards.cjs：消息卡、同来源组、分组行；
 * - bars.cjs：顶栏、提示条、底条与批量动作。
 * 本文件只保留把卡片流串起来的 listFlow，并统一再导出，调用方仍只 require 这一份。
 */

var CL = require("../../../../lib/card-list.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");
var format = require("./format.cjs");
var panels = require("./panels.cjs");
var cards = require("./cards.cjs");
var bars = require("./bars.cjs");

var rowsOf = cards.rowsOf;
var msgCard = cards.msgCard;
var groupCard = cards.groupCard;
var noticeBar = bars.noticeBar;

function listFlow(m, opts) {
  var h = m.h;
  var t = m.t;
  var options = opts || {};
  var rows = rowsOf(m, options);
  var table = {};
  rows.forEach(function (row) { table[row.key] = row; });
  return h("div", {
    className: "wbm-flow",
    key: "flow",
    // 窄档底条是 fixed 的：给滚动区留出与底条等高的空隙，否则最后一张卡会被压在底条下面。
    style: options.reserveBar ? { paddingBottom: SB.spacerStyle() } : undefined,
    onScroll: function (event) {
      if (options.onScroll) options.onScroll(event);
      else m.actions.rememberScroll(event.currentTarget);
    },
    ref: options.scrollRef,
  }, [
    noticeBar(m),
    h(CL.CardList, {
      key: "list",
      h: h,
      React: m.React,
      items: rows,
      keyOf: function (row) { return row.key; },
      loading: m.loading,
      error: m.error,
      errorText: m.error,
      onRetry: function () { m.actions.refresh(); },
      retryLabel: t.retry,
      empty: [t.empty, h("div", { className: "wbm-empty-hint", key: "h" }, t.emptyHint)],
      hasMore: m.hasMore,
      onLoadMore: function () { m.actions.more(); },
      moreLabel: m.loadingMore ? t.loading : t.more,
      endLabel: m.records.length ? t.noMore : "",
      skeletonCount: 3,
      renderItem: function (row) {
        if (!table[row.key]) return null;
        return row.kind === "group"
          ? groupCard(m, row, options)
          : msgCard(m, row.rec, options);
      },
      onItemClick: null,
      onItemLongPress: options.selectable === false ? null : function (row) {
        if (!row || row.kind !== "msg") return;
        if (!m.selecting) m.actions.setSelecting(true);
        m.actions.toggleSelect(row.rec.id);
      },
    }),
  ]);
}

module.exports = {
  Btn: bars.Btn,
  LONG_CHARS: format.LONG_CHARS,
  isLong: format.isLong,
  fmt: format.fmt,
  timeText: format.timeText,
  sourceLabel: format.sourceLabel,
  attachmentsOf: format.attachmentsOf,
  topBar: bars.topBar,
  msgCard: cards.msgCard,
  groupCard: cards.groupCard,
  rowsOf: cards.rowsOf,
  listFlow: listFlow,
  noticeBar: bars.noticeBar,
  selectionBar: bars.selectionBar,
  readAllBar: bars.readAllBar,
  openFilters: panels.openFilters,
  openSearch: panels.openSearch,
  openReader: panels.openReader,
  openDelete: panels.openDelete,
};
