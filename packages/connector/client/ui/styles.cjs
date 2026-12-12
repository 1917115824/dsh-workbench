"use strict";
/**
 * 连接器样式表：宽档基础样式 + 窄屏 v2 的结构样式。
 *
 * 形态件（卡片/面板/底条/浮层/折叠/图表）的样式来自共享件自带的 styles/css 导出，
 * 这里统一 concat；插件自己的类名只覆盖结构布局与状态色，颜色全部取主题 token。
 * 像素细节只走 [data-wb-lt*] 与 @container，不在壳里量宽度。
 */
var NF = require("../../../lib/number-field.cjs");
var DS = require("../../../lib/dropdown-select.cjs");
var CL = require("../../../lib/card-list.cjs");
var SP = require("../../../lib/state-panel.cjs");
var PH = require("../../../lib/panel-host.cjs");
var SB = require("../../../lib/sticky-bar.cjs");
var OV = require("../../../lib/overlay.cjs");
var SF = require("../../../lib/section-fold.cjs");
var CH = require("../../../lib/stats-charts.cjs");

/** 危险/强调文本的浅色底：用主题色按透明度混白，浅深主题都成立。 */
var DANGER_BG = "color-mix(in srgb, var(--wb-danger) 10%, transparent)";
var WARN_BG = "color-mix(in srgb, var(--wb-warn) 10%, transparent)";

/** 窄屏 v2 新增的插件级结构样式。 */
var NARROW = [
  // 顶栏：标题 + 右侧动作，一层；换行只在 420 以下出现。
  ".wbc-narrow-bar{display:flex;align-items:center;justify-content:space-between;gap:10px}",
  ".wbc-narrow-heading{display:flex;flex-direction:column;gap:2px;min-width:0}",
  ".wbc-narrow-title{font-size:16px;font-weight:700;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbc-narrow-sub{font-size:12px;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbc-narrow-actions{display:flex;gap:8px;flex:none}",
  ".wbc-narrow-notice{display:flex;align-items:center;gap:8px}",
  ".wbc-narrow-notice-text{flex:1;min-width:0;font-size:13px}",
  ".wbc-narrow-notice-x{flex:none}",
  ".wbc-narrow-gap{height:4px}",
  ".wbc-narrow-page{padding:12px 12px 16px;gap:10px}",

  // shell 开成容器查询上下文：两列网格在窄容器里折回单列。
  ".wbc-shell{container-type:inline-size}",

  // 来源：窄档单列卡 / 紧凑档两列卡 / 中档左右分栏。
  ".wbc-sources-narrow .wbc-src-list,.wbc-src-list{display:flex;flex-direction:column;gap:10px;min-width:0}",
  ".wbc-src-summary{font-size:12px;color:var(--wb-muted)}",
  ".wbc-src-summary strong{color:var(--wb-danger)}",
  ".wbc-src-card{min-width:0}",
  // 失败卡：左侧 danger 竖线，一眼看出「哪个失败了」；排序已保证它排第一。
  ".wbc-src-card[data-status=\"error\"]{box-shadow:inset 3px 0 0 var(--wb-danger)}",
  ".wbc-src-card[data-status=\"error\"] .wbcard-dot{background:var(--wb-danger)}",
  ".wbc-src-card[data-status=\"never\"] .wbcard-dot{background:var(--wb-warn)}",
  ".wbc-src-card[data-status=\"paused\"] .wbcard-dot{background:var(--wb-muted)}",
  ".wbc-src-error{display:flex;align-items:center;gap:8px;margin-top:6px;padding:7px 9px;border-radius:8px;background:" + DANGER_BG + ";color:var(--wb-danger);font-size:12px;cursor:pointer;text-align:left}",
  ".wbc-src-error-text{flex:1;min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
  ".wbc-src-error.is-open .wbc-src-error-text{-webkit-line-clamp:unset}",
  ".wbc-src-error-hint{flex:none;opacity:.75}",
  ".wbc-src-run{flex:none}",
  ".wbc-src-run.danger{color:var(--wb-danger)}",
  ".wbc-src-more{flex:none}",
  // 中档：左紧凑行列表 + 右选中详情。
  ".wbc-src-split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,4fr);gap:12px;align-items:start}",
  ".wbc-src-rows{display:flex;flex-direction:column;gap:6px;min-width:0}",
  ".wbc-src-row{display:flex;align-items:center;gap:8px;min-height:40px;padding:8px 10px;border-radius:10px;border:1px solid var(--wb-line);background:var(--wb-card);cursor:pointer;text-align:left;color:inherit;font:inherit;width:100%}",
  ".wbc-src-row[data-active=\"true\"]{border-color:var(--wb-accent)}",
  ".wbc-src-dot{width:8px;height:8px;border-radius:50%;flex:none;background:var(--wb-muted)}",
  ".wbc-src-row[data-status=\"error\"] .wbc-src-dot,.wbc-src-detail[data-status=\"error\"] .wbc-src-dot{background:var(--wb-danger)}",
  ".wbc-src-row[data-status=\"ok\"] .wbc-src-dot,.wbc-src-detail[data-status=\"ok\"] .wbc-src-dot{background:var(--wb-ok)}",
  ".wbc-src-row[data-status=\"never\"] .wbc-src-dot,.wbc-src-detail[data-status=\"never\"] .wbc-src-dot{background:var(--wb-warn)}",
  ".wbc-src-row-name{flex:1;min-width:0;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".wbc-src-row[data-status=\"error\"] .wbc-src-row-name{color:var(--wb-danger)}",
  ".wbc-src-row-state{flex:none;font-size:12px}",
  ".wbc-src-row[data-status=\"error\"] .wbc-src-row-state{color:var(--wb-danger)}",
  ".wbc-src-row[data-status=\"paused\"] .wbc-src-row-state{color:var(--wb-muted)}",
  ".wbc-src-row-time,.wbc-src-row-fail{flex:none;font-size:11px;color:var(--wb-muted)}",
  ".wbc-src-row-fail{color:var(--wb-danger)}",
  ".wbc-row-run{flex:none}",
  ".wbc-src-detail{border:1px solid var(--wb-line);border-radius:12px;padding:12px;background:var(--wb-card);min-width:0}",
  ".wbc-src-detail-empty{color:var(--wb-muted);font-size:13px}",
  ".wbc-src-detail-head{display:flex;align-items:center;gap:8px;margin-bottom:8px}",
  ".wbc-src-detail-name{font-size:15px;font-weight:700;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbc-src-detail-state{flex:none;font-size:12px}",
  ".wbc-src-detail-error{margin-bottom:8px;padding:8px 10px;border-radius:8px;background:" + DANGER_BG + ";color:var(--wb-danger);font-size:12px;white-space:pre-wrap}",
  ".wbc-src-detail-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}",
  // 紧凑档：两列来源卡，容器 < 640 折回单列。
  ".wbc-src-grid{display:grid;gap:10px;grid-template-columns:1fr}",
  ".wbc-src-grid-2{grid-template-columns:repeat(2,minmax(0,1fr))}",

  // 运行：时间线（窄/紧凑按日分组），中档左时间线右详情。
  ".wbc-timeline{display:flex;flex-direction:column;min-width:0}",
  ".wbc-run{border-bottom:1px solid var(--wb-line)}",
  ".wbc-run:last-child{border-bottom:0}",
  ".wbc-run-line{display:flex;align-items:center;gap:8px;width:100%;min-height:40px;padding:9px 6px;background:transparent;border:0;cursor:pointer;text-align:left;color:inherit;font:inherit}",
  ".wbc-run-time{flex:none;min-width:56px;font-size:11px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
  ".wbc-run-dot{width:9px;height:9px;border-radius:50%;flex:none;background:var(--wb-muted)}",
  ".wbc-run-dot[data-tone=\"danger\"]{background:var(--wb-danger)}",
  ".wbc-run-dot[data-tone=\"warn\"]{background:var(--wb-warn)}",
  ".wbc-run-dot[data-tone=\"ok\"]{background:var(--wb-ok)}",
  ".wbc-run-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}",
  ".wbc-run-title{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbc-run[data-status=\"error\"] .wbc-run-title{color:var(--wb-danger)}",
  ".wbc-run-meta{font-size:11px;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbc-run-chevron{flex:none;color:var(--wb-muted);font-size:12px}",
  ".wbc-run-detail{padding:2px 6px 10px}",
  ".wbc-run-detail-meta{font-size:11px;color:var(--wb-muted)}",
  ".wbc-run-error{margin-top:4px;padding:7px 9px;border-radius:8px;background:" + DANGER_BG + ";color:var(--wb-danger);font-size:12px;white-space:pre-wrap;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}",
  ".wbc-run-detail-actions{display:flex;gap:8px;margin-top:8px}",
  ".wbc-day{margin-bottom:8px}",
  ".wbc-day-head{display:flex;align-items:center;justify-content:space-between;padding:2px 0}",
  ".wbc-day-head strong{font-size:12px;color:var(--wb-muted);font-weight:600}",
  ".wbc-day-count{font-size:11px;color:var(--wb-muted)}",
  ".wbc-runs-split{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,4fr);gap:12px;align-items:start}",
  ".wbc-runs-detail{border:1px solid var(--wb-line);border-radius:12px;padding:12px;background:var(--wb-card);min-width:0}",
  ".wbc-runs-detail-empty{color:var(--wb-muted);font-size:13px}",
  ".wbc-runs-detail-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}",

  // 内容：窄档单列卡流、紧凑两列、中档左行右详情。
  ".wbc-items-list{display:grid;gap:10px;grid-template-columns:1fr;min-width:0}",
  ".wbc-items-grid-2{grid-template-columns:repeat(2,minmax(0,1fr))}",
  ".wbc-item-sum{font-size:12px;color:var(--wb-muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
  ".wbc-items-split{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,4fr);gap:12px;align-items:start}",
  ".wbc-item-rows{display:flex;flex-direction:column;gap:6px;min-width:0}",
  ".wbc-item-row{display:flex;flex-direction:column;gap:2px;min-height:44px;padding:9px 10px;border-radius:10px;border:1px solid var(--wb-line);background:var(--wb-card);cursor:pointer;text-align:left;color:inherit;font:inherit;width:100%}",
  ".wbc-item-row-title{font-size:13px;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
  ".wbc-item-row-meta{font-size:11px;color:var(--wb-muted)}",
  ".wbc-item-detail{border:1px solid var(--wb-line);border-radius:12px;padding:12px;background:var(--wb-card);min-width:0}",
  ".wbc-item-detail-empty{color:var(--wb-muted);font-size:13px}",

  // 统计：KPI 两列 + 趋势单列 + 最近一次运行。
  ".wbc-kpi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}",
  ".wbc-last-run{padding:10px 12px}",

  // 设置：分组折叠清单 + 危险操作。
  ".wbc-cfg-row{display:flex;gap:8px;padding:6px 0;border-bottom:1px dashed var(--wb-line);font-size:13px;min-width:0}",
  ".wbc-cfg-row:last-child{border-bottom:0}",
  ".wbc-cfg-label{flex:none;min-width:64px;color:var(--wb-muted);font-size:12px}",
  ".wbc-cfg-value{flex:1;min-width:0;font-size:12px;line-height:1.6}",
  ".wbc-cfg-code{margin:6px 0;font-size:11px;padding:8px;border-radius:8px;border:1px solid var(--wb-line);background:var(--wb-surface);overflow-x:auto;white-space:pre-wrap;color:inherit}",
  ".wbc-cfg-danger-row{display:flex;align-items:center;gap:8px;min-height:40px;padding:8px 0;border-bottom:1px dashed var(--wb-line)}",
  ".wbc-cfg-danger-row:last-child{border-bottom:0}",
  ".wbc-cfg-danger-name{flex:1;min-width:0;font-size:13px;font-weight:600}",
  ".wbc-cfg-danger-desc{flex:none;font-size:11px;color:var(--wb-muted)}",

  // 底面板正文（面板框体由 panel-host 样式负责，这里只排内容）。
  ".wbc-sheet{display:flex;flex-direction:column;gap:8px;padding:12px 14px 16px;min-width:0}",
  ".wbc-sheet p{margin:0;font-size:13px;line-height:1.6}",
  ".wbc-sheet-title{font-size:14px;font-weight:700}",
  ".wbc-sheet-group{display:flex;flex-direction:column;gap:6px}",
  ".wbc-sheet-meta{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--wb-muted)}",
  ".wbc-sheet-dot{width:8px;height:8px;border-radius:50%;background:var(--wb-muted)}",
  ".wbc-sheet-acts{display:flex;gap:8px;flex-wrap:wrap}",
  ".wbc-sheet-act{flex:1;min-width:44%}",
  ".wbc-sheet-search{display:flex;flex-direction:column;gap:8px}",
  ".wbc-sheet-search input{padding:8px 10px;border-radius:8px;border:1px solid var(--wb-line);background:var(--wb-card);color:inherit;font:inherit}",
  ".wbc-opts{display:flex;flex-direction:column}",
  ".wbc-opt{display:flex;align-items:center;gap:8px;min-height:44px;padding:10px 6px;background:transparent;border:0;border-bottom:1px solid var(--wb-line);cursor:pointer;text-align:left;color:inherit;font:inherit}",
  ".wbc-opt:last-child{border-bottom:0}",
  ".wbc-opt[data-on=\"1\"]{color:var(--wb-accent)}",
  ".wbc-opt-label{flex:1;min-width:0;font-size:13px}",
  ".wbc-opt-hint{flex:none;font-size:11px;color:var(--wb-muted)}",
  ".wbc-opt-check{flex:none;min-width:14px}",

  // 整屏详情（面板宿主 full）。
  ".wbc-detail{display:flex;flex-direction:column;gap:10px;padding:14px 16px;max-width:none}",
  ".wbc-detail-head{display:flex;align-items:center;gap:8px}",
  ".wbc-detail-head strong{font-size:15px}",
  ".wbc-detail-meta{font-size:12px;color:var(--wb-muted)}",
  ".wbc-detail-list{display:flex;flex-direction:column;margin:0}",
  ".wbc-detail-row{display:flex;gap:8px;justify-content:space-between;padding:6px 0;border-bottom:1px dashed var(--wb-line);font-size:12px}",
  ".wbc-detail-row:last-child{border-bottom:0}",
  ".wbc-detail-row dt{color:var(--wb-muted)}",
  ".wbc-detail-row dd{margin:0;text-align:right;min-width:0}",
  ".wbc-detail-error{margin:0;padding:9px 10px;border-radius:8px;background:" + DANGER_BG + ";color:var(--wb-danger);font-size:12px;white-space:pre-wrap;overflow-x:auto}",
  ".wbc-detail-title{margin:0;font-size:16px;line-height:1.4}",
  ".wbc-detail-sum{margin:0;font-size:13px;color:var(--wb-muted);line-height:1.6}",
  ".wbc-detail-body{font-size:13px;line-height:1.6;min-width:0}",

  // 删除确认浮层（overlay 外壳负责遮罩与居中，这里排内容）。
  ".wbcov-mask{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:20px;background:color-mix(in srgb, var(--wb-surface) 62%, transparent)}",
  ".wbcov-dialog{width:min(92vw,420px);max-height:80vh;overflow:auto;border-radius:12px;border:1px solid var(--wb-line);background:var(--wb-card);padding:14px;display:flex;flex-direction:column;gap:10px;box-shadow:0 12px 32px color-mix(in srgb, var(--wb-surface) 55%, transparent)}",
  ".wbcov-head{display:flex;align-items:center;justify-content:space-between;gap:8px}",
  ".wbcov-head strong{font-size:15px;min-width:0}",
  ".wbcov-body{display:flex;flex-direction:column;gap:6px;min-width:0}",
  ".wbcov-foot{display:flex;gap:8px;justify-content:flex-end}",
];

/** 420 以下的像素收敛：标题、行内 meta 不再放大，触控目标保持 40px。 */
var PIXEL_NARROW = [
  "[data-wb-lt*=\"420\"] .wbc-narrow-title{font-size:15px}",
  "[data-wb-lt*=\"420\"] .wbc-run-time{min-width:50px}",
  "[data-wb-lt*=\"420\"] .wbc-cfg-label{min-width:56px}",
];

// 分栏与两列网格属于结构，由变体壳决定；@container 里只收敛像素，不在这里折列。

module.exports = require("../../../lib/client-base-styles.cjs")("wbc")
  .concat(NF.styles, DS.styles, CL.styles, SP.styles, PH.styles, SB.styles, OV.sheetStyles, SF.css, CH.css)
  .concat(NARROW, PIXEL_NARROW);
