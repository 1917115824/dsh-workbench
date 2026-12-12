"use strict";
/**
 * calendar 客户端样式（v2）。
 *
 * 结构（谁在左谁在右、谁显示谁不显示）全部由变体决定；这里只写像素级细节，
 * 窄档微调用 `@container wbca`（内边距、字号、圆点、圆角），不改布局、不藏内容。
 * 颜色一律取 --wb-* token；日历自带的颜色只用在 8px 圆点与事件卡左侧色条上。
 */
var base = require("../../../lib/client-base-styles.cjs")("wbca");

var SHELL = [
  // 壳根：唯一的高度与容器查询上下文；内部只有「顶栏 / 日期区 / 滚动页」三段。
  ".wbca-shell{container-type:inline-size;container-name:wbca;display:flex;flex-direction:column;width:100%;height:100%;min-height:0;overflow:hidden;background:var(--wb-surface);color:var(--wb-text)}",
  ".wbca-top{flex:none;display:flex;align-items:center;gap:6px;padding:10px 12px;min-height:48px;border-bottom:1px solid var(--wb-line);background:var(--wb-card)}",
  ".wbca-top-title{flex:1;min-width:0;font-size:16px;font-weight:600;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".wbca-top-sub{font-size:12px;color:var(--wb-muted);white-space:nowrap}",
  ".wbca-iconbtn{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:40px;min-height:40px;padding:0 8px;border:0;border-radius:8px;background:transparent;color:var(--wb-text);font:inherit;font-size:13px;cursor:pointer}",
  ".wbca-iconbtn:hover,.wbca-iconbtn:focus-visible{background:var(--wb-surface);outline:0;box-shadow:inset 0 0 0 1px var(--wb-border)}",
  ".wbca-iconbtn[data-primary=\"1\"]{background:var(--wb-accent);color:var(--wb-card)}",
  ".wbca-iconbtn[disabled]{opacity:.5;cursor:default}",
  ".wbca-page{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:10px 10px 16px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}",
  // 分段切换：日/周/月。只有分段项允许横滑，不挂常驻筛选 chip。
  ".wbca-seg{flex:none;display:flex;gap:2px;padding:2px;border-radius:8px;background:var(--wb-surface);border:1px solid var(--wb-line)}",
  ".wbca-seg-btn{min-height:32px;min-width:44px;padding:0 12px;border:0;border-radius:6px;background:transparent;color:var(--wb-muted);font:inherit;font-size:13px;cursor:pointer}",
  ".wbca-seg-btn[data-active=\"1\"]{background:var(--wb-card);color:var(--wb-text);font-weight:600;box-shadow:0 1px 2px color-mix(in oklab,var(--wb-line) 40%,transparent)}",
  ".wbca-seg-btn:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbca-datebar{flex:none;border-bottom:1px solid var(--wb-line);background:var(--wb-card);padding:2px 0}",
  // 窄档第二行：分段切换在上、日期条在下，同属换主平面结构的一行。
  ".wbca-dateside{flex:none;display:flex;flex-direction:column;gap:4px;border-bottom:1px solid var(--wb-line);background:var(--wb-card);padding:6px 8px 2px}",
];

var AGENDA = [
  ".wbca-agenda{display:flex;flex-direction:column;gap:8px}",
  ".wbca-dayhead{display:flex;align-items:baseline;gap:8px;font-size:13px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
  ".wbca-dayhead b{font-size:15px;color:var(--wb-text);font-weight:600}",
  // 全天事件：横条置顶，不参与时间轴定位。
  ".wbca-allday{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;background:color-mix(in oklab,var(--wb-accent) 10%,var(--wb-card));border:1px solid color-mix(in oklab,var(--wb-accent) 28%,var(--wb-line));font-size:13px}",
  ".wbca-allday-tag{flex:none;font-size:11px;padding:1px 6px;border-radius:999px;background:color-mix(in oklab,var(--wb-accent) 18%,transparent);color:var(--wb-accent)}",
  // 事件卡：左侧时间刻度 + 色条 + 标题/地点。min-height 44 保证触控命中。
  ".wbca-ev{position:relative;display:flex;gap:10px;width:100%;min-height:44px;padding:8px 10px 8px 12px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-card);color:inherit;font:inherit;text-align:left;cursor:pointer}",
  ".wbca-ev:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbca-ev[data-active=\"1\"]{border-color:color-mix(in oklab,var(--wb-accent) 55%,var(--wb-line))}",
  ".wbca-ev[data-muted=\"1\"]{opacity:.72}",
  ".wbca-ev-bar{position:absolute;left:0;top:8px;bottom:8px;width:2px;border-radius:2px;background:var(--wb-accent)}",
  ".wbca-ev-time{flex:none;width:46px;padding-top:1px;font-size:12px;line-height:1.4;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
  ".wbca-ev-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}",
  ".wbca-ev-title{font-size:14px;font-weight:600;line-height:1.35;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
  ".wbca-ev-meta{display:flex;flex-wrap:wrap;gap:6px 10px;font-size:12px;color:var(--wb-muted);line-height:1.4}",
  ".wbca-ev-meta span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}",
  ".wbca-ev-dot{flex:none;width:8px;height:8px;margin-top:6px;border-radius:50%}",
  ".wbca-ev-extra{display:flex;flex-direction:column;gap:4px;margin-top:4px;padding-top:6px;border-top:1px dashed var(--wb-line);font-size:12px;color:var(--wb-muted);overflow-wrap:anywhere}",
  ".wbca-ev-actions{display:flex;gap:8px;margin-top:6px}",
  // 重叠事件：同一行最多两列；第三件起进「+N」，点开就地铺开。
  ".wbca-cluster{display:flex;flex-direction:column;gap:6px}",
  ".wbca-cluster[data-cols='2']{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}",
  ".wbca-cluster[data-cols='2'] .wbca-ev-time{width:38px}",
  ".wbca-more{align-self:flex-start;min-height:40px;padding:0 12px;border:1px dashed var(--wb-line);border-radius:8px;background:transparent;color:var(--wb-muted);font:inherit;font-size:12px;cursor:pointer}",
  ".wbca-more:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
];

var WEEK = [
  // 七段周议程：段头一行（星期 + 日期 + 计数），段体是当天 agenda。
  ".wbca-week{display:flex;flex-direction:column;gap:8px}",
  ".wbca-week-seg{border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-card);overflow:hidden}",
  ".wbca-week-seg[data-today=\"1\"]{border-color:color-mix(in oklab,var(--wb-accent) 45%,var(--wb-line))}",
  ".wbca-week-head{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;padding:8px 10px;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}",
  ".wbca-week-head:focus-visible{outline:2px solid var(--wb-accent);outline-offset:-2px}",
  ".wbca-week-day{flex:none;width:44px;font-size:12px;color:var(--wb-muted)}",
  ".wbca-week-num{font-size:15px;font-weight:600;color:var(--wb-text);font-variant-numeric:tabular-nums}",
  ".wbca-week-sum{flex:1;min-width:0;font-size:12px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".wbca-week-body{padding:2px 8px 10px}",
  // 760–899 的七列周视图：每天一列，事件块按时间排。
  ".wbca-cols{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:start}",
  ".wbca-col{display:flex;flex-direction:column;gap:6px;min-width:0}",
  ".wbca-col-head{display:flex;flex-direction:column;gap:1px;padding:6px 4px;border-radius:8px;text-align:center;font-size:12px;color:var(--wb-muted)}",
  ".wbca-col[data-today=\"1\"] .wbca-col-head{background:color-mix(in oklab,var(--wb-accent) 12%,transparent);color:var(--wb-accent)}",
  ".wbca-col-num{font-size:15px;font-weight:600;color:var(--wb-text);font-variant-numeric:tabular-nums}",
  ".wbca-col[data-today=\"1\"] .wbca-col-num{color:var(--wb-accent)}",
  ".wbca-col-body{display:flex;flex-direction:column;gap:4px}",
  ".wbca-block{display:flex;flex-direction:column;gap:2px;width:100%;min-height:36px;padding:5px 6px;border:1px solid var(--wb-line);border-left-width:3px;border-radius:6px;background:var(--wb-card);color:inherit;font:inherit;text-align:left;cursor:pointer}",
  ".wbca-block:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbca-block-time{font-size:11px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
  ".wbca-block-title{font-size:12px;line-height:1.3;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}",
];

var MONTH = [
  // 月跨度 = 「有事件的日期」清单 + 当日议程；不做 7×6 格子。
  ".wbca-month{display:flex;flex-direction:column;gap:6px}",
  ".wbca-month-row{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:8px 10px;border:1px solid var(--wb-line);border-radius:8px;background:var(--wb-card);color:inherit;font:inherit;text-align:left;cursor:pointer}",
  ".wbca-month-row[data-active=\"1\"]{border-color:color-mix(in oklab,var(--wb-accent) 55%,var(--wb-line));background:color-mix(in oklab,var(--wb-accent) 8%,var(--wb-card))}",
  ".wbca-month-row:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbca-month-date{flex:none;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}",
  ".wbca-month-week{flex:none;font-size:12px;color:var(--wb-muted)}",
  ".wbca-month-title{flex:1;min-width:0;font-size:12px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".wbca-month-count{flex:none;font-size:11px;padding:1px 7px;border-radius:999px;background:var(--wb-surface);color:var(--wb-muted)}",
];

var CALENDARS = [
  ".wbca-cal-card{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;padding:10px 12px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-card);color:inherit;font:inherit;text-align:left}",
  ".wbca-cal-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}",
  ".wbca-cal-name{font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbca-cal-meta{font-size:12px;color:var(--wb-muted)}",
  ".wbca-cal-acts{display:flex;gap:4px;flex:none}",
  ".wbca-cal-swatch{flex:none;width:10px;height:10px;border-radius:50%}",
];

// 日期条：横向轴是日期，chip 里叠星期/日号/事件点，选中用下划线而不是第二套底色。
var DATEBAR = [
  ".wbca-datetools{display:flex;align-items:center;gap:6px;padding:0 2px}",
  ".wbca-datetools-label{flex:1;min-width:0;font-size:12px;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbca-day{display:flex;flex-direction:column;align-items:center;gap:1px;min-width:34px;padding:2px 0}",
  ".wbca-day-w{font-size:10px;line-height:1.2;color:var(--wb-muted);font-weight:400}",
  ".wbca-day-n{font-size:15px;line-height:1.15;font-variant-numeric:tabular-nums}",
  ".wbca-day-dot{width:5px;height:5px;border-radius:50%;background:var(--wb-accent)}",
  ".wbca-day-dot[data-n='0']{visibility:hidden}",
  ".wbca-day-mark{display:block;width:16px;height:2px;border-radius:1px;background:var(--wb-accent)}",
  ".wbstrip-chip[data-active='1'] .wbca-day-w{color:var(--wb-accent)}",
];

var CONFIG = [
  ".wbca-config{display:flex;flex-direction:column;gap:12px}",
  ".wbca-config-sec{display:flex;flex-direction:column;gap:6px}",
  ".wbca-config-sec h3{margin:0;font-size:13px}",
  ".wbca-kv-row{display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:2px 0}",
  ".wbca-kv-key{color:var(--wb-muted)}",
  ".wbca-kv-val{font-variant-numeric:tabular-nums}",
  ".wbca-kv{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;font-size:13px}",
  ".wbca-kv dt{color:var(--wb-muted)}",
  ".wbca-kv dd{margin:0;font-variant-numeric:tabular-nums}",
  ".wbca-ul{margin:0;padding-left:18px;font-size:12px;line-height:1.6;color:var(--wb-muted)}",
];

var FORM = [
  ".wbca-form{display:flex;flex-direction:column;gap:12px}",
  ".wbca-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}",
  ".wbca-form .wbca-field{margin:0}",
  ".wbca-input,.wbca-textarea{box-sizing:border-box;width:100%;min-height:40px;padding:8px 10px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:var(--wb-text);font:inherit;font-size:16px}",
  ".wbca-textarea{min-height:72px;resize:vertical;font-size:14px}",
  ".wbca-input:focus-visible,.wbca-textarea:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbca-form-hint{font-size:12px;color:var(--wb-muted)}",
  ".wbca-form-error{font-size:12px;color:var(--wb-danger)}",
  ".wbca-check{display:flex;align-items:center;gap:8px;min-height:40px;font-size:13px}",
  ".wbca-check input{width:20px;height:20px;accent-color:var(--wb-accent)}",
];

var PANELS = [
  ".wbca-detail{display:flex;flex-direction:column;gap:10px;font-size:13px}",
  ".wbca-detail-title{font-size:16px;font-weight:600;line-height:1.35;overflow-wrap:anywhere}",
  ".wbca-detail-row{display:flex;gap:8px;align-items:flex-start;color:var(--wb-muted)}",
  ".wbca-detail-row b{flex:none;width:40px;font-weight:400;color:var(--wb-muted)}",
  ".wbca-detail-row span{flex:1;min-width:0;color:var(--wb-text);overflow-wrap:anywhere}",
  ".wbca-detail-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}",
  ".wbca-pick{display:flex;flex-direction:column;gap:4px}",
  ".wbca-pick-row{display:flex;align-items:center;gap:10px;min-height:44px;padding:4px 2px;font-size:13px}",
  ".wbca-pick-row input{width:20px;height:20px;accent-color:var(--wb-accent)}",
  ".wbca-pick-dot{width:10px;height:10px;border-radius:50%}",
];

// 容器查询只改像素细节：内边距、字号、圆点、圆角、时间列宽。不改结构、不藏内容。
var NARROW_PIXELS = [
  "@container wbca (max-width:519px){.wbca-page{padding:8px 8px 12px;gap:10px}.wbca-ev-time{width:42px}.wbca-ev{padding:8px 8px 8px 10px}.wbca-ev-title{font-size:13px}.wbca-top{padding:10px 10px;min-height:46px}.wbca-top-title{font-size:15px}.wbca-allday{font-size:12px}.wbca-week-day{width:40px}}",
  "@container wbca (min-width:520px) and (max-width:759px){.wbca-page{padding:10px 12px 16px}.wbca-ev-title{font-size:14px}}",
  "@container wbca (min-width:760px){.wbca-page{padding:12px 14px 18px}.wbca-ev-time{width:52px}}",
];

module.exports = [].concat(
  base,
  SHELL,
  AGENDA,
  WEEK,
  MONTH,
  DATEBAR,
  CALENDARS,
  CONFIG,
  FORM,
  PANELS,
  NARROW_PIXELS,
  require("../../../lib/scroll-strip.cjs").styles,
  require("../../../lib/sticky-bar.cjs").styles,
  require("../../../lib/panel-host.cjs").styles,
  require("../../../lib/state-panel.cjs").styles,
  require("../../../lib/section-fold.cjs").css,
  require("../../../lib/number-field.cjs").styles,
  require("../../../lib/card-list.cjs").styles,
).join("\n");
