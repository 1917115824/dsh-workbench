// 统计页样式：只写像素与卡片框，列数与摆法由各档壳决定。
var CSS = `
.wbi-stats{display:flex;flex-direction:column;gap:10px;min-width:0;padding:12px 12px 18px;color:inherit;--wbs-gap:10px}
.wbi-stats .wbi-body{display:flex;flex-direction:column;gap:10px;min-width:0}
.wbi-stats .wbs-topbar{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap}
.wbi-stats .wbs-topbar h2{font-size:16px;margin:0;white-space:nowrap}
.wbi-stats .wbs-grow{flex:1;min-width:0}
.wbi-stats .wbs-chip{font-size:11.5px;color:var(--wb-muted);border:1px solid var(--wb-line);border-radius:999px;padding:3px 9px;white-space:nowrap}
.wbi-stats .wbs-chip[data-off="1"]{opacity:.6}
.wbi-stats .wbs-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--wbs-gap);min-width:0}
.wbi-stats .wbs-kpis.is-two{grid-template-columns:repeat(2,minmax(0,1fr))}
.wbi-stats .wbs-cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--wbs-gap);min-width:0;align-items:start}
.wbi-stats .wbs-cols.is-one{grid-template-columns:minmax(0,1fr)}
.wbi-stats .wbs-recent{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px;min-width:0}
.wbi-stats .wbs-recent li{display:flex;align-items:center;gap:10px;min-width:0;min-height:36px;padding:0 2px;border-bottom:1px solid var(--wb-line);font-size:12.5px}
.wbi-stats .wbs-recent li:last-child{border-bottom:0}
.wbi-stats .wbs-recent-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbi-stats .wbs-recent-qty{font-variant-numeric:tabular-nums;font-weight:600;flex:none;min-width:34px;text-align:right}
.wbi-stats .wbs-recent-time{color:var(--wb-muted);font-size:11px;flex:none;font-variant-numeric:tabular-nums}
.wbi-stats .wbs-empty-note{margin:4px 0;font-size:12px;color:var(--wb-muted);line-height:1.55}
.wbi-stats .wbs-panel{display:flex;flex-direction:column;gap:10px;padding:2px 14px 14px}
.wbi-stats .wbs-panel-text{margin:6px 0 0;font-size:12.5px;line-height:1.65;color:var(--wb-text,inherit)}
.wbi-stats .wbs-panel-line{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:var(--wb-muted)}
.wbi-stats .wbs-panel-line b{color:var(--wb-text,inherit);font-variant-numeric:tabular-nums}
.wbi-stats-narrow{padding:10px 10px 16px;--wbs-gap:8px}
.wbi-stats-narrow .wbs-topbar h2{font-size:15px}
.wbi-stats-mid{padding:12px 12px 18px}
.wbi-stats-wide{padding:16px 18px 22px;--wbs-gap:12px}
`;

module.exports = { CSS: CSS };
