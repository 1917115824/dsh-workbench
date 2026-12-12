// 标签统计页图表：基件统一由 lib/stats-charts.cjs 提供。
// 这里补插件差异：四档壳的结构规则（写在 .wbg-stats-<档> 根类名上，不用 @media）、
// TopList 两栏/卡内滚样式，以及数据项 note 在图例/提示里的展示。颜色只取主题 token。
"use strict";

var lib = require("../../../lib/stats-charts.cjs");

var EXTRA_STYLES = [
    ".@-ghost{appearance:none;border:1px solid var(--wb-border);background:var(--wb-card);color:var(--wb-muted);border-radius:8px;font-size:12px;padding:6px 10px;cursor:pointer}",
    ".@-ghost:hover{border-color:var(--wb-accent);color:var(--wb-accent)}",
    // wide：左 Top 榜 + 右统计两栏；mid/compact/narrow 的壳会把正文改成单列流。
    ".@-stats-columns{display:flex;gap:12px;align-items:flex-start}",
    ".@-top-column{flex:0 0 32%;min-width:0}.@-stats-main{flex:1;min-width:0}",
    ".@-top-scroll{max-height:min(64vh,720px);overflow-y:auto;overscroll-behavior:contain}",
    ".@-top-head,.@-top-row{display:grid;grid-template-columns:28px minmax(0,1fr) 44px;gap:6px;align-items:center;height:28px;box-sizing:border-box;font-size:12px;text-align:left}",
    ".@-top-head{position:sticky;top:0;z-index:1;background:var(--wb-card);color:var(--wb-muted);border-bottom:1px solid var(--wb-border)}",
    ".@-top-row{appearance:none;width:100%;padding:0;border:0;background:transparent;color:inherit;cursor:pointer;font-family:inherit}",
    ".@-top-row:hover{background:var(--wb-surface)}.@-top-row:focus-visible{outline:2px solid var(--wb-accent);outline-offset:-2px}",
    ".@-top-name{position:relative;min-width:0;height:24px;line-height:24px}.@-top-label{position:relative;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".@-top-fill{position:absolute;left:0;top:3px;bottom:3px;border-radius:3px;background:color-mix(in srgb,var(--wb-accent) 14%,transparent)}",
    ".@-top-rank{color:var(--wb-muted);font-variant-numeric:tabular-nums}.@-top-count{text-align:right;font-variant-numeric:tabular-nums}",
    ".@-stats-main>.@-span-6:first-child{grid-column:span 12}",
    ".@-leg-note{font-style:normal;font-size:11px;color:var(--wb-muted);margin-left:2px}",
    // ghost 按钮在本页沿用原inline-block外观，避免基件的 inline-flex 改变基线对齐。
    ".@-ghost{display:inline-block}",
    // KPI 列数由壳传类名决定（wide/mid 4 列，compact/narrow 2 列），覆盖基件 ≤899 的兜底两列。
    ".@-kpis-4{grid-template-columns:repeat(4,minmax(0,1fr))}",
    ".@-kpis-2{grid-template-columns:repeat(2,minmax(0,1fr))}",
    // 单列流：mid/compact/narrow 的正文容器改为竖向排列（结构规则只写在壳根类名上）。
    ".wbg-stats-mid .wbg-stats-flow,.wbg-stats-compact .wbg-stats-flow,.wbg-stats-narrow .wbg-stats-flow{display:flex;flex-direction:column}",
    ".wbg-stats-mid .wbg-top-card,.wbg-stats-compact .wbg-top-card,.wbg-stats-narrow .wbg-top-card{min-width:0}",
    // ≤519：Top 榜卡内滚收紧到 min(48vh,420px)（69 §3.3）。
    ".wbg-stats-narrow .wbg-top-scroll{max-height:min(48vh,420px)}",
    // 像素细节（字号/内边距/名称折行）走容器查询，不含结构开关。
    ":where([data-wb-lt600]) .wbg-stats .wbg-scard{padding:12px}",
    ":where([data-wb-lt600]) .wbg-stats .wbg-ctitle{font-size:12.5px}",
    ":where([data-wb-lt600]) .wbg-stats .wbg-table th,:where([data-wb-lt600]) .wbg-stats .wbg-table td{padding-left:6px;padding-right:6px}",
    ":where([data-wb-lt600]) .wbg-stats .wbg-date{width:104px}",
    ":where([data-wb-lt600]) .wbg-stats .wbg-c-name{white-space:normal;overflow-wrap:anywhere;word-break:break-word}",
];

module.exports = {
  colors: lib.colors,
  makeCharts: function (prefix) {
    return lib.makeCharts(prefix, { styles: EXTRA_STYLES, showNote: true });
  },
};
