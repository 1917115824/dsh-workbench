"use strict";
/**
 * 联系人插件的样式：基础样式与形态件全部来自 packages/addons/lib，
 * 这里只补本插件的页面骨架。
 *
 * 窄屏与宽屏的结构差异一律由独立壳（client.src.cjs 的 display 变体）承担，
 * 因此本文件没有任何按宽度改布局的媒体查询或 [data-wb-lt*] 规则。
 */
var BASE = require("../../../lib/client-base-styles.cjs")("wbct");
var panelHost = require("../../../lib/panel-host.cjs");
var stickyBar = require("../../../lib/sticky-bar.cjs");
var scrollStrip = require("../../../lib/scroll-strip.cjs");
var statePanel = require("../../../lib/state-panel.cjs");
var cardList = require("../../../lib/card-list.cjs");
var cardDensity = require("../../../lib/card-density.cjs");

var OWN = `
/* ── 屏骨架 ─────────────────────────────────────────────── */
.wbct-shell{display:flex;flex-direction:column;height:100%;min-height:0;padding:0;gap:0;overflow:hidden}
.wbct-bar{display:flex;align-items:center;gap:8px;flex:none;min-height:52px;padding:8px 12px;border-bottom:1px solid var(--wb-line);background:var(--wb-card)}
.wbct-bar h2{margin:0;font-size:16px;font-weight:650;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbct-grow{flex:1 1 auto;min-width:0}
.wbct-ico{display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:40px;height:40px;padding:0;border:1px solid transparent;border-radius:9px;background:transparent;color:var(--wb-text);cursor:pointer}
.wbct-ico:hover,.wbct-ico:focus-visible{border-color:var(--wb-line);background:var(--wb-surface);outline:0}
.wbct-ico[aria-pressed=true]{border-color:var(--wb-accent);color:var(--wb-accent)}
.wbct-body{display:flex;flex:1 1 auto;min-height:0;flex-direction:column;overflow:hidden}
.wbct-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:10px 12px 20px;overscroll-behavior:contain}
.wbct-scroll[data-selecting=true]{padding-bottom:20px}
.wbct-note{flex:none;padding:6px 12px;font-size:12px;color:var(--wb-muted)}
.wbct-notice{margin:8px 12px 0}

/* ── 列表里的卡片 ───────────────────────────────────────── */
.wbct-list{padding-bottom:4px}
/* 紧凑档（520–759）列表两列：宽度够放下两张人卡，一屏看到更多人 */
.wbct-grid-two .wbcard-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:start}
.wbct-contact-card .wbcard-title{font-weight:650}
.wbct-contact-line{color:var(--wb-muted);overflow-wrap:anywhere}
.wbct-card-picked{outline:2px solid var(--wb-accent);outline-offset:-2px}
.wbct-card-picked .wbcard-title:before{content:"✓ ";color:var(--wb-accent)}
.wbct-shell[data-bar=true] .wbct-scroll{padding-bottom:calc(76px + var(--wb-safe-bottom,0px))}
.wbct-rowact{display:inline-flex;align-items:center;justify-content:center;min-width:38px;height:38px;padding:0;border:1px solid var(--wb-line);border-radius:8px;background:var(--wb-surface);color:var(--wb-text);cursor:pointer;text-decoration:none}
.wbct-rowact:hover,.wbct-rowact:focus-visible{border-color:var(--wb-accent);color:var(--wb-accent);outline:0}
.wbct-rowact.danger{color:var(--wb-danger);border-color:color-mix(in oklab,var(--wb-danger) 35%,var(--wb-line))}
.wbct-picked{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;border:1px solid var(--wb-line);color:transparent;flex:none}
.wbct-picked[data-on=true]{background:var(--wb-accent);border-color:var(--wb-accent);color:var(--wb-card)}
.wbct-sel-head{display:flex;align-items:center;gap:8px;flex:none;padding:8px 12px;border-bottom:1px solid var(--wb-line);background:color-mix(in oklab,var(--wb-accent) 8%,var(--wb-card));font-size:13px}

/* ── 详情：首屏动作区 ───────────────────────────────────── */
.wbct-detail{display:flex;flex-direction:column;min-height:0;flex:1 1 auto}
.wbct-detail-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:14px 16px 20px}
.wbct-hero{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.wbct-avatar{display:inline-flex;align-items:center;justify-content:center;flex:none;width:48px;height:48px;border-radius:50%;background:color-mix(in oklab,var(--wb-accent) 16%,var(--wb-surface));color:var(--wb-accent);font-size:18px;font-weight:650}
.wbct-hero-main{min-width:0}
.wbct-hero-name{margin:0;font-size:20px;line-height:1.25;font-weight:700;overflow-wrap:anywhere}
.wbct-hero-sub{margin:2px 0 0;font-size:12px;color:var(--wb-muted);overflow-wrap:anywhere}
.wbct-acts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0 14px}
.wbct-actbtn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 12px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface);color:var(--wb-text);font:inherit;font-size:14px;text-decoration:none;cursor:pointer}
.wbct-actbtn:hover,.wbct-actbtn:focus-visible{border-color:var(--wb-accent);outline:0}
.wbct-actbtn[data-primary=true]{background:var(--wb-accent);border-color:var(--wb-accent);color:var(--wb-card)}
.wbct-actbtn[data-tone=danger]{color:var(--wb-danger);border-color:color-mix(in oklab,var(--wb-danger) 40%,var(--wb-line))}
.wbct-fields-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 16px}
.wbct-section{margin-top:14px}
.wbct-section h3{margin:0 0 6px;font-size:12px;font-weight:650;color:var(--wb-muted);letter-spacing:.02em}
.wbct-fieldrow{display:grid;grid-template-columns:22px minmax(0,1fr) 40px;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--wb-line)}
.wbct-fieldmain{display:flex;flex-direction:column;gap:1px;min-width:0;padding:0;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.wbct-fieldmain:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px;border-radius:6px}
.wbct-fieldkind{font-size:11px;color:var(--wb-muted)}
.wbct-fieldvalue{font-size:14px;overflow-wrap:anywhere}
.wbct-fieldvalue.mono{font-variant-numeric:tabular-nums}
.wbct-info{display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13px}
.wbct-info span{color:var(--wb-muted);flex:none;min-width:56px}
.wbct-info p{margin:0;overflow-wrap:anywhere;white-space:pre-wrap}
.wbct-confirm{margin:12px 0 0;padding:10px 12px;border:1px solid color-mix(in oklab,var(--wb-danger) 45%,var(--wb-line));border-radius:10px;background:color-mix(in oklab,var(--wb-danger) 7%,var(--wb-surface))}
.wbct-confirm p{margin:0 0 8px;font-size:12px;line-height:1.5}
.wbct-detail-foot{flex:none;display:flex;gap:8px;padding:8px 16px calc(8px + var(--wb-safe-bottom,0px));border-top:1px solid var(--wb-line);background:var(--wb-card)}
.wbct-detail-foot .wbct-btn{min-height:40px;flex:1 1 0}

/* ── 编辑：一屏一表单 + 底部保存 ───────────────────────── */
.wbct-editor{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}
.wbct-editor-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:14px 16px 20px;display:flex;flex-direction:column;gap:12px}
.wbct-editor .wbct-field input,.wbct-editor .wbct-field select,.wbct-editor .wbct-field textarea{min-height:40px;font-size:14px}
.wbct-editfields{display:flex;flex-direction:column;gap:8px}
.wbct-editrow{display:grid;grid-template-columns:88px minmax(0,1fr) 40px;gap:6px;align-items:center}
.wbct-editrow select,.wbct-editrow input{min-height:40px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:inherit;font:inherit;font-size:13px;padding:0 8px;min-width:0}
.wbct-editrow .wbct-ico{height:40px;min-width:40px}
.wbct-checkrow{display:flex;flex-wrap:wrap;gap:6px}
.wbct-check{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 10px;border:1px solid var(--wb-line);border-radius:999px;background:var(--wb-surface);font-size:13px;cursor:pointer}
.wbct-check[data-on=true]{border-color:var(--wb-accent);color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 12%,var(--wb-surface))}
.wbct-err{color:var(--wb-danger);font-size:12px}

/* ── 搜索页 ─────────────────────────────────────────────── */
.wbct-search-form{flex:none;display:flex;gap:8px;padding:10px 12px;border-bottom:1px solid var(--wb-line)}
.wbct-search-form input{flex:1 1 auto;min-width:0;min-height:40px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:inherit;font:inherit;font-size:14px;padding:0 10px}
.wbct-hit{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:8px 4px;border:0;border-bottom:1px solid var(--wb-line);background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.wbct-hit:hover,.wbct-hit:focus-visible{background:var(--wb-surface);outline:0}
.wbct-hit-main{min-width:0;flex:1 1 auto}
.wbct-hit-name{font-size:14px;font-weight:600}
.wbct-hit-sub{font-size:12px;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* ── 中档/宽档并存布局 ─────────────────────────────────── */
.wbct-mid{display:grid;grid-template-columns:minmax(260px,340px) minmax(0,1fr);flex:1 1 auto;min-height:0}
.wbct-wide{display:grid;grid-template-columns:180px minmax(280px,380px) minmax(0,1fr);flex:1 1 auto;min-height:0}
.wbct-pane{display:flex;flex-direction:column;min-height:0;min-width:0;border-right:1px solid var(--wb-line);background:var(--wb-card)}
.wbct-pane:last-child{border-right:0}
.wbct-rail{display:flex;flex-direction:column;min-height:0;overflow:auto;padding:8px;border-right:1px solid var(--wb-line);background:var(--wb-card)}
.wbct-rail-title{padding:6px 8px;font-size:11px;font-weight:650;color:var(--wb-muted)}
.wbct-railbtn{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:38px;padding:0 8px;border:1px solid transparent;border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:13px;text-align:left;cursor:pointer}
.wbct-railbtn:hover,.wbct-railbtn:focus-visible{background:var(--wb-surface);outline:0}
.wbct-railbtn[data-active=true]{border-color:var(--wb-accent);color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 10%,var(--wb-surface))}
.wbct-railcount{font-size:11px;color:var(--wb-muted);font-variant-numeric:tabular-nums}
.wbct-toolbar{display:flex;align-items:center;gap:8px;flex:none;padding:8px 10px;border-bottom:1px solid var(--wb-line)}
.wbct-toolbar select{min-height:34px;max-width:150px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:inherit;font:inherit;font-size:12px;padding:0 6px}
.wbct-tablewrap{flex:1 1 auto;min-height:0;overflow:auto}
.wbct-table{width:100%;border-collapse:collapse}
.wbct-table tr{cursor:pointer}
.wbct-table tr:hover{background:var(--wb-surface)}
.wbct-table .wbct-row{cursor:pointer}
.wbct-table tr[data-active=true]{background:color-mix(in oklab,var(--wb-accent) 9%,transparent)}
.wbct-table th{position:sticky;top:0;z-index:1;background:var(--wb-card)}
.wbct-table td{font-size:12px}
.wbct-namecell{display:flex;align-items:center;gap:8px;min-width:0}
.wbct-namecell b{overflow-wrap:anywhere}
.wbct-paneempty{padding:24px 18px}

/* ── 分组视图 ───────────────────────────────────────────── */
.wbct-groupcard{display:flex;align-items:center;gap:10px}
.wbct-swatch{display:inline-block;flex:none;width:12px;height:12px;border-radius:50%;border:1px solid var(--wb-line);background:var(--wb-surface)}
.wbct-groupname{font-weight:600;font-size:14px;min-width:0;overflow-wrap:anywhere}
.wbct-groupcount{font-size:12px;color:var(--wb-muted);font-variant-numeric:tabular-nums}
.wbct-grouptools{display:flex;align-items:center;gap:6px;flex:none}

/* ── 导入导出：一屏一步 ─────────────────────────────────── */
.wbct-steps{display:flex;gap:6px;padding:4px 0 10px}
.wbct-step{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 10px;border:1px solid var(--wb-line);border-radius:999px;font-size:12px;color:var(--wb-muted);background:var(--wb-surface)}
.wbct-step[data-on=true]{border-color:var(--wb-accent);color:var(--wb-accent)}
.wbct-wizard{display:flex;flex-direction:column;gap:12px;padding:14px 16px}
.wbct-choice{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;padding:12px 14px;margin-bottom:10px;border:1px solid var(--wb-line);border-radius:12px;background:var(--wb-surface);color:inherit;font:inherit;font-size:14px;text-align:left;cursor:pointer}
.wbct-choice:hover,.wbct-choice:focus-visible{border-color:var(--wb-accent);outline:0}
.wbct-choice-main{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}
.wbct-choice-main strong{font-size:14px}
.wbct-choice-main span{font-size:12px;color:var(--wb-muted)}
.wbct-code{width:100%;min-height:180px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-surface);color:inherit;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:1.5;padding:10px;box-sizing:border-box}
.wbct-wide-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}
.wbct-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.wbct-kpi{padding:12px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-surface)}

/* ── 分组 ───────────────────────────────────────────────── */
.wbct-overlays{position:relative;display:flex;flex-direction:column;height:100%;min-height:0}
.wbct-bar-title{font-size:16px;font-weight:650;flex:1;min-width:0}
.wbct-bartitle{flex:1;min-width:0;font-size:16px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbct-group-form{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--wb-line);background:var(--wb-card)}
.wbct-group-form .wbct-input{flex:1 1 160px;min-width:0;min-height:40px}
.wbct-color{flex:0 0 48px;width:48px;padding:2px}
.wbct-form-error{flex:1 1 100%;font-size:12px;color:var(--wb-danger)}
.wbct-confirm-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.wbct-grouplist{display:flex;flex-direction:column;gap:2px;padding:8px}
.wbct-grouprow{display:flex;align-items:center;gap:6px;padding:2px 4px;border-radius:10px}
.wbct-grouprow:hover{background:var(--wb-surface)}
.wbct-grouprow-active{background:var(--wb-surface);outline:1px solid var(--wb-accent);outline-offset:-1px}
.wbct-grouplink{display:flex;align-items:center;gap:8px;flex:1;min-width:0;min-height:44px;padding:0 8px;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.wbct-grouplink .wbct-groupname{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbct-swatch{display:inline-block;flex:none;width:10px;height:10px;border-radius:50%;background:var(--wb-accent);box-shadow:inset 0 0 0 1px var(--wb-line)}
.wbct-groupname{display:inline-flex;align-items:center;gap:6px;min-width:0}
.wbct-groupcount{font-size:12px;color:var(--wb-muted)}
.wbct-tr-active{background:var(--wb-surface)}
.wbct-member-pane{padding:0 12px 12px}
.wbct-groups-wide{display:grid;grid-template-columns:minmax(240px,0.9fr) minmax(0,1.1fr);gap:0;flex:1;min-height:0}
.wbct-groups-wide>.wbct-pane+.wbct-pane{border-left:1px solid var(--wb-line)}

/* ── 轻提示 ─────────────────────────────────────────────── */
.wbct-toast{position:fixed;left:50%;bottom:calc(72px + var(--wb-safe-bottom,0px));z-index:1200;transform:translateX(-50%);max-width:calc(100% - 32px);padding:8px 14px;border:1px solid var(--wb-border);border-radius:999px;background:var(--wb-card);color:var(--wb-text);font-size:13px;box-shadow:0 6px 24px color-mix(in oklab,var(--wb-text) 18%,transparent)}
`;

module.exports = [].concat(
  BASE,
  [OWN],
  [panelHost.styles],
  [stickyBar.styles],
  [scrollStrip.styles],
  [statePanel.styles],
  [cardList.styles],
  [cardDensity.CSS],
).join("\n");
