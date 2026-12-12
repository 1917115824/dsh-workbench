"use strict";
/**
 * 弹幕插件 v2 的页面样式。
 *
 * 结构由四条 display 变体决定（`client.src.cjs` 的 `views[].display`），这里只放
 * 「同一套结构里怎么长」的排版：主平面骨架、样式条、卡片覆盖、发送条、面板内容。
 * 因此**没有** `flex-direction` / `grid-template-columns` / `display:none` 这类
 * 结构切换只写在 `[data-wb-lt*]` 或 `@container` 里——按尺寸改结构的规则一条都没有，
 * 留下的 `[data-wb-lt*]` 只调字号、内边距这类像素细节。
 *
 * 颜色一律走主题 token（--wb-*），浅色/深色都由 DSH 主题驱动。
 */
var baseStyles = require("../../../lib/client-base-styles.cjs");
var SW = require("../../../lib/switch.cjs");
var NF = require("../../../lib/number-field.cjs");
var DS = require("../../../lib/dropdown-select.cjs");
var CL = require("../../../lib/card-list.cjs");
var SB = require("../../../lib/sticky-bar.cjs");
var PS = require("../../../lib/panel-host.cjs");
var SP = require("../../../lib/state-panel.cjs");
var QM = require("../../../lib/quick-menu.cjs");
var LP = require("../../../lib/list-pager.cjs");
var preview = require("../library/preview.cjs");

function pageStyles() {
  return [
    /* ---------- 屏骨架：一列，主平面占满剩余高度 ---------- */
    ".wbdm{display:flex;flex-direction:column;min-height:0;height:100%;color:var(--wb-text)}",
    ".wbdm-screen{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0;box-sizing:border-box;padding:10px 10px 0}",
    ".wbdm-head{flex:none;display:flex;flex-direction:column;gap:6px}",
    ".wbdm-body{flex:1;min-height:0;display:flex;flex-direction:column}",
    ".wbdm-bar{flex:none}",

    /* 贴屏底发送条要给内容让出高度，否则最后一张卡永远被挡住 */
    ".wbdm-v-compact .wbdm-body,.wbdm-v-narrow .wbdm-body{padding-bottom:calc(64px + var(--wb-safe-bottom,0px))}",

    /* ---------- 两栏（wide / pad）：左列表 + 右编辑栏 ---------- */
    ".wbdm-two{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:16px;flex:1;min-height:0}",
    ".wbdm-v-pad .wbdm-two{grid-template-columns:minmax(0,280px) minmax(0,1fr);gap:12px}",
    ".wbdm-col{display:flex;flex-direction:column;gap:10px;min-height:0;min-width:0}",
    ".wbdm-col-list{min-width:0}",
    ".wbdm-col-edit{overflow:auto}",
    ".wbdm-edit{display:flex;flex-direction:column;gap:10px}",
    ".wbdm-edit-pv{flex:none}",
    ".wbdm-edit-fields{min-width:0}",
    ".wbdm-edit-bar{flex:none;margin-top:auto}",

    /* ---------- 顶栏：一行标题 + 一行副标，右侧图标 ---------- */
    ".wbdm-top{display:flex;flex-direction:column;gap:2px;min-width:0}",
    ".wbdm-top-row{display:flex;align-items:center;gap:8px;min-width:0}",
    ".wbdm-title{margin:0;font-size:16px;font-weight:660;letter-spacing:-.01em;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}",
    ".wbdm-top-acts{flex:none;display:flex;align-items:center;gap:2px}",
    ".wbdm-ibtn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-width:40px;min-height:40px;padding:0;border:0;border-radius:9px;background:transparent;color:var(--wb-muted);cursor:pointer}",
    ".wbdm-ibtn:hover,.wbdm-ibtn:focus-visible{background:color-mix(in oklab,var(--wb-text) 8%,transparent);color:var(--wb-text);outline:0}",
    ".wbdm-ibtn[data-on=\"1\"]{color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 12%,transparent)}",
    ".wbdm-ibtn.sm{min-width:32px;min-height:32px}",
    ".wbdm-top-sub{display:flex;align-items:center;gap:8px;min-width:0;font-size:11.5px;color:var(--wb-muted)}",
    ".wbdm-sub-text{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".wbdm-link{appearance:none;border:0;background:none;color:var(--wb-accent);font:inherit;font-size:11.5px;padding:4px 6px;border-radius:6px;cursor:pointer;flex:none}",
    ".wbdm-link:hover{background:color-mix(in oklab,var(--wb-accent) 10%,transparent)}",

    /* ---------- 列表：占满剩余高度，卡片按 D2/D3 截断（截断由 card-list 负责） ---------- */
    ".wbdm-list{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0}",
    ".wbdm-scroll{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:8px}",
    ".wbdm-pager-wrap{flex:none}",
    ".wbdm-row .wbcard-title:empty{display:none}",
    ".wbdm-row[data-active=true],.wbdm-row.wbcard[data-active=true]{border-color:var(--wb-accent);box-shadow:inset 0 0 0 1px var(--wb-accent)}",

    /* ---------- 样式条：色点 + 字号 + 背景（+ 速度 / 更多） ---------- */
    ".wbdm-strip{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 10px;border:1px solid var(--wb-line);border-radius:12px;background:var(--wb-card)}",
    ".wbdm-tones{display:flex;align-items:center;gap:2px;margin-right:auto}",
    ".wbdm-tone-chip{appearance:none;display:inline-flex;align-items:center;gap:4px;min-height:40px;min-width:32px;padding:0 6px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--wb-muted);font:inherit;font-size:11px;cursor:pointer}",
    ".wbdm-tone-chip:hover{border-color:var(--wb-border)}",
    ".wbdm-tone-chip.on{border-color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 10%,transparent);color:var(--wb-accent)}",
    ".wbdm-tone-text{display:none}",
    ".wbdm-dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--wb-muted);flex:none}",
    ".wbdm-dot.normal{background:var(--wb-text)}",
    ".wbdm-dot.accent{background:var(--wb-accent)}",
    ".wbdm-dot.success{background:var(--wb-ok)}",
    ".wbdm-dot.warn{background:var(--wb-warn)}",
    ".wbdm-dot.danger{background:var(--wb-danger)}",
    ".wbdm-strip-num,.wbdm-strip-card{display:flex;align-items:center;gap:6px;flex:none}",
    ".wbdm-strip-label{font-size:11px;color:var(--wb-muted);white-space:nowrap}",
    ".wbdm-num-sm .wbctl-num-box{width:66px}",
    ".wbdm-strip-more{flex:none}",

    /* ---------- 编辑字段 ---------- */
    ".wbdm-fields{display:flex;flex-direction:column;gap:8px}",
    ".wbdm-fields.is-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 12px}",
    ".wbdm-field{display:flex;flex-direction:column;gap:4px;min-width:0}",
    ".wbdm-label{font-size:11.5px;color:var(--wb-muted)}",
    ".wbdm-hint{font-size:10.5px;color:var(--wb-muted);line-height:1.4}",
    ".wbdm-input{box-sizing:border-box;width:100%;min-height:36px;padding:7px 10px;border:1px solid var(--wb-border);border-radius:9px;background:var(--wb-surface);color:inherit;font:inherit;font-size:15px}",
    ".wbdm-input:focus-visible{outline:none;border-color:var(--wb-accent);box-shadow:0 0 0 3px color-mix(in oklab,var(--wb-accent) 20%,transparent)}",
    ".wbdm-textarea{box-sizing:border-box;display:block;width:100%;min-height:56px;padding:9px 11px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-surface);color:inherit;font:inherit;font-size:15px;line-height:1.5;resize:vertical}",
    ".wbdm-textarea:focus-visible{outline:none;border-color:var(--wb-accent);box-shadow:0 0 0 3px color-mix(in oklab,var(--wb-accent) 20%,transparent)}",
    ".wbdm-content{display:flex;flex-direction:column;gap:2px}",
    ".wbdm-counter{align-self:flex-end;font-size:10.5px;color:var(--wb-muted)}",

    /* ---------- 按钮（插件内小按钮，形态件用共享 Btn 的地方仍走 Btn） ---------- */
    ".wbdm-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:0 14px;border:1px solid var(--wb-border);border-radius:9px;background:var(--wb-surface);color:var(--wb-text);font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}",
    ".wbdm-btn:hover:not(:disabled){border-color:var(--wb-accent);color:var(--wb-accent)}",
    ".wbdm-btn:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px}",
    ".wbdm-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".wbdm-btn.ghost{background:transparent;border-color:transparent;color:var(--wb-muted)}",
    ".wbdm-btn.primary{background:var(--wb-accent);border-color:var(--wb-accent);color:var(--wb-card)}",
    ".wbdm-btn.danger{color:var(--wb-danger);border-color:color-mix(in oklab,var(--wb-danger) 40%,var(--wb-border))}",
    ".wbdm-btn.primary:hover:not(:disabled){filter:brightness(1.05);color:var(--wb-card)}",

    /* ---------- 发送条：输入框 ≥16px（避免 iOS 聚焦缩放），主操作一颗 ---------- */
    ".wbdm-send-in{display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}",
    ".wbdm-send-row{display:flex;align-items:center;gap:8px;min-width:0}",
    ".wbdm-send-input{box-sizing:border-box;flex:1;min-width:0;min-height:40px;padding:0 12px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-surface);color:inherit;font:inherit;font-size:16px;line-height:1.4}",
    ".wbdm-send-input::placeholder{color:var(--wb-muted)}",
    ".wbdm-send-input:focus-visible{outline:none;border-color:var(--wb-accent);box-shadow:0 0 0 3px color-mix(in oklab,var(--wb-accent) 20%,transparent)}",
    ".wbdm-send-input[aria-invalid=true]{border-color:var(--wb-danger)}",
    ".wbdm-send-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;flex:none;min-width:84px;min-height:40px;padding:0 16px;border:0;border-radius:10px;background:var(--wb-accent);color:var(--wb-card);font:inherit;font-size:14px;font-weight:600;cursor:pointer}",
    ".wbdm-send-btn:disabled{opacity:.45;cursor:not-allowed}",
    ".wbdm-send-btn:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px}",
    ".wbdm-send-alt{appearance:none;flex:none;min-height:40px;padding:0 10px;border:1px solid var(--wb-border);border-radius:10px;background:transparent;color:var(--wb-muted);font:inherit;font-size:12px;cursor:pointer}",
    ".wbdm-send-err{margin:0;font-size:11.5px;color:var(--wb-danger)}",
    ".wbdm-send-hint{margin:0;font-size:11px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".wbdm-select-in{display:flex;align-items:center;gap:8px;flex:1;min-width:0}",
    ".wbdm-select-n{flex:1;min-width:0;font-size:12.5px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",

    /* ---------- 面板内容 ---------- */
    ".wbdm-panel-sec{display:flex;flex-direction:column;gap:8px;padding:10px 0}",
    ".wbdm-panel-actions{display:flex;justify-content:flex-end;gap:8px;padding:12px 0 4px;border-top:1px solid var(--wb-line);margin-top:auto}",
    ".wbdm-panel-foot{display:flex;gap:8px;justify-content:flex-end;padding:8px 0}",
    ".wbdm-panel-list{display:flex;flex-direction:column;gap:6px;padding-top:6px;border-top:1px solid var(--wb-line)}",
    ".wbdm-panel-row{appearance:none;text-align:left;min-height:44px;padding:0 10px;border:1px solid var(--wb-line);border-radius:9px;background:var(--wb-card);color:inherit;font:inherit;font-size:13px;cursor:pointer}",
    ".wbdm-panel-row:hover{border-color:var(--wb-accent);color:var(--wb-accent)}",
    ".wbdm-choice{display:flex;flex-direction:column;gap:6px}",
    ".wbdm-choice-label{font-size:11.5px;color:var(--wb-muted)}",
    ".wbdm-choice-opts{display:flex;gap:6px;flex-wrap:wrap}",
    ".wbdm-choice-btn{appearance:none;min-height:40px;padding:0 12px;border:1px solid var(--wb-border);border-radius:9px;background:var(--wb-surface);color:inherit;font:inherit;font-size:12.5px;cursor:pointer}",
    ".wbdm-choice-btn.on{border-color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 12%,transparent);color:var(--wb-accent)}",
    ".wbdm-hint-line{margin:8px 0 0;font-size:11px;color:var(--wb-muted);line-height:1.5}",

    /* ---------- 批量导入（full） ---------- */
    ".wbdm-import{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0}",
    ".wbdm-import-area{flex:1;min-height:160px}",
    ".wbdm-import-sum{font-size:12px;color:var(--wb-muted)}",
    ".wbdm-import-errs{margin:0;padding-left:18px;font-size:12px;color:var(--wb-danger);max-height:132px;overflow:auto}",

    /* ---------- 状态件：错误条 / 离线提示 / 轻提示 ---------- */
    ".wbdm-errbar{display:flex;align-items:center;gap:8px;padding:6px 10px;border:1px solid color-mix(in oklab,var(--wb-danger) 40%,var(--wb-line));border-radius:10px;background:color-mix(in oklab,var(--wb-danger) 8%,transparent)}",
    ".wbdm-errbar-text{flex:1;min-width:0;font-size:12px;color:var(--wb-danger);line-height:1.4}",
    ".wbdm-notice{display:flex;align-items:center;gap:8px;padding:4px 8px;border:1px solid var(--wb-line);border-radius:9px;background:var(--wb-surface)}",
    ".wbdm-notice-dot{width:7px;height:7px;border-radius:50%;background:var(--wb-warn);flex:none}",
    ".wbdm-notice-text{flex:1;min-width:0;font-size:11.5px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".wbdm-toast{position:fixed;left:50%;bottom:calc(76px + var(--wb-safe-bottom,0px));transform:translateX(-50%);z-index:900;max-width:min(420px,86vw);padding:8px 14px;border:1px solid var(--wb-border);border-radius:999px;background:var(--wb-card);box-shadow:0 8px 24px color-mix(in oklab,var(--wb-text) 16%,transparent);font-size:12.5px;color:var(--wb-text);text-align:center}",
    ".wbdm-toast[data-tone=warn]{border-color:var(--wb-warn);color:var(--wb-warn)}",
    ".wbdm-toast[data-tone=danger]{border-color:var(--wb-danger);color:var(--wb-danger)}",

    /* ---------- 像素细节：窄屏只调字号与内边距，不动结构 ---------- */
    ":where([data-wb-lt760]) .wbdm-screen{padding:10px 10px 0}",
    ":where([data-wb-lt760]) .wbdm-title{font-size:15px}",
    ":where([data-wb-lt760]) .wbdm-strip{padding:6px 8px;gap:8px}",
    ":where([data-wb-lt420]) .wbdm-screen{padding:8px 8px 0}",
    ":where([data-wb-lt420]) .wbdm-title{font-size:14.5px}",
    ":where([data-wb-lt420]) .wbdm-strip{padding:5px 6px;gap:6px}",
    ":where([data-wb-lt420]) .wbdm-num-sm .wbctl-num-box{width:60px}",
  ];
}

module.exports = function styles() {
  return baseStyles("wbdm")
    .concat(pageStyles())
    // 控件类共享样式：重复追加无害（规则内容完全一致）。
    .concat(SW.styles, NF.styles, DS.styles)
    .concat([
      CL.styles,
      SB.styles,
      PS.styles,
      SP.styles,
      QM.styles,
      LP.styles,
      preview.styles,
    ]);
};
module.exports.pageStyles = pageStyles;
