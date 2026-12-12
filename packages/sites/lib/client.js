// 由 scripts/build/build-addon-clients.mjs 生成；请修改对应 client/client.src.cjs 后重新构建。
window.__ModuleLoader__ = window.__ModuleLoader__ || { modules: {}, load: function (m) { this.modules[m.id] = m.factory; } };
window.__ModuleLoader__.load({
  id: "dsh-workbench-sites",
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

// packages/addons/sites/client/ui/tagfilter.cjs
var require_tagfilter = __commonJS({
  "packages/addons/sites/client/ui/tagfilter.cjs"(exports2, module2) {
    var React2 = require("react");
    var h2 = React2.createElement;
    var createTagFilter = require_tag_filter();
    module2.exports = createTagFilter({
      action: "siteTags.search",
      stopPropagation: true,
      classes: { root: "wbs-tagfilter", btn: "wbs-btn", btnOn: "on", menu: "wbs-tagmenu" },
      menuStyle: { width: 260 },
      enabled: function(props) {
        return props.visible !== false;
      },
      text: function(props) {
        var text = props.text || function() {
          return "";
        };
        return {
          label: text("tagFilter"),
          selected: text("tagSelected"),
          all: text("allTags"),
          clear: text("clear"),
          searchPlaceholder: text("tagSearchPlaceholder"),
          empty: text("noTags"),
          noMatch: text("tagNoMatch"),
          loading: text("loadingMore"),
          noMore: text("noMore"),
          remove: text("tagSelected")
        };
      },
      icon: function(props, name, size) {
        return h2(props.Icon, { name, size });
      },
      caret: function(props) {
        return h2(props.Icon, { name: "chevron-down", size: 12 });
      },
      mapPage: function(out, pageNumber) {
        var current = out.current || pageNumber;
        return {
          rows: out.records || [],
          total: out.total || 0,
          page: current,
          hasMore: !!out.hasNext || current * 20 < (out.total || 0)
        };
      },
      renderSelected: function(ctx) {
        if (!ctx.ids.length) return null;
        return h2(
          "div",
          { style: { padding: "0 4px 4px" } },
          h2("div", { className: "wbs-tagmenu-head" }, h2("span", null, ctx.text.selected + " " + ctx.ids.length)),
          ctx.ids.map(function(id) {
            return h2(
              "button",
              {
                key: id,
                className: "wbs-mini",
                style: { justifyContent: "space-between" },
                onClick: function() {
                  ctx.toggle(id);
                }
              },
              h2(
                "span",
                { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } },
                ctx.names[String(id)] || "#" + id
              ),
              h2("span", null, "\xD7")
            );
          })
        );
      }
    });
  }
});

// wb-shared:icon-toggle
var require_icon_toggle = __commonJS({
  "wb-shared:icon-toggle"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Aicon-toggle \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "icon-toggle")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 icon-toggle\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["icon-toggle"];
  }
});

// wb-shared:split-panel
var require_split_panel = __commonJS({
  "wb-shared:split-panel"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Asplit-panel \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "split-panel")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 split-panel\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["split-panel"];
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

// packages/addons/lib/icon-label.cjs
var require_icon_label = __commonJS({
  "packages/addons/lib/icon-label.cjs"(exports2, module2) {
    "use strict";
    var VISUALLY_HIDDEN = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";
    module2.exports = function iconLabel(h2, Icon2, text, options) {
      var opts = options || {};
      var cls = "wb-icon-label" + (opts.short ? " wb-icon-label-short" : "") + (Icon2 ? "" : " wb-icon-label-fallback");
      return h2(
        "span",
        { className: cls, title: typeof text === "string" ? text : void 0 },
        Icon2 ? h2(Icon2, { size: 14, strokeWidth: 2, "aria-hidden": true, focusable: false }) : null,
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
      function Icon2(props) {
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
      var set = { ICONS, Icon: Icon2 };
      set.label = function(name, text, options2) {
        return require_icon_label()(h2, function NamedIcon(props) {
          return h2(Icon2, Object.assign({ name }, props));
        }, text, options2);
      };
      if (opts.tabIcon) {
        set.tabIcon = function(name) {
          return function TabIcon() {
            return h2(Icon2, { name, size: 14 });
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
var x_exports = {};
__export(x_exports, {
  __iconData: () => __iconData,
  default: () => X
});
var __iconData, X;
var init_x = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs"() {
    init_createLucideIcon();
    __iconData = {
      name: "x",
      size: 24,
      node: [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
      ]
    };
    __iconData.node;
    X = createLucideIcon(__iconData);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
var check_exports = {};
__export(check_exports, {
  __iconData: () => __iconData3,
  default: () => Check
});
var __iconData3, Check;
var init_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs"() {
    init_createLucideIcon();
    __iconData3 = {
      name: "check",
      size: 24,
      node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
    };
    __iconData3.node;
    Check = createLucideIcon(__iconData3);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs
var pencil_exports = {};
__export(pencil_exports, {
  __iconData: () => __iconData4,
  default: () => Pencil
});
var __iconData4, Pencil;
var init_pencil = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs"() {
    init_createLucideIcon();
    __iconData4 = {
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
    __iconData4.node;
    Pencil = createLucideIcon(__iconData4);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData5, Trash;
var init_trash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs"() {
    init_createLucideIcon();
    __iconData5 = {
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
    __iconData5.node;
    Trash = createLucideIcon(__iconData5);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder.mjs
var folder_exports = {};
__export(folder_exports, {
  __iconData: () => __iconData6,
  default: () => Folder
});
var __iconData6, Folder;
var init_folder = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder.mjs"() {
    init_createLucideIcon();
    __iconData6 = {
      name: "folder",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
            key: "1kt360"
          }
        ]
      ]
    };
    __iconData6.node;
    Folder = createLucideIcon(__iconData6);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder-open.mjs
var folder_open_exports = {};
__export(folder_open_exports, {
  __iconData: () => __iconData7,
  default: () => FolderOpen
});
var __iconData7, FolderOpen;
var init_folder_open = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder-open.mjs"() {
    init_createLucideIcon();
    __iconData7 = {
      name: "folder-open",
      size: 24,
      node: [
        [
          "path",
          {
            d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
            key: "usdka0"
          }
        ]
      ]
    };
    __iconData7.node;
    FolderOpen = createLucideIcon(__iconData7);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder-plus.mjs
var folder_plus_exports = {};
__export(folder_plus_exports, {
  __iconData: () => __iconData8,
  default: () => FolderPlus
});
var __iconData8, FolderPlus;
var init_folder_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder-plus.mjs"() {
    init_createLucideIcon();
    __iconData8 = {
      name: "folder-plus",
      size: 24,
      node: [
        ["path", { d: "M12 10v6", key: "1bos4e" }],
        ["path", { d: "M9 13h6", key: "1uhe8q" }],
        [
          "path",
          {
            d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
            key: "1kt360"
          }
        ]
      ]
    };
    __iconData8.node;
    FolderPlus = createLucideIcon(__iconData8);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder-tree.mjs
var folder_tree_exports = {};
__export(folder_tree_exports, {
  __iconData: () => __iconData9,
  default: () => FolderTree
});
var __iconData9, FolderTree;
var init_folder_tree = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder-tree.mjs"() {
    init_createLucideIcon();
    __iconData9 = {
      name: "folder-tree",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
            key: "hod4my"
          }
        ],
        [
          "path",
          {
            d: "M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
            key: "w4yl2u"
          }
        ],
        ["path", { d: "M3 5a2 2 0 0 0 2 2h3", key: "f2jnh7" }],
        ["path", { d: "M3 3v13a2 2 0 0 0 2 2h3", key: "k8epm1" }]
      ]
    };
    __iconData9.node;
    FolderTree = createLucideIcon(__iconData9);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/house.mjs
var house_exports = {};
__export(house_exports, {
  __iconData: () => __iconData10,
  default: () => House
});
var __iconData10, House;
var init_house = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/house.mjs"() {
    init_createLucideIcon();
    __iconData10 = {
      name: "house",
      size: 24,
      node: [
        ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
        [
          "path",
          {
            d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
            key: "r6nss1"
          }
        ]
      ],
      aliases: ["home"]
    };
    __iconData10.node;
    House = createLucideIcon(__iconData10);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/link-2.mjs
var link_2_exports = {};
__export(link_2_exports, {
  __iconData: () => __iconData11,
  default: () => Link2
});
var __iconData11, Link2;
var init_link_2 = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/link-2.mjs"() {
    init_createLucideIcon();
    __iconData11 = {
      name: "link-2",
      size: 24,
      node: [
        ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
        ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
        ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
      ]
    };
    __iconData11.node;
    Link2 = createLucideIcon(__iconData11);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tag.mjs
var tag_exports = {};
__export(tag_exports, {
  __iconData: () => __iconData12,
  default: () => Tag
});
var __iconData12, Tag;
var init_tag = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tag.mjs"() {
    init_createLucideIcon();
    __iconData12 = {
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
    __iconData12.node;
    Tag = createLucideIcon(__iconData12);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
var star_exports = {};
__export(star_exports, {
  __iconData: () => __iconData13,
  default: () => Star
});
var __iconData13, Star;
var init_star = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs"() {
    init_createLucideIcon();
    __iconData13 = {
      name: "star",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
            key: "r04s7s"
          }
        ]
      ]
    };
    __iconData13.node;
    Star = createLucideIcon(__iconData13);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
var search_exports = {};
__export(search_exports, {
  __iconData: () => __iconData14,
  default: () => Search
});
var __iconData14, Search;
var init_search = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs"() {
    init_createLucideIcon();
    __iconData14 = {
      name: "search",
      size: 24,
      node: [
        ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
        ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
      ]
    };
    __iconData14.node;
    Search = createLucideIcon(__iconData14);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
var refresh_cw_exports = {};
__export(refresh_cw_exports, {
  __iconData: () => __iconData15,
  default: () => RefreshCw
});
var __iconData15, RefreshCw;
var init_refresh_cw = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs"() {
    init_createLucideIcon();
    __iconData15 = {
      name: "refresh-cw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }]
      ]
    };
    __iconData15.node;
    RefreshCw = createLucideIcon(__iconData15);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
var chevron_left_exports = {};
__export(chevron_left_exports, {
  __iconData: () => __iconData16,
  default: () => ChevronLeft
});
var __iconData16, ChevronLeft;
var init_chevron_left = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs"() {
    init_createLucideIcon();
    __iconData16 = {
      name: "chevron-left",
      size: 24,
      node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
    };
    __iconData16.node;
    ChevronLeft = createLucideIcon(__iconData16);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
var chevron_right_exports = {};
__export(chevron_right_exports, {
  __iconData: () => __iconData17,
  default: () => ChevronRight
});
var __iconData17, ChevronRight;
var init_chevron_right = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs"() {
    init_createLucideIcon();
    __iconData17 = {
      name: "chevron-right",
      size: 24,
      node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
    };
    __iconData17.node;
    ChevronRight = createLucideIcon(__iconData17);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
var chevron_down_exports = {};
__export(chevron_down_exports, {
  __iconData: () => __iconData18,
  default: () => ChevronDown
});
var __iconData18, ChevronDown;
var init_chevron_down = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs"() {
    init_createLucideIcon();
    __iconData18 = {
      name: "chevron-down",
      size: 24,
      node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
    };
    __iconData18.node;
    ChevronDown = createLucideIcon(__iconData18);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.mjs
var arrow_up_exports = {};
__export(arrow_up_exports, {
  __iconData: () => __iconData19,
  default: () => ArrowUp
});
var __iconData19, ArrowUp;
var init_arrow_up = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.mjs"() {
    init_createLucideIcon();
    __iconData19 = {
      name: "arrow-up",
      size: 24,
      node: [
        ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
        ["path", { d: "M12 19V5", key: "x0mq9r" }]
      ]
    };
    __iconData19.node;
    ArrowUp = createLucideIcon(__iconData19);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-down.mjs
var arrow_down_exports = {};
__export(arrow_down_exports, {
  __iconData: () => __iconData20,
  default: () => ArrowDown
});
var __iconData20, ArrowDown;
var init_arrow_down = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-down.mjs"() {
    init_createLucideIcon();
    __iconData20 = {
      name: "arrow-down",
      size: 24,
      node: [
        ["path", { d: "M12 5v14", key: "s699le" }],
        ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
      ]
    };
    __iconData20.node;
    ArrowDown = createLucideIcon(__iconData20);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up-down.mjs
var arrow_up_down_exports = {};
__export(arrow_up_down_exports, {
  __iconData: () => __iconData21,
  default: () => ArrowUpDown
});
var __iconData21, ArrowUpDown;
var init_arrow_up_down = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up-down.mjs"() {
    init_createLucideIcon();
    __iconData21 = {
      name: "arrow-up-down",
      size: 24,
      node: [
        ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
        ["path", { d: "M17 20V4", key: "1ejh1v" }],
        ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
        ["path", { d: "M7 4v16", key: "1glfcx" }]
      ]
    };
    __iconData21.node;
    ArrowUpDown = createLucideIcon(__iconData21);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key-round.mjs
var key_round_exports = {};
__export(key_round_exports, {
  __iconData: () => __iconData22,
  default: () => KeyRound
});
var __iconData22, KeyRound;
var init_key_round = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key-round.mjs"() {
    init_createLucideIcon();
    __iconData22 = {
      name: "key-round",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
            key: "1s6t7t"
          }
        ],
        ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
      ]
    };
    __iconData22.node;
    KeyRound = createLucideIcon(__iconData22);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs
var lock_exports = {};
__export(lock_exports, {
  __iconData: () => __iconData23,
  default: () => Lock
});
var __iconData23, Lock;
var init_lock = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs"() {
    init_createLucideIcon();
    __iconData23 = {
      name: "lock",
      size: 24,
      node: [
        ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
        ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
      ]
    };
    __iconData23.node;
    Lock = createLucideIcon(__iconData23);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs
var eye_exports = {};
__export(eye_exports, {
  __iconData: () => __iconData24,
  default: () => Eye
});
var __iconData24, Eye;
var init_eye = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs"() {
    init_createLucideIcon();
    __iconData24 = {
      name: "eye",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
            key: "1nclc0"
          }
        ],
        ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
      ]
    };
    __iconData24.node;
    Eye = createLucideIcon(__iconData24);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye-off.mjs
var eye_off_exports = {};
__export(eye_off_exports, {
  __iconData: () => __iconData25,
  default: () => EyeOff
});
var __iconData25, EyeOff;
var init_eye_off = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye-off.mjs"() {
    init_createLucideIcon();
    __iconData25 = {
      name: "eye-off",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
            key: "ct8e1f"
          }
        ],
        ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
        [
          "path",
          {
            d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
            key: "13bj9a"
          }
        ],
        ["path", { d: "m2 2 20 20", key: "1ooewy" }]
      ]
    };
    __iconData25.node;
    EyeOff = createLucideIcon(__iconData25);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chart-column.mjs
var chart_column_exports = {};
__export(chart_column_exports, {
  __iconData: () => __iconData26,
  default: () => ChartColumn
});
var __iconData26, ChartColumn;
var init_chart_column = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chart-column.mjs"() {
    init_createLucideIcon();
    __iconData26 = {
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
    __iconData26.node;
    ChartColumn = createLucideIcon(__iconData26);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs
var settings_exports = {};
__export(settings_exports, {
  __iconData: () => __iconData27,
  default: () => Settings
});
var __iconData27, Settings;
var init_settings = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs"() {
    init_createLucideIcon();
    __iconData27 = {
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
    __iconData27.node;
    Settings = createLucideIcon(__iconData27);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs
var database_exports = {};
__export(database_exports, {
  __iconData: () => __iconData28,
  default: () => Database
});
var __iconData28, Database;
var init_database = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs"() {
    init_createLucideIcon();
    __iconData28 = {
      name: "database",
      size: 24,
      node: [
        ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
        ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
        ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
      ]
    };
    __iconData28.node;
    Database = createLucideIcon(__iconData28);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/code-xml.mjs
var code_xml_exports = {};
__export(code_xml_exports, {
  __iconData: () => __iconData29,
  default: () => CodeXml
});
var __iconData29, CodeXml;
var init_code_xml = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/code-xml.mjs"() {
    init_createLucideIcon();
    __iconData29 = {
      name: "code-xml",
      size: 24,
      node: [
        ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
        ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
        ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
      ],
      aliases: ["code-2"]
    };
    __iconData29.node;
    CodeXml = createLucideIcon(__iconData29);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
var globe_exports = {};
__export(globe_exports, {
  __iconData: () => __iconData30,
  default: () => Globe
});
var __iconData30, Globe;
var init_globe = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs"() {
    init_createLucideIcon();
    __iconData30 = {
      name: "globe",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
        ["path", { d: "M2 12h20", key: "9i4pu4" }]
      ]
    };
    __iconData30.node;
    Globe = createLucideIcon(__iconData30);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs
var copy_exports = {};
__export(copy_exports, {
  __iconData: () => __iconData31,
  default: () => Copy
});
var __iconData31, Copy;
var init_copy = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs"() {
    init_createLucideIcon();
    __iconData31 = {
      name: "copy",
      size: 24,
      node: [
        ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
        ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
      ]
    };
    __iconData31.node;
    Copy = createLucideIcon(__iconData31);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/move.mjs
var move_exports = {};
__export(move_exports, {
  __iconData: () => __iconData32,
  default: () => Move
});
var __iconData32, Move;
var init_move = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/move.mjs"() {
    init_createLucideIcon();
    __iconData32 = {
      name: "move",
      size: 24,
      node: [
        ["path", { d: "M12 2v20", key: "t6zp3m" }],
        ["path", { d: "m15 19-3 3-3-3", key: "11eu04" }],
        ["path", { d: "m19 9 3 3-3 3", key: "1mg7y2" }],
        ["path", { d: "M2 12h20", key: "9i4pu4" }],
        ["path", { d: "m5 9-3 3 3 3", key: "j64kie" }],
        ["path", { d: "m9 5 3-3 3 3", key: "l8vdw6" }]
      ]
    };
    __iconData32.node;
    Move = createLucideIcon(__iconData32);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list-filter.mjs
var list_filter_exports = {};
__export(list_filter_exports, {
  __iconData: () => __iconData33,
  default: () => ListFilter
});
var __iconData33, ListFilter;
var init_list_filter = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list-filter.mjs"() {
    init_createLucideIcon();
    __iconData33 = {
      name: "list-filter",
      size: 24,
      node: [
        ["path", { d: "M2 5h20", key: "1fs1ex" }],
        ["path", { d: "M6 12h12", key: "8npq4p" }],
        ["path", { d: "M9 19h6", key: "456am0" }]
      ]
    };
    __iconData33.node;
    ListFilter = createLucideIcon(__iconData33);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs
var __iconData34, Ellipsis;
var init_ellipsis = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs"() {
    init_createLucideIcon();
    __iconData34 = {
      name: "ellipsis",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
        ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
        ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
      ],
      aliases: ["more-horizontal"]
    };
    __iconData34.node;
    Ellipsis = createLucideIcon(__iconData34);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/more-horizontal.mjs
var more_horizontal_exports = {};
__export(more_horizontal_exports, {
  default: () => Ellipsis
});
var init_more_horizontal = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/more-horizontal.mjs"() {
    init_ellipsis();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-check.mjs
var square_check_exports = {};
__export(square_check_exports, {
  __iconData: () => __iconData35,
  default: () => SquareCheck
});
var __iconData35, SquareCheck;
var init_square_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-check.mjs"() {
    init_createLucideIcon();
    __iconData35 = {
      name: "square-check",
      size: 24,
      node: [
        ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
        ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
      ],
      aliases: ["check-square-2"]
    };
    __iconData35.node;
    SquareCheck = createLucideIcon(__iconData35);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/external-link.mjs
var external_link_exports = {};
__export(external_link_exports, {
  __iconData: () => __iconData36,
  default: () => ExternalLink
});
var __iconData36, ExternalLink;
var init_external_link = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/external-link.mjs"() {
    init_createLucideIcon();
    __iconData36 = {
      name: "external-link",
      size: 24,
      node: [
        ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
        ["path", { d: "M10 14 21 3", key: "gplh6r" }],
        ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
      ]
    };
    __iconData36.node;
    ExternalLink = createLucideIcon(__iconData36);
  }
});

// packages/addons/sites/client/ui/icons.cjs
var require_icons2 = __commonJS({
  "packages/addons/sites/client/ui/icons.cjs"(exports2, module2) {
    "use strict";
    var icons = require_icons();
    var set = icons.create("wbs", {
      x: (init_x(), __toCommonJS(x_exports)).default,
      plus: (init_plus(), __toCommonJS(plus_exports)).default,
      check: (init_check(), __toCommonJS(check_exports)).default,
      edit: (init_pencil(), __toCommonJS(pencil_exports)).default,
      trash: (init_trash_2(), __toCommonJS(trash_2_exports)).default,
      folder: (init_folder(), __toCommonJS(folder_exports)).default,
      "folder-open": (init_folder_open(), __toCommonJS(folder_open_exports)).default,
      "folder-plus": (init_folder_plus(), __toCommonJS(folder_plus_exports)).default,
      "folder-tree": (init_folder_tree(), __toCommonJS(folder_tree_exports)).default,
      house: (init_house(), __toCommonJS(house_exports)).default,
      link: (init_link_2(), __toCommonJS(link_2_exports)).default,
      tag: (init_tag(), __toCommonJS(tag_exports)).default,
      star: (init_star(), __toCommonJS(star_exports)).default,
      search: (init_search(), __toCommonJS(search_exports)).default,
      refresh: (init_refresh_cw(), __toCommonJS(refresh_cw_exports)).default,
      "chevron-left": (init_chevron_left(), __toCommonJS(chevron_left_exports)).default,
      "chevron-right": (init_chevron_right(), __toCommonJS(chevron_right_exports)).default,
      "chevron-down": (init_chevron_down(), __toCommonJS(chevron_down_exports)).default,
      "arrow-up": (init_arrow_up(), __toCommonJS(arrow_up_exports)).default,
      "arrow-down": (init_arrow_down(), __toCommonJS(arrow_down_exports)).default,
      "arrow-up-down": (init_arrow_up_down(), __toCommonJS(arrow_up_down_exports)).default,
      key: (init_key_round(), __toCommonJS(key_round_exports)).default,
      lock: (init_lock(), __toCommonJS(lock_exports)).default,
      eye: (init_eye(), __toCommonJS(eye_exports)).default,
      "eye-off": (init_eye_off(), __toCommonJS(eye_off_exports)).default,
      chart: (init_chart_column(), __toCommonJS(chart_column_exports)).default,
      settings: (init_settings(), __toCommonJS(settings_exports)).default,
      database: (init_database(), __toCommonJS(database_exports)).default,
      "code-2": (init_code_xml(), __toCommonJS(code_xml_exports)).default,
      globe: (init_globe(), __toCommonJS(globe_exports)).default,
      copy: (init_copy(), __toCommonJS(copy_exports)).default,
      move: (init_move(), __toCommonJS(move_exports)).default,
      filter: (init_list_filter(), __toCommonJS(list_filter_exports)).default,
      "more-horizontal": (init_more_horizontal(), __toCommonJS(more_horizontal_exports)).default,
      "check-square": (init_square_check(), __toCommonJS(square_check_exports)).default,
      external: (init_external_link(), __toCommonJS(external_link_exports)).default
    }, { classNameAppend: true, tabIcon: true });
    module2.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label, tabIcon: set.tabIcon };
  }
});

// packages/addons/sites/client/ui/copy.cjs
var require_copy = __commonJS({
  "packages/addons/sites/client/ui/copy.cjs"(exports2, module2) {
    "use strict";
    module2.exports = {
      zh: {
        title: "\u7AD9\u70B9",
        all: "\u5168\u90E8\u7AD9\u70B9",
        directory: "\u76EE\u5F55",
        addDir: "\u65B0\u5EFA\u76EE\u5F55",
        addChild: "\u65B0\u5EFA\u5B50\u76EE\u5F55",
        rename: "\u91CD\u547D\u540D",
        remove: "\u5220\u9664\u76EE\u5F55",
        search: "\u641C\u7D22\u7AD9\u70B9\u540D\u79F0\u6216\u63CF\u8FF0",
        newSite: "\u65B0\u5EFA\u7AD9\u70B9",
        siteCol: "\u7AD9\u70B9 / \u5E73\u53F0",
        tagCol: "\u6807\u7B7E",
        createTime: "\u521B\u5EFA\u65F6\u95F4",
        updateTime: "\u66F4\u65B0\u65F6\u95F4",
        actions: "\u64CD\u4F5C",
        links: "\u94FE\u63A5",
        dirs: "\u76EE\u5F55",
        edit: "\u7F16\u8F91",
        del: "\u5220\u9664",
        default: "\u9ED8\u8BA4",
        noLink: "\u6682\u65E0\u94FE\u63A5",
        noDesc: "\u6682\u65E0\u63CF\u8FF0",
        empty: "\u8FD8\u6CA1\u6709\u7AD9\u70B9",
        emptyHint: "\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u7AD9\u70B9\u201D\uFF0C\u6216\u5728\u5F53\u524D\u76EE\u5F55\u4E0B\u521B\u5EFA\u7B2C\u4E00\u6761\u8BB0\u5F55\u3002",
        loading: "\u52A0\u8F7D\u4E2D\u2026",
        prev: "\u4E0A\u4E00\u9875",
        next: "\u4E0B\u4E00\u9875",
        total: "\u5171 {n} \u4E2A",
        deleteTitle: "\u5220\u9664\u7AD9\u70B9",
        deleteText: "\u786E\u5B9A\u5220\u9664\u300C{name}\u300D\u5417\uFF1F\u7AD9\u70B9\u4F1A\u88AB\u8F6F\u5220\u9664\uFF0C\u76EE\u5F55\u4E0E\u6807\u7B7E\u5173\u8054\u4E5F\u4F1A\u6E05\u7406\u3002",
        cancel: "\u53D6\u6D88",
        confirm: "\u786E\u5B9A\u5220\u9664",
        createTitle: "\u65B0\u5EFA\u7AD9\u70B9",
        editTitle: "\u7F16\u8F91\u7AD9\u70B9",
        step1: "\u57FA\u7840\u4FE1\u606F",
        step2: "\u5173\u8054\u76EE\u5F55",
        step3: "\u5173\u8054\u6807\u7B7E",
        siteName: "\u7AD9\u70B9\u540D\u79F0",
        siteNamePh: "\u4F8B\u5982\uFF1AMDN",
        desc: "\u4E00\u53E5\u8BDD\u63CF\u8FF0",
        descPh: "\u8FD9\u4E2A\u7AD9\u70B9\u662F\u505A\u4EC0\u4E48\u7684",
        linkList: "\u94FE\u63A5",
        linkDesc: "\u63CF\u8FF0",
        linkUrl: "\u7F51\u5740",
        addLink: "\u6DFB\u52A0\u94FE\u63A5",
        setDefault: "\u8BBE\u4E3A\u9ED8\u8BA4",
        removeLink: "\u79FB\u9664",
        chooseDirs: "\u9009\u62E9\u76EE\u5F55\uFF08\u81F3\u5C11\u4E00\u4E2A\uFF09",
        chooseTags: "\u9009\u62E9\u6807\u7B7E",
        tagSearch: "\u641C\u7D22\u6807\u7B7E",
        noTags: "\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E",
        noDirs: "\u8FD8\u6CA1\u6709\u76EE\u5F55\uFF0C\u8BF7\u5148\u5728\u5DE6\u4FA7\u65B0\u5EFA\u76EE\u5F55",
        back: "\u4E0A\u4E00\u6B65",
        nextStep: "\u4E0B\u4E00\u6B65",
        save: "\u4FDD\u5B58",
        saving: "\u4FDD\u5B58\u4E2D\u2026",
        requiredName: "\u8BF7\u586B\u5199\u7AD9\u70B9\u540D\u79F0",
        requiredDirs: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",
        tagFilter: "\u6807\u7B7E\u7B5B\u9009",
        tagSearchPlaceholder: "\u641C\u7D22\u6807\u7B7E\u2026",
        tagSelected: "\u5DF2\u9009",
        tagNoMatch: "\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E",
        loadingMore: "\u52A0\u8F7D\u4E2D\u2026",
        noMore: "\u6CA1\u6709\u66F4\u591A\u4E86",
        allTags: "\u5168\u90E8\u6807\u7B7E",
        clear: "\u6E05\u9664",
        refresh: "\u5237\u65B0",
        selected: "\u5DF2\u9009 {n} \u9879",
        deleteSelected: "\u5220\u9664\u6240\u9009",
        removeDirTitle: "\u5220\u9664\u76EE\u5F55",
        removeDirText: "\u786E\u5B9A\u5220\u9664\u300C{name}\u300D\u53CA\u5176\u6240\u6709\u5B50\u76EE\u5F55\u5417\uFF1F\u76EE\u5F55\u4E0B\u7684\u7AD9\u70B9\u4E0D\u4F1A\u88AB\u5220\u9664\uFF0C\u53EA\u4F1A\u89E3\u9664\u76EE\u5F55\u5173\u8054\u3002",
        dirName: "\u76EE\u5F55\u540D\u79F0",
        create: "\u521B\u5EFA",
        renameTitle: "\u91CD\u547D\u540D\u76EE\u5F55",
        bulkConfirm: "\u786E\u5B9A\u5220\u9664\u9009\u4E2D\u7684 {n} \u4E2A\u7AD9\u70B9\u5417\uFF1F",
        opFail: "\u64CD\u4F5C\u5931\u8D25\uFF1A{msg}",
        loadFail: "\u52A0\u8F7D\u5931\u8D25\uFF1A{msg}",
        saved: "\u5DF2\u4FDD\u5B58",
        deleted: "\u5DF2\u5220\u9664",
        moved: "\u5DF2\u79FB\u52A8",
        moveMode: "\u79FB\u52A8\u6A21\u5F0F",
        splitTip: "\u62D6\u52A8\u8C03\u6574\u76EE\u5F55\u5BBD\u5EA6",
        collapseTree: "\u6536\u8D77\u76EE\u5F55",
        showTree: "\u5C55\u5F00\u76EE\u5F55",
        moveModeTip: "\u5F00\u542F\u540E\u62D6\u62FD\u76EE\u5F55\uFF1A\u62D6\u5230\u6298\u53E0\u76EE\u5F55\u4E0A\u6210\u4E3A\u5176\u5B50\u76EE\u5F55\uFF0C\u62D6\u5230\u5C55\u5F00\u76EE\u5F55\u4E0A\u6392\u5230\u5176\u540E\uFF1B\u62D6\u5230\u4E0B\u65B9\u7A7A\u767D\u5904\u79FB\u56DE\u6839\u7EA7",
        rootDrop: "\u62D6\u5230\u8FD9\u91CC\u79FB\u56DE\u6839\u7EA7",
        rootDropEmpty: "\u6839\u7EA7\u6CA1\u6709\u53EF\u4F5C\u4E3A\u53C2\u7167\u7684\u76EE\u5F55\uFF0C\u65E0\u6CD5\u79FB\u56DE\u6839\u7EA7",
        groupName: "\u5206\u7EC4",
        groupSecrets: "\u51ED\u636E\u6570",
        close: "\u5173\u95ED",
        sensitiveHint: "\u5BC6\u7801/\u624B\u673A\u53F7/\u8EAB\u4EFD\u8BC1\u5199\u5E93\u524D\u52A0\u5BC6\uFF0C\u4EC5\u5728\u754C\u9762\u89E3\u9501\u4FDD\u9669\u7BB1\u540E\u53EF\u67E5\u770B\u4E0E\u590D\u5236\u3002",
        vaultInvalid: "\u51ED\u636E\u96C6\u5408\u5DF2\u5931\u6548\uFF08\u96C6\u5408\u88AB\u5220\u9664\uFF09\uFF0C\u4FDD\u5B58\u4EFB\u4E00\u654F\u611F\u5B57\u6BB5\u5373\u53EF\u91CD\u5EFA\u3002",
        vaultNotSet: "\u8D26\u53F7\u4FDD\u9669\u7BB1\u5C1A\u672A\u8BBE\u7F6E\u53E3\u4EE4\uFF1A\u8BBE\u7F6E\u53E3\u4EE4\u540E\u624D\u80FD\u586B\u5199\u5BC6\u7801\u3001\u624B\u673A\u53F7\u4E0E\u8EAB\u4EFD\u8BC1\u3002",
        vaultLocked: "\u8D26\u53F7\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF1A\u8F93\u5165\u53E3\u4EE4\u540E\u5373\u53EF\u67E5\u770B\u4E0E\u586B\u5199\u654F\u611F\u5B57\u6BB5\u3002",
        vaultUnlocked: "\u8D26\u53F7\u4FDD\u9669\u7BB1\u5DF2\u89E3\u9501\uFF0C\u7A7A\u95F2 {min} \u5206\u949F\u81EA\u52A8\u9501\u5B9A\u3002",
        vaultSetup: "\u8BBE\u7F6E\u53E3\u4EE4",
        vaultUnlock: "\u89E3\u9501",
        vaultLock: "\u7ACB\u5373\u9501\u5B9A",
        passphrase: "\u8F93\u5165\u53E3\u4EE4\uFF08\u81F3\u5C11 8 \u4F4D\uFF09",
        passphraseAgain: "\u518D\u8F93\u4E00\u6B21\u53E3\u4EE4",
        passTooShort: "\u53E3\u4EE4\u81F3\u5C11 8 \u4F4D",
        passMismatch: "\u4E24\u6B21\u53E3\u4EE4\u4E0D\u4E00\u81F4",
        showPlain: "\u663E\u793A\u660E\u6587",
        hidePlain: "\u9690\u85CF\u660E\u6587",
        // 窄屏二期：卡片操作收敛、筛选面板、多选、整屏表单与链接明细。
        more: "\u66F4\u591A",
        loadMore: "\u52A0\u8F7D\u66F4\u591A",
        shownItems: "\u5DF2\u663E\u793A {n} / {m}",
        openLink: "\u6253\u5F00\u9ED8\u8BA4\u94FE\u63A5",
        pick: "\u9009\u62E9",
        selectTitle: "\u5DF2\u9009 {n} \u6761",
        selectAll: "\u5168\u9009",
        exitSelect: "\u53D6\u6D88\u9009\u62E9",
        moveTo: "\u79FB\u52A8\u5230\u2026",
        movePickTitle: "\u79FB\u52A8\u5230\u2026",
        movePickHint: "\u9009\u4E00\u4E2A\u76EE\u6807\u76EE\u5F55\uFF0C\u786E\u8BA4\u540E\u9010\u6761\u79FB\u52A8\uFF1B\u5F53\u524D\u76EE\u5F55\u4E0E\u81EA\u8EAB\u5B50\u76EE\u5F55\u4E0D\u53EF\u9009\u3002",
        movePicked: "\u5DF2\u79FB\u52A8 {n} \u6761",
        filter: "\u7B5B\u9009",
        filterTitle: "\u7B5B\u9009\u4E0E\u6392\u5E8F",
        searchFilter: "\u641C\u7D22\u4E0E\u7B5B\u9009",
        searchTitle: "\u641C\u7D22",
        sortAsc: "\u5347\u5E8F",
        sortDesc: "\u964D\u5E8F",
        sortLabel: "\u6392\u5E8F",
        perPage: "\u6BCF\u9875",
        reset: "\u91CD\u7F6E",
        apply: "\u5E94\u7528",
        applyN: "\u5E94\u7528\uFF08{n}\uFF09",
        sortUpdate: "\u6700\u8FD1\u66F4\u65B0",
        sortCreate: "\u521B\u5EFA\u65F6\u95F4",
        sortName: "\u540D\u79F0",
        viewAllLinks: "\u67E5\u770B\u5168\u90E8 {n} \u6761",
        linkListTitle: "\u5168\u90E8\u94FE\u63A5",
        dirsTitle: "\u6240\u5C5E\u76EE\u5F55",
        filteredEmpty: "\u6CA1\u6709\u5339\u914D\u7684\u7AD9\u70B9",
        clearFilter: "\u6E05\u9664\u7B5B\u9009",
        unsavedTitle: "\u653E\u5F03\u4FEE\u6539\uFF1F",
        unsavedText: "\u8868\u5355\u8FD8\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5173\u95ED\u540E\u4F1A\u4E22\u5931\u3002",
        discard: "\u653E\u5F03\u4FEE\u6539",
        keepEditing: "\u7EE7\u7EED\u7F16\u8F91",
        noLinkYet: "\u8BE5\u7AD9\u70B9\u8FD8\u6CA1\u6709\u94FE\u63A5",
        copyLink: "\u590D\u5236\u7F51\u5740",
        copied: "\u5DF2\u590D\u5236",
        moreDirs: "\u8FD8\u6709 {n} \u4E2A\u76EE\u5F55",
        linkCount: "{n} \u4E2A\u94FE\u63A5",
        dirCount: "{n} \u4E2A\u76EE\u5F55",
        // 窄屏 v2：目录整屏、搜索整屏、站点卡三层。
        curDir: "\u5F53\u524D\u76EE\u5F55",
        useThisDir: "\u5728\u6B64\u76EE\u5F55\u67E5\u770B",
        noSubDirs: "\u6CA1\u6709\u5B50\u76EE\u5F55",
        noSubDirsHint: "\u65B0\u5EFA\u4E00\u4E2A\u5B50\u76EE\u5F55\uFF0C\u6216\u8FD4\u56DE\u4E0A\u4E00\u5C42\u6362\u4E2A\u76EE\u5F55\u3002",
        searchHint: "\u8F93\u5165\u7AD9\u70B9\u540D\u79F0\u6216\u63CF\u8FF0\u91CC\u7684\u5173\u952E\u8BCD\uFF0C\u56DE\u8F66\u5F00\u59CB\u641C\u7D22\u3002",
        openSite: "\u6253\u5F00\u7AD9\u70B9",
        noFolder: "\u672A\u5F52\u7C7B"
      },
      en: {
        title: "Sites",
        all: "All sites",
        directory: "Folders",
        addDir: "New folder",
        addChild: "New subfolder",
        rename: "Rename",
        remove: "Delete folder",
        search: "Search site name or description",
        newSite: "New site",
        siteCol: "Site",
        tagCol: "Tags",
        createTime: "Created",
        updateTime: "Updated",
        actions: "Actions",
        links: "Links",
        dirs: "Folders",
        edit: "Edit",
        del: "Delete",
        default: "Default",
        noLink: "No link",
        noDesc: "No description",
        empty: "No sites yet",
        emptyHint: "Use \u201CNew site\u201D in the top right to add the first one.",
        loading: "Loading\u2026",
        prev: "Prev",
        next: "Next",
        total: "{n} sites",
        deleteTitle: "Delete site",
        deleteText: "Delete \u201C{name}\u201D? The site is soft deleted and its folder/tag links are cleaned up.",
        cancel: "Cancel",
        confirm: "Delete",
        createTitle: "New site",
        editTitle: "Edit site",
        step1: "Basics",
        step2: "Folders",
        step3: "Tags",
        siteName: "Site name",
        siteNamePh: "e.g. MDN",
        desc: "Description",
        descPh: "What is this site for?",
        linkList: "Links",
        linkDesc: "Label",
        linkUrl: "URL",
        addLink: "Add link",
        setDefault: "Default",
        removeLink: "Remove",
        chooseDirs: "Choose at least one folder",
        chooseTags: "Choose tags",
        tagSearch: "Search tags",
        noTags: "No matching tags",
        noDirs: "No folders yet. Create one on the left first.",
        back: "Back",
        nextStep: "Next",
        save: "Save",
        saving: "Saving\u2026",
        requiredName: "Site name is required",
        requiredDirs: "Choose at least one folder",
        tagFilter: "Filter by tag",
        tagSearchPlaceholder: "Search tags\u2026",
        tagSelected: "Selected",
        tagNoMatch: "No matching tags",
        loadingMore: "Loading\u2026",
        noMore: "No more",
        allTags: "All tags",
        clear: "Clear",
        refresh: "Refresh",
        selected: "{n} selected",
        deleteSelected: "Delete selected",
        removeDirTitle: "Delete folder",
        removeDirText: "Delete \u201C{name}\u201D and all subfolders? Sites are kept; only folder links are removed.",
        dirName: "Folder name",
        create: "Create",
        renameTitle: "Rename folder",
        bulkConfirm: "Delete {n} selected sites?",
        opFail: "Operation failed: {msg}",
        loadFail: "Load failed: {msg}",
        saved: "Saved",
        deleted: "Deleted",
        moved: "Moved",
        moveMode: "Move mode",
        splitTip: "Drag to resize the folder pane",
        collapseTree: "Collapse folders",
        showTree: "Show folders",
        moveModeTip: "While on, drag a folder onto a collapsed folder to nest it, onto an expanded folder to place it after; drop on the blank area to move it back to root.",
        rootDrop: "Drop here to move back to root",
        rootDropEmpty: "No root folder to anchor on; cannot move back to root",
        groupName: "Group",
        groupSecrets: "Secrets",
        close: "Close",
        sensitiveHint: "Password / phone / ID card are encrypted before writing and can only be read after unlocking the vault.",
        vaultInvalid: "The credential set is gone (deleted); saving any sensitive field rebuilds it.",
        vaultNotSet: "Vault passphrase is not set yet: set one before filling in password, phone or ID card.",
        vaultLocked: "Vault is locked: unlock to view or edit sensitive fields.",
        vaultUnlocked: "Vault unlocked; it locks after {min} idle minutes.",
        vaultSetup: "Set passphrase",
        vaultUnlock: "Unlock",
        vaultLock: "Lock now",
        passphrase: "Passphrase (8+ characters)",
        passphraseAgain: "Repeat passphrase",
        passTooShort: "Passphrase must be at least 8 characters",
        passMismatch: "Passphrases do not match",
        showPlain: "Show plain text",
        hidePlain: "Hide plain text",
        more: "More",
        loadMore: "Load more",
        shownItems: "Showing {n} of {m}",
        openLink: "Open default link",
        pick: "Select",
        selectTitle: "{n} selected",
        selectAll: "Select all",
        exitSelect: "Exit selection",
        moveTo: "Move to\u2026",
        movePickTitle: "Move to\u2026",
        movePickHint: "Pick a target folder; items move one by one. The current folder and its subtree are unavailable.",
        movePicked: "Moved {n}",
        filter: "Filter",
        filterTitle: "Filter and sort",
        searchFilter: "Search and filter",
        searchTitle: "Search",
        sortAsc: "Ascending",
        sortDesc: "Descending",
        sortLabel: "Sort",
        perPage: "Per page",
        reset: "Reset",
        apply: "Apply",
        applyN: "Apply ({n})",
        sortUpdate: "Recently updated",
        sortCreate: "Created",
        sortName: "Name",
        viewAllLinks: "View all {n}",
        linkListTitle: "All links",
        dirsTitle: "Folders",
        filteredEmpty: "No matching sites",
        clearFilter: "Clear filter",
        unsavedTitle: "Discard changes?",
        unsavedText: "The form has unsaved changes that will be lost if you close it.",
        discard: "Discard",
        keepEditing: "Keep editing",
        noLinkYet: "No links yet",
        copyLink: "Copy URL",
        copied: "Copied",
        moreDirs: "{n} more folders",
        linkCount: "{n} links",
        dirCount: "{n} folders",
        curDir: "Current",
        useThisDir: "View this folder",
        noSubDirs: "No subfolders",
        noSubDirsHint: "Create a subfolder, or go back one level and pick another.",
        searchHint: "Type part of a site name or description, then press Enter.",
        openSite: "Open site",
        noFolder: "Unfiled"
      }
    };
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

// packages/addons/sites/client/shared/kit.cjs
var require_kit = __commonJS({
  "packages/addons/sites/client/shared/kit.cjs"(exports2, module2) {
    var React2 = require("react");
    var h2 = React2.createElement;
    var icons = require_icons2();
    var createOverlay2 = require_overlay();
    var staged2 = require_staged_dialog();
    var COPY = require_copy();
    var Icon2 = icons.Icon;
    var tabIcon = icons.tabIcon;
    function text(lang, key, vars) {
      var dict = COPY[lang] || COPY.zh;
      var value = dict[key] !== void 0 ? dict[key] : COPY.zh[key] || key;
      if (vars) {
        Object.keys(vars).forEach(function(k) {
          value = value.split("{" + k + "}").join(String(vars[k]));
        });
      }
      return value;
    }
    function hostHasAddon(id) {
      var host = typeof window !== "undefined" ? window.__WB_HOST__ : null;
      var list = host && host.addons;
      if (!Array.isArray(list)) return true;
      return list.some(function(a) {
        return a && a.id === id && a.enabled !== false;
      });
    }
    function hostNow() {
      return typeof window !== "undefined" ? window.__WB_HOST__ || null : null;
    }
    function Slot(props) {
      var host = hostNow();
      if (!host || typeof host.Slot !== "function") return null;
      return h2(host.Slot, props);
    }
    function errText(e) {
      if (!e) return "\u672A\u77E5\u9519\u8BEF";
      return String(e.message || e);
    }
    function callApi(api, name, args) {
      return api.call(name, args || {}).then(function(r) {
        if (!r || r.ok !== true) throw new Error(r && r.error || "\u8BF7\u6C42\u5931\u8D25");
        return r.result;
      });
    }
    function pathLabel(path) {
      return (path || []).map(function(p) {
        return p.name;
      }).join(" / ");
    }
    function flattenTree(nodes, depth, out) {
      out = out || [];
      (nodes || []).forEach(function(node) {
        out.push({ node, depth: depth || 0 });
        if (node.children && node.children.length) flattenTree(node.children, (depth || 0) + 1, out);
      });
      return out;
    }
    function pickFirstError(steps) {
      var list = steps || [];
      for (var i = 0; i < list.length; i += 1) {
        var step = list[i];
        if (!step || typeof step.validate !== "function") continue;
        var message = String(step.validate() || "");
        if (!message) continue;
        var raw = typeof step.field === "function" ? step.field() : step.field;
        return {
          index: i,
          key: step.key || "",
          message,
          field: raw ? String(raw) : ""
        };
      }
      return null;
    }
    var CARD_LINK_LIMIT = 5;
    function cardVisibleLinks(site) {
      var all = site && site.siteLinks || [];
      var shown = all.slice(0, CARD_LINK_LIMIT);
      return { links: shown, total: all.length, more: Math.max(0, all.length - shown.length) };
    }
    function canMoveTarget(source, target) {
      if (!source || !target) return false;
      var sid = String(source.id || "");
      var tid = String(target.id || "");
      if (!sid || !tid || sid === tid) return false;
      var ancestors = (source.path || []).map(String);
      if (ancestors.indexOf(tid) >= 0) return false;
      var descendants = (source.descendants || []).map(String);
      if (descendants.indexOf(tid) >= 0) return false;
      return true;
    }
    function withConfig(shell, fallback) {
      var configClient = require_config_client();
      function ConfigShell(props) {
        var lang = props.lang === "en" ? "en" : "zh";
        var cfg = configClient.useConfig(props.api, "sites", fallback);
        if (!cfg.ready) {
          return h2("div", { style: { padding: "48px", textAlign: "center", fontSize: "12.5px", opacity: 0.6 } }, lang === "en" ? "Loading\u2026" : "\u8F7D\u5165\u4E2D\u2026");
        }
        return h2(shell, Object.assign({}, props, { cfg: cfg.values }));
      }
      ConfigShell.displayName = "withConfig(" + (shell.displayName || shell.name || "shell") + ")";
      return ConfigShell;
    }
    var Modal = createOverlay2({
      tag: "div",
      maskClass: "wbs-mask",
      dialogClass: "wbs-modal",
      dialogClassOf: function(props) {
        return props.small ? " small" : "";
      }
    });
    var SiteFormDialog = staged2.createStagedDialog({
      React: React2,
      tag: "div",
      displayName: "SiteFormDialog",
      maskClass: "wbs-mask",
      dialogClass: "wbs-modal",
      header: function(p) {
        return h2(
          "div",
          { className: "wbs-modal-title" },
          h2(Icon2, { name: p.mode === "edit" ? "edit" : "plus", size: 15 }),
          p.title,
          h2("button", { type: "button", className: "wbs-mini wbs-modal-x", title: p.cancelLabel, disabled: !!p.submitting, onClick: p.onClose }, h2(Icon2, { name: "x", size: 15 }))
        );
      },
      closeOnEscape: function(p) {
        return !p.submitting;
      },
      closeOnMask: function(p) {
        return !p.submitting;
      }
    });
    module2.exports = {
      React: React2,
      h: h2,
      Icon: Icon2,
      tabIcon,
      icons,
      COPY,
      text,
      hostNow,
      Slot,
      hostHasAddon,
      errText,
      callApi,
      pathLabel,
      flattenTree,
      pickFirstError,
      CARD_LINK_LIMIT,
      cardVisibleLinks,
      canMoveTarget,
      withConfig,
      Modal,
      SiteFormDialog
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

// packages/addons/sites/client/stats/charts.cjs
var require_charts = __commonJS({
  "packages/addons/sites/client/stats/charts.cjs"(exports2, module2) {
    "use strict";
    var lib = require_stats_charts();
    var G = require_icons2().ICONS;
    var ICONS = {
      "refresh": G["refresh"],
      "globe": G["globe"],
      "link": G["link"],
      "tag": G["tag"],
      "pie": G["pie-chart"],
      "folder": G["folder-tree"],
      "unlink": G["unlink"],
      "layers": G["layers"],
      "plus": G["plus"]
    };
    module2.exports = {
      colors: lib.colors,
      makeCharts: function(prefix) {
        return lib.makeCharts(prefix, { icons: ICONS });
      }
    };
  }
});

// wb-shared:scroll-strip
var require_scroll_strip = __commonJS({
  "wb-shared:scroll-strip"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Ascroll-strip \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "scroll-strip")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 scroll-strip\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["scroll-strip"];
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

// wb-shared:disclosure
var require_disclosure = __commonJS({
  "wb-shared:disclosure"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Adisclosure \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "disclosure")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 disclosure\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["disclosure"];
  }
});

// packages/addons/sites/client/views/stats-parts.cjs
var require_stats_parts = __commonJS({
  "packages/addons/sites/client/views/stats-parts.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var charts = require_charts();
    var ScrollStrip = require_scroll_strip().ScrollStrip;
    var PanelHost = require_panel_host().PanelHost;
    var Icon2 = require_icons2().Icon;
    var disclosureCache = null;
    function Disclosure() {
      if (!disclosureCache) disclosureCache = require_disclosure().createDisclosure(React2);
      return disclosureCache.Disclosure;
    }
    var COPY = {
      zh: {
        range7: "\u8FD1 7 \u5929",
        range30: "\u8FD1 30 \u5929",
        range90: "\u8FD1 90 \u5929",
        range365: "\u8FD1 1 \u5E74",
        rangeAll: "\u5168\u90E8",
        range7Short: "7 \u5929",
        range30Short: "30 \u5929",
        range90Short: "90 \u5929",
        range365Short: "1 \u5E74",
        rangeAllShort: "\u5168\u90E8",
        refresh: "\u5237\u65B0",
        asOf: "\u622A\u81F3",
        retry: "\u91CD\u8BD5",
        loadFail: "\u7EDF\u8BA1\u670D\u52A1\u672A\u5C31\u7EEA\uFF0C\u8BF7\u5347\u7EA7\u63D2\u4EF6\u540E\u91CD\u8BD5",
        rangeFrom: "\u8D77\u59CB\u65E5\u671F",
        rangeTo: "\u7EC8\u6B62\u65E5\u671F",
        rangeClear: "\u6E05\u9664\u81EA\u5B9A\u4E49\u8303\u56F4",
        rangeCustom: "\u81EA\u5B9A\u4E49\u65E5\u671F\u8303\u56F4",
        rangeIncomplete: "\u8BF7\u9009\u62E9\u5B8C\u6574\u7684\u8D77\u59CB\u4E0E\u7EC8\u6B62\u65E5\u671F",
        rangeInvalid: "\u8D77\u59CB\u65E5\u671F\u4E0D\u80FD\u665A\u4E8E\u7EC8\u6B62\u65E5\u671F",
        sites: "\u7AD9\u70B9\u603B\u6570",
        bindable: "\u53EF\u7ED1\u5B9A",
        tagged: "\u6709\u6807\u7B7E",
        coverage: "\u6807\u7B7E\u8986\u76D6\u7387",
        nodes: "\u76EE\u5F55\u6570",
        noLink: "\u65E0\u94FE\u63A5",
        multiLink: "\u591A\u94FE\u63A5",
        newSites: "\u8303\u56F4\u5185\u65B0\u589E\u7AD9\u70B9",
        current: "\u5F53\u524D",
        inRange: "\u8303\u56F4\u5185",
        ofTotal: "\u5360\u603B\u91CF",
        links: "\u94FE\u63A5\u5065\u5EB7",
        linksNote: "\u6309\u7AD9\u70B9\u94FE\u63A5\u6570\u5206\u6876",
        freshness: "\u66F4\u65B0\u65B0\u9C9C\u5EA6",
        freshnessNote: "\u8DDD\u6700\u8FD1\u4E00\u6B21\u66F4\u65B0",
        nodeDist: "\u76EE\u5F55\u5206\u5E03",
        nodeNote: "\u542B\u5B50\u6811\u7AD9\u70B9\u6570",
        topTags: "\u6807\u7B7E Top",
        topTagsNote: "\u6309\u5173\u8054\u7AD9\u70B9\u6570\u6392\u5E8F",
        trend: "\u65B0\u589E\u7AD9\u70B9 / \u76EE\u5F55\u8D8B\u52BF",
        trendNote: "\u6309\u81EA\u7136\u65E5 / \u5468 / \u6708\u5206\u6876",
        siteSeries: "\u65B0\u589E\u7AD9\u70B9",
        nodeSeries: "\u65B0\u589E\u76EE\u5F55",
        stale: "\u6700\u4E45\u672A\u66F4\u65B0",
        staleNote: "\u6309\u672A\u66F4\u65B0\u5929\u6570\u964D\u5E8F",
        duplicates: "\u91CD\u590D URL",
        duplicatesNote: "\u5F52\u4E00\u5316\u540E\u8BA1\u6570 > 1",
        orphans: "\u65E0\u76EE\u5F55\u7AD9\u70B9",
        orphansNote: "\u7F3A\u5C11\u76EE\u5F55\u6620\u5C04",
        emptyNodes: "\u7A7A\u76EE\u5F55",
        emptyNodesNote: "\u542B\u5B50\u6811 0 \u4E2A\u7AD9\u70B9",
        colName: "\u540D\u79F0",
        colSubtree: "\u5B50\u6811\u7AD9\u70B9",
        colShare: "\u5360\u6BD4",
        colDirect: "\u76F4\u63A5",
        colDepth: "\u5C42\u7EA7",
        colUpdated: "\u6700\u8FD1\u66F4\u65B0",
        colAge: "\u672A\u66F4\u65B0\u5929\u6570",
        colUrl: "URL",
        colSites: "\u7AD9\u70B9",
        noStale: "\u6CA1\u6709\u9648\u65E7\u7AD9\u70B9",
        noDup: "\u6CA1\u6709\u91CD\u590D URL",
        noOrphan: "\u6240\u6709\u7AD9\u70B9\u90FD\u5DF2\u5F52\u6863",
        noEmpty: "\u6CA1\u6709\u7A7A\u76EE\u5F55",
        noData: "\u8FD8\u6CA1\u6709\u7AD9\u70B9\u3002\u5728\u300C\u7AD9\u70B9\u300D\u9875\u6536\u85CF\u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u6C47\u603B",
        noTagDomain: "\u6807\u7B7E\u63D2\u4EF6\u672A\u542F\u7528\uFF0C\u6807\u7B7E\u76F8\u5173\u533A\u5757\u5DF2\u9690\u85CF"
      },
      en: {
        range7: "7 days",
        range30: "30 days",
        range90: "90 days",
        range365: "1 year",
        rangeAll: "All",
        range7Short: "7d",
        range30Short: "30d",
        range90Short: "90d",
        range365Short: "1y",
        rangeAllShort: "All",
        refresh: "Refresh",
        asOf: "As of",
        retry: "Retry",
        loadFail: "Stats service not ready. Upgrade the plugin and retry.",
        rangeFrom: "Start date",
        rangeTo: "End date",
        rangeClear: "Clear custom range",
        rangeCustom: "Custom date range",
        rangeIncomplete: "Pick both start and end dates",
        rangeInvalid: "Start date must not be after end date",
        sites: "Sites",
        bindable: "Bindable",
        tagged: "Tagged",
        coverage: "Tag coverage",
        nodes: "Folders",
        noLink: "No link",
        multiLink: "Multi-link",
        newSites: "New sites",
        current: "Current",
        inRange: "In range",
        ofTotal: "of total",
        links: "Link health",
        linksNote: "Sites by link count",
        freshness: "Freshness",
        freshnessNote: "Since last update",
        nodeDist: "Folder distribution",
        nodeNote: "Sites in subtree",
        topTags: "Top tags",
        topTagsNote: "By linked sites",
        trend: "New sites / folders",
        trendNote: "Bucketed by day / week / month",
        siteSeries: "Sites",
        nodeSeries: "Folders",
        stale: "Stalest sites",
        staleNote: "Oldest update first",
        duplicates: "Duplicate URLs",
        duplicatesNote: "Normalized count > 1",
        orphans: "Sites without folder",
        orphansNote: "Missing folder mapping",
        emptyNodes: "Empty folders",
        emptyNodesNote: "0 sites in subtree",
        colName: "Name",
        colSubtree: "Sites",
        colShare: "Share",
        colDirect: "Direct",
        colDepth: "Depth",
        colUpdated: "Updated",
        colAge: "Days idle",
        colUrl: "URL",
        colSites: "Sites",
        noStale: "No stale sites",
        noDup: "No duplicate URLs",
        noOrphan: "All sites are filed",
        noEmpty: "No empty folders",
        noData: "No sites yet. Save one on the Sites page and the summary appears here.",
        noTagDomain: "Tag plugin is not enabled; tag blocks are hidden."
      }
    };
    var RANGES = ["7d", "30d", "90d", "365d", "all"];
    var CFG_FALLBACK = { "stats.range": "30d", "stats.top": 10, "stats.showKpi": true };
    function useStats(props) {
      var stackRef = React2.useRef(null);
      if (!stackRef.current) stackRef.current = require_panel_host().createStore();
      var lang = props.lang === "en" ? "en" : "zh";
      var t = COPY[lang];
      var api = props.api;
      var cfg = props.cfg || {};
      var cfgRange = RANGES.indexOf(cfg["stats.range"]) >= 0 ? cfg["stats.range"] : "30d";
      var cfgTop = Math.floor(Number(cfg["stats.top"]));
      if (!(cfgTop >= 5)) cfgTop = 10;
      if (cfgTop > 20) cfgTop = 20;
      var cfgSections = Array.isArray(cfg["stats.sections"]) ? cfg["stats.sections"] : null;
      var sectionOn = function(key) {
        return !cfgSections || cfgSections.indexOf(key) >= 0;
      };
      var ch = React2.useMemo(function() {
        return charts.makeCharts("wbs");
      }, []);
      var rangePair = React2.useState(cfgRange);
      var range = rangePair[0], setRange = rangePair[1];
      var dataPair = React2.useState(null);
      var data = dataPair[0], setData = dataPair[1];
      var errPair = React2.useState("");
      var err = errPair[0], setErr = errPair[1];
      var loadPair = React2.useState(true);
      var loading = loadPair[0], setLoading = loadPair[1];
      var req = React2.useRef(0);
      var customPair = React2.useState(null);
      var custom = customPair[0], setCustom = customPair[1];
      var todayDay = React2.useMemo(function() {
        var d = /* @__PURE__ */ new Date();
        function p(n) {
          return String(n).padStart(2, "0");
        }
        return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
      }, []);
      var customFrom = custom && custom.from ? custom.from : "";
      var customTo = custom && custom.to ? custom.to : "";
      var customOk = !!(customFrom && customTo && customFrom <= customTo);
      var customHint = "";
      if (!customOk && (customFrom || customTo)) {
        customHint = customFrom && customTo ? t.rangeInvalid : t.rangeIncomplete;
      }
      var load = React2.useCallback(function(silent) {
        if ((customFrom || customTo) && !customOk) return Promise.resolve();
        var id = ++req.current;
        if (!silent) setLoading(true);
        var args = { top: cfgTop };
        if (customOk) {
          args.from = customFrom;
          args.to = customTo;
        } else {
          args.range = range;
        }
        return Promise.resolve(api.call("sites.statsReport", args)).then(function(r) {
          return r && r.result !== void 0 ? r.result : r;
        }).then(function(d) {
          if (id === req.current) {
            setData(d);
            setErr("");
          }
        }).catch(function(e) {
          if (id === req.current) setErr(String(e && e.message || e || "load failed"));
        }).then(function() {
          if (id === req.current) setLoading(false);
        });
      }, [api, range, customOk, customFrom, customTo]);
      React2.useEffect(function() {
        load(false);
      }, [load]);
      React2.useEffect(function() {
        if (!api || typeof api.subscribe !== "function") return void 0;
        var timer = null;
        var pending = false;
        var off = api.subscribe(function(payload) {
          var ev = payload && payload.event;
          if (ev !== "sites-changed" && ev !== "site-nodes-changed" && ev !== "tags-changed") return;
          if (typeof document !== "undefined" && document.visibilityState && document.visibilityState !== "visible") {
            pending = true;
            return;
          }
          if (timer) clearTimeout(timer);
          timer = setTimeout(function() {
            load(true);
          }, 800);
        });
        function onVisible() {
          if (typeof document !== "undefined" && document.visibilityState === "visible" && pending) {
            pending = false;
            load(true);
          }
        }
        if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisible);
        return function() {
          if (timer) clearTimeout(timer);
          if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisible);
          if (typeof off === "function") off();
        };
      }, [api, load]);
      var options = RANGES.map(function(key) {
        return { key, label: t["range" + (key === "all" ? "All" : key.replace("d", ""))] };
      });
      var optionsShort = RANGES.map(function(key) {
        return { key, label: t["range" + (key === "all" ? "All" : key.replace("d", "")) + "Short"] };
      });
      return {
        lang,
        t,
        ch,
        cfg,
        sectionOn,
        data,
        err,
        loading,
        range,
        setRange,
        customFrom,
        customTo,
        setCustom,
        customOk,
        customHint,
        todayDay,
        options,
        optionsShort,
        stack: stackRef.current,
        reload: load
      };
    }
    function StatsStrip(m, spec) {
      var t = m.t;
      var ch = m.ch;
      var picked = spec && spec.rangesShort && m.optionsShort ? m.optionsShort : m.options;
      if (spec && spec.toolbarMode === "panel") {
        let openRange = function() {
          m.stack.push({
            id: "stats-range",
            kind: "bottom",
            title: t.rangeLabel || t.rangeCustom,
            render: function() {
              return h2("div", { className: "wbs-statspick" }, h2(ch.RangeSwitch, {
                options: picked,
                value: m.customFrom || m.customTo ? null : m.range,
                onChange: function(key) {
                  m.setCustom(null);
                  m.setRange(key);
                },
                custom: { from: m.customFrom, to: m.customTo },
                onCustomChange: function(next) {
                  m.setCustom({ from: next.from || "", to: next.to || "" });
                },
                onCustomClear: function() {
                  m.setCustom(null);
                },
                customHint: m.customHint,
                today: m.todayDay,
                fromLabel: t.rangeFrom,
                toLabel: t.rangeTo,
                clearLabel: t.rangeClear,
                customAria: t.rangeCustom,
                onRefresh: function() {
                  m.reload(false);
                },
                loading: m.loading,
                generatedAt: m.data && m.data.generatedAt,
                refreshLabel: t.refresh,
                timeLabel: t.asOf
              }));
            }
          });
        };
        var current = m.customFrom || m.customTo ? t.rangeCustom : (picked.filter(function(o) {
          return o.key === m.range;
        })[0] || {}).label || t.range30;
        return h2(
          "div",
          { className: "wbs-strip wbs-strip-compact" },
          h2(
            "button",
            { type: "button", className: "wbs-btn sm", onClick: openRange, "aria-label": t.rangeLabel || t.rangeCustom },
            h2(Icon2, { name: "filter", size: 14 }),
            h2("span", null, current)
          ),
          h2("button", {
            type: "button",
            className: "wbs-btn icononly wbs-iconbtn",
            title: t.refresh,
            "aria-label": t.refresh,
            onClick: function() {
              m.reload(false);
            }
          }, h2(Icon2, { name: "refresh", size: 15 })),
          m.data && m.data.generatedAt ? h2("span", { className: "wbs-muted" }, t.asOf + " " + m.ch.timeText(m.data.generatedAt)) : null,
          m.customHint ? h2("span", { className: "wbs-muted" }, m.customHint) : null
        );
      }
      return h2("div", { className: "wbs-strip" }, h2(ScrollStrip, { h: h2, React: React2, label: t.rangeCustom }, h2(ch.RangeSwitch, {
        options: picked,
        value: m.customFrom || m.customTo ? null : m.range,
        onChange: function(key) {
          m.setCustom(null);
          m.setRange(key);
        },
        custom: { from: m.customFrom, to: m.customTo },
        onCustomChange: function(next) {
          m.setCustom({ from: next.from || "", to: next.to || "" });
        },
        onCustomClear: function() {
          m.setCustom(null);
        },
        customHint: m.customHint,
        today: m.todayDay,
        fromLabel: t.rangeFrom,
        toLabel: t.rangeTo,
        clearLabel: t.rangeClear,
        customAria: t.rangeCustom,
        onRefresh: function() {
          m.reload(false);
        },
        loading: m.loading,
        generatedAt: m.data && m.data.generatedAt,
        refreshLabel: t.refresh,
        timeLabel: t.asOf
      })));
    }
    function NarrowLists(m, spec) {
      var t = m.t;
      var lists = m.data && m.data.lists || {};
      var Disc = Disclosure();
      var defs = [
        { key: "stale", title: t.stale, rows: (lists.stale || []).map(function(r) {
          return { key: String(r.id), main: r.name, meta: r.ageDays + " " + t.colAge };
        }), empty: t.noStale },
        { key: "dup", title: t.duplicates, rows: (lists.duplicates || []).map(function(r) {
          return { key: String(r.url), main: r.url, meta: String((r.sites || []).length || "") };
        }), empty: t.noDup },
        { key: "orphan", title: t.orphans, rows: (lists.orphanSites || []).map(function(r) {
          return { key: String(r.id), main: r.name, meta: "" };
        }), empty: t.noOrphan },
        { key: "emptyNodes", title: t.emptyNodes, rows: (lists.emptyNodes || []).map(function(r) {
          return { key: String(r.id), main: r.name, meta: r.depth !== void 0 ? t.colDepth + " " + r.depth : "" };
        }), empty: t.noEmpty }
      ];
      return defs.filter(function(d) {
        return spec[d.key] !== false;
      }).map(function(d) {
        return h2(
          "div",
          { className: "wbs-nsec", key: d.key },
          h2(
            Disc,
            { title: d.title, meta: d.rows.length ? String(d.rows.length) : "" },
            d.rows.length ? h2("div", { className: "wbs-nlist" }, d.rows.map(function(r) {
              return h2(
                "div",
                { className: "wbs-nrow", key: r.key },
                h2("span", { className: "wbs-nrow-main", title: r.main }, r.main),
                r.meta ? h2("span", { className: "wbs-nrow-meta" }, r.meta) : null
              );
            })) : h2("div", { className: "wbs-nempty" }, d.empty)
          )
        );
      });
    }
    function colsOf(all, keep) {
      if (!keep) return all;
      return all.filter(function(c) {
        return keep.indexOf(c.key) >= 0;
      });
    }
    function Kpis(m, extraCls) {
      var t = m.t;
      var ch = m.ch;
      var totals = m.data.totals;
      var rates = m.data.rates || {};
      var tagMissing = rates.tagCoverage === null || rates.tagCoverage === void 0;
      return h2(
        "div",
        { key: "kpi", className: "wbs-kpis" + (extraCls ? " " + extraCls : "") },
        h2(ch.Kpi, { label: t.sites, icon: "globe", value: totals.sites, hint: t.current, lang: m.lang }),
        h2(ch.Kpi, { label: t.bindable, icon: "link", value: totals.bindable, hint: ch.pct(rates.bindableRatio) + " " + t.ofTotal, lang: m.lang }),
        h2(ch.Kpi, { label: t.tagged, icon: "tag", value: tagMissing ? "\u2014" : totals.tagged, hint: tagMissing ? t.noTagDomain : ch.pct(rates.tagCoverage) + " " + t.ofTotal, lang: m.lang }),
        h2(ch.Kpi, { label: t.coverage, icon: "pie", value: tagMissing ? "\u2014" : ch.pct(rates.tagCoverage), hint: t.current, tone: tagMissing ? "" : "ok", lang: m.lang }),
        h2(ch.Kpi, { label: t.nodes, icon: "folder", value: totals.nodes, hint: t.current, lang: m.lang }),
        h2(ch.Kpi, { label: t.noLink, icon: "unlink", value: totals.noLink, hint: ch.pct(rates.linkCoverage) + " " + t.ofTotal, tone: totals.noLink > 0 ? "warn" : "", lang: m.lang }),
        h2(ch.Kpi, { label: t.multiLink, icon: "layers", value: totals.multiLink, hint: t.current, lang: m.lang }),
        h2(ch.Kpi, { label: t.newSites, icon: "plus", value: totals.newSites, hint: t.inRange, lang: m.lang })
      );
    }
    function ChartCards(m, spec) {
      var t = m.t;
      var ch = m.ch;
      var data = m.data;
      var b = data.breakdowns || {};
      var rates = data.rates || {};
      var tagMissing = rates.tagCoverage === null || rates.tagCoverage === void 0;
      var out = [];
      if (spec.links !== false) out.push(h2(
        ch.Card,
        { key: "links", span: spec.links, title: t.links, note: t.linksNote },
        h2(ch.Donut, {
          data: (b.links || []).map(function(x, i) {
            return { key: x.key, label: x.label, count: x.count, color: ch.colors[i] };
          }),
          total: data.totals.sites,
          lang: m.lang,
          centerLabel: t.sites,
          aria: (b.links || []).map(function(x) {
            return x.label + " " + x.count;
          }).join("\uFF0C")
        })
      ));
      if (spec.fresh !== false) out.push(h2(
        ch.Card,
        { key: "fresh", span: spec.fresh, title: t.freshness, note: t.freshnessNote },
        h2(ch.Histogram, { data: b.freshness || [], lang: m.lang, color: ch.colors[2] })
      ));
      if (spec.nodes !== false) out.push(h2(
        ch.Card,
        { key: "nodes", span: spec.nodes, title: t.nodeDist, note: t.nodeNote },
        h2(ch.BarList, {
          data: (data.rankings && data.rankings.topNodes || []).map(function(x) {
            return { key: x.id, label: x.name, value: x.subtree, title: x.name };
          }),
          lang: m.lang,
          color: ch.colors[0]
        })
      ));
      if (spec.trend !== false) out.push(h2(
        ch.Card,
        { key: "trend", span: spec.trend, title: t.trend, note: t.trendNote },
        h2(ch.Trend, {
          data: data.trend || [],
          lang: m.lang,
          series: [
            { key: "sites", label: t.siteSeries, color: ch.colors[0] },
            { key: "nodes", label: t.nodeSeries, color: ch.colors[1] }
          ]
        })
      ));
      if (spec.topTags !== false) out.push(h2(
        ch.Card,
        { key: "topTags", span: spec.topTags, title: t.topTags, note: t.topTagsNote },
        tagMissing ? h2(ch.Empty, { text: t.noTagDomain }) : h2(ch.BarList, {
          data: (data.rankings && data.rankings.topTags || []).map(function(x) {
            return { key: x.id, label: x.name, value: x.count, title: x.name };
          }),
          lang: m.lang,
          color: ch.colors[4]
        })
      ));
      return out;
    }
    function TableCards(m, spec) {
      var t = m.t;
      var ch = m.ch;
      var data = m.data;
      var lists = data.lists || {};
      var out = [];
      if (spec.stale !== false) out.push(h2(
        ch.Card,
        { key: "stale", span: spec.stale, title: t.stale, note: t.staleNote },
        h2(ch.DataTable, {
          rows: lists.stale || [],
          lang: m.lang,
          empty: t.noStale,
          columns: colsOf([
            { key: "name", label: t.colName },
            { key: "ageDays", label: t.colAge, num: true },
            { key: "updatedAt", label: t.colUpdated, render: function(r) {
              return ch.dateText(r.updatedAt);
            } }
          ], spec.cols && spec.cols.stale)
        })
      ));
      if (spec.dup !== false) out.push(h2(
        ch.Card,
        { key: "dup", span: spec.dup, title: t.duplicates, note: t.duplicatesNote },
        h2(ch.DataTable, {
          rows: lists.duplicates || [],
          lang: m.lang,
          empty: t.noDup,
          columns: colsOf([
            { key: "url", label: t.colUrl, render: function(r) {
              return h2("span", { title: r.url }, String(r.url).slice(0, 46) + (String(r.url).length > 46 ? "\u2026" : ""));
            } },
            { key: "sites", label: t.colSites, render: function(r) {
              return (r.sites || []).map(function(s) {
                return s.name;
              }).join("\u3001");
            } }
          ], spec.cols && spec.cols.dup)
        })
      ));
      if (spec.orphan !== false) out.push(h2(
        ch.Card,
        { key: "orphan", span: spec.orphan, title: t.orphans, note: t.orphansNote },
        h2(ch.DataTable, {
          rows: lists.orphanSites || [],
          lang: m.lang,
          empty: t.noOrphan,
          columns: [{ key: "name", label: t.colName }]
        })
      ));
      if (spec.emptyNodes !== false) out.push(h2(
        ch.Card,
        { key: "emptyNodes", span: spec.emptyNodes, title: t.emptyNodes, note: t.emptyNodesNote },
        h2(ch.DataTable, {
          rows: lists.emptyNodes || [],
          lang: m.lang,
          empty: t.noEmpty,
          columns: colsOf([
            { key: "name", label: t.colName },
            { key: "depth", label: t.colDepth, num: true }
          ], spec.cols && spec.cols.emptyNodes)
        })
      ));
      return out;
    }
    function StatsFrame(m, spec) {
      var ch = m.ch;
      var t = m.t;
      var children = [];
      if (!m.data && m.loading) children.push(h2(ch.Skeleton, { key: "sk" }));
      if (!m.data && !m.loading && m.err) children.push(h2(ch.Card, { key: "err", span: 12 }, h2(ch.Empty, { text: t.loadFail })));
      if (m.data && m.data.totals) {
        if (spec.kpis !== false && m.cfg["stats.showKpi"] !== false) children.push(Kpis(m, spec.kpisCls));
        if (m.data.totals.sites === 0 && m.data.totals.nodes === 0) {
          children.push(h2(ch.Card, { key: "empty", span: 12 }, h2(ch.Empty, { text: t.noData })));
        } else {
          children = children.concat(ChartCards(m, spec).filter(function(node) {
            return m.sectionOn(node.key);
          }));
          var detail = spec.lists ? NarrowLists(m, spec) : TableCards(m, spec);
          children = children.concat(detail.filter(function(node) {
            return m.sectionOn(node.key);
          }));
        }
        children.push(h2(ch.Warnings, { key: "warn", items: m.data.warnings || [] }));
      }
      var frame = h2(
        "div",
        { className: "wbs-stats" + (spec.frameCls ? " " + spec.frameCls : "") },
        StatsStrip(m, spec),
        m.err && m.data ? h2(ch.ErrorBar, { message: m.err, onRetry: function() {
          m.reload(false);
        }, retryLabel: t.retry }) : null,
        h2("div", { className: "wbs-sgrid" + (spec.gridCls ? " " + spec.gridCls : "") }, children)
      );
      return spec.toolbarMode === "panel" ? h2(PanelHost, { h: h2, React: React2, store: m.stack }, frame) : frame;
    }
    module2.exports = {
      COPY,
      RANGES,
      CFG_FALLBACK,
      useStats,
      StatsFrame
    };
  }
});

// packages/addons/sites/client/views/stats.cjs
var require_stats = __commonJS({
  "packages/addons/sites/client/views/stats.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var parts = require_stats_parts();
    var useStats = parts.useStats;
    var StatsFrame = parts.StatsFrame;
    var CFG_FALLBACK = parts.CFG_FALLBACK;
    var WIDE = {
      kpis: true,
      links: 4,
      fresh: 4,
      nodes: 4,
      trend: 8,
      topTags: 4,
      stale: 6,
      dup: 6,
      orphan: 6,
      emptyNodes: 6
    };
    var MID = {
      kpis: true,
      kpisCls: "wbs-kpis-2",
      links: 12,
      fresh: 12,
      nodes: 12,
      trend: 12,
      topTags: 12,
      stale: 12,
      dup: 12,
      orphan: 12,
      emptyNodes: 12,
      cols: { stale: ["name", "ageDays"], dup: ["url"], emptyNodes: ["name"] }
    };
    var NARROW = {
      kpis: true,
      kpisCls: "wbs-kpis-2",
      links: 1,
      fresh: 1,
      nodes: 1,
      trend: 1,
      topTags: 1,
      lists: true,
      stale: true,
      dup: true,
      orphan: true,
      emptyNodes: true,
      rangesShort: true,
      toolbarMode: "panel",
      frameCls: "wbs-stats-narrow",
      gridCls: "wbs-sgrid-1"
    };
    var SHORT = {
      kpis: true,
      kpisCls: "wbs-kpis-2",
      links: 1,
      fresh: 1,
      nodes: 1,
      trend: false,
      topTags: 1,
      lists: true,
      stale: true,
      dup: true,
      orphan: true,
      emptyNodes: true,
      rangesShort: true,
      toolbarMode: "panel",
      frameCls: "wbs-stats-short",
      gridCls: "wbs-sgrid-2"
    };
    function StatsWide(props) {
      var m = useStats(props);
      return StatsFrame(m, WIDE);
    }
    function StatsMid(props) {
      var m = useStats(props);
      return StatsFrame(m, MID);
    }
    function StatsNarrow(props) {
      var m = useStats(props);
      return StatsFrame(m, NARROW);
    }
    function StatsShort(props) {
      var m = useStats(props);
      return StatsFrame(m, SHORT);
    }
    module2.exports = {
      SitesStatsView: kit.withConfig(StatsWide, CFG_FALLBACK),
      SitesStatsMid: kit.withConfig(StatsMid, CFG_FALLBACK),
      SitesStatsNarrow: kit.withConfig(StatsNarrow, CFG_FALLBACK),
      SitesStatsShort: kit.withConfig(StatsShort, CFG_FALLBACK)
    };
  }
});

// packages/addons/sites/client/views/parts/topbar.cjs
var require_topbar = __commonJS({
  "packages/addons/sites/client/views/parts/topbar.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    function Crumbs(p) {
      var lang = p.lang;
      var current = p.current || { id: "0", path: [] };
      var path = current.path || [];
      return h2(
        "div",
        {
          className: "wbs-crumbs",
          ref: p.crumbsRef,
          onWheel: function(e) {
            var box = e.currentTarget;
            if (box.scrollWidth > box.clientWidth) {
              box.scrollLeft += e.deltaY;
              e.stopPropagation();
            }
          }
        },
        h2("button", {
          className: "wbs-crumb home" + (current.id === "0" ? " cur" : ""),
          title: text(lang, "all"),
          "aria-label": text(lang, "all"),
          onClick: function() {
            p.onHome();
          }
        }, h2(Icon2, { name: "house", size: 13 })),
        path.map(function(node, i) {
          var last = i === path.length - 1;
          return h2(
            React2.Fragment,
            { key: String(node.id) },
            h2("span", { className: "wbs-sep", "aria-hidden": "true" }, h2(Icon2, { name: "chevron-right", size: 11 })),
            h2("button", {
              className: "wbs-crumb" + (last ? " cur" : ""),
              title: node.name,
              onClick: function() {
                p.onCrumb(node, i);
              }
            }, h2(Icon2, { name: last ? "folder-open" : "folder", size: 12 }), h2("span", null, node.name))
          );
        })
      );
    }
    function SearchBox(p) {
      var lang = p.lang;
      return h2(
        "div",
        { className: "wbs-search" },
        h2("input", {
          value: p.value,
          placeholder: text(lang, "search"),
          "aria-label": text(lang, "search"),
          onChange: function(e) {
            p.onInput(e.target.value);
          },
          onKeyDown: function(e) {
            if (e.key === "Enter") p.onSubmit();
          }
        }),
        h2("button", { type: "button", title: text(lang, "search"), "aria-label": text(lang, "search"), onClick: p.onSubmit }, h2(Icon2, { name: "search", size: 14 })),
        p.value ? h2("button", { type: "button", title: text(lang, "close"), "aria-label": text(lang, "close"), onClick: p.onClear }, h2(Icon2, { name: "x", size: 14 })) : null
      );
    }
    function IconAction(p) {
      var pressed = p.pressed === void 0 ? p.on : p.pressed;
      return h2(
        "button",
        {
          type: "button",
          className: "wbs-btn icononly wbs-iconbtn" + (p.on ? " on" : "") + (p.primary ? " primary" : ""),
          title: p.label,
          "aria-label": p.label,
          "aria-pressed": pressed === void 0 ? void 0 : pressed ? "true" : "false",
          ref: p.btnRef,
          onClick: p.onClick
        },
        h2(Icon2, { name: p.icon, size: 16 }),
        h2("span", { className: "wbs-sr" }, p.label),
        p.badge ? h2("span", { className: "wbs-badge", "aria-hidden": "true" }, p.badge) : null
      );
    }
    function SelectBar(p) {
      var lang = p.lang;
      return h2(
        "div",
        { className: "wbs-topbar wbs-selbar" },
        h2(
          "button",
          { type: "button", className: "wbs-btn icononly wbs-iconbtn", title: text(lang, "exitSelect"), "aria-label": text(lang, "exitSelect"), onClick: p.onExit },
          h2(Icon2, { name: "x", size: 16 }),
          h2("span", { className: "wbs-sr" }, text(lang, "exitSelect"))
        ),
        h2("span", { className: "wbs-selcount", "aria-live": "polite" }, text(lang, "selectTitle", { n: p.count })),
        h2("div", { className: "wbs-grow" }),
        h2(
          "button",
          { type: "button", className: "wbs-btn sm", onClick: p.onToggleAll },
          h2(Icon2, { name: p.allSelected ? "check" : "check-square", size: 13 }),
          text(lang, "selectAll")
        )
      );
    }
    module2.exports = { Crumbs, SearchBox, IconAction, SelectBar };
  }
});

// packages/addons/sites/client/views/parts/tree-pane.cjs
var require_tree_pane = __commonJS({
  "packages/addons/sites/client/views/parts/tree-pane.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var IT2 = require_icon_toggle();
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    function nodeOf(m, node, depth, pick) {
      var lang = m.lang;
      var open = !!m.tree.expanded[node.id];
      var choose = pick || function(id) {
        m.selectDir(id);
      };
      var list = m.tree.kids[node.id] || [];
      var drag = m.move.nodeProps(node);
      return h2(
        "div",
        { key: node.id },
        h2(
          "div",
          Object.assign({
            className: "wbs-node" + (m.current.id === String(node.id) ? " active" : ""),
            style: { paddingLeft: 4 + depth * 14 }
          }, drag),
          h2("span", { className: "wbs-caret" + (open ? " open" : ""), onClick: function(e) {
            e.stopPropagation();
            m.tree.toggleNode(node);
          } }, h2(Icon2, { name: "chevron-right", size: 13 })),
          h2("span", { className: "wbs-node-ico" }, h2(Icon2, { name: open ? "folder-open" : "folder", size: 13 })),
          h2("span", { className: "wbs-node-name", onClick: function() {
            choose(String(node.id));
          }, title: node.name }, node.name),
          h2(
            "span",
            { className: "wbs-node-actions" },
            h2("button", { className: "wbs-mini", title: text(lang, "addChild"), "aria-label": text(lang, "addChild"), onClick: function(e) {
              e.stopPropagation();
              m.openDirDlg({ mode: "create", parentId: String(node.id), name: "" });
            } }, h2(Icon2, { name: "plus", size: 13 })),
            h2("button", { className: "wbs-mini", title: text(lang, "rename"), "aria-label": text(lang, "rename"), onClick: function(e) {
              e.stopPropagation();
              m.openDirDlg({ mode: "rename", id: String(node.id), name: node.name });
            } }, h2(Icon2, { name: "edit", size: 13 })),
            h2("button", { className: "wbs-mini", title: text(lang, "remove"), "aria-label": text(lang, "remove"), onClick: function(e) {
              e.stopPropagation();
              m.openDirDlg({ mode: "delete", id: String(node.id), name: node.name });
            } }, h2(Icon2, { name: "trash", size: 13 }))
          )
        ),
        open ? list.map(function(child) {
          return nodeOf(m, child, depth + 1, pick);
        }) : null
      );
    }
    function TreePane(p) {
      var m = p.m;
      var lang = m.lang;
      return h2(
        "aside",
        { className: "wbs-tree" },
        h2(
          "div",
          { className: "wbs-tree-top" },
          h2("span", { className: "wbs-tree-title" }, h2(Icon2, { name: "folder-tree", size: 13 }), text(lang, "directory")),
          h2("span", { className: "wbs-grow" }),
          h2(IT2.IconToggle, {
            h: h2,
            on: m.move.moveMode,
            icon: h2(Icon2, { name: "move", size: 14 }),
            label: text(lang, "moveMode"),
            title: text(lang, "moveModeTip"),
            onClick: function(next) {
              m.move.setMoveMode(next);
            }
          }),
          h2("button", { className: "wbs-mini", title: text(lang, "addDir"), "aria-label": text(lang, "addDir"), onClick: function() {
            m.openDirDlg({ mode: "create", parentId: "0", name: "" });
          } }, h2(Icon2, { name: "folder-plus", size: 13 })),
          h2("button", { className: "wbs-mini", title: text(lang, "refresh"), "aria-label": text(lang, "refresh"), onClick: m.tree.refreshTree }, h2(Icon2, { name: "refresh", size: 13 })),
          p.showCollapse ? h2("button", { className: "wbs-mini", title: text(lang, "collapseTree"), "aria-label": text(lang, "collapseTree"), onClick: function() {
            m.collapseTree(true);
          } }, h2(Icon2, { name: "chevron-left", size: 13 })) : null
        ),
        h2(
          "div",
          { className: "wbs-tree-scroll" },
          (m.tree.kids["0"] || []).map(function(node) {
            return nodeOf(m, node, 1, p.pick);
          }),
          m.move.moveMode ? h2("div", {
            className: "wbs-rootdrop" + (m.move.rootOver ? " over" : ""),
            onDragOver: function(e) {
              e.preventDefault();
              m.move.setRootOver(true);
            },
            onDragLeave: function() {
              m.move.setRootOver(false);
            },
            onDrop: m.move.onDropRoot
          }, text(lang, "rootDrop")) : null
        )
      );
    }
    function TreeSheet(p) {
      var m = p.m;
      var lang = m.lang;
      function pick(id) {
        m.selectDir(id);
        m.closePanel("sites-tree");
      }
      return h2(
        "div",
        { className: "wbs-tree-sheet" },
        h2(
          "div",
          {
            className: "wbs-node wbs-node-root" + (m.current.id === "0" ? " active" : ""),
            onClick: function() {
              pick("0");
            }
          },
          h2("span", { className: "wbs-node-ico" }, h2(Icon2, { name: "house", size: 13 })),
          h2("span", { className: "wbs-node-name" }, text(lang, "all"))
        ),
        TreePane({ m, pick })
      );
    }
    module2.exports = { TreePane, TreeSheet };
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

// packages/addons/sites/client/views/parts/list-view.cjs
var require_list_view = __commonJS({
  "packages/addons/sites/client/views/parts/list-view.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    var DS = require_dropdown_select();
    function TableView(p) {
      var lang = p.lang;
      var sites = p.sites || [];
      var tagsVisible = !!p.tagsVisible;
      var full = p.columns !== "mid";
      var colCount = (tagsVisible ? 1 : 0) + (full ? 5 : 4) + 1;
      return h2(
        "div",
        { className: "wbs-tablewrap" },
        h2(
          "table",
          { className: "wbs-table" + (full ? "" : " wbs-table-mid") },
          h2(
            "colgroup",
            null,
            h2("col", { style: { width: 34 } }),
            h2("col", null),
            tagsVisible ? h2("col", { style: { width: 200 } }) : null,
            full ? h2("col", { style: { width: 96 } }) : null,
            h2("col", { style: { width: 96 } }),
            h2("col", { style: { width: full ? 252 : 148 } })
          ),
          h2(
            "thead",
            null,
            h2(
              "tr",
              null,
              h2("th", null, h2("input", { type: "checkbox", checked: p.allSelected, onChange: p.onToggleAll, "aria-label": text(lang, "selectAll") })),
              h2("th", null, text(lang, "siteCol")),
              tagsVisible ? h2("th", { className: "wbs-c-tags" }, text(lang, "tagCol")) : null,
              full ? h2(
                "th",
                { className: "wbs-th-sort wbs-c-create" + (p.sortCol === "create_time" ? " on" : ""), onClick: function() {
                  p.onSort("create_time");
                } },
                h2("span", { className: "wbs-th-label" }, text(lang, "createTime"), p.sortIcon("create_time"))
              ) : null,
              h2(
                "th",
                { className: "wbs-th-sort wbs-c-update" + (p.sortCol === "update_time" ? " on" : ""), onClick: function() {
                  p.onSort("update_time");
                } },
                h2("span", { className: "wbs-th-label" }, text(lang, "updateTime"), p.sortIcon("update_time"))
              ),
              h2("th", null, text(lang, "actions"))
            )
          ),
          h2(
            "tbody",
            null,
            p.loading ? h2("tr", null, h2("td", { colSpan: colCount }, h2("div", { className: "wbs-loading" }, text(lang, "loading")))) : null,
            !p.loading && !sites.length ? h2("tr", null, h2(
              "td",
              { colSpan: colCount },
              h2(
                "div",
                { className: "wbs-empty" },
                h2("span", { className: "wbs-empty-ico" }, h2(Icon2, { name: p.filtered ? "filter" : "folder-open", size: 24 })),
                h2("b", null, p.filtered ? text(lang, "filteredEmpty") : text(lang, "empty")),
                p.filtered ? h2("button", { type: "button", className: "wbs-btn sm", onClick: p.onClearFilter }, text(lang, "clearFilter")) : h2("span", null, text(lang, "emptyHint"))
              )
            )) : null,
            !p.loading ? sites.map(function(s) {
              var row = h2(
                "tr",
                { key: s.id },
                h2("td", null, h2("input", { type: "checkbox", checked: !!p.selected[s.id], onChange: function() {
                  p.onToggleSelect(s);
                }, "aria-label": text(lang, "pick") })),
                // 站名左侧的行锚图标：有默认链接用 globe、没有用 link（语义同站点本身，不取远端 favicon）。
                // 图标与名称放在同一行容器里，名称仍占满剩余宽度并保留省略号，三档表格一致。
                h2(
                  "td",
                  null,
                  h2(
                    "div",
                    { className: "wbs-site-line" },
                    h2("span", { className: "wbs-site-ico" }, h2(Icon2, { name: s.defaultLink ? "globe" : "link", size: 13 })),
                    p.onOpenName ? h2("button", { type: "button", className: "wbs-site-name as-link", title: s.siteName, onClick: function() {
                      p.onOpenName(s);
                    } }, s.siteName) : s.defaultLink ? h2("a", { className: "wbs-site-name", href: s.defaultLink, target: "_blank", rel: "noreferrer noopener", title: s.defaultLink }, s.siteName) : h2("div", { className: "wbs-site-name", title: s.siteName }, s.siteName)
                  ),
                  s.description ? h2("div", { className: "wbs-site-desc", title: s.description }, s.description) : null
                ),
                tagsVisible ? h2("td", { className: "wbs-c-tags" }, s.tags && s.tags.length ? h2("div", {
                  className: "wbs-tagstrip",
                  onWheel: function(e) {
                    if (e.currentTarget.scrollWidth > e.currentTarget.clientWidth) {
                      e.currentTarget.scrollLeft += e.deltaY;
                      e.stopPropagation();
                    }
                  }
                }, s.tags.map(function(t) {
                  return h2("span", { className: "wbs-chip", key: t.id, title: t.name }, t.name);
                })) : h2("span", { className: "wbs-muted" }, "\u2014")) : null,
                full ? h2("td", { className: "wbs-muted wbs-c-create" }, s.createTime || "\u2014") : null,
                h2("td", { className: "wbs-muted wbs-c-update" }, s.updateTime || "\u2014"),
                h2("td", null, p.renderActions(s))
              );
              if (!p.expandable || p.expandedId !== s.id) return row;
              return h2(
                React2.Fragment,
                { key: s.id + ":detail" },
                row,
                h2("tr", { className: "wbs-expand" }, h2("td", { colSpan: colCount }, p.renderDetail(s)))
              );
            }) : null
          )
        )
      );
    }
    function Pager(p) {
      var lang = p.lang;
      return h2(
        "div",
        { className: "wbs-pager" },
        h2("span", null, text(lang, "total", { n: p.total })),
        h2("button", {
          type: "button",
          className: "wbs-btn sm icononly",
          title: text(lang, "prev"),
          "aria-label": text(lang, "prev"),
          disabled: p.page <= 1,
          onClick: function() {
            p.onPage(Math.max(1, p.page - 1));
          }
        }, h2(Icon2, { name: "chevron-left", size: 14 })),
        h2("span", { className: "wbs-pager-pos" }, p.page + " / " + p.pages),
        h2("button", {
          type: "button",
          className: "wbs-btn sm icononly",
          title: text(lang, "next"),
          "aria-label": text(lang, "next"),
          disabled: p.page >= p.pages,
          onClick: function() {
            p.onPage(Math.min(p.pages, p.page + 1));
          }
        }, h2(Icon2, { name: "chevron-right", size: 14 })),
        p.showPageSize === false ? null : h2(DS.Select, {
          value: p.pageSize,
          "aria-label": text(lang, "perPage"),
          onChange: function(e) {
            p.onPageSize(Number(e.target.value));
          }
        }, [16, 30, 50].map(function(n) {
          return h2("option", { key: n, value: n }, n + " / \u9875");
        }))
      );
    }
    function LoadMore(p) {
      var lang = p.lang;
      return h2(
        "div",
        { className: "wbs-loadmore" },
        h2("span", { className: "wbs-muted" }, text(lang, "shownItems", { n: (p.sites || []).length, m: p.total })),
        p.hasMore ? h2(
          "button",
          { type: "button", className: "wbs-btn sm", disabled: !!p.loading, onClick: p.onLoadMore },
          h2(Icon2, { name: p.loading ? "loader" : "chevron-down", size: 13 }),
          text(lang, "loadMore")
        ) : null
      );
    }
    module2.exports = { TableView, Pager, LoadMore };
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

// wb-shared:clipboard
var require_clipboard = __commonJS({
  "wb-shared:clipboard"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Aclipboard \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "clipboard")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 clipboard\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["clipboard"];
  }
});

// packages/addons/sites/client/views/panels/more-panel.cjs
var require_more_panel = __commonJS({
  "packages/addons/sites/client/views/panels/more-panel.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    var Slot = kit.Slot;
    var cardVisibleLinks = kit.cardVisibleLinks;
    var clipboard = require_clipboard();
    function Row(p) {
      return h2(
        "button",
        {
          type: "button",
          className: "wbs-panelrow" + (p.danger ? " danger" : "") + (p.disabled ? " is-disabled" : ""),
          disabled: !!p.disabled,
          onClick: p.onClick
        },
        h2("span", { className: "wbs-panelrow-ico" }, h2(Icon2, { name: p.icon, size: 16 })),
        h2("span", { className: "wbs-panelrow-label" }, p.label),
        p.meta ? h2("span", { className: "wbs-panelrow-meta" }, p.meta) : null
      );
    }
    function LinkRow(p) {
      return h2(
        "a",
        {
          className: "wbs-panelrow",
          href: p.href,
          target: "_blank",
          rel: "noreferrer noopener",
          title: p.href,
          onClick: function() {
            if (p.onAfter) p.onAfter();
          }
        },
        h2("span", { className: "wbs-panelrow-ico" }, h2(Icon2, { name: "external", size: 16 })),
        h2("span", { className: "wbs-panelrow-label" }, p.label),
        h2("span", { className: "wbs-panelrow-meta" }, p.meta || "")
      );
    }
    function openSiteDetail(p) {
      var lang = p.lang || "zh";
      var s = p.site;
      var links = s.siteLinks || [];
      var dirs = s.dirs || [];
      function run(fn) {
        return function() {
          p.store.pop("sites-detail");
          fn(s);
        };
      }
      p.store.push({
        id: "sites-detail",
        kind: "full",
        title: s.siteName,
        render: function() {
          return h2(
            "div",
            { className: "wbs-sheet wbs-linklist" },
            s.defaultLink ? LinkRow({
              href: s.defaultLink,
              label: text(lang, "openLink"),
              meta: s.defaultLink,
              onAfter: function() {
                p.store.pop("sites-detail");
              }
            }) : Row({ icon: "external", label: text(lang, "noLinkYet"), disabled: true }),
            s.description ? h2(
              "div",
              { className: "wbs-detail-sec" },
              h2("div", { className: "wbs-filter-title" }, text(lang, "desc")),
              h2("div", { className: "wbs-detail-desc" }, s.description)
            ) : null,
            s.tags && s.tags.length ? h2(
              "div",
              { className: "wbs-detail-sec" },
              h2("div", { className: "wbs-filter-title" }, text(lang, "tagCol")),
              h2("div", { className: "wbs-tagstrip" }, s.tags.map(function(t) {
                return h2("span", { className: "wbs-chip", key: t.id, title: t.name }, t.name);
              }))
            ) : null,
            h2(
              "div",
              { className: "wbs-detail-sec" },
              h2("div", { className: "wbs-filter-title" }, text(lang, "links"), " (", String(links.length), ")"),
              links.length ? h2("div", { className: "wbs-linklist-body" }, links.map(function(l, i) {
                return h2(
                  "div",
                  { className: "wbs-linkrow-line" + (l.isDefault ? " def" : ""), key: i },
                  h2(
                    "div",
                    { className: "wbs-linkrow-desc" },
                    l.isDefault ? h2(Icon2, { name: "star", size: 12 }) : null,
                    h2("span", null, l.description || "\u2014")
                  ),
                  h2(
                    "div",
                    { className: "wbs-linkrow-url" },
                    l.link ? h2("a", { href: l.link, target: "_blank", rel: "noreferrer noopener" }, l.link) : h2("span", { className: "wbs-muted" }, "\u2014"),
                    l.link ? h2("button", {
                      type: "button",
                      className: "wbs-btn sm",
                      title: text(lang, "copyLink"),
                      "aria-label": text(lang, "copyLink"),
                      onClick: function() {
                        clipboard.copyText(l.link).then(function(ok) {
                          if (p.showToast) p.showToast(ok ? text(lang, "copied") : text(lang, "opFail", { msg: "" }));
                        }).catch(function() {
                        });
                      }
                    }, h2(Icon2, { name: "copy", size: 13 })) : null
                  )
                );
              })) : h2("div", { className: "wbs-muted" }, text(lang, "noLinkYet"))
            ),
            h2(
              "div",
              { className: "wbs-detail-sec" },
              h2("div", { className: "wbs-filter-title" }, text(lang, "dirs")),
              dirs.length ? h2("div", { className: "wbs-dirpath" }, dirs.map(function(d) {
                var label = (d.path || []).map(function(x) {
                  return x.name;
                }).join(" / ");
                return h2("div", { key: d.id }, h2(Icon2, { name: "folder", size: 12 }), h2("span", null, label || d.name || "\u2014"));
              })) : h2("div", { className: "wbs-muted" }, text(lang, "noDirs"))
            ),
            h2(Slot, {
              slot: "item.actions",
              item: { kind: "site", id: s.id, title: s.siteName },
              lang,
              ownerId: "wb-addon-sites"
            })
          );
        },
        footer: function(rr) {
          return h2(
            "div",
            { className: "wbs-form-foot" },
            h2("button", { type: "button", className: "wbs-btn", onClick: function() {
              rr.close();
            } }, text(lang, "close")),
            h2("div", { className: "wbs-grow" }),
            h2(
              "button",
              { type: "button", className: "wbs-btn", onClick: run(p.onSelect) },
              h2(Icon2, { name: "check-square", size: 13 }),
              text(lang, "pick")
            ),
            h2(
              "button",
              { type: "button", className: "wbs-btn", onClick: run(p.onEdit) },
              h2(Icon2, { name: "edit", size: 13 }),
              text(lang, "edit")
            ),
            h2(
              "button",
              { type: "button", className: "wbs-btn danger", onClick: run(p.onDelete) },
              h2(Icon2, { name: "trash", size: 13 }),
              text(lang, "del")
            )
          );
        }
      });
    }
    function openMenu(p) {
      var lang = p.lang || "zh";
      function run(fn) {
        return function() {
          p.store.pop("sites-menu");
          fn();
        };
      }
      p.store.push({
        id: "sites-menu",
        kind: "bottom",
        title: text(lang, "more"),
        render: function() {
          return h2(
            "div",
            { className: "wbs-sheet" },
            Row({ icon: "plus", label: text(lang, "newSite"), onClick: run(p.onCreate) }),
            Row({ icon: "folder-tree", label: text(lang, "directory"), meta: p.currentLabel || "", onClick: run(p.onTree) }),
            Row({ icon: "search", label: text(lang, "searchTitle"), onClick: run(p.onSearch) }),
            Row({
              icon: "filter",
              label: text(lang, "filterTitle"),
              meta: p.filterLabel || "",
              onClick: run(p.onFilter)
            }),
            Row({ icon: "check-square", label: text(lang, "pick"), onClick: run(p.onSelect) }),
            p.selectedCount ? Row({ icon: "trash", label: text(lang, "deleteSelected") + " (" + p.selectedCount + ")", danger: true, onClick: run(p.onDeleteSelected) }) : null
          );
        }
      });
    }
    function openAllLinks(p) {
      var lang = p.lang || "zh";
      var s = p.site;
      var info = cardVisibleLinks(s);
      p.store.push({
        id: "sites-links",
        kind: "full",
        title: text(lang, "linkListTitle"),
        render: function(rr) {
          return h2(
            "div",
            { className: "wbs-sheet wbs-linklist" },
            h2(
              "div",
              { className: "wbs-linklist-head" },
              h2("div", { className: "wbs-linklist-name", title: s.siteName }, s.siteName),
              h2("div", { className: "wbs-muted" }, text(lang, "linkCount", { n: info.total }))
            ),
            (s.siteLinks || []).map(function(l, i) {
              return h2(
                "div",
                { className: "wbs-linkrow-line" + (l.isDefault ? " def" : ""), key: i },
                h2(
                  "div",
                  { className: "wbs-linkrow-desc" },
                  l.isDefault ? h2(Icon2, { name: "star", size: 12 }) : null,
                  h2("span", null, l.description || "\u2014")
                ),
                h2(
                  "div",
                  { className: "wbs-linkrow-url" },
                  l.link ? h2("a", { href: l.link, target: "_blank", rel: "noreferrer noopener" }, l.link) : h2("span", { className: "wbs-muted" }, "\u2014"),
                  l.link ? h2("button", {
                    type: "button",
                    className: "wbs-btn sm",
                    title: text(lang, "copyLink"),
                    "aria-label": text(lang, "copyLink"),
                    onClick: function() {
                      clipboard.copyText(l.link).then(function(ok) {
                        if (p.showToast) p.showToast(ok ? text(lang, "copied") : text(lang, "opFail", { msg: "" }));
                      }).catch(function() {
                      });
                    }
                  }, h2(Icon2, { name: "copy", size: 13 })) : null
                )
              );
            }),
            null
          );
        },
        footer: function(rr) {
          return h2(
            "div",
            { className: "wbs-form-foot" },
            h2("div", { className: "wbs-grow" }),
            h2("button", { type: "button", className: "wbs-btn", onClick: function() {
              rr.close();
            } }, text(lang, "close"))
          );
        }
      });
    }
    function openAllDirs(p) {
      var lang = p.lang || "zh";
      var s = p.site;
      var dirs = s.dirs || [];
      p.store.push({
        id: "sites-dirs",
        kind: "full",
        title: text(lang, "dirsTitle"),
        render: function() {
          return h2(
            "div",
            { className: "wbs-sheet wbs-dirlist" },
            h2(
              "div",
              { className: "wbs-linklist-head" },
              h2("div", { className: "wbs-linklist-name", title: s.siteName }, s.siteName),
              h2("div", { className: "wbs-muted" }, text(lang, "dirCount", { n: dirs.length }))
            ),
            dirs.map(function(d) {
              var label = (d.path || []).map(function(x) {
                return x.name;
              }).join(" / ");
              return h2(
                "div",
                { className: "wbs-linkrow-line", key: d.id },
                h2("div", { className: "wbs-linkrow-desc" }, h2(Icon2, { name: "folder", size: 12 }), h2("span", null, label || d.name || "\u2014"))
              );
            })
          );
        },
        footer: function(rr) {
          return h2(
            "div",
            { className: "wbs-form-foot" },
            h2("div", { className: "wbs-grow" }),
            h2("button", { type: "button", className: "wbs-btn", onClick: function() {
              rr.close();
            } }, text(lang, "close"))
          );
        }
      });
    }
    module2.exports = { openSiteDetail, openMenu, openAllLinks, openAllDirs, Row };
  }
});

// packages/addons/sites/client/views/parts/main-parts.cjs
var require_main_parts = __commonJS({
  "packages/addons/sites/client/views/parts/main-parts.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    var Slot = kit.Slot;
    var flattenTree = kit.flattenTree;
    var cardVisibleLinks = kit.cardVisibleLinks;
    var errText = kit.errText;
    var callApi = kit.callApi;
    var SB = require_sticky_bar();
    var FC = require_filter_checklist();
    var morePanel = require_more_panel();
    function Actions(p) {
      var lang = p.lang;
      var s = p.site;
      var row = p.expandedRow || null;
      function toggle(type) {
        if (p.dense) {
          p.onOpenDetail(s);
          return;
        }
        p.onToggle(row && row.id === s.id && row.type === type ? null : { id: s.id, type });
      }
      return h2(
        "div",
        { className: "wbs-actions" },
        h2("button", {
          className: "wbs-btn sm",
          title: text(lang, "links") + " \xB7 " + String((s.siteLinks || []).length),
          "aria-label": text(lang, "links"),
          onClick: function() {
            toggle("links");
          }
        }, h2(Icon2, { name: "link", size: 12 })),
        h2("button", {
          className: "wbs-btn sm",
          title: text(lang, "dirs") + " \xB7 " + String((s.dirs || []).length),
          "aria-label": text(lang, "dirs"),
          onClick: function() {
            toggle("dirs");
          }
        }, h2(Icon2, { name: "folder", size: 12 })),
        h2(Slot, {
          slot: "item.actions",
          item: { kind: "site", id: s.id, title: s.siteName },
          lang,
          ownerId: "wb-addon-sites"
        }),
        h2("button", {
          className: "wbs-btn sm icononly",
          title: text(lang, "edit"),
          "aria-label": text(lang, "edit"),
          onClick: function() {
            p.onEdit(s);
          }
        }, h2(Icon2, { name: "edit", size: 13 })),
        h2("button", {
          className: "wbs-btn sm danger icononly",
          title: text(lang, "del"),
          "aria-label": text(lang, "del"),
          onClick: function() {
            p.onDelete(s);
          }
        }, h2(Icon2, { name: "trash", size: 13 }))
      );
    }
    function Detail(p) {
      var lang = p.lang;
      var s = p.site;
      var type = p.expandedRow ? p.expandedRow.type : "links";
      if (type === "links") {
        var info = cardVisibleLinks(s);
        var rows = p.compact ? info.links : s.siteLinks || [];
        if (!rows.length) return h2("div", { className: "wbs-muted" }, text(lang, "noLink"));
        return h2(
          "div",
          null,
          h2(
            "table",
            { className: "wbs-subtable" },
            h2("thead", null, h2(
              "tr",
              null,
              h2("th", null, text(lang, "linkDesc")),
              h2("th", null, text(lang, "linkUrl"))
            )),
            h2("tbody", null, rows.map(function(l, i) {
              return h2(
                "tr",
                { key: i },
                h2(
                  "td",
                  null,
                  l.isDefault ? h2("span", { className: "wbs-def", title: text(lang, "default") }, h2(Icon2, { name: "star", size: 11 })) : null,
                  l.description || "\u2014"
                ),
                h2("td", null, l.link ? h2("a", { href: l.link, target: "_blank", rel: "noreferrer noopener" }, l.link) : "\u2014")
              );
            }))
          ),
          p.compact && info.more ? h2("button", {
            type: "button",
            className: "wbs-btn sm",
            style: { marginTop: 6 },
            onClick: function() {
              morePanel.openAllLinks({ store: p.store, lang, site: s, showToast: p.showToast });
            }
          }, text(lang, "viewAllLinks", { n: info.total })) : null
        );
      }
      var dirs = s.dirs || [];
      if (!dirs.length) return h2("div", { className: "wbs-muted" }, text(lang, "noDirs"));
      var shown = p.compact ? dirs.slice(0, 3) : dirs;
      return h2(
        "div",
        null,
        h2("div", { className: "wbs-dirpath" }, shown.map(function(d) {
          var label = (d.path || []).map(function(x) {
            return x.name;
          }).join(" / ");
          return h2("div", { key: d.id }, h2(Icon2, { name: "folder", size: 12 }), label || d.name);
        })),
        p.compact && dirs.length > shown.length ? h2("button", {
          type: "button",
          className: "wbs-btn sm",
          style: { marginTop: 6 },
          onClick: function() {
            morePanel.openAllDirs({ store: p.store, lang, site: s });
          }
        }, text(lang, "moreDirs", { n: dirs.length - shown.length })) : null
      );
    }
    function BatchBar(p) {
      var lang = p.lang;
      var off = !p.count;
      return h2(SB.StickyBar, { h: h2, flow: "inline", tone: "accent", label: text(lang, "selectTitle", { n: p.count }) }, [
        h2("button", {
          key: "move",
          type: "button",
          className: "wbs-btn",
          disabled: off,
          onClick: p.onMove
        }, h2(Icon2, { name: "move", size: 14 }), text(lang, "moveTo")),
        h2("div", { key: "grow", className: "wbs-grow" }),
        h2("button", {
          key: "del",
          type: "button",
          className: "wbs-btn danger",
          disabled: off,
          onClick: p.onDelete
        }, h2(Icon2, { name: "trash", size: 14 }), text(lang, "deleteSelected"))
      ]);
    }
    function openMoveTo(d, ids) {
      callApi(d.api, "siteNodes.tree").then(function(rows) {
        var items = flattenTree(rows || [], 0).map(function(it) {
          return { id: String(it.node.id), name: it.node.name };
        });
        d.store.push({
          id: "sites-move",
          kind: "bottom",
          title: text(d.lang, "movePickTitle"),
          render: function(rr) {
            return h2(
              "div",
              { className: "wbs-sheet" },
              h2("div", { className: "wbs-note" }, text(d.lang, "movePickHint")),
              h2(FC, {
                items,
                selected: [],
                mode: "single",
                hideClear: true,
                disabledIds: [String(d.current.id)],
                searchPlaceholder: text(d.lang, "search"),
                emptyText: text(d.lang, "noDirs"),
                noMatchText: text(d.lang, "tagNoMatch"),
                title: text(d.lang, "directory"),
                groupLabel: text(d.lang, "movePickTitle"),
                onPick: function(id) {
                  rr.close();
                  moveInto(d, ids, String(id));
                }
              })
            );
          }
        });
      }).catch(function(e) {
        d.showToast(text(d.lang, "opFail", { msg: errText(e) }), "err");
      });
    }
    function moveInto(d, ids, targetId) {
      var chain = Promise.resolve();
      var done = 0;
      ids.forEach(function(id) {
        chain = chain.then(function() {
          var site = null;
          for (var i = 0; i < d.sites.length; i += 1) if (d.sites[i].id === id) site = d.sites[i];
          var dirs = site && site.dirs ? site.dirs.map(function(x) {
            return String(x.id);
          }) : [];
          if (dirs.indexOf(targetId) < 0) dirs = dirs.concat([targetId]);
          return callApi(d.api, "sites.update", { id, dirIds: dirs }).then(function() {
            done += 1;
          });
        });
      });
      chain.then(function() {
        d.showToast(text(d.lang, "movePicked", { n: done }));
        d.onDone();
      }).catch(function(e) {
        d.showToast(text(d.lang, "opFail", { msg: errText(e) }), "err");
      });
    }
    module2.exports = {
      Actions,
      Detail,
      BatchBar,
      openMoveTo,
      moveInto
    };
  }
});

// packages/addons/sites/client/views/layouts/shell-parts.cjs
var require_shell_parts = __commonJS({
  "packages/addons/sites/client/views/layouts/shell-parts.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var text = kit.text;
    var Icon2 = kit.Icon;
    var MP = require_main_parts();
    var TB = require_topbar();
    function Root(p) {
      var m = p.m;
      return h2(
        "div",
        { className: "wbs-root wb-fill wbs-" + p.layout + (p.cls ? " " + p.cls : ""), "data-wb-tier": p.layout },
        p.children,
        m.overlays()
      );
    }
    function ErrorStrip(p) {
      return p.m.error ? h2("div", { className: "wbs-error", role: "alert" }, p.m.error) : null;
    }
    function SelectTopbar(p) {
      var m = p.m;
      return TB.SelectBar({
        lang: m.lang,
        count: m.selectedIds.length,
        allSelected: m.allSelected,
        onToggleAll: m.toggleAll,
        onExit: m.exitSelect
      });
    }
    function BatchBar(p) {
      var m = p.m;
      if (!m.selectOn) return null;
      return MP.BatchBar({
        lang: m.lang,
        count: m.selectedIds.length,
        onMove: m.batchMove,
        onDelete: m.deleteSelected
      });
    }
    function FilterNote(p) {
      var m = p.m;
      if (!m.filtered) return null;
      var lang = m.lang;
      var bits = [];
      if (m.textQuery) bits.push(text(lang, "search") + "\uFF1A" + m.textQuery);
      if (m.tagFilter.length) bits.push(text(lang, "tagFilter") + " \xB7 " + m.tagFilter.length);
      return h2(
        "div",
        { className: "wbs-filtersum" },
        h2(Icon2, { name: "filter", size: 12 }),
        h2("span", { className: "wbs-filtersum-text" }, bits.join(" \xB7 ")),
        h2("button", { type: "button", className: "wbs-mini", onClick: m.clearFilter }, text(lang, "clearFilter"))
      );
    }
    function Crumbs(p) {
      var m = p.m;
      return TB.Crumbs({
        lang: m.lang,
        current: m.current,
        crumbsRef: p.crumbsRef,
        onHome: function() {
          m.selectDir("0");
        },
        onCrumb: m.selectCrumb
      });
    }
    function useListScroll(m) {
      var ref = React2.useRef(null);
      React2.useEffect(function() {
        var box = ref.current;
        if (box) box.scrollTop = m.listScroll || 0;
      }, []);
      return {
        ref,
        onScroll: function(e) {
          m.setListScroll(e.currentTarget.scrollTop);
        }
      };
    }
    function NewSiteButton(p) {
      var m = p.m;
      return h2(
        "button",
        { type: "button", className: "wbs-btn primary", onClick: m.openCreate },
        h2(kit.Icon, { name: "plus", size: 14 }),
        text(m.lang, "newSite")
      );
    }
    module2.exports = {
      Root,
      ErrorStrip,
      SelectTopbar,
      BatchBar,
      FilterNote,
      Crumbs,
      useListScroll,
      NewSiteButton
    };
  }
});

// packages/addons/sites/client/views/parts/tree-data.cjs
var require_tree_data = __commonJS({
  "packages/addons/sites/client/views/parts/tree-data.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var useState = React2.useState;
    var useRef = React2.useRef;
    var kit = require_kit();
    var text = kit.text;
    var errText = kit.errText;
    var callApi = kit.callApi;
    function useTree(d) {
      var api = d.api;
      var lang = d.lang;
      var [kids, setKids] = useState({});
      var kidsRef = useRef({});
      var [expanded, setExpanded] = useState({});
      function refreshTree() {
        return callApi(api, "siteNodes.children", { id: 0 }).then(function(root) {
          var map = { "0": root || [] };
          var ids = Object.keys(kidsRef.current).filter(function(id) {
            return id !== "0";
          });
          return Promise.all(ids.map(function(id) {
            return callApi(api, "siteNodes.children", { id }).then(function(rows) {
              map[id] = rows || [];
            }).catch(function() {
            });
          })).then(function() {
            kidsRef.current = map;
            setKids(map);
          });
        }).catch(function(e) {
          d.showToast(text(lang, "loadFail", { msg: errText(e) }), "err");
        });
      }
      function loadChildren(id) {
        return callApi(api, "siteNodes.children", { id }).then(function(rows) {
          var map = Object.assign({}, kidsRef.current);
          map[id] = rows || [];
          kidsRef.current = map;
          setKids(map);
        });
      }
      function toggleNode(node) {
        var open = !!expanded[node.id];
        if (!open && !Object.prototype.hasOwnProperty.call(kidsRef.current, node.id)) {
          loadChildren(node.id).catch(function(e) {
            d.showToast(errText(e), "err");
          });
        }
        setExpanded(function(prev) {
          var next = Object.assign({}, prev);
          if (open) delete next[node.id];
          else next[node.id] = true;
          return next;
        });
      }
      function expandNode(id) {
        setExpanded(function(prev) {
          var next = Object.assign({}, prev);
          next[String(id)] = true;
          return next;
        });
      }
      return {
        kids,
        kidsRef,
        expanded,
        setExpanded,
        refreshTree,
        loadChildren,
        toggleNode,
        expandNode
      };
    }
    module2.exports = { useTree };
  }
});

// packages/addons/sites/client/views/panels/filter-panel.cjs
var require_filter_panel = __commonJS({
  "packages/addons/sites/client/views/panels/filter-panel.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    var callApi = kit.callApi;
    var FilterChecklist = require_filter_checklist();
    var SORTS = [
      { key: "update_time", label: "sortUpdate" },
      { key: "create_time", label: "sortCreate" },
      { key: "site_name", label: "sortName" }
    ];
    var SIZES = [16, 30, 50];
    function makeDraft(init) {
      var listeners = [];
      var d = {
        text: init.text || "",
        tags: (init.tags || []).slice(),
        sortCol: init.sortCol,
        sortOrder: init.sortOrder,
        pageSize: init.pageSize,
        items: [],
        query: "",
        loading: true
      };
      d.subscribe = function(fn) {
        listeners.push(fn);
        return function() {
          listeners = listeners.filter(function(x) {
            return x !== fn;
          });
        };
      };
      d.emit = function() {
        listeners.slice().forEach(function(fn) {
          fn();
        });
      };
      return d;
    }
    function useWatch(draft) {
      var st = React2.useState(0);
      var bump = st[1];
      React2.useEffect(function() {
        return draft.subscribe(function() {
          bump(function(n) {
            return n + 1;
          });
        });
      }, []);
      return draft;
    }
    function FilterBody(p) {
      var draft = useWatch(p.draft);
      var lang = p.lang;
      return h2(
        "div",
        { className: "wbs-filter" },
        h2(
          "div",
          { className: "wbs-filter-sec" },
          h2("div", { className: "wbs-filter-title" }, h2(Icon2, { name: "arrow-up-down", size: 13 }), text(lang, "sortLabel")),
          h2(
            "div",
            { className: "wbs-seg", role: "group", "aria-label": text(lang, "sortLabel") },
            SORTS.map(function(o) {
              var on = draft.sortCol === o.key;
              return h2("button", {
                key: o.key,
                type: "button",
                className: "wbs-segbtn" + (on ? " on" : ""),
                "aria-pressed": on ? "true" : "false",
                onClick: function() {
                  p.setSort(o.key);
                }
              }, text(lang, o.label), on ? h2(Icon2, { name: draft.sortOrder === "asc" ? "arrow-up" : "arrow-down", size: 11 }) : null);
            })
          ),
          h2(
            "button",
            {
              type: "button",
              className: "wbs-btn sm",
              style: { marginTop: 8 },
              onClick: function() {
                p.setOrder(draft.sortOrder === "asc" ? "desc" : "asc");
              }
            },
            h2(Icon2, { name: draft.sortOrder === "asc" ? "arrow-up" : "arrow-down", size: 12 }),
            draft.sortOrder === "asc" ? text(lang, "sortAsc") : text(lang, "sortDesc")
          )
        ),
        h2(
          "div",
          { className: "wbs-filter-sec" },
          h2("div", { className: "wbs-filter-title" }, h2(Icon2, { name: "arrow-up-down", size: 13 }), text(lang, "perPage")),
          h2(
            "div",
            { className: "wbs-seg", role: "group", "aria-label": text(lang, "perPage") },
            SIZES.map(function(n) {
              var on = Number(draft.pageSize) === n;
              return h2("button", {
                key: n,
                type: "button",
                className: "wbs-segbtn" + (on ? " on" : ""),
                "aria-pressed": on ? "true" : "false",
                onClick: function() {
                  p.setPageSize(n);
                }
              }, String(n));
            })
          )
        ),
        h2(
          "div",
          { className: "wbs-filter-sec" },
          h2("div", { className: "wbs-filter-title" }, h2(Icon2, { name: "tag", size: 13 }), text(lang, "tagFilter")),
          h2(FilterChecklist, {
            items: draft.items,
            selected: draft.tags,
            loading: draft.loading,
            query: draft.query,
            onQuery: p.onQuery,
            onToggle: p.onToggleTag,
            onClear: p.onClearTags,
            searchPlaceholder: text(lang, "tagSearchPlaceholder"),
            emptyText: text(lang, "noTags"),
            noMatchText: text(lang, "tagNoMatch"),
            title: text(lang, "allTags"),
            selectedText: text(lang, "tagSelected"),
            clearText: text(lang, "clear"),
            loadingText: text(lang, "loading")
          })
        )
      );
    }
    function FilterFoot(p) {
      var draft = useWatch(p.draft);
      return h2(
        "div",
        { className: "wbs-form-foot" },
        h2("button", { type: "button", className: "wbs-btn", onClick: p.onReset }, text(p.lang, "reset")),
        h2("div", { className: "wbs-grow" }),
        h2("button", { type: "button", className: "wbs-btn primary", onClick: p.onApply }, text(p.lang, "applyN", { n: draft.tags.length }))
      );
    }
    function openFilterPanel(p) {
      var lang = p.lang || "zh";
      var draft = makeDraft(p.value || {});
      var queryTimer = null;
      function loadTags(query) {
        draft.loading = true;
        draft.emit();
        callApi(p.api, "siteTags.search", { text: query || "", pageSize: 200 }).then(function(r) {
          draft.items = (r && r.records || []).map(function(t) {
            return { id: String(t.id), name: t.name, meta: t.refCount };
          });
          draft.loading = false;
          draft.emit();
        }).catch(function() {
          draft.items = [];
          draft.loading = false;
          draft.emit();
        });
      }
      loadTags("");
      p.store.push({
        id: "sites-filter",
        kind: "bottom",
        title: text(lang, "filterTitle"),
        render: function() {
          return h2(FilterBody, {
            draft,
            lang,
            setText: function(t) {
              draft.text = t;
              draft.emit();
            },
            onQuery: function(q) {
              draft.query = q;
              draft.emit();
              if (queryTimer) clearTimeout(queryTimer);
              queryTimer = setTimeout(function() {
                loadTags(q);
              }, 220);
            },
            onToggleTag: function(id) {
              var key = String(id);
              if (draft.tags.indexOf(key) >= 0) draft.tags = draft.tags.filter(function(x) {
                return x !== key;
              });
              else draft.tags = draft.tags.concat([key]);
              draft.emit();
            },
            onClearTags: function() {
              draft.tags = [];
              draft.emit();
            },
            setSort: function(col) {
              draft.sortCol = col;
              draft.emit();
            },
            setOrder: function(o) {
              draft.sortOrder = o;
              draft.emit();
            },
            setPageSize: function(n) {
              draft.pageSize = n;
              draft.emit();
            }
          });
        },
        footer: function(rr) {
          return h2(FilterFoot, {
            draft,
            lang,
            onReset: function() {
              p.store.pop("sites-filter");
              if (p.onReset) p.onReset();
            },
            onApply: function() {
              p.store.pop("sites-filter");
              if (p.onApply) p.onApply({
                text: draft.text,
                tags: draft.tags.slice(),
                sortCol: draft.sortCol,
                sortOrder: draft.sortOrder,
                pageSize: draft.pageSize
              });
            }
          });
        }
      });
    }
    module2.exports = { openFilterPanel };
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

// packages/addons/sites/client/views/panels/form-steps.cjs
var require_form_steps = __commonJS({
  "packages/addons/sites/client/views/panels/form-steps.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    var errText = kit.errText;
    var callApi = kit.callApi;
    var flattenTree = kit.flattenTree;
    var pickFirstError = kit.pickFirstError;
    function str(v) {
      return String(v === void 0 || v === null ? "" : v);
    }
    function createFormModel(props) {
      var api = props.api;
      var lang = props.lang || "zh";
      var mode = props.mode === "edit" ? "edit" : "create";
      var site = props.site || null;
      var current = props.current || { id: "0", path: [] };
      var tagOn = !!props.tagOn;
      var listeners = [];
      var timer = null;
      var m = {
        api,
        lang,
        mode,
        site,
        tagOn,
        title: mode === "edit" ? text(lang, "editTitle") : text(lang, "createTitle"),
        name: site ? str(site.siteName) : "",
        desc: site ? str(site.description) : "",
        links: site && site.siteLinks && site.siteLinks.length ? site.siteLinks.map(function(l) {
          return { description: str(l.description), link: str(l.link) };
        }) : [{ description: "", link: "" }],
        defaultIdx: (function() {
          if (site && site.siteLinks) {
            var i = site.siteLinks.findIndex(function(l) {
              return l.isDefault;
            });
            if (i >= 0) return i;
          }
          return 0;
        })(),
        dirTree: [],
        dirIds: site && site.dirs && site.dirs.length ? site.dirs.map(function(d) {
          return str(d.id);
        }) : current.id !== "0" ? [str(current.id)] : [],
        tags: site && site.tags ? site.tags.slice() : [],
        tagQuery: "",
        tagResults: [],
        error: "",
        saving: false,
        idx: 0,
        maxVisited: 0
      };
      m.flatDirs = [];
      m.subscribe = function(fn) {
        listeners.push(fn);
        return function() {
          listeners = listeners.filter(function(x) {
            return x !== fn;
          });
        };
      };
      m.emit = function() {
        listeners.slice().forEach(function(fn) {
          try {
            fn();
          } catch (e) {
          }
        });
      };
      m.steps = [
        {
          key: "basic",
          label: text(lang, "step1"),
          field: "site-name",
          render: function(hh) {
            return hh(
              "div",
              { className: "wbctl-form" },
              hh(
                "div",
                { className: "wbs-field" },
                hh("label", { className: "wbs-label" }, text(lang, "siteName")),
                hh("input", {
                  className: "wbs-input",
                  "data-field": "site-name",
                  value: m.name,
                  placeholder: text(lang, "siteNamePh"),
                  onChange: function(e) {
                    m.name = e.target.value;
                    m.emit();
                  }
                })
              ),
              hh(
                "div",
                { className: "wbs-field" },
                hh("label", { className: "wbs-label" }, text(lang, "desc")),
                hh("textarea", {
                  className: "wbs-textarea",
                  rows: 2,
                  value: m.desc,
                  placeholder: text(lang, "descPh"),
                  onChange: function(e) {
                    m.desc = e.target.value;
                    m.emit();
                  }
                })
              ),
              hh(
                "div",
                { className: "wbs-field full" },
                hh("label", { className: "wbs-label" }, text(lang, "linkList")),
                m.links.map(function(l, i) {
                  return hh(
                    "div",
                    { className: "wbs-linkrow", key: i },
                    hh("input", {
                      className: "wbs-input",
                      "data-field": "link-desc-" + i,
                      value: l.description,
                      placeholder: text(lang, "linkDesc"),
                      onChange: function(e) {
                        m.links[i].description = e.target.value;
                        m.emit();
                      }
                    }),
                    hh("input", {
                      className: "wbs-input",
                      "data-field": "link-url-" + i,
                      value: l.link,
                      placeholder: text(lang, "linkUrl"),
                      onChange: function(e) {
                        m.links[i].link = e.target.value;
                        m.emit();
                      }
                    }),
                    hh(
                      "label",
                      { className: "wbs-radio", title: text(lang, "setDefault") },
                      hh("input", {
                        type: "radio",
                        name: "wbs-default-link",
                        checked: m.defaultIdx === i,
                        onChange: function() {
                          m.defaultIdx = i;
                          m.emit();
                        }
                      }),
                      text(lang, "default")
                    ),
                    hh("button", { type: "button", className: "wbs-mini", title: text(lang, "removeLink"), onClick: function() {
                      m.removeLink(i);
                    } }, hh(Icon2, { name: "x", size: 13 }))
                  );
                }),
                hh("button", { type: "button", className: "wbs-btn sm", onClick: function() {
                  m.addLink();
                } }, hh(Icon2, { name: "plus", size: 13 }), text(lang, "addLink"))
              )
            );
          },
          validate: function() {
            return str(m.name).trim() ? "" : text(lang, "requiredName");
          }
        },
        {
          key: "dirs",
          label: text(lang, "step2"),
          field: "dir-list",
          render: function(hh) {
            return hh(
              "div",
              { className: "wbs-field" },
              hh("div", { className: "wbs-label" }, text(lang, "chooseDirs")),
              !m.flatDirs.length ? hh("div", { className: "wbs-note" }, text(lang, "noDirs")) : hh(
                "div",
                { className: "wbs-dirlist", "data-field": "dir-list" },
                m.flatDirs.map(function(item) {
                  var id = str(item.node.id);
                  return hh(
                    "label",
                    { key: id, className: "wbs-dircheck", style: { paddingLeft: 6 + item.depth * 16 } },
                    hh("input", { type: "checkbox", checked: m.dirIds.indexOf(id) >= 0, onChange: function() {
                      m.toggleDir(id);
                    } }),
                    hh("span", null, item.node.name)
                  );
                })
              ),
              hh("div", { className: "wbs-note", style: { marginTop: 8 } }, "\u7AD9\u70B9\u53EF\u540C\u65F6\u6302\u5728\u591A\u4E2A\u76EE\u5F55\u4E0B\uFF1B\u5217\u8868\u53EA\u663E\u793A\u76F4\u63A5\u6302\u5728\u8BE5\u76EE\u5F55\u7684\u7AD9\u70B9\uFF0C\u4E0D\u542B\u5B50\u76EE\u5F55\u3002")
            );
          },
          validate: function() {
            return m.dirIds.length ? "" : text(lang, "requiredDirs");
          }
        },
        tagOn ? {
          key: "tags",
          label: text(lang, "step3"),
          optional: true,
          field: "tag-search",
          render: function(hh) {
            return hh(
              "div",
              { className: "wbs-field" },
              hh("div", { className: "wbs-label" }, text(lang, "chooseTags")),
              m.tags.length ? hh("div", { className: "wbs-chips" }, m.tags.map(function(t) {
                return hh(
                  "span",
                  { className: "wbs-chip", key: t.id },
                  t.name,
                  hh("button", { type: "button", onClick: function() {
                    m.toggleTag(t);
                  }, title: text(lang, "remove") }, hh(Icon2, { name: "x", size: 12 }))
                );
              })) : hh("div", { className: "wbs-note" }, "\u6682\u672A\u9009\u62E9\u6807\u7B7E"),
              hh(
                "div",
                { className: "wbs-tagsearch", style: { marginTop: 10 } },
                hh("input", {
                  className: "wbs-input",
                  "data-field": "tag-search",
                  value: m.tagQuery,
                  placeholder: text(lang, "tagSearch"),
                  onChange: function(e) {
                    m.setTagQuery(e.target.value);
                  }
                })
              ),
              hh("div", { className: "wbs-tagresults" }, m.tagResults.length ? m.tagResults.map(function(t) {
                var on = m.tags.some(function(x) {
                  return x.id === t.id;
                });
                return hh(
                  "button",
                  { key: t.id, type: "button", className: "wbs-tagresult" + (on ? " on" : ""), onClick: function() {
                    m.toggleTag(t);
                  } },
                  hh(Icon2, { name: on ? "check" : "plus", size: 12 }),
                  hh("span", null, t.name)
                );
              }) : hh("div", { className: "wbs-note", style: { padding: 6 } }, text(lang, "noTags"))),
              hh("div", { className: "wbs-note", style: { marginTop: 8 } }, "\u6807\u7B7E\u7531\u6807\u7B7E\u5B50\u63D2\u4EF6\u63D0\u4F9B\uFF0C\u53EF\u591A\u9009\u3002")
            );
          },
          validate: function() {
            return "";
          }
        } : null
      ].filter(Boolean);
      m.toggleDir = function(id) {
        if (m.dirIds.indexOf(id) >= 0) m.dirIds = m.dirIds.filter(function(x) {
          return x !== id;
        });
        else m.dirIds = m.dirIds.concat([id]);
        m.emit();
      };
      m.toggleTag = function(tag) {
        if (m.tags.some(function(x) {
          return x.id === tag.id;
        })) m.tags = m.tags.filter(function(x) {
          return x.id !== tag.id;
        });
        else m.tags = m.tags.concat([tag]);
        m.emit();
      };
      m.addLink = function() {
        m.links = m.links.concat([{ description: "", link: "" }]);
        m.emit();
      };
      m.removeLink = function(index) {
        var next = m.links.filter(function(_, i) {
          return i !== index;
        });
        m.links = next.length ? next : [{ description: "", link: "" }];
        if (m.defaultIdx === index) m.defaultIdx = 0;
        else if (m.defaultIdx > index) m.defaultIdx = m.defaultIdx - 1;
        m.emit();
      };
      m.setTagQuery = function(v) {
        m.tagQuery = v;
        m.emit();
        if (timer) clearTimeout(timer);
        if (!tagOn) return;
        timer = setTimeout(function() {
          timer = null;
          callApi(api, "siteTags.search", { text: m.tagQuery, pageSize: 50 }).then(function(r) {
            m.tagResults = r && r.records || [];
            m.emit();
          }).catch(function() {
            m.tagResults = [];
            m.emit();
          });
        }, 220);
      };
      function snapshot() {
        return JSON.stringify({
          n: m.name,
          d: m.desc,
          l: m.links.map(function(l) {
            return [str(l.description), str(l.link)];
          }),
          def: m.defaultIdx,
          dirs: m.dirIds.slice().sort(),
          tags: m.tags.map(function(t) {
            return str(t.id);
          }).sort()
        });
      }
      var initial = snapshot();
      m.dirty = function() {
        return snapshot() !== initial;
      };
      m.payload = function() {
        var siteLinks = m.links.filter(function(l) {
          return str(l.link).trim() || str(l.description).trim();
        }).map(function(l, i) {
          return { description: str(l.description).trim(), link: str(l.link).trim(), isDefault: i === m.defaultIdx };
        });
        var body = {
          siteName: str(m.name).trim(),
          description: str(m.desc).trim(),
          siteLinks,
          dirIds: m.dirIds
        };
        if (tagOn) body.tagIds = m.tags.map(function(t) {
          return t.id;
        });
        return body;
      };
      m.firstError = function() {
        return pickFirstError(m.steps);
      };
      m.goTo = function(i) {
        var max = Math.max(m.maxVisited, i);
        m.idx = Math.max(0, Math.min(m.steps.length - 1, i));
        m.maxVisited = Math.max(0, Math.min(m.steps.length - 1, max));
        m.emit();
      };
      m.next = function() {
        var step = m.steps[m.idx];
        var bad = step && step.validate ? step.validate() : "";
        if (bad) {
          m.error = bad;
          m.emit();
          return;
        }
        m.error = "";
        if (m.idx < m.steps.length - 1) {
          m.goTo(m.idx + 1);
          return;
        }
        m.save();
      };
      m.save = function() {
        var bad = m.firstError();
        if (bad) {
          m.idx = bad.index;
          m.maxVisited = Math.max(m.maxVisited, bad.index);
          m.error = bad.message;
          m.emit();
          if (props.onLocate) props.onLocate(bad);
          return Promise.resolve(false);
        }
        m.saving = true;
        m.error = "";
        m.emit();
        var body = m.payload();
        var p = mode === "edit" && site ? callApi(api, "sites.update", Object.assign({ id: site.id }, body)) : callApi(api, "sites.create", body);
        return p.then(function() {
          m.saving = false;
          m.emit();
          if (props.onSaved) props.onSaved();
          return true;
        }).catch(function(e) {
          m.saving = false;
          m.error = errText(e);
          m.emit();
          return false;
        });
      };
      m.destroy = function() {
        if (timer) clearTimeout(timer);
        listeners = [];
      };
      callApi(api, "siteNodes.tree").then(function(rows) {
        m.dirTree = rows || [];
        m.flatDirs = flattenTree(m.dirTree, 0);
        m.emit();
      }).catch(function(e) {
        m.error = errText(e);
        m.emit();
      });
      if (tagOn) m.setTagQuery("");
      return m;
    }
    function useWatch(model) {
      var st = React2.useState(0);
      var bump = st[1];
      React2.useEffect(function() {
        return model.subscribe(function() {
          bump(function(n) {
            return n + 1;
          });
        });
      }, []);
      return model;
    }
    module2.exports = { createFormModel, useWatch };
  }
});

// packages/addons/sites/client/views/panels/form-panel.cjs
var require_form_panel = __commonJS({
  "packages/addons/sites/client/views/panels/form-panel.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var text = kit.text;
    var Steps = require_stepper().Steps;
    var formSteps = require_form_steps();
    var createFormModel = formSteps.createFormModel;
    var useWatch = formSteps.useWatch;
    function FormBody(p) {
      var m = useWatch(p.m);
      var step = m.steps[m.idx];
      return h2(
        "div",
        { className: "wbs-form-panel" },
        m.steps.length > 1 ? h2("div", { className: "wbs-form-steps" }, h2(Steps, {
          h: h2,
          label: text(m.lang, "step1"),
          steps: m.steps.map(function(s) {
            return { key: s.key, label: s.label };
          }),
          current: m.idx,
          maxVisited: Math.max(m.maxVisited, m.idx),
          onJump: function(i) {
            m.goTo(i);
          }
        })) : null,
        h2("div", {
          className: "wbs-form-body",
          // 单行输入上按回车等于「下一步 / 保存」；多行文本框保持换行。
          onKeyDown: function(e) {
            if (e.key !== "Enter") return;
            var tag = e.target && e.target.tagName;
            if (tag !== "INPUT") return;
            e.preventDefault();
            if (m.idx < m.steps.length - 1) m.next();
            else m.save();
          }
        }, step ? step.render(h2) : null)
      );
    }
    function FormFoot(p) {
      var m = useWatch(p.m);
      var last = m.idx >= m.steps.length - 1;
      return h2(
        "div",
        { className: "wbs-form-foot" },
        h2("button", {
          className: "wbs-btn",
          type: "button",
          disabled: m.saving,
          onClick: function() {
            if (m.idx > 0) m.goTo(m.idx - 1);
            else p.onCancel();
          }
        }, m.idx > 0 ? text(m.lang, "back") : text(m.lang, "cancel")),
        h2("div", { className: "wbs-form-err", role: "alert" }, m.error || ""),
        h2("button", {
          className: "wbs-btn primary",
          type: "button",
          disabled: m.saving,
          "aria-busy": m.saving ? "true" : void 0,
          onClick: function() {
            if (last) m.save();
            else m.next();
          }
        }, last ? m.saving ? text(m.lang, "saving") : text(m.lang, "save") : text(m.lang, "nextStep"))
      );
    }
    function locateField(bad) {
      if (typeof document === "undefined") return;
      setTimeout(function() {
        var node = document.querySelector('.wbs-form-body [data-field="' + bad.field + '"]');
        if (!node) return;
        if (node.scrollIntoView) node.scrollIntoView({ block: "center" });
        var focusable = node.tagName === "INPUT" || node.tagName === "TEXTAREA" ? node : node.querySelector && node.querySelector("input");
        if (focusable && focusable.focus) focusable.focus({ preventScroll: true });
      }, 0);
    }
    function openSiteForm(p) {
      var lang = p.lang || "zh";
      var model;
      var closed = false;
      function close() {
        if (closed) return;
        closed = true;
        model.destroy();
        p.store.pop("sites-form");
      }
      model = createFormModel({
        api: p.api,
        lang,
        mode: p.mode,
        site: p.site,
        current: p.current,
        tagOn: p.tagOn,
        onLocate: locateField,
        onSaved: function() {
          close();
          if (p.onSaved) p.onSaved();
        }
      });
      function requestClose() {
        if (model.saving) return;
        if (!model.dirty()) {
          close();
          return;
        }
        p.store.push({
          id: "sites-form-confirm",
          kind: "dialog",
          title: text(lang, "unsavedTitle"),
          render: function(rr) {
            return h2(
              "div",
              { className: "wbs-sheet" },
              h2("div", { className: "wbs-note", style: { padding: "2px 10px 10px" } }, text(lang, "unsavedText")),
              h2(
                "div",
                { className: "wbs-form-foot" },
                h2("button", { className: "wbs-btn", type: "button", onClick: function() {
                  rr.close();
                } }, text(lang, "keepEditing")),
                h2("div", { className: "wbs-grow" }),
                h2("button", {
                  className: "wbs-btn danger",
                  type: "button",
                  onClick: function() {
                    rr.close();
                    close();
                  }
                }, text(lang, "discard"))
              )
            );
          }
        });
      }
      p.store.push({
        id: "sites-form",
        kind: "full",
        title: model.title,
        dismissible: false,
        headExtra: h2("button", {
          className: "wbs-mini",
          type: "button",
          title: text(lang, "cancel"),
          "aria-label": text(lang, "cancel"),
          onClick: requestClose
        }, h2(kit.Icon, { name: "x", size: 16 })),
        render: function() {
          return h2(FormBody, { m: model });
        },
        footer: function() {
          return h2(FormFoot, { m: model, onCancel: requestClose });
        }
      });
      return model;
    }
    module2.exports = { openSiteForm, FormBody, FormFoot };
  }
});

// wb-shared:quick-menu
var require_quick_menu = __commonJS({
  "wb-shared:quick-menu"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Aquick-menu \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "quick-menu")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 quick-menu\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["quick-menu"];
  }
});

// packages/addons/sites/client/views/parts/dir-browser.cjs
var require_dir_browser = __commonJS({
  "packages/addons/sites/client/views/parts/dir-browser.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    var QM = require_quick_menu();
    var ROOT = { id: "0", name: "" };
    function crumbList(m) {
      var path = m.current.path || [];
      if (!path.length) return [ROOT];
      return [ROOT].concat(path.map(function(n) {
        return { id: String(n.id), name: n.name };
      }));
    }
    function DirRow(p) {
      var node = p.node;
      var lang = p.lang;
      return h2(
        "div",
        { className: "wbs-dirrow" + (p.active ? " cur" : ""), "data-dir-id": String(node.id) },
        h2(
          "button",
          { type: "button", className: "wbs-dirrow-main", onClick: p.onEnter },
          h2(Icon2, { name: "folder", size: 16 }),
          h2("span", { className: "wbs-dirrow-name", title: node.name }, node.name),
          p.active ? h2("span", { className: "wbs-dirrow-cur" }, text(lang, "curDir")) : null,
          h2(Icon2, { name: "chevron-right", size: 14 })
        ),
        h2("button", {
          type: "button",
          className: "wbs-btn icononly wbs-iconbtn",
          title: text(lang, "more"),
          "aria-label": text(lang, "more"),
          onClick: p.onMenu
        }, h2(Icon2, { name: "more-horizontal", size: 16 }))
      );
    }
    function DirBrowser(p) {
      var m = p.m;
      var lang = m.lang;
      var drillPair = React2.useState(crumbList(m));
      var drill = drillPair[0];
      var setDrill = drillPair[1];
      var menuPair = React2.useState(null);
      var menu = menuPair[0];
      var setMenu = menuPair[1];
      var here = drill[drill.length - 1];
      var kids = m.tree.kids[here.id] || [];
      React2.useEffect(function() {
        if (!Object.prototype.hasOwnProperty.call(m.tree.kids, here.id)) {
          m.tree.loadChildren(here.id).catch(function() {
          });
        }
      }, [here.id]);
      function enter(node) {
        setDrill(drill.concat([{ id: String(node.id), name: node.name }]));
      }
      function close() {
        p.store.pop("sites-dirs");
      }
      function pickHere() {
        m.selectDir(here.id);
        close();
      }
      function openMenu(e, node) {
        var rect = null;
        if (e && e.currentTarget && e.currentTarget.getBoundingClientRect) {
          var r = e.currentTarget.getBoundingClientRect();
          rect = { left: r.left, top: r.top, bottom: r.bottom, width: r.width, height: r.height };
        }
        setMenu({ node, rect });
      }
      var rows = kids.map(function(node) {
        return h2(DirRow, {
          key: String(node.id),
          node,
          lang,
          active: m.current.id === String(node.id),
          onEnter: function() {
            enter(node);
          },
          onMenu: function(e) {
            e.stopPropagation();
            openMenu(e, node);
          }
        });
      });
      return h2(
        "div",
        { className: "wbs-dirscreen" },
        h2(
          "div",
          { className: "wbs-crumbs wbs-dirbar" },
          drill.map(function(node, i) {
            var last = i === drill.length - 1;
            return h2(
              React2.Fragment,
              { key: node.id + "-" + i },
              i > 0 ? h2("span", { className: "wbs-sep", "aria-hidden": "true" }, h2(Icon2, { name: "chevron-right", size: 11 })) : null,
              h2(
                "button",
                {
                  type: "button",
                  className: "wbs-crumb" + (last ? " cur" : ""),
                  title: node.name || text(lang, "all"),
                  onClick: function() {
                    setDrill(drill.slice(0, i + 1));
                  }
                },
                h2(Icon2, { name: i === 0 ? "house" : last ? "folder-open" : "folder", size: 12 }),
                h2("span", null, node.name || text(lang, "all"))
              )
            );
          })
        ),
        rows.length ? h2("div", { className: "wbs-dirlayer" }, rows) : h2(
          "div",
          { className: "wbs-dirrow-empty" },
          h2(Icon2, { name: "folder-open", size: 22 }),
          h2("b", null, text(lang, "noSubDirs")),
          h2("span", null, text(lang, "noSubDirsHint"))
        ),
        h2(
          "div",
          { className: "wbs-dirscreen-foot" },
          h2("button", {
            type: "button",
            className: "wbs-btn",
            onClick: function() {
              m.openDirDlg({ mode: "create", parentId: here.id, name: "" });
            }
          }, h2(Icon2, { name: "folder-plus", size: 14 }), text(lang, "addChild")),
          h2("div", { className: "wbs-grow" }),
          h2(
            "button",
            { type: "button", className: "wbs-btn primary", onClick: pickHere },
            h2(Icon2, { name: "check", size: 14 }),
            text(lang, "useThisDir")
          )
        ),
        menu ? h2(QM.QuickMenu, {
          h: h2,
          React: React2,
          anchorRect: menu.rect,
          x: menu.rect ? void 0 : 8,
          y: menu.rect ? void 0 : 8,
          items: [
            {
              key: "create",
              label: text(lang, "addChild"),
              onSelect: function() {
                var node = menu.node;
                setMenu(null);
                m.openDirDlg({ mode: "create", parentId: String(node.id), name: "" });
              }
            },
            {
              key: "rename",
              label: text(lang, "rename"),
              onSelect: function() {
                var node = menu.node;
                setMenu(null);
                m.openDirDlg({ mode: "rename", id: String(node.id), name: node.name });
              }
            },
            {
              key: "delete",
              label: text(lang, "remove"),
              tone: "danger",
              confirm: { text: text(lang, "removeDirText", { name: menu.node.name }) },
              onSelect: function() {
                var node = menu.node;
                setMenu(null);
                m.openDirDlg({ mode: "delete", id: String(node.id), name: node.name });
              }
            }
          ],
          onClose: function() {
            setMenu(null);
          }
        }) : null
      );
    }
    function openDirScreen(p) {
      p.store.push({
        id: "sites-dirs",
        kind: "full",
        title: text(p.mRef.current.lang, "directory"),
        // 渲染闭包从 ref 现取 model：面板挂上之后列表状态还会继续变化，不能捕获开屏那一刻的快照。
        render: function() {
          return h2(DirBrowser, { m: p.mRef.current, store: p.store });
        }
      });
    }
    module2.exports = { openDirScreen, DirBrowser };
  }
});

// packages/addons/sites/client/views/parts/site-card.cjs
var require_site_card = __commonJS({
  "packages/addons/sites/client/views/parts/site-card.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    function hostOf(link) {
      var raw = String(link || "").trim();
      if (!raw) return "";
      var s = raw.replace(/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//, "").replace(/^www\./, "");
      var cut = s.search(/[/?#]/);
      return cut >= 0 ? s.slice(0, cut) : s;
    }
    function pathOf(dirs) {
      var first = dirs && dirs[0];
      var names = (first && first.path ? first.path : []).map(function(n) {
        return n.name;
      });
      if (!names.length) return { names: [], more: 0 };
      var shown = names.length > 2 ? [names[0], names[names.length - 1]] : names;
      return { names: shown, more: (dirs || []).length - 1 };
    }
    function tagBadges(s) {
      var tags = s.tags || [];
      var shown = tags.slice(0, 3);
      var extra = tags.length - shown.length;
      return {
        badges: shown.map(function(t) {
          return h2("span", { className: "wbs-sitecard-tag", key: String(t.id), title: t.name }, t.name);
        }),
        extra: extra > 0 ? h2("span", { className: "wbs-sitecard-tag more" }, "+" + extra) : null
      };
    }
    function StateDot(p) {
      var on = !!p.hasLink;
      return h2("span", {
        className: "wbs-sitecard-dot",
        "data-state": on ? "ok" : "warn",
        title: on ? text(p.lang, "openLink") : text(p.lang, "noLinkYet"),
        "aria-hidden": "true"
      });
    }
    function SiteCard(p) {
      var s = p.site;
      var lang = p.lang;
      var host = hostOf(s.defaultLink);
      var dirs = pathOf(s.dirs);
      var tags = tagBadges(s);
      var when = s.updateTime || s.createTime || "";
      var linkCount = (s.siteLinks || []).length;
      return h2(
        "div",
        {
          className: "wbs-sitecard" + (p.selected ? " sel" : "") + (p.selectOn ? " selecting" : ""),
          "data-site-id": String(s.id),
          onPointerDown: p.press.onPointerDown,
          onPointerMove: p.press.onPointerMove,
          onPointerUp: p.press.onPointerUp,
          onPointerCancel: p.press.onPointerCancel,
          onPointerLeave: p.press.onPointerLeave,
          onClick: function(e) {
            if (p.press.consume()) {
              if (e && e.preventDefault) e.preventDefault();
              return;
            }
            if (p.selectOn) p.onToggleSelect(s);
            else p.onOpen(s);
          }
        },
        h2(
          "div",
          { className: "wbs-sitecard-top" },
          p.selectOn ? h2("input", {
            type: "checkbox",
            className: "wbs-sitecard-pick",
            checked: !!p.selected,
            "aria-label": text(lang, "pick"),
            onChange: function() {
              p.onToggleSelect(s);
            },
            onClick: function(e) {
              if (e && e.stopPropagation) e.stopPropagation();
            }
          }) : StateDot({ lang, hasLink: !!s.defaultLink }),
          h2(
            "div",
            { className: "wbs-sitecard-id" },
            // 卡片标题行与宽中档表格同口径：站名左侧一枚语义图标，名称单独一格才收得住省略号。
            h2(
              "div",
              { className: "wbs-sitecard-name", title: s.siteName },
              h2("span", { className: "wbs-sitecard-ico" }, h2(Icon2, { name: s.defaultLink ? "globe" : "link", size: 13 })),
              h2("span", { className: "wbs-sitecard-name-text" }, s.siteName)
            ),
            h2("div", { className: "wbs-sitecard-host", title: s.defaultLink || "" }, host || text(lang, "noLink"))
          ),
          s.defaultLink ? h2("a", {
            className: "wbs-sitecard-open",
            href: s.defaultLink,
            target: "_blank",
            rel: "noreferrer noopener",
            title: text(lang, "openLink"),
            "aria-label": text(lang, "openLink") + "\uFF1A" + s.siteName,
            onClick: function(e) {
              if (e && e.stopPropagation) e.stopPropagation();
            }
          }, h2(Icon2, { name: "external", size: 15 })) : h2("span", { className: "wbs-sitecard-open is-disabled", "aria-hidden": "true" }, h2(Icon2, { name: "external", size: 15 }))
        ),
        h2(
          "div",
          { className: "wbs-sitecard-path" },
          h2(Icon2, { name: "folder", size: 12 }),
          dirs.names.length ? dirs.names.map(function(name, i) {
            return h2(
              React2.Fragment,
              { key: i },
              i > 0 ? h2("span", { className: "wbs-sitecard-sep", "aria-hidden": "true" }, "\u203A") : null,
              h2("span", null, name)
            );
          }) : h2("span", { className: "wbs-sitecard-nofolder" }, text(lang, "noFolder")),
          dirs.more > 0 ? h2("span", { className: "wbs-sitecard-more" }, "+" + dirs.more) : null
        ),
        h2(
          "div",
          { className: "wbs-sitecard-bot" },
          h2(
            "div",
            { className: "wbs-sitecard-tags" },
            tags.badges,
            tags.extra,
            !tags.badges.length && !tags.extra ? h2("span", { className: "wbs-sitecard-tag none" }, text(lang, "tagCol") + " \u2014") : null
          ),
          h2(
            "span",
            { className: "wbs-sitecard-time" },
            when ? h2("span", null, when) : null,
            linkCount > 1 ? h2("span", { className: "wbs-sitecard-links" }, text(lang, "linkCount", { n: linkCount })) : null
          )
        )
      );
    }
    module2.exports = { SiteCard, hostOf };
  }
});

// packages/addons/sites/client/views/parts/search-screen.cjs
var require_search_screen = __commonJS({
  "packages/addons/sites/client/views/parts/search-screen.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    var hostOf = require_site_card().hostOf;
    function SearchScreen(p) {
      var m = p.m;
      var lang = m.lang;
      var inputPair = React2.useState(m.searchInput || "");
      var input = inputPair[0];
      var setInput = inputPair[1];
      var ref = React2.useRef(null);
      React2.useEffect(function() {
        var box = ref.current;
        if (box && typeof box.focus === "function") box.focus();
      }, []);
      function submit(e) {
        if (e && e.preventDefault) e.preventDefault();
        m.searchNow(input);
      }
      var results = input.trim() && m.textQuery ? m.sites : [];
      var showEmpty = !!(input.trim() && m.textQuery) && !m.loading && !results.length;
      return h2(
        "div",
        { className: "wbs-searchscreen" },
        h2(
          "form",
          { className: "wbs-searchform", onSubmit: submit },
          h2(
            "div",
            { className: "wbs-searchbox" },
            h2(Icon2, { name: "search", size: 16 }),
            h2("input", {
              ref,
              type: "search",
              className: "wbs-searchinput",
              value: input,
              placeholder: text(lang, "search"),
              "aria-label": text(lang, "search"),
              onChange: function(e) {
                setInput(e.target.value);
              }
            }),
            input ? h2("button", {
              type: "button",
              className: "wbs-mini",
              title: text(lang, "clear"),
              "aria-label": text(lang, "clear"),
              onClick: function() {
                setInput("");
                m.clearSearch();
              }
            }, h2(Icon2, { name: "x", size: 14 })) : null
          ),
          h2("button", { type: "submit", className: "wbs-btn primary" }, text(lang, "search"))
        ),
        !input.trim() ? h2("div", { className: "wbs-searchhint" }, h2(Icon2, { name: "search", size: 18 }), h2("span", null, text(lang, "searchHint"))) : null,
        m.loading && m.textQuery ? h2("div", { className: "wbs-loading" }, text(lang, "loading")) : null,
        showEmpty ? h2(
          "div",
          { className: "wbs-empty" },
          h2("span", { className: "wbs-empty-ico" }, h2(Icon2, { name: "search", size: 22 })),
          h2("b", null, text(lang, "filteredEmpty"))
        ) : null,
        results.length ? h2(
          "div",
          { className: "wbs-searchlist" },
          h2("div", { className: "wbs-searchcount" }, text(lang, "total", { n: m.total })),
          results.map(function(s) {
            return h2(
              "div",
              { className: "wbs-searchrow", key: s.id },
              h2(
                "button",
                { type: "button", className: "wbs-searchrow-main", onClick: function() {
                  m.openDetail(s);
                } },
                h2("span", { className: "wbs-searchrow-name", title: s.siteName }, s.siteName),
                h2("span", { className: "wbs-searchrow-host" }, hostOf(s.defaultLink) || text(lang, "noLink"))
              ),
              s.defaultLink ? h2("a", {
                className: "wbs-btn icononly wbs-iconbtn",
                href: s.defaultLink,
                target: "_blank",
                rel: "noreferrer noopener",
                title: text(lang, "openLink"),
                "aria-label": text(lang, "openLink")
              }, h2(Icon2, { name: "external", size: 15 })) : null
            );
          })
        ) : null
      );
    }
    function openSearchScreen(p) {
      p.store.push({
        id: "sites-search",
        kind: "full",
        title: text(p.mRef.current.lang, "searchTitle"),
        // 渲染闭包从 ref 现取 model：提交后 m.sites 会变，快照闭包会永远停在开屏那一刻。
        render: function() {
          return h2(SearchScreen, { m: p.mRef.current, store: p.store });
        }
      });
    }
    module2.exports = { openSearchScreen, SearchScreen };
  }
});

// packages/addons/sites/client/views/panels/modals.cjs
var require_modals = __commonJS({
  "packages/addons/sites/client/views/panels/modals.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var useState = React2.useState;
    var useEffect = React2.useEffect;
    var useMemo2 = React2.useMemo;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    var errText = kit.errText;
    var callApi = kit.callApi;
    var Modal = kit.Modal;
    var SiteFormDialog = kit.SiteFormDialog;
    var createFormModel = require_form_steps().createFormModel;
    function SiteFormModal(props) {
      var model = useMemo2(function() {
        return createFormModel(props);
      }, []);
      var st = useState(0);
      var bump = st[1];
      useEffect(function() {
        return model.subscribe(function() {
          bump(function(n) {
            return n + 1;
          });
        });
      }, []);
      function close() {
        model.destroy();
        props.onClose();
      }
      return h2(SiteFormDialog, {
        title: model.title,
        mode: model.mode,
        cancelLabel: text(model.lang, "cancel"),
        steps: model.steps,
        submitting: model.saving,
        error: model.error,
        onClose: close,
        onSubmit: function() {
          model.save();
        },
        submitText: text(model.lang, "save"),
        cancelText: text(model.lang, "cancel"),
        nextText: text(model.lang, "nextStep"),
        backText: text(model.lang, "back"),
        stepsLabel: model.title
      });
    }
    function DirModal(props) {
      var api = props.api;
      var lang = props.lang || "zh";
      var dlg = props.dlg;
      var [name, setName] = useState(dlg.name || "");
      var [error, setError] = useState("");
      var [saving, setSaving] = useState(false);
      var isDelete = dlg.mode === "delete";
      var title = isDelete ? text(lang, "removeDirTitle") : dlg.mode === "rename" ? text(lang, "renameTitle") : text(lang, "addDir");
      function submit() {
        if (!isDelete && !String(name).trim()) {
          setError(text(lang, "requiredName"));
          return;
        }
        setSaving(true);
        setError("");
        var p;
        if (isDelete) p = callApi(api, "siteNodes.delete", { id: dlg.id });
        else if (dlg.mode === "rename") p = callApi(api, "siteNodes.rename", { id: dlg.id, name: String(name).trim() });
        else p = callApi(api, "siteNodes.create", { parentId: dlg.parentId || "0", name: String(name).trim() });
        p.then(function() {
          setSaving(false);
          props.onDone();
        }).catch(function(e) {
          setSaving(false);
          setError(errText(e));
        });
      }
      return h2(
        Modal,
        { small: true, "aria-label": title, onClose: saving ? null : props.onClose },
        h2(
          "div",
          { className: "wbs-modal-title" },
          h2(Icon2, { name: isDelete ? "trash" : dlg.mode === "rename" ? "edit" : "folder-plus", size: 15 }),
          title,
          h2("button", { type: "button", className: "wbs-mini wbs-modal-x", title: text(lang, "cancel"), onClick: props.onClose }, h2(Icon2, { name: "x", size: 15 }))
        ),
        isDelete ? h2("div", { className: "wbs-modal-sub" }, text(lang, "removeDirText", { name: dlg.name || "" })) : h2(
          "div",
          null,
          h2("label", { className: "wbs-label" }, text(lang, "dirName")),
          h2("input", {
            className: "wbs-input",
            value: name,
            autoFocus: true,
            placeholder: "\u672A\u547D\u540D",
            onChange: function(e) {
              setName(e.target.value);
            },
            onKeyDown: function(e) {
              if (e.key === "Enter") submit();
            }
          })
        ),
        h2(
          "div",
          { className: "wbs-formfoot" },
          h2("div", { className: "wbs-formerr" }, error || ""),
          h2("button", { className: "wbs-btn", disabled: saving, onClick: props.onClose }, text(lang, "cancel")),
          h2(
            "button",
            { className: "wbs-btn primary" + (isDelete ? " danger" : ""), disabled: saving, onClick: submit },
            h2(Icon2, { name: isDelete ? "trash" : dlg.mode === "rename" ? "check" : "plus", size: 13 }),
            saving ? "\u2026" : isDelete ? text(lang, "confirm") : dlg.mode === "rename" ? text(lang, "save") : text(lang, "create")
          )
        )
      );
    }
    function DeleteSiteModal(props) {
      var api = props.api;
      var lang = props.lang || "zh";
      var site = props.site;
      var [saving, setSaving] = useState(false);
      var [error, setError] = useState("");
      function submit() {
        setSaving(true);
        setError("");
        callApi(api, "sites.delete", { id: site.id }).then(function() {
          setSaving(false);
          props.onDone();
        }).catch(function(e) {
          setSaving(false);
          setError(errText(e));
        });
      }
      return h2(
        Modal,
        { small: true, "aria-label": text(lang, "deleteTitle"), onClose: saving ? null : props.onClose },
        h2(
          "div",
          { className: "wbs-modal-title" },
          h2(Icon2, { name: "trash", size: 15 }),
          text(lang, "deleteTitle"),
          h2("button", { type: "button", className: "wbs-mini wbs-modal-x", title: text(lang, "cancel"), onClick: props.onClose }, h2(Icon2, { name: "x", size: 15 }))
        ),
        h2("div", { className: "wbs-modal-sub" }, text(lang, "deleteText", { name: site.siteName })),
        error ? h2("div", { className: "wbs-error" }, error) : null,
        h2(
          "div",
          { className: "wbs-formfoot" },
          h2("div", { className: "wbs-grow" }),
          h2("button", { className: "wbs-btn", disabled: saving, onClick: props.onClose }, text(lang, "cancel")),
          h2("button", { className: "wbs-btn danger", disabled: saving, onClick: submit }, h2(Icon2, { name: "trash", size: 13 }), saving ? "\u2026" : text(lang, "confirm"))
        )
      );
    }
    function Overlays(p) {
      var api = p.api;
      var lang = p.lang;
      return h2(
        React2.Fragment,
        null,
        p.editing ? h2(modals.SiteFormModal, {
          api,
          lang,
          mode: p.editing.mode,
          site: p.editing.site,
          current: p.current,
          tagOn: p.tagOn,
          onClose: p.onCloseForm,
          onSaved: p.onSaved
        }) : null,
        p.dirDlg ? h2(modals.DirModal, {
          api,
          lang,
          dlg: p.dirDlg,
          onClose: p.onCloseDir,
          onDone: p.onDirDone
        }) : null,
        p.deleting ? h2(modals.DeleteSiteModal, {
          api,
          lang,
          site: p.deleting,
          onClose: p.onCloseDelete,
          onDone: p.onSiteDeleted
        }) : null,
        p.toast ? h2("div", { className: "wbs-toast" + (p.toast.kind === "err" ? " err" : "") }, p.toast.msg) : null
      );
    }
    module2.exports = {
      SiteFormModal,
      DirModal,
      DeleteSiteModal,
      Overlays
    };
  }
});

// packages/addons/sites/client/views/layouts/sites-state.cjs
var require_sites_state = __commonJS({
  "packages/addons/sites/client/views/layouts/sites-state.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var useState = React2.useState;
    var useEffect = React2.useEffect;
    var useRef = React2.useRef;
    var useCallback = React2.useCallback;
    var PS = require_panel_host();
    var kit = require_kit();
    var text = kit.text;
    var hostHasAddon = kit.hostHasAddon;
    var errText = kit.errText;
    var callApi = kit.callApi;
    var useTree = require_tree_data().useTree;
    var morePanel = require_more_panel();
    var filterPanel = require_filter_panel();
    var formPanel = require_form_panel();
    var openDirScreen = require_dir_browser().openDirScreen;
    var openSearchScreen = require_search_screen().openSearchScreen;
    var Overlays = require_modals().Overlays;
    var MP = require_main_parts();
    var CACHE = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var FALLBACK = { request: {}, ui: {} };
    function bucket(api) {
      if (!CACHE || !api || typeof api !== "object") return FALLBACK;
      var st = CACHE.get(api);
      if (!st) {
        st = { request: {}, ui: {} };
        CACHE.set(api, st);
      }
      return st;
    }
    function cachedList(api, st, args, tick) {
      var key = "sites.list " + JSON.stringify(args) + " #" + tick;
      var hit = st.request[key];
      if (hit) return hit;
      var promise = callApi(api, "sites.list", args);
      st.request[key] = promise;
      promise.catch(function() {
        if (st.request[key] === promise) delete st.request[key];
      });
      return promise;
    }
    function useCached(api, key, makeInit) {
      var st = bucket(api);
      var pair = useState(function() {
        if (Object.prototype.hasOwnProperty.call(st.ui, key)) return st.ui[key];
        return makeInit();
      });
      var set = useCallback(function(next) {
        pair[1](function(prev) {
          var value = typeof next === "function" ? next(prev) : next;
          st.ui[key] = value;
          return value;
        });
      }, [api, key]);
      return [pair[0], set];
    }
    function useSitesState(d) {
      var api = d.api;
      var lang = d.lang || "zh";
      var cfg = d.cfg || {};
      var paging = d.paging === "append" ? "append" : "pages";
      var formMode = d.form === "panel" ? "panel" : "dialog";
      var st = bucket(api);
      var cfgSize = Math.floor(Number(cfg["list.pageSize"]));
      if (!(cfgSize > 0)) cfgSize = 16;
      var cfgSortCol = ["update_time", "create_time", "site_name"].indexOf(cfg["list.sortColumn"]) >= 0 ? cfg["list.sortColumn"] : "update_time";
      var cfgSortOrder = cfg["list.sortOrder"] === "asc" ? "asc" : "desc";
      var cfgConfirm = cfg["ui.confirmDelete"] !== false;
      var cfgToast = Math.floor(Number(cfg["ui.toastDuration"]));
      if (!(cfgToast >= 800)) cfgToast = 2600;
      var [toast, setToast] = useState(null);
      var [editing, setEditingCached] = useCached(api, "editing", function() {
        return null;
      });
      var [dirDlg, setDirDlg] = useCached(api, "dirDlg", function() {
        return null;
      });
      var [deleting, setDeleting] = useCached(api, "deleting", function() {
        return null;
      });
      var [current, setCurrentCached] = useCached(api, "current", function() {
        return { id: "0", path: [] };
      });
      var [sites, setSites] = useCached(api, "sites", function() {
        return null;
      });
      var [total, setTotal] = useState(0);
      var [page, setPage] = useCached(api, "page", function() {
        return 1;
      });
      var [pageSize, setPageSize] = useCached(api, "pageSize", function() {
        return cfgSize;
      });
      var [textQuery, setTextQuery] = useCached(api, "textQuery", function() {
        return "";
      });
      var [searchInput, setSearchInput] = useCached(api, "searchInput", function() {
        return "";
      });
      var [tagFilter, setTagFilter] = useCached(api, "tagFilter", function() {
        return [];
      });
      var [tagReload, setTagReload] = useState(0);
      var [tagOn, setTagOn] = useState(false);
      var [sortCol, setSortCol] = useCached(api, "sortCol", function() {
        return cfgSortCol;
      });
      var [sortOrder, setSortOrder] = useCached(api, "sortOrder", function() {
        return cfgSortOrder;
      });
      var [loading, setLoading] = useState(false);
      var [error, setError] = useState("");
      var [tick, setTick] = useState(0);
      var [expandedRow, setExpandedRow] = useState(null);
      var [selected, setSelected] = useCached(api, "selected", function() {
        return {};
      });
      var [selectOn, setSelectOn] = useCached(api, "selectOn", function() {
        return false;
      });
      var [moveMode, setMoveMode] = useState(false);
      var [rootOver, setRootOver] = useState(false);
      var [treeWidth, setTreeWidth] = useCached(api, "treeWidth", function() {
        return 236;
      });
      var [treeCollapsed, setTreeCollapsed] = useCached(api, "treeCollapsed", function() {
        return false;
      });
      var dragRef = useRef("");
      var rowsRef = useRef(sites || []);
      var panelsRef = useRef(null);
      if (!panelsRef.current) panelsRef.current = PS.createStore();
      var panels = panelsRef.current;
      var tree = useTree({
        api,
        lang,
        showToast,
        initial: { kids: st.ui.treeKids || {}, expanded: st.ui.treeExpanded || {} },
        onChange: function(kind, value) {
          st.ui[kind === "kids" ? "treeKids" : "treeExpanded"] = value;
        }
      });
      var rows = sites || [];
      rowsRef.current = rows;
      function showToast(msg, kind) {
        setToast({ msg, kind: kind || "" });
      }
      function bump() {
        setTick(function(x) {
          return x + 1;
        });
      }
      useEffect(function() {
        if (!toast) return void 0;
        var timer = setTimeout(function() {
          setToast(null);
        }, cfgToast);
        return function() {
          clearTimeout(timer);
        };
      }, [toast, cfgToast]);
      useEffect(function() {
        tree.refreshTree();
        callApi(api, "sites.capabilities").then(function(r) {
          var on = !!(r && r.tags) && hostHasAddon("wb-addon-tags");
          setTagOn(on);
          if (!on) setTagFilter([]);
        }).catch(function() {
          setTagOn(false);
        });
      }, []);
      useEffect(function() {
        var off = api.subscribe(function(msg) {
          if (!msg) return;
          if (msg.event === "sites-changed") bump();
          if (msg.event === "tags-changed") setTagReload(function(x) {
            return x + 1;
          });
          if (msg.event === "site-nodes-changed") {
            bump();
            tree.refreshTree();
          }
        });
        return function() {
          if (typeof off === "function") off();
        };
      }, []);
      useEffect(function() {
        var alive = true;
        setLoading(true);
        setError("");
        var args = {
          nodeId: current.id,
          text: textQuery,
          tagIds: tagFilter,
          pageNumber: page,
          pageSize,
          sortColumn: sortCol,
          sortOrder
        };
        cachedList(api, st, args, tick).then(function(r) {
          if (!alive) return;
          var records = r.records || [];
          if (paging === "append" && page > 1) {
            var seen = {};
            var merged = [];
            (rowsRef.current || []).concat(records).forEach(function(s) {
              if (!seen[s.id]) {
                seen[s.id] = 1;
                merged.push(s);
              }
            });
            setSites(merged);
          } else {
            setSites(records);
          }
          setTotal(Number(r.total || 0));
        }).catch(function(e) {
          if (!alive) return;
          if (page === 1) setSites([]);
          setTotal(0);
          setError(text(lang, "loadFail", { msg: errText(e) }));
        }).then(function() {
          if (alive) setLoading(false);
        });
        return function() {
          alive = false;
        };
      }, [current.id, textQuery, tagFilter.join(","), page, pageSize, sortCol, sortOrder, tick]);
      useEffect(function() {
        if (current.id === "0") return void 0;
        var alive = true;
        callApi(api, "siteNodes.path", { id: current.id }).then(function(rows2) {
          if (!alive) return;
          if (!rows2 || !rows2.length) {
            setCurrentCached({ id: "0", path: [] });
            return;
          }
          if ((current.path || []).length !== rows2.length) setCurrentCached({ id: current.id, path: rows2 });
        }).catch(function() {
        });
        return function() {
          alive = false;
        };
      }, [current.id, tick]);
      useEffect(function() {
        var off = panels.subscribe(function() {
          st.ui.openPanels = panels.list.map(function(item) {
            return item && item.id;
          });
        });
        var wanted = st.ui.openPanels || [];
        if (wanted.length && panels.depth() === 0) {
          wanted.forEach(function(id) {
            if (id === "sites-menu") openMenu();
            else if (id === "sites-filter") openFilter();
            else if (id === "sites-search") openSearch();
            else if (id === "sites-dirs") openDirs();
          });
        }
        return function() {
          if (typeof off === "function") off();
        };
      }, []);
      function selectDir(id) {
        if (id === "0") {
          setCurrentCached({ id: "0", path: [] });
          setPage(1);
          return;
        }
        callApi(api, "siteNodes.path", { id }).then(function(rows2) {
          if (!rows2 || !rows2.length) return;
          setCurrentCached({ id, path: rows2 });
          setPage(1);
        }).catch(function(e) {
          showToast(text(lang, "opFail", { msg: errText(e) }), "err");
        });
      }
      function selectCrumb(node, index) {
        setCurrentCached({ id: String(node.id), path: (current.path || []).slice(0, index + 1) });
        setPage(1);
      }
      function applyMove(sourceId, targetId, moveType) {
        callApi(api, "siteNodes.move", { sourceId, targetId, moveType }).then(function() {
          showToast(text(lang, "moved"));
          tree.refreshTree();
          bump();
        }).catch(function(e) {
          showToast(text(lang, "opFail", { msg: errText(e) }), "err");
        });
      }
      function nodeProps(node) {
        var moveModeOn = moveMode;
        return {
          draggable: moveModeOn,
          onDragStart: function(e) {
            if (!moveModeOn) return;
            dragRef.current = String(node.id);
            if (e.dataTransfer) e.dataTransfer.effectAllowed = "move";
          },
          onDragOver: function(e) {
            e.preventDefault();
          },
          onDrop: function(e) {
            e.preventDefault();
            e.stopPropagation();
            if (!moveModeOn) return;
            var sourceId = dragRef.current;
            dragRef.current = "";
            if (!sourceId || sourceId === String(node.id)) return;
            applyMove(sourceId, node.id, tree.expanded[node.id] ? 2 : 0);
          }
        };
      }
      function onDropRoot(e) {
        e.preventDefault();
        e.stopPropagation();
        setRootOver(false);
        if (!moveMode) return;
        var sourceId = dragRef.current;
        dragRef.current = "";
        if (!sourceId) return;
        var roots = (tree.kids["0"] || []).filter(function(n) {
          return String(n.id) !== String(sourceId);
        });
        var last = roots[roots.length - 1];
        if (!last) {
          showToast(text(lang, "rootDropEmpty"), "err");
          return;
        }
        applyMove(sourceId, last.id, 2);
      }
      var selectedIds = Object.keys(selected).filter(function(id) {
        return selected[id];
      });
      var allSelected = rows.length > 0 && rows.every(function(s) {
        return selected[s.id];
      });
      var filtered = !!textQuery || tagFilter.length > 0;
      var pages = Math.max(1, Math.ceil(total / pageSize));
      var hasMore = rows.length < total;
      var tagsVisible = tagOn && hostHasAddon("wb-addon-tags");
      function openCreate() {
        if (formMode === "panel") {
          formPanel.openSiteForm({
            store: panels,
            api,
            lang,
            mode: "create",
            site: null,
            current,
            tagOn: tagsVisible,
            onSaved
          });
          return;
        }
        setEditingCached({ mode: "create", site: null });
      }
      function openEdit(site) {
        if (formMode === "panel") {
          formPanel.openSiteForm({
            store: panels,
            api,
            lang,
            mode: "edit",
            site,
            current,
            tagOn: tagsVisible,
            onSaved
          });
          return;
        }
        setEditingCached({ mode: "edit", site });
      }
      function onSaved() {
        setEditingCached(null);
        showToast(text(lang, "saved"));
        bump();
      }
      function onDirDone() {
        var dlg = dirDlg;
        setDirDlg(null);
        bump();
        tree.refreshTree();
        if (dlg && dlg.mode === "create") {
          var parentId = String(dlg.parentId || "0");
          tree.expandNode(parentId);
          tree.loadChildren(parentId).catch(function() {
          });
        }
        if (dlg && dlg.mode === "delete" && (current.path || []).some(function(p) {
          return String(p.id) === String(dlg.id);
        })) {
          setCurrentCached({ id: "0", path: [] });
        }
      }
      function onSiteDeleted() {
        setDeleting(null);
        showToast(text(lang, "deleted"));
        bump();
        tree.refreshTree();
      }
      function removeSite(site) {
        callApi(api, "sites.delete", { id: site.id }).then(function() {
          onSiteDeleted();
        }).catch(function(e) {
          showToast(text(lang, "opFail", { msg: errText(e) }), "err");
        });
      }
      function onDeleteSite(site) {
        if (cfgConfirm) setDeleting(site);
        else removeSite(site);
      }
      function deleteSelected() {
        if (!selectedIds.length) return;
        if (cfgConfirm && !window.confirm(text(lang, "bulkConfirm", { n: selectedIds.length }))) return;
        var chain = Promise.resolve();
        selectedIds.forEach(function(id) {
          chain = chain.then(function() {
            return callApi(api, "sites.delete", { id });
          });
        });
        chain.then(function() {
          setSelected({});
          setSelectOn(false);
          bump();
          tree.refreshTree();
          showToast(text(lang, "deleted"));
        }).catch(function(e) {
          showToast(text(lang, "opFail", { msg: errText(e) }), "err");
        });
      }
      function sortBy(col) {
        if (sortCol === col) setSortOrder(function(o) {
          return o === "asc" ? "desc" : "asc";
        });
        else {
          setSortCol(col);
          setSortOrder("desc");
        }
        setPage(1);
      }
      function sortIcon(col) {
        var on = sortCol === col;
        var name = !on ? "arrow-up-down" : sortOrder === "asc" ? "arrow-up" : "arrow-down";
        return kit.h(kit.Icon, { name, size: 12, className: "wbs-sort-ico" });
      }
      function toggleSelected(site) {
        setSelected(function(prev) {
          var next = Object.assign({}, prev);
          if (next[site.id]) delete next[site.id];
          else next[site.id] = true;
          return next;
        });
      }
      function toggleAll() {
        if (allSelected) {
          setSelected({});
          return;
        }
        var next = {};
        rows.forEach(function(s) {
          next[s.id] = true;
        });
        setSelected(next);
      }
      function startSelect(site) {
        setSelectOn(true);
        setSelected(function(prev) {
          var next = Object.assign({}, prev);
          next[site.id] = true;
          return next;
        });
      }
      function exitSelect() {
        setSelectOn(false);
        setSelected({});
      }
      function submitSearch() {
        setTextQuery(searchInput.trim());
        setPage(1);
      }
      function clearSearch() {
        setSearchInput("");
        setTextQuery("");
        setPage(1);
      }
      function clearFilter() {
        setSearchInput("");
        setTextQuery("");
        setTagFilter([]);
        setPage(1);
      }
      function openPanel(panel) {
        return panels.push(panel);
      }
      function closePanel(id) {
        return panels.pop(id);
      }
      function openDirs() {
        openDirScreen({ store: panels, mRef: modelRef });
      }
      function openSearch() {
        openSearchScreen({ store: panels, mRef: modelRef });
      }
      function searchNow(keyword) {
        setSearchInput(keyword || "");
        setTextQuery(String(keyword || "").trim());
        setPage(1);
      }
      function applyFilter(next) {
        setSearchInput(next.text || "");
        setTextQuery((next.text || "").trim());
        setTagFilter(next.tags);
        setSortCol(next.sortCol);
        setSortOrder(next.sortOrder);
        setPageSize(next.pageSize);
        setPage(1);
      }
      function openFilter() {
        filterPanel.openFilterPanel({
          store: panels,
          api,
          lang,
          value: { text: textQuery, tags: tagFilter, sortCol, sortOrder, pageSize },
          onApply: applyFilter,
          onReset: function() {
            applyFilter({ text: "", tags: [], sortCol: cfgSortCol, sortOrder: cfgSortOrder, pageSize: cfgSize });
          }
        });
      }
      function openDetail(site) {
        morePanel.openSiteDetail({
          store: panels,
          lang,
          site,
          dense: formMode === "panel",
          showToast,
          onEdit: function(s) {
            openEdit(s);
          },
          onDelete: function(s) {
            onDeleteSite(s);
          },
          onSelect: function(s) {
            startSelect(s);
          }
        });
      }
      function openMenu() {
        morePanel.openMenu({
          store: panels,
          lang,
          currentLabel: (current.path || []).length ? current.path[current.path.length - 1].name : text(lang, "all"),
          filterLabel: [textQuery ? text(lang, "search") : "", tagFilter.length ? String(tagFilter.length) : ""].filter(Boolean).join(" \xB7 "),
          selectedCount: selectedIds.length,
          onCreate: openCreate,
          onTree: openDirs,
          onSearch: openSearch,
          onFilter: openFilter,
          onSelect: function() {
            setSelectOn(true);
          },
          onDeleteSelected: deleteSelected
        });
      }
      function batchMove() {
        MP.openMoveTo({
          api,
          lang,
          store: panels,
          current,
          sites: rows,
          showToast,
          onDone: function() {
            exitSelect();
            bump();
            tree.refreshTree();
          }
        }, selectedIds);
      }
      function collapseTree(next) {
        setTreeCollapsed(next);
      }
      function overlays() {
        return kit.h(Overlays, {
          api,
          lang,
          current,
          tagOn: tagsVisible,
          editing,
          dirDlg,
          deleting,
          toast,
          onCloseForm: function() {
            setEditingCached(null);
          },
          onSaved,
          onCloseDir: function() {
            setDirDlg(null);
          },
          onDirDone,
          onCloseDelete: function() {
            setDeleting(null);
          },
          onSiteDeleted
        });
      }
      var scrollPair = useCached(api, "listScroll", function() {
        return { top: 0 };
      });
      var scrollBox = scrollPair[0];
      var model = {
        api,
        lang,
        cfg,
        listScroll: scrollBox.top,
        setListScroll: function(v) {
          scrollBox.top = v;
        },
        cfgSize,
        cfgSortCol,
        cfgSortOrder,
        cfgConfirm,
        cfgToast,
        tree,
        move: { moveMode, setMoveMode, rootOver, setRootOver, nodeProps, onDropRoot },
        current,
        selectDir,
        selectCrumb,
        sites: rows,
        total,
        page,
        setPage,
        pageSize,
        setPageSize: function(n) {
          setPageSize(n);
          setPage(1);
        },
        pages,
        hasMore,
        loadMore: function() {
          setPage(page + 1);
        },
        loading,
        error,
        textQuery,
        searchInput,
        setSearchInput,
        submitSearch,
        clearSearch,
        filtered,
        tagFilter,
        setTagFilter: function(next) {
          setTagFilter(next);
          setPage(1);
        },
        tagReload,
        tagOn,
        tagsVisible,
        sortCol,
        sortOrder,
        sortBy,
        sortIcon,
        selected,
        selectOn,
        selectedIds,
        allSelected,
        toggleSelected,
        toggleAll,
        startSelect,
        exitSelect,
        deleteSelected,
        batchMove,
        expandedRow,
        setExpandedRow,
        panels,
        openPanel,
        closePanel,
        openCreate,
        openEdit,
        openDetail,
        openMenu,
        openDirs,
        openSearch,
        searchNow,
        openFilter,
        applyFilter,
        clearFilter,
        openDeleteSite: onDeleteSite,
        openDirDlg: setDirDlg,
        toast,
        showToast,
        editing,
        dirDlg,
        deleting,
        closeEditing: function() {
          setEditingCached(null);
        },
        closeDirDlg: function() {
          setDirDlg(null);
        },
        closeDeleting: function() {
          setDeleting(null);
        },
        onSaved,
        onDirDone,
        onSiteDeleted,
        treeWidth,
        setTreeWidth,
        treeCollapsed,
        collapseTree,
        showTree: function() {
          setTreeCollapsed(false);
        },
        overlays
      };
      var modelRef = useRef(model);
      modelRef.current = model;
      return model;
    }
    module2.exports = { useSitesState };
  }
});

// packages/addons/sites/client/views/layouts/shell-wide.cjs
var require_shell_wide = __commonJS({
  "packages/addons/sites/client/views/layouts/shell-wide.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var SP2 = require_split_panel();
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    var TB = require_topbar();
    var TagFilter2 = require_tagfilter();
    var TreePane = require_tree_pane().TreePane;
    var TableView = require_list_view().TableView;
    var Pager = require_list_view().Pager;
    var MP = require_main_parts();
    var SParts = require_shell_parts();
    var useSitesState = require_sites_state().useSitesState;
    function SitesWide(props) {
      var lang = props.lang || "zh";
      var cfg = props.cfg || {};
      var m = useSitesState({ api: props.api, lang, cfg, paging: "pages", form: "dialog" });
      var scroll = SParts.useListScroll(m);
      var crumbsRef = React2.useRef(null);
      var scrollRef = scroll.ref;
      React2.useEffect(function() {
        var box = crumbsRef.current;
        if (box) box.scrollLeft = box.scrollWidth;
      }, [m.current.id, (m.current.path || []).length]);
      var topbar = m.selectOn ? SParts.SelectTopbar({ m }) : h2(
        "div",
        { className: "wbs-topbar" },
        SParts.Crumbs({ m, crumbsRef }),
        h2(
          "div",
          { className: "wbs-topactions" },
          m.treeCollapsed ? h2(
            "button",
            { type: "button", className: "wbs-btn sm", title: text(lang, "showTree"), onClick: m.showTree },
            h2(Icon2, { name: "chevron-right", size: 13 }),
            text(lang, "showTree")
          ) : null,
          TB.SearchBox({
            lang,
            value: m.searchInput,
            onInput: m.setSearchInput,
            onSubmit: m.submitSearch,
            onClear: m.clearSearch
          }),
          h2(TagFilter2, {
            api: m.api,
            text: function(k) {
              return text(lang, k);
            },
            Icon: Icon2,
            visible: m.tagsVisible,
            ids: m.tagFilter,
            reloadKey: m.tagReload,
            onChange: m.setTagFilter
          }),
          h2("div", { className: "wbs-grow" }),
          m.selectedIds.length ? h2(
            "button",
            { type: "button", className: "wbs-btn danger", onClick: m.deleteSelected },
            h2(Icon2, { name: "trash", size: 13 }),
            text(lang, "deleteSelected") + " (" + m.selectedIds.length + ")"
          ) : null,
          SParts.NewSiteButton({ m })
        )
      );
      var main = h2(
        "section",
        { className: "wbs-main" },
        topbar,
        SParts.ErrorStrip({ m }),
        h2(
          "div",
          { className: "wbs-scroll", ref: scrollRef, onScroll: scroll.onScroll },
          h2(TableView, {
            lang,
            sites: m.sites,
            loading: m.loading,
            filtered: m.filtered,
            columns: "wide",
            expandable: true,
            tagsVisible: m.tagsVisible,
            sortCol: m.sortCol,
            sortIcon: m.sortIcon,
            onSort: m.sortBy,
            allSelected: m.allSelected,
            onToggleAll: m.toggleAll,
            selected: m.selected,
            onToggleSelect: m.toggleSelected,
            expandedId: m.expandedRow ? String(m.expandedRow.id) : "",
            renderActions,
            renderDetail,
            onClearFilter: m.clearFilter
          })
        ),
        h2(Pager, {
          lang,
          total: m.total,
          page: m.page,
          pages: m.pages,
          onPage: m.setPage,
          pageSize: m.pageSize,
          onPageSize: m.setPageSize,
          showPageSize: true
        })
      );
      function renderActions(site) {
        return MP.Actions({
          lang,
          site,
          expandedRow: m.expandedRow,
          onToggle: m.setExpandedRow,
          onEdit: m.openEdit,
          onDelete: m.openDeleteSite
        });
      }
      function renderDetail(site) {
        return MP.Detail({
          lang,
          compact: false,
          site,
          expandedRow: m.expandedRow,
          store: m.panels,
          showToast: m.showToast
        });
      }
      var body = m.treeCollapsed ? main : h2(
        "div",
        { className: "wbs-body" },
        h2(SP2.SplitPanel, {
          h: h2,
          width: m.treeWidth,
          minWidth: 200,
          maxWidth: 520,
          collapsed: false,
          onWidth: m.setTreeWidth,
          label: text(lang, "splitTip"),
          left: h2(TreePane, { m, showCollapse: true }),
          right: main
        })
      );
      return SParts.Root({ m, layout: "wide", children: body });
    }
    module2.exports = { SitesWide };
  }
});

// wb-shared:gestures
var require_gestures = __commonJS({
  "wb-shared:gestures"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Agestures \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "gestures")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 gestures\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["gestures"];
  }
});

// packages/addons/sites/client/views/parts/cards-view.cjs
var require_cards_view = __commonJS({
  "packages/addons/sites/client/views/parts/cards-view.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var Icon2 = kit.Icon;
    var text = kit.text;
    var gestures = require_gestures();
    var SiteCard = require_site_card().SiteCard;
    function usePress(p) {
      var pressed = React2.useRef(null);
      var lp = gestures.useLongPress(React2, {
        disabled: !!p.selectOn,
        onLongPress: function() {
          var site = pressed.current;
          if (site) p.onLongPress(site);
        }
      });
      return function pressOf(site) {
        return {
          onPointerDown: function(e) {
            pressed.current = site;
            lp.handlers.onPointerDown(e);
          },
          onPointerMove: function(e) {
            if (pressed.current !== site) return;
            lp.handlers.onPointerMove(e);
          },
          onPointerUp: function(e) {
            lp.handlers.onPointerUp(e);
            pressed.current = null;
          },
          onPointerCancel: lp.handlers.onPointerCancel,
          onPointerLeave: function(e) {
            lp.handlers.onPointerLeave(e);
            pressed.current = null;
          },
          consume: lp.consume
        };
      };
    }
    function emptyNode(p) {
      var lang = p.lang;
      return h2(
        "div",
        { className: "wbs-empty" },
        h2("span", { className: "wbs-empty-ico" }, h2(Icon2, { name: p.filtered ? "filter" : "folder-open", size: 24 })),
        h2("b", null, p.filtered ? text(lang, "filteredEmpty") : text(lang, "empty")),
        p.filtered ? h2("button", { type: "button", className: "wbs-btn sm", onClick: p.onClearFilter }, text(lang, "clearFilter")) : h2("span", null, text(lang, "emptyHint"))
      );
    }
    function skeleton(n) {
      var out = [];
      for (var i = 0; i < n; i += 1) {
        out.push(h2(
          "div",
          { className: "wbs-sitecard wbs-skel", key: "sk" + i, "aria-hidden": "true" },
          h2("div", { className: "wbs-skel-line w1" }),
          h2("div", { className: "wbs-skel-line w2" }),
          h2("div", { className: "wbs-skel-line w3" })
        ));
      }
      return out;
    }
    function CardsGrid(p) {
      var lang = p.lang;
      var pressOf = usePress(p);
      var sites = p.sites || [];
      var cols = p.cols === 2 ? 2 : 1;
      return h2(
        "div",
        { className: "wbs-cards cols-" + cols, "aria-busy": p.loading ? "true" : "false" },
        p.loading && !sites.length ? skeleton(3) : null,
        !p.loading && !sites.length ? emptyNode(p) : null,
        sites.map(function(s) {
          return h2(React2.Fragment, { key: s.id }, SiteCard({
            site: s,
            press: pressOf(s),
            lang,
            selectOn: p.selectOn,
            selected: !!(p.selected && p.selected[s.id]),
            onToggleSelect: p.onToggleSelect,
            onOpen: p.onOpen
          }));
        })
      );
    }
    module2.exports = { CardsGrid, usePress };
  }
});

// packages/addons/sites/client/views/layouts/shell-mid.cjs
var require_shell_mid = __commonJS({
  "packages/addons/sites/client/views/layouts/shell-mid.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var PS = require_panel_host();
    var kit = require_kit();
    var text = kit.text;
    var TB = require_topbar();
    var TreePane = require_tree_pane().TreePane;
    var CardsGrid = require_cards_view().CardsGrid;
    var Pager = require_list_view().Pager;
    var SParts = require_shell_parts();
    var useSitesState = require_sites_state().useSitesState;
    function SitesMid(props) {
      var lang = props.lang || "zh";
      var cfg = props.cfg || {};
      var m = useSitesState({ api: props.api, lang, cfg, paging: "pages", form: "dialog" });
      var scroll = SParts.useListScroll(m);
      var crumbsRef = React2.useRef(null);
      var menuBtnRef = React2.useRef(null);
      React2.useEffect(function() {
        var box = crumbsRef.current;
        if (box) box.scrollLeft = box.scrollWidth;
      }, [m.current.id, (m.current.path || []).length]);
      var topbar = m.selectOn ? SParts.SelectTopbar({ m }) : h2(
        "div",
        { className: "wbs-topbar" },
        SParts.Crumbs({ m, crumbsRef }),
        h2(
          "div",
          { className: "wbs-topactions" },
          h2(TB.IconAction, { icon: "search", label: text(lang, "searchTitle"), on: !!m.textQuery, onClick: m.openSearch }),
          h2(TB.IconAction, {
            icon: "more-horizontal",
            label: text(lang, "more"),
            on: m.tagFilter.length > 0 || !!m.textQuery,
            badge: m.tagFilter.length + (m.textQuery ? 1 : 0),
            onClick: m.openMenu,
            btnRef: menuBtnRef
          }),
          h2("div", { className: "wbs-grow" }),
          SParts.NewSiteButton({ m })
        )
      );
      var main = h2(
        "section",
        { className: "wbs-main" },
        topbar,
        SParts.ErrorStrip({ m }),
        SParts.FilterNote({ m }),
        h2(
          "div",
          { className: "wbs-scroll", ref: scroll.ref, onScroll: scroll.onScroll },
          h2(CardsGrid, {
            lang,
            sites: m.sites,
            loading: m.loading,
            filtered: m.filtered,
            cols: 2,
            selectOn: m.selectOn,
            selected: m.selected,
            onToggleSelect: m.toggleSelected,
            onLongPress: m.startSelect,
            onOpen: m.openDetail,
            onClearFilter: m.clearFilter
          })
        ),
        h2(Pager, {
          lang,
          total: m.total,
          page: m.page,
          pages: m.pages,
          onPage: m.setPage,
          pageSize: m.pageSize,
          onPageSize: m.setPageSize,
          showPageSize: false
        }),
        SParts.BatchBar({ m })
      );
      var split = h2(
        "div",
        { className: "wbs-midsplit" },
        h2(TreePane, { m }),
        main
      );
      var body = h2(PS.PanelHost, { h: h2, React: React2, store: m.panels }, split);
      return SParts.Root({ m, layout: "mid", children: body });
    }
    module2.exports = { SitesMid };
  }
});

// packages/addons/sites/client/views/layouts/shell-compact.cjs
var require_shell_compact = __commonJS({
  "packages/addons/sites/client/views/layouts/shell-compact.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var PS = require_panel_host();
    var kit = require_kit();
    var text = kit.text;
    var TB = require_topbar();
    var CardsGrid = require_cards_view().CardsGrid;
    var Pager = require_list_view().Pager;
    var SParts = require_shell_parts();
    var useSitesState = require_sites_state().useSitesState;
    function SitesCompact(props) {
      var lang = props.lang || "zh";
      var cfg = props.cfg || {};
      var m = useSitesState({ api: props.api, lang, cfg, paging: "pages", form: "panel" });
      var scroll = SParts.useListScroll(m);
      var crumbsRef = React2.useRef(null);
      var menuBtnRef = React2.useRef(null);
      React2.useEffect(function() {
        var box = crumbsRef.current;
        if (box) box.scrollLeft = box.scrollWidth;
      }, [m.current.id, (m.current.path || []).length]);
      var topbar = m.selectOn ? SParts.SelectTopbar({ m }) : h2(
        "div",
        { className: "wbs-topbar wbs-topbar-slim" },
        SParts.Crumbs({ m, crumbsRef }),
        h2(TB.IconAction, {
          icon: "search",
          label: text(lang, "searchTitle"),
          on: !!m.textQuery,
          onClick: m.openSearch
        }),
        h2(TB.IconAction, {
          icon: "more-horizontal",
          label: text(lang, "more"),
          on: m.tagFilter.length > 0 || !!m.textQuery,
          badge: m.tagFilter.length + (m.textQuery ? 1 : 0),
          onClick: m.openMenu,
          btnRef: menuBtnRef
        })
      );
      var main = h2(
        "section",
        { className: "wbs-main" },
        topbar,
        SParts.ErrorStrip({ m }),
        SParts.FilterNote({ m }),
        h2(
          "div",
          { className: "wbs-scroll", ref: scroll.ref, onScroll: scroll.onScroll },
          h2(CardsGrid, {
            lang,
            sites: m.sites,
            loading: m.loading,
            filtered: m.filtered,
            cols: 2,
            selectOn: m.selectOn,
            selected: m.selected,
            onToggleSelect: m.toggleSelected,
            onLongPress: m.startSelect,
            onOpen: m.openDetail,
            onClearFilter: m.clearFilter
          })
        ),
        h2(Pager, {
          lang,
          total: m.total,
          page: m.page,
          pages: m.pages,
          onPage: m.setPage,
          pageSize: m.pageSize,
          onPageSize: m.setPageSize,
          showPageSize: false
        }),
        SParts.BatchBar({ m })
      );
      var body = h2(PS.PanelHost, { h: h2, React: React2, store: m.panels }, main);
      return SParts.Root({ m, layout: "compact", children: body });
    }
    module2.exports = { SitesCompact };
  }
});

// packages/addons/sites/client/views/layouts/shell-narrow.cjs
var require_shell_narrow = __commonJS({
  "packages/addons/sites/client/views/layouts/shell-narrow.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var PS = require_panel_host();
    var kit = require_kit();
    var text = kit.text;
    var TB = require_topbar();
    var CardsGrid = require_cards_view().CardsGrid;
    var LoadMore = require_list_view().LoadMore;
    var SParts = require_shell_parts();
    var useSitesState = require_sites_state().useSitesState;
    function SitesNarrow(props) {
      var lang = props.lang || "zh";
      var cfg = props.cfg || {};
      var m = useSitesState({ api: props.api, lang, cfg, paging: "append", form: "panel" });
      var scroll = SParts.useListScroll(m);
      var crumbsRef = React2.useRef(null);
      var menuBtnRef = React2.useRef(null);
      React2.useEffect(function() {
        var box = crumbsRef.current;
        if (box) box.scrollLeft = box.scrollWidth;
      }, [m.current.id, (m.current.path || []).length]);
      var topbar = m.selectOn ? SParts.SelectTopbar({ m }) : h2(
        "div",
        { className: "wbs-topbar wbs-topbar-slim wbs-topbar-narrow" },
        SParts.Crumbs({ m, crumbsRef }),
        h2(TB.IconAction, {
          icon: "search",
          label: text(lang, "searchTitle"),
          on: !!m.textQuery,
          onClick: m.openSearch
        }),
        h2(TB.IconAction, {
          icon: "more-horizontal",
          label: text(lang, "more"),
          on: m.tagFilter.length > 0 || !!m.textQuery,
          badge: m.tagFilter.length + (m.textQuery ? 1 : 0),
          onClick: m.openMenu,
          btnRef: menuBtnRef
        })
      );
      var main = h2(
        "section",
        { className: "wbs-main" },
        topbar,
        SParts.ErrorStrip({ m }),
        SParts.FilterNote({ m }),
        h2(
          "div",
          { className: "wbs-scroll", ref: scroll.ref, onScroll: scroll.onScroll },
          h2(CardsGrid, {
            lang,
            sites: m.sites,
            loading: m.loading,
            filtered: m.filtered,
            cols: 1,
            selectOn: m.selectOn,
            selected: m.selected,
            onToggleSelect: m.toggleSelected,
            onLongPress: m.startSelect,
            onOpen: m.openDetail,
            onClearFilter: m.clearFilter
          })
        ),
        h2(LoadMore, {
          lang,
          sites: m.sites,
          total: m.total,
          hasMore: m.hasMore,
          loading: m.loading,
          onLoadMore: m.loadMore
        }),
        SParts.BatchBar({ m })
      );
      var body = h2(PS.PanelHost, { h: h2, React: React2, store: m.panels }, main);
      return SParts.Root({ m, layout: "narrow", children: body });
    }
    module2.exports = { SitesNarrow };
  }
});

// packages/addons/sites/client/views/sites-body.cjs
var require_sites_body = __commonJS({
  "packages/addons/sites/client/views/sites-body.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var kit = require_kit();
    var wide = require_shell_wide();
    var mid = require_shell_mid();
    var compact = require_shell_compact();
    var narrow = require_shell_narrow();
    var CFG_FALLBACK = {
      "list.pageSize": 16,
      "list.sortColumn": "update_time",
      "list.sortOrder": "desc",
      "ui.confirmDelete": true,
      "ui.toastDuration": 2600
    };
    module2.exports = {
      SitesView: kit.withConfig(wide.SitesWide, CFG_FALLBACK),
      SitesMid: kit.withConfig(mid.SitesMid, CFG_FALLBACK),
      SitesCompact: kit.withConfig(compact.SitesCompact, CFG_FALLBACK),
      SitesNarrow: kit.withConfig(narrow.SitesNarrow, CFG_FALLBACK),
      CFG_FALLBACK
    };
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

// wb-shared:client-base-styles
var require_client_base_styles = __commonJS({
  "wb-shared:client-base-styles"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Aclient-base-styles \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "client-base-styles")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 client-base-styles\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["client-base-styles"];
  }
});

// wb-shared:date-picker-styles
var require_date_picker_styles = __commonJS({
  "wb-shared:date-picker-styles"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Adate-picker-styles \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "date-picker-styles")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 date-picker-styles\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["date-picker-styles"];
  }
});

// wb-shared:disclosure-styles
var require_disclosure_styles = __commonJS({
  "wb-shared:disclosure-styles"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Adisclosure-styles \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "disclosure-styles")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 disclosure-styles\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["disclosure-styles"];
  }
});

// packages/addons/sites/client/ui/styles.cjs
var require_styles = __commonJS({
  "packages/addons/sites/client/ui/styles.cjs"(exports2, module2) {
    "use strict";
    module2.exports = [
      ".wbs-root{--wbs-line:var(--dsw-alias-border-l2, color-mix(in srgb, var(--dsw-alias-label-primary) 13%, transparent));--wbs-soft:var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary) 4.5%, transparent));--wbs-accent:var(--dsw-alias-brand-primary);--wbs-muted:var(--dsw-alias-label-secondary, color-mix(in srgb, var(--dsw-alias-label-primary) 58%, transparent));display:flex;flex-direction:column;flex:1 1 auto;min-height:0;height:100%;color:var(--dsw-alias-label-primary);font-size:13px}",
      ".wbs-body{display:flex;align-items:stretch;flex:1 1 auto;min-height:0;min-width:0}",
      ".wbs-grow{flex:1;min-width:0}",
      ".wbs-btn{appearance:none;border:1px solid var(--wbs-line);background:transparent;color:inherit;border-radius:8px;padding:6px 10px;font-size:12px;cursor:pointer;line-height:1.35;white-space:nowrap;font-family:inherit;display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:background .12s ease,border-color .12s ease,color .12s ease}",
      ".wbs-btn:hover{background:var(--wbs-soft)}",
      // 图标按钮悬停：按主题色弱混底 + accent 前景（不用灰混，灰混在深色主题下会发闷）。
      // 选择器保持「一个类 + :hover」的低特异度并放在变体规则前面，让后面的 .on / .primary /
      // .danger 仍能按各自底色覆盖它，不用堆 :not()。
      ".wbs-iconbtn:hover{background:color-mix(in srgb,var(--wbs-accent) 10%,transparent);border-color:color-mix(in srgb,var(--wbs-accent) 38%,transparent);color:var(--wbs-accent)}",
      // 「已按下」既认 .on（旧写法），也认 aria-pressed="true"（切换型图标按钮的无障碍状态），
      // 两条选择器共用同一份主题色混合，不各写一套。
      '.wbs-btn.on,.wbs-btn[aria-pressed="true"]{border-color:color-mix(in srgb,var(--wbs-accent) 45%,transparent);color:var(--wbs-accent);background:color-mix(in srgb,var(--wbs-accent) 8%,transparent)}',
      ".wbs-btn.icononly{padding:4px;gap:0}",
      ".wbs-btn:focus-visible,.wbs-mini:focus-visible,.wbs-caret:focus-visible,.wbs-crumb:focus-visible,.wbs-search input:focus-visible,.wbs-th-sort:focus-visible{outline:2px solid var(--wbs-accent);outline-offset:1px}",
      ".wbs-btn.primary{background:var(--wbs-accent);color:var(--dsw-alias-label-primary-inverted);border-color:transparent}",
      ".wbs-btn.primary:hover{filter:brightness(1.06)}",
      ".wbs-btn.danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 34%,transparent)}",
      ".wbs-btn.danger:hover{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent)}",
      ".wbs-btn.sm{padding:3px 7px;font-size:11px;border-radius:6px}",
      ".wbs-btn:disabled{opacity:.5;cursor:not-allowed}",
      // 禁用态不参与悬停着色：把图标按钮的 hover 底色收回透明，保持 .wbs-btn 的静态外观。
      '.wbs-iconbtn:disabled:not(.on):not([aria-pressed="true"]):hover{background:transparent;border-color:var(--wbs-line);color:inherit}',
      ".wbs-tree{width:100%;height:100%;min-height:0;box-sizing:border-box;border:1px solid var(--wbs-line);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 62%,transparent);padding:8px;display:flex;flex-direction:column;min-height:0;overflow:hidden}",
      ".wbs-tree-scroll{flex:1;min-height:0;overflow:auto;margin:0 -2px;padding:0 2px}",
      ".wbs-tree-top{display:flex;align-items:center;gap:6px;padding:2px 4px 6px}",
      ".wbs-tree-title{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:var(--wbs-muted);flex:none;white-space:nowrap}",
      ".wbs-tree-title .wbs-svg{opacity:.75}",
      ".wbs-node{display:flex;align-items:center;gap:3px;padding:4px 5px;border-radius:7px;cursor:pointer;min-height:27px;box-sizing:border-box;transition:background .12s ease}",
      ".wbs-node:hover{background:var(--wbs-soft)}",
      ".wbs-rootdrop{margin-top:8px;padding:9px 8px;border:1px dashed var(--wbs-line);border-radius:8px;color:var(--wbs-muted);font-size:12px;text-align:center;transition:border-color .12s ease,color .12s ease,background .12s ease}",
      ".wbs-rootdrop.over{border-color:var(--wbs-accent);color:var(--wbs-accent);background:color-mix(in srgb,var(--wbs-accent) 8%,transparent)}",
      ".wbs-node[draggable=true]{cursor:grab}",
      ".wbs-node[draggable=true]:active{cursor:grabbing}",
      ".wbs-node.active{background:color-mix(in srgb,var(--wbs-accent) 13%,transparent);color:var(--wbs-accent);font-weight:600}",
      ".wbs-caret{width:17px;height:17px;flex:none;display:inline-flex;align-items:center;justify-content:center;border-radius:4px;color:var(--wbs-muted);cursor:pointer;opacity:.8}",
      ".wbs-caret:hover{background:var(--wbs-soft);color:inherit;opacity:1}",
      ".wbs-caret.plain{cursor:default;opacity:.7}",
      ".wbs-caret.plain:hover{background:transparent}",
      ".wbs-caret .wbs-svg{transition:transform .13s ease}",
      ".wbs-caret.open .wbs-svg{transform:rotate(90deg)}",
      ".wbs-node-ico{display:inline-flex;align-items:center;flex:none;color:var(--wbs-muted);margin-right:1px}",
      ".wbs-node.active .wbs-node-ico{color:inherit}",
      ".wbs-node-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-node-actions{display:none;align-items:center;gap:1px;flex:none}",
      ".wbs-node:hover .wbs-node-actions{display:flex}",
      ".wbs-mini{appearance:none;border:0;background:transparent;color:var(--wbs-muted);border-radius:5px;cursor:pointer;font-size:12px;line-height:1;padding:3px 4px;font-family:inherit;display:inline-flex;align-items:center;justify-content:center;gap:4px;transition:background .12s ease,color .12s ease}",
      ".wbs-mini:hover{background:var(--wbs-line);color:inherit}",
      ".wbs-svg{display:block;flex:none}",
      ".wbs-main{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;gap:8px}",
      ".wbs-topbar{display:flex;align-items:center;gap:10px;flex-wrap:nowrap;min-height:34px;flex:none}",
      ".wbs-topactions{display:flex;align-items:center;gap:8px;flex-wrap:nowrap;margin-left:auto;flex:none}",
      ".wbs-crumbs{display:inline-flex;align-items:center;gap:2px;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none;font-size:12px;min-height:24px;flex:0 1 auto;min-width:0;max-width:100%}",
      ".wbs-crumbs::-webkit-scrollbar{width:0;height:0;display:none}",
      ".wbs-crumb{appearance:none;border:0;background:transparent;color:var(--wbs-muted);padding:3px 5px;border-radius:6px;cursor:pointer;font-family:inherit;font-size:12px;display:inline-flex;align-items:center;gap:4px;max-width:220px;white-space:nowrap;flex:none}",
      ".wbs-crumb span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-crumb:hover{background:color-mix(in srgb,var(--wbs-accent) 10%,transparent);color:var(--dsw-alias-label-primary)}",
      ".wbs-crumb.cur{color:var(--wbs-accent);font-weight:600;background:transparent}",
      ".wbs-crumb.home{padding:2px 5px}",
      ".wbs-sep{display:inline-flex;align-items:center;color:var(--wbs-muted);opacity:.45}",
      ".wbs-search{display:flex;align-items:center;gap:6px;border:1px solid var(--wbs-line);border-radius:8px;padding:0 8px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 58%,transparent);width:230px;min-width:0;flex:none}",
      ".wbs-search input{border:0;outline:0;background:transparent;color:inherit;font:inherit;padding:7px 0;flex:1;min-width:0}",
      ".wbs-search button{border:0;background:transparent;color:var(--wbs-muted);cursor:pointer;font-size:12px;padding:3px}",
      ".wbs-tagfilter{position:relative}",
      ".wbs-tagmenu{position:absolute;z-index:30;top:calc(100% + 6px);left:0;width:230px;max-height:300px;overflow:auto;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--wbs-line);border-radius:10px;box-shadow:0 12px 30px color-mix(in oklab,var(--wb-text,currentColor) 16%,transparent);padding:8px}",
      ".wbs-tagmenu-head{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--wbs-muted);padding:2px 4px 7px}",
      ".wbs-tagopt{display:flex;align-items:center;gap:7px;padding:6px;border-radius:6px;cursor:pointer;font-size:12px}",
      ".wbs-tagopt:hover{background:var(--wbs-soft)}",
      ".wbs-tablewrap{flex:1;min-height:0;min-width:0;border:1px solid var(--wbs-line);border-radius:12px;overflow:auto;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 55%,transparent)}",
      ".wbs-table{width:100%;border-collapse:collapse;table-layout:fixed}",
      ".wbs-table th{position:sticky;top:0;z-index:2;font-size:11px;font-weight:600;color:var(--wbs-muted);text-align:left;padding:8px 9px;border-bottom:1px solid var(--wbs-line);white-space:nowrap;background:var(--dsw-alias-bg-layer-1)}",
      ".wbs-table td{padding:7px 9px;border-bottom:1px solid color-mix(in srgb,var(--wbs-line) 68%,transparent);vertical-align:top}",
      ".wbs-table tr:last-child td{border-bottom:0}",
      ".wbs-table tbody tr:hover td{background:color-mix(in srgb,var(--wbs-accent) 3.5%,transparent)}",
      ".wbs-th-sort{cursor:pointer;user-select:none}",
      ".wbs-th-sort:hover{color:inherit}",
      ".wbs-th-label{display:inline-flex;align-items:center;gap:3px}",
      ".wbs-sort-ico{opacity:.3}",
      ".wbs-th-sort:hover .wbs-sort-ico{opacity:.6}",
      ".wbs-th-sort.on{color:var(--wbs-accent)}",
      ".wbs-th-sort.on .wbs-sort-ico{opacity:1}",
      ".wbs-site-name{font-weight:600;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-site-name{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;color:inherit;text-decoration:none}",
      "a.wbs-site-name:hover{color:var(--wbs-accent);text-decoration:underline}",
      // 站名行的行锚图标：与名称同一行、基线居中对齐；名称吃满剩余宽度，省略号仍归名称。
      ".wbs-site-line{display:flex;align-items:center;gap:6px;min-width:0}",
      ".wbs-site-line .wbs-site-name{flex:1 1 auto;min-width:0}",
      ".wbs-site-ico{display:inline-flex;align-items:center;flex:none}",
      // 取色写在 svg 上：表格单元格里的 span 颜色会被宿主基座样式压回正文色，落在外层容器不生效。
      ".wbs-site-ico .wbs-svg{display:block;color:var(--wbs-muted)}",
      ".wbs-site-line:hover .wbs-site-ico .wbs-svg{color:var(--wbs-accent)}",
      ".wbs-site-desc{font-size:11px;line-height:1.4;color:var(--wbs-muted);margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-site-link{display:inline-flex;align-items:center;gap:4px;margin-top:4px;font-size:11.5px;color:var(--wbs-accent);text-decoration:none;max-width:100%;overflow:hidden;white-space:nowrap;vertical-align:top}",
      ".wbs-site-link .wbs-svg{opacity:.75}",
      ".wbs-site-link span{overflow:hidden;text-overflow:ellipsis}",
      ".wbs-site-link:hover{text-decoration:underline}",
      ".wbs-muted{color:var(--wbs-muted)}",
      ".wbs-vaultbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 10px;border-radius:9px;margin:10px 0;border:1px solid var(--wbs-line);background:color-mix(in oklab,#5b7fd6 7%,transparent)}",
      ".wbs-vaultbar.locked{background:color-mix(in oklab,#e0a33a 9%,transparent);border-color:color-mix(in oklab,#e0a33a 30%,var(--wbs-line))}",
      ".wbs-vaultbar.unlocked{background:color-mix(in oklab,#3aa66a 8%,transparent);border-color:color-mix(in oklab,#3aa66a 26%,var(--wbs-line))}",
      ".wbs-vault-hint{font-size:11.5px;color:var(--wbs-muted);flex:1 1 220px;line-height:1.6}",
      ".wbs-vault-form{display:flex;gap:6px;align-items:center;flex:0 1 320px}",
      ".wbs-vault-form .wbs-input{font-size:12px;padding:5px 8px}",
      ".wbs-accrow{border:1px solid var(--wbs-line);border-radius:10px;padding:8px 10px;margin-bottom:8px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 40%,transparent)}",
      ".wbs-accrow-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
      ".wbs-accrow-head b{font-size:13px}",
      ".wbs-acc-login{font-size:12px;color:var(--wbs-muted)}",
      ".wbs-accrow-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:4px 12px;margin:6px 0 4px}",
      ".wbs-accrow-fields > div{display:flex;align-items:center;gap:5px;font-size:11.5px;min-width:0}",
      ".wbs-accrow-fields i{font-style:normal;color:var(--wbs-muted);flex:0 0 auto}",
      ".wbs-accrow-fields span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-acc-remark{grid-column:1/-1}",
      ".wbs-accrow-ext{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:4px}",
      ".wbs-acc-extsel{width:auto;flex:1 1 200px;font-size:11.5px;padding:4px 6px}",
      ".wbs-accdraft{border:1px solid var(--wbs-line);border-radius:10px;padding:10px 12px;margin-top:8px}",
      ".wbs-accdraft-title{font-size:12.5px;font-weight:600}",
      ".wbs-acc-empty{padding:18px;text-align:center;font-size:12px;color:var(--wbs-muted)}",
      ".wbs-mini{border:0;background:transparent;color:var(--wbs-muted);cursor:pointer;padding:1px 3px;border-radius:4px;display:inline-flex;align-items:center}",
      ".wbs-mini:hover{background:color-mix(in srgb,var(--wbs-accent) 12%,transparent);color:var(--wbs-accent)}",
      ".wbs-chip{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--wbs-line);border-radius:999px;padding:1px 7px;font-size:11px;line-height:1.5;margin:0;background:color-mix(in srgb,var(--wbs-accent) 6%,transparent);max-width:100%;white-space:nowrap}",
      ".wbs-c-tags{max-width:0;overflow:hidden}",
      ".wbs-tagstrip{display:flex;gap:4px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none;white-space:nowrap}",
      ".wbs-tagstrip::-webkit-scrollbar{width:0;height:0;display:none}",
      ".wbs-chip button{border:0;background:transparent;color:inherit;cursor:pointer;padding:0;display:inline-flex;align-items:center;opacity:.6}",
      ".wbs-chip button:hover{opacity:1}",
      ".wbs-actions{display:flex;gap:3px;flex-wrap:wrap;align-items:center}",
      ".wbs-expand td{background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 52%,transparent);padding:10px 12px}",
      ".wbs-subtable{width:100%;border-collapse:collapse;font-size:12px}",
      ".wbs-subtable th{font-size:10px;color:var(--wbs-muted);text-align:left;padding:3px 6px;border-bottom:1px solid var(--wbs-line)}",
      ".wbs-subtable td{padding:5px 6px;border-bottom:1px solid color-mix(in srgb,var(--wbs-line) 45%,transparent);word-break:break-all}",
      ".wbs-dirpath{line-height:1.7}",
      ".wbs-dirpath>div{display:flex;align-items:center;gap:5px}",
      ".wbs-dirpath .wbs-svg{color:var(--wbs-muted);flex:none}",
      ".wbs-def{display:inline-flex;align-items:center;vertical-align:-2px;margin-right:4px;color:var(--wbs-accent)}",
      ".wbs-empty{text-align:center;padding:52px 12px;color:var(--wbs-muted)}",
      ".wbs-empty-ico{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;margin-bottom:10px;background:var(--wbs-soft);opacity:.75}",
      ".wbs-empty b{display:block;color:inherit;font-size:14px;margin-bottom:6px}",
      ".wbs-pager{flex:none;display:flex;align-items:center;gap:8px;justify-content:flex-end;padding:8px 2px 2px;margin-top:2px;border-top:1px solid var(--wbs-line);font-size:12px;color:var(--wbs-muted);flex-wrap:wrap}",
      ".wbs-pager-pos{min-width:52px;text-align:center;font-variant-numeric:tabular-nums}",
      ".wbs-pager select{border:1px solid var(--wbs-line);border-radius:6px;background:transparent;color:inherit;font:inherit;padding:4px 6px}",
      ".wbs-loading{padding:24px;text-align:center;color:var(--wbs-muted);font-size:12px}",
      ".wbs-error{padding:10px 12px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 30%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 6%,transparent);border-radius:8px;color:var(--dsw-alias-state-error-primary);font-size:12px}",
      ".wbs-toast{position:fixed;left:50%;bottom:38px;transform:translateX(-50%);z-index:1200;background:var(--dsw-alias-toast-bg);color:var(--dsw-alias-toast-label);border-radius:8px;padding:8px 14px;font-size:12px;box-shadow:0 8px 24px color-mix(in oklab,var(--wb-text,currentColor) 22%,transparent);max-width:80vw}",
      ".wbs-toast.err{background:var(--dsw-alias-state-error-primary)}",
      ".wbs-mask{position:fixed;inset:0;z-index:900;background:color-mix(in oklab,var(--wb-text,currentColor) 42%,transparent);display:flex;align-items:center;justify-content:center;padding:22px}",
      // 分步表单的字段容器：两列排布，窄屏回落单列（宽度与步骤条来自 lib/staged-dialog.cjs）。
      ".wbs-field{display:flex;flex-direction:column;gap:5px;min-width:0}",
      ".wbs-field.full{grid-column:1 / -1}",
      ".wbs-field .wbs-label{margin:0}",
      ".wbs-modal{width:min(700px,96vw);max-height:88vh;overflow:auto;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--wbs-line);border-radius:14px;box-shadow:0 24px 70px color-mix(in oklab,var(--wb-text,currentColor) 26%,transparent);padding:18px}",
      ".wbs-modal.small{width:min(430px,94vw)}",
      // 分步弹窗与共享外壳（lib/staged-dialog.cjs）挂在同一个 div 上：宽度、滚动与内边距
      // 只在这里定一套，站点皮肤只负责底色、描边、圆角与投影，两侧不再各写一份尺寸。
      ".wbs-modal.wbctl-dialog{width:min(880px,calc(100vw - 32px));max-height:min(92vh,760px);overflow:hidden;display:flex;flex-direction:column;padding:20px 20px 16px}",
      ".wbs-modal.wbctl-dialog .wbctl-dialog-body{padding:0}",
      // 步骤条：三张等宽卡片在 880px 里显得又空又重，改成左对齐的紧凑步骤点 + 连接线，
      // 起始位置仍与字段、底栏共用同一条左边界。
      ".wbs-modal.wbctl-dialog .wbctl-steps{margin:12px 0 0}",
      ".wbs-modal.wbctl-dialog .wbctl-step-list{align-items:center;gap:0;margin:0 0 18px}",
      ".wbs-modal.wbctl-dialog .wbctl-step-item{flex:0 0 auto}",
      ".wbs-modal.wbctl-dialog .wbctl-step-item+.wbctl-step-item::before{content:'';align-self:center;flex:none;width:26px;height:1px;margin:0 9px;background:var(--wbs-line)}",
      ".wbs-modal.wbctl-dialog .wbctl-step{padding:0;border:0;border-radius:0;background:transparent;gap:7px;color:var(--wbs-muted)}",
      ".wbs-modal.wbctl-dialog .wbctl-step[data-state=current]{background:transparent;color:inherit;font-weight:600}",
      ".wbs-modal.wbctl-dialog .wbctl-step-hint{display:none}",
      ".wbs-modal.wbctl-dialog .wbctl-step-index{width:22px;height:22px;border:1px solid var(--wbs-line);background:transparent;font-size:11px;color:var(--wbs-muted)}",
      ".wbs-modal.wbctl-dialog .wbctl-step[data-state=current] .wbctl-step-index{border-color:transparent;background:var(--wbs-accent);color:var(--dsw-alias-label-primary-inverted)}",
      ".wbs-modal.wbctl-dialog .wbctl-step[data-state=done] .wbctl-step-index{border-color:transparent;background:color-mix(in srgb,var(--wbs-ok,var(--wbs-accent)) 16%,transparent);color:var(--wbs-accent)}",
      ".wbs-modal.wbctl-dialog .wbctl-dialog-foot{margin-top:14px;padding-top:12px}",
      ".wbs-modal-title{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:650;line-height:1.4;margin-bottom:4px}",
      ".wbs-modal-title .wbs-svg{color:var(--wbs-accent);opacity:.85;flex:none;display:block}",
      ".wbs-modal-x{margin-left:auto;flex:none;width:26px;height:26px;padding:0;border-radius:7px;align-items:center;justify-content:center}",
      ".wbs-modal-x:hover{background:var(--wbs-soft);color:inherit}",
      ".wbs-modal-sub{font-size:12px;color:var(--wbs-muted);margin-bottom:14px;line-height:1.6}",
      ".wbs-steps{display:flex;gap:6px;margin:2px 0 16px;flex-wrap:wrap}",
      ".wbs-step{font-size:11px;color:var(--wbs-muted);padding:4px 8px;border-radius:999px;border:1px solid transparent}",
      ".wbs-step.on{color:var(--wbs-accent);border-color:color-mix(in srgb,var(--wbs-accent) 30%,transparent);background:color-mix(in srgb,var(--wbs-accent) 8%,transparent);font-weight:600}",
      ".wbs-label{font-size:12px;font-weight:600;margin:12px 0 5px;display:block}",
      ".wbs-input,.wbs-textarea,.wbs-select{width:100%;box-sizing:border-box;border:1px solid var(--wbs-line);border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 55%,transparent);color:inherit;font:inherit;font-size:13px;padding:8px 9px;outline:0}",
      ".wbs-input:focus,.wbs-textarea:focus-visible{border-color:var(--wbs-accent)}",
      ".wbs-textarea{min-height:70px;resize:vertical;line-height:1.6}",
      // 链接行沿用上方字段网格的 14px 列间距，描述:网址 维持 1:1.5，右端两个控件不再挤压输入框。
      ".wbs-linkrow{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr) auto auto;gap:10px 14px;align-items:center;margin-bottom:10px}",
      ".wbs-linkrow .wbs-input{font-size:12px;padding:6px 8px}",
      ".wbs-radio{display:flex;align-items:center;gap:4px;font-size:11px;white-space:nowrap;color:var(--wbs-muted);cursor:pointer}",
      ".wbs-dirlist{border:1px solid var(--wbs-line);border-radius:9px;max-height:300px;overflow:auto;padding:5px}",
      ".wbs-dircheck{display:flex;align-items:center;gap:6px;padding:5px 6px;border-radius:6px;cursor:pointer;font-size:12px}",
      ".wbs-dircheck:hover{background:var(--wbs-soft)}",
      ".wbs-dircheck input{margin:0}",
      ".wbs-tagsearch{display:flex;gap:6px;align-items:center}",
      ".wbs-tagresults{border:1px solid var(--wbs-line);border-radius:9px;max-height:190px;overflow:auto;margin-top:7px;padding:4px}",
      ".wbs-tagresult{width:100%;display:flex;align-items:center;gap:7px;text-align:left;border:0;background:transparent;color:inherit;padding:6px;border-radius:6px;cursor:pointer;font:inherit;font-size:12px}",
      ".wbs-tagresult:hover{background:var(--wbs-soft)}",
      ".wbs-tagresult.on{background:color-mix(in srgb,var(--wbs-accent) 10%,transparent);color:var(--wbs-accent)}",
      ".wbs-chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px;min-height:10px}",
      ".wbs-formfoot{display:flex;align-items:center;gap:8px;margin-top:18px;padding-top:14px;border-top:1px solid var(--wbs-line)}",
      ".wbs-formerr{color:var(--dsw-alias-state-error-primary);font-size:12px;flex:1;min-width:0}",
      ".wbs-note{font-size:11px;color:var(--wbs-muted);line-height:1.6}",
      /* 窄档：目录收进面板栈，表格换卡片，一屏只放一件事。 */
      ".wbs-compact{display:flex;flex-direction:column;height:100%;min-height:0}",
      ".wbs-compact .wbs-main{height:100%;min-height:0}",
      // 站点卡（v2）：网格承载列数，列数写在类名里（.cols-1/.cols-2），不藏在媒体查询里。
      ".wbs-cards{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:10px;align-content:start;padding:10px 10px 16px}",
      ".wbs-cards.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}",
      // 三层信息：域名+路径 / 标签徽标行 / 最近访问与状态点。整卡是主入口，打开站点是唯一行内按钮。
      ".wbs-sitecard{position:relative;display:flex;flex-direction:column;gap:6px;min-width:0;padding:10px 12px;border:1px solid var(--wbs-line);border-radius:12px;background:var(--wb-card);cursor:pointer}",
      ".wbs-sitecard:hover{border-color:color-mix(in oklab,var(--wb-accent) 32%,var(--wbs-line))}",
      ".wbs-sitecard:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbs-sitecard.sel{border-color:color-mix(in oklab,var(--wb-accent) 55%,transparent);background:color-mix(in oklab,var(--wb-accent) 7%,var(--wb-card))}",
      ".wbs-sitecard-top{display:flex;align-items:center;gap:8px;min-width:0}",
      ".wbs-sitecard-pick{flex:none;width:16px;height:16px;margin:0;accent-color:var(--wb-accent)}",
      ".wbs-sitecard-dot{flex:none;width:7px;height:7px;border-radius:999px;background:var(--wb-ok);margin:0 3px}",
      ".wbs-sitecard-dot[data-state=warn]{background:var(--wb-warn)}",
      ".wbs-sitecard-id{display:flex;flex-direction:column;gap:1px;flex:1;min-width:0}",
      // 标题行是「图标 + 名称」的横排：省略号交给名称格子，图标自己不参与收缩。
      ".wbs-sitecard-name{display:flex;align-items:center;gap:5px;min-width:0;font-size:13.5px;font-weight:600;line-height:1.35}",
      ".wbs-sitecard-ico{display:inline-flex;align-items:center;flex:none}",
      ".wbs-sitecard-ico .wbs-svg{display:block;color:var(--wbs-muted)}",
      ".wbs-sitecard-name-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-sitecard-host{font-size:11.5px;line-height:1.35;color:var(--wbs-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      // 40×40 命中区：图标只有 15px，靠内边距补足手指落点。
      ".wbs-sitecard-open{display:inline-flex;align-items:center;justify-content:center;flex:none;width:40px;height:40px;margin:-8px -8px -8px 0;border-radius:10px;color:var(--wbs-muted);text-decoration:none}",
      ".wbs-sitecard-open:hover{background:var(--wbs-soft);color:var(--wb-accent)}",
      ".wbs-sitecard-open:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbs-sitecard-open.is-disabled{opacity:.35}",
      ".wbs-sitecard-path{display:flex;align-items:center;gap:4px;min-width:0;font-size:11.5px;color:var(--wbs-muted)}",
      ".wbs-sitecard-path-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-sitecard-more{flex:none;margin-left:auto;font-variant-numeric:tabular-nums}",
      ".wbs-sitecard-bot{display:flex;align-items:center;gap:6px;min-width:0;font-size:11px;color:var(--wbs-muted)}",
      ".wbs-sitecard-tags{display:flex;align-items:center;gap:4px;min-width:0;overflow:hidden}",
      ".wbs-sitecard-tag{flex:none;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1px 6px;border-radius:999px;background:var(--wbs-soft);color:inherit}",
      ".wbs-sitecard-tag.more{background:transparent;color:var(--wbs-muted)}",
      ".wbs-sitecard-tag.none{background:transparent;color:var(--wbs-muted);padding-left:0}",
      ".wbs-sitecard-time{flex:none;display:flex;align-items:center;gap:6px;margin-left:auto;white-space:nowrap}",
      ".wbs-sitecard-nofolder{opacity:.75}",
      ".wbs-sitecard-links{flex:none;white-space:nowrap}",
      ".wbs-sitecard.skel{cursor:default;pointer-events:none}",
      ".wbs-skel-line{height:10px;border-radius:6px;background:var(--wbs-soft)}",
      ".wbs-skel-line.w1{width:52%}",
      ".wbs-skel-line.w2{width:34%}",
      ".wbs-skel-line.w3{width:66%}",
      ".wbs-tree-sheet .wbs-tree{width:auto;height:auto;max-height:none;border:0;background:transparent}",
      // 形态由 client.src.cjs 的 display 变体裁决：窄档根本不渲染 .wbsplit，所以这里不再写
      // 「把两栏压成一栏」的兜底规则，只留像素细节。
      /* 窄屏不摆表格，也不把目录树压在列表上方：二级信息一律进抽屉（panel-host）。 */
      ":where([data-wb-lt600]) .wbs-modal{padding:14px}",
      /* 窄屏二期：顶栏两行、卡片操作收敛、面板内行、筛选、多选、整屏表单、统计压高。 */
      // 只给读屏用的文字：图标按钮在 390 宽里没有放字的位置，但按钮名不能丢。
      ".wbs-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}",
      // 32×32 图标按钮只在这里声明尺寸与定位；外观（appearance / 边框 / 底色 / 文字色）全部复用
      // .wbs-btn 基类，不再复制一份。只挂 .wbs-iconbtn 而不带 .wbs-btn 时会落到浏览器默认按钮样式。
      ".wbs-iconbtn{width:32px;height:32px;min-height:32px;padding:0;flex:none;position:relative;border-radius:8px;box-sizing:border-box}",
      // .wbs-btn.icononly 的 4px 内边距是给「带短标签的图标按钮」留的，图标专用按钮把它收回 0。
      ".wbs-btn.icononly.wbs-iconbtn{padding:0;gap:0}",
      ".wbs-badge{position:absolute;top:-4px;right:-4px;min-width:16px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:999px;background:var(--wb-accent);color:var(--dsw-alias-label-primary-inverted);font-size:10px;line-height:16px;text-align:center;font-variant-numeric:tabular-nums;pointer-events:none}",
      // 窄档顶栏只有一行：路径吃满剩余宽度并省略，右侧两个 32×32 图标入口。
      ".wbs-topbar-slim{align-items:center;gap:6px}",
      ".wbs-topbar-slim .wbs-crumbs{flex:1 1 auto;min-width:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}",
      ":where([data-wb-lt600]) .wbs-sitecard{padding:8px 10px 9px;gap:5px}",
      // 已生效的筛选只留一行说明 + 一个清除按钮：不做 chip 横滑，也不占第二行控件高度。
      ".wbs-filtersum{display:flex;align-items:center;gap:6px;flex:none;min-width:0;min-height:24px;font-size:11.5px;color:var(--wbs-muted)}",
      ".wbs-filtersum-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-filtersum .wbs-mini{margin-left:auto;flex:none}",
      // 分页是 .wbs-cards 的 flex:none 兄弟，只差安全区；不换成 sticky-bar。
      ":where([data-wb-lt600]) .wbs-pager{padding-bottom:calc(6px + var(--wb-safe-bottom,0px))}",
      ".wbs-sheet{display:flex;flex-direction:column;padding:2px 4px 8px;min-height:0}",
      ".wbs-sheet-row{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 10px;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:13px;text-align:left;cursor:pointer}",
      ".wbs-sheet-row:hover{background:var(--wbs-soft)}",
      ".wbs-sheet-row:focus-visible{outline:2px solid color-mix(in srgb,var(--wbs-accent) 55%,transparent);outline-offset:1px}",
      ".wbs-sheet-row.danger{color:var(--wb-danger)}",
      ".wbs-sheet-row small{margin-left:auto;color:var(--wbs-muted);font-size:11px;max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-sheet-title{padding:10px 10px 4px;font-size:11px;color:var(--wbs-muted)}",
      // 触摸没有 hover：面板里的树行把「＋ ✎ 🗑」常显，并且各给 32×32 的命中区。
      ".wbs-tree-sheet .wbs-node{min-height:44px;padding-right:4px}",
      ".wbs-tree-sheet .wbs-node-actions{display:flex;gap:2px}",
      ".wbs-tree-sheet .wbs-node-name{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-tree-sheet .wbs-mini{width:32px;height:32px;justify-content:center}",
      // 抽屉顶部「全部站点」根行：回到顶层目录，跟普通树行同高。
      ".wbs-node-root{display:flex;align-items:center;gap:6px;min-height:44px;padding:0 10px;border-radius:8px;cursor:pointer}",
      ".wbs-node-root:hover{background:var(--wbs-soft)}",
      ".wbs-node-root.active{background:color-mix(in oklab,var(--wb-accent) 12%,transparent);color:var(--wb-accent)}",
      ".wbs-node-root:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbs-sheet .wbs-node[aria-disabled=true]{opacity:.42;cursor:not-allowed;background:transparent}",
      ".wbs-filter-block{padding:8px 2px 4px;border-bottom:1px solid color-mix(in oklab,var(--wb-line) 60%,transparent)}",
      ".wbs-filter-block:last-child{border-bottom:0}",
      ".wbs-radios{display:flex;flex-direction:column;gap:2px}",
      ".wbs-radio-row{display:flex;align-items:center;gap:9px;min-height:40px;padding:0 10px;border-radius:8px;font-size:13px;cursor:pointer}",
      ".wbs-radio-row:hover{background:var(--wbs-soft)}",
      ".wbs-selectbar{display:flex;align-items:center;gap:8px;width:100%;min-height:32px;font-size:13px}",
      ".wbs-bulkbar{padding:8px 12px}",
      ".wbs-card.is-picked{border-color:color-mix(in oklab,var(--wb-accent) 55%,transparent);background:color-mix(in oklab,var(--wb-accent) 7%,var(--wb-card))}",
      ".wbs-form-panel{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}",
      ".wbs-form-steps{flex:none;padding:2px 2px 0}",
      ".wbs-form-body{flex:1 1 auto;min-height:0;overflow:auto;padding:4px 2px 10px}",
      ".wbs-form-body .wbs-field{margin-bottom:12px}",
      ".wbs-form-body .wbs-dirlist{max-height:none}",
      ".wbs-form-foot{display:flex;align-items:center;gap:8px;padding:10px 2px 4px}",
      ".wbs-form-err{flex:1;min-width:0;color:var(--wb-danger);font-size:12px}",
      ".wbs-linklist{display:flex;flex-direction:column;padding:0 4px}",
      ".wbs-linkitem{display:flex;align-items:flex-start;gap:8px;padding:10px 8px;border-bottom:1px solid color-mix(in oklab,var(--wb-line) 55%,transparent)}",
      ".wbs-linkitem:last-child{border-bottom:0}",
      ".wbs-linkitem-main{flex:1;min-width:0}",
      ".wbs-linkitem-desc{font-size:12px;color:var(--wbs-muted)}",
      ".wbs-linkitem-url{font-size:13px;color:var(--wb-accent);text-decoration:none;overflow-wrap:anywhere}",
      // 统计窄档（≤600，含 ≤519）：不换壳，只收像素——KPI 压高度、卡间距收紧、
      // 表头折行、单元格左右内边距收到 6px（见 69 号稿 §3.4、§4.1）。
      // 列裁剪仍在视图层的 colsOf 白名单里做，这里不藏列。
      ":where([data-wb-lt600]) .wbs-stats{padding:10px 0 0}",
      ":where([data-wb-lt600]) .wbs-stats .wbs-sgrid{gap:8px}",
      ":where([data-wb-lt600]) .wbs-stats .wbs-sitecard{padding:12px}",
      ":where([data-wb-lt600]) .wbs-stats .wbs-chead{gap:6px;margin-bottom:8px}",
      ":where([data-wb-lt600]) .wbs-stats .wbs-kpis{gap:8px}",
      ":where([data-wb-lt600]) .wbs-stats .wbs-kpi{padding:10px 12px}",
      ":where([data-wb-lt600]) .wbs-stats .wbs-kpi-v{font-size:20px;margin-top:2px}",
      ":where([data-wb-lt600]) .wbs-stats .wbs-kpi-l{font-size:11px;gap:4px}",
      ":where([data-wb-lt600]) .wbs-stats .wbs-kpi-h{margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ":where([data-wb-lt600]) .wbs-stats .wbs-table th{white-space:normal;padding:6px}",
      ":where([data-wb-lt600]) .wbs-stats .wbs-table td{padding:6px;overflow-wrap:anywhere}",
      ".wbs-strip{min-width:0}",
      // 详情抽屉：一节一件事，节与节之间只留一条分隔线，不在行内并排塞信息。
      ".wbs-detail-sec{display:flex;flex-direction:column;gap:6px;padding:10px 0;border-top:1px solid var(--wbs-line)}",
      ".wbs-detail-sec:first-child{border-top:0;padding-top:0}",
      ".wbs-detail-desc{font-size:13px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--wbs-muted)}",
      ".wbs-detail-sec .wbs-dirpath{gap:4px;flex-direction:column;align-items:flex-start}",
      ".wbs-filter-input{width:100%;box-sizing:border-box;min-height:40px;padding:0 10px;border:1px solid var(--wbs-line);border-radius:8px;background:var(--wbs-card);color:inherit;font:inherit;font-size:13px}",
      ".wbs-filter-input:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      // 选择模式的顶栏与批量条。
      ".wbs-selbar{min-height:34px}",
      ".wbs-selcount{font-size:13px;font-variant-numeric:tabular-nums;white-space:nowrap}",
      // 底部面板里的操作行：44px 命中区，图标 + 文案 + 右侧补充信息。
      ".wbs-panelrow{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 10px;box-sizing:border-box;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:13px;text-align:left;text-decoration:none;cursor:pointer}",
      ".wbs-panelrow:hover{background:var(--wbs-soft)}",
      ".wbs-panelrow:focus-visible{outline:2px solid color-mix(in srgb,var(--wbs-accent) 55%,transparent);outline-offset:1px}",
      ".wbs-panelrow.danger{color:var(--wb-danger)}",
      ".wbs-panelrow.is-disabled,.wbs-panelrow[disabled]{opacity:.45;cursor:not-allowed;background:transparent}",
      ".wbs-panelrow-ico{display:flex;align-items:center;flex:none;color:var(--wbs-muted)}",
      ".wbs-panelrow.danger .wbs-panelrow-ico{color:var(--wb-danger)}",
      ".wbs-panelrow-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-panelrow-meta{flex:none;max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--wbs-muted);font-size:11px}",
      // 只读链接清单面板（「查看全部 N 条」）。
      ".wbs-linklist-head{padding:4px 10px 10px}",
      ".wbs-linklist-name{font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-linkrow-line{display:flex;flex-direction:column;gap:3px;padding:9px 10px;border-bottom:1px solid color-mix(in oklab,var(--wb-line) 55%,transparent)}",
      ".wbs-linkrow-line:last-child{border-bottom:0}",
      ".wbs-linkrow-desc{display:flex;align-items:center;gap:6px;min-width:0;font-size:13px}",
      ".wbs-linkrow-desc span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-linkrow-desc small{flex:none;color:var(--wb-accent);font-size:10px;border:1px solid color-mix(in oklab,var(--wb-accent) 40%,transparent);border-radius:999px;padding:0 5px}",
      ".wbs-linkrow-url{display:flex;align-items:center;gap:8px;min-width:0;font-size:12px}",
      ".wbs-linkrow-url a{flex:1;min-width:0;color:var(--wb-accent);text-decoration:none;overflow-wrap:anywhere}",
      // 筛选面板：标签清单 + 排序分段 + 每页分段。
      // 抽屉正文自己滚：放不下时滚的是这一层，底栏永远留在原位。
      ".wbs-filter{display:flex;flex-direction:column;gap:2px;flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}",
      // 标签清单最多占一半高度，排序与每页不能被清单顶出屏幕。
      ".wbs-filter .wbck{flex:0 0 auto}",
      ".wbs-filter .wbck-list{max-height:34vh}",
      ".wbs-filter-sec{padding:6px 2px 10px;border-bottom:1px solid color-mix(in oklab,var(--wb-line) 60%,transparent)}",
      ".wbs-filter-sec:last-child{border-bottom:0}",
      ".wbs-filter-title{display:flex;align-items:center;gap:6px;margin-bottom:6px;font-size:12px;font-weight:600;color:var(--wbs-muted)}",
      ".wbs-seg{display:flex;flex-wrap:wrap;gap:6px}",
      ".wbs-segbtn{display:inline-flex;align-items:center;gap:4px;min-height:32px;padding:0 12px;border:1px solid var(--wbs-line);border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:12px;cursor:pointer}",
      ".wbs-segbtn:hover{background:var(--wbs-soft)}",
      ".wbs-segbtn.on{border-color:color-mix(in srgb,var(--wbs-accent) 45%,transparent);background:color-mix(in srgb,var(--wbs-accent) 8%,transparent);color:var(--wbs-accent)}",
      ".wbs-segbtn:focus-visible{outline:2px solid color-mix(in srgb,var(--wbs-accent) 55%,transparent);outline-offset:1px}",
      // 窄档主区：单列、卡片区是唯一滚动层，顶栏/筛选行/底条都不滚。
      ":where([data-wb-lt600]) .wbs-main{padding:8px;gap:6px}",
      ":where([data-wb-lt600]) .wbs-cards{padding:0 0 8px;gap:8px}",
      ":where([data-wb-lt600]) .wbs-pager{min-height:34px}",
      ":where([data-wb-lt600]) .wbs-empty{padding:24px 12px}",
      // 窄档整屏表单：字段单列、链接行收成一列、保存条贴底并吃安全区。
      ":where([data-wb-lt600]) .wbs-form-body{padding:0 2px 8px}",
      // 整屏表单是单列任务流：这张壳只在 compact 变体里挂载，不用再拿宽度阶梯重复裁决一次。
      ".wbs-form-panel .wbctl-form{grid-template-columns:1fr}",
      ".wbs-form-panel .wbctl-form>.full{grid-column:auto}",
      ":where([data-wb-lt600]) .wbs-form-foot{padding:10px 2px calc(6px + var(--wb-safe-bottom,0px))}",
      /* 一档一壳之后：每档的根节点自带档位类，结构差异写在各自的类下，而不是宽度阶梯里。 */
      ".wbs-mid,.wbs-narrow{display:flex;flex-direction:column;height:100%;min-height:0}",
      ".wbs-mid .wbs-main,.wbs-narrow .wbs-main{height:100%;min-height:0}",
      // 列表是唯一滚动层：外壳只负责撑开高度，滚动交给里面的表格/卡片流/行列表。
      ".wbs-scroll{flex:1 1 auto;min-height:0;min-width:0;display:flex;flex-direction:column}",
      ".wbs-scroll>.wbs-cards{flex:1 1 auto;min-height:0;overflow:auto}",
      // 最窄档：一行一个站点，行尾只有一个入口，整行都是长按/打开的热区。
      // 追加式加载：底条与分页同高，按安全区留白。
      ".wbs-loadmore{flex:none;display:flex;align-items:center;justify-content:center;gap:10px;padding:6px 2px calc(6px + var(--wb-safe-bottom,0px));font-size:12px;color:var(--wbs-muted)}",
      // 最窄档顶栏：路径吃满，右侧一个主按钮加一个「⋯」。
      ".wbs-topbar-narrow{gap:4px}",
      // 站点名做成按钮时保留原字形，只是多一个可点热区。
      ".wbs-site-name.as-link{border:0;background:transparent;color:inherit;font:inherit;padding:0;text-align:left;cursor:pointer}",
      ".wbs-site-name.as-link:hover{color:var(--wbs-accent)}",
      // 中档/紧凑档的指标区固定两列，不再依赖共享图表库的宽度规则。
      ".wbs-kpis.wbs-kpis-2{grid-template-columns:repeat(2,minmax(0,1fr))}",
      // 链接行在窄档改成两列（结构差异跟着窄档的壳走，不挂在宽度阶梯上）。
      ".wbs-compact .wbs-linkrow,.wbs-narrow .wbs-linkrow{grid-template-columns:1fr 1fr}",
      /* 中档（760–899）：目录窄栏常驻，右侧两列卡片。侧栏宽度是这一档的结构事实，写在壳的类下。 */
      ".wbs-midsplit{display:flex;flex:1 1 auto;min-width:0;min-height:0;gap:10px}",
      ".wbs-midsplit>.wbs-tree{width:200px;flex:0 0 200px;height:100%}",
      ".wbs-midsplit>.wbs-main{flex:1 1 auto;min-width:0}",
      /* 目录整屏：面包屑回跳任意层，行内只有一个「⋯」，底部一条主操作。 */
      ".wbs-dirbar{flex:none;padding:2px 2px 8px}",
      ".wbs-dirlayer{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;padding:2px 0}",
      ".wbs-dirrow{display:flex;align-items:center;gap:2px;min-height:52px;border-bottom:1px solid color-mix(in oklab,var(--wb-line) 55%,transparent)}",
      ".wbs-dirrow-main{display:flex;align-items:center;gap:8px;flex:1 1 auto;min-width:0;min-height:44px;padding:0 6px;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:13px;text-align:left;cursor:pointer}",
      ".wbs-dirrow-main:hover{background:var(--wbs-soft)}",
      ".wbs-dirrow-main:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbs-dirrow.cur .wbs-dirrow-main{color:var(--wb-accent);font-weight:600}",
      ".wbs-dirrow-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-dirrow-cur{flex:none;font-size:10.5px;padding:1px 6px;border-radius:999px;background:var(--wbs-soft);color:var(--wbs-muted)}",
      ".wbs-dirrow-empty{padding:40px 16px;text-align:center;font-size:12.5px;line-height:1.7;color:var(--wbs-muted)}",
      ".wbs-dirscreen-foot{display:flex;align-items:center;gap:8px;flex:none;padding:10px 0 calc(4px + var(--wb-safe-bottom,0px));border-top:1px solid var(--wbs-line)}",
      /* 搜索整屏：一块输入 + 一块结果，输入框 16px 防 iOS 放大。 */
      ".wbs-searchscreen{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}",
      ".wbs-searchform{display:flex;flex-direction:column;gap:8px;flex:none;padding:2px 0 8px}",
      ".wbs-searchbox{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 10px;border:1px solid var(--wbs-line);border-radius:10px;background:var(--wbs-card);color:var(--wbs-muted)}",
      ".wbs-searchinput{flex:1;min-width:0;height:42px;border:0;outline:0;background:transparent;color:var(--wb-text,inherit);font:inherit;font-size:16px}",
      ".wbs-searchhint{padding:4px 2px;font-size:12px;line-height:1.6;color:var(--wbs-muted)}",
      ".wbs-searchlist{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain}",
      ".wbs-searchcount{padding:4px 2px 6px;font-size:11px;color:var(--wbs-muted)}",
      ".wbs-searchrow{display:flex;align-items:center;gap:2px;min-height:56px;border-bottom:1px solid color-mix(in oklab,var(--wb-line) 55%,transparent)}",
      ".wbs-searchrow-main{display:flex;flex-direction:column;gap:1px;flex:1;min-width:0;padding:8px 6px;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}",
      ".wbs-searchrow-main:hover{background:var(--wbs-soft)}",
      ".wbs-searchrow-main:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbs-searchrow-name{font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-searchrow-host{font-size:11px;color:var(--wbs-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      /* 统计窄档/短屏档：单列网格，明细改折叠清单，绝不出现横向滚动的表格。 */
      ".wbs-strip-compact{display:flex;align-items:center;gap:8px;flex-wrap:nowrap;min-width:0;padding:2px 0}",
      ".wbs-strip-compact .wbs-btn.sm{gap:6px;min-width:0;max-width:100%}",
      ".wbs-strip-compact .wbs-btn.sm span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-strip-compact .wbs-muted{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-statspick{display:flex;flex-direction:column;gap:10px;padding:12px}",
      ".wbs-sgrid-1{grid-template-columns:minmax(0,1fr)}",
      ".wbs-sgrid-2{grid-template-columns:repeat(2,minmax(0,1fr))}",
      ".wbs-nsec{min-width:0;border:1px solid var(--wbs-line);border-radius:12px;background:var(--wb-card);padding:10px 12px}",
      ".wbs-nlist{display:flex;flex-direction:column;gap:0;min-width:0}",
      ".wbs-nrow{display:flex;align-items:baseline;gap:8px;min-width:0;padding:7px 0;border-bottom:1px solid color-mix(in oklab,var(--wb-line) 45%,transparent)}",
      ".wbs-nrow:last-child{border-bottom:0}",
      ".wbs-nrow-main{flex:1;min-width:0;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-nrow-meta{flex:none;max-width:46%;font-size:11px;text-align:right;color:var(--wbs-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbs-nempty{padding:10px 2px;font-size:12px;color:var(--wbs-muted)}",
      // 短屏档压缩头区：时间条与指标各让出一点高度，图表两列成对。
      ".wbs-stats-short{padding-top:0}",
      ".wbs-stats-short .wbs-strip{padding:0 0 2px}",
      ".wbs-stats-short .wbs-sgrid{gap:8px}",
      ".wbs-stats-narrow .wbs-sgrid{gap:8px}"
    ].concat(require_sticky_bar().styles, require_scroll_strip().styles).concat(require_stepper().styles, require_staged_dialog().styles).concat(require_filter_checklist_styles()).concat(require_client_base_styles().secretFieldStyles).concat([require_date_picker_styles()("wbs")]).concat(require_icon_toggle().styles).concat(require_split_panel().styles).concat(require_panel_host().styles).concat(require_disclosure_styles()).join("\n");
  }
});

// packages/addons/sites/client/client.src.cjs
var React = require("react");
var h = React.createElement;
var TagFilter = require_tagfilter();
var IT = require_icon_toggle();
var SP = require_split_panel();
var createOverlay = require_overlay();
var staged = require_staged_dialog();
(function() {
  var host = window.__WB_HOST__;
  if (!host) {
    console.error("[wb-addon-sites] \u7F3A\u5C11 window.__WB_HOST__\uFF0C\u65E0\u6CD5\u6CE8\u518C\u7AD9\u70B9\u89C6\u56FE");
    module.exports = { name: "dsh-workbench-sites", inject: [], apply: function() {
    } };
    return;
  }
  var React2 = require("react");
  var h2 = React2.createElement;
  var kit = require_kit();
  var icons = kit.icons, tabIcon = kit.tabIcon;
  var statsView = require_stats();
  var sitesView = require_sites_body();
  var SitesStatsWide = statsView.SitesStatsView;
  var SitesStatsMid = statsView.SitesStatsMid;
  var SitesStatsNarrow = statsView.SitesStatsNarrow;
  var SitesStatsShort = statsView.SitesStatsShort;
  var SitesWide = sitesView.SitesView;
  var SitesMid = sitesView.SitesMid;
  var SitesCompact = sitesView.SitesCompact;
  var SitesNarrow = sitesView.SitesNarrow;
  var injectStyles = require_inject_styles();
  var cssText = require_styles();
  injectStyles({ id: "wb-addon-sites-css", css: cssText });
  host.registerAddon({
    id: "wb-addon-sites",
    version: "1.23.3",
    icon: icons.ICONS["globe"],
    views: [
      // 每个尺寸段一个独立壳：宿主用 resolveVariant 裁决命中哪一个，只挂载那一个组件。
      // 阈值只在这里出现一次；宽档（不声明）回落 component。
      {
        id: "stats",
        icon: tabIcon("chart"),
        title: { zh: "\u7EDF\u8BA1", en: "Stats" },
        component: SitesStatsWide,
        // 四档四种真实结构：宽档 12 列；中档 KPI 两列、卡片整宽、表格裁列；
        // 窄档单列且把表格换成折叠清单；短屏档砍趋势、图表成对。窄档在前、short 在后，
        // 390×500 同时命中两档时让「更矮」的 short 赢。
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: SitesStatsMid },
          { id: "narrow", when: { maxWidth: 519 }, component: SitesStatsNarrow },
          { id: "short", when: { maxHeight: 560 }, component: SitesStatsShort }
        ]
      },
      {
        id: "sites",
        icon: tabIcon("globe"),
        title: { zh: "\u8BB0\u5F55", en: "Records" },
        component: SitesWide,
        display: [
          // 声明按宽度降序：同分时后写者胜，narrow 必须放最后，390 宽才会选到它。
          { id: "mid", when: { maxWidth: 899 }, component: SitesMid },
          { id: "compact", when: { maxWidth: 759 }, component: SitesCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: SitesNarrow }
        ]
      }
    ]
  });
  module.exports = { name: "dsh-workbench-sites", inject: [], apply: function() {
  } };
})();
    return module.exports;
  },
});
