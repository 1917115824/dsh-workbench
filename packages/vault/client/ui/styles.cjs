"use strict";
/**
 * 凭据保险箱界面样式。
 *
 * 约定：
 * 1. 颜色、边框、阴影、遮罩只用主题 token（--wb-*、--dsw-alias-*），不写死色值，
 *    浅色/深色都由宿主主题派生；hover/focus/disabled 三态在两种主题下都要可辨。
 * 2. 结构类按「页头 → 工具条 → 卡片/指标 → 表格 → 空态 → 弹层」排，视图只组合这些类，
 *    不再各页自己写行内样式。
 * 3. 共享件（secret-field / vault-lock / filter-checklist / icon-label）的样式在文件末尾合并，
 *    本文件不再重复定义它们的类。
 */
module.exports = [
  /* ---------- 根容器与文字 ---------- */
  // 间距刻度：页面/卡片/行三级，视图只引用变量，避免每处各写 14px、10px、6px 这类魔法数。
  // 视图壳只负责排版，不自己做滚动容器：宿主把视图盒高度交给我们，滚动交给每屏唯一的滚动叶子
  // （.wbv-list-body / .wbv-detail-body / .wbpanel-content）。以前这里是 overflow:auto + min-height:100%，
  // 窄屏上列表和详情会各自再滚一次，页头也被一起卷走。
  ".wbv{display:flex;flex-direction:column;gap:var(--wbv-gap-page,14px);flex:1;height:100%;min-height:0;overflow:hidden;padding:2px;font-size:13px;line-height:1.5;color:inherit;--wbv-gap-page:14px;--wbv-gap-card:10px;--wbv-gap-row:6px}",
  ".wbv h2,.wbv h3{margin:0}",
  ".wbv-muted{color:var(--wb-muted)}",
  ".wbv-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
  ".wbv-inline{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}",
  ".wbv-grow{flex:1 1 auto;min-width:0}",
  ".wbv-stack{display:flex;flex-direction:column;gap:10px;min-width:0}",

  /* ---------- 页头 ---------- */
  ".wbv-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}",
  ".wbv-head-main{display:flex;flex-direction:column;gap:3px;min-width:0}",
  ".wbv-title-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}",
  ".wbv-title{display:flex;align-items:center;gap:8px;margin:0;font-size:17px;font-weight:650;line-height:1.25}",
  /* 页头计数：只在标题行里做小号说明，不再往回长一个和 tab 重复的大标题。 */
  ".wbv-count{font-size:11.5px;font-weight:500;color:var(--wb-muted);font-variant-numeric:tabular-nums;white-space:nowrap}",
  ".wbv-sub{margin:0;font-size:12px;color:var(--wb-muted);max-width:76ch}",
  ".wbv-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",

  /* ---------- 工具条 ---------- */
  ".wbv-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
  ".wbv-toolbar>.wbv-search{flex:0 1 260px;width:260px;max-width:100%}",
  ".wbv-toolbar>.wbv-select{flex:0 0 auto;width:auto;min-width:120px}",
  ".wbv-toolbar-tail{flex:1 1 auto}",
  // 类型筛选下拉（共享 search-picker）：外形对齐同排的搜索框/下拉，浮层只用主题 token。
  ".wbv-filter{position:relative;display:inline-flex;flex:none;min-width:0}",
  ".wbv-filter-btn{display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;min-height:30px;padding:5px 9px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:inherit;font:inherit;font-size:12.5px;cursor:pointer;white-space:nowrap}",
  ".wbv-filter-btn:hover:enabled{border-color:color-mix(in srgb,var(--wb-accent) 52%,var(--wb-border))}",
  ".wbv-filter-btn.on{border-color:color-mix(in srgb,var(--wb-accent) 62%,var(--wb-border));background:color-mix(in srgb,var(--wb-accent) 9%,var(--wb-surface))}",
  ".wbv-filter-btn:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbv-filter-menu{position:absolute;z-index:60;top:calc(100% + 6px);left:0;width:236px;max-height:320px;overflow:auto;padding:8px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-card);box-shadow:0 14px 34px color-mix(in srgb,var(--wb-muted) 32%,transparent)}",

  /* ---------- 按钮 ---------- */
  ".wbv-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:30px;padding:0 11px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-card);color:inherit;font:inherit;font-size:12.5px;white-space:nowrap;cursor:pointer;transition:background 140ms ease,border-color 140ms ease,color 140ms ease}",
  ".wbv-btn:hover:enabled{background:color-mix(in srgb,var(--wb-accent) 8%,var(--wb-card));border-color:color-mix(in srgb,var(--wb-accent) 52%,var(--wb-border))}",
  ".wbv-btn:active:enabled{background:color-mix(in srgb,var(--wb-accent) 14%,var(--wb-card))}",
  ".wbv-btn:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px}",
  ".wbv-btn:disabled{opacity:.45;cursor:not-allowed}",
  ".wbv-btn.wbv-slot-icon{width:28px;min-height:26px;padding:0;flex:none}",
  ".wbv-btn.wbv-slot-icon svg{flex:none}",
  ".wbv-btn.primary{background:var(--wb-accent);border-color:var(--wb-accent);color:var(--dsw-alias-label-primary-inverted);font-weight:600}",
  ".wbv-btn.primary:hover:enabled{background:color-mix(in srgb,var(--wb-accent) 86%,var(--wb-muted));border-color:transparent}",
  ".wbv-btn.primary:active:enabled{background:color-mix(in srgb,var(--wb-accent) 78%,var(--wb-muted))}",
  ".wbv-btn.danger{color:var(--wb-danger);border-color:color-mix(in srgb,var(--wb-danger) 42%,var(--wb-border))}",
  ".wbv-btn.danger:hover:enabled{background:color-mix(in srgb,var(--wb-danger) 10%,var(--wb-card));border-color:color-mix(in srgb,var(--wb-danger) 60%,var(--wb-border))}",
  ".wbv-btn.ghost{min-height:26px;padding:0 6px;background:transparent;border-color:transparent;color:var(--wb-muted)}",
  ".wbv-btn.ghost:hover:enabled{background:color-mix(in srgb,var(--wb-accent) 10%,transparent);border-color:transparent;color:var(--wb-accent)}",
  ".wbv-btn.wbv-delete{color:var(--wb-danger)}",
  ".wbv-btn.ghost.wbv-delete:hover:enabled{background:color-mix(in srgb,var(--wb-danger) 10%,transparent);color:var(--wb-danger)}",
  ".wbv-icon-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--wb-muted);cursor:pointer;flex:none}",
  ".wbv-icon-btn:hover:enabled{background:color-mix(in srgb,var(--wb-accent) 10%,transparent);color:var(--wb-accent)}",
  ".wbv-icon-btn:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px}",
  ".wbv-icon-btn:disabled{opacity:.45;cursor:not-allowed}",

  /* ---------- 表单 ---------- */
  ".wbv-field{display:flex;flex-direction:column;gap:5px;min-width:0}",
  ".wbv-row>.wbv-field{flex:1 1 200px}",
  ".wbv-label{font-size:11.5px;font-weight:600;color:var(--wb-muted)}",
  ".wbv-hint{font-size:11px;color:var(--wb-muted);line-height:1.45}",
  ".wbv-input,.wbv-select,.wbv-textarea{box-sizing:border-box;width:100%;min-height:30px;padding:5px 9px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:inherit;font:inherit;font-size:12.5px}",
  ".wbv-input::placeholder,.wbv-textarea::placeholder{color:var(--wb-muted);opacity:.8}",
  ".wbv-input:focus-visible,.wbv-select:focus-visible,.wbv-textarea:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px;border-color:transparent}",
  ".wbv-input:disabled,.wbv-select:disabled,.wbv-textarea:disabled{opacity:.6;cursor:not-allowed}",
  ".wbv-textarea{min-height:76px;resize:vertical}",
  ".wbv input[type=checkbox],.wbv input[type=radio]{accent-color:var(--wb-accent);width:15px;height:15px;margin:0;flex:none;cursor:pointer}",
  // 锁定页的次级入口：纯文字链接，不能用「图标 + 长文案」的按钮标签（文字会被视觉隐藏）。
  ".wbv-btn.wbv-forgot{align-self:flex-start;padding:2px 0;border:0;background:transparent;color:var(--wb-muted);font-size:12px;text-decoration:underline;text-underline-offset:2px}",
  ".wbv-btn.wbv-forgot:hover{color:var(--wb-accent)}",
  /* 类型多选（kinds.cjs）用；站点「凭据集组」弹窗已改用共享 filter-checklist，不再走这两条 */
  ".wbv-check-list{display:flex;flex-wrap:wrap;gap:6px 14px;margin:2px 0}",
  ".wbv-check{display:inline-flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;min-height:24px}",
  ".wbv-check-text{display:inline-flex;align-items:center;gap:5px}",
  ".wbv-check svg{color:var(--wb-muted)}",
  ".wbv-check:has(input:disabled){opacity:.6;cursor:not-allowed}",
  /* 凭据集弹窗：颜色预览（第三步「新建凭据」已移除，类型网格样式一并删掉） */
  ".wbv-choice{display:flex;align-items:flex-start;gap:9px;padding:9px 10px;border:1px solid var(--wb-border);border-radius:9px;background:var(--wb-surface);cursor:pointer}",
  ".wbv-choice:hover{border-color:color-mix(in srgb,var(--wb-accent) 45%,var(--wb-border))}",
  ".wbv-choice:has(input:checked){border-color:var(--wb-accent);background:color-mix(in srgb,var(--wb-accent) 8%,var(--wb-surface))}",
  /* 重建引导：说明清单与入口只作次级提示，不能抢解锁按钮的视觉重心 */
  ".wbv-reset-hint{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0 0;font-size:12px}",
  ".wbv-guide{margin:0;padding-left:18px;font-size:12px;line-height:1.7;color:var(--wb-muted)}",
  ".wbv-form-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}",
  ".wbv-form-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:12px}",
  ".wbv-choice-text{display:flex;flex-direction:column;gap:2px;min-width:0}",
  ".wbv-choice-title{font-size:12.5px;font-weight:600}",
  ".wbv-choice-desc{font-size:11.5px;color:var(--wb-muted);line-height:1.45}",

  /* ---------- 提示 ---------- */
  ".wbv-notice{display:flex;align-items:flex-start;gap:7px;border:1px solid color-mix(in srgb,var(--wb-accent) 35%,var(--wb-border));border-radius:9px;padding:8px 11px;font-size:12px;line-height:1.5;background:color-mix(in srgb,var(--wb-accent) 7%,transparent);color:inherit}",
  ".wbv-notice>svg{flex:none;margin-top:1px}",
  ".wbv-notice-text{min-width:0}",
  ".wbv-notice.error{border-color:color-mix(in srgb,var(--wb-danger) 45%,var(--wb-border));background:color-mix(in srgb,var(--wb-danger) 9%,transparent);color:var(--wb-danger)}",
  ".wbv-notice.ok{border-color:color-mix(in srgb,var(--wb-ok) 45%,var(--wb-border));background:color-mix(in srgb,var(--wb-ok) 9%,transparent);color:var(--wb-ok)}",
  ".wbv-notice.warn{border-color:color-mix(in srgb,var(--wb-warn) 45%,var(--wb-border));background:color-mix(in srgb,var(--wb-warn) 9%,transparent);color:var(--wb-warn)}",

  /* ---------- 卡片与指标 ---------- */
  ".wbv-card{border:1px solid var(--wb-border);border-radius:12px;background:var(--wb-card);padding:14px;min-width:0}",
  ".wbv-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px}",
  ".wbv-card-title{display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:650;margin:0}",
  ".wbv-card-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
  /* 卡片内的次级分区标题（如「挂靠凭据集组」）：比卡片标题小一档，带语义图标。 */
  ".wbv-section-title{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;margin:14px 0 7px}",
  ".wbv-section-title>svg{flex:none;color:var(--wb-accent)}",
  ".wbv-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}",
  ".wbv-stat{display:flex;flex-direction:column;gap:3px;padding:12px 14px;border:1px solid var(--wb-border);border-radius:12px;background:var(--wb-surface);min-width:0}",
  ".wbv-stat-label{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:var(--wb-muted)}",
  ".wbv-stat-value{font-size:22px;font-weight:650;line-height:1.15;font-variant-numeric:tabular-nums}",
  ".wbv-stat-hint{font-size:11px;color:var(--wb-muted);line-height:1.4}",

  /* ---------- 表格 ---------- */
  ".wbv-table-wrap{max-width:100%;overflow:auto;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-card)}",
  ".wbv-table-wrap:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px}",
  ".wbv-table{width:100%;border-collapse:collapse;font-size:12.5px}",
  ".wbv-table th{position:sticky;top:0;z-index:1;padding:9px 12px;text-align:left;white-space:nowrap;font-size:11px;font-weight:600;letter-spacing:.02em;color:var(--wb-muted);background:var(--wb-surface);border-bottom:1px solid var(--wb-line)}",
  ".wbv-table td{padding:10px 12px;text-align:left;vertical-align:middle;border-bottom:1px solid var(--wb-line)}",
  ".wbv-table tbody tr:last-child td{border-bottom:none}",
  ".wbv-table tbody tr:hover{background:color-mix(in srgb,var(--wb-accent) 5%,transparent)}",
  ".wbv-table .wbv-right{text-align:right}",
  ".wbv-table td.wbv-table-empty{padding:26px 12px;text-align:center;color:var(--wb-muted)}",
  ".wbv-table code{font-size:11px;color:var(--wb-muted)}",
  ".wbv-table .wbv-actions{display:flex;align-items:center;gap:2px;justify-content:flex-end;flex-wrap:wrap}",
  ".wbv-table .wbv-cell-main{font-weight:600}",
  // 名称列：类型图标 + 名称横排（图标是行锚，颜色走主题 token，不抢类型列胶囊的色相）。
  ".wbv-cell-name{display:flex;align-items:center;gap:6px;min-width:0}",
  ".wbv-cell-kind{display:inline-flex;align-items:center;flex:none;color:var(--wb-muted)}",
  ".wbv-table .wbv-note-cell{max-width:220px;overflow-wrap:anywhere}",
  ".wbv-note-row{display:flex;align-items:center;gap:8px;margin-bottom:6px}",
  ".wbv-note-name{flex:none;max-width:38%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;color:var(--wb-muted)}",
  ".wbv-note-row .wbv-input{flex:1;min-width:0}",
  ".wbv-table .wbv-cell-sub{font-size:11px;color:var(--wb-muted)}",

  /* ---------- 空态 ---------- */
  ".wbv-empty{padding:26px 16px;text-align:center;color:var(--wb-muted);font-size:12.5px;border:1px dashed var(--wb-border);border-radius:12px}",
  ".wbv-empty-card{display:flex;flex-direction:column;align-items:center;gap:8px;padding:28px 16px;text-align:center;border:1px dashed var(--wb-border);border-radius:12px;background:var(--wb-card)}",
  ".wbv-empty-icon{display:inline-flex;color:var(--wb-muted)}",
  ".wbv-empty-icon svg{display:block}",
  ".wbv-empty-title{font-size:14px;font-weight:600}",
  ".wbv-empty-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:2px}",

  /* ---------- 弹层 ---------- */
  // 遮罩比之前更深并模糊背后内容：半透明主题下，背后凭据列表的文字不应可辨认。
  // 分阶段弹窗另有共享层 .wbctl-mask 兜底（见 lib/staged-dialog.cjs），这里让普通确认弹窗同一观感。
  // 层级：面板栈（.wbpanel）是 900，普通弹层必须压在它上面，否则从面板里点开的表单会被遮罩盖住。
  // 高度：88vh 在移动端会被地址栏吞掉底栏，统一按 --wb-vh（宿主每帧写入的可见高度）与 dvh 取小。
  ".wbv-modal{position:fixed;inset:0;z-index:960;display:flex;align-items:center;justify-content:center;padding:18px;background:color-mix(in srgb,var(--wb-muted) 55%,transparent);backdrop-filter:blur(4px)}",
  ".wbv-modal-box{display:flex;flex-direction:column;gap:12px;width:min(540px,100%);max-height:min(88dvh,calc(var(--wb-vh,100dvh) - 24px));padding:16px;border:1px solid var(--wb-border);border-radius:14px;background:var(--wb-card);box-shadow:0 18px 50px color-mix(in srgb,var(--wb-muted) 32%,transparent);outline:none;padding-bottom:calc(16px + var(--wb-safe-bottom,0px))}",
  ".wbv-modal-box:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px}",
  ".wbv-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}",
  ".wbv-modal-title{display:flex;align-items:center;gap:6px;margin:0;font-size:15px;font-weight:650;line-height:1.3}",
  ".wbv-modal-sub{margin:0;font-size:12px;color:var(--wb-muted);line-height:1.5}",
  ".wbv-modal-body{display:flex;flex-direction:column;gap:12px;min-height:0;overflow:auto}",
  ".wbv-modal-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;padding-top:2px}",
  ".wbv-modal-foot .wbv-grow{flex:1 1 auto}",

  /* ---------- 分栏、列表、标签 ---------- */
  // 单屏滚动叶子：页头与工具条固定，只有 .wbv-body 滚。宽档两栏时左右各一个叶子。
  // 只给读屏和单测看的文本：视觉隐藏但仍参与可读名称。
  // 整行可点的卡片：外层是按钮，视觉交给里面的 .wbv-card-row。
  ".wbv-card-btn{display:block;width:100%;padding:0;border:0;background:none;color:inherit;text-align:left;border-radius:12px}",
  ".wbv-card-btn.on .wbv-card-row{border-color:var(--wb-accent);box-shadow:0 0 0 1px var(--wb-accent) inset}",
  ".wbv-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}",
  ".wbv-body{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:var(--wbv-gap-page,14px);padding-right:2px;-webkit-overflow-scrolling:touch}",
  ".wbv-split{display:grid;grid-template-columns:minmax(240px,.9fr) minmax(0,1.6fr);gap:12px;align-items:stretch;flex:1 1 auto;min-height:0}",
  ".wbv-list{display:flex;flex-direction:column;gap:6px;min-width:0;min-height:0;align-self:stretch;position:sticky;top:0;max-height:100%}",
  // 窄档没有 `.wbv-split`，列表直接挂在 `.wbv-body` 里：不再用宽度阈值改结构，
  // 只按 DOM 位置把「宽档左栏的 sticky 列表」还原成一屏滚动叶子。
  ".wbv-body>.wbv-list{position:static;max-height:none;flex:1 1 auto}",
  ".wbv-list>.wbv-search{flex:none;width:100%}",
  ".wbv-list-body{display:flex;flex-direction:column;gap:6px;min-height:0;overflow:auto;overscroll-behavior:contain;padding-right:4px;flex:1 1 auto}",
  // 同一类问题的守卫：`.wbv-list-body` 也是定高滚动容器，行（`.wbv-card-btn` / `.wbv-item`）
  // 不能当可压缩的柔性项，否则列表越长行越扁，卡片内容互相重叠。
  ".wbv-list-body>*{flex:none}",
  ".wbv-list>.wbp-pager{flex:none;margin-top:auto}",
  // 详情屏（宽档右栏 / 窄档整屏面板）共用同一份结构：渲染函数只写一次，宽窄只换壳。
  ".wbv-detail{display:flex;flex-direction:column;gap:12px;min-height:0;min-width:0;flex:1 1 auto}",
  ".wbv-detail-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}",
  ".wbv-detail-title{display:flex;align-items:center;gap:6px;min-width:0;font-size:15px;font-weight:650;line-height:1.3}",
  // 抽屉里的键值行：一行一个信息点，不并排。
  ".wbv-field-label{font-size:11.5px;color:var(--wb-muted);letter-spacing:.02em}",
  ".wbv-field-value{font-size:13px;line-height:1.55;word-break:break-word}",
  ".wbv-detail-meta{display:flex;flex-wrap:wrap;gap:6px}",
  ".wbv-detail-body{display:flex;flex-direction:column;gap:12px;min-height:0;flex:1 1 auto;overflow:auto;overscroll-behavior:contain;padding-right:2px}",
  ".wbv-back{display:inline-flex;align-items:center;gap:4px;flex:none}",
  // 窄档卡片行：一条记录一张卡，字段竖排；宽档不渲染这类行（走表格）。
  ".wbv-card-row{display:flex;flex-direction:column;gap:6px;padding:10px 11px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-card);min-width:0}",
  ".wbv-card-row-top{display:flex;align-items:flex-start;gap:8px;min-width:0}",
  ".wbv-card-row-main{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto}",
  ".wbv-card-row-title{display:flex;align-items:center;gap:6px;min-width:0;font-weight:600;font-size:13.5px;line-height:1.35;overflow-wrap:anywhere}",
  ".wbv-card-row-title-text{min-width:0;overflow-wrap:anywhere}",
  ".wbv-card-row-sub{font-size:11.5px;color:var(--wb-muted);line-height:1.45;overflow-wrap:anywhere}",
  ".wbv-card-row-note{font-size:12px;line-height:1.5;overflow-wrap:anywhere}",
  // 紧凑行（凭据集窄档与两栏手机档）：条数胶囊并进标题行，描述与组数同一行，
  // 行高从 87px 收到 ~50px，一屏可见凭据集数量翻倍。
  // 密集卡片流：一屏要放下 12 张以上凭据集，卡片间距收窄到 6px（默认 8px 会在 390 档多占半张卡）。
  ".wbv-cards-dense{gap:6px}",
  ".wbv-card-row.dense{padding:6px 9px;gap:3px}",
  ".wbv-set-line{display:flex;align-items:center;gap:6px;min-width:0}",
  ".wbv-set-line-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbv-set-line .wbv-pill{flex:none;font-weight:400}",
  ".wbv-set-note{display:flex;align-items:baseline;gap:4px;min-width:0;font-size:12px;line-height:1.35;color:var(--wb-muted)}",
  ".wbv-set-note-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbv-set-note-meta{flex:none;font-size:11.5px}",
  ".wbv-card-row-meta{display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;font-size:11.5px;color:var(--wb-muted);min-width:0}",
  ".wbv-card-row-actions{display:flex;align-items:center;gap:4px;flex-wrap:wrap;justify-content:flex-end}",
  ".wbv-card-row-actions .wbv-icon-btn{width:40px;height:40px;border-radius:10px;border-color:var(--wb-line);background:var(--wb-surface);color:inherit}",
  ".wbv-card-row-actions .wbv-icon-btn:hover:enabled{background:color-mix(in srgb,var(--wb-accent) 10%,var(--wb-surface))}",
  ".wbv-card-row-actions .wbv-icon-btn.wbv-delete{color:var(--wb-danger)}",
  ".wbv-card-row-actions .wbv-icon-btn.wbv-delete:hover:enabled{background:color-mix(in srgb,var(--wb-danger) 10%,var(--wb-surface));color:var(--wb-danger)}",
  // 锁层：面板整屏铺满，锁卡不再 max-width + auto margin 居中收窄（界面红线一）。
  ".wbv-gate{display:flex;flex-direction:column;gap:14px;padding:16px;min-height:0;flex:1 1 auto;overflow:auto;overscroll-behavior:contain}",
  ".wbv-lock-card{max-width:none;margin:0;padding:20px 18px;border:1px solid var(--wb-border);border-radius:12px;background:var(--wb-surface)}",
  ".wbv-gate-form{display:flex;flex-direction:column;gap:10px;padding:16px 18px;border:1px solid var(--wb-border);border-radius:12px;background:var(--wb-card);max-width:none}",
  ".wbv-gate-form .wbv-input{min-height:36px}",
  // 明文面板：倒计时贴顶，明文区可滚，按钮固定在脚部（面板 foot 自带 --wb-safe-bottom）。
  ".wbv-reveal{display:flex;flex-direction:column;gap:10px;min-height:0;padding:12px 14px 2px}",
  ".wbv-reveal-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}",
  ".wbv-reveal-count{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--wb-warn);font-variant-numeric:tabular-nums}",
  ".wbv-reveal-note{font-size:12px;color:var(--wb-muted);line-height:1.5;min-width:0}",
  ".wbv-reveal .wbv-secret{max-height:none}",
  ".wbv-item{display:flex;flex-direction:column;gap:3px;padding:9px 10px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-card);cursor:pointer;text-align:left;color:inherit;font:inherit}",
  ".wbv-item:hover{border-color:color-mix(in srgb,var(--wb-accent) 45%,var(--wb-border));background:color-mix(in srgb,var(--wb-accent) 5%,var(--wb-card))}",
  ".wbv-item:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbv-item.on{border-color:var(--wb-accent);box-shadow:inset 3px 0 0 var(--wb-accent)}",
  ".wbv-item:disabled{opacity:.55;cursor:not-allowed}",
  ".wbv-item-top{display:flex;align-items:center;gap:8px;min-width:0}",
  ".wbv-item-icon{flex:none;color:var(--wb-muted)}",
  ".wbv-item.on .wbv-item-icon{color:var(--wb-accent)}",
  ".wbv-item-title{font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbv-item-sub{font-size:11px;color:var(--wb-muted);line-height:1.4}",
  ".wbv-dot{display:inline-block;width:8px;height:8px;border-radius:50%;flex:none;background:var(--wb-accent)}",
  ".wbv-chips{display:flex;align-items:center;gap:6px;flex-wrap:wrap}",
  ".wbv-chip{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border:1px solid var(--wb-border);border-radius:999px;background:var(--wb-surface);font-size:11px;line-height:1.6;max-width:100%}",
  ".wbv-chip>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbv-pill{display:inline-flex;align-items:center;gap:4px;padding:1px 8px;border-radius:999px;font-size:11px;line-height:1.7;background:color-mix(in srgb,var(--wb-muted) 14%,transparent);color:inherit;white-space:nowrap}",
  ".wbv-pill>svg{flex:none}",
  ".wbv-pill-text{min-width:0}",
  ".wbv-pill.ok{background:color-mix(in srgb,var(--wb-ok) 16%,transparent);color:var(--wb-ok)}",
  ".wbv-pill.warn{background:color-mix(in srgb,var(--wb-warn) 18%,transparent);color:var(--wb-warn)}",
  ".wbv-pill.bad{background:color-mix(in srgb,var(--wb-danger) 16%,transparent);color:var(--wb-danger)}",
  /* 凭据类型一色一类：八种类型各取一个色相，全部由主题 token 混出（不写死颜色）。
     文字色与 currentColor 混合，浅色/深色主题下都能保持对比度。
     注意：宿主对 .wbv-pill 还有一条通用规则（`.wb-root .wbv-pill{background:currentColor 5%;color:inherit}`，
     packages/shell/client/styles.cjs），它与这里的类选择器同特异度且后注入，会把类型底色和文字全部盖掉，
     只剩 inset 色环——这就是「颜色区分不明显」的根因。所以类型色规则一律挂在 `.wb-root` 下（0,3,0），
     稳压宿主的通用 pill 外观。 */
  ".wb-root .wbv-pill.k-password{--wb-kind:var(--wb-accent)}",
  ".wb-root .wbv-pill.k-account{--wb-kind:var(--dsw-alias-state-business-primary,color-mix(in srgb,var(--wb-accent) 45%,var(--wb-ok)))}",
  ".wb-root .wbv-pill.k-token{--wb-kind:var(--wb-ok)}",
  ".wb-root .wbv-pill.k-app_password{--wb-kind:color-mix(in srgb,var(--wb-ok) 55%,var(--wb-warn))}",
  ".wb-root .wbv-pill.k-phone{--wb-kind:var(--wb-warn)}",
  ".wb-root .wbv-pill.k-id_card{--wb-kind:var(--wb-danger)}",
  ".wb-root .wbv-pill.k-text{--wb-kind:color-mix(in srgb,var(--wb-accent) 55%,var(--wb-muted))}",
  ".wb-root .wbv-pill.k-other{--wb-kind:var(--wb-muted)}",
  ".wb-root .wbv-pill[class*=' k-']{background:color-mix(in srgb,var(--wb-kind,var(--wb-muted)) 18%,transparent);border-color:color-mix(in srgb,var(--wb-kind,var(--wb-muted)) 34%,var(--wb-border));color:color-mix(in srgb,var(--wb-kind,var(--wb-muted)) 82%,currentColor);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--wb-kind,var(--wb-muted)) 22%,transparent)}",

  /* ---------- 明文与代码块 ---------- */
  // 文本类型可存整段多行内容：保留换行并允许滚动，复制口径不变（文案仍取纯文本）。
  ".wbv-secret{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px;white-space:pre-wrap;word-break:break-word;padding:10px 12px;border:1px solid var(--wb-border);border-radius:9px;background:var(--wb-surface);max-height:280px;overflow:auto}",
  ".wbv-code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;white-space:pre-wrap;word-break:break-word;padding:10px;border:1px solid var(--wb-border);border-radius:9px;background:var(--wb-surface);max-height:320px;overflow:auto}",
  ".wbv-scroll{max-height:220px;overflow:auto;padding:8px;border:1px solid var(--wb-border);border-radius:9px}",

  /* ---------- 窄屏像素细节（结构由宿主 display 变体裁决，这里只调间距/字号/命中区，不用 @media） ---------- */
  // 两栏只属于宽档；窄档由 `views[].display` 的 compact 变体直接不渲染 `.wbv-split`，
  // 所以这里不再写「把两栏压成一栏」的规则。
  // 窄档页头必须是一行：标题在左、一个入口加一个主操作在右。原来这里改 column，
  // 屏幕上方会多出一条只放按钮的空行，正是「桌面布局压扁」的老毛病。
  // 页头在窄档仍是一行：主轴方向与换行都不改，只把标题行与动作在垂直方向对齐、收紧间距。
  ":where([data-wb-lt900]) .wbv-head{align-items:center;gap:8px}",
  ":where([data-wb-lt900]) .wbv-head-main{min-width:0}",
  ":where([data-wb-lt900]) .wbv-title-row{flex-wrap:nowrap;min-width:0}",
  ":where([data-wb-lt900]) .wbv-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ":where([data-wb-lt900]) .wbv-head-actions{margin-inline-start:auto;flex-wrap:nowrap;justify-content:flex-end}",
  ":where([data-wb-lt900]) .wbv-toolbar>.wbv-search{flex:1 1 100%;width:100%}",
  // 搜索与筛选抽屉内部：单列、留出底部安全区，主操作交给面板 footer。
  ".wbv-filter-sheet{display:flex;flex-direction:column;gap:10px;padding:4px 0 6px}",
  ".wbv-filter-sheet-row{display:flex;flex-wrap:wrap;gap:8px}",
  ".wbv-sheet-foot{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}",
  /* 窄档详情是一个整屏面板：内容自己滚，返回键与标题固定在面板头。 */
  ":where([data-wb-lt900]) .wbv-detail{padding:12px 14px 4px}",
  // 指标固定 2×2 是窄档壳的选择（views/status/narrow.cjs 传 wbv-stats-half），不按宽度改列数。
  ".wbv-stats-half{grid-template-columns:repeat(2,minmax(0,1fr))}",
  // 手指：按钮与图标命中区不小于 36/40px（规范：40px 命中区，相邻按钮之间留 2px 以上间隔）。
  ":where([data-wb-pointer='coarse']) .wbv-btn{min-height:36px}",
  ":where([data-wb-pointer='coarse']) .wbv-icon-btn{width:36px;height:36px}",
  ":where([data-wb-pointer='coarse']) .wbv-btn.wbv-slot-icon{width:36px;min-height:36px}",
  ":where([data-wb-lt600]) .wbv-btn.wbv-slot-icon{width:36px;min-height:36px}",
  // 窄档表格兜底（凭据/凭据集列表在窄档已换成卡片行，这里只保详情里的只读小表不横向撑破）。
  ":where([data-wb-lt600]) .wbv-table th,:where([data-wb-lt600]) .wbv-table td{padding:8px 9px}",
  ":where([data-wb-lt600]) .wbv-table td{overflow-wrap:anywhere}",
  // 面板：dialog 形态高度跟可见视口；看明文 bottom 面板固定 92%。
  ".wbpanel[data-kind=dialog] .wbpanel-body{max-height:calc(var(--wb-vh,100dvh) - 24px)}",
  ".wbpanel[data-panel-id='vault-reveal'] .wbpanel-body{height:92%;max-height:92%}",
  ".wbpanel[data-panel-id='vault-reveal'] .wbpanel-content{overflow:hidden}",
  ".wbpanel[data-panel-id='vault-gate'] .wbpanel-content{padding:0}",

  /* ---------- 窄屏 v2：屏间 push 的三块平面与独立锁定屏 ---------- */
  // 锁定态整屏：居中锁形 + 口令表单，不继承列表壳。四视图共用。
  ".wbv-lock-screen{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:100%;padding:18px 16px calc(18px + var(--wb-safe-bottom,0px));text-align:center}",
  ".wbv-lock-shape{display:flex;align-items:center;justify-content:center;width:76px;height:76px;border-radius:22px;color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 14%,var(--wb-surface));border:1px solid color-mix(in oklab,var(--wb-accent) 28%,var(--wb-border))}",
  ".wbv-lock-title{margin:2px 0 0;font-size:17px;font-weight:600;color:var(--wb-text,currentColor)}",
  ".wbv-lock-hint{margin:0;max-width:32ch;font-size:12px;line-height:1.55;color:var(--wb-muted)}",
  ".wbv-lock-screen .wbv-gate-form{display:flex;flex-direction:column;gap:10px;width:min(320px,100%);margin-top:6px;text-align:start}",
  ".wbv-lock-foot{margin:0;max-width:34ch;font-size:11.5px;line-height:1.5;color:var(--wb-muted)}",
  ".wbv-lock-bio{width:min(320px,100%)}",
  ".wbv-gate-base{height:100%;display:flex;align-items:center;justify-content:center}",

  // 屏头：窄屏「详情屏 / 表单屏」的返回键与标题固定在第一行。
  ".wbv-screen-head{display:flex;align-items:center;gap:8px;flex:none;padding:2px 0}",
  ".wbv-screen-title{font-size:14px;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",

  // 三块平面：中档三列（左导航 / 中列表 / 右详情），大屏手机两列（列表 / 详情）。
  // 结构由壳决定（三档各自的文件），这里只给盒子尺寸，不做「按宽度改布局」。
  ".wbv-panes{display:flex;gap:10px;flex:1;min-height:0;align-items:stretch}",
  ".wbv-panes-3{display:grid;grid-template-columns:176px minmax(0,1fr) minmax(0,1.1fr)}",
  ".wbv-pane-list{display:flex;flex-direction:column;min-width:0;min-height:0;flex:1}",
  ".wbv-pane-detail{display:flex;flex-direction:column;min-width:0;min-height:0;flex:1.1;border-inline-start:1px solid var(--wb-line);padding-inline-start:12px;overflow:auto}",
  // 详情栏空态居中，别贴在左上角像一张多余的卡片
  ".wbv-pane-detail>.wbv-empty,.wbv-pane-detail>.wbv-empty-card{margin:auto}",
  ".wbv-rail{display:flex;flex-direction:column;gap:4px;min-width:0;min-height:0;overflow:auto;padding-inline-end:4px;border-inline-end:1px solid var(--wb-line)}",
  ".wbv-rail-title{font-size:11.5px;font-weight:600;letter-spacing:.02em;color:var(--wb-muted);padding:2px 8px 6px}",
  ".wbv-rail-item{display:flex;align-items:center;gap:8px;min-height:34px;padding:6px 8px;border:1px solid transparent;border-radius:8px;background:transparent;color:inherit;font:inherit;text-align:start;cursor:pointer}",
  ".wbv-rail-item:hover{background:var(--wb-surface)}",
  ".wbv-rail-item.on{background:color-mix(in oklab,var(--wb-accent) 14%,transparent);border-color:color-mix(in oklab,var(--wb-accent) 34%,var(--wb-border))}",
  ".wbv-rail-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px}",
  ".wbv-rail-count{font-size:11px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",

  // 列表平面：搜索行 + 计数 + 行卡片。
  ".wbv-sec-list{display:flex;flex-direction:column;gap:8px;min-height:0;flex:1;overflow:auto}",
  // 列表行必须是刚性项：`.wbv-sec-list` 是定高的列向滚动容器，行默认 flex-shrink:1，
  // 一旦宿主把外层高度交得很紧，行会被压扁到内容装不下（390px 下卡片标题挤成两行、
  // 徽标与下一行卡片重叠）。显式 flex:none，把行高交回卡片内容。
  ".wbv-sec-list>*{flex:none}",
  ".wbv-sec-search{display:flex;gap:8px;align-items:center}",
  ".wbv-sec-search>.wbv-search{flex:1;min-width:0}",
  ".wbv-sec-count{font-size:11.5px;color:var(--wb-muted);padding:0 2px}",
  ".wbv-sec{display:block;border-radius:10px}",
  ".wbv-sec:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px}",

  // 详情平面：防截屏提示常驻顶部，密码默认遮蔽。
  ".wbv-sec-detail{display:flex;flex-direction:column;gap:10px;min-height:0;padding:2px 2px 12px}",
  ".wbv-capture-note{display:flex;gap:8px;align-items:flex-start;font-size:11.5px;line-height:1.5;padding:8px 10px;border-radius:9px;color:var(--wb-warn);background:color-mix(in oklab,var(--wb-warn) 12%,transparent);border:1px solid color-mix(in oklab,var(--wb-warn) 30%,var(--wb-border))}",
  ".wbv-pass{display:flex;flex-direction:column;gap:4px}",
  ".wbv-pass-btn{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:8px 12px;border:1px solid var(--wb-border);border-radius:9px;background:var(--wb-surface);color:inherit;font:inherit;cursor:pointer;text-align:start}",
  ".wbv-pass-btn:hover{border-color:color-mix(in oklab,var(--wb-accent) 40%,var(--wb-border))}",
  ".wbv-pass-mask{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:15px;letter-spacing:.12em}",
  ".wbv-pass-hint{margin-inline-start:auto;font-size:11.5px;color:var(--wb-muted)}",
  ".wbv-sec-actions{display:flex;flex-wrap:wrap;gap:8px;padding-top:4px}",

  // 窄屏分步表单：整屏 flex 列，正文自己滚，保存条在流内贴底（键盘弹起也不盖输入）。
  ".wbv-form-screen{display:flex;flex-direction:column;gap:8px;height:100%;min-height:0}",
  ".wbv-form-steps{flex:none}",
  ".wbv-form-body{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:10px;padding:2px 2px 8px}",
  ".wbv-step{display:flex;flex-direction:column;gap:10px}",
  ".wbv-step-actions{display:flex;gap:8px;flex-wrap:wrap}",
  ".wbv-choice-list{display:flex;flex-direction:column;gap:6px}",
  ".wbv-choice-row{display:flex;align-items:center;gap:10px;min-height:40px;padding:6px 10px;border:1px solid var(--wb-border);border-radius:9px;background:var(--wb-surface);cursor:pointer}",
  ".wbv-choice-row:has(input:checked){border-color:color-mix(in oklab,var(--wb-accent) 45%,var(--wb-border));background:color-mix(in oklab,var(--wb-accent) 10%,transparent)}",
  ".wbv-choice-text{flex:1;min-width:0;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",

  // 生成密码面板。
  ".wbv-gen{display:flex;flex-direction:column;gap:12px}",
  ".wbv-gen-preview{display:flex;align-items:center;min-height:56px;padding:10px 12px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-surface)}",
  ".wbv-gen-code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:16px;line-height:1.4;word-break:break-all}",
  ".wbv-gen-preview[data-level=weak] .wbv-gen-code{color:var(--wb-danger)}",
  ".wbv-gen-preview[data-level=strong] .wbv-gen-code{color:var(--wb-ok)}",
  ".wbv-gen-row{display:flex;align-items:center;gap:10px}",
  ".wbv-gen-len{display:flex;align-items:center;gap:6px}",
  ".wbv-gen-value{min-width:2.4em;text-align:center;font-variant-numeric:tabular-nums;font-size:13px}",
  ".wbv-gen-flags{display:flex;flex-wrap:wrap;gap:10px 14px}",
  ".wbv-gen-foot{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}",
  ".wbv-gen-meta{display:flex;gap:8px;align-items:center;font-size:11.5px;color:var(--wb-muted)}",

  /* 凭据集 / 分组页的分区：默认收起的折叠头（组名 + 摘要 + 计数胶囊），走共享 section-fold。 */
  ".wbv-sec-group{display:flex;flex-direction:column;gap:6px}",
  // 收起头固定一行：组名可省略、摘要可截断，都不许换行把行高撑破（≤44px 的触摸命中区）。
  ".wbv-set-section>summary{gap:8px;min-height:40px;padding:6px 10px 6px 2px}",
  ".wbv-set-section>summary .wb-disc-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbv-set-section>summary .wb-disc-meta{flex:0 1 auto;min-width:0;max-width:62%;display:flex}",
  ".wbv-set-section>summary .wbfold-meta{min-width:0;overflow:hidden}",
  // 组里只有一个凭据集时没有折叠头，那一行自己成段。
  ".wbv-sec-single{min-width:0}",
].concat(require("../../../lib/stepper.cjs").styles, require("../../../lib/staged-dialog.cjs").styles).concat(require("../../../lib/vault-lock.cjs").create({ prefix: "wbv" }).styles()).concat(require("../../../lib/filter-checklist-styles.cjs"), require("../../../lib/list-pager.cjs").styles).concat(require("../../../lib/client-base-styles.cjs").secretFieldStyles, require("../../../lib/icon-label.cjs").styles, require("../../../lib/switch.cjs").styles, require("../../../lib/panel-host.cjs").styles, require("../../../lib/section-fold.cjs").css, require("../../../lib/sticky-bar.cjs").styles, require("../../../lib/quick-menu.cjs").styles);
