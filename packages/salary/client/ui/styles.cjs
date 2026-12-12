"use strict";
/**
 * 工资插件样式：基础样式 + 页面视觉规则。
 * 颜色、边框、底色一律走 --wb-* 主题 token（带浅色回退值），不写死固定色。
 * 注意：这里导出字符串。宿主把 style.textContent 设成数组时会按逗号拼接，整段 CSS 会失效。
 */
var BASE = require("../../../lib/client-base-styles.cjs")("wbsal");

var PAGE = [
  /* 页面骨架：外层壳只做容器查询的容器与裁切，页面自己是唯一的滚动叶子。
     容器查询不能选中容器自身，所以 @container 写在 .wbsal-shell 上、规则作用于 .wbsal-page 及其子节点。 */
  ".wbsal-shell{container-type:inline-size;container-name:wbsal;display:flex;flex-direction:column;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden}",
  ".wbsal-page{display:flex;flex-direction:column;gap:18px;padding:22px 24px calc(48px + var(--wb-safe-bottom,0px));box-sizing:border-box;width:100%;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain}",
  ".wbsal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap}",
  ".wbsal-head-main{display:flex;flex-direction:column;gap:4px;min-width:0}",
  ".wbsal-eyebrow{font-size:10.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--wb-muted)}",
  ".wbsal-head h2,.wbsal-page h2{font-size:21px;font-weight:650;margin:0;letter-spacing:-.01em;color:var(--wb-text,inherit)}",
  ".wbsal-sub{margin:0;font-size:12.5px;color:var(--wb-muted)}",
  ".wbsal-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
  ".wbsal-toolbar{display:flex;align-items:flex-end;gap:14px;flex-wrap:wrap;padding:12px 14px;border:1px solid var(--wb-border);border-radius:12px;background:var(--wb-surface)}",
  ".wbsal-toolbar .wbsal-field{gap:5px}",
  ".wbsal-toolbar-count{margin-left:auto;font-size:12px;color:var(--wb-muted)}",
  ".wbsal-toolbar-count b{font-variant-numeric:tabular-nums;color:var(--wb-text,inherit)}",
  ".wbsal-toolbar-plain{background:transparent;border:0;padding:0;justify-content:flex-end}",
  ".wbsal-toolbar-end{margin-left:auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap}",
  ".wbsal-toolbar-end .wbsal-toolbar-count{margin-left:0}",
  /* 窄档工具条：年度常驻 + 筛选按钮（带角标）+ 记账一行；两个筛选下拉在宽档直接露出。 */
  ".wbsal-filter-count{font-variant-numeric:tabular-nums;font-weight:600}",
  ".wbsal-year{width:96px;flex:0 0 auto}",
  ".wbsal-year .wbsal-field{width:100%}",
  ".wbsal-year .wbsal-input{width:100%;min-width:0}",
  ".wbsal-chips{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:0 2px}",
  ".wbsal-chip{display:inline-flex;align-items:center;gap:4px;padding:2px 4px 2px 9px;border:1px solid var(--wb-border);border-radius:999px;background:var(--wb-surface);font-size:11.5px;line-height:1.6;color:inherit}",
  ".wbsal-chip-x{appearance:none;border:0;background:transparent;color:var(--wb-muted);font:inherit;font-size:13px;line-height:1;padding:2px 5px;border-radius:999px;cursor:pointer}",
  ".wbsal-chip-x:hover{background:color-mix(in srgb,var(--wb-danger) 12%,transparent);color:var(--wb-danger)}",
  ".wbsal-chip-x:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",

  /* KPI */
  ".wbsal-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(186px,1fr));gap:12px}",
  // 金额型 KPI 在 compact/narrow 固定两列：档级由宿主变体给出（.wbsal-kpis-2），不再靠容器查询改列数。
  ".wbsal-kpis-2{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}",
  // 中档三列：列数由壳类名决定，不写进容器查询。
  ".wbsal-kpis-3{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}",
  ".wbsal-card{border:1px solid var(--wb-border);border-radius:12px;padding:14px 16px;background:var(--wb-card);box-sizing:border-box;min-width:0}",
  ".wbsal-kpi{display:flex;flex-direction:column;gap:2px}",
  ".wbsal-kpi-head{display:flex;align-items:center;gap:7px;margin-bottom:6px}",
  ".wbsal-kpi-icon{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:8px;background:color-mix(in srgb,var(--wb-accent) 12%,transparent);color:var(--wb-accent);flex:0 0 auto}",
  ".wbsal-kpi span{display:block;font-size:12px;color:var(--wb-muted)}",
  ".wbsal-kpi strong{display:block;font-size:24px;font-weight:680;font-variant-numeric:tabular-nums;line-height:1.15;letter-spacing:-.01em;color:var(--wb-text,inherit)}",
  ".wbsal-kpi em{display:block;font-size:11.5px;font-style:normal;color:var(--wb-muted);margin-top:4px}",
  ".wbsal-kpi em b{font-weight:600;color:var(--wb-ok);font-variant-numeric:tabular-nums}",
  ".wbsal-kpi em b.neg{color:var(--wb-danger)}",

  /* 按钮与输入 */
  ".wbsal-btn{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--wb-border);background:var(--wb-surface);color:var(--wb-text,inherit);border-radius:9px;padding:6px 12px;font-size:12.5px;line-height:1.4;cursor:pointer;transition:border-color .12s,background .12s,color .12s}",
  ".wbsal-btn:hover:not(:disabled){border-color:var(--wb-accent);color:var(--wb-accent)}",
  ".wbsal-btn:disabled{opacity:.5;cursor:default}",
  ".wbsal-btn.primary{background:var(--wb-accent);border-color:var(--wb-accent);color:var(--dsw-alias-label-primary-inverted)}",
  ".wbsal-btn.primary:hover:not(:disabled){filter:brightness(1.06);color:var(--dsw-alias-label-primary-inverted)}",
  ".wbsal-btn.danger{color:var(--wb-danger);border-color:color-mix(in srgb,var(--wb-danger) 35%,transparent)}",
  ".wbsal-btn.danger:hover:not(:disabled){background:color-mix(in srgb,var(--wb-danger) 10%,transparent);color:var(--wb-danger)}",
  ".wbsal-btn.ghost{border-color:transparent;background:color-mix(in srgb,var(--wb-muted) 11%,transparent);color:var(--wb-text,inherit)}",
  ".wbsal-btn.ghost:hover:not(:disabled){background:color-mix(in srgb,var(--wb-accent) 12%,transparent);color:var(--wb-accent)}",
  ".wbsal-input{border:1px solid var(--wb-border);border-radius:8px;padding:7px 9px;font:inherit;font-size:12.5px;background:var(--wb-surface);color:var(--wb-text,inherit);min-width:88px;box-sizing:border-box}",
  ".wbsal-input:focus-visible{outline:2px solid color-mix(in srgb,var(--wb-accent) 45%,transparent);outline-offset:1px;border-color:var(--wb-accent)}",
  ".wbsal-field{display:flex;flex-direction:column;gap:4px;font-size:12px;min-width:0}",
  ".wbsal-label{font-size:11.5px;font-weight:600;color:var(--wb-muted)}",
  ".wbsal-hint{font-size:11px;color:var(--wb-muted)}",
  ".wbsal-muted{font-size:12px;color:var(--wb-muted);min-width:0;overflow-wrap:anywhere}",
  ".wbsal-danger{color:var(--wb-danger);font-size:12px}",

  /* 月份分组 + 记录表 */
  ".wbsal-months{display:flex;flex-direction:column;gap:10px}",
  ".wbsal-month{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:2px 2px 0}",
  ".wbsal-month-title{display:flex;align-items:baseline;gap:8px}",
  ".wbsal-month-title strong{font-size:13.5px;font-weight:650;color:var(--wb-text,inherit)}",
  ".wbsal-month-title span{font-size:11.5px;color:var(--wb-muted)}",
  ".wbsal-month-total{font-size:12px;color:var(--wb-muted)}",
  ".wbsal-month-total b{font-size:13px;color:var(--wb-text,inherit);font-variant-numeric:tabular-nums;margin-left:4px}",
  ".wbsal-table-wrap{border:1px solid var(--wb-border);border-radius:12px;background:var(--wb-card);overflow:hidden}",
  ".wbsal-table{width:100%;border-collapse:collapse;font-size:12.5px}",
  ".wbsal-table th,.wbsal-table td{padding:10px 14px;text-align:right;border-bottom:1px solid var(--wb-line);font-variant-numeric:tabular-nums;white-space:nowrap}",
  ".wbsal-table th{font-size:11px;font-weight:600;letter-spacing:.04em;color:var(--wb-muted);background:var(--wb-surface);padding-top:9px;padding-bottom:9px}",
  ".wbsal-table th:first-child,.wbsal-table td:first-child,.wbsal-table th.left,.wbsal-table td.left{text-align:left}",
  ".wbsal-table tbody tr:last-child td{border-bottom:0}",
  ".wbsal-record td{height:44px}",
  ".wbsal-record-row{cursor:pointer;transition:background .12s}",
  ".wbsal-record-row:hover td{background:color-mix(in srgb,var(--wb-accent) 5%,transparent)}",
  ".wbsal-record-row.open td{background:color-mix(in srgb,var(--wb-accent) 7%,transparent)}",
  ".wbsal-date{display:flex;align-items:baseline;gap:7px}",
  ".wbsal-date b{font-weight:600;font-variant-numeric:tabular-nums}",
  ".wbsal-date span{font-size:11.5px;color:var(--wb-muted)}",
  ".wbsal-net{font-weight:680;font-size:13px;color:var(--wb-text,inherit)}",
  ".wbsal-opt{color:var(--wb-muted)}",
  ".wbsal-caret{display:inline-block;width:14px;color:var(--wb-muted);transition:transform .15s}",
  ".wbsal-record-row.open .wbsal-caret{transform:rotate(90deg)}",
  ".wbsal-detail-cell{padding:0 14px 16px !important;background:color-mix(in srgb,var(--wb-accent) 4%,transparent)}",
  ".wbsal-detail{display:grid;gap:16px 24px}",
  // 详情列数同样按壳给类名：宽档四列、中/矮档两列、抽屉单列。
  ".wbsal-detail-2{grid-template-columns:repeat(2,minmax(0,1fr))}",
  ".wbsal-detail-4{grid-template-columns:repeat(4,minmax(0,1fr))}",
  ".wbsal-detail-block{display:flex;flex-direction:column;gap:6px;min-width:0}",
  ".wbsal-group-title{font-size:11px;font-weight:600;letter-spacing:.04em;color:var(--wb-muted);text-transform:uppercase}",
  ".wbsal-fields{display:flex;flex-direction:column;gap:5px;font-size:12px}",
  ".wbsal-fields div{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-bottom:4px;border-bottom:1px dashed var(--wb-line)}",
  ".wbsal-fields div:last-child{border-bottom:0}",
  ".wbsal-fields span{color:var(--wb-muted)}",
  ".wbsal-fields b{font-weight:600;font-variant-numeric:tabular-nums}",
  ".wbsal-field-sum b{font-size:13.5px}",
  ".wbsal-detail-foot{grid-column:1/-1;display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:space-between;border-top:1px solid var(--wb-line);padding-top:10px}",
  ".wbsal-detail-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
  ".wbsal-confirm{display:inline-flex;align-items:center;gap:8px;padding:3px 8px 3px 10px;border-radius:999px;background:color-mix(in srgb,var(--wb-danger) 10%,transparent)}",

  /* 表单 */
  ".wbsal-form{display:flex;flex-direction:column;gap:16px}",
  // 遮罩不滚：对话框高度由共享外壳限制、内层 .wbctl-dialog-body 是唯一滚动区，
  // 这里再 overflow:auto 就会出现「遮罩滚 + 卡片滚 + body 滚」三层互相卷走底栏。
  ".wbsal-mask{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-start;justify-content:center;padding:38px 18px;overflow:hidden;overscroll-behavior:contain;background:transparent;backdrop-filter:brightness(.62) blur(3px);-webkit-backdrop-filter:brightness(.62) blur(3px)}",
  "@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.wbsal-mask{background:color-mix(in oklab,currentColor 34%,transparent)}}",
  ".wbsal-modal{width:min(960px,100%);margin:auto 0;animation:wbsal-pop .16s ease-out}",
  "@keyframes wbsal-pop{from{opacity:0;transform:translateY(10px) scale(.99)}to{opacity:1;transform:none}}",
  // 高度与滚动交给共享外壳：.wbctl-dialog 是 flex 列、.wbctl-dialog-body 是唯一滚动区、
  // .wbctl-dialog-foot 在 body 之外。插件再写 max-height/overflow/sticky 头就会变成三层滚动打架。
  ".wbsal-form-modal{margin-top:0;box-shadow:0 24px 64px color-mix(in oklab,currentColor 22%,transparent)}",
  ".wbsal-form-modal .wbsal-form-head{padding:14px 16px 10px}",
  ".wbsal-form-modal .wbctl-step-list{margin:0 16px 12px}",
  ".wbsal-form-modal .wbctl-dialog-body{padding:0 16px 12px}",
  ".wbsal-form-modal .wbctl-dialog-foot{padding:10px 16px 6px;background:var(--wb-card);border-top:1px solid var(--wb-line)}",
  ".wbsal-close-confirm{font-size:12px;padding:6px 10px}",
  ".wbsal-close-confirm .wbsal-confirm-text{color:var(--wb-danger);font-weight:600}",
  ".wbsal-form-head{display:flex;align-items:center;justify-content:space-between;gap:10px}",
  ".wbsal-form-head h3{font-size:14px;font-weight:650;margin:0}",
  ".wbsal-form-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px}",
  ".wbsal-form-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px 12px}",
  ".wbsal-form-group{display:flex;flex-direction:column;gap:8px;padding-top:12px;border-top:1px solid var(--wb-line)}",
  ".wbsal-form-group:first-of-type{border-top:0;padding-top:0}",
  ".wbsal-group-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px}",
  ".wbsal-group-head span{font-size:11px;color:var(--wb-muted)}",
  ".wbsal-summary{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;padding:14px;border:1px solid var(--wb-border);border-radius:12px;background:color-mix(in srgb,var(--wb-accent) 5%,transparent)}",
  ".wbsal-summary div span{display:block;font-size:11px;color:var(--wb-muted);margin-bottom:3px}",
  ".wbsal-summary div b{font-size:15px;font-variant-numeric:tabular-nums;font-weight:650}",
  ".wbsal-summary .wbsal-lock{grid-column:1/-1;display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
  ".wbsal-form-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}",

  /* 统计 */
  ".wbsal-seg{display:inline-flex;align-items:center;gap:6px;padding:4px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-surface)}",
  ".wbsal-seg .wbsal-btn{border-color:transparent;background:transparent}",
  ".wbsal-seg .wbsal-btn.primary{background:var(--wb-accent);color:var(--dsw-alias-label-primary-inverted)}",
  ".wbsal-seg-year{font-size:13px;font-weight:650;font-variant-numeric:tabular-nums;min-width:64px;text-align:center}",
  ".wbsal-section{display:flex;flex-direction:column;gap:12px}",
  ".wbsal-section-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px}",
  ".wbsal-section-head h3{font-size:13.5px;font-weight:650;margin:0}",
  ".wbsal-section-head span{font-size:11.5px;color:var(--wb-muted)}",
  ".wbsal-section-tools{display:flex;align-items:center;gap:12px;flex-wrap:wrap}",
  // 图表口径切换：与任务插件统计页一致的分段式小控件，选中态用 aria-pressed 表达。
  ".wbsal-metric{display:inline-flex;align-items:center;gap:2px;padding:2px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface)}",
  ".wbsal-metric button{appearance:none;border:0;background:transparent;color:var(--wb-muted);font:inherit;font-size:11.5px;padding:4px 8px;border-radius:6px;cursor:pointer;white-space:nowrap}",
  ".wbsal-metric button:hover{background:color-mix(in srgb,var(--wb-muted) 12%,transparent);color:var(--wb-text)}",
  ".wbsal-metric button.on,.wbsal-metric button[aria-pressed=true]{background:var(--wb-accent);color:var(--wb-on-accent);font-weight:600}",
  ".wbsal-metric button:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbsal-chart{display:flex;align-items:flex-end;gap:8px;height:210px;padding:8px 2px 0;border-bottom:1px solid var(--wb-line)}",
  ".wbsal-bar{flex:1 1 0;min-width:14px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;height:100%}",
  ".wbsal-bar-value{font-size:10.5px;line-height:1;color:var(--wb-muted);font-variant-numeric:tabular-nums;white-space:nowrap}",
  ".wbsal-bar-fill{width:72%;max-width:42px;border-radius:6px 6px 2px 2px;background:color-mix(in srgb,var(--wb-accent) 38%,transparent);transition:background .12s}",
  ".wbsal-bar-fill.top{background:var(--wb-accent)}",
  ".wbsal-bar:hover .wbsal-bar-fill{background:color-mix(in srgb,var(--wb-accent) 70%,transparent)}",
  ".wbsal-axis{display:flex;gap:8px;padding-top:7px}",
  ".wbsal-axis span{flex:1 1 0;text-align:center;font-size:10.5px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
  ".wbsal-chart-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:11.5px;color:var(--wb-muted)}",
  ".wbsal-legend{display:inline-flex;align-items:center;gap:6px}",
  ".wbsal-legend i{width:8px;height:8px;border-radius:2px;background:var(--wb-accent);display:inline-block}",
  ".wbsal-legend i.soft{background:color-mix(in srgb,var(--wb-accent) 38%,transparent)}",
  ".wbsal-series{display:flex;align-items:center;gap:6px;flex-wrap:wrap}",
  ".wbsal-series button{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid var(--wb-border);border-radius:999px;background:var(--wb-surface);color:var(--wb-fg,inherit);font-size:12px;line-height:1;cursor:pointer;transition:opacity .12s,border-color .12s,background .12s}",
  ".wbsal-series button:hover{border-color:color-mix(in srgb,var(--wb-accent) 45%,var(--wb-border))}",
  ".wbsal-series button.off{opacity:.45;color:var(--wb-muted)}",
  ".wbsal-series button.off i{filter:grayscale(1)}",
  ".wbsal-series i{width:14px;height:3px;border-radius:2px;display:inline-block;background:var(--wb-muted)}",
  ".wbsal-series i.s1,.wbsal-line-dot.s1{background:var(--wb-accent)}",
  ".wbsal-series i.s2,.wbsal-line-dot.s2{background:var(--wb-ok)}",
  ".wbsal-series i.s3,.wbsal-line-dot.s3{background:var(--wb-warn)}",
  ".wbsal-series i.s4,.wbsal-line-dot.s4{background:color-mix(in oklab,var(--wb-accent) 45%,var(--wb-danger))}",
  ".wbsal-series i.s5,.wbsal-line-dot.s5{background:color-mix(in oklab,var(--wb-ok) 55%,var(--wb-accent))}",
  ".wbsal-series i.s6,.wbsal-line-dot.s6{background:color-mix(in oklab,var(--wb-warn) 60%,var(--wb-danger))}",
  ".wbsal-series i.sum,.wbsal-line-dot.sum{background:color-mix(in oklab,var(--wb-muted) 45%,var(--wb-accent))}",
  ".wbsal-line.sum{stroke:color-mix(in oklab,var(--wb-muted) 45%,var(--wb-accent));stroke-dasharray:7 4}",
  ".wbsal-line-dot.sum{fill:color-mix(in oklab,var(--wb-muted) 45%,var(--wb-accent))}",
  ".wbsal-linechart{width:100%;padding:10px 2px 0;position:relative}",
  ".wbsal-hit{fill:transparent;cursor:crosshair}",
  ".wbsal-hit-area{fill:transparent}",
  ".wbsal-crosshair{stroke:color-mix(in srgb,var(--wb-accent) 55%,transparent);stroke-width:1;stroke-dasharray:3 3;vector-effect:non-scaling-stroke}",
  ".wbsal-line-dot.is-hot{stroke:var(--wb-card);stroke-width:2}",
  ".wbsal-tip{position:absolute;top:6px;transform:translateX(-50%);z-index:3;pointer-events:none;min-width:170px;padding:9px 11px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-card);box-shadow:0 8px 22px rgba(15,23,42,.16)}",
  ".wbsal-tip.is-right{transform:translateX(-100%)}",
  ".wbsal-tip.is-left{transform:none}",
  ".wbsal-tip strong{display:block;font-size:12px;color:var(--wb-muted);font-weight:600;margin-bottom:6px}",
  ".wbsal-tip-row{display:flex;align-items:center;gap:7px;font-size:12px;line-height:1.7}",
  ".wbsal-tip-row i{width:14px;height:3px;border-radius:2px;background:var(--wb-muted);flex:0 0 auto}",
  ".wbsal-tip-row span{color:var(--wb-muted)}",
  ".wbsal-tip-row b{margin-left:auto;font-variant-numeric:tabular-nums;font-weight:650}",
  ".wbsal-tip-row i.s1{background:var(--wb-accent)}",
  ".wbsal-tip-row i.s2{background:var(--wb-ok)}",
  ".wbsal-tip-row i.s3{background:var(--wb-warn)}",
  ".wbsal-tip-row i.s4{background:color-mix(in oklab,var(--wb-accent) 45%,var(--wb-danger))}",
  ".wbsal-tip-row i.s5{background:color-mix(in oklab,var(--wb-ok) 55%,var(--wb-accent))}",
  ".wbsal-tip-row i.s6{background:color-mix(in oklab,var(--wb-warn) 60%,var(--wb-danger))}",
  ".wbsal-tip-row i.sum{background:color-mix(in oklab,var(--wb-muted) 45%,var(--wb-accent))}",
  ".wbsal-tip em{display:block;margin-top:5px;font-size:11px;font-style:normal;color:var(--wb-muted)}",

  ".wbsal-stack{display:flex;flex-direction:column;gap:16px}",
  ".wbsal-section-note{font-size:11.5px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
  ".wbsal-linechart .wbsalc-trend-wrap{width:100%}",
  ".wbsal-chart-hint{margin-top:8px;padding:10px 12px;border-radius:8px;background:color-mix(in srgb,var(--wb-muted) 10%,transparent);color:var(--wb-muted);font-size:12px}",
  ".wbsal-social-foot{display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-top:14px;flex-wrap:wrap}",
  ".wbsal-linechart svg{display:block;width:100%;height:auto;overflow:visible}",
  ".wbsal-linechart text{fill:var(--wb-muted);font-size:11px;font-variant-numeric:tabular-nums}",
  ".wbsal-line-gridline{stroke:var(--wb-line);stroke-width:1;vector-effect:non-scaling-stroke}",
  ".wbsal-line{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}",
  ".wbsal-line.s1{stroke:var(--wb-accent)}",
  ".wbsal-line.s2{stroke:var(--wb-ok)}",
  ".wbsal-line.s3{stroke:var(--wb-warn)}",
  ".wbsal-line.s4{stroke:color-mix(in oklab,var(--wb-accent) 45%,var(--wb-danger))}",
  ".wbsal-line.s5{stroke:color-mix(in oklab,var(--wb-ok) 55%,var(--wb-accent))}",
  ".wbsal-line.s6{stroke:color-mix(in oklab,var(--wb-warn) 60%,var(--wb-danger))}",
  ".wbsal-line-dot{stroke:none}",
  ".wbsal-line-dot.s1{fill:var(--wb-accent)}",
  ".wbsal-line-dot.s2{fill:var(--wb-ok)}",
  ".wbsal-line-dot.s3{fill:var(--wb-warn)}",
  ".wbsal-line-dot.s4{fill:color-mix(in oklab,var(--wb-accent) 45%,var(--wb-danger))}",
  ".wbsal-line-dot.s5{fill:color-mix(in oklab,var(--wb-ok) 55%,var(--wb-accent))}",
  ".wbsal-line-dot.s6{fill:color-mix(in oklab,var(--wb-warn) 60%,var(--wb-danger))}",

  ".wbsal-comp{display:flex;flex-direction:column;gap:7px}",
  ".wbsal-comp-row{display:grid;grid-template-columns:92px minmax(60px,1fr) 132px;gap:10px;align-items:center;font-size:12px}",
  ".wbsal-comp-row span:first-child{color:var(--wb-text,inherit)}",
  ".wbsal-comp-track{height:7px;border-radius:999px;background:var(--wb-line);overflow:hidden}",
  ".wbsal-comp-fill{height:100%;border-radius:999px;background:var(--wb-accent)}",
  ".wbsal-comp-fill.deduction{background:var(--wb-warn)}",
  ".wbsal-comp-value{text-align:right;font-variant-numeric:tabular-nums;color:var(--wb-muted)}",
  ".wbsal-comp-value b{color:var(--wb-text,inherit);font-weight:600}",
  ".wbsal-comp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px}",
  ".wbsal-table th.num,.wbsal-table td.num{text-align:right}",
  ".wbsal-table tbody tr:hover td{background:color-mix(in srgb,var(--wb-accent) 4%,transparent)}",

  /* 空态 */
  ".wbsal-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:180px;padding:44px 16px;border:1px dashed var(--wb-border);border-radius:12px;color:var(--wb-muted);font-size:12.5px;text-align:center}",
  ".wbsal-empty strong{font-size:13px;font-weight:650;color:var(--wb-text,inherit)}",
  ".wbsal-empty-actions{display:flex;gap:8px;justify-content:center;margin-top:2px}",
  ".wbsal-inline-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}",
  /* 加载骨架：三行记录高度（44px），占位尺寸与真实行一致，切到数据时不跳。 */
  ".wbsal-skeleton{display:flex;flex-direction:column;gap:8px;padding:10px;border:1px solid var(--wb-border);border-radius:12px;background:var(--wb-card)}",
  ".wbsal-skeleton-row{height:44px;border-radius:8px;background:color-mix(in srgb,var(--wb-muted) 12%,transparent);animation:wbsal-pulse 1.4s ease-in-out infinite}",
  "@keyframes wbsal-pulse{0%,100%{opacity:.55}50%{opacity:1}}",
  "@media (prefers-reduced-motion:reduce){.wbsal-skeleton-row{animation:none}}",
  /* 骨架保留一句给读屏的加载提示，但不上屏（不用 C.Empty 的「加载中…」文本块）。 */
  ".wbsal-sr-only{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}",
  ".wbsal-error{display:flex;flex-direction:column;align-items:flex-start;gap:8px}",

  /* 五险一金 */
  ".wbsal-social{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px 14px}",
  ".wbsal-social-item{border:1px solid var(--wb-line);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:3px;background:color-mix(in srgb,var(--wb-muted) 5%,transparent)}",
  ".wbsal-social-item span{font-size:11px;color:var(--wb-muted)}",
  ".wbsal-social-item b{font-size:15px;font-weight:650;font-variant-numeric:tabular-nums}",
  ".wbsal-social-item em{font-size:11px;font-style:normal;color:var(--wb-muted)}",

  /* 共享组件在深色主题下的覆盖：base 里 notice/pill/json 写死了浅色，这里改成 token */
  ".wbsal-notice{padding:9px 11px;border-radius:9px;font-size:12px;background:color-mix(in srgb,var(--wb-accent) 10%,transparent);color:var(--wb-text,inherit);border:1px solid color-mix(in srgb,var(--wb-accent) 18%,transparent)}",
  ".wbsal-notice.ok{background:color-mix(in srgb,var(--wb-ok) 12%,transparent);color:var(--wb-ok);border-color:color-mix(in srgb,var(--wb-ok) 22%,transparent)}",
  ".wbsal-notice.error{background:color-mix(in srgb,var(--wb-danger) 12%,transparent);color:var(--wb-danger);border-color:color-mix(in srgb,var(--wb-danger) 22%,transparent)}",
  ".wbsal-pill{display:inline-flex;align-items:center;padding:1px 7px;border-radius:999px;font-size:11px;font-weight:600;line-height:1.7;background:color-mix(in srgb,var(--wb-muted) 14%,transparent);color:var(--wb-muted)}",
  ".wbsal-pill.ok{background:color-mix(in srgb,var(--wb-ok) 13%,transparent);color:var(--wb-ok)}",
  ".wbsal-pill.warn{background:color-mix(in srgb,var(--wb-warn) 15%,transparent);color:var(--wb-warn)}",
  ".wbsal-pill.error{background:color-mix(in srgb,var(--wb-danger) 13%,transparent);color:var(--wb-danger)}",
  ".wbsal-json{margin:0;padding:10px;border-radius:9px;background:color-mix(in srgb,var(--wb-muted) 8%,transparent);font-size:11.5px;line-height:1.6;max-height:240px;overflow:auto;color:var(--wb-text,inherit)}",

  /* 说明页 */
  ".wbsal-card h3{margin:0 0 10px;font-size:14px;font-weight:600;letter-spacing:-0.01em}",
  ".wbsal-page > .wbsal-card + .wbsal-card{margin-top:14px}",
  ".wbsal-row{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end}",

  /* 筛选 sheet：底部抽屉外壳来自 lib/sheet.cjs，这里只做遮罩、分组与底栏。 */
  ".wbsal-sheet-mask{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:color-mix(in oklab,var(--wb-muted) 52%,transparent);backdrop-filter:blur(2px)}",
  ".wbsal-sheet-mask .wbsheet{width:100%;max-width:560px}",
  ".wbsal-sheet-group{display:flex;flex-direction:column;gap:8px;margin-bottom:14px}",
  ".wbsal-sheet-label{font-size:11.5px;font-weight:600;color:var(--wb-muted)}",
  ".wbsal-sheet-note{margin:0;font-size:11.5px;color:var(--wb-muted)}",
  ".wbsal-metric-wrap{flex-wrap:wrap;gap:4px;max-width:100%}",
  ".wbsal-sheet-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%}",
  ".wbsal-sheet-foot .wbsal-btn{min-height:40px}",
  ".wbsal-sheet-foot .wbsal-btn.primary{flex:1}",

  /* 窄档顶栏：一行只放「标题 + 年度入口 + ⋯」，搜索/筛选/口径都进抽屉。 */
  ".wbsal-topbar{display:flex;align-items:center;gap:8px;padding:10px 12px 4px}",
  ".wbsal-topbar-title{flex:1;min-width:0;font-size:15px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbsal-topbar-year{white-space:nowrap;font-variant-numeric:tabular-nums}",
  ".wbsal-topbar-more{flex:none;width:34px;height:34px;justify-content:center;font-size:16px;line-height:1}",
  /* 卡片流：一张卡只讲一件事（这一笔实发多少），点整张卡进抽屉看全部字段。 */
  ".wbsal-cards-wrap{display:flex;flex-direction:column;gap:12px;padding:6px 12px 0}",
  ".wbsal-cards{display:flex;flex-direction:column;gap:8px}",
  // 紧凑档两列卡片：结构差异挂在壳类名下，容器查询不再改列数。
  ".wbsal-shell-compact .wbsal-cards-2 .wbsal-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}",
  ".wbsal-card-item{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:10px 14px;border:1px solid var(--wb-border);border-radius:12px;background:var(--wb-card);color:inherit;font:inherit;text-align:left;cursor:pointer}",
  ".wbsal-card-item:hover{background:var(--wb-surface)}",
  ".wbsal-card-item:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px}",
  ".wbsal-card-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;align-items:flex-end;text-align:right}",
  ".wbsal-card-net{font-size:16px;font-weight:680;font-variant-numeric:tabular-nums;color:var(--wb-text,inherit)}",
  ".wbsal-card-sub{font-size:11.5px;color:var(--wb-muted)}",
  ".wbsal-card-arrow{flex:none;color:var(--wb-muted);font-size:16px;line-height:1}",
  /* 抽屉里的单列选项列表（年度、口径）。 */
  ".wbsal-pick-list{display:flex;flex-direction:column}",
  ".wbsal-pick-item{display:flex;align-items:center;gap:10px;width:100%;min-height:46px;padding:0 16px;border:0;border-bottom:1px solid var(--wb-line);background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}",
  ".wbsal-pick-item:last-child{border-bottom:0}",
  ".wbsal-pick-item:hover{background:var(--wb-surface)}",
  ".wbsal-pick-item:focus-visible{outline:2px solid var(--wb-accent);outline-offset:-2px}",
  ".wbsal-pick-item.on{color:var(--wb-accent);font-weight:600}",
  ".wbsal-pick-flag{margin-left:auto;font-size:12px;color:var(--wb-muted)}",
  /* 整屏明细抽屉：单列、一次只看一条记录，动作条固定在 footer。 */
  ".wbsal-drawer-body{display:flex;flex-direction:column;gap:14px;padding:14px 16px}",
  ".wbsal-drawer-info{font-size:12px;line-height:1.6;color:var(--wb-muted)}",
  ".wbsal-drawer-actions{display:flex;align-items:center;gap:10px;padding:10px 12px calc(10px + var(--wb-safe-bottom,0px))}",
  ".wbsal-drawer-actions .wbsal-btn{flex:1;min-height:44px;justify-content:center}",
  /* 结构差异按壳落地：渲染哪棵树只看宿主解析出的 views[].display 变体（client.src.cjs），
     这里只给命中同一个壳的类名补结构规则。@container 里只留像素差异——留白、字号、
     间距、图表高度、点击区与弹窗铺满方式，不再改列数、主轴、折行或显隐。 */
  ".wbsal-shell-narrow .wbsal-section-head,.wbsal-shell-compact .wbsal-section-head{flex-wrap:wrap}",
  ".wbsal-shell-narrow .wbsal-detail-foot,.wbsal-shell-compact .wbsal-detail-foot{flex-direction:column;align-items:flex-start}",
  ".wbsal-shell-narrow .wbsal-empty-actions,.wbsal-shell-compact .wbsal-empty-actions{flex-direction:column;align-items:stretch;width:100%;max-width:320px}",
  ".wbsal-shell-narrow .wbsal-chips,.wbsal-shell-compact .wbsal-chips{flex-wrap:wrap}",
  ".wbsal-shell-narrow .wbsal-comp-row,.wbsal-shell-compact .wbsal-comp-row{grid-template-columns:80px minmax(40px,1fr) 108px}",
  "@container wbsal (max-width:759px){"
    + ".wbsal-page{padding:0 0 calc(32px + var(--wb-safe-bottom,0px));gap:12px}"
    + ".wbsal-chart{height:170px}"
    + ".wbsal-empty{padding:32px 16px;min-height:180px;justify-content:center}"
    + ".wbsal-empty .wbsal-btn{min-height:44px;justify-content:center}"
    // 遮罩不再自己滚（第三层滚动），也不再吃水平内边距：18px×2 加上共享窄档
    // calc(100vw-16px) 的对话框，在 390 视口正好多出 20px，这是一期实测到的横向溢出。
    + ".wbsal-mask{padding:0;overflow:hidden;align-items:center}"
    + ".wbsal-modal.wbsal-modal{width:100%;max-width:none;margin:0}"
    + ".wbsal-form-modal .wbctl-dialog-foot{padding-bottom:calc(6px + var(--wb-safe-bottom,0px))}"
    + "}",
  // ≤519：提示卡收窄并做左右钳制；卡片金额保持 tabular-nums 右对齐。
  "@container wbsal (max-width:519px){"
    + ".wbsal-card{padding:12px 14px}"
    + ".wbsal-kpi strong{font-size:20px}"
    + ".wbsal-section-head h3{font-size:13px}"
    + ".wbsal-tip{min-width:148px}"
    + ".wbsal-tip.is-left{transform:none}"
    + ".wbsal-card-net{font-size:17px}"
    + "}",
];

var DATE = require("../../../lib/date-picker-styles.cjs")("wbsal");

// 金额格子用共享数字控件：占满栅格列，数字右对齐更像账目。
var AMOUNT = [
  ".wbsal-form-grid .wbctl-num{width:100%}",
  ".wbsal-form-grid .wbctl-num-box{width:100%}",
  ".wbsal-form-grid .wbctl-num-input{width:100%;box-sizing:border-box;text-align:right}",
  // 分阶段表单：每组金额之间留出间距，步骤内容区不再被外层卡片裁切。
  ".wbsal-steps-groups{display:flex;flex-direction:column;gap:16px}",
];

module.exports = BASE.concat(
  PAGE,
  [DATE],
  AMOUNT,
  require("../../../lib/stepper.cjs").styles,
  require("../../../lib/staged-dialog.cjs").styles,
  require("../../../lib/number-field.cjs").styles,
  // 窄档整屏弹窗（overlay 的 sheet 模式）与筛选面板底部抽屉的共享样式，必须一并注入，
  // 否则「铺满整屏」只剩九成高度、抽屉抓手与安全区也丢失。
  [require("../../../lib/overlay.cjs").sheetStyles, require("../../../lib/sheet.cjs").styles, require("../../../lib/panel-host.cjs").styles],
  // 窄屏 v2 的形态类（月份条/三数汇总/账单就地展开/快捷记账底条）与它们用到的共享件样式。
  require("./v2-styles.cjs"),
).join("\n");
