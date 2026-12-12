// 记录页样式：只写像素细节（内距/字号/行高/圆角/间距/触控尺寸），结构由各档壳决定。
// 颜色一律来自主题 token；四档共用的类在这里，档位专属的差异用根类 `.wbi-records-<档>` 收口。
var CSS = `
.wbi-records{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0;flex:1;overflow:auto;font-size:13px;color:inherit;padding:12px 12px 16px;-webkit-tap-highlight-color:transparent}
.wbi-records *{box-sizing:border-box}
.wbi-body{display:flex;flex-direction:column;min-width:0;gap:10px}
.wbi-topbar{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:nowrap}
.wbi-topbar-title{display:flex;align-items:baseline;gap:8px;min-width:0;flex:1;flex-wrap:wrap}
.wbi-topbar-title h2{font-size:16px;margin:0;white-space:nowrap}
.wbi-count{font-size:11.5px;color:var(--wb-muted);font-variant-numeric:tabular-nums;white-space:nowrap}
.wbi-topbar-actions{display:flex;align-items:center;gap:6px;flex:none}
.wbi-iconbtn.wbi-btn{min-width:40px;min-height:40px;padding:0;border-radius:10px}
.wbi-iconbtn[data-on="1"]{background:color-mix(in oklab,var(--wb-accent) 14%,var(--wb-surface));color:var(--wb-accent)}
.wbi-search{flex:1;min-width:0;height:38px;padding:0 10px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface);color:inherit;font:inherit;font-size:13px}
.wbi-search-full{width:100%;height:44px;font-size:16px;margin:4px 0 6px}
.wbi-search::placeholder{color:var(--wb-muted)}
.wbi-filtsum{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap;font-size:12px;color:var(--wb-muted)}
.wbi-filtsum-label{color:var(--wb-text,inherit);font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:60%}
.wbi-filtsum-clear{appearance:none;border:0;background:transparent;color:var(--wb-accent);font:inherit;font-size:12px;padding:4px 6px;cursor:pointer;border-radius:6px}
.wbi-filtsum-clear:hover{background:color-mix(in oklab,var(--wb-accent) 12%,transparent)}
/* 数量步进器：组内三项，数字可点可输入，命中高度 ≥40。 */
.wbi-qty{display:inline-flex;align-items:center;gap:6px;min-width:0;max-width:100%}
.wbi-qty .wbi-btn{min-width:40px;min-height:40px;padding:0;border-radius:10px;border:1px solid var(--wb-line);background:var(--wb-surface);color:inherit}
.wbi-qty .wbi-btn:enabled:hover{border-color:var(--wb-border);background:color-mix(in oklab,var(--wb-accent) 8%,var(--wb-surface))}
.wbi-qty .wbi-btn:disabled{opacity:.4}
.wbi-qty-field{flex:none}
.wbi-qty-field .wbctl-num-input{width:56px;height:40px;padding:0 4px;text-align:center;font-size:15px;font-variant-numeric:tabular-nums;border-radius:10px}
.wbi-qty.is-lg .wbi-btn{min-width:44px;min-height:44px}
.wbi-qty.is-lg .wbctl-num-input{width:64px;height:44px;font-size:17px}
.wbi-qty.is-text{gap:4px}
.wbi-qty-text{font-size:14px;font-variant-numeric:tabular-nums;padding:0 4px;overflow-wrap:anywhere;max-width:96px}
.wbi-qty[data-low="1"] .wbctl-num-input{border-color:color-mix(in oklab,var(--wb-warn) 55%,var(--wb-line));color:var(--wb-warn)}
.wbi-qty-err{flex-basis:100%;font-size:11px;color:var(--wb-danger);line-height:1.4}
/* 物品行：名称 + meta 在左，数量在右，点整行进详情。 */
.wbi-item{display:flex;align-items:center;gap:10px;min-width:0;padding:10px 12px;border:1px solid var(--wb-line);border-radius:12px;background:var(--wb-card);cursor:pointer;text-align:left;color:inherit;font:inherit;width:100%}
.wbi-item:hover,.wbi-item:focus-visible{border-color:color-mix(in oklab,var(--wb-accent) 45%,var(--wb-line))}
.wbi-item[data-low="1"]{border-left:3px solid var(--wb-warn)}
.wbi-item-main{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}
.wbi-item-name{font-size:14px;font-weight:650;line-height:1.35;overflow-wrap:anywhere;display:flex;align-items:center;gap:6px;min-width:0}
.wbi-item-name .wbi-dot{width:7px;height:7px;border-radius:50%;background:var(--wb-warn);flex:none}
.wbi-item-meta{display:flex;gap:2px 10px;flex-wrap:wrap;font-size:11.5px;color:var(--wb-muted);min-width:0;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.wbi-item-side{display:flex;flex-direction:column;align-items:flex-end;gap:2px;flex:none}
.wbi-low{font-size:11px;color:var(--wb-warn);white-space:nowrap}
.wbi-cards{display:grid;gap:10px;min-width:0;grid-template-columns:1fr}
.wbi-cards.is-two{grid-template-columns:repeat(2,minmax(0,1fr))}
.wbi-cards.is-grid{grid-template-columns:repeat(auto-fill,minmax(min(250px,100%),1fr))}
.wbi-cards.is-two .wbi-item{flex-direction:column;align-items:stretch;padding:12px}
.wbi-cards.is-two .wbi-item-side{flex-direction:row;align-items:center;justify-content:space-between;margin-top:2px}
/* 紧凑表：760–899 段。名称/位置/数量/阈值四列，表头吸顶。 */
.wbi-table{display:flex;flex-direction:column;min-width:0;border:1px solid var(--wb-line);border-radius:12px;overflow:clip;background:var(--wb-card)}
.wbi-thead,.wbi-trow{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) 132px 64px;align-items:center;gap:8px;padding:8px 12px;min-width:0}
.wbi-thead{position:sticky;top:0;z-index:2;background:var(--wb-surface);border-bottom:1px solid var(--wb-line);font-size:11.5px;color:var(--wb-muted);font-weight:600}
.wbi-trow{border-bottom:1px solid var(--wb-line);font-size:13px}
.wbi-trow:last-child{border-bottom:0}
.wbi-trow:hover{background:color-mix(in oklab,var(--wb-accent) 5%,transparent)}
.wbi-tname{display:flex;align-items:center;gap:6px;min-width:0;font-weight:600;overflow-wrap:anywhere}
.wbi-tloc{min-width:0;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbi-tqty{display:flex;justify-content:flex-end;min-width:0}
.wbi-tflag{font-size:11px;color:var(--wb-warn);text-align:right}
.wbi-trow .wbi-btn{min-width:32px;min-height:32px}
.wbi-trow .wbctl-num-input{width:48px;height:32px;font-size:13px;padding:0 2px;text-align:center}
/* 宽档：表格 + 右侧详情侧栏（侧栏由宽档壳自己摆）。 */
.wbi-wide-split{display:flex;gap:14px;min-width:0;align-items:flex-start}
.wbi-wide-grid{flex:1;min-width:0}
.wbi-side{width:300px;flex:none;border:1px solid var(--wb-line);border-radius:12px;background:var(--wb-card);padding:14px;display:flex;flex-direction:column;gap:10px;align-self:stretch}
.wbi-side h3{font-size:15px;margin:0;overflow-wrap:anywhere}
.wbi-side-empty{padding:30px 12px;text-align:center;color:var(--wb-muted);font-size:12px;border:1px dashed var(--wb-line);border-radius:10px}
.wbi-side-row{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:var(--wb-muted);min-width:0}
.wbi-side-row b{color:var(--wb-text,inherit);font-weight:600;overflow-wrap:anywhere;text-align:right;min-width:0}
/* 分页、提示、整屏状态、删除确认 */
.wbi-pager{margin:2px 0;padding-top:8px}
.wbi-toast{position:fixed;left:50%;bottom:calc(16px + var(--wb-safe-bottom,0px) + var(--wb-kb,0px));transform:translateX(-50%);z-index:900;max-width:calc(100vw - 32px);padding:8px 14px;border-radius:999px;background:var(--wb-card);color:inherit;border:1px solid var(--wb-border);box-shadow:0 8px 24px color-mix(in oklab,var(--wb-text,currentColor) 18%,transparent);font-size:12.5px;overflow-wrap:anywhere;text-align:center}
.wbi-state{padding:8px 0}
.wbi-loading{padding:40px 0;text-align:center;color:var(--wb-muted)}
.wbi-dialog-text{margin:6px 0;font-weight:600;overflow-wrap:anywhere}
.wbi-dialog-note{margin:6px 0 0;color:var(--wb-muted);font-size:12px;line-height:1.55}
.wbi-dialog-foot{display:flex;justify-content:flex-end;gap:8px;margin-top:16px}
/* 详情面板：只做补充，数量仍可改。 */
.wbi-panel-body{display:flex;flex-direction:column;gap:10px;padding:2px 14px 14px;min-height:0;overflow:auto}
.wbi-panel-head{display:flex;align-items:baseline;gap:8px;margin-top:8px}
.wbi-panel-title{margin:0;font-size:12px;font-weight:600;color:var(--wb-muted);letter-spacing:.02em}
.wbi-panel-note{margin-left:auto;font-size:11.5px;color:var(--wb-muted)}
.wbi-label{font-size:12px;color:var(--wb-muted);font-weight:600}
.wbi-hint{font-size:11.5px;color:var(--wb-muted);line-height:1.5}
.wbi-detail-qty{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 0 2px}
.wbi-detail-line{display:flex;flex-direction:column;gap:5px;min-width:0}
.wbi-detail-text{margin:0;font-size:12.5px;line-height:1.55;color:var(--wb-text,inherit);overflow-wrap:anywhere;white-space:pre-wrap}
.wbi-detail-images{display:flex;gap:8px;flex-wrap:wrap}
.wbi-detail-images img{width:92px;height:70px;object-fit:cover;border-radius:8px;border:1px solid var(--wb-line)}
.wbi-detail-broken{font-size:11.5px;color:var(--wb-muted);border:1px dashed var(--wb-line);border-radius:8px;padding:8px 10px}
.wbi-detail-time{margin:0;font-size:11.5px;color:var(--wb-muted);font-variant-numeric:tabular-nums}
.wbi-detail-foot{display:flex;gap:8px;justify-content:flex-end;margin-top:auto;padding-top:6px}
/* 筛选 / 排序 / 设置面板 */
.wbi-filter-screen{gap:12px}
.wbi-filter-line{display:flex;align-items:center;gap:10px;min-width:0;flex-wrap:wrap}
.wbi-sort-list{display:flex;flex-direction:column;gap:2px;min-width:0}
.wbi-sort-item{appearance:none;display:flex;align-items:center;gap:10px;justify-content:space-between;width:100%;min-height:44px;padding:0 12px;border:1px solid transparent;border-radius:10px;background:transparent;color:inherit;font:inherit;font-size:13.5px;text-align:left;cursor:pointer}
.wbi-sort-item:hover{background:color-mix(in oklab,var(--wb-accent) 8%,transparent)}
.wbi-sort-item[data-on="1"]{border-color:color-mix(in oklab,var(--wb-accent) 40%,var(--wb-line));background:color-mix(in oklab,var(--wb-accent) 10%,transparent);font-weight:600}
.wbi-sort-dot{color:var(--wb-accent);font-size:10px;line-height:1}
.wbi-order{appearance:none;min-height:40px;padding:0 14px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface);color:inherit;font:inherit;font-size:12.5px;cursor:pointer}
.wbi-settings{gap:12px}
.wbi-search-screen{gap:10px;padding-bottom:0}
/* 新增 / 编辑：整屏一屏填完，底条保存。 */
.wbi-editor{display:flex;flex-direction:column;min-height:100%;min-width:0}
.wbi-editor-body{display:flex;flex-direction:column;gap:12px;padding:2px 14px 16px;min-width:0}
.wbi-field{display:flex;flex-direction:column;gap:5px;min-width:0}
.wbi-input{width:100%;height:42px;padding:0 10px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface);color:inherit;font:inherit;font-size:15px}
.wbi-textarea{height:auto;min-height:64px;padding:8px 10px;resize:vertical;line-height:1.5;font-size:14px}
.wbi-pair{display:flex;gap:10px;min-width:0}
.wbi-pair>*{flex:1;min-width:0}
.wbi-editor-foot{display:flex;align-items:center;gap:8px;min-width:0;width:100%}
.wbi-grow{flex:1;min-width:0}
/* 底部安全区：内容尾部留出底条高度，避免最后一行被挡住。 */
.wbi-records{--wbi-bottom-pad:12px;padding-bottom:calc(var(--wbi-bottom-pad) + var(--wb-safe-bottom,0px))}
/* 档位专属的像素细节：只改字号/间距/触控尺寸，不改结构。 */
.wbi-records-narrow{padding:10px 10px 14px}
.wbi-records-narrow .wbi-item{flex-direction:column;align-items:stretch;gap:8px;padding:12px}
.wbi-records-narrow .wbi-item-side{flex-direction:row;align-items:center;justify-content:space-between}
.wbi-records-narrow .wbi-item-name{font-size:15px}
.wbi-records-narrow .wbi-qty .wbi-btn{min-width:44px;min-height:44px;border-radius:12px}
.wbi-records-narrow .wbi-qty-field .wbctl-num-input{width:60px;height:44px;font-size:16px}
.wbi-records-mid .wbi-item-name{font-size:13.5px}
.wbi-records-mid .wbi-item{padding:9px 10px}
.wbi-records-table .wbi-root{padding:0}
.wbi-records-table{padding:10px 12px 14px}
.wbi-records-wide{padding:16px 18px 20px}

/* 选择模式：勾选代替打开，长按同样能进来；选中行描边提示。 */
.wbi-selbar{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap;padding:8px 10px;border:1px solid color-mix(in oklab,var(--wb-accent) 40%,var(--wb-line));border-radius:12px;background:color-mix(in oklab,var(--wb-accent) 8%,var(--wb-surface));font-size:12.5px}
.wbi-selbar-count{font-weight:650;font-variant-numeric:tabular-nums;white-space:nowrap}
.wbi-selbar-hint{color:var(--wb-muted);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbi-selbar-btn{min-height:40px}
.wbi-check{width:22px;height:22px;accent-color:var(--wb-accent);flex:none;cursor:pointer;margin:0}
.wbi-item[data-sel="1"]{border-color:color-mix(in oklab,var(--wb-accent) 55%,var(--wb-line));background:color-mix(in oklab,var(--wb-accent) 7%,var(--wb-card))}
.wbi-trow[data-sel="1"]{background:color-mix(in oklab,var(--wb-accent) 7%,transparent)}
.wbi-tname .wbi-check{margin-right:2px}
@media(prefers-reduced-motion:reduce){.wbi-item,.wbi-sort-item{transition:none}}
`;

module.exports = { CSS: CSS };
