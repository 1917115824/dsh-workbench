// 窄屏 v2 形态件样式：单任务流 / 双层列表 / 三栏 / 短屏网格共用一套类名与像素尺度。
//
// 规矩（docs/specs/61 与 UI/08、11）：结构差异只能由壳决定；这里只写像素细节与
// 「同一结构在不同宽度下怎么排得下」——所以没有 @media、也没有容器查询改结构，
// 唯一自适配的地方是 .wbn-grid 的 auto-fill：列数是 CSS 算的，壳里不读宽度。
// 颜色/边框/阴影/遮罩一律取主题 token，不写死色值。
"use strict";

var HIT = "var(--wb-ctl-h-lg,40px)";

var CSS = [
  // —— 根与滚动层：一个视图只有一个滚动层，壳根撑满且自己锁住溢出 ——
  ".wbn-root{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0;height:100%;overflow:hidden;background:var(--wb-surface);color:var(--wb-text,currentColor);font-size:var(--wb-font-body,12.5px)}",
  ".wbn-screen{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0;overflow:hidden}",
  ".wbn-scroll{flex:1;min-height:0;min-width:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-bottom:8px}",
  ".wbn-body{flex:1;min-height:0;min-width:0;display:flex;flex-direction:column;overflow:hidden}",

  // —— 顶栏：一行四件（目录 / 标题 / 筛选 / 更多），搜索与筛选不常驻第二行 ——
  ".wbn-topbar{display:flex;align-items:center;gap:4px;flex:none;padding:4px 8px 4px 4px;background:var(--wb-surface);border-bottom:1px solid var(--wb-line)}",
  ".wbn-topbar-title{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;line-height:1.25}",
  ".wbn-topbar-title strong{font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbn-path{font-size:11px;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",

  // —— 按钮：触控底线由 density-tokens 给，这里只管排布与层级 ——
  ".wbn-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:" + HIT + ";padding:0 12px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-card);color:var(--wb-text,currentColor);font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}",
  ".wbn-btn:hover{background:color-mix(in oklab,var(--wb-text,currentColor) 6%,var(--wb-card))}",
  ".wbn-btn:focus-visible{outline:2px solid color-mix(in oklab,var(--wb-accent) 60%,transparent);outline-offset:1px}",
  ".wbn-btn[disabled]{opacity:.5;cursor:default}",
  ".wbn-btn.is-primary{border-color:transparent;background:var(--wb-accent);color:var(--wb-on-accent,#fff)}",
  ".wbn-btn.is-danger{border-color:color-mix(in oklab,var(--wb-danger) 55%,var(--wb-line));color:var(--wb-danger)}",
  ".wbn-btn.is-icon{min-width:" + HIT + ";padding:0 8px}",
  ".wbn-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;width:" + HIT + ";height:" + HIT + ";border:1px solid transparent;border-radius:10px;background:transparent;color:var(--wb-text,currentColor);cursor:pointer}",
  ".wbn-icon:hover{background:color-mix(in oklab,var(--wb-text,currentColor) 8%,transparent)}",
  ".wbn-icon:focus-visible{outline:2px solid color-mix(in oklab,var(--wb-accent) 60%,transparent);outline-offset:1px}",
  ".wbn-icon[aria-pressed=true]{background:color-mix(in oklab,var(--wb-accent) 16%,transparent);color:var(--wb-accent)}",
  ".wbn-link{border:0;background:transparent;padding:0;font:inherit;color:var(--wb-accent);cursor:pointer;text-decoration:underline}",

  // —— 分段头：粘性、带计数；点整行折叠，不是点小箭头 ——
  // 结构元素多用 <button>：必须显式清掉 UA 的 2px outset 边框，否则深色下会出现一圈白框。

  // —— 任务行：两行版（窄）与单行摘要版（中）共用勾选与尾部图标 ——
  ".wbn-row{display:flex;align-items:flex-start;gap:8px;padding:8px 10px 8px 6px;border-bottom:1px solid var(--wb-line);background:var(--wb-surface)}",
  ".wbn-row:hover{background:color-mix(in oklab,var(--wb-text,currentColor) 4%,var(--wb-surface))}",
  ".wbn-row.is-checked{background:color-mix(in oklab,var(--wb-accent) 10%,var(--wb-surface))}",
  ".wbn-row.is-done .wbn-title{color:var(--wb-muted);text-decoration:line-through}",
  // 完成态在去掉勾选框后只剩文字样式容易漏看：整行再压一档灰底，浅色/深色都由 token 派生。
  ".wbn-row.is-done,.wbn-crow.is-done{background:color-mix(in oklab,var(--wb-text,currentColor) 3%,var(--wb-surface))}",
  // 去勾选（≤519 与 520–759）：左内边距回到卡片正文，主按钮铺满整行作为唯一常显命中区。
  // 勾选框原本占 28px 宽，加上 margin 与 8px gap 约 38px；去掉后标题直接左对齐到卡片内边距，不再留空槽。
  ".wbn-row.is-nocheck{padding:0}",
  ".wbn-row.is-nocheck .wbn-main{align-self:stretch;justify-content:center;padding:8px 0 8px 10px}",
  ".wbn-row.is-nocheck .wbn-tail{padding-right:10px}",
  ".wbn-crow.is-nocheck{grid-template-columns:minmax(0,1fr);padding:0}",
  ".wbn-crow.is-nocheck .wbn-main{padding:6px 10px}",
  ".wbn-check{display:inline-flex;align-items:center;justify-content:center;flex:none;width:28px;height:28px;margin:2px 0 0 2px;border:1.5px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:transparent;cursor:pointer;padding:0}",
  ".wbn-check[aria-checked=true]{border-color:var(--wb-accent);background:var(--wb-accent);color:var(--wb-on-accent,#fff)}",
  ".wbn-check:focus-visible{outline:2px solid color-mix(in oklab,var(--wb-accent) 60%,transparent);outline-offset:2px}",
  ".wbn-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;cursor:pointer;padding:0;border:0;background:transparent;text-align:left;color:inherit;font:inherit}",
  // 主按钮就是行命中区（去掉勾选框后更明显），键盘 tab 到它时要有可见焦点。
  ".wbn-main:focus-visible{outline:2px solid color-mix(in oklab,var(--wb-accent) 60%,transparent);outline-offset:-2px}",
  ".wbn-title{font-size:13.5px;line-height:1.35;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word}",
  ".wbn-meta{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;font-size:11.5px;color:var(--wb-muted);min-width:0}",
  ".wbn-meta span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:14em}",
  ".wbn-due{color:var(--wb-muted)}",
  ".wbn-due.is-overdue{color:var(--wb-danger)}",
  ".wbn-due.is-today{color:var(--wb-warn)}",
  ".wbn-prio{font-variant-numeric:tabular-nums}",
  ".wbn-tail{display:flex;align-items:center;gap:2px;flex:none}",
  ".wbn-crow{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:8px;padding:6px 10px 6px 4px;border-bottom:1px solid var(--wb-line);background:var(--wb-surface)}",
  ".wbn-crow .wbn-title{-webkit-line-clamp:1;font-size:13px}",
  // 单行摘要：标题与元信息同排，超出用省略号，行高比窄档低一档。
  ".wbn-crow .wbn-main{flex-direction:row;align-items:center;gap:10px;overflow:hidden}"
  + ".wbn-crow .wbn-title{flex:1;min-width:0}"
  + ".wbn-crow .wbn-meta{flex:none;flex-wrap:nowrap;overflow:hidden}",
  ".wbn-crow.is-done .wbn-title{color:var(--wb-muted);text-decoration:line-through}",

  // —— 双层列表：分组卡 ——

  // —— 时间线 / 工作区窄档：行是 <button>，UA 默认 inline-block，必须显式撑满 ——
  ".wbn-card{display:block;width:100%;box-sizing:border-box;padding:10px 14px;border:0;border-bottom:1px solid var(--wb-line);background:var(--wb-surface);color:inherit;text-align:left;font:inherit;cursor:pointer}",
  ".wbn-card:hover{background:var(--wb-card)}",
  ".wbn-card:focus-visible{outline:2px solid color-mix(in oklab,var(--wb-accent) 60%,transparent);outline-offset:-2px}",
  ".wbn-tl-row,.wbn-ws-row{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;min-height:var(--wb-ctl-h-xl,46px);align-content:center}",
  ".wbn-tl-row-title,.wbn-ws-row-title{display:block;font-size:13.5px;line-height:1.35;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbn-ws-row .wbn-meta,.wbn-tl-row .wbn-meta{gap:4px 10px}",
  ".wbn-searchbar{display:flex;align-items:center;gap:8px;flex:none;padding:6px 10px;border-bottom:1px solid var(--wb-line);background:var(--wb-surface)}",
  ".wbn-searchbar .wbn-input{flex:1;min-width:0}",
  ".wbn-switch{display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--wb-muted);white-space:nowrap}",
  ".wbn-badge{display:inline-flex;align-items:center;height:18px;padding:0 6px;border-radius:9px;background:var(--wb-card);color:var(--wb-muted);font-size:11px;font-variant-numeric:tabular-nums}",
  ".wbn-tl-detail,.wbn-ws-detail{display:flex;flex-direction:column;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:10px 14px calc(12px + var(--wb-safe-bottom,0px))}",
  ".wbn-tl-members{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column}",
  ".wbn-tl-member{display:flex;align-items:center;gap:10px;min-height:var(--wb-ctl-h-xl,46px);padding:0 2px;border-bottom:1px solid var(--wb-line)}",
  ".wbn-tl-date{flex:none;font-size:11.5px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
  ".wbn-tl-member-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  // —— 详情屏：分段可折叠 + 底部固定操作条 ——
  ".wbn-detail{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0;overflow:hidden}",
  ".wbn-detail-scroll{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain}",
  ".wbn-summary{padding:12px 14px 10px;display:flex;flex-direction:column;gap:8px}",
  ".wbn-summary-row{display:flex;align-items:flex-start;gap:8px}",
  ".wbn-summary-title{font-size:16px;line-height:1.35;font-weight:600;word-break:break-word;flex:1;min-width:0}",
  ".wbn-seg{border-top:1px solid var(--wb-line)}",
  ".wbn-seg-head{display:flex;align-items:center;gap:8px;width:100%;min-height:" + HIT + ";padding:0 14px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;text-align:left}",
  ".wbn-seg-head:focus-visible{outline:2px solid color-mix(in oklab,var(--wb-accent) 60%,transparent);outline-offset:-2px}",
  ".wbn-seg-label{flex:1;min-width:0;font-size:12.5px;font-weight:600}",
  ".wbn-seg-meta{font-size:11.5px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
  ".wbn-seg-body{padding:0 14px 12px;font-size:12.5px;line-height:1.6;color:var(--wb-text,currentColor)}",
  ".wbn-prose{white-space:pre-wrap;word-break:break-word}",
  ".wbn-actions{display:flex;align-items:center;gap:8px;flex:none;padding:8px 10px calc(8px + var(--wb-safe-bottom,0px));border-top:1px solid var(--wb-line);background:var(--wb-card)}",
  ".wbn-actions .wbn-btn{flex:1;min-height:var(--wb-ctl-h-xl,46px)}",

  // —— 新建/编辑：三步分步、全屏压栈 ——
  ".wbn-compose{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden}",
  ".wbn-compose .wbn-scroll{padding:12px 14px 16px}",
  ".wbn-step{display:flex;align-items:center;gap:6px;margin:0 0 12px;font-size:11.5px;color:var(--wb-muted)}",
  ".wbn-step b{color:var(--wb-accent)}",
  ".wbn-form{display:flex;flex-direction:column;gap:12px}",
  ".wbn-field{display:flex;flex-direction:column;gap:6px}",
  ".wbn-fields{display:flex;gap:10px;flex-wrap:wrap}",
  ".wbn-field > .wbn-fields{flex:1}",
  ".wbn-label{font-size:11.5px;font-weight:600;color:var(--wb-muted);letter-spacing:.02em}",
  ".wbn-input,.wbn-textarea{width:100%;box-sizing:border-box;min-height:var(--wb-ctl-h-lg,40px);padding:8px 10px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface);color:var(--wb-text,currentColor);font:inherit;font-size:13.5px}",
  ".wbn-textarea{min-height:96px;resize:vertical;line-height:1.5}",
  ".wbn-input:focus-visible,.wbn-textarea:focus-visible{outline:2px solid color-mix(in oklab,var(--wb-accent) 55%,transparent);outline-offset:-1px}",
  ".wbn-chips{display:flex;gap:6px;overflow-x:auto;padding:2px 0;scrollbar-width:none}",
  ".wbn-chips::-webkit-scrollbar{display:none}",
  ".wbn-chip{flex:none;min-height:var(--wb-ctl-h-md,32px);padding:0 12px;border:1px solid var(--wb-line);border-radius:999px;background:var(--wb-card);color:var(--wb-text,currentColor);font:inherit;font-size:12px;cursor:pointer}",
  ".wbn-chip[aria-pressed=true]{border-color:transparent;background:var(--wb-accent);color:var(--wb-on-accent,#fff)}",
  ".wbn-quick-dates{display:flex;gap:6px;flex-wrap:wrap}",
  ".wbn-tables{display:flex;flex-direction:column;gap:6px}",
  ".wbn-table{display:flex;align-items:center;gap:8px;width:100%;min-height:" + HIT + ";padding:0 12px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-card);color:inherit;font:inherit;text-align:left;cursor:pointer}",
  ".wbn-table[aria-pressed=true]{border-color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 12%,var(--wb-card))}",
  ".wbn-table-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbn-error{margin:0;padding:8px 10px;border-radius:9px;border:1px solid color-mix(in oklab,var(--wb-danger) 45%,var(--wb-line));background:color-mix(in oklab,var(--wb-danger) 10%,var(--wb-card));color:var(--wb-danger);font-size:12px}",
  ".wbn-hint{margin:0;padding:16px 14px;color:var(--wb-muted);font-size:12.5px;text-align:center}",
  ".wbn-pane-empty{display:flex;align-items:center;justify-content:center;flex:1;padding:24px}",

  // —— 面板正文：动作表、目录、筛选 ——
  ".wbn-menu{display:flex;flex-direction:column}",
  ".wbn-menu-row{display:flex;align-items:center;gap:10px;width:100%;min-height:var(--wb-ctl-h-xl,46px);padding:0 14px;border:0;border-bottom:1px solid var(--wb-line);background:transparent;color:inherit;font:inherit;font-size:13.5px;text-align:left;cursor:pointer}",
  ".wbn-menu-row:hover{background:color-mix(in oklab,var(--wb-text,currentColor) 6%,transparent)}",
  ".wbn-menu-label{flex:1;min-width:0}",
  ".wbn-confirm{padding:12px 14px;border-bottom:1px solid var(--wb-line);background:color-mix(in oklab,var(--wb-danger) 8%,var(--wb-card))}",
  ".wbn-confirm p{margin:0 0 10px;font-size:12.5px;color:var(--wb-text,currentColor)}",
  ".wbn-confirm .wbn-fields{gap:8px}",
  ".wbn-tree-panel,.wbn-filter-panel{display:flex;flex-direction:column;flex:1;min-height:0;padding:10px 12px;gap:8px}",
  ".wbn-filter-body{flex:1;min-height:0;overflow-y:auto}",
  ".wbn-search{display:flex;gap:6px;flex:none}",
  ".wbn-pick{display:flex;flex-direction:column;gap:6px}",
  ".wbn-pick-label{font-size:11.5px;color:var(--wb-muted);font-weight:600}",
  ".wbn-pick-items{display:flex;flex-wrap:wrap;gap:6px}",
  ".wbn-pick-item{min-height:var(--wb-ctl-h-md,32px);padding:0 12px;border:1px solid var(--wb-line);border-radius:999px;background:var(--wb-card);color:inherit;font:inherit;font-size:12px;cursor:pointer}",
  ".wbn-pick-item[aria-pressed=true]{border-color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 14%,var(--wb-card));color:var(--wb-accent)}",
  ".wbn-page{display:flex;align-items:center;justify-content:center;gap:8px;flex:1;min-width:0;font-size:11.5px;color:var(--wb-muted);font-variant-numeric:tabular-nums;white-space:nowrap}",
  ".wbn-selected{flex:1;font-size:12px;color:var(--wb-muted)}",

  // —— 短屏：只压头区与行高，不改结构 ——
  ".wbn-short .wbn-topbar{padding-top:2px;padding-bottom:2px}",
  ".wbn-short .wbn-row{padding-top:5px;padding-bottom:5px}",
  ".wbn-short .wbn-summary{padding-top:8px}",
  // 矮屏最缺纵向空间：分段铺进自适应网格（列数由 CSS 算，壳不读宽度）。
  // 记录平铺后的容器：窄档与矮屏都是一列，矮屏在宽容器里改多列 auto-fill。
  ".wbn-list{display:flex;flex-direction:column;gap:8px;padding:10px}",
  ".wbn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px;padding:8px}",
  // 结构元素多用 <button>：必须显式清掉 UA 的 2px outset 边框，否则深色下会出现一圈白框。

  // —— 三栏：目录 / 列表 / 详情同时可见 ——
  // 三栏宽度全用比例：窄档审计禁止「固定像素和 >340px」的栅格，太宽的平板按比例摊开即可。
  ".wbn-panes{display:grid;grid-template-columns:2fr 2.6fr 3fr;gap:0;flex:1;min-height:0;min-width:0;overflow:hidden}",
  ".wbn-pane-tree,.wbn-pane-list,.wbn-pane-detail{display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hidden;border-right:1px solid var(--wb-line)}",
  ".wbn-pane-detail{border-right:0;background:var(--wb-surface)}",
  ".wbn-pane-head{display:flex;align-items:center;gap:4px;padding:4px 4px 4px 12px;border-bottom:1px solid var(--wb-line)}",
  ".wbn-pane-head strong{flex:1;min-width:0;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbn-tree-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 6px}",
  ".wbn-pane-rows{display:block}",
  // 目录栏只有 ~200px：宽档的树行会换行叠字，这里压成单行省略，描述与计数让位给名字。
  ".wbn-pane-tree .wbt-tree-row{font-size:12.5px;min-height:var(--wb-ctl-h-sm,26px)}",
  ".wbn-pane-tree .wbt-tn{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}",
  ".wbn-pane-tree .wbt-tdesc{display:none}",
  ".wbn-pane-tree .wbt-tcnt{flex:none}",
].join("\n");

module.exports = CSS;
