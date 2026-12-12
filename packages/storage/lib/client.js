// 由 scripts/build/build-addon-clients.mjs 生成；请修改对应 client/client.src.cjs 后重新构建。
window.__ModuleLoader__ = window.__ModuleLoader__ || { modules: {}, load: function (m) { this.modules[m.id] = m.factory; } };
window.__ModuleLoader__.load({
  id: "dsh-workbench-storage",
  factory: function (require) {
    var module = { exports: {} };
    var exports = module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// wb-shared:description
var require_description = __commonJS({
  "wb-shared:description"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Adescription \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "description")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 description\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["description"];
  }
});

// wb-shared:visual-tokens
var require_visual_tokens = __commonJS({
  "wb-shared:visual-tokens"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Avisual-tokens \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "visual-tokens")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 visual-tokens\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["visual-tokens"];
  }
});

// wb-shared:stepper
var require_stepper = __commonJS({
  "wb-shared:stepper"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Astepper \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "stepper")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 stepper\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["stepper"];
  }
});

// wb-shared:staged-dialog
var require_staged_dialog = __commonJS({
  "wb-shared:staged-dialog"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Astaged-dialog \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "staged-dialog")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 staged-dialog\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["staged-dialog"];
  }
});

// wb-shared:filter-checklist-styles
var require_filter_checklist_styles = __commonJS({
  "wb-shared:filter-checklist-styles"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Afilter-checklist-styles \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "filter-checklist-styles")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 filter-checklist-styles\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["filter-checklist-styles"];
  }
});

// packages/addons/storage/client/ui/styles.cjs
var require_styles = __commonJS({
  "packages/addons/storage/client/ui/styles.cjs"(exports2, module2) {
    module2.exports = require_description().css + require_visual_tokens() + `
.wbi-root{--wbi-hit-bg:color-mix(in oklab,var(--wb-hit-bg-base,var(--dsw-alias-brand-primary)) 18%,transparent);--wbi-hit-fg:inherit;--line:var(--wb-line,var(--dsw-alias-border-l2));--surface:var(--wb-surface,var(--dsw-alias-bg-layer-1));--muted:var(--dsw-alias-label-secondary);--accent:var(--dsw-alias-brand-primary);font-size:13px;color:inherit;min-width:0;flex:1;min-height:0;overflow:auto;container-type:inline-size;container-name:storage}
.wbi-root *{box-sizing:border-box}.wbi-root h2{font-size:18px;margin:0}.wbi-root h3{font-size:15px;margin:0}.wbi-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.wbi-grow{flex:1;min-width:0}.wbi-muted{color:var(--muted);font-size:12px}mark.wbi-hit{background:var(--wbi-hit-bg);color:var(--wbi-hit-fg);border-radius:3px;padding:0 2px;box-decoration-break:clone;-webkit-box-decoration-break:clone}.wbi-root input,.wbi-root textarea,.wbi-root select{background:var(--surface);color:inherit;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;max-width:100%}.wbi-root textarea{resize:vertical;min-height:80px}.wbi-root :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.wbi-btn,.wbi-image,.wbi-root .wb-desc-toggle{border:none;background:var(--wb-btn-bg);color:inherit;min-height:var(--wb-btn-size-sm);min-width:var(--wb-btn-size-sm);border-radius:8px;padding:7px 12px;cursor:pointer;font:inherit}
.wbi-btn:enabled:hover,.wbi-image:enabled:hover,.wbi-root .wb-desc-toggle:enabled:hover{background:var(--wb-btn-hover-bg)}
.wbi-btn:enabled:active,.wbi-image:enabled:active,.wbi-root .wb-desc-toggle:enabled:active{background:var(--wb-btn-active-bg)}
.wbi-btn:disabled{opacity:.45;cursor:default}
.wbi-btn.wbi-primary{background:var(--wb-btn-primary-bg);color:var(--dsw-alias-label-primary-inverted)}
.wbi-btn.wbi-primary:enabled:hover{background:color-mix(in oklab,var(--wb-btn-primary-bg) 92%,black)}
.wbi-btn.wbi-primary:enabled:active{background:color-mix(in oklab,var(--wb-btn-primary-bg) 84%,black)}
.wbi-btn.wbi-danger:enabled:hover{color:var(--wb-btn-danger-fg)}
.wbi-btn:focus-visible,.wbi-image:focus-visible,.wbi-root .wb-desc-toggle:focus-visible{outline:var(--wb-btn-focus);outline-offset:var(--wb-btn-focus-offset)}
.wbi-toolbar{margin:18px 0;display:flex;gap:10px;align-items:center;flex-wrap:wrap}.wbi-toolbar input[type=search]{min-width:220px;flex:1}.wbi-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:14px}.wbi-card{padding:14px;border:1px solid var(--line);border-radius:10px;background:var(--surface);min-width:0;height:100%;display:flex;flex-direction:column;gap:8px;transition:transform .14s ease,border-color .14s ease}.wbi-card h3{font-size:14px;font-weight:650;line-height:1.4;overflow-wrap:anywhere;min-width:0;flex:1}.wbi-stock{display:inline-flex;align-items:center;gap:5px;font-size:18px;font-weight:650;overflow-wrap:anywhere;max-width:100%;font-variant-numeric:tabular-nums}.wbi-card p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}.wbi-tags{display:flex;gap:6px;flex-wrap:wrap}.wbi-chip{display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:20px;font-size:12px}.wbi-images{display:flex;gap:8px;flex-wrap:wrap;align-items:center;min-width:0}.wbi-image{border-radius:8px;overflow:hidden;padding:0;background:transparent;flex-shrink:0;cursor:pointer}.wbi-image img{display:block;width:80px;aspect-ratio:4/3;height:auto;object-fit:cover}.wbi-empty{padding:50px 20px;text-align:center;color:var(--muted);border:1px dashed var(--line);border-radius:12px}.wbi-error{padding:12px;margin:10px 0;border:1px solid #ef4444;border-radius:8px;color:var(--dsw-alias-state-error-primary)}.wbi-pager{margin:20px 0;display:flex;gap:10px;align-items:center;justify-content:flex-end;flex-wrap:wrap}
.wbi-mask{position:fixed;inset:0;background:rgba(0,0,0,.47);z-index:10000;display:flex;align-items:center;justify-content:center;padding:20px}.wbi-modal{background:var(--surface);color:inherit;border-radius:14px;padding:22px;width:640px;max-width:100%;max-height:90vh;overflow:auto;box-shadow:0 20px 70px rgba(0,0,0,.27)}.wbi-form{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:20px}.wbi-field{display:flex;flex-direction:column;gap:6px;min-width:0}.wbi-wide{grid-column:1/-1}.wbi-formfoot{display:flex;justify-content:flex-end;gap:8px;margin-top:20px}.wbi-tagoptions{display:flex;gap:8px;flex-wrap:wrap;max-height:160px;overflow:auto;margin-top:8px}.wbi-tagoptions label{display:flex;gap:5px;align-items:center}.wbi-preview{display:block;max-width:100%;max-height:65vh;margin:16px auto;object-fit:contain}.wbi-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:14px;margin:18px 0}.wbi-kpis strong{display:block;font-size:28px;margin-top:8px}.wbi-bar{height:7px;border-radius:4px;background:var(--accent);margin:8px 0 12px}.wbi-notice{padding:10px 0;color:var(--muted)}
:where([data-wb-lt600]) .wbi-mask{padding:8px}:where([data-wb-lt600]) .wbi-modal{padding:16px}

.wbi-cardhead{display:flex;align-items:baseline;gap:8px;min-width:0;flex-wrap:wrap}.wbi-metazone{display:flex;flex-direction:column;gap:3px;min-width:0;overflow-wrap:anywhere}.wbi-meta{display:flex;gap:2px 10px;flex-wrap:wrap;font-size:11.5px;color:var(--muted);font-variant-numeric:tabular-nums}
.wbi-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px;margin-top:auto;padding-top:6px;min-width:0}.wbi-btn-sm{padding:3px 9px;font-size:12px;min-height:var(--wb-btn-size-sm);min-width:var(--wb-btn-size-sm)}.wbi-chip{min-height:32px;max-width:100%;overflow-wrap:anywhere;text-align:left}.wbi-stock small{font-weight:400}.wbi-more{font-variant-numeric:tabular-nums}
.wbi-card:hover,.wbi-card:focus-within{border-color:color-mix(in oklab,var(--accent) 40%,var(--line))}.wbi-card:hover{transform:translateY(-2px)}.wbi-card:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.wbi-selectable{cursor:pointer;position:relative;padding-top:42px}.wbi-root input.wbi-check{position:absolute;left:14px;top:14px;margin:0;padding:0;accent-color:var(--accent)}.wbi-card.wbi-selected{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 9%,var(--surface))}.wbi-selbar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:900;display:flex;gap:8px;align-items:center;background:var(--surface);border:1px solid var(--line);box-shadow:0 10px 34px rgba(0,0,0,.27);border-radius:12px;padding:8px 11px;max-width:94vw;flex-wrap:wrap}.wbi-bulk-actions{display:flex;gap:8px}.wbi-root:has(.wbi-selbar){padding-bottom:84px}
@media(prefers-reduced-motion:reduce){.wbi-card{transition:none}.wbi-card:hover{transform:none}}
.wbi-root{--line:var(--wb-border)}.wbi-svg{display:inline-block;vertical-align:middle;flex:none}.wbi-root h2,.wbi-root h3,.wbi-inline{display:inline-flex;align-items:center;gap:var(--wb-space-sm)}.wbi-metazone .wbi-inline{margin-right:10px}
.wbi-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:var(--wb-radius-sm);transition:background var(--wb-motion),color var(--wb-motion)}.wbi-card{border-radius:var(--wb-radius-card);padding:var(--wb-space-md);gap:var(--wb-space-sm)}.wbi-grid{gap:var(--wb-space-md)}.wbi-icon-only{width:32px;height:32px;min-width:32px;padding:0}.wbi-btn.wbi-icon-text .wbi-btn-label{display:none}.wbi-btn.wbi-icon-text{padding-left:8px;padding-right:8px}.wbi-empty .wbi-svg{display:block;margin:0 auto 14px}.wbi-image{position:relative;min-width:80px;min-height:60px}.wbi-image>.wbi-svg{position:absolute;inset:0;margin:auto}.wbi-image img{position:relative}
.wbi-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.wbi-skeleton{margin:18px 0}.wbi-sk{height:16px;border-radius:var(--wb-radius-sm);background:color-mix(in oklab,currentColor 9%,transparent);animation:wbi-pulse 1.4s ease-in-out infinite}.wbi-sk:nth-child(2){height:48px}.wbi-sk:last-child{width:60%}@keyframes wbi-pulse{50%{opacity:.45}}
.wbi-cfg-group{border-radius:var(--wb-radius-card)!important}.wbi-cfg{gap:var(--wb-space-md)!important}.wbi-cfg-head h2{display:flex;gap:var(--wb-space-sm);align-items:center}
.wbi-tagfilter{position:relative;display:flex;align-items:center;gap:5px;min-width:0}.wbi-tagfilter .wbi-btn.wbi-tagon{border:1px solid var(--accent);color:var(--accent);background:color-mix(in oklab,var(--accent) 12%,transparent)}.wbi-tagmenu{position:absolute;z-index:60;top:calc(100% + 6px);left:0;width:260px;max-width:min(260px,calc(100vw - 40px));max-height:320px;overflow:auto;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--surface);box-shadow:0 10px 34px rgba(0,0,0,.27)}.wbi-tagmenu-head{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted);padding:2px 4px 7px}.wbi-tagsearch{padding:0 0 6px}.wbi-tagsearch input{width:100%;box-sizing:border-box;font-size:12.5px;padding:6px 9px}.wbi-tagsel{border-bottom:1px dashed var(--line);margin-bottom:6px;padding-bottom:5px}.wbi-tagsel-list{display:flex;flex-wrap:wrap;gap:4px;padding:0 2px 2px}.wbi-tagselitem{display:inline-flex;align-items:center;gap:4px;max-width:100%;border:1px solid color-mix(in oklab,var(--accent) 40%,transparent);background:color-mix(in oklab,var(--accent) 10%,transparent);color:var(--accent);border-radius:999px;padding:2px 7px;font-size:11.5px;cursor:pointer;font-family:inherit}.wbi-tagselitem .wbi-tagnm{max-width:150px}.wbi-tagnm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.wbi-tagx{opacity:.7;font-size:12px;line-height:1}.wbi-taglist{max-height:236px;overflow:auto;overscroll-behavior:contain}.wbi-tagopt{display:flex;align-items:center;gap:7px;padding:6px;border-radius:6px;cursor:pointer;font-size:12.5px}.wbi-tagopt:hover{background:color-mix(in oklab,currentColor 7%,transparent)}.wbi-tagopt input{margin:0;accent-color:var(--accent)}.wbi-tagmore{font-size:11px;opacity:.5;text-align:center;padding:6px 0 2px}.wbi-note{color:var(--muted);font-size:12px;padding:6px 4px}.wbi-mini{appearance:none;border:0;background:transparent;color:inherit;border-radius:4px;cursor:pointer;font-size:11.5px;line-height:1;padding:3px 5px;font-family:inherit;opacity:.7}.wbi-mini:hover{opacity:1}
@media(prefers-reduced-motion:reduce){.wbi-root *,.wbi-root *::after{transition:none!important;animation:none!important}.wbi-card:hover{transform:none}}
` + require_stepper().styles.join("\n") + require_staged_dialog().styles.join("\n") + require_filter_checklist_styles().join("\n");
  }
});

// packages/addons/lib/icon-label.cjs
var require_icon_label = __commonJS({
  "packages/addons/lib/icon-label.cjs"(exports2, module2) {
    "use strict";
    var VISUALLY_HIDDEN = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";
    module2.exports = function iconLabel(h2, Icon3, text, options) {
      var opts = options || {};
      var cls = "wb-icon-label" + (opts.short ? " wb-icon-label-short" : "") + (Icon3 ? "" : " wb-icon-label-fallback");
      return h2(
        "span",
        { className: cls, title: typeof text === "string" ? text : void 0 },
        Icon3 ? h2(Icon3, { size: 14, strokeWidth: 2, "aria-hidden": true, focusable: false }) : null,
        h2("span", { className: "wb-icon-label-text" }, text)
      );
    };
    module2.exports.styles = ".wb-icon-label{display:inline-flex;align-items:center;gap:5px;max-width:100%;vertical-align:middle;text-align:start}.wb-icon-label>svg{flex:none}.wb-icon-label>span{min-width:0;overflow-wrap:anywhere}button .wb-icon-label:not(.wb-icon-label-fallback) .wb-icon-label-text{" + VISUALLY_HIDDEN + "}button .wb-icon-label.wb-icon-label-short .wb-icon-label-text{position:static;width:auto;height:auto;margin:0;overflow:visible;clip-path:none;white-space:normal}";
  }
});

// packages/addons/lib/icons.cjs
var require_icons = __commonJS({
  "packages/addons/lib/icons.cjs"(exports2, module2) {
    "use strict";
    var h2 = require("react").createElement;
    function create(prefix, glyphs, options) {
      var opts = options || {};
      var ICONS = Object.assign({}, glyphs);
      function Icon3(props) {
        var C = ICONS[props.name] || (opts.fallback ? ICONS[opts.fallback] : null);
        if (!C) return null;
        var size = typeof opts.sizeOf === "function" ? opts.sizeOf(props) : props.size || 14;
        var cls = prefix + "-svg" + (opts.classNameAppend && props.className ? " " + props.className : "");
        var attrs = {
          size,
          strokeWidth: props.strokeWidth || 2,
          "aria-hidden": "true",
          className: cls
        };
        if (opts.focusable) attrs.focusable = false;
        return h2(C, attrs);
      }
      var set = { ICONS, Icon: Icon3 };
      set.label = function(name, text, options2) {
        return require_icon_label()(h2, function NamedIcon(props) {
          return h2(Icon3, Object.assign({ name }, props));
        }, text, options2);
      };
      if (opts.tabIcon) {
        set.tabIcon = function(name) {
          return function TabIcon() {
            return h2(Icon3, { name, size: 14 });
          };
        };
      }
      return set;
    }
    module2.exports = { create };
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
var toKebabCase;
var init_toKebabCase = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs"() {
    toKebabCase = (string) => string?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function toLucideIconData(iconName, iconNode, aliases = []) {
  if (iconNode == null) {
    throw new Error("[lucide]: iconNode is required when icon name is used");
  }
  return {
    name: toKebabCase(iconName),
    size: 24,
    node: iconNode,
    ...aliases.length > 0 ? { aliases } : {}
  };
}
var init_toLucideIconData = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs"() {
    init_toKebabCase();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var toCamelCase;
var init_toCamelCase = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs"() {
    toCamelCase = (string) => {
      let out = "";
      let upperNext = false;
      for (const ch of string) {
        if (ch === "-" || ch === "_" || ch <= " ") {
          upperNext = out.length > 0;
          continue;
        }
        if (out.length === 0) {
          out += ch.toLowerCase();
        } else {
          out += upperNext ? ch.toUpperCase() : ch;
        }
        upperNext = false;
      }
      return out;
    };
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
var toPascalCase;
var init_toPascalCase = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs"() {
    init_toCamelCase();
    toPascalCase = (string) => {
      const camelCase = toCamelCase(string);
      return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
    };
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var mergeClasses;
var init_mergeClasses = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs"() {
    mergeClasses = (...classes) => classes.filter((className, index, array) => {
      return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
var defaultAttributes;
var init_defaultAttributes = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs"() {
    defaultAttributes = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    };
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function isDefined(value) {
  return value !== null && value !== void 0;
}
function buildLucideIconNode(icon, params = {}) {
  const attributeNames = params.attributeNames ?? {};
  const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
  const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
  const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
  const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
  const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
  const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
  const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
  const calculatedStrokeWidth = params.absoluteStrokeWidth ? Number(params.strokeWidth ?? defaultAttributes["stroke-width"]) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]) : params.strokeWidth ?? defaultAttributes["stroke-width"];
  const attributes = {
    ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
      attrs[getAttributeName(attrName)] = value;
      return attrs;
    }, {}),
    ..."color" in params && params.color && {
      [getAttributeName("stroke")]: params.color
    },
    ..."size" in params && isDefined(params.size) && {
      [getAttributeName("width")]: params.size,
      [getAttributeName("height")]: params.size
    },
    ..."width" in params && isDefined(params.width) && {
      [getAttributeName("width")]: params.width
    },
    ..."height" in params && isDefined(params.height) && {
      [getAttributeName("height")]: params.height
    },
    [getAttributeName("stroke-width")]: calculatedStrokeWidth,
    ...className && {
      [getAttributeName("class")]: className
    },
    [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
    ...params.hasA11yProp === false ? {
      [getAttributeName("aria-hidden")]: "true"
    } : {},
    ..."attributes" in params && params.attributes
  };
  return [
    "svg",
    attributes,
    icon.node.map((child) => {
      const [name, attrs, children] = child;
      const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
      return children ? [name, nextAttrs, children] : [name, nextAttrs];
    })
  ];
}
var init_buildLucideIconNode = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs"() {
    init_defaultAttributes();
    init_mergeClasses();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function buildLucideIconForReact(icon, params = {}) {
  return buildLucideIconNode(icon, {
    ...params,
    attributeNames: {
      ...params.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
var init_buildLucideIconForReact = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs"() {
    init_buildLucideIconNode();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var hasA11yProp;
var init_hasA11yProp = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs"() {
    hasA11yProp = (props) => {
      for (const prop in props) {
        if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
          return true;
        }
      }
      return false;
    };
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/context.mjs
var import_react, LucideContext, useLucideContext;
var init_context = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/context.mjs"() {
    "use strict";
    "use client";
    import_react = require("react");
    LucideContext = (0, import_react.createContext)({});
    useLucideContext = () => (0, import_react.useContext)(LucideContext);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/Icon.mjs
var import_react2, Icon;
var init_Icon = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/Icon.mjs"() {
    "use strict";
    "use client";
    import_react2 = require("react");
    init_mergeClasses();
    init_buildLucideIconForReact();
    init_hasA11yProp();
    init_context();
    Icon = (0, import_react2.forwardRef)(
      ({
        color,
        size,
        width,
        height,
        strokeWidth,
        absoluteStrokeWidth,
        nonScalingStroke,
        className = "",
        children,
        iconNode = [],
        icon = {
          node: iconNode,
          aliases: [],
          size: 24
        },
        ...rest
      }, ref) => {
        const {
          size: contextSize = 24,
          strokeWidth: contextStrokeWidth = 2,
          absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
          nonScalingStroke: contextNonScalingStroke = false,
          color: contextColor = "currentColor",
          className: contextClass = ""
        } = useLucideContext() ?? {};
        const hasAccessibleProp = Boolean(children) || hasA11yProp(rest);
        const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
          color: color ?? contextColor,
          width: width ?? size ?? contextSize,
          height: height ?? size ?? contextSize,
          strokeWidth: strokeWidth ?? contextStrokeWidth,
          absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
          nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
          className: mergeClasses(contextClass, className),
          hasA11yProp: hasAccessibleProp,
          attributes: rest
        });
        return (0, import_react2.createElement)(
          name,
          {
            ref,
            ...svgAttributes
          },
          [
            ...builtIconNode.map(([tag, attrs]) => (0, import_react2.createElement)(tag, attrs)),
            ...Array.isArray(children) ? children : [children]
          ]
        );
      }
    );
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
  const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
  const Component = (0, import_react3.forwardRef)(
    ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
      ref,
      icon: iconData,
      className,
      ...props
    })
  );
  if (iconData.name) {
    Component.displayName = toPascalCase(iconData.name);
  }
  return Component;
}
var import_react3;
var init_createLucideIcon = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs"() {
    import_react3 = require("react");
    init_toLucideIconData();
    init_toPascalCase();
    init_Icon();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/box.mjs
var box_exports = {};
__export(box_exports, {
  __iconData: () => __iconData,
  default: () => Box
});
var __iconData, Box;
var init_box = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/box.mjs"() {
    init_createLucideIcon();
    __iconData = {
      name: "box",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
            key: "hh9hay"
          }
        ],
        ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
        ["path", { d: "M12 22V12", key: "d0xqtd" }]
      ]
    };
    __iconData.node;
    Box = createLucideIcon(__iconData);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs
var plus_exports = {};
__export(plus_exports, {
  __iconData: () => __iconData2,
  default: () => Plus
});
var __iconData2, Plus;
var init_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs"() {
    init_createLucideIcon();
    __iconData2 = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }]
      ]
    };
    __iconData2.node;
    Plus = createLucideIcon(__iconData2);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/minus.mjs
var minus_exports = {};
__export(minus_exports, {
  __iconData: () => __iconData3,
  default: () => Minus
});
var __iconData3, Minus;
var init_minus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/minus.mjs"() {
    init_createLucideIcon();
    __iconData3 = {
      name: "minus",
      size: 24,
      node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
    };
    __iconData3.node;
    Minus = createLucideIcon(__iconData3);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
var search_exports = {};
__export(search_exports, {
  __iconData: () => __iconData4,
  default: () => Search
});
var __iconData4, Search;
var init_search = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs"() {
    init_createLucideIcon();
    __iconData4 = {
      name: "search",
      size: 24,
      node: [
        ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
        ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
      ]
    };
    __iconData4.node;
    Search = createLucideIcon(__iconData4);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
var refresh_cw_exports = {};
__export(refresh_cw_exports, {
  __iconData: () => __iconData5,
  default: () => RefreshCw
});
var __iconData5, RefreshCw;
var init_refresh_cw = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs"() {
    init_createLucideIcon();
    __iconData5 = {
      name: "refresh-cw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }]
      ]
    };
    __iconData5.node;
    RefreshCw = createLucideIcon(__iconData5);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs
var pencil_exports = {};
__export(pencil_exports, {
  __iconData: () => __iconData6,
  default: () => Pencil
});
var __iconData6, Pencil;
var init_pencil = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs"() {
    init_createLucideIcon();
    __iconData6 = {
      name: "pencil",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
            key: "1a8usu"
          }
        ],
        ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
      ]
    };
    __iconData6.node;
    Pencil = createLucideIcon(__iconData6);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData7, Trash;
var init_trash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs"() {
    init_createLucideIcon();
    __iconData7 = {
      name: "trash",
      size: 24,
      node: [
        ["path", { d: "M10 11v6", key: "nco0om" }],
        ["path", { d: "M14 11v6", key: "outv1u" }],
        ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
        ["path", { d: "M3 6h18", key: "d0wm0j" }],
        ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
      ],
      aliases: ["trash-2"]
    };
    __iconData7.node;
    Trash = createLucideIcon(__iconData7);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash-2.mjs
var trash_2_exports = {};
__export(trash_2_exports, {
  default: () => Trash
});
var init_trash_2 = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash-2.mjs"() {
    init_trash();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up-down.mjs
var arrow_up_down_exports = {};
__export(arrow_up_down_exports, {
  __iconData: () => __iconData8,
  default: () => ArrowUpDown
});
var __iconData8, ArrowUpDown;
var init_arrow_up_down = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up-down.mjs"() {
    init_createLucideIcon();
    __iconData8 = {
      name: "arrow-up-down",
      size: 24,
      node: [
        ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
        ["path", { d: "M17 20V4", key: "1ejh1v" }],
        ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
        ["path", { d: "M7 4v16", key: "1glfcx" }]
      ]
    };
    __iconData8.node;
    ArrowUpDown = createLucideIcon(__iconData8);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/image.mjs
var image_exports = {};
__export(image_exports, {
  __iconData: () => __iconData9,
  default: () => Image
});
var __iconData9, Image;
var init_image = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/image.mjs"() {
    init_createLucideIcon();
    __iconData9 = {
      name: "image",
      size: 24,
      node: [
        ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
        ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
        ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
      ]
    };
    __iconData9.node;
    Image = createLucideIcon(__iconData9);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
var clock_exports = {};
__export(clock_exports, {
  __iconData: () => __iconData10,
  default: () => Clock
});
var __iconData10, Clock;
var init_clock = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs"() {
    init_createLucideIcon();
    __iconData10 = {
      name: "clock",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
      ]
    };
    __iconData10.node;
    Clock = createLucideIcon(__iconData10);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tag.mjs
var tag_exports = {};
__export(tag_exports, {
  __iconData: () => __iconData11,
  default: () => Tag
});
var __iconData11, Tag;
var init_tag = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tag.mjs"() {
    init_createLucideIcon();
    __iconData11 = {
      name: "tag",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
            key: "vktsd0"
          }
        ],
        ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
      ]
    };
    __iconData11.node;
    Tag = createLucideIcon(__iconData11);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/package.mjs
var package_exports = {};
__export(package_exports, {
  __iconData: () => __iconData12,
  default: () => Package
});
var __iconData12, Package;
var init_package = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/package.mjs"() {
    init_createLucideIcon();
    __iconData12 = {
      name: "package",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
            key: "1a0edw"
          }
        ],
        ["path", { d: "M12 22V12", key: "d0xqtd" }],
        ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
        ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
      ]
    };
    __iconData12.node;
    Package = createLucideIcon(__iconData12);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chart-column.mjs
var chart_column_exports = {};
__export(chart_column_exports, {
  __iconData: () => __iconData13,
  default: () => ChartColumn
});
var __iconData13, ChartColumn;
var init_chart_column = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chart-column.mjs"() {
    init_createLucideIcon();
    __iconData13 = {
      name: "chart-column",
      size: 24,
      node: [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
        ["path", { d: "M18 17V9", key: "2bz60n" }],
        ["path", { d: "M13 17V5", key: "1frdt8" }],
        ["path", { d: "M8 17v-3", key: "17ska0" }]
      ],
      aliases: ["bar-chart-3"]
    };
    __iconData13.node;
    ChartColumn = createLucideIcon(__iconData13);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs
var list_exports = {};
__export(list_exports, {
  __iconData: () => __iconData14,
  default: () => List
});
var __iconData14, List;
var init_list = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs"() {
    init_createLucideIcon();
    __iconData14 = {
      name: "list",
      size: 24,
      node: [
        ["path", { d: "M3 5h.01", key: "18ugdj" }],
        ["path", { d: "M3 12h.01", key: "nlz23k" }],
        ["path", { d: "M3 19h.01", key: "noohij" }],
        ["path", { d: "M8 5h13", key: "1pao27" }],
        ["path", { d: "M8 12h13", key: "1za7za" }],
        ["path", { d: "M8 19h13", key: "m83p4d" }]
      ]
    };
    __iconData14.node;
    List = createLucideIcon(__iconData14);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs
var settings_exports = {};
__export(settings_exports, {
  __iconData: () => __iconData15,
  default: () => Settings
});
var __iconData15, Settings;
var init_settings = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs"() {
    init_createLucideIcon();
    __iconData15 = {
      name: "settings",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
            key: "1i5ecw"
          }
        ],
        ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
      ]
    };
    __iconData15.node;
    Settings = createLucideIcon(__iconData15);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs
var database_exports = {};
__export(database_exports, {
  __iconData: () => __iconData16,
  default: () => Database
});
var __iconData16, Database;
var init_database = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs"() {
    init_createLucideIcon();
    __iconData16 = {
      name: "database",
      size: 24,
      node: [
        ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
        ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
        ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
      ]
    };
    __iconData16.node;
    Database = createLucideIcon(__iconData16);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/code-xml.mjs
var code_xml_exports = {};
__export(code_xml_exports, {
  __iconData: () => __iconData17,
  default: () => CodeXml
});
var __iconData17, CodeXml;
var init_code_xml = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/code-xml.mjs"() {
    init_createLucideIcon();
    __iconData17 = {
      name: "code-xml",
      size: 24,
      node: [
        ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
        ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
        ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
      ],
      aliases: ["code-2"]
    };
    __iconData17.node;
    CodeXml = createLucideIcon(__iconData17);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/download.mjs
var download_exports = {};
__export(download_exports, {
  __iconData: () => __iconData18,
  default: () => Download
});
var __iconData18, Download;
var init_download = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/download.mjs"() {
    init_createLucideIcon();
    __iconData18 = {
      name: "download",
      size: 24,
      node: [
        ["path", { d: "M12 15V3", key: "m9g1x1" }],
        ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
        ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
      ]
    };
    __iconData18.node;
    Download = createLucideIcon(__iconData18);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/package-open.mjs
var package_open_exports = {};
__export(package_open_exports, {
  __iconData: () => __iconData19,
  default: () => PackageOpen
});
var __iconData19, PackageOpen;
var init_package_open = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/package-open.mjs"() {
    init_createLucideIcon();
    __iconData19 = {
      name: "package-open",
      size: 24,
      node: [
        ["path", { d: "M12 22v-9", key: "x3hkom" }],
        [
          "path",
          {
            d: "M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z",
            key: "2ntwy6"
          }
        ],
        [
          "path",
          {
            d: "M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13",
            key: "1pmm1c"
          }
        ],
        [
          "path",
          {
            d: "M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z",
            key: "12ttoo"
          }
        ]
      ]
    };
    __iconData19.node;
    PackageOpen = createLucideIcon(__iconData19);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/factory.mjs
var factory_exports = {};
__export(factory_exports, {
  __iconData: () => __iconData20,
  default: () => Factory
});
var __iconData20, Factory;
var init_factory = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/factory.mjs"() {
    init_createLucideIcon();
    __iconData20 = {
      name: "factory",
      size: 24,
      node: [
        ["path", { d: "M12 16h.01", key: "1drbdi" }],
        ["path", { d: "M16 16h.01", key: "1f9h7w" }],
        [
          "path",
          {
            d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",
            key: "1iv0i2"
          }
        ],
        ["path", { d: "M8 16h.01", key: "18s6g9" }]
      ]
    };
    __iconData20.node;
    Factory = createLucideIcon(__iconData20);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ruler.mjs
var ruler_exports = {};
__export(ruler_exports, {
  __iconData: () => __iconData21,
  default: () => Ruler
});
var __iconData21, Ruler;
var init_ruler = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ruler.mjs"() {
    init_createLucideIcon();
    __iconData21 = {
      name: "ruler",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
            key: "icamh8"
          }
        ],
        ["path", { d: "m14.5 12.5 2-2", key: "inckbg" }],
        ["path", { d: "m11.5 9.5 2-2", key: "fmmyf7" }],
        ["path", { d: "m8.5 6.5 2-2", key: "vc6u1g" }],
        ["path", { d: "m17.5 15.5 2-2", key: "wo5hmg" }]
      ]
    };
    __iconData21.node;
    Ruler = createLucideIcon(__iconData21);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
var map_pin_exports = {};
__export(map_pin_exports, {
  __iconData: () => __iconData22,
  default: () => MapPin
});
var __iconData22, MapPin;
var init_map_pin = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs"() {
    init_createLucideIcon();
    __iconData22 = {
      name: "map-pin",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
            key: "1r0f0z"
          }
        ],
        ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
      ]
    };
    __iconData22.node;
    MapPin = createLucideIcon(__iconData22);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-check-big.mjs
var __iconData23, SquareCheckBig;
var init_square_check_big = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-check-big.mjs"() {
    init_createLucideIcon();
    __iconData23 = {
      name: "square-check-big",
      size: 24,
      node: [
        [
          "path",
          { d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344", key: "2acyp4" }
        ],
        ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
      ],
      aliases: ["check-square"]
    };
    __iconData23.node;
    SquareCheckBig = createLucideIcon(__iconData23);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check-square.mjs
var check_square_exports = {};
__export(check_square_exports, {
  default: () => SquareCheckBig
});
var init_check_square = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check-square.mjs"() {
    init_square_check_big();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
var x_exports = {};
__export(x_exports, {
  __iconData: () => __iconData24,
  default: () => X
});
var __iconData24, X;
var init_x = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs"() {
    init_createLucideIcon();
    __iconData24 = {
      name: "x",
      size: 24,
      node: [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
      ]
    };
    __iconData24.node;
    X = createLucideIcon(__iconData24);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pilcrow.mjs
var pilcrow_exports = {};
__export(pilcrow_exports, {
  __iconData: () => __iconData25,
  default: () => Pilcrow
});
var __iconData25, Pilcrow;
var init_pilcrow = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pilcrow.mjs"() {
    init_createLucideIcon();
    __iconData25 = {
      name: "pilcrow",
      size: 24,
      node: [
        ["path", { d: "M13 4v16", key: "8vvj80" }],
        ["path", { d: "M17 4v16", key: "7dpous" }],
        ["path", { d: "M19 4H9.5a4.5 4.5 0 0 0 0 9H13", key: "sh4n9v" }]
      ]
    };
    __iconData25.node;
    Pilcrow = createLucideIcon(__iconData25);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/table.mjs
var table_exports = {};
__export(table_exports, {
  __iconData: () => __iconData26,
  default: () => Table
});
var __iconData26, Table;
var init_table = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/table.mjs"() {
    init_createLucideIcon();
    __iconData26 = {
      name: "table",
      size: 24,
      node: [
        ["path", { d: "M12 3v18", key: "108xh3" }],
        ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
        ["path", { d: "M3 9h18", key: "1pudct" }],
        ["path", { d: "M3 15h18", key: "5xshup" }]
      ]
    };
    __iconData26.node;
    Table = createLucideIcon(__iconData26);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
var rotate_ccw_exports = {};
__export(rotate_ccw_exports, {
  __iconData: () => __iconData27,
  default: () => RotateCcw
});
var __iconData27, RotateCcw;
var init_rotate_ccw = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs"() {
    init_createLucideIcon();
    __iconData27 = {
      name: "rotate-ccw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
        ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
      ]
    };
    __iconData27.node;
    RotateCcw = createLucideIcon(__iconData27);
  }
});

// packages/addons/storage/client/ui/icons.cjs
var require_icons2 = __commonJS({
  "packages/addons/storage/client/ui/icons.cjs"(exports2, module2) {
    "use strict";
    var icons2 = require_icons();
    function sizeOf(props) {
      if (props.name === "empty" && props.size === 48) return 48;
      return [11, 14, 16].indexOf(props.size) >= 0 ? props.size : 14;
    }
    var set = icons2.create("wbi", {
      box: (init_box(), __toCommonJS(box_exports)).default,
      plus: (init_plus(), __toCommonJS(plus_exports)).default,
      minus: (init_minus(), __toCommonJS(minus_exports)).default,
      search: (init_search(), __toCommonJS(search_exports)).default,
      refresh: (init_refresh_cw(), __toCommonJS(refresh_cw_exports)).default,
      pencil: (init_pencil(), __toCommonJS(pencil_exports)).default,
      trash: (init_trash_2(), __toCommonJS(trash_2_exports)).default,
      sort: (init_arrow_up_down(), __toCommonJS(arrow_up_down_exports)).default,
      image: (init_image(), __toCommonJS(image_exports)).default,
      clock: (init_clock(), __toCommonJS(clock_exports)).default,
      tag: (init_tag(), __toCommonJS(tag_exports)).default,
      stock: (init_package(), __toCommonJS(package_exports)).default,
      chart: (init_chart_column(), __toCommonJS(chart_column_exports)).default,
      list: (init_list(), __toCommonJS(list_exports)).default,
      settings: (init_settings(), __toCommonJS(settings_exports)).default,
      database: (init_database(), __toCommonJS(database_exports)).default,
      "code-2": (init_code_xml(), __toCommonJS(code_xml_exports)).default,
      download: (init_download(), __toCommonJS(download_exports)).default,
      empty: (init_package_open(), __toCommonJS(package_open_exports)).default,
      brand: (init_factory(), __toCommonJS(factory_exports)).default,
      unit: (init_ruler(), __toCommonJS(ruler_exports)).default,
      location: (init_map_pin(), __toCommonJS(map_pin_exports)).default,
      check: (init_check_square(), __toCommonJS(check_square_exports)).default,
      close: (init_x(), __toCommonJS(x_exports)).default,
      pilcrow: (init_pilcrow(), __toCommonJS(pilcrow_exports)).default,
      table: (init_table(), __toCommonJS(table_exports)).default,
      reset: (init_rotate_ccw(), __toCommonJS(rotate_ccw_exports)).default
    }, { fallback: "box", focusable: true, sizeOf });
    module2.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label };
  }
});

// wb-shared:button
var require_button = __commonJS({
  "wb-shared:button"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Abutton \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "button")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 button\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["button"];
  }
});

// wb-shared:skeleton
var require_skeleton = __commonJS({
  "wb-shared:skeleton"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Askeleton \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "skeleton")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 skeleton\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["skeleton"];
  }
});

// wb-shared:overlay
var require_overlay = __commonJS({
  "wb-shared:overlay"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Aoverlay \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "overlay")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 overlay\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["overlay"];
  }
});

// packages/addons/storage/client/ui/ui.cjs
var require_ui = __commonJS({
  "packages/addons/storage/client/ui/ui.cjs"(exports2, module2) {
    var React = require("react");
    var h2 = React.createElement;
    var Icon3 = require_icons2().Icon;
    function call(api, name, args) {
      return api.call(name, args || {}).then(function(r) {
        if (!r || r.ok !== true) throw new Error(r && r.error || "\u8BF7\u6C42\u5931\u8D25");
        return r.result;
      });
    }
    function tr(lang, zh, en) {
      return lang === "en" ? en : zh;
    }
    var createButton = require_button();
    var createSkeleton = require_skeleton();
    var createOverlay = require_overlay();
    var Button = createButton({ prefix: "wbi", Icon: Icon3 });
    var Skeleton = createSkeleton({
      prefix: "wbi",
      text: function(lang) {
        return tr(lang, "\u8BFB\u53D6\u4E2D\u2026", "Loading\u2026");
      }
    });
    function ErrorBox(props) {
      return props.error ? h2("div", { className: "wbi-error", role: "alert" }, String(props.error.message || props.error)) : null;
    }
    function safeImage(url) {
      try {
        var u = new URL(url);
        return /^(https?:)$/.test(u.protocol) && !u.username && !u.password ? u.href : "";
      } catch (_) {
        return "";
      }
    }
    var Modal = createOverlay({
      tag: "section",
      maskClass: "wbi-mask",
      dialogClass: "wbi-modal",
      ariaLabelOf: function(props) {
        return props.title;
      },
      header: function(props) {
        return h2(
          "header",
          { className: "wbi-row" },
          h2("h2", null, props.title),
          h2("span", { className: "wbi-grow" }),
          h2(Button, { icon: "close", iconOnly: true, onClick: props.onClose, disabled: !props.onClose, "aria-label": "\u5173\u95ED / Close" }, "\xD7")
        );
      }
    });
    module2.exports = { Icon: Icon3, Skeleton, h: h2, call, tr, Button, ErrorBox, Modal, safeImage };
  }
});

// packages/addons/lib/skeleton.cjs
var require_skeleton2 = __commonJS({
  "packages/addons/lib/skeleton.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h2 = React.createElement;
    module2.exports = function createSkeleton(options) {
      var opts = options || {};
      var prefix = opts.prefix;
      var text = opts.text || function(lang) {
        return lang === "en" ? "Loading\u2026" : "\u8BFB\u53D6\u4E2D\u2026";
      };
      return function Skeleton(props) {
        var label = props.label || text(props.lang);
        return h2(
          "div",
          { className: prefix + "-root " + prefix + "-grid " + prefix + "-skeleton", role: "status", "aria-label": label, "aria-busy": true },
          h2("span", { className: prefix + "-sr" }, label),
          [0, 1, 2].map(function(i) {
            return h2(
              "div",
              { key: i, className: prefix + "-card " + prefix + "-skeleton-card", "aria-hidden": true },
              h2("div", { className: prefix + "-sk" }),
              h2("div", { className: prefix + "-sk" }),
              h2("div", { className: prefix + "-sk" })
            );
          })
        );
      };
    };
  }
});

// packages/addons/lib/state-panel.cjs
var require_state_panel = __commonJS({
  "packages/addons/lib/state-panel.cjs"(exports2, module2) {
    "use strict";
    var createSkeleton = require_skeleton2();
    var STYLES = [
      ".wbstate{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:0;padding:32px 20px;text-align:center;color:var(--wb-muted)}",
      ".wbstate-title{font-size:14px;font-weight:600;color:var(--wb-text);line-height:1.4}",
      ".wbstate-desc{max-width:280px;font-size:12.5px;line-height:1.55;overflow-wrap:anywhere}",
      ".wbstate-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:6px}",
      // 动作：视觉 36、命中 40（§7），主操作用强调色填充。
      ".wbstate-act{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid var(--wb-line);background:var(--wb-surface);color:var(--wb-text);font:inherit;font-size:13px;cursor:pointer}",
      ".wbstate-act:hover,.wbstate-act:focus-visible{border-color:var(--wb-border);outline:0;box-shadow:inset 0 0 0 2px var(--wb-accent)}",
      '.wbstate-act[data-primary="1"]{background:var(--wb-accent);border-color:var(--wb-accent);color:var(--wb-card)}',
      // 错误态：标题用危险色，说明保持弱化，避免整屏通红。
      ".wbstate[data-kind=error] .wbstate-title{color:var(--wb-danger)}",
      // 离线/锁定：标题带一个状态点，和顶栏状态点的语义对齐。
      ".wbstate[data-kind=offline] .wbstate-title,.wbstate[data-kind=locked] .wbstate-title{display:inline-flex;align-items:center;gap:6px}",
      ".wbstate-dot{width:8px;height:8px;border-radius:50%;background:var(--wb-warn)}",
      ".wbstate[data-kind=locked] .wbstate-dot{background:var(--wb-muted)}"
    ].join("\n");
    var TEXT = {
      empty: { title: { zh: "\u8FD8\u6CA1\u6709\u5185\u5BB9", en: "Nothing here" }, desc: { zh: "", en: "" }, action: { zh: "\u65B0\u5EFA", en: "Create" } },
      error: { title: { zh: "\u52A0\u8F7D\u5931\u8D25", en: "Couldn't load" }, desc: { zh: "\u7F51\u7EDC\u4F3C\u4E4E\u4E0D\u592A\u7A33\u5B9A\uFF0C\u7A0D\u540E\u518D\u8BD5\u3002", en: "The network looks unstable. Try again." }, action: { zh: "\u91CD\u8BD5", en: "Retry" } },
      offline: { title: { zh: "\u5F53\u524D\u79BB\u7EBF", en: "Offline" }, desc: { zh: "\u6062\u590D\u7F51\u7EDC\u540E\u4F1A\u81EA\u52A8\u7EE7\u7EED\u3002", en: "It will resume when you're back online." }, action: { zh: "\u91CD\u8BD5", en: "Retry" } },
      locked: { title: { zh: "\u5185\u5BB9\u5DF2\u9501\u5B9A", en: "Locked" }, desc: { zh: "\u89E3\u9501\u540E\u624D\u80FD\u67E5\u770B\u3002", en: "Unlock to view." }, action: { zh: "\u89E3\u9501", en: "Unlock" } },
      skeleton: { title: { zh: "\u8BFB\u53D6\u4E2D", en: "Loading" }, desc: { zh: "", en: "" }, action: { zh: "", en: "" } }
    };
    var KINDS = { empty: true, error: true, offline: true, locked: true, skeleton: true };
    var SKELETONS = {};
    function skeletonFor(prefix) {
      var name = prefix || "wbsp";
      if (!SKELETONS[name]) {
        SKELETONS[name] = createSkeleton({
          prefix: name,
          text: function(lang) {
            return lang === "en" ? "Loading\u2026" : "\u8BFB\u53D6\u4E2D\u2026";
          }
        });
      }
      return SKELETONS[name];
    }
    function StatePanel(props) {
      var h2 = props.h;
      var kind = KINDS[props.kind] ? props.kind : "empty";
      var lang = props.lang === "en" ? "en" : "zh";
      var pack = TEXT[kind];
      var title = props.title !== void 0 && props.title !== null ? props.title : pack.title[lang];
      var description = props.description !== void 0 && props.description !== null ? props.description : pack.desc[lang];
      if (kind === "skeleton") {
        var Skeleton = skeletonFor(props.prefix);
        return h2("div", {
          className: "wbstate" + (props.className ? " " + props.className : ""),
          "data-kind": "skeleton",
          role: "status",
          "aria-busy": true,
          "aria-label": props.label || title
        }, h2(Skeleton, { lang, label: props.label || title }));
      }
      var actions = [];
      if (kind === "error" || kind === "offline") {
        var retry = props.onRetry || props.onAction;
        if (typeof retry === "function") {
          actions.push(h2("button", {
            key: "retry",
            type: "button",
            className: "wbstate-act",
            "data-primary": "1",
            onClick: retry
          }, props.retryLabel || pack.action[lang]));
        }
      }
      if (!actions.length) {
        if (props.action) actions.push(props.action);
        else if (typeof props.onAction === "function") {
          actions.push(h2("button", {
            key: "act",
            type: "button",
            className: "wbstate-act",
            "data-primary": "1",
            onClick: props.onAction
          }, props.actionLabel || pack.action[lang]));
        }
      }
      return h2("div", {
        className: "wbstate" + (props.className ? " " + props.className : ""),
        "data-kind": kind,
        role: kind === "error" ? "alert" : "status"
      }, [
        h2(
          "div",
          { className: "wbstate-title", key: "title" },
          kind === "offline" || kind === "locked" ? [h2("span", { className: "wbstate-dot", key: "dot", "aria-hidden": "true" }), title] : title
        ),
        description ? h2("div", { className: "wbstate-desc", key: "desc" }, description) : null,
        actions.length ? h2("div", { className: "wbstate-acts", key: "acts" }, actions) : null,
        props.children || null
      ]);
    }
    module2.exports = {
      styles: STYLES,
      KINDS,
      TEXT,
      skeletonFor,
      StatePanel
    };
  }
});

// wb-shared:stats-charts
var require_stats_charts = __commonJS({
  "wb-shared:stats-charts"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Astats-charts \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "stats-charts")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 stats-charts\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["stats-charts"];
  }
});

// packages/addons/storage/client/stats/parts.cjs
var require_parts = __commonJS({
  "packages/addons/storage/client/stats/parts.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var SP = require_state_panel();
    var chartsLib = require_stats_charts();
    var h2 = ui.h;
    var charts = chartsLib.primitives("wbst", { icons: require_icons2().ICONS, icoSize: 14 });
    function numText(value, lang) {
      if (value === null || value === void 0) return "\u2014";
      try {
        return new Intl.NumberFormat(lang === "en" ? "en-US" : "zh-CN").format(Number(value));
      } catch (error) {
        return String(value);
      }
    }
    function IconButton(props) {
      return h2(
        ui.Button,
        {
          icon: props.icon,
          iconOnly: true,
          className: "wbi-iconbtn",
          "aria-label": props.label,
          title: props.label,
          onClick: props.onClick
        },
        props.label
      );
    }
    function KpiGroup(props) {
      var state = props.store.state;
      var t = state.t;
      var data = state.data || {};
      var items = [
        { key: "total", label: t.total, value: data.total, icon: "box", tone: "" },
        { key: "counted", label: t.countedStock, value: data.countedStock, icon: "stock", tone: "" },
        { key: "low", label: t.lowStock, value: data.lowStock, icon: "stock", tone: Number(data.lowStock) > 0 ? "warn" : "" },
        { key: "tagged", label: t.tagged, value: data.tagged, icon: "tag", tone: "" },
        { key: "images", label: t.withImages, value: data.withImages, icon: "image", tone: "" },
        { key: "brands", label: t.brands, value: data.brands, icon: "brand", tone: "" }
      ];
      if (props.compact) items = items.slice(0, 4);
      return h2(
        "div",
        { className: "wbs-kpis" + (props.columns === 2 ? " is-two" : ""), "data-wbi-kpis": props.columns === 2 ? "2" : "3" },
        items.map(function(item) {
          return h2(charts.Kpi, {
            key: item.key,
            label: item.label,
            value: item.value,
            // 共享 Kpi 的 ico() 只认图标表里的字符串键，别传函数。
            icon: item.icon,
            tone: item.tone,
            lang: state.lang
          });
        })
      );
    }
    function LocationsCard(props) {
      var state = props.store.state;
      var t = state.t;
      var rows = state.data && state.data.locations || [];
      var data = rows.map(function(row, index) {
        return { key: "loc-" + index, label: row.name || props.noLocationText, value: row.count };
      });
      return h2(
        charts.Card,
        { title: t.locations, note: rows.length ? t.over + rows.length : "" },
        data.length ? h2(charts.BarList, { data, lang: state.lang, format: function(v) {
          return numText(v, state.lang);
        } }) : h2("p", { className: "wbs-empty-note" }, t.noLocations)
      );
    }
    function RecentCard(props) {
      var state = props.store.state;
      var t = state.t;
      var rows = state.data && state.data.recent || [];
      return h2(
        charts.Card,
        { title: t.recent },
        rows.length ? h2(
          "ul",
          { className: "wbs-recent" },
          rows.map(function(row) {
            return h2(
              "li",
              { key: String(row.id) },
              h2("span", { className: "wbs-recent-name" }, String(row.name || "")),
              h2("span", { className: "wbs-recent-qty" }, row.stock === "" || row.stock === null || row.stock === void 0 ? "\u2014" : String(row.stock)),
              h2("span", { className: "wbs-recent-time" }, String(row.updateTime || row.createTime || "").slice(5, 16))
            );
          })
        ) : h2("p", { className: "wbs-empty-note" }, t.emptyText)
      );
    }
    function StateBlock(props) {
      var state = props.store.state;
      var t = state.t;
      var kind = props.kind;
      var copy = {
        skeleton: {},
        empty: { title: t.empty, description: t.emptyText },
        error: { title: t.errorTitle, description: t.errorText, actionLabel: t.retry, onAction: props.onRetry },
        offline: { title: t.offlineTitle, description: t.offlineText, actionLabel: t.retry, onAction: props.onRetry }
      }[kind] || {};
      return h2(SP.StatePanel, {
        h: h2,
        lang: state.lang,
        kind,
        prefix: "wbi",
        title: copy.title,
        description: copy.description,
        actionLabel: copy.actionLabel,
        onAction: copy.onAction,
        onRetry: copy.onAction,
        retryLabel: copy.actionLabel,
        className: "wbi-state"
      });
    }
    function ThresholdChip(props) {
      var state = props.store.state;
      var t = state.t;
      var off = !state.threshold;
      return h2(
        "span",
        { className: "wbs-chip", "data-off": off ? "1" : void 0 },
        t.thresholdNote + " " + (off ? t.thresholdOff : String(state.threshold))
      );
    }
    module2.exports = {
      charts,
      IconButton,
      KpiGroup,
      LocationsCard,
      RecentCard,
      StateBlock,
      ThresholdChip,
      numText
    };
  }
});

// wb-shared:panel-host
var require_panel_host = __commonJS({
  "wb-shared:panel-host"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Apanel-host \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "panel-host")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 panel-host\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["panel-host"];
  }
});

// wb-shared:inject-styles
var require_inject_styles = __commonJS({
  "wb-shared:inject-styles"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Ainject-styles \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "inject-styles")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 inject-styles\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["inject-styles"];
  }
});

// packages/addons/storage/client/stats/copy.cjs
var require_copy = __commonJS({
  "packages/addons/storage/client/stats/copy.cjs"(exports2, module2) {
    var TEXT = {
      zh: {
        title: "\u7EDF\u8BA1",
        total: "\u7269\u54C1\u603B\u6570",
        tagged: "\u6709\u6807\u7B7E",
        withImages: "\u6709\u56FE\u7247",
        brands: "\u54C1\u724C\u6570",
        units: "\u5355\u4F4D\u6570",
        lowStock: "\u5E93\u5B58\u504F\u4F4E",
        countedStock: "\u53EF\u8BA1\u6570\u5E93\u5B58",
        locations: "\u4F4D\u7F6E\u5206\u5E03",
        recent: "\u6700\u8FD1\u66F4\u65B0",
        about: "\u7EDF\u8BA1\u53E3\u5F84",
        aboutTitle: "\u7EDF\u8BA1\u53E3\u5F84",
        aboutText: "\u201C\u7269\u54C1\u603B\u6570\u201D\u662F\u7269\u54C1\u6761\u6570\uFF0C\u4E0D\u662F\u6570\u91CF\u5408\u8BA1\uFF1B\u5E93\u5B58\u662F\u6587\u5B57\u5B57\u6BB5\uFF08\u53EF\u80FD\u5199\u6210\u201C1~2\u201D\uFF09\uFF0C\u6240\u4EE5\u4E0D\u5BF9\u5355\u4F4D\u6C42\u548C\u3002\u201C\u5E93\u5B58\u504F\u4F4E\u201D\u53EA\u7EDF\u8BA1\u80FD\u8BFB\u6210\u6574\u6570\u7684\u6570\u91CF\u3001\u4E14\u4F4E\u4E8E\u9608\u503C\u7684\u7269\u54C1\u3002",
        thresholdNote: "\u9608\u503C",
        thresholdOff: "\u672A\u542F\u7528",
        refresh: "\u5237\u65B0",
        empty: "\u8FD8\u6CA1\u6709\u53EF\u7EDF\u8BA1\u7684\u7269\u54C1",
        emptyText: "\u5148\u8BB0\u4E00\u4EF6\u7269\u54C1\uFF0C\u8FD9\u91CC\u624D\u6709\u6570\u5B57\u3002",
        noLocations: "\u8FD8\u6CA1\u6709\u586B\u4F4D\u7F6E\u7684\u7269\u54C1",
        updated: "\u66F4\u65B0",
        over: "\u5171",
        count: "\u4EF6",
        loading: "\u8BFB\u53D6\u4E2D\u2026",
        errorTitle: "\u7EDF\u8BA1\u6CA1\u8BFB\u51FA\u6765",
        errorText: "\u5B58\u50A8\u7684\u7EDF\u8BA1\u63A5\u53E3\u8FD4\u56DE\u5931\u8D25\u3002",
        offlineTitle: "\u6682\u65F6\u79BB\u7EBF",
        offlineText: "\u672C\u5730\u6570\u636E\u6682\u4E0D\u53EF\u7528\uFF0C\u6062\u590D\u540E\u518D\u8BD5\u3002",
        retry: "\u91CD\u8BD5"
      },
      en: {
        title: "Stats",
        total: "Items",
        tagged: "Tagged",
        withImages: "With images",
        brands: "Brands",
        units: "Units",
        lowStock: "Low stock",
        countedStock: "Counted stock",
        locations: "By location",
        recent: "Recently updated",
        about: "Counting rules",
        aboutTitle: "Counting rules",
        aboutText: "\u201CItems\u201D counts records, not quantities. Quantity is free text (it may say \u201C1~2\u201D), so quantities are never summed. \u201CLow stock\u201D only counts items whose quantity parses as an integer below the threshold.",
        thresholdNote: "Threshold",
        thresholdOff: "Off",
        refresh: "Refresh",
        empty: "Nothing to count yet",
        emptyText: "Add an item first; numbers appear here.",
        noLocations: "No items with a location yet",
        updated: "Updated",
        over: "",
        count: "items",
        loading: "Loading\u2026",
        errorTitle: "Stats failed",
        errorText: "The storage stats action returned an error.",
        offlineTitle: "Offline",
        offlineText: "Local data is unavailable right now.",
        retry: "Retry"
      }
    };
    function copyFor(lang) {
      return lang === "en" ? TEXT.en : TEXT.zh;
    }
    module2.exports = { copyFor, TEXT };
  }
});

// wb-shared:config-client
var require_config_client = __commonJS({
  "wb-shared:config-client"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Aconfig-client \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "config-client")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 config-client\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["config-client"];
  }
});

// packages/addons/storage/client/stats/store.cjs
var require_store = __commonJS({
  "packages/addons/storage/client/stats/store.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var copy = require_copy();
    var configClient = require_config_client();
    var DOMAIN = "wb-addon-storage";
    var CFG_FALLBACK = { "ui.lowStockThreshold": 3 };
    var STORES = /* @__PURE__ */ new Map();
    function bucketKey(api) {
      if (!api) return "none";
      if (!api.__wbiStatsKey) {
        try {
          Object.defineProperty(api, "__wbiStatsKey", { value: "api-" + Math.random().toString(36).slice(2), enumerable: false });
        } catch (error) {
          return "shared";
        }
      }
      return api.__wbiStatsKey;
    }
    function createStatsStore(api, props) {
      var lang = (props && props.lang) === "en" ? "en" : "zh";
      var t = copy.copyFor(lang);
      var s = { data: null, loading: false, error: "", offline: false, threshold: 3, lang, t, loaded: false, listeners: [] };
      function notify() {
        s.listeners.slice().forEach(function(fn) {
          fn();
        });
      }
      function subscribe(fn) {
        s.listeners.push(fn);
        return function() {
          var index = s.listeners.indexOf(fn);
          if (index >= 0) s.listeners.splice(index, 1);
        };
      }
      function say(message) {
        s.toast = message;
        notify();
      }
      async function readThreshold() {
        try {
          var values = await configClient.readConfig(api, DOMAIN, CFG_FALLBACK);
          var value = Number(values && values["ui.lowStockThreshold"]);
          s.threshold = Number.isFinite(value) ? value : 3;
        } catch (error) {
          s.threshold = 3;
        }
      }
      async function load() {
        s.loading = true;
        s.error = "";
        s.offline = false;
        notify();
        try {
          var data = await ui.call(api, "storage.stats", {});
          s.data = data;
          s.loaded = true;
          s.threshold = Number(data && data.lowStockThreshold);
          if (!Number.isFinite(s.threshold)) await readThreshold();
        } catch (error) {
          s.offline = !!(error && error.offline);
          s.error = String(error && error.message || t.errorText);
        }
        s.loading = false;
        notify();
      }
      function langMessage(reply, dict) {
        if (reply && reply.error && reply.error.code === "OFFLINE") return dict.offlineText;
        return dict.errorText;
      }
      var store = {
        get state() {
          return s;
        },
        subscribe,
        say,
        notify,
        ensure: function() {
          if (s.started) return;
          s.started = true;
          load();
        },
        load: function() {
          return load();
        }
      };
      return store;
    }
    function useStatsStore(React2, props) {
      var key = bucketKey(props && props.api);
      var ref = React2.useRef(null);
      if (!ref.current) {
        if (!STORES.has(key)) STORES.set(key, createStatsStore(props && props.api, props || {}));
        ref.current = STORES.get(key);
        ref.current.state.lang = (props && props.lang) === "en" ? "en" : "zh";
        ref.current.state.t = copy.copyFor(props && props.lang);
      }
      var store = ref.current;
      var tick = React2.useState(0);
      var setTick = tick[1];
      React2.useEffect(function() {
        return store.subscribe(function() {
          setTick(function(n) {
            return n + 1;
          });
        });
      }, []);
      React2.useEffect(function() {
        store.ensure();
      }, []);
      return { store, t: store.state.t };
    }
    module2.exports = {
      useStatsStore,
      createStatsStore,
      STORES,
      CFG_FALLBACK
    };
  }
});

// packages/addons/storage/client/stats/panels.cjs
var require_panels = __commonJS({
  "packages/addons/storage/client/stats/panels.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var parts = require_parts();
    var h2 = ui.h;
    function AboutScreen(props) {
      var state = props.store.state;
      var t = state.t;
      return h2(
        "div",
        { className: "wbs-panel" },
        h2("p", { className: "wbs-panel-text" }, t.aboutText),
        h2(
          "div",
          { className: "wbs-panel-line" },
          h2("span", { className: "wbi-label" }, t.thresholdNote),
          h2("b", null, state.threshold ? String(state.threshold) : t.thresholdOff)
        ),
        h2(
          "div",
          { className: "wbs-panel-line" },
          h2("span", { className: "wbi-label" }, t.locations),
          h2("b", null, parts.numText((state.data && state.data.locations || []).length, state.lang))
        )
      );
    }
    function openAbout(panels, store) {
      var t = store.state.t;
      panels.push({
        id: "wbs-about",
        kind: "bottom",
        title: t.aboutTitle,
        height: "large",
        render: function(api) {
          return h2(AboutScreen, { store });
        }
      });
    }
    module2.exports = { openAbout, AboutScreen };
  }
});

// packages/addons/storage/client/stats/styles.cjs
var require_styles2 = __commonJS({
  "packages/addons/storage/client/stats/styles.cjs"(exports2, module2) {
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
    module2.exports = { CSS };
  }
});

// packages/addons/storage/client/stats/shell.cjs
var require_shell = __commonJS({
  "packages/addons/storage/client/stats/shell.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var panelHost = require_panel_host();
    var inject = require_inject_styles();
    var chartsLib = require_stats_charts();
    var statePanel = require_state_panel();
    var storeMod = require_store();
    var panels = require_panels();
    var parts = require_parts();
    var styles = require_styles2();
    var h2 = ui.h;
    var STYLE_ID = "wb-addon-storage-stats-css";
    function ensureStyles() {
      if (typeof document === "undefined") return;
      inject({ id: STYLE_ID, css: styles.CSS, addon: "wb-addon-storage" });
      inject({ id: "wbst-charts-css", css: chartsLib.css("wbst", {}), addon: "wb-addon-storage" });
      inject({ id: "wb-addon-storage-state-css", css: statePanel.styles, addon: "wb-addon-storage" });
      inject({ id: "wb-addon-storage-panel-css", css: panelHost.styles, addon: "wb-addon-storage" });
    }
    function StatsScreen(props) {
      ensureStyles();
      var st = storeMod.useStatsStore(React, props);
      var store = st.store;
      var state = store.state;
      var variant = props.variant || "wide";
      var rootAttrs = { className: "wbi-root wbi-stats wbi-stats-" + variant, "data-wb-stats": variant, "data-wbi-variant": variant };
      var panelRef = React.useRef(null);
      if (!panelRef.current) panelRef.current = panelHost.createStore();
      var panelStore = panelRef.current;
      var Layout = props.layout;
      var t = state.t;
      var content;
      if (state.error && !state.loaded) {
        content = h2(parts.StateBlock, { store, kind: state.offline ? "offline" : "error", onRetry: store.load });
      } else if (!state.loaded) {
        content = h2(parts.StateBlock, { store, kind: "skeleton" });
      } else if (!state.data || !state.data.total) {
        content = h2(parts.StateBlock, { store, kind: "empty" });
      } else {
        content = h2(Layout, {
          ctx: {
            h: h2,
            React,
            store,
            t,
            variant,
            onAbout: function() {
              panels.openAbout(panelStore, store);
            },
            onRefresh: store.load
          }
        });
      }
      return h2(
        "div",
        rootAttrs,
        h2(panelHost.PanelHost, { h: h2, React, store: panelStore }, h2("div", { className: "wbi-body" }, content))
      );
    }
    module2.exports = { StatsScreen, ensureStyles, STYLE_ID };
  }
});

// packages/addons/storage/client/views/stats/wide.cjs
var require_wide = __commonJS({
  "packages/addons/storage/client/views/stats/wide.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var parts = require_parts();
    var shell = require_shell();
    var h2 = ui.h;
    function WideLayout(props) {
      var ctx = props.ctx;
      var store = ctx.store;
      var t = ctx.t;
      return h2(
        "div",
        { className: "wbs-wide" },
        h2(
          "div",
          { className: "wbs-topbar" },
          h2("h2", null, t.title),
          h2(parts.ThresholdChip, { store }),
          h2("span", { className: "wbs-grow" }),
          h2(ui.Button, { icon: "code-2", onClick: ctx.onAbout }, t.about),
          h2(ui.Button, { icon: "refresh", onClick: ctx.onRefresh }, t.refresh)
        ),
        h2(parts.KpiGroup, { store, columns: 3 }),
        h2(
          "div",
          { className: "wbs-cols" },
          h2(parts.LocationsCard, { store, noLocationText: t.noLocations }),
          h2(parts.RecentCard, { store })
        )
      );
    }
    function StatsWide2(props) {
      shell.ensureStyles();
      return h2(shell.StatsScreen, Object.assign({}, props, { variant: "wide", layout: WideLayout }));
    }
    module2.exports = { StatsWide: StatsWide2, WideLayout };
  }
});

// packages/addons/storage/client/views/stats/mid.cjs
var require_mid = __commonJS({
  "packages/addons/storage/client/views/stats/mid.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var parts = require_parts();
    var shell = require_shell();
    var h2 = ui.h;
    function MidLayout(props) {
      var ctx = props.ctx;
      var store = ctx.store;
      var t = ctx.t;
      return h2(
        "div",
        { className: "wbs-mid" },
        h2(
          "div",
          { className: "wbs-topbar" },
          h2("h2", null, t.title),
          h2(parts.ThresholdChip, { store }),
          h2("span", { className: "wbs-grow" }),
          h2(parts.IconButton, { icon: "code-2", label: t.about, onClick: ctx.onAbout }),
          h2(parts.IconButton, { icon: "refresh", label: t.refresh, onClick: ctx.onRefresh })
        ),
        h2(parts.KpiGroup, { store, columns: 2 }),
        h2("div", { className: "wbs-cols is-one" }, h2(parts.LocationsCard, { store, noLocationText: t.noLocations })),
        h2("div", { className: "wbs-cols is-one" }, h2(parts.RecentCard, { store }))
      );
    }
    function StatsMid2(props) {
      shell.ensureStyles();
      return h2(shell.StatsScreen, Object.assign({}, props, { variant: "mid", layout: MidLayout }));
    }
    module2.exports = { StatsMid: StatsMid2, MidLayout };
  }
});

// wb-shared:sticky-bar
var require_sticky_bar = __commonJS({
  "wb-shared:sticky-bar"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Asticky-bar \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "sticky-bar")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 sticky-bar\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["sticky-bar"];
  }
});

// packages/addons/storage/client/views/stats/narrow.cjs
var require_narrow = __commonJS({
  "packages/addons/storage/client/views/stats/narrow.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var parts = require_parts();
    var shell = require_shell();
    var SB = require_sticky_bar();
    var h2 = ui.h;
    function NarrowLayout(props) {
      var ctx = props.ctx;
      var store = ctx.store;
      var t = ctx.t;
      return h2(
        "div",
        { className: "wbs-narrow", style: SB.spacerStyle(12) },
        h2(
          "div",
          { className: "wbs-topbar" },
          h2("h2", null, t.title),
          h2(parts.ThresholdChip, { store })
        ),
        h2(parts.KpiGroup, { store, columns: 2, compact: true }),
        h2("div", { className: "wbs-cols is-one" }, h2(parts.LocationsCard, { store, noLocationText: t.noLocations })),
        h2("div", { className: "wbs-cols is-one" }, h2(parts.RecentCard, { store })),
        h2(SB.StickyBar, {
          h: h2,
          React,
          maxVisible: 2,
          actions: [
            { key: "about", label: t.about, primary: true, onClick: ctx.onAbout },
            { key: "refresh", label: t.refresh, onClick: ctx.onRefresh }
          ]
        })
      );
    }
    function StatsNarrow2(props) {
      shell.ensureStyles();
      return h2(shell.StatsScreen, Object.assign({}, props, { variant: "narrow", layout: NarrowLayout }));
    }
    module2.exports = { StatsNarrow: StatsNarrow2, NarrowLayout };
  }
});

// wb-shared:number-field
var require_number_field = __commonJS({
  "wb-shared:number-field"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Anumber-field \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "number-field")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 number-field\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["number-field"];
  }
});

// wb-shared:list-pager
var require_list_pager = __commonJS({
  "wb-shared:list-pager"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Alist-pager \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "list-pager")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 list-pager\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["list-pager"];
  }
});

// packages/addons/lib/highlight.cjs
var require_highlight = __commonJS({
  "packages/addons/lib/highlight.cjs"(exports2, module2) {
    "use strict";
    module2.exports = function(React) {
      var h2 = React.createElement;
      function sourceOf(keyword) {
        var pattern = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return pattern.replace(/[a-zA-Z]/g, function(letter) {
          return "[" + letter.toLowerCase() + letter.toUpperCase() + "]";
        });
      }
      return function createHighlight(prefix) {
        var className = String(prefix || "wb") + "-hit";
        function hit(rawText, rawKeyword) {
          var text = rawText == null ? "" : String(rawText);
          var keyword = rawKeyword == null ? "" : String(rawKeyword);
          if (!keyword) return text;
          var matcher, match, end = 0, parts = [];
          try {
            matcher = new RegExp(sourceOf(keyword), "g");
          } catch (error) {
            return text;
          }
          while (match = matcher.exec(text)) {
            if (match.index > end) parts.push(text.slice(end, match.index));
            parts.push(h2("mark", { className, key: match.index }, match[0]));
            end = match.index + match[0].length;
            if (!match[0]) matcher.lastIndex += 1;
          }
          if (!parts.length) return text;
          if (end < text.length) parts.push(text.slice(end));
          return parts;
        }
        function Highlight(props) {
          return hit(props.text, props.keyword);
        }
        Highlight.hit = hit;
        return Highlight;
      };
    };
  }
});

// packages/addons/storage/client/ui/highlight.cjs
var require_highlight2 = __commonJS({
  "packages/addons/storage/client/ui/highlight.cjs"(exports2, module2) {
    "use strict";
    module2.exports = function(React) {
      return require_highlight()(React)("wbi");
    };
  }
});

// packages/addons/storage/client/records/parts.cjs
var require_parts2 = __commonJS({
  "packages/addons/storage/client/records/parts.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var NF = require_number_field();
    var SP = require_state_panel();
    var ListPager = require_list_pager();
    var Highlight = require_highlight2()(React);
    var h2 = ui.h;
    function SearchInput(props) {
      var store = props.store;
      var state = store.state;
      return h2("input", {
        className: "wbi-search" + (props.className ? " " + props.className : ""),
        type: "search",
        value: state.text,
        placeholder: state.t.searchPh,
        "aria-label": state.t.search,
        onChange: function(event) {
          store.setText(event.target.value);
        },
        onKeyDown: function(event) {
          if (event.key === "Enter") {
            event.preventDefault();
            store.applySearch(state.text);
          } else if (event.key === "Escape" && state.text) {
            event.preventDefault();
            store.setText("");
            store.applySearch("");
          }
        }
      });
    }
    function IconAction(props) {
      return h2(
        ui.Button,
        {
          icon: props.icon,
          iconOnly: true,
          className: "wbi-iconbtn" + (props.className ? " " + props.className : ""),
          "aria-label": props.label,
          title: props.label,
          disabled: props.disabled,
          "data-on": props.on ? "1" : void 0,
          onClick: props.onClick
        },
        props.label
      );
    }
    function Quantity(props) {
      var store = props.store;
      var row = props.row;
      var state = store.state;
      var st = state.t;
      var kind = store.stockState(row).kind;
      var shown = store.displayValue(row);
      var low = store.isLow(row);
      var textOnly = kind === "text";
      var blank = shown === "" && kind === "empty";
      return h2(
        "div",
        {
          className: "wbi-qty" + (props.size ? " is-" + props.size : "") + (textOnly ? " is-text" : ""),
          "data-low": low ? "1" : void 0,
          "data-pending": state.saving[String(row.id)] || hasDraft(state, row) ? "1" : void 0,
          role: "group",
          "aria-label": st.quantity
        },
        h2(IconAction, {
          icon: "minus",
          label: st.minus,
          disabled: textOnly,
          onClick: function() {
            store.bumpStock(row, -1);
          }
        }),
        textOnly ? h2("span", { className: "wbi-qty-text", title: st.stockText }, String(shown)) : h2(NF.NumberField, {
          h: h2,
          lang: state.lang,
          value: blank ? "" : String(shown),
          min: 0,
          integer: true,
          hint: false,
          wide: false,
          className: "wbi-qty-field",
          placeholder: "-",
          ariaLabel: st.quantity,
          onCommit: function(next) {
            store.commitStock(row, next === null ? "" : String(next));
          }
        }),
        h2(IconAction, {
          icon: "plus",
          label: st.plus,
          disabled: textOnly,
          onClick: function() {
            store.bumpStock(row, 1);
          }
        }),
        state.rowErrors[String(row.id)] ? h2("span", { className: "wbi-qty-err", role: "alert" }, state.rowErrors[String(row.id)]) : null
      );
    }
    function hasDraft(state, row) {
      return Object.prototype.hasOwnProperty.call(state.drafts, String(row.id));
    }
    function StateBlock(props) {
      var state = props.store.state;
      var st = state.t;
      var kind = props.kind;
      var copy = {
        empty: { title: st.emptyTitle, description: st.emptyText, actionLabel: st.emptyAction, onAction: props.onCreate },
        filtered: { title: st.filteredTitle, description: st.filteredText, actionLabel: st.clearFilter, onAction: props.onClear },
        error: { title: st.errorTitle, description: st.errorText, actionLabel: st.retry, onAction: props.onRetry },
        offline: { title: st.offlineTitle, description: st.offlineText, actionLabel: st.retry, onAction: props.onRetry },
        locked: { title: st.lockedTitle, description: st.lockedText, actionLabel: st.retry, onAction: props.onRetry }
      }[kind] || {};
      return h2(SP.StatePanel, {
        h: h2,
        lang: state.lang,
        kind: kind === "filtered" ? "empty" : kind,
        prefix: "wbi",
        title: copy.title,
        description: copy.description,
        actionLabel: copy.actionLabel,
        onAction: copy.onAction,
        onRetry: copy.onAction,
        retryLabel: copy.actionLabel,
        className: "wbi-state"
      });
    }
    function Toast(props) {
      var message = props.store.state.toast;
      if (!message) return null;
      return h2("div", { className: "wbi-toast", role: "status", "aria-live": "polite" }, message);
    }
    function DeleteDialog(props) {
      var store = props.store;
      var state = store.state;
      var st = state.t;
      var row = state.confirmRow;
      var bulk = state.confirmBulk;
      if (!row && !bulk) return null;
      var body;
      if (bulk) {
        var names = bulk.map(function(id) {
          var hit = store.row(id);
          return hit ? hit.name || "" : "";
        }).filter(Boolean);
        var shown = names.slice(0, 5).join("\u3001");
        if (names.length > 5) shown += " \u7B49 " + names.length + " \u4EF6";
        body = [
          h2("p", { className: "wbi-dialog-text", key: "t" }, st.bulkDelete + " \xB7 " + names.length + " \u4EF6"),
          h2("p", { className: "wbi-dialog-note", key: "n" }, shown),
          h2("p", { className: "wbi-dialog-note", key: "w" }, st.deleteWarn)
        ];
      } else {
        body = [
          h2("p", { className: "wbi-dialog-text" }, (row.name || "") + (row.location ? " \xB7 " + row.location : "")),
          h2("p", { className: "wbi-dialog-note" }, st.deleteWarn)
        ];
      }
      return h2(
        ui.Modal,
        {
          title: st.confirmDel,
          onClose: function() {
            store.cancelDelete();
          }
        },
        body,
        h2(
          "div",
          { className: "wbi-dialog-foot" },
          h2(
            ui.Button,
            {
              onClick: function() {
                store.cancelDelete();
              }
            },
            st.cancel
          ),
          h2(
            ui.Button,
            {
              kind: "danger",
              disabled: state.deleting,
              onClick: function() {
                if (bulk) store.removeSelected();
                else store.remove(row);
              }
            },
            state.deleting ? st.deleting : bulk ? st.bulkDelete : st.del
          )
        )
      );
    }
    function SelBar(props) {
      var store = props.store;
      var state = store.state;
      var st = state.t;
      return h2(
        "div",
        { className: "wbi-selbar", "data-wbi-selbar": "1" },
        h2("span", { className: "wbi-selbar-count" }, st.selected + " " + state.selIds.length),
        h2("span", { className: "wbi-selbar-hint" }, st.selHint),
        h2("span", { className: "wbi-grow" }),
        h2(
          ui.Button,
          {
            className: "wbi-selbar-btn",
            disabled: state.deleting,
            onClick: function() {
              store.selectAll();
            }
          },
          st.selectAll
        ),
        h2(
          ui.Button,
          {
            className: "wbi-selbar-btn",
            kind: "danger",
            disabled: state.deleting || !state.selIds.length,
            onClick: function() {
              store.askDeleteSelected();
            }
          },
          st.bulkDelete
        ),
        h2(
          ui.Button,
          {
            className: "wbi-selbar-btn",
            disabled: state.deleting,
            onClick: function() {
              store.exitSelect();
            }
          },
          st.exitSelect
        )
      );
    }
    function Pager(props) {
      var store = props.store;
      var state = store.state;
      if (state.pages <= 1) return null;
      return h2(ListPager, {
        h: h2,
        total: state.total,
        pageSize: state.pageSize,
        page: state.page,
        label: state.t.title,
        prevText: state.t.prevPage,
        nextText: state.t.nextPage,
        className: "wbi-pager",
        onChange: function(page) {
          store.load(page, false);
        }
      });
    }
    function FilterSummary(props) {
      var store = props.store;
      var state = store.state;
      var st = state.t;
      if (!state.query && !state.location && !state.tagIds.length) return null;
      var parts = [];
      if (state.location) parts.push(state.location);
      if (state.tagIds.length) parts.push(st.tags + " " + state.tagIds.length);
      return h2(
        "div",
        { className: "wbi-filtsum" },
        h2("span", { className: "wbi-filtsum-label" }, state.query ? "\u201C" + state.query + "\u201D" : ""),
        parts.length ? h2("span", { className: "wbi-filtsum-parts" }, parts.join(" \xB7 ")) : null,
        h2(
          "button",
          {
            type: "button",
            className: "wbi-filtsum-clear",
            onClick: function() {
              store.clearSearch();
            }
          },
          st.clearFilter
        )
      );
    }
    function ItemRow(props) {
      var store = props.store;
      var row = props.row;
      var state = store.state;
      var st = state.t;
      var kind = store.stockState(row).kind;
      var low = store.isLow(row);
      var selMode = !!props.selMode;
      var selected = !!props.selected;
      var pick = function() {
        if (selMode && props.onSelect) props.onSelect(String(row.id));
        else props.onOpen(row);
      };
      var meta = [];
      if (row.location) meta.push(row.location);
      if (row.brand) meta.push(row.brand);
      if (row.unit) meta.push(row.unit);
      if (kind === "text") meta.push(st.stockText);
      return h2(
        "div",
        {
          className: "wbi-item" + (props.className ? " " + props.className : ""),
          "data-low": low ? "1" : void 0,
          "data-sel": selMode && selected ? "1" : void 0,
          "data-id": row.id,
          role: "button",
          tabIndex: 0,
          onClick: pick,
          onContextMenu: props.onLongPress ? function(event) {
            event.preventDefault();
            props.onLongPress(String(row.id));
          } : void 0,
          onKeyDown: function(event) {
            if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
              event.preventDefault();
              pick();
            }
          }
        },
        h2(
          "div",
          { className: "wbi-item-main" },
          h2(
            "div",
            { className: "wbi-item-name" },
            low ? h2("span", { className: "wbi-dot", "aria-hidden": "true" }) : null,
            h2(Highlight, { text: String(row.name || ""), keyword: state.query || "" })
          ),
          meta.length ? h2(
            "div",
            { className: "wbi-item-meta" },
            meta.map(function(text, index) {
              var hit = index < 2 && state.query;
              return h2(
                "span",
                { key: index },
                hit ? h2(Highlight, { text, keyword: state.query }) : text
              );
            })
          ) : null,
          props.extra || null
        ),
        selMode ? h2(
          "div",
          {
            className: "wbi-item-side",
            onClick: function(event) {
              event.stopPropagation();
            },
            onKeyDown: function(event) {
              event.stopPropagation();
            }
          },
          h2("input", {
            className: "wbi-check",
            type: "checkbox",
            checked: selected,
            "aria-label": st.select + "\uFF1A" + String(row.name || ""),
            onChange: function() {
              pick();
            }
          }),
          low ? h2("span", { className: "wbi-low" }, st.lowStock) : null
        ) : h2(
          "div",
          {
            className: "wbi-item-side",
            onClick: function(event) {
              event.stopPropagation();
            },
            onKeyDown: function(event) {
              event.stopPropagation();
            }
          },
          h2(Quantity, { store, row, size: props.size }),
          low ? h2("span", { className: "wbi-low" }, st.lowStock) : null
        )
      );
    }
    module2.exports = {
      SearchInput,
      ItemRow,
      IconAction,
      Quantity,
      StateBlock,
      Toast,
      DeleteDialog,
      SelBar,
      Pager,
      FilterSummary,
      hasDraft
    };
  }
});

// packages/addons/lib/body-mode.cjs
var require_body_mode = __commonJS({
  "packages/addons/lib/body-mode.cjs"(exports2, module2) {
    var KEY = "wb.bodyMode";
    var EVENT = "wb-body-mode";
    var CHOSEN = KEY + ".chosen";
    function normalize(value) {
      return value === "text" ? "text" : "markdown";
    }
    function get() {
      try {
        return normalize(window.localStorage.getItem(KEY));
      } catch (_) {
        return "markdown";
      }
    }
    function set(value) {
      value = normalize(value);
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(KEY, value);
          window.localStorage.setItem(CHOSEN, "1");
        } catch (_) {
        }
        window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
      }
      return value;
    }
    function seedIfUnset(value) {
      if (typeof window === "undefined") return false;
      try {
        if (window.localStorage.getItem(CHOSEN)) return false;
        window.localStorage.setItem(KEY, normalize(value));
        return true;
      } catch (_) {
        return false;
      }
    }
    function useMode(React) {
      var state = React.useState(get());
      React.useEffect(function() {
        if (typeof window === "undefined") return;
        function changed(e) {
          state[1](e.type === EVENT ? normalize(e.detail) : get());
        }
        window.addEventListener(EVENT, changed);
        window.addEventListener("storage", changed);
        state[1](get());
        return function() {
          window.removeEventListener(EVENT, changed);
          window.removeEventListener("storage", changed);
        };
      }, []);
      return state[0];
    }
    module2.exports = { get, set, seedIfUnset, useMode };
  }
});

// packages/addons/storage/client/records/copy.cjs
var require_copy2 = __commonJS({
  "packages/addons/storage/client/records/copy.cjs"(exports2, module2) {
    var TEXT = {
      zh: {
        loading: "\u8BFB\u53D6\u4E2D\u2026",
        title: "\u7269\u54C1",
        count: "\u4EF6\u7269\u54C1",
        emptyTitle: "\u8FD8\u6CA1\u6709\u7269\u54C1",
        emptyText: "\u5148\u8BB0\u4E00\u4EF6\uFF0C\u6570\u91CF\u968F\u65F6\u80FD\u6539\u3002",
        emptyAction: "\u65B0\u589E\u7269\u54C1",
        filteredTitle: "\u6CA1\u6709\u5339\u914D\u7684\u7269\u54C1",
        filteredText: "\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u6E05\u6389\u7B5B\u9009\u518D\u8BD5\u3002",
        clearFilter: "\u6E05\u9664\u7B5B\u9009",
        errorTitle: "\u8BFB\u53D6\u5931\u8D25",
        errorText: "\u7269\u54C1\u5217\u8868\u6CA1\u6709\u52A0\u8F7D\u51FA\u6765\u3002",
        retry: "\u91CD\u8BD5",
        offlineTitle: "\u6682\u65F6\u79BB\u7EBF",
        offlineText: "\u672C\u5730\u6570\u636E\u6682\u4E0D\u53EF\u7528\uFF0C\u6062\u590D\u540E\u518D\u8BD5\u3002",
        lockedTitle: "\u6807\u7B7E\u4E0D\u53EF\u7528",
        lockedText: "\u6807\u7B7E\u63D2\u4EF6\u6CA1\u6709\u542F\u7528\uFF0C\u7B5B\u9009\u91CC\u7684\u6807\u7B7E\u5165\u53E3\u4F1A\u9690\u85CF\u3002",
        search: "\u641C\u7D22",
        refresh: "\u5237\u65B0",
        searchTitle: "\u641C\u7D22\u7269\u54C1",
        searchPlaceholder: "\u540D\u79F0 / \u54C1\u724C / \u4F4D\u7F6E / \u5907\u6CE8",
        searchPh: "\u540D\u79F0 / \u54C1\u724C / \u4F4D\u7F6E / \u5907\u6CE8",
        prevPage: "\u2039 \u4E0A\u4E00\u9875",
        nextPage: "\u4E0B\u4E00\u9875 \u203A",
        apply: "\u641C\u7D22",
        cancel: "\u53D6\u6D88",
        filter: "\u7B5B\u9009",
        filterTitle: "\u7B5B\u9009\u4E0E\u6392\u5E8F",
        location: "\u4F4D\u7F6E",
        allLocations: "\u5168\u90E8\u4F4D\u7F6E",
        noLocation: "\u672A\u586B\u4F4D\u7F6E",
        tags: "\u6807\u7B7E",
        sort: "\u6392\u5E8F",
        sortUpdate: "\u6700\u8FD1\u66F4\u65B0",
        sortCreate: "\u521B\u5EFA\u65F6\u95F4",
        sortName: "\u540D\u79F0",
        sortStock: "\u6570\u91CF",
        sortLocation: "\u4F4D\u7F6E",
        orderDesc: "\u964D\u5E8F",
        orderAsc: "\u5347\u5E8F",
        threshold: "\u4F4E\u5E93\u5B58\u9608\u503C",
        thresholdHint: "\u6570\u91CF\u4F4E\u4E8E\u8BE5\u503C\u65F6\u6807\u4E3A\u504F\u4F4E\uFF1B0 \u8868\u793A\u4E0D\u63D0\u793A",
        done: "\u5B8C\u6210",
        clear: "\u6E05\u7A7A",
        detailTitle: "\u7269\u54C1\u8BE6\u60C5",
        remark: "\u5907\u6CE8",
        images: "\u56FE\u7247",
        noRemark: "\u6CA1\u6709\u5907\u6CE8",
        noImages: "\u6CA1\u6709\u56FE\u7247",
        created: "\u521B\u5EFA",
        updated: "\u66F4\u65B0",
        edit: "\u7F16\u8F91",
        del: "\u5220\u9664",
        plus: "\u589E\u52A0\u6570\u91CF",
        minus: "\u51CF\u5C11\u6570\u91CF",
        quantity: "\u6570\u91CF",
        unitNone: "\u4EF6",
        stockText: "\u6570\u91CF\u586B\u7684\u662F\u6587\u672C\uFF0C\u53BB\u7F16\u8F91\u9875\u6539",
        save: "\u4FDD\u5B58",
        saving: "\u4FDD\u5B58\u4E2D\u2026",
        saved: "\u5DF2\u4FDD\u5B58",
        saveFailed: "\u6CA1\u4FDD\u5B58\u6210\u529F\uFF0C\u5DF2\u6062\u590D\u4E0A\u6B21\u7684\u503C",
        stockEmpty: "\u672A\u8BB0\u6570\u91CF",
        lowStock: "\u504F\u4F4E",
        deleteTitle: "\u5220\u9664\u7269\u54C1",
        deleteText: "\u5220\u9664\u540E\u4E0D\u518D\u51FA\u73B0\u5728\u5217\u8868\u91CC\uFF0C\u6807\u7B7E\u5173\u8054\u4F1A\u4E00\u8D77\u6E05\u7406\u3002",
        deleteImpact: "\u5C06\u5220\u9664",
        confirmDel: "\u786E\u8BA4\u5220\u9664",
        deleting: "\u5220\u9664\u4E2D\u2026",
        deleteWarn: "\u5220\u9664\u540E\u4E0D\u53EF\u5728\u5217\u8868\u91CC\u6062\u590D\u3002",
        newTitle: "\u65B0\u589E\u7269\u54C1",
        editTitle: "\u7F16\u8F91\u7269\u54C1",
        name: "\u540D\u79F0",
        namePh: "\u4F8B\u5982\uFF1A\u4E03\u53F7\u7535\u6C60",
        quantityLabel: "\u6570\u91CF",
        quantityHint: "\u7559\u7A7A\u8868\u793A\u4E0D\u8BB0\u6570\u91CF\uFF1B\u4F4E\u4E8E\u9608\u503C\u4F1A\u6807\u4E3A\u504F\u4F4E",
        locationPh: "\u4F8B\u5982\uFF1A\u4E66\u623F\u62BD\u5C49",
        brand: "\u54C1\u724C",
        unitLabel: "\u5355\u4F4D",
        remarkPh: "\u53EF\u9009\uFF0C\u6700\u591A 10000 \u5B57",
        imagesLabel: "\u56FE\u7247\u94FE\u63A5",
        imagesPh: "\u4E00\u884C\u4E00\u4E2A HTTP(S) \u5730\u5740\uFF0C\u53EF\u9009",
        needName: "\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A",
        create: "\u65B0\u589E",
        more: "\u66F4\u591A",
        settings: "\u8BBE\u7F6E",
        select: "\u9009\u62E9",
        selHint: "\u70B9\u5361\u7247\u52FE\u9009\uFF0C\u957F\u6309\u4E5F\u80FD\u8FDB\u6765",
        selEmpty: "\u5148\u52FE\u9009\u8981\u5220\u7684\u7269\u54C1",
        selectAll: "\u5168\u9009\u672C\u9875",
        selected: "\u5DF2\u9009",
        exitSelect: "\u9000\u51FA\u9009\u62E9",
        bulkDelete: "\u5220\u9664\u6240\u9009",
        locations: "\u4F4D\u7F6E\u5206\u5E03",
        kindLocked: "\u77E5\u9053\u4E86",
        thresholdOff: "\u9608\u503C\u5DF2\u5173\u95ED"
      },
      en: {
        loading: "Loading\u2026",
        title: "Items",
        count: "items",
        emptyTitle: "No items yet",
        emptyText: "Add one; the quantity can change any time.",
        emptyAction: "Add item",
        filteredTitle: "No matching items",
        filteredText: "Try another keyword or clear the filters.",
        clearFilter: "Clear filters",
        errorTitle: "Could not load",
        errorText: "The item list failed to load.",
        retry: "Retry",
        offlineTitle: "Offline",
        offlineText: "Local data is unavailable right now.",
        lockedTitle: "Tags unavailable",
        lockedText: "The tags addon is off, so tag filters are hidden.",
        search: "Search",
        refresh: "Refresh",
        searchTitle: "Search items",
        searchPlaceholder: "Name / brand / location / note",
        searchPh: "Name / brand / location / note",
        prevPage: "\u2039 Prev",
        nextPage: "Next \u203A",
        apply: "Search",
        cancel: "Cancel",
        filter: "Filter",
        filterTitle: "Filter and sort",
        location: "Location",
        allLocations: "All locations",
        noLocation: "No location",
        tags: "Tags",
        sort: "Sort",
        sortUpdate: "Recently updated",
        sortCreate: "Created",
        sortName: "Name",
        sortStock: "Quantity",
        sortLocation: "Location",
        orderDesc: "Desc",
        orderAsc: "Asc",
        threshold: "Low-stock threshold",
        thresholdHint: "Quantities below this are flagged; 0 disables it",
        done: "Done",
        clear: "Clear",
        detailTitle: "Item details",
        remark: "Note",
        images: "Images",
        noRemark: "No note",
        noImages: "No images",
        created: "Created",
        updated: "Updated",
        edit: "Edit",
        del: "Delete",
        plus: "Increase quantity",
        minus: "Decrease quantity",
        quantity: "Quantity",
        unitNone: "pcs",
        stockText: "Quantity is text; edit it in the form",
        save: "Save",
        saving: "Saving\u2026",
        saved: "Saved",
        saveFailed: "Not saved; restored the previous value",
        stockEmpty: "No quantity",
        lowStock: "Low",
        deleteTitle: "Delete item",
        deleteText: "It disappears from the list and tag links are cleaned up.",
        deleteImpact: "Deleting",
        confirmDel: "Delete",
        deleting: "Deleting\u2026",
        deleteWarn: "This cannot be undone from the list.",
        newTitle: "New item",
        editTitle: "Edit item",
        name: "Name",
        namePh: "e.g. AA batteries",
        quantityLabel: "Quantity",
        quantityHint: "Leave blank for no quantity; below the threshold it is flagged",
        locationPh: "e.g. Study drawer",
        brand: "Brand",
        unitLabel: "Unit",
        remarkPh: "Optional, up to 10000 characters",
        imagesLabel: "Image URLs",
        imagesPh: "One HTTP(S) URL per line, optional",
        needName: "Name is required",
        create: "Add",
        more: "More",
        settings: "Settings",
        select: "Select",
        selHint: "Tap a card to pick it; long-press also enters selection",
        selEmpty: "Pick items to delete first",
        selectAll: "Select page",
        selected: "Selected",
        exitSelect: "Exit selection",
        bulkDelete: "Delete selected",
        locations: "Locations",
        kindLocked: "Got it",
        thresholdOff: "Threshold is off"
      }
    };
    function copyFor(lang) {
      return lang === "en" ? TEXT.en : TEXT.zh;
    }
    module2.exports = { copyFor, TEXT };
  }
});

// wb-shared:filter-checklist
var require_filter_checklist = __commonJS({
  "wb-shared:filter-checklist"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Afilter-checklist \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "filter-checklist")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 filter-checklist\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["filter-checklist"];
  }
});

// wb-shared:dropdown-select
var require_dropdown_select = __commonJS({
  "wb-shared:dropdown-select"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Adropdown-select \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "dropdown-select")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 dropdown-select\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["dropdown-select"];
  }
});

// wb-shared:tag-filter
var require_tag_filter = __commonJS({
  "wb-shared:tag-filter"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Atag-filter \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "tag-filter")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 tag-filter\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["tag-filter"];
  }
});

// packages/addons/storage/client/ui/tagfilter.cjs
var require_tagfilter = __commonJS({
  "packages/addons/storage/client/ui/tagfilter.cjs"(exports2, module2) {
    var React = require("react");
    var h2 = React.createElement;
    var ui = require_ui();
    var createTagFilter = require_tag_filter();
    module2.exports = createTagFilter({
      action: "storageTags.search",
      stopPropagation: true,
      classes: { root: "wbi-tagfilter", btn: "wbi-btn", btnOn: "wbi-tagon", menu: "wbi-tagmenu" },
      menuRole: "menu",
      enabled: function(props) {
        return props.enabled !== false;
      },
      // 已选标签可能不在当前页甚至不在当前搜索词里，按 id 补名字。
      names: { action: "storageTags.byIds" },
      text: function(props) {
        var lang = props.lang;
        return {
          label: ui.tr(lang, "\u6807\u7B7E\u7B5B\u9009", "Tag filter"),
          selected: ui.tr(lang, "\u5DF2\u9009", "Selected"),
          all: ui.tr(lang, "\u5168\u90E8\u6807\u7B7E", "All tags"),
          clear: ui.tr(lang, "\u6E05\u7A7A", "Clear"),
          searchPlaceholder: ui.tr(lang, "\u641C\u7D22\u6807\u7B7E\u540D\u79F0", "Search tag names"),
          empty: ui.tr(lang, "\u6682\u65E0\u6807\u7B7E", "No tags yet"),
          noMatch: ui.tr(lang, "\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E", "No matching tags"),
          loading: ui.tr(lang, "\u52A0\u8F7D\u4E2D\u2026", "Loading\u2026"),
          noMore: ui.tr(lang, "\u6CA1\u6709\u66F4\u591A", "No more"),
          remove: ui.tr(lang, "\u79FB\u9664", "Remove")
        };
      },
      icon: function(props, name, size) {
        return h2(ui.Icon, { name, size });
      },
      caret: "\u25BE",
      mapPage: function(out, pageNumber) {
        var pages = out.pages || 0;
        var current = out.current || pageNumber;
        return { rows: out.records || [], total: out.total || 0, page: current, hasMore: current < pages };
      },
      renderSelected: function(ctx) {
        if (!ctx.ids.length) return null;
        return h2(
          "div",
          { className: "wbi-tagsel" },
          h2(
            "div",
            { className: "wbi-tagmenu-head" },
            h2("span", null, ctx.text.selected + " " + ctx.ids.length)
          ),
          h2(
            "div",
            { className: "wbi-tagsel-list" },
            ctx.ids.map(function(id) {
              return h2(
                "button",
                {
                  key: id,
                  type: "button",
                  className: "wbi-tagselitem",
                  title: ctx.text.remove,
                  onClick: function() {
                    ctx.toggle(id);
                  }
                },
                h2("span", { className: "wbi-tagnm" }, ctx.names[String(id)] || "#" + id),
                h2("span", { className: "wbi-tagx" }, "\xD7")
              );
            })
          )
        );
      }
    });
  }
});

// packages/addons/storage/client/records/editor.cjs
var require_editor = __commonJS({
  "packages/addons/storage/client/records/editor.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var NF = require_number_field();
    var SB = require_sticky_bar();
    var TagFilter = require_tagfilter();
    var h2 = ui.h;
    function splitLines(text) {
      return String(text || "").split(/\r?\n/).map(function(line) {
        return line.trim();
      }).filter(Boolean);
    }
    function linesOf(list) {
      return (Array.isArray(list) ? list : []).join("\n");
    }
    function Field(props) {
      return h2(
        "label",
        { className: "wbi-field" },
        h2("span", { className: "wbi-label" }, props.label),
        props.children,
        props.hint ? h2("span", { className: "wbi-hint" }, props.hint) : null
      );
    }
    function Editor(props) {
      var store = props.store;
      var state = store.state;
      var st = state.t;
      var row = props.row || null;
      var lang = state.lang;
      var tagsOn = !!(state.capabilities && state.capabilities.tags);
      var nameS = React.useState(row ? String(row.name || "") : "");
      var stockS = React.useState(row && row.stock != null ? String(row.stock) : "");
      var locationS = React.useState(row ? String(row.location || "") : "");
      var brandS = React.useState(row ? String(row.brand || "") : "");
      var unitS = React.useState(row ? String(row.unit || "") : "");
      var remarkS = React.useState(row ? String(row.remark || "") : "");
      var imagesS = React.useState(row ? linesOf(row.imgList) : "");
      var tagIdsS = React.useState(row && Array.isArray(row.tagIds) ? row.tagIds.slice() : []);
      var errS = React.useState("");
      var busyS = React.useState(false);
      function save() {
        var name = nameS[0].trim();
        if (!name) {
          errS[1](st.needName);
          return;
        }
        if (busyS[0]) return;
        busyS[1](true);
        errS[1]("");
        var values = {
          name,
          stock: stockS[0] === "" ? "" : String(stockS[0]).trim(),
          location: locationS[0].trim(),
          brand: brandS[0].trim(),
          unit: unitS[0].trim(),
          remark: remarkS[0].trim(),
          imgList: splitLines(imagesS[0])
        };
        if (tagsOn && props.withTags !== false) values.tagIds = tagIdsS[0];
        store.saveItem(row ? row.id : null, values).then(function(reply) {
          busyS[1](false);
          if (reply.ok) {
            if (props.close) props.close();
            return;
          }
          errS[1](String(reply.error || st.saveFailed));
        });
      }
      return h2(
        "div",
        { className: "wbi-editor", "data-wbi-editor": props.mode || (row ? "edit" : "create") },
        h2(
          "div",
          { className: "wbi-editor-body" },
          h2(
            Field,
            { label: st.name },
            h2("input", {
              className: "wbi-input",
              type: "text",
              value: nameS[0],
              placeholder: st.namePh,
              "aria-label": st.name,
              onChange: function(event) {
                nameS[1](event.target.value);
                if (errS[0]) errS[1]("");
              }
            })
          ),
          h2(
            Field,
            { label: st.quantityLabel, hint: st.quantityHint },
            h2(NF.NumberField, {
              h: h2,
              lang,
              value: stockS[0],
              min: 0,
              integer: true,
              allowEmpty: true,
              wide: true,
              placeholder: st.stockEmpty,
              ariaLabel: st.quantityLabel,
              onCommit: function(next) {
                stockS[1](next === null ? "" : String(next));
              },
              onDraft: function(raw) {
                stockS[1](String(raw));
              }
            })
          ),
          h2(
            Field,
            { label: st.location },
            h2("input", {
              className: "wbi-input",
              type: "text",
              list: "wbi-location-options",
              value: locationS[0],
              placeholder: st.locationPh,
              "aria-label": st.location,
              onChange: function(event) {
                locationS[1](event.target.value);
              }
            }),
            h2(
              "datalist",
              { id: "wbi-location-options" },
              state.locations.map(function(entry) {
                return entry.name ? h2("option", { key: entry.name, value: entry.name }) : null;
              })
            )
          ),
          h2(
            "div",
            { className: "wbi-pair" },
            h2(
              Field,
              { label: st.brand },
              h2("input", {
                className: "wbi-input",
                type: "text",
                value: brandS[0],
                "aria-label": st.brand,
                onChange: function(event) {
                  brandS[1](event.target.value);
                }
              })
            ),
            h2(
              Field,
              { label: st.unitLabel },
              h2("input", {
                className: "wbi-input",
                type: "text",
                value: unitS[0],
                "aria-label": st.unitLabel,
                onChange: function(event) {
                  unitS[1](event.target.value);
                }
              })
            )
          ),
          h2(
            Field,
            { label: st.remark },
            h2("textarea", {
              className: "wbi-input wbi-textarea",
              rows: 3,
              value: remarkS[0],
              placeholder: st.remarkPh,
              "aria-label": st.remark,
              onChange: function(event) {
                remarkS[1](event.target.value);
              }
            })
          ),
          h2(
            Field,
            { label: st.imagesLabel, hint: st.imagesHint },
            h2("textarea", {
              className: "wbi-input wbi-textarea",
              rows: 2,
              value: imagesS[0],
              "aria-label": st.imagesLabel,
              onChange: function(event) {
                imagesS[1](event.target.value);
              }
            })
          ),
          tagsOn ? h2(
            "div",
            { className: "wbi-field" },
            h2("span", { className: "wbi-label" }, st.tags),
            h2(TagFilter, {
              api: state.api,
              lang,
              ids: tagIdsS[0],
              enabled: true,
              onChange: function(ids) {
                tagIdsS[1](ids);
              }
            })
          ) : null,
          errS[0] ? h2("div", { className: "wbi-error", role: "alert" }, errS[0]) : null
        ),
        h2(SB.Bar, {
          h: h2,
          flow: "inline",
          style: { position: "sticky", bottom: 0 }
        }, h2(
          "div",
          { className: "wbi-editor-foot" },
          h2(
            ui.Button,
            {
              onClick: function() {
                if (props.close) props.close();
              }
            },
            st.cancel
          ),
          h2("span", { className: "wbi-grow" }),
          h2(
            ui.Button,
            {
              kind: "wbi-primary",
              disabled: busyS[0],
              onClick: save
            },
            busyS[0] ? st.saving : st.save
          )
        ))
      );
    }
    module2.exports = { Editor };
  }
});

// wb-shared:markdown
var require_markdown = __commonJS({
  "wb-shared:markdown"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Amarkdown \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "markdown")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 markdown\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["markdown"];
  }
});

// wb-shared:body-toggle
var require_body_toggle = __commonJS({
  "wb-shared:body-toggle"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Abody-toggle \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "body-toggle")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 body-toggle\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["body-toggle"];
  }
});

// wb-shared:body-copy
var require_body_copy = __commonJS({
  "wb-shared:body-copy"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Abody-copy \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "body-copy")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 body-copy\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["body-copy"];
  }
});

// packages/addons/storage/client/records/panels.cjs
var require_panels2 = __commonJS({
  "packages/addons/storage/client/records/panels.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var SB = require_sticky_bar();
    var FC = require_filter_checklist();
    var DS = require_dropdown_select();
    var TagFilter = require_tagfilter();
    var parts = require_parts2();
    var editor = require_editor();
    var bodyLib = require_markdown();
    var BodyMode = require_body_toggle()(React);
    var bodyMode = require_body_mode();
    var Body = bodyLib.createBody(React);
    var bodyCopy = require_body_copy();
    var h2 = ui.h;
    var SORTS = ["update_time", "create_time", "name", "stock", "location"];
    function Header(props) {
      return h2(
        "div",
        { className: "wbi-panel-head" },
        h2("h3", { className: "wbi-panel-title" }, props.title),
        props.note ? h2("span", { className: "wbi-panel-note" }, props.note) : null
      );
    }
    function SortText(t, key) {
      return {
        update_time: t.sortUpdate,
        create_time: t.sortCreate,
        name: t.sortName,
        stock: t.sortStock,
        location: t.sortLocation
      }[key] || key;
    }
    function SearchScreen(props) {
      var store = props.store;
      var state = store.state;
      return h2(
        "div",
        { className: "wbi-panel-body wbi-search-screen" },
        h2(parts.SearchInput, { store, className: "wbi-search-full" }),
        h2("p", { className: "wbi-hint" }, state.t.searchPlaceholder),
        h2(
          SB.Bar,
          { h: h2, flow: "inline", style: { position: "sticky", bottom: 0 } },
          h2(
            "div",
            { className: "wbi-editor-foot" },
            h2(
              ui.Button,
              {
                onClick: function() {
                  store.clearSearch().then(function() {
                    props.close();
                  });
                }
              },
              state.t.clear
            ),
            h2("span", { className: "wbi-grow" }),
            h2(
              ui.Button,
              {
                kind: "wbi-primary",
                onClick: function() {
                  store.applySearch(state.text).then(function() {
                    props.close();
                  });
                }
              },
              state.t.apply
            )
          )
        )
      );
    }
    function FilterScreen(props) {
      var store = props.store;
      var state = store.state;
      var t = state.t;
      var locations = [{ id: "", name: t.allLocations }].concat(
        store.locationOptions().map(function(entry) {
          return { id: entry.name || "__empty", name: entry.name || t.noLocation, count: entry.count };
        })
      );
      var selected = state.location ? [state.location] : [""];
      return h2(
        "div",
        { className: "wbi-panel-body wbi-filter-screen" },
        h2(Header, { title: t.location }),
        h2(FC.FilterChecklist, {
          items: locations,
          selected,
          mode: "single",
          title: t.allLocations,
          selectedText: t.selected,
          clearText: t.clear,
          searchPlaceholder: t.search,
          emptyText: t.emptyTitle,
          noMatchText: t.filteredTitle,
          onPick: function(id) {
            store.setLocation(String(id)).then(function() {
              props.close();
            });
          },
          onToggle: function() {
          }
        }),
        state.capabilities && state.capabilities.tags ? h2(
          "div",
          { className: "wbi-filter-line" },
          h2("span", { className: "wbi-label" }, t.tags),
          h2(TagFilter, {
            api: state.api,
            lang: state.lang,
            ids: state.tagIds,
            enabled: true,
            onChange: function(ids) {
              store.setTagIds(ids);
            }
          })
        ) : null,
        h2(Header, { title: t.sort }),
        h2(
          "div",
          { className: "wbi-sort-list", role: "radiogroup", "aria-label": t.sort },
          SORTS.map(function(key) {
            var on = state.sort === key;
            return h2(
              "button",
              {
                key,
                type: "button",
                role: "radio",
                "aria-checked": on ? "true" : "false",
                className: "wbi-sort-item",
                "data-on": on ? "1" : void 0,
                onClick: function() {
                  store.setSort(key, state.order);
                }
              },
              h2("span", null, SortText(t, key)),
              on ? h2("span", { className: "wbi-sort-dot" }, "\u25CF") : null
            );
          })
        ),
        h2(
          "div",
          { className: "wbi-filter-line" },
          h2(
            "button",
            {
              type: "button",
              className: "wbi-order",
              onClick: function() {
                store.setSort(state.sort, state.order === "asc" ? "desc" : "asc");
              }
            },
            state.order === "asc" ? t.orderAsc + " \u2191" : t.orderDesc + " \u2193"
          )
        ),
        h2(
          SB.Bar,
          { h: h2, flow: "inline" },
          h2(
            "div",
            { className: "wbi-editor-foot" },
            h2(
              ui.Button,
              {
                kind: "wbi-primary",
                onClick: function() {
                  props.close();
                }
              },
              t.done
            )
          )
        )
      );
    }
    function DetailScreen(props) {
      var store = props.store;
      var row = store.row(props.id);
      var state = store.state;
      var t = state.t;
      var remarkMode = React.useState(bodyMode.get());
      var remarkState = remarkMode[0];
      if (!row) {
        return h2("div", { className: "wbi-panel-body" }, h2(parts.StateBlock, { store, kind: "empty" }));
      }
      return h2(
        "div",
        { className: "wbi-panel-body wbi-detail" },
        h2(
          "div",
          { className: "wbi-detail-qty" },
          h2("span", { className: "wbi-label" }, t.quantity),
          h2(parts.Quantity, { store, row, size: "lg" }),
          store.isLow(row) ? h2("span", { className: "wbi-low" }, t.lowStock) : null
        ),
        h2(
          "label",
          { className: "wbi-detail-line" },
          h2("span", { className: "wbi-label" }, t.location),
          h2(
            DS.Select,
            {
              className: "wbi-input",
              value: state.locations.some(function(entry) {
                return entry.name === (row.location || "");
              }) ? row.location || "" : "",
              onChange: function(event) {
                store.saveLocation(row, event.target.value);
              }
            },
            h2("option", { value: "" }, t.noLocation),
            state.locations.map(function(entry) {
              return entry.name ? h2("option", { key: entry.name, value: entry.name }, entry.name) : null;
            })
          )
        ),
        h2(Header, { title: t.remark }),
        row.remark ? h2(
          "div",
          { className: "wbi-detail-remark" },
          h2(BodyMode, { label: t.remark, mode: remarkState, onChange: remarkMode[1], t: bodyCopy[state.lang === "en" ? "en" : "zh"], Icon: ui.Icon }),
          h2(Body, { text: row.remark, mode: remarkState })
        ) : h2("p", { className: "wbi-detail-text" }, t.noRemark),
        h2(Header, { title: t.images }),
        row.imgList && row.imgList.length ? h2(
          "div",
          { className: "wbi-detail-images" },
          row.imgList.map(function(url, index) {
            var safe = ui.safeImage(url);
            return safe ? h2("img", { key: index, src: safe, alt: "", loading: "lazy" }) : h2("span", { key: index, className: "wbi-detail-broken" }, t.noImages);
          })
        ) : h2("p", { className: "wbi-detail-text" }, t.noImages),
        h2(
          "p",
          { className: "wbi-detail-time" },
          t.created + " " + (row.createTime || "\u2014") + " \xB7 " + t.updated + " " + (row.updateTime || "\u2014")
        ),
        h2(
          "div",
          { className: "wbi-detail-foot" },
          h2(
            ui.Button,
            {
              icon: "pencil",
              onClick: function() {
                props.close();
                openEdit(store, row);
              }
            },
            t.edit
          ),
          h2(
            ui.Button,
            {
              icon: "trash",
              className: "wbi-danger",
              onClick: function() {
                props.close();
                store.askDelete(row);
              }
            },
            t.del
          )
        )
      );
    }
    function SettingsScreen(props) {
      var store = props.store;
      var state = store.state;
      var t = state.t;
      var NF = require_number_field();
      return h2(
        "div",
        { className: "wbi-panel-body wbi-settings" },
        h2(
          "div",
          { className: "wbi-field" },
          h2("span", { className: "wbi-label" }, t.threshold),
          h2(NF.NumberField, {
            h: h2,
            lang: state.lang,
            value: String(state.threshold),
            min: 0,
            max: 99,
            integer: true,
            hint: false,
            ariaLabel: t.threshold,
            onCommit: function(next) {
              store.setThreshold(next === null ? 0 : next);
            }
          }),
          h2("span", { className: "wbi-hint" }, t.thresholdHint)
        ),
        h2(Header, { title: t.sort }),
        h2(
          "div",
          { className: "wbi-sort-list", role: "radiogroup", "aria-label": t.sort },
          SORTS.map(function(key) {
            var on = state.sort === key;
            return h2(
              "button",
              {
                key,
                type: "button",
                role: "radio",
                "aria-checked": on ? "true" : "false",
                className: "wbi-sort-item",
                "data-on": on ? "1" : void 0,
                onClick: function() {
                  store.setSort(key, state.order);
                }
              },
              SortText(t, key)
            );
          })
        ),
        h2(
          SB.Bar,
          { h: h2, flow: "inline" },
          h2(
            "div",
            { className: "wbi-editor-foot" },
            h2(
              ui.Button,
              {
                kind: "wbi-primary",
                onClick: function() {
                  props.close();
                }
              },
              t.done
            )
          )
        )
      );
    }
    function stackOf(store) {
      return store.panelStore || store.panels;
    }
    function openSearch(store) {
      stackOf(store).push({
        id: "wbi-search",
        kind: "full",
        title: store.state.t.searchTitle,
        dismissible: true,
        render: function(ctx) {
          return h2(SearchScreen, { store, close: ctx.close });
        }
      });
    }
    function openFilter(store) {
      stackOf(store).push({
        id: "wbi-filter",
        kind: "bottom",
        height: "large",
        title: store.state.t.filterTitle,
        subtitle: store.state.total ? store.state.total + " " + store.state.t.count : void 0,
        render: function(ctx) {
          return h2(FilterScreen, { store, close: ctx.close });
        }
      });
    }
    function openDetail(store, row) {
      if (!row) return;
      stackOf(store).push({
        id: "wbi-detail",
        kind: "bottom",
        height: "large",
        title: row.name || store.state.t.detailTitle,
        subtitle: row.location || void 0,
        dismissible: true,
        render: function(ctx) {
          return h2(DetailScreen, { store, id: row.id, close: ctx.close });
        }
      });
    }
    function openCreate(store) {
      stackOf(store).push({
        id: "wbi-create",
        kind: "full",
        title: store.state.t.newTitle,
        dismissible: true,
        render: function(ctx) {
          return h2(editor.Editor, { store, row: null, mode: "create", close: ctx.close });
        }
      });
    }
    function openEdit(store, row) {
      stackOf(store).push({
        id: "wbi-edit",
        kind: "full",
        title: store.state.t.editTitle,
        dismissible: true,
        render: function(ctx) {
          return h2(editor.Editor, { store, row, mode: "edit", close: ctx.close });
        }
      });
    }
    function openAbout(store) {
      stackOf(store).push({
        id: "wbi-about",
        kind: "bottom",
        title: store.state.t.settings,
        dismissible: true,
        render: function(ctx) {
          return h2(SettingsScreen, { store, close: ctx.close });
        }
      });
    }
    module2.exports = {
      openSearch,
      openFilter,
      openDetail,
      openCreate,
      openEdit,
      openAbout,
      SORTS,
      SortText,
      SearchScreen,
      FilterScreen,
      DetailScreen,
      SettingsScreen
    };
  }
});

// packages/addons/storage/client/records/store.cjs
var require_store2 = __commonJS({
  "packages/addons/storage/client/records/store.cjs"(exports2, module2) {
    var React = require("react");
    var configClient = require_config_client();
    var bodyMode = require_body_mode();
    var panelsMod = require_panel_host();
    var COPY = require_copy2();
    var CFG_FALLBACK = {
      "list.pageSize": 16,
      "list.sortColumn": "update_time",
      "list.sortOrder": "desc",
      "ui.bodyMode": "markdown",
      "ui.confirmDelete": true,
      "ui.lowStockThreshold": 3
    };
    var STORES = /* @__PURE__ */ new Map();
    function bucketKey(api) {
      return api || STORES;
    }
    function numberOr(value, fallback, min) {
      var n = Math.floor(Number(value));
      return isFinite(n) && n >= min ? n : fallback;
    }
    function unwrap(reply) {
      if (reply && typeof reply.ok === "boolean") return reply;
      return { ok: true, result: reply };
    }
    function sameId(a, b) {
      return String(a) === String(b);
    }
    function textStock(row) {
      return row && row.stock !== null && row.stock !== void 0 ? String(row.stock) : "";
    }
    function stockState(row) {
      var raw = textStock(row).trim();
      if (!raw) return { kind: "empty", value: 0, raw };
      if (/^\d+$/.test(raw)) return { kind: "number", value: Number(raw), raw };
      return { kind: "text", value: null, raw };
    }
    function createStore(api, props) {
      var t = COPY.copyFor(props && props.lang);
      var s = {
        api: api || null,
        lang: (props && props.lang) === "en" ? "en" : "zh",
        t,
        cfg: {},
        pageSize: 16,
        threshold: 3,
        confirmDelete: true,
        // 数据
        rows: [],
        total: 0,
        pages: 0,
        page: 1,
        loaded: false,
        loading: true,
        error: "",
        capabilities: { tags: false },
        // 查询
        text: "",
        query: "",
        locations: [],
        location: "",
        tagIds: [],
        sort: "update_time",
        order: "desc",
        // 选中（宽 / 紧凑档的批量操作）
        selMode: false,
        selIds: [],
        confirmBulk: null,
        // 数量就地编辑：草稿 / 保存中 / 行内错误 / 最后确认值 / 待提交值与定时器
        drafts: {},
        saving: {},
        rowErrors: {},
        lastConfirmed: {},
        pending: {},
        timers: {},
        again: {},
        recentWrites: {},
        // 反馈
        toast: "",
        // 删除确认与面板栈
        confirmRow: null,
        deleting: false,
        panels: panelsMod.createStore(),
        started: false,
        ready: false,
        readyPromise: null,
        listeners: [],
        off: null
      };
      function notify() {
        var list = s.listeners.slice();
        for (var i = 0; i < list.length; i += 1) {
          try {
            list[i]();
          } catch (error) {
          }
        }
      }
      function subscribe(fn) {
        s.listeners.push(fn);
        return function() {
          var index = s.listeners.indexOf(fn);
          if (index >= 0) s.listeners.splice(index, 1);
        };
      }
      function say(message) {
        s.toast = String(message || "");
        if (s.toastTimer) clearTimeout(s.toastTimer);
        if (!s.toast) {
          notify();
          return;
        }
        s.toastTimer = setTimeout(function() {
          s.toast = "";
          notify();
        }, 2400);
        notify();
      }
      function call(name, args) {
        if (!api || typeof api.call !== "function") {
          return Promise.resolve({ ok: false, error: t.offlineText, offline: true });
        }
        var result;
        try {
          result = api.call(name, args);
        } catch (error) {
          return Promise.resolve({ ok: false, error: String(error && error.message || error) });
        }
        return Promise.resolve(result).then(unwrap, function(error) {
          return { ok: false, error: String(error && error.message || error) };
        });
      }
      function applyData(data) {
        s.rows = Array.isArray(data.records) ? data.records : [];
        s.total = Number(data.total || 0);
        s.pages = Number(data.pages || 0);
        s.loaded = true;
        s.error = "";
      }
      function load(page, quiet) {
        s.page = Math.max(1, Number(page) || 1);
        if (!s.loaded || !quiet) s.loading = true;
        notify();
        return call("storage.list", {
          pageNumber: s.page,
          pageSize: s.pageSize,
          text: s.query,
          location: s.location || void 0,
          tagIds: s.tagIds,
          sortColumn: s.sort,
          sortOrder: s.order
        }).then(function(reply) {
          s.loading = false;
          if (reply.ok) applyData(reply.result || {});
          else s.error = String(reply.error || t.errorTitle);
          notify();
          return reply;
        });
      }
      function loadCapabilities() {
        return call("storage.capabilities", {}).then(function(reply) {
          if (!reply.ok) return;
          var data = reply.result || {};
          s.capabilities = { tags: !!data.tags };
          notify();
        });
      }
      function loadLocations() {
        return call("storage.stats", {}).then(function(reply) {
          if (!reply.ok) return;
          var data = reply.result || {};
          var list = Array.isArray(data.locations) ? data.locations : [];
          s.locations = list.map(function(entry) {
            return { name: String(entry.name == null ? "" : entry.name), count: Number(entry.count || 0) };
          });
          notify();
        });
      }
      function refresh() {
        return load(s.page, false).then(function(reply) {
          loadLocations();
          return reply;
        });
      }
      function ensure() {
        if (s.started) return s.readyPromise;
        s.started = true;
        s.readyPromise = configClient.readConfig(api, "wb-addon-storage", CFG_FALLBACK).then(function(cfg) {
          s.cfg = cfg || {};
          s.pageSize = numberOr(cfg["list.pageSize"], 16, 1);
          s.threshold = numberOr(cfg["ui.lowStockThreshold"], 3, 0);
          s.confirmDelete = cfg["ui.confirmDelete"] !== false;
          bodyMode.seedIfUnset(cfg["ui.bodyMode"] === "text" ? "text" : "markdown");
          s.sort = typeof cfg["list.sortColumn"] === "string" ? cfg["list.sortColumn"] : "update_time";
          s.order = cfg["list.sortOrder"] === "asc" ? "asc" : "desc";
          s.ready = true;
          notify();
          if (api && typeof api.subscribe === "function") {
            s.off = api.subscribe(function(payload) {
              if (!payload || payload.event !== "storage-changed") return;
              var id = payload.id === void 0 ? "" : String(payload.id);
              if (id && s.recentWrites[id] && Date.now() - s.recentWrites[id] < 2e3) return;
              if (hasPending()) return;
              refresh();
            });
          }
          return load(1, true).then(function() {
            loadLocations();
            loadCapabilities();
          });
        });
        return s.readyPromise;
      }
      function dispose() {
        if (typeof s.off === "function") s.off();
        if (s.toastTimer) clearTimeout(s.toastTimer);
        Object.keys(s.timers).forEach(function(id) {
          clearTimeout(s.timers[id]);
        });
      }
      function setText(value) {
        s.text = String(value == null ? "" : value);
        notify();
      }
      function applySearch(value) {
        s.query = String(value == null ? s.text : value).trim();
        s.text = s.query;
        return load(1, false);
      }
      function clearSearch() {
        s.text = "";
        s.query = "";
        s.location = "";
        s.tagIds = [];
        return load(1, false).then(function(reply) {
          loadLocations();
          return reply;
        });
      }
      function setLocation(name) {
        var next = String(name == null ? "" : name);
        s.location = next === "__none" ? "__empty" : next;
        return load(1, false);
      }
      function setTagIds(ids) {
        s.tagIds = Array.isArray(ids) ? ids.slice() : [];
        return load(1, false);
      }
      function setSort(column, order) {
        var allowed = ["name", "brand", "stock", "location", "create_time", "update_time"];
        s.sort = allowed.indexOf(column) >= 0 ? column : "update_time";
        s.order = order === "asc" ? "asc" : "desc";
        return load(1, false);
      }
      function setThreshold(value) {
        var next = numberOr(value, 3, 0);
        if (next === s.threshold) return Promise.resolve(true);
        var previous = s.threshold;
        s.threshold = next;
        notify();
        return configClient.writeConfig(api, "wb-addon-storage", { "ui.lowStockThreshold": next }).then(
          function() {
            say(t.saved);
            return true;
          },
          function(error) {
            s.threshold = previous;
            notify();
            say(String(error && error.message || t.saveFailed));
            return false;
          }
        );
      }
      function locationOptions() {
        return s.locations.slice();
      }
      function enterSelect() {
        s.selMode = true;
        s.selIds = [];
        notify();
      }
      function exitSelect() {
        s.selMode = false;
        s.selIds = [];
        notify();
      }
      function selectAll() {
        s.selIds = s.rows.map(function(row) {
          return String(row.id);
        });
        notify();
      }
      function toggleSelect(id, shift) {
        var key = String(id);
        var at = s.selIds.indexOf(key);
        var next = s.selIds.slice();
        if (at >= 0) next.splice(at, 1);
        else if (shift && s.lastSelId) {
          var a = s.rows.findIndex(function(row) {
            return sameId(row.id, s.lastSelId);
          });
          var b = s.rows.findIndex(function(row) {
            return sameId(row.id, key);
          });
          if (a >= 0 && b >= 0) {
            var from = Math.min(a, b);
            var to = Math.max(a, b);
            next = s.rows.slice(from, to + 1).map(function(row) {
              return String(row.id);
            });
          } else next.push(key);
        } else next.push(key);
        s.selIds = next;
        s.lastSelId = key;
        notify();
      }
      function isLow(row) {
        var state = stockState(row);
        return s.threshold > 0 && state.kind === "number" && state.value < s.threshold;
      }
      function displayValue(row) {
        var key = String(row.id);
        if (Object.prototype.hasOwnProperty.call(s.drafts, key)) return s.drafts[key];
        return textStock(row);
      }
      function hasPending() {
        return Object.keys(s.pending).length > 0 || Object.keys(s.timers).length > 0;
      }
      function updateRow(id, patch) {
        s.rows = s.rows.map(function(row) {
          if (!sameId(row.id, id)) return row;
          var next = Object.assign({}, row);
          Object.keys(patch).forEach(function(key) {
            next[key] = patch[key];
          });
          return next;
        });
      }
      function flush(row) {
        var id = String(row.id);
        if (!Object.prototype.hasOwnProperty.call(s.pending, id)) return Promise.resolve();
        if (s.saving[id]) {
          s.again[id] = true;
          return Promise.resolve();
        }
        var value = s.pending[id];
        delete s.pending[id];
        s.saving[id] = true;
        delete s.rowErrors[id];
        notify();
        recentWritesOf(id);
        return call("storage.update", { id, stock: value }).then(function(reply) {
          s.saving[id] = false;
          if (reply.ok) {
            var saved = reply.result && reply.result.storage ? textStock(reply.result.storage) : value;
            s.lastConfirmed[id] = saved;
            updateRow(id, { stock: saved });
            if (s.drafts[id] === value) delete s.drafts[id];
            say(t.saved);
          } else {
            s.rowErrors[id] = String(reply.error || t.saveFailed);
            var previous = Object.prototype.hasOwnProperty.call(s.lastConfirmed, id) ? s.lastConfirmed[id] : textStock(row);
            updateRow(id, { stock: previous });
            delete s.drafts[id];
            delete s.pending[id];
            notify();
          }
          if (s.again[id]) {
            delete s.again[id];
            return flush(row);
          }
          return void 0;
        });
      }
      function recentWritesOf(id) {
        s.recentWrites[id] = Date.now();
      }
      function schedule(row, value, delay) {
        var id = String(row.id);
        s.pending[id] = String(value);
        if (s.timers[id]) clearTimeout(s.timers[id]);
        if (delay > 0) {
          s.timers[id] = setTimeout(function() {
            delete s.timers[id];
            flush(row);
          }, delay);
        } else {
          delete s.timers[id];
          return flush(row);
        }
        notify();
        return Promise.resolve();
      }
      function bumpStock(row, delta) {
        var state = stockState(row);
        if (state.kind === "text") return Promise.resolve(false);
        var key = String(row.id);
        var base = Object.prototype.hasOwnProperty.call(s.drafts, key) ? Number(s.drafts[key]) : state.value;
        var next = Math.max(0, Math.round(base + Number(delta || 0)));
        s.drafts[key] = String(next);
        delete s.rowErrors[key];
        return schedule(row, String(next), 250);
      }
      function commitStock(row, value) {
        var key = String(row.id);
        if (value === null || value === void 0 || value === "") {
          s.drafts[key] = "";
          return schedule(row, "", 0);
        }
        var n = Math.max(0, Math.round(Number(value)));
        if (!isFinite(n)) return Promise.resolve(false);
        s.drafts[key] = String(n);
        delete s.rowErrors[key];
        return schedule(row, String(n), 0);
      }
      function saveLocation(row, name) {
        var value = String(name == null ? "" : name).trim();
        var previous = row.location || "";
        if (value === String(previous)) return Promise.resolve(true);
        updateRow(row.id, { location: value });
        notify();
        recentWritesOf(String(row.id));
        return call("storage.update", { id: String(row.id), location: value }).then(function(reply) {
          if (reply.ok) {
            say(t.saved);
            return true;
          }
          updateRow(row.id, { location: previous });
          say(String(reply.error || t.saveFailed));
          return false;
        });
      }
      function askDelete(row) {
        if (!row) return;
        if (!s.confirmDelete) return remove(row);
        s.confirmRow = row;
        notify();
        return Promise.resolve(true);
      }
      function cancelDelete() {
        s.confirmRow = null;
        s.confirmBulk = null;
        s.deleting = false;
        notify();
      }
      function remove(row) {
        var id = String(row.id);
        s.deleting = true;
        notify();
        return call("storage.delete", { id }).then(function(reply) {
          s.deleting = false;
          s.confirmRow = null;
          if (reply.ok) {
            s.rows = s.rows.filter(function(item) {
              return !sameId(item.id, id);
            });
            s.total = Math.max(0, s.total - 1);
            say(t.del + "\uFF1A" + (row.name || ""));
            notify();
            if (!s.rows.length && s.page > 1) load(s.page - 1, true);
            return true;
          }
          say(String(reply.error || t.saveFailed));
          notify();
          return false;
        });
      }
      function askDeleteSelected() {
        if (!s.selIds.length) {
          say(t.selEmpty);
          return Promise.resolve(false);
        }
        if (!s.confirmDelete) return removeSelected();
        s.confirmBulk = s.selIds.slice();
        notify();
        return Promise.resolve(true);
      }
      function removeSelected() {
        var ids = s.selIds.slice();
        if (!ids.length) return Promise.resolve(false);
        s.deleting = true;
        notify();
        return call("storage.bulkDelete", { ids }).then(function(reply) {
          s.deleting = false;
          s.confirmBulk = null;
          if (reply.ok) {
            s.selMode = false;
            s.selIds = [];
            say(t.saved);
            refresh();
            return true;
          }
          say(String(reply.error || t.saveFailed));
          notify();
          return false;
        });
      }
      function saveItem(id, values) {
        var payload = Object.assign({}, values);
        var name = "storage.create";
        if (id !== null && id !== void 0) {
          name = "storage.update";
          payload.id = String(id);
        }
        return call(name, payload).then(function(reply) {
          if (!reply.ok) {
            say(String(reply.error || t.saveFailed));
            return { ok: false, error: String(reply.error || t.saveFailed) };
          }
          say(id === null || id === void 0 ? t.create : t.saved);
          if (id === null || id === void 0) load(1, false);
          else refresh();
          return { ok: true, result: reply.result };
        });
      }
      function panels() {
        return panelsApi;
      }
      var pub = null;
      var panelsApi = {
        openSearch: function() {
          require_panels2().openSearch(pub);
        },
        openFilter: function() {
          require_panels2().openFilter(pub);
        },
        openDetail: function(row) {
          require_panels2().openDetail(pub, row);
        },
        openCreate: function() {
          require_panels2().openCreate(pub);
        },
        openEdit: function(row) {
          require_panels2().openEdit(pub, row);
        },
        openAbout: function() {
          require_panels2().openAbout(pub);
        },
        close: function() {
          s.panels.pop();
        }
      };
      pub = {
        get state() {
          return s;
        },
        row: function(id) {
          return s.rows.filter(function(item) {
            return sameId(item.id, id);
          })[0] || null;
        },
        subscribe,
        ensure,
        dispose,
        refresh,
        load,
        setText,
        applySearch,
        clearSearch,
        setLocation,
        setTagIds,
        setSort,
        setThreshold,
        locationOptions,
        enterSelect,
        exitSelect,
        selectAll,
        toggleSelect,
        isLow,
        stockState,
        displayValue,
        bumpStock,
        commitStock,
        saveLocation,
        askDelete,
        askDeleteSelected,
        cancelDelete,
        remove,
        removeSelected,
        saveItem,
        call,
        panels: panelsApi,
        panelStore: s.panels,
        toast: function(message) {
          say(message);
        },
        hasPending
      };
      return pub;
    }
    function useRecordsStore(React2, props) {
      var key = bucketKey(props && props.api);
      var ref = React2.useRef(null);
      if (!ref.current) {
        if (!STORES.has(key)) STORES.set(key, createStore(props && props.api, props || {}));
        ref.current = STORES.get(key);
        ref.current.state.lang = (props && props.lang) === "en" ? "en" : "zh";
        ref.current.state.t = COPY.copyFor(props && props.lang);
      }
      var store = ref.current;
      var tick = React2.useState(0);
      var setTick = tick[1];
      React2.useEffect(function() {
        return store.subscribe(function() {
          setTick(function(n) {
            return n + 1;
          });
        });
      }, []);
      React2.useEffect(function() {
        store.ensure();
      }, []);
      return { store, ready: store.state.ready, t: store.state.t };
    }
    module2.exports = {
      useRecordsStore,
      createStore,
      stockState,
      textStock,
      CFG_FALLBACK,
      STORES
    };
  }
});

// packages/addons/storage/client/records/styles.cjs
var require_styles3 = __commonJS({
  "packages/addons/storage/client/records/styles.cjs"(exports2, module2) {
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
/* \u6570\u91CF\u6B65\u8FDB\u5668\uFF1A\u7EC4\u5185\u4E09\u9879\uFF0C\u6570\u5B57\u53EF\u70B9\u53EF\u8F93\u5165\uFF0C\u547D\u4E2D\u9AD8\u5EA6 \u226540\u3002 */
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
/* \u7269\u54C1\u884C\uFF1A\u540D\u79F0 + meta \u5728\u5DE6\uFF0C\u6570\u91CF\u5728\u53F3\uFF0C\u70B9\u6574\u884C\u8FDB\u8BE6\u60C5\u3002 */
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
/* \u7D27\u51D1\u8868\uFF1A760\u2013899 \u6BB5\u3002\u540D\u79F0/\u4F4D\u7F6E/\u6570\u91CF/\u9608\u503C\u56DB\u5217\uFF0C\u8868\u5934\u5438\u9876\u3002 */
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
/* \u5BBD\u6863\uFF1A\u8868\u683C + \u53F3\u4FA7\u8BE6\u60C5\u4FA7\u680F\uFF08\u4FA7\u680F\u7531\u5BBD\u6863\u58F3\u81EA\u5DF1\u6446\uFF09\u3002 */
.wbi-wide-split{display:flex;gap:14px;min-width:0;align-items:flex-start}
.wbi-wide-grid{flex:1;min-width:0}
.wbi-side{width:300px;flex:none;border:1px solid var(--wb-line);border-radius:12px;background:var(--wb-card);padding:14px;display:flex;flex-direction:column;gap:10px;align-self:stretch}
.wbi-side h3{font-size:15px;margin:0;overflow-wrap:anywhere}
.wbi-side-empty{padding:30px 12px;text-align:center;color:var(--wb-muted);font-size:12px;border:1px dashed var(--wb-line);border-radius:10px}
.wbi-side-row{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:var(--wb-muted);min-width:0}
.wbi-side-row b{color:var(--wb-text,inherit);font-weight:600;overflow-wrap:anywhere;text-align:right;min-width:0}
/* \u5206\u9875\u3001\u63D0\u793A\u3001\u6574\u5C4F\u72B6\u6001\u3001\u5220\u9664\u786E\u8BA4 */
.wbi-pager{margin:2px 0;padding-top:8px}
.wbi-toast{position:fixed;left:50%;bottom:calc(16px + var(--wb-safe-bottom,0px) + var(--wb-kb,0px));transform:translateX(-50%);z-index:900;max-width:calc(100vw - 32px);padding:8px 14px;border-radius:999px;background:var(--wb-card);color:inherit;border:1px solid var(--wb-border);box-shadow:0 8px 24px color-mix(in oklab,var(--wb-text,currentColor) 18%,transparent);font-size:12.5px;overflow-wrap:anywhere;text-align:center}
.wbi-state{padding:8px 0}
.wbi-loading{padding:40px 0;text-align:center;color:var(--wb-muted)}
.wbi-dialog-text{margin:6px 0;font-weight:600;overflow-wrap:anywhere}
.wbi-dialog-note{margin:6px 0 0;color:var(--wb-muted);font-size:12px;line-height:1.55}
.wbi-dialog-foot{display:flex;justify-content:flex-end;gap:8px;margin-top:16px}
/* \u8BE6\u60C5\u9762\u677F\uFF1A\u53EA\u505A\u8865\u5145\uFF0C\u6570\u91CF\u4ECD\u53EF\u6539\u3002 */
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
/* \u7B5B\u9009 / \u6392\u5E8F / \u8BBE\u7F6E\u9762\u677F */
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
/* \u65B0\u589E / \u7F16\u8F91\uFF1A\u6574\u5C4F\u4E00\u5C4F\u586B\u5B8C\uFF0C\u5E95\u6761\u4FDD\u5B58\u3002 */
.wbi-editor{display:flex;flex-direction:column;min-height:100%;min-width:0}
.wbi-editor-body{display:flex;flex-direction:column;gap:12px;padding:2px 14px 16px;min-width:0}
.wbi-field{display:flex;flex-direction:column;gap:5px;min-width:0}
.wbi-input{width:100%;height:42px;padding:0 10px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface);color:inherit;font:inherit;font-size:15px}
.wbi-textarea{height:auto;min-height:64px;padding:8px 10px;resize:vertical;line-height:1.5;font-size:14px}
.wbi-pair{display:flex;gap:10px;min-width:0}
.wbi-pair>*{flex:1;min-width:0}
.wbi-editor-foot{display:flex;align-items:center;gap:8px;min-width:0;width:100%}
.wbi-grow{flex:1;min-width:0}
/* \u5E95\u90E8\u5B89\u5168\u533A\uFF1A\u5185\u5BB9\u5C3E\u90E8\u7559\u51FA\u5E95\u6761\u9AD8\u5EA6\uFF0C\u907F\u514D\u6700\u540E\u4E00\u884C\u88AB\u6321\u4F4F\u3002 */
.wbi-records{--wbi-bottom-pad:12px;padding-bottom:calc(var(--wbi-bottom-pad) + var(--wb-safe-bottom,0px))}
/* \u6863\u4F4D\u4E13\u5C5E\u7684\u50CF\u7D20\u7EC6\u8282\uFF1A\u53EA\u6539\u5B57\u53F7/\u95F4\u8DDD/\u89E6\u63A7\u5C3A\u5BF8\uFF0C\u4E0D\u6539\u7ED3\u6784\u3002 */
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

/* \u9009\u62E9\u6A21\u5F0F\uFF1A\u52FE\u9009\u4EE3\u66FF\u6253\u5F00\uFF0C\u957F\u6309\u540C\u6837\u80FD\u8FDB\u6765\uFF1B\u9009\u4E2D\u884C\u63CF\u8FB9\u63D0\u793A\u3002 */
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
    module2.exports = { CSS };
  }
});

// packages/addons/lib/body-styles.cjs
var require_body_styles = __commonJS({
  "packages/addons/lib/body-styles.cjs"(exports2, module2) {
    module2.exports = `
.wb-body-label{float:left;position:relative;z-index:1;margin:1px 6px 0 0;padding:1px 4px;border-radius:4px;font-size:11px;font-weight:600;letter-spacing:.06em;line-height:1.6;color:color-mix(in srgb,var(--dsw-alias-brand-primary) 56%,var(--wb-text));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--wb-card));white-space:nowrap}
.wb-body-label.wb-review-label{color:color-mix(in srgb,var(--wb-ok) 58%,var(--wb-text));background:color-mix(in srgb,var(--wb-ok) 10%,var(--wb-card))}
.wb-markdown{white-space:normal;min-width:0;overflow-wrap:anywhere}.wb-markdown:after{content:'';display:table;clear:both}
.wb-markdown p{margin:0 0 6px;white-space:pre-wrap}.wb-markdown>:last-child{margin-bottom:0}
.wb-markdown h1,.wb-markdown h2,.wb-markdown h3,.wb-markdown h4,.wb-markdown h5,.wb-markdown h6{margin:6px 0;font-weight:650;line-height:1.6}
.wb-markdown>:first-child{margin-top:0}.wb-markdown h1{font-size:16px}.wb-markdown h2{font-size:15px}.wb-markdown h3{font-size:14px}.wb-markdown h4,.wb-markdown h5,.wb-markdown h6{font-size:13px}
.wb-markdown ul,.wb-markdown ol{margin:4px 0;padding-left:24px;display:flow-root}.wb-markdown li{margin:1px 0}
.wb-markdown blockquote{border-left:2px solid currentColor;padding-left:9px;margin:4px 0;display:flow-root}
.wb-markdown pre{white-space:pre-wrap;overflow-wrap:anywhere;padding:8px;border-radius:6px;background:color-mix(in srgb,currentColor 7%,transparent);display:flow-root;margin:5px 0}
.wb-markdown code,.wb-body-text{font-family:ui-monospace,SFMono-Regular,Menlo,monospace}.wb-markdown code{background:color-mix(in srgb,currentColor 7%,transparent);border-radius:3px;padding:1px 3px}.wb-markdown pre code{padding:0;background:none}
.wb-markdown a{color:inherit;text-decoration:underline}.wb-markdown hr{border:0;border-top:1px solid currentColor;opacity:.3;clear:both}
.wb-body-text{white-space:pre-wrap;overflow-wrap:anywhere}.wb-body-text:after{content:'';display:table;clear:both}
.wb-body-section{min-width:0;overflow-anchor:none}
.wb-body-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;padding-left:12px;min-height:24px}
.wb-body-heading .wb-body-label{float:none;margin:0;padding:0;border-radius:0;background:none;color:inherit;font-size:11.5px;font-weight:600;letter-spacing:.06em;opacity:.72}
.wb-body-toggle{display:inline-flex;align-items:center;justify-content:center;flex:none;width:24px;height:24px;border:0;background:transparent;color:inherit;padding:0;border-radius:4px;cursor:pointer;opacity:.7}
.wb-body-toggle:hover{opacity:1;background:color-mix(in srgb,currentColor 5%,transparent)}
.wb-body-toggle:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.wb-body-toggle-icon{display:flex;animation:wb-body-icon-in 140ms ease-out}
@keyframes wb-body-icon-in{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-motion:reduce){.wb-body-toggle-icon{animation:none}}
.wbt-item.closed:has(.wb-body-label){opacity:1}
`;
  }
});

// packages/addons/storage/client/records/shell.cjs
var require_shell2 = __commonJS({
  "packages/addons/storage/client/records/shell.cjs"(exports2, module2) {
    var React = require("react");
    var h2 = React.createElement;
    var injectStyles = require_inject_styles();
    var panelHost = require_panel_host();
    var statePanel = require_state_panel();
    var stickyBar = require_sticky_bar();
    var numberField = require_number_field();
    var ListPager = require_list_pager();
    var filterStyles = require_filter_checklist_styles();
    var storeMod = require_store2();
    var parts = require_parts2();
    var styles = require_styles3();
    var legacyStyles = require_styles();
    var STYLE_ID = "wb-addon-storage-records-css";
    function ensureStyles() {
      injectStyles({ id: "wb-addon-storage-style", css: legacyStyles, addon: "wb-addon-storage" });
      injectStyles({
        id: STYLE_ID,
        css: [
          styles.CSS,
          numberField.styles.join("\n"),
          statePanel.styles,
          stickyBar.styles,
          ListPager.styles,
          filterStyles.join("\n"),
          // 详情备注的 Markdown 体与逐块切换按钮共用 tasks 同款样式。
          require_body_styles()
        ].join("\n"),
        addon: "wb-addon-storage"
      });
      injectStyles({ id: "wb-addon-storage-panel-css", css: panelHost.styles, addon: "wb-addon-storage" });
    }
    function RecordsScreen(props) {
      ensureStyles();
      var st = storeMod.useRecordsStore(React, props);
      var variant = props.variant || "wide";
      var store = st.store;
      var t = st.t || store && store.state.t || {};
      var rootClass = "wbi-root wbi-records wbi-records-" + variant;
      var rootAttrs = { className: rootClass, "data-wb-records": variant, "data-wbi-variant": variant };
      if (!store) {
        return h2("div", rootAttrs, h2("div", { className: "wbi-loading" }, "\u2026"));
      }
      if (!st.ready) {
        return h2("div", rootAttrs, h2(parts.StateBlock, { store, kind: "skeleton" }));
      }
      var state = store.state;
      var Layout = props.layout;
      var ctx = {
        h: h2,
        React,
        store,
        t,
        variant,
        onSearch: function() {
          store.panels.openSearch();
        },
        onFilter: function() {
          store.panels.openFilter();
        },
        onCreate: function() {
          store.panels.openCreate();
        },
        onDetail: function(row) {
          store.panels.openDetail(row);
        },
        onRefresh: function() {
          store.refresh();
        },
        onAbout: function() {
          store.panels.openAbout();
        }
      };
      var filtersOn = !!(state.query || state.location || state.tagIds.length);
      var content;
      if (state.error && !state.loaded) {
        content = h2(parts.StateBlock, {
          store,
          kind: state.offline ? "offline" : "error",
          onRetry: function() {
            store.refresh();
          }
        });
      } else if (!state.loaded && state.loading) {
        content = h2(parts.StateBlock, { store, kind: "skeleton" });
      } else if (state.loaded && !state.rows.length) {
        content = filtersOn ? h2(parts.StateBlock, {
          store,
          kind: "filtered",
          onClear: function() {
            store.clearSearch();
          }
        }) : h2(parts.StateBlock, {
          store,
          kind: "empty",
          onCreate: ctx.onCreate
        });
      } else {
        content = h2(Layout, { ctx });
      }
      var body = h2("div", { className: "wbi-body" }, content);
      return h2(
        "div",
        rootAttrs,
        h2(panelHost.PanelHost, { h: h2, React, store: store.panelStore }, body),
        h2(parts.Toast, { store }),
        h2(parts.DeleteDialog, { store })
      );
    }
    module2.exports = { RecordsScreen, ensureStyles, STYLE_ID };
  }
});

// packages/addons/storage/client/views/records/wide.cjs
var require_wide2 = __commonJS({
  "packages/addons/storage/client/views/records/wide.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var parts = require_parts2();
    var shell = require_shell2();
    var h2 = ui.h;
    function countText(store) {
      var state = store.state;
      return state.total + " " + state.t.count;
    }
    function WideLayout(props) {
      var ctx = props.ctx;
      var store = ctx.store;
      var state = store.state;
      var t = ctx.t;
      var selMode = !!state.selMode;
      return h2(
        "div",
        { className: "wbi-wide" },
        h2(
          "div",
          { className: "wbi-topbar" },
          h2(
            "div",
            { className: "wbi-topbar-title" },
            h2("h2", null, t.title),
            h2("span", { className: "wbi-count", "data-wbi-count": "1" }, countText(store))
          ),
          h2(parts.SearchInput, { store }),
          h2(parts.IconAction, { icon: "sort", label: t.filter, on: !!(state.query || state.location || state.tagIds.length), onClick: ctx.onFilter }),
          // 手动刷新入口：数据页不自动轮询，给一个显式的重拉按钮。
          h2(parts.IconAction, { icon: "refresh", label: t.refresh, onClick: ctx.onRefresh }),
          h2(parts.IconAction, {
            icon: "check",
            label: t.select,
            on: selMode,
            onClick: function() {
              if (selMode) store.exitSelect();
              else store.enterSelect();
            }
          }),
          h2(parts.IconAction, { icon: "settings", label: t.settings, onClick: ctx.onAbout }),
          h2(
            ui.Button,
            {
              icon: "plus",
              className: "wbi-primary",
              onClick: ctx.onCreate
            },
            t.create
          )
        ),
        selMode ? h2(parts.SelBar, { store }) : h2(parts.FilterSummary, { store }),
        h2(
          "div",
          { className: "wbi-cards is-grid" },
          state.rows.map(function(row) {
            return h2(parts.ItemRow, {
              key: String(row.id),
              store,
              row,
              onOpen: ctx.onDetail,
              selMode,
              selected: state.selIds.indexOf(String(row.id)) >= 0,
              onSelect: function(id) {
                store.toggleSelect(id);
              },
              onLongPress: function(id) {
                if (!selMode) store.enterSelect();
                store.toggleSelect(id);
              }
            });
          })
        ),
        h2(parts.Pager, { store })
      );
    }
    function RecordsWide2(props) {
      return h2(shell.RecordsScreen, Object.assign({}, props, { variant: "wide", layout: WideLayout }));
    }
    module2.exports = { RecordsWide: RecordsWide2, WideLayout };
  }
});

// packages/addons/storage/client/views/records/table.cjs
var require_table = __commonJS({
  "packages/addons/storage/client/views/records/table.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var parts = require_parts2();
    var shell = require_shell2();
    var h2 = ui.h;
    function countText(store) {
      var state = store.state;
      return state.total + " " + state.t.count;
    }
    function TableRow(props) {
      var store = props.store;
      var row = props.row;
      var state = store.state;
      var st = state.t;
      var kind = store.stockState(row).kind;
      var low = store.isLow(row);
      var selMode = !!props.selMode;
      var selected = !!props.selected;
      var pick = function() {
        if (selMode && props.onSelect) props.onSelect(String(row.id));
        else props.onPick(row);
      };
      return h2(
        "div",
        {
          className: "wbi-trow",
          "data-id": row.id,
          "data-low": low ? "1" : void 0,
          "data-sel": selMode && selected ? "1" : void 0,
          "data-on": props.active ? "1" : void 0,
          onContextMenu: props.onLongPress ? function(event) {
            event.preventDefault();
            props.onLongPress(String(row.id));
          } : void 0,
          onClick: pick
        },
        h2(
          "div",
          { className: "wbi-tname" },
          selMode ? h2("input", {
            className: "wbi-check",
            type: "checkbox",
            checked: selected,
            "aria-label": st.select + "\uFF1A" + String(row.name || ""),
            onChange: function() {
              pick();
            },
            onClick: function(event) {
              event.stopPropagation();
            }
          }) : null,
          low ? h2("span", { className: "wbi-dot", "aria-hidden": "true" }) : null,
          String(row.name || "")
        ),
        h2("div", { className: "wbi-tloc", title: row.location || "" }, row.location || st.noLocation),
        h2(
          "div",
          {
            className: "wbi-tqty",
            onClick: function(event) {
              event.stopPropagation();
            }
          },
          selMode ? null : h2(parts.Quantity, { store, row })
        ),
        h2("div", { className: "wbi-tflag" }, kind === "text" ? st.stockText : low ? st.lowStock : "")
      );
    }
    function Side(props) {
      var ctx = props.ctx;
      var store = ctx.store;
      var t = ctx.t;
      var row = props.row;
      if (!row) {
        return h2("aside", { className: "wbi-side" }, h2("div", { className: "wbi-side-empty" }, t.emptyText));
      }
      var low = store.isLow(row);
      return h2(
        "aside",
        { className: "wbi-side", "data-wbi-side": "1" },
        h2("h3", null, String(row.name || "")),
        h2(
          "div",
          { className: "wbi-detail-line" },
          h2("span", { className: "wbi-label" }, t.quantity),
          h2(parts.Quantity, { store, row, size: "lg" })
        ),
        h2("div", { className: "wbi-side-row" }, h2("span", null, t.location), h2("b", null, row.location || t.noLocation)),
        row.brand ? h2("div", { className: "wbi-side-row" }, h2("span", null, t.brand), h2("b", null, row.brand)) : null,
        row.unit ? h2("div", { className: "wbi-side-row" }, h2("span", null, t.unitLabel), h2("b", null, row.unit)) : null,
        low ? h2("div", { className: "wbi-side-row" }, h2("span", null, t.lowStock), h2("b", { "data-low": "1" }, t.lowStock)) : null,
        row.remark ? h2("p", { className: "wbi-detail-text" }, row.remark) : null,
        h2(
          "div",
          { className: "wbi-detail-foot" },
          h2(
            ui.Button,
            {
              icon: "pencil",
              onClick: function() {
                ctx.store.panels.openEdit(row);
              }
            },
            t.edit
          ),
          h2(
            ui.Button,
            {
              onClick: function() {
                ctx.onDetail(row);
              }
            },
            t.detailTitle
          )
        )
      );
    }
    function TableLayout(props) {
      var ctx = props.ctx;
      var React2 = ctx.React;
      var store = ctx.store;
      var state = store.state;
      var t = ctx.t;
      var sel = React2.useState(null);
      var selId = sel[0];
      var setSelId = sel[1];
      var selMode = !!state.selMode;
      var current = store.row(selId) || state.rows[0] || null;
      return h2(
        "div",
        { className: "wbi-table-screen" },
        h2(
          "div",
          { className: "wbi-topbar" },
          h2(
            "div",
            { className: "wbi-topbar-title" },
            h2("h2", null, t.title),
            h2("span", { className: "wbi-count", "data-wbi-count": "1" }, countText(store))
          ),
          h2(parts.SearchInput, { store }),
          h2(parts.IconAction, { icon: "sort", label: t.filter, onClick: ctx.onFilter }),
          h2(parts.IconAction, {
            icon: "check",
            label: t.select,
            on: selMode,
            onClick: function() {
              if (selMode) store.exitSelect();
              else store.enterSelect();
            }
          }),
          h2(parts.IconAction, { icon: "settings", label: t.settings, onClick: ctx.onAbout }),
          h2(ui.Button, { icon: "plus", className: "wbi-primary", onClick: ctx.onCreate }, t.create)
        ),
        selMode ? h2(parts.SelBar, { store }) : h2(parts.FilterSummary, { store }),
        h2(
          "div",
          { className: "wbi-wide-split" },
          h2(
            "div",
            { className: "wbi-wide-grid" },
            h2(
              "div",
              { className: "wbi-table" },
              h2(
                "div",
                { className: "wbi-thead" },
                h2("span", null, t.name),
                h2("span", null, t.location),
                h2("span", null, t.quantity),
                h2("span", null, t.lowStock)
              ),
              state.rows.map(function(row) {
                return h2(TableRow, {
                  key: String(row.id),
                  store,
                  row,
                  active: !selMode && current && String(current.id) === String(row.id),
                  selMode,
                  selected: state.selIds.indexOf(String(row.id)) >= 0,
                  onSelect: function(id) {
                    store.toggleSelect(id);
                  },
                  onLongPress: function(id) {
                    if (!selMode) store.enterSelect();
                    store.toggleSelect(id);
                  },
                  onPick: function(picked) {
                    setSelId(picked.id);
                  }
                });
              })
            ),
            h2(parts.Pager, { store })
          ),
          h2(Side, { ctx, row: current })
        )
      );
    }
    function RecordsTable2(props) {
      return h2(shell.RecordsScreen, Object.assign({}, props, { variant: "table", layout: TableLayout }));
    }
    module2.exports = { RecordsTable: RecordsTable2, TableLayout };
  }
});

// packages/addons/storage/client/views/records/mid.cjs
var require_mid2 = __commonJS({
  "packages/addons/storage/client/views/records/mid.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var parts = require_parts2();
    var shell = require_shell2();
    var h2 = ui.h;
    function countText(store) {
      var state = store.state;
      return state.total + " " + state.t.count;
    }
    function MidLayout(props) {
      var ctx = props.ctx;
      var store = ctx.store;
      var state = store.state;
      var t = ctx.t;
      return h2(
        "div",
        { className: "wbi-mid" },
        h2(
          "div",
          { className: "wbi-topbar" },
          h2(
            "div",
            { className: "wbi-topbar-title" },
            h2("h2", null, t.title),
            h2("span", { className: "wbi-count", "data-wbi-count": "1" }, countText(store))
          ),
          h2(parts.SearchInput, { store }),
          h2(parts.IconAction, { icon: "sort", label: t.filter, onClick: ctx.onFilter }),
          h2(parts.IconAction, { icon: "plus", label: t.create, onClick: ctx.onCreate })
        ),
        h2(parts.FilterSummary, { store }),
        h2(
          "div",
          { className: "wbi-cards is-two" },
          state.rows.map(function(row) {
            return h2(parts.ItemRow, {
              key: String(row.id),
              store,
              row,
              onOpen: ctx.onDetail
            });
          })
        ),
        h2(parts.Pager, { store })
      );
    }
    function RecordsMid2(props) {
      return h2(shell.RecordsScreen, Object.assign({}, props, { variant: "mid", layout: MidLayout }));
    }
    module2.exports = { RecordsMid: RecordsMid2, MidLayout };
  }
});

// packages/addons/storage/client/views/records/narrow.cjs
var require_narrow2 = __commonJS({
  "packages/addons/storage/client/views/records/narrow.cjs"(exports2, module2) {
    var React = require("react");
    var ui = require_ui();
    var parts = require_parts2();
    var shell = require_shell2();
    var SB = require_sticky_bar();
    var h2 = ui.h;
    function countText(store) {
      var state = store.state;
      return state.total + " " + state.t.count;
    }
    function NarrowLayout(props) {
      var ctx = props.ctx;
      var store = ctx.store;
      var state = store.state;
      var t = ctx.t;
      return h2(
        "div",
        { className: "wbi-narrow", style: SB.spacerStyle(12), "data-wbi-narrow": "1" },
        h2(
          "div",
          { className: "wbi-topbar" },
          h2(
            "div",
            { className: "wbi-topbar-title" },
            h2("h2", null, t.title),
            h2("span", { className: "wbi-count", "data-wbi-count": "1" }, countText(store))
          ),
          h2(parts.IconAction, { icon: "search", label: t.search, on: !!state.query, onClick: ctx.onSearch }),
          h2(parts.IconAction, { icon: "sort", label: t.filter, on: !!(state.location || state.tagIds.length), onClick: ctx.onFilter })
        ),
        h2(parts.FilterSummary, { store }),
        h2(
          "div",
          { className: "wbi-cards" },
          state.rows.map(function(row) {
            return h2(parts.ItemRow, {
              key: String(row.id),
              store,
              row,
              size: "lg",
              onOpen: ctx.onDetail
            });
          })
        ),
        h2(parts.Pager, { store }),
        h2(SB.StickyBar, {
          h: h2,
          React,
          maxVisible: 2,
          moreLabel: t.more,
          actions: [
            { key: "create", label: t.create, primary: true, onClick: ctx.onCreate },
            { key: "settings", label: t.settings, onClick: ctx.onAbout },
            { key: "search", label: t.search, onClick: ctx.onSearch },
            { key: "filter", label: t.filter, onClick: ctx.onFilter }
          ]
        })
      );
    }
    function RecordsNarrow2(props) {
      return h2(shell.RecordsScreen, Object.assign({}, props, { variant: "narrow", layout: NarrowLayout }));
    }
    module2.exports = { RecordsNarrow: RecordsNarrow2, NarrowLayout };
  }
});

// packages/addons/storage/client/client.src.cjs
var host = window.__WB_HOST__;
if (host) {
  let tabIcon2 = function(name) {
    return function StorageTabIcon() {
      return h(Icon2, { name, size: 14 });
    };
  };
  tabIcon = tabIcon2;
  styleId = "wb-addon-storage-style";
  if (!document.getElementById(styleId)) {
    style = document.createElement("style");
    style.id = styleId;
    style.textContent = require_styles();
    document.head.appendChild(style);
  }
  h = require("react").createElement, icons = require_icons2(), Icon2 = icons.Icon, GLYPHS = icons.ICONS;
  StatsWide = require_wide().StatsWide;
  StatsMid = require_mid().StatsMid;
  StatsNarrow = require_narrow().StatsNarrow;
  RecordsWide = require_wide2().RecordsWide;
  RecordsTable = require_table().RecordsTable;
  RecordsMid = require_mid2().RecordsMid;
  RecordsNarrow = require_narrow2().RecordsNarrow;
  host.registerAddon({
    id: "wb-addon-storage",
    version: "1.8.1",
    icon: GLYPHS["stock"],
    views: [
      {
        id: "stats",
        icon: tabIcon2("chart"),
        title: { zh: "\u7EDF\u8BA1", en: "Statistics" },
        component: StatsWide,
        display: [
          { id: "mid", when: { maxWidth: 759 }, component: StatsMid },
          { id: "narrow", when: { maxWidth: 519 }, component: StatsNarrow }
        ]
      },
      {
        id: "storage",
        icon: tabIcon2("list"),
        title: { zh: "\u8BB0\u5F55", en: "Records" },
        component: RecordsWide,
        display: [
          { id: "table", when: { maxWidth: 899 }, component: RecordsTable },
          { id: "mid", when: { maxWidth: 759 }, component: RecordsMid },
          { id: "narrow", when: { maxWidth: 519 }, component: RecordsNarrow }
        ]
      }
    ]
  });
} else console.error("[wb-addon-storage] Missing workbench host");
var styleId;
var style;
var h;
var icons;
var Icon2;
var GLYPHS;
var StatsWide;
var StatsMid;
var StatsNarrow;
var RecordsWide;
var RecordsTable;
var RecordsMid;
var RecordsNarrow;
var tabIcon;
module.exports = { name: "dsh-workbench-storage", inject: [], apply: function() {
} };
    return module.exports;
  },
});
