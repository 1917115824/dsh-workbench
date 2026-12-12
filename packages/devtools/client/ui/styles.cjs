"use strict";
/**
 * 开发者工具样式：基础件（按钮/提示/胶囊/空态）来自共享层，本文件只追加
 * 三栏布局、侧栏、编辑器、JSON / 编码 / 时间戳单元的外观。
 *
 * 颜色一律取主题 token（--wb-*），不写死色值；等宽字体用仓库统一的 ui-monospace 栈。
 */
var baseStyles = require("../../../lib/client-base-styles.cjs");
var shared = require("../../../lib/client-common.cjs")("wbdt");
var PREFIX = "wbdt";
var MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

module.exports = baseStyles(PREFIX).concat([
  // ---- 壳层：左侧工具导航 + 右侧单元区（占满宿主给的高度，内部各自滚动）----
  ".wbdt-root{display:flex;height:100%;min-height:0;width:100%;box-sizing:border-box;background:transparent}",
  ".wbdt-root *{box-sizing:border-box}",
  ".wbdt-rail{display:flex;flex-direction:column;width:236px;flex:0 0 236px;min-height:0;border-right:1px solid var(--wb-border);background:var(--wb-surface)}",
  ".wbdt-rail-head{padding:14px 14px 8px}",
  ".wbdt-rail-title{font-size:14px;font-weight:650;margin:0}",
  ".wbdt-rail-sub{font-size:11px;color:var(--wb-muted);margin-top:3px;line-height:1.5}",
  ".wbdt-rail-search{padding:0 12px 8px}",
  ".wbdt-rail-search input{width:100%;border:1px solid var(--wb-border);border-radius:8px;padding:6px 9px;font-size:12px;background:var(--wb-card);color:inherit;outline:none}",
  ".wbdt-rail-search input:focus-visible{border-color:var(--wb-accent)}",
  ".wbdt-rail-list{flex:1;min-height:0;overflow:auto;padding:0 8px 12px}",
  ".wbdt-rail-group{font-size:11px;color:var(--wb-muted);padding:8px 6px 4px;letter-spacing:.03em}",
  ".wbdt-rail-item{display:flex;gap:9px;align-items:flex-start;width:100%;padding:7px 8px;border-radius:8px;border:1px solid transparent;background:transparent;color:inherit;cursor:pointer;text-align:left;font:inherit}",
  ".wbdt-rail-item:hover{background:color-mix(in oklab,var(--wb-accent) 8%,transparent)}",
  ".wbdt-rail-item.is-on{background:color-mix(in oklab,var(--wb-accent) 12%,transparent);border-color:color-mix(in oklab,var(--wb-accent) 30%,transparent)}",
  ".wbdt-rail-item:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbdt-rail-glyph{color:var(--wb-muted);display:inline-flex;margin-top:1px}",
  ".wbdt-rail-item.is-on .wbdt-rail-glyph{color:var(--wb-accent)}",
  ".wbdt-rail-name{font-size:12px;font-weight:600;line-height:1.3}",
  ".wbdt-rail-desc{font-size:11px;color:var(--wb-muted);line-height:1.4;margin-top:1px}",
  ".wbdt-rail-empty{padding:14px 8px;font-size:12px;color:var(--wb-muted)}",

  ".wbdt-main{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0}"
  ,".wbdt-unit > *{flex:1 1 auto;min-height:0}",
  ".wbdt-main-head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;padding:10px 16px;border-bottom:1px solid var(--wb-line)}",
  ".wbdt-main-title{font-size:14px;font-weight:650;margin:0}",
  ".wbdt-main-desc{font-size:11px;color:var(--wb-muted)}",
  ".wbdt-units{position:relative;flex:1;min-height:0}",
  ".wbdt-unit{position:absolute;inset:0;display:flex;flex-direction:column;min-height:0;padding:10px 14px 14px;gap:8px}",
  '.wbdt-unit[hidden]{display:none}',
  ".wbdt-unit-pending{align-items:center;justify-content:center;color:var(--wb-muted);font-size:12px}",

  // ---- 通用小件 ----
  ".wbdt-btn-text{white-space:nowrap}",
  ".wbdt-toolbar{display:flex;align-items:center;gap:6px;flex-wrap:wrap}",
  ".wbdt-toolbar-grow{flex:1 1 auto;min-width:0}",
  ".wbdt-toolbar-sep{width:1px;height:18px;background:var(--wb-line);margin:0 2px}",
  ".wbdt-seg-group{display:inline-flex;border:1px solid var(--wb-border);border-radius:8px;overflow:hidden;background:var(--wb-card)}",
  ".wbdt-seg{border:0;border-right:1px solid var(--wb-line);background:transparent;color:inherit;font-size:12px;padding:4px 10px;cursor:pointer}",
  ".wbdt-seg:last-child{border-right:0}",
  ".wbdt-seg.is-on{background:color-mix(in oklab,var(--wb-accent) 14%,transparent);color:var(--wb-accent);font-weight:600}",
  ".wbdt-seg:focus-visible{outline:2px solid var(--wb-accent);outline-offset:-2px}",
  ".wbdt-inline-field{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--wb-muted)}",
  ".wbdt-select{border:1px solid var(--wb-border);border-radius:7px;background:var(--wb-card);color:inherit;font-size:12px;padding:3px 6px;outline:none}",
  ".wbdt-select:focus-visible{border-color:var(--wb-accent)}",
  ".wbdt-targets{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 10px;border-bottom:1px solid var(--wb-line)}",
  ".wbdt-target{border:1px solid var(--wb-border);border-radius:999px;background:var(--wb-card);color:inherit;font-size:11px;padding:2px 9px;cursor:pointer}",
  ".wbdt-target:hover{border-color:var(--wb-accent)}",
  ".wbdt-target.is-on{background:color-mix(in oklab,var(--wb-accent) 14%,transparent);border-color:var(--wb-accent);color:var(--wb-accent);font-weight:600}",
  ".wbdt-target:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbdt-json-unit{display:flex;flex-direction:column;gap:8px;flex:1 1 auto;min-height:0}",
  ".wbdt-json-status{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11px;color:var(--wb-muted);min-height:18px}",
  ".wbdt-status-hint{margin-left:auto}",
  ".wbdt-status-copied{color:var(--wb-ok)}",
  ".wbdt-repair-pill{border:1px solid color-mix(in oklab,var(--wb-warn) 40%,transparent);background:color-mix(in oklab,var(--wb-warn) 12%,transparent);color:var(--wb-warn);border-radius:999px;padding:1px 9px;font-size:11px;cursor:pointer}",
  ".wbdt-errorbar{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:8px;font-size:12px;background:color-mix(in oklab,var(--wb-danger) 10%,transparent);color:var(--wb-danger)}",
  ".wbdt-errorbar-text{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbdt-errorbar-pos{color:var(--wb-muted);white-space:nowrap}",
  ".wbdt-repair-panel{border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);padding:8px 10px;font-size:12px;max-height:190px;overflow:auto}",
  ".wbdt-repair-head{font-weight:600;margin-bottom:4px}",
  ".wbdt-repair-panel ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:3px}",
  ".wbdt-repair-pos{font-family:" + MONO + ";color:var(--wb-muted);margin-right:8px}",
  ".wbdt-repair-more{color:var(--wb-muted);margin-top:4px}",

  // ---- 双栏 ----
  ".wbdt-panes{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}",
  ".wbdt-pane{display:flex;flex-direction:column;min-width:0;min-height:0;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-card);overflow:hidden}",
  ".wbdt-pane-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-bottom:1px solid var(--wb-line);font-size:12px}",
  ".wbdt-pane-title{font-weight:600}",
  ".wbdt-pane-tip{font-size:11px;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbdt-pane-actions{display:inline-flex;gap:6px}",
  ".wbdt-pane .wbdt-editor{flex:1;min-height:0;border-radius:0}",

  // ---- 编辑器：textarea 输入、pre 高亮，两层度量完全一致 ----
  ".wbdt-editor{position:relative;display:flex;flex-direction:column;min-height:0;background:var(--wb-card);border-radius:8px;overflow:hidden}",
  ".wbdt-gutter{flex:0 0 auto;width:46px;overflow:hidden;border-right:1px solid var(--wb-line);background:var(--wb-surface)}",
  ".wbdt-gutter-inner{margin:0;padding:10px 6px 10px 0;text-align:right;font-family:" + MONO + ";font-size:12px;line-height:20px;color:var(--wb-muted);will-change:transform;user-select:none}",
  ".wbdt-code{position:relative;flex:1;min-width:0;min-height:120px}",
  ".wbdt-pre{position:absolute;inset:0;margin:0;padding:10px 14px;overflow:hidden;pointer-events:none;white-space:pre;font-family:" + MONO + ";font-size:12px;line-height:20px;color:inherit}",
  ".wbdt-pre-inner{white-space:pre;min-width:max-content;will-change:transform}",
  ".wbdt-input{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:10px 14px;border:0;outline:none;resize:none;background:transparent;color:transparent;caret-color:var(--wb-accent);font-family:" + MONO + ";font-size:12px;line-height:20px;white-space:pre;overflow:auto;tab-size:2}",
  ".wbdt-input::placeholder{color:var(--wb-muted)}",
  ".wbdt-input::selection{background:color-mix(in oklab,var(--wb-accent) 30%,transparent);color:transparent}",
  ".wbdt-editor.is-composing .wbdt-pre{visibility:hidden}",
  ".wbdt-editor.is-composing .wbdt-input{color:inherit;background:var(--wb-card)}",
  ".wbdt-editor-foot{display:flex;gap:12px;align-items:center;padding:3px 10px;border-top:1px solid var(--wb-line);background:var(--wb-surface);font-size:11px;color:var(--wb-muted)}",
  ".wbdt-editor-warn{color:var(--wb-warn)}",
  ".wbdt-editor.is-readonly .wbdt-input{caret-color:transparent}",
  // 语法着色：键名用强调色、字符串用成功色、数字用警示色、字面量用危险色
  ".wbdt-tk-key{color:var(--wb-accent)}",
  ".wbdt-tk-string{color:var(--wb-ok)}",
  ".wbdt-tk-number{color:var(--wb-warn)}",
  ".wbdt-tk-literal{color:var(--wb-danger)}",
  ".wbdt-tk-comment{color:var(--wb-muted);font-style:italic}",
  ".wbdt-tk-punct{color:var(--wb-muted)}",

  // ---- 编码转换 ----
  ".wbdt-enc{display:flex;flex-direction:column;gap:8px;min-height:0}",
  ".wbdt-enc-grid{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}",
  ".wbdt-enc-panel{display:flex;flex-direction:column;min-height:0;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-card);overflow:hidden}",
  ".wbdt-enc-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-bottom:1px solid var(--wb-line);font-size:12px;font-weight:600}",
  ".wbdt-textarea{flex:1;min-height:120px;width:100%;resize:none;border:0;outline:none;background:var(--wb-card);color:inherit;padding:10px 14px;font-family:" + MONO + ";font-size:12px;line-height:20px;white-space:pre;overflow:auto}",
  ".wbdt-textarea::placeholder{color:var(--wb-muted)}",

  // ---- 哈希 / HMAC ----
  ".wbdt-hash{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0}",
  ".wbdt-hash-input{height:110px;flex:0 0 auto}",
  ".wbdt-hash-key{display:flex;align-items:center;gap:8px}",
  ".wbdt-hash-key label{font-size:12px;color:var(--wb-muted);white-space:nowrap}",
  ".wbdt-hash-key input{flex:1;min-width:0;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-card);color:inherit;padding:6px 10px;font-family:" + MONO + ";font-size:12px;outline:none}",
  ".wbdt-hash-key input:focus-visible{border-color:var(--wb-accent)}",
  ".wbdt-hash-list{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:4px}",
  ".wbdt-hash-row{display:flex;align-items:center;gap:10px;padding:5px 10px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);min-width:0}",
  ".wbdt-hash-name{font-size:11px;color:var(--wb-muted);flex:0 0 88px}",
  ".wbdt-hash-value{flex:1;min-width:0;font-family:" + MONO + ";font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;user-select:text}",
  ".wbdt-hash-copy{border:1px solid transparent;background:transparent;color:var(--wb-muted);border-radius:6px;padding:3px;cursor:pointer;display:inline-flex;align-items:center}",
  ".wbdt-hash-copy:hover{color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 10%,transparent)}",
  ".wbdt-hash-copy:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbdt-hash-note{font-size:11px;color:var(--wb-muted);line-height:1.5}",

  // ---- RSA 密钥对 ----
  ".wbdt-rsa{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0}",
  ".wbdt-rsa-grid{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}",

  // ---- 时间戳 ----
  ".wbdt-ts{display:flex;flex-direction:column;gap:12px;min-height:0;overflow:auto}",
  ".wbdt-ts-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}",
  ".wbdt-ts-card{border:1px solid var(--wb-border);border-radius:9px;background:var(--wb-surface);padding:8px 10px;display:flex;flex-direction:column;gap:4px;min-width:0}",
  ".wbdt-ts-label{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--wb-muted)}",
  ".wbdt-ts-value{font-family:" + MONO + ";font-size:13px;user-select:text;word-break:break-all}",
  ".wbdt-ts-input{width:100%;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-card);color:inherit;padding:7px 10px;font-family:" + MONO + ";font-size:13px;outline:none}",
  ".wbdt-ts-input:focus-visible{border-color:var(--wb-accent)}",

  // ---- 窄屏 v2：清单页 / 工具页 / 执行条 / 状态条 ----
  // 结构差异只由壳的变体决定（这里没有一条媒体查询或容器查询改布局）。
  ".wbdt-page{flex-direction:column;align-items:stretch;min-height:0}",
  // rail 双栏壳（mid/wide）要横排：左 rail 右主区；清单/工具页仍是纵向。
  ".wbdt-root.is-rail{flex-direction:row}",
  ".wbdt-screen{display:flex;flex-direction:column;flex:1;min-height:0}",
  ".wbdt-top{display:flex;align-items:center;gap:2px;padding:6px 6px 6px 2px;border-bottom:1px solid var(--wb-line);flex:none;min-height:48px}",
  ".wbdt-top-titles{display:flex;flex-direction:column;gap:1px;min-width:0;padding-left:4px}",
  ".wbdt-top-title{font-size:15px;font-weight:600;line-height:1.3;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbdt-top-sub{font-size:11.5px;color:var(--wb-muted);line-height:1.35;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbdt-top-grow{flex:1;min-width:0}",
  ".wbdt-list-scroll{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0;overflow:auto;padding:8px 10px 16px}",
  ".wbdt-list-search{width:100%;height:34px;flex:none;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-card);color:inherit;padding:0 10px;font:inherit;font-size:13px;outline:none}",
  ".wbdt-list-search:focus-visible{border-color:var(--wb-accent)}",
  ".wbdt-list{display:flex;flex-direction:column;gap:8px}",
  ".wbdt-list.is-two .wbcard-group{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px}",
  ".wbdt-list.is-two .wbcard-group-head{grid-column:1 / -1}",
  ".wbdt-tcard{padding:8px 10px}",
  ".wbdt-tcard.is-on{box-shadow:inset 0 0 0 1.5px var(--wb-accent)}",
  ".wbdt-tcard-title{display:inline-flex;align-items:center;gap:6px;min-width:0}",
  ".wbdt-tcard-name{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbdt-tcard-desc{display:block;font-size:12px;color:var(--wb-muted);line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbdt-tool-scroll{flex:1;min-height:0;display:flex;flex-direction:column;overflow:auto}",
  ".wbdt-tool-holder{flex:1;min-height:0;display:flex;flex-direction:column;padding:8px 10px 10px}",
  ".wbdt-status{flex:none;border-bottom:1px solid var(--wb-line)}",
  ".wbdt-status .wbstate{padding:14px 12px;gap:2px}",
  ".wbdt-about{flex:none;display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--wb-line);background:var(--wb-surface)}",
  ".wbdt-about-text{flex:1;min-width:0;font-size:12px;color:var(--wb-muted);line-height:1.5}",
  ".wbdt-runbar-top{flex:none;display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--wb-line);background:var(--wb-surface)}",
  ".wbdt-runbar-hint{flex:1;min-width:0;font-size:12px;color:var(--wb-muted)}",
  // 输入与结果上下堆叠（中档与两个窄档）：类由单元按 props.stacked 挂，不由查询改。
  ".wbdt-panes.is-stacked{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) minmax(0,1fr)}",
  ".wbdt-enc-grid.is-stacked{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) minmax(0,1fr)}",
  ".wbdt-rsa-grid.is-stacked{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) minmax(0,1fr)}",
  // 中档 rail 收窄；宽档保持原宽度。
  ".wbdt-root.is-mid .wbdt-rail{width:196px;flex:0 0 196px}",
  ".wbdt-root.is-mid .wbdt-rail-desc{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbdt-root.is-mid .wbdt-main-head{padding:10px 14px 6px}",
  // ---- bcrypt / 密码生成器 ----
  ".wbdt-bcrypt-check{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding-top:2px}",
  ".wbdt-bcrypt-input{flex:1 1 220px;min-width:0;border:1px solid var(--wb-border);border-radius:7px;background:var(--wb-card);color:inherit;padding:6px 9px;font-family:" + MONO + ";font-size:12px;outline:none}",
  ".wbdt-bcrypt-input:focus-visible{border-color:var(--wb-accent)}",
  ".wbdt-pwd{display:flex;flex-direction:column;gap:10px;flex:1;min-height:0}",
  ".wbdt-pwd-switches{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}",
  ".wbdt-pwd-panel{flex:1;min-height:72px;display:flex;align-items:center;border:1px dashed var(--wb-border);border-radius:10px;background:var(--wb-surface);padding:12px 14px;overflow:auto}",
  ".wbdt-pwd-value{font-family:" + MONO + ";font-size:15px;line-height:1.6;word-break:break-all;user-select:text}",
  ".wbdt-pwd-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;font-size:11px;color:var(--wb-muted)}",
  ".wbdt-pwd-meta .wbdt-pill-weak{color:var(--wb-danger);border-color:var(--wb-danger)}",
  ".wbdt-pwd-meta .wbdt-pill-medium{color:var(--wb-warn);border-color:var(--wb-warn)}",
  ".wbdt-pwd-meta .wbdt-pill-strong{color:var(--wb-ok);border-color:var(--wb-ok)}",
  ".wbdt-delim-input{width:74px;border:1px solid var(--wb-border);border-radius:7px;background:var(--wb-card);color:inherit;padding:5px 8px;font-family:" + MONO + ";font-size:12px;outline:none}",
  ".wbdt-delim-input:focus-visible{border-color:var(--wb-accent)}",

].concat(shared.numberFieldStyles || []).concat(shared.switchStyles || []).concat(require("../../../lib/card-list.cjs").styles).concat(require("../../../lib/state-panel.cjs").styles).concat(require("../../../lib/sticky-bar.cjs").styles));
