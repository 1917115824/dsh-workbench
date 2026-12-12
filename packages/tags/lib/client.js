// 由 scripts/build/build-addon-clients.mjs 生成；请修改对应 client/client.src.cjs 后重新构建。
window.__ModuleLoader__ = window.__ModuleLoader__ || { modules: {}, load: function (m) { this.modules[m.id] = m.factory; } };
window.__ModuleLoader__.load({
  id: "dsh-workbench-tags",
  factory: function (require) {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";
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
      var ICONS2 = Object.assign({}, glyphs);
      function Icon2(props) {
        var C = ICONS2[props.name] || (opts.fallback ? ICONS2[opts.fallback] : null);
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
      var set = { ICONS: ICONS2, Icon: Icon2 };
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
var search_exports = {};
__export(search_exports, {
  __iconData: () => __iconData,
  default: () => Search
});
var __iconData, Search;
var init_search = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs"() {
    init_createLucideIcon();
    __iconData = {
      name: "search",
      size: 24,
      node: [
        ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
        ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
      ]
    };
    __iconData.node;
    Search = createLucideIcon(__iconData);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
var x_exports = {};
__export(x_exports, {
  __iconData: () => __iconData2,
  default: () => X
});
var __iconData2, X;
var init_x = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs"() {
    init_createLucideIcon();
    __iconData2 = {
      name: "x",
      size: 24,
      node: [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
      ]
    };
    __iconData2.node;
    X = createLucideIcon(__iconData2);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs
var plus_exports = {};
__export(plus_exports, {
  __iconData: () => __iconData3,
  default: () => Plus
});
var __iconData3, Plus;
var init_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs"() {
    init_createLucideIcon();
    __iconData3 = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }]
      ]
    };
    __iconData3.node;
    Plus = createLucideIcon(__iconData3);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData4, Trash;
var init_trash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs"() {
    init_createLucideIcon();
    __iconData4 = {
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
    __iconData4.node;
    Trash = createLucideIcon(__iconData4);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs
var pencil_exports = {};
__export(pencil_exports, {
  __iconData: () => __iconData5,
  default: () => Pencil
});
var __iconData5, Pencil;
var init_pencil = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs"() {
    init_createLucideIcon();
    __iconData5 = {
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
    __iconData5.node;
    Pencil = createLucideIcon(__iconData5);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
var check_exports = {};
__export(check_exports, {
  __iconData: () => __iconData6,
  default: () => Check
});
var __iconData6, Check;
var init_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs"() {
    init_createLucideIcon();
    __iconData6 = {
      name: "check",
      size: 24,
      node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
    };
    __iconData6.node;
    Check = createLucideIcon(__iconData6);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
var refresh_cw_exports = {};
__export(refresh_cw_exports, {
  __iconData: () => __iconData7,
  default: () => RefreshCw
});
var __iconData7, RefreshCw;
var init_refresh_cw = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs"() {
    init_createLucideIcon();
    __iconData7 = {
      name: "refresh-cw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }]
      ]
    };
    __iconData7.node;
    RefreshCw = createLucideIcon(__iconData7);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chart-column.mjs
var chart_column_exports = {};
__export(chart_column_exports, {
  __iconData: () => __iconData8,
  default: () => ChartColumn
});
var __iconData8, ChartColumn;
var init_chart_column = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chart-column.mjs"() {
    init_createLucideIcon();
    __iconData8 = {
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
    __iconData8.node;
    ChartColumn = createLucideIcon(__iconData8);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs
var settings_exports = {};
__export(settings_exports, {
  __iconData: () => __iconData9,
  default: () => Settings
});
var __iconData9, Settings;
var init_settings = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs"() {
    init_createLucideIcon();
    __iconData9 = {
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
    __iconData9.node;
    Settings = createLucideIcon(__iconData9);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs
var database_exports = {};
__export(database_exports, {
  __iconData: () => __iconData10,
  default: () => Database
});
var __iconData10, Database;
var init_database = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs"() {
    init_createLucideIcon();
    __iconData10 = {
      name: "database",
      size: 24,
      node: [
        ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
        ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
        ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
      ]
    };
    __iconData10.node;
    Database = createLucideIcon(__iconData10);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tags.mjs
var tags_exports = {};
__export(tags_exports, {
  __iconData: () => __iconData11,
  default: () => Tags
});
var __iconData11, Tags;
var init_tags = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tags.mjs"() {
    init_createLucideIcon();
    __iconData11 = {
      name: "tags",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z",
            key: "16rjxf"
          }
        ],
        [
          "path",
          { d: "M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193", key: "178nd4" }
        ],
        ["circle", { cx: "10.5", cy: "6.5", r: ".5", fill: "currentColor", key: "12ikhr" }]
      ]
    };
    __iconData11.node;
    Tags = createLucideIcon(__iconData11);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/code-xml.mjs
var code_xml_exports = {};
__export(code_xml_exports, {
  __iconData: () => __iconData12,
  default: () => CodeXml
});
var __iconData12, CodeXml;
var init_code_xml = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/code-xml.mjs"() {
    init_createLucideIcon();
    __iconData12 = {
      name: "code-xml",
      size: 24,
      node: [
        ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
        ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
        ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
      ],
      aliases: ["code-2"]
    };
    __iconData12.node;
    CodeXml = createLucideIcon(__iconData12);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tag.mjs
var tag_exports = {};
__export(tag_exports, {
  __iconData: () => __iconData13,
  default: () => Tag
});
var __iconData13, Tag;
var init_tag = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tag.mjs"() {
    init_createLucideIcon();
    __iconData13 = {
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
    __iconData13.node;
    Tag = createLucideIcon(__iconData13);
  }
});

// packages/addons/tags/client/ui/icons.cjs
var require_icons2 = __commonJS({
  "packages/addons/tags/client/ui/icons.cjs"(exports2, module2) {
    "use strict";
    var icons2 = require_icons();
    var set = icons2.create("wbg", {
      search: (init_search(), __toCommonJS(search_exports)).default,
      x: (init_x(), __toCommonJS(x_exports)).default,
      plus: (init_plus(), __toCommonJS(plus_exports)).default,
      trash: (init_trash_2(), __toCommonJS(trash_2_exports)).default,
      pencil: (init_pencil(), __toCommonJS(pencil_exports)).default,
      check: (init_check(), __toCommonJS(check_exports)).default,
      refresh: (init_refresh_cw(), __toCommonJS(refresh_cw_exports)).default,
      chart: (init_chart_column(), __toCommonJS(chart_column_exports)).default,
      settings: (init_settings(), __toCommonJS(settings_exports)).default,
      database: (init_database(), __toCommonJS(database_exports)).default,
      tags: (init_tags(), __toCommonJS(tags_exports)).default,
      "code-2": (init_code_xml(), __toCommonJS(code_xml_exports)).default,
      tag: (init_tag(), __toCommonJS(tag_exports)).default
    }, { tabIcon: true });
    module2.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label, tabIcon: set.tabIcon };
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

// packages/addons/tags/client/stats/charts.cjs
var require_charts = __commonJS({
  "packages/addons/tags/client/stats/charts.cjs"(exports2, module2) {
    "use strict";
    var lib = require_stats_charts();
    var EXTRA_STYLES = [
      ".@-ghost{appearance:none;border:1px solid var(--wb-border);background:var(--wb-card);color:var(--wb-muted);border-radius:8px;font-size:12px;padding:6px 10px;cursor:pointer}",
      ".@-ghost:hover{border-color:var(--wb-accent);color:var(--wb-accent)}",
      // wide：左 Top 榜 + 右统计两栏；mid/compact/narrow 的壳会把正文改成单列流。
      ".@-stats-columns{display:flex;gap:12px;align-items:flex-start}",
      ".@-top-column{flex:0 0 32%;min-width:0}.@-stats-main{flex:1;min-width:0}",
      ".@-top-scroll{max-height:min(64vh,720px);overflow-y:auto;overscroll-behavior:contain}",
      ".@-top-head,.@-top-row{display:grid;grid-template-columns:28px minmax(0,1fr) 44px;gap:6px;align-items:center;height:28px;box-sizing:border-box;font-size:12px;text-align:left}",
      ".@-top-head{position:sticky;top:0;z-index:1;background:var(--wb-card);color:var(--wb-muted);border-bottom:1px solid var(--wb-border)}",
      ".@-top-row{appearance:none;width:100%;padding:0;border:0;background:transparent;color:inherit;cursor:pointer;font-family:inherit}",
      ".@-top-row:hover{background:var(--wb-surface)}.@-top-row:focus-visible{outline:2px solid var(--wb-accent);outline-offset:-2px}",
      ".@-top-name{position:relative;min-width:0;height:24px;line-height:24px}.@-top-label{position:relative;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".@-top-fill{position:absolute;left:0;top:3px;bottom:3px;border-radius:3px;background:color-mix(in srgb,var(--wb-accent) 14%,transparent)}",
      ".@-top-rank{color:var(--wb-muted);font-variant-numeric:tabular-nums}.@-top-count{text-align:right;font-variant-numeric:tabular-nums}",
      ".@-stats-main>.@-span-6:first-child{grid-column:span 12}",
      ".@-leg-note{font-style:normal;font-size:11px;color:var(--wb-muted);margin-left:2px}",
      // ghost 按钮在本页沿用原inline-block外观，避免基件的 inline-flex 改变基线对齐。
      ".@-ghost{display:inline-block}",
      // KPI 列数由壳传类名决定（wide/mid 4 列，compact/narrow 2 列），覆盖基件 ≤899 的兜底两列。
      ".@-kpis-4{grid-template-columns:repeat(4,minmax(0,1fr))}",
      ".@-kpis-2{grid-template-columns:repeat(2,minmax(0,1fr))}",
      // 单列流：mid/compact/narrow 的正文容器改为竖向排列（结构规则只写在壳根类名上）。
      ".wbg-stats-mid .wbg-stats-flow,.wbg-stats-compact .wbg-stats-flow,.wbg-stats-narrow .wbg-stats-flow{display:flex;flex-direction:column}",
      ".wbg-stats-mid .wbg-top-card,.wbg-stats-compact .wbg-top-card,.wbg-stats-narrow .wbg-top-card{min-width:0}",
      // ≤519：Top 榜卡内滚收紧到 min(48vh,420px)（69 §3.3）。
      ".wbg-stats-narrow .wbg-top-scroll{max-height:min(48vh,420px)}",
      // 像素细节（字号/内边距/名称折行）走容器查询，不含结构开关。
      ":where([data-wb-lt600]) .wbg-stats .wbg-scard{padding:12px}",
      ":where([data-wb-lt600]) .wbg-stats .wbg-ctitle{font-size:12.5px}",
      ":where([data-wb-lt600]) .wbg-stats .wbg-table th,:where([data-wb-lt600]) .wbg-stats .wbg-table td{padding-left:6px;padding-right:6px}",
      ":where([data-wb-lt600]) .wbg-stats .wbg-date{width:104px}",
      ":where([data-wb-lt600]) .wbg-stats .wbg-c-name{white-space:normal;overflow-wrap:anywhere;word-break:break-word}"
    ];
    module2.exports = {
      colors: lib.colors,
      makeCharts: function(prefix) {
        return lib.makeCharts(prefix, { styles: EXTRA_STYLES, showNote: true });
      }
    };
  }
});

// packages/addons/tags/client/stats/bus.cjs
var require_bus = __commonJS({
  "packages/addons/tags/client/stats/bus.cjs"(exports2, module2) {
    "use strict";
    function create(initial) {
      var state = initial;
      var listeners = [];
      return {
        get: function() {
          return state;
        },
        set: function(patch) {
          var next = typeof patch === "function" ? patch(state) : Object.assign({}, state, patch);
          if (next === state) return state;
          state = next;
          listeners.slice().forEach(function(fn) {
            try {
              fn(state);
            } catch (e) {
              console.error("[tags-stats-store] \u8BA2\u9605\u8005\u629B\u9519", e);
            }
          });
          return state;
        },
        subscribe: function(fn) {
          if (typeof fn !== "function") return function() {
          };
          listeners.push(fn);
          return function() {
            var i = listeners.indexOf(fn);
            if (i >= 0) listeners.splice(i, 1);
          };
        }
      };
    }
    function useSnapshot(React2, bus) {
      var pair = React2.useState(0);
      var bump = pair[1];
      React2.useEffect(function() {
        return bus.subscribe(function() {
          bump(function(n) {
            return n + 1;
          });
        });
      }, [bus]);
      return bus.get();
    }
    module2.exports = { create, useSnapshot };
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

// packages/addons/tags/client/stats/store.cjs
var require_store = __commonJS({
  "packages/addons/tags/client/stats/store.cjs"(exports2, module2) {
    "use strict";
    var busLib = require_bus();
    var configClient = require_config_client();
    var RANGES = ["7d", "30d", "90d", "365d", "all"];
    var CFG_FALLBACK = { "stats.range": "30d", "stats.top": 10, "stats.showKpi": true };
    var EVENTS = ["tags-changed", "tasks-changed", "sites-changed", "storage-changed"];
    function seed() {
      return {
        ready: false,
        cfg: CFG_FALLBACK,
        range: "30d",
        rangePinned: false,
        custom: null,
        data: null,
        error: "",
        loading: true
      };
    }
    var bus = busLib.create(seed());
    var runtime = { api: null, seq: 0, cfgLoading: false, off: null, timer: null, pending: false, visBound: false };
    function get() {
      return bus.get();
    }
    function subscribe(fn) {
      return bus.subscribe(fn);
    }
    function rangeOf(cfg) {
      var value = cfg && cfg["stats.range"];
      return RANGES.indexOf(value) >= 0 ? value : "30d";
    }
    function topOf(cfg) {
      var n = Math.floor(Number(cfg && cfg["stats.top"]));
      if (!(n >= 5)) n = 10;
      if (n > 100) n = 100;
      return n;
    }
    function loadConfig() {
      var api = runtime.api;
      if (!api || runtime.cfgLoading) return;
      runtime.cfgLoading = true;
      configClient.readConfig(api, "tags", CFG_FALLBACK, 0).then(function(values) {
        runtime.cfgLoading = false;
        var cfg = values || CFG_FALLBACK;
        var patch = { ready: true, cfg };
        if (!get().rangePinned) patch.range = rangeOf(cfg);
        bus.set(patch);
        load(false);
      }, function() {
        runtime.cfgLoading = false;
        bus.set({ ready: true, cfg: CFG_FALLBACK });
        load(false);
      });
    }
    function load(silent) {
      var api = runtime.api;
      if (!api || typeof api.call !== "function") return Promise.resolve();
      var state = get();
      var custom = state.custom || {};
      var from = custom.from || "";
      var to = custom.to || "";
      var complete = !!(from && to && from <= to);
      if ((from || to) && !complete) return Promise.resolve();
      var id = ++runtime.seq;
      if (!silent) bus.set({ loading: true });
      var args = { top: topOf(state.cfg), topTagsLimit: 100 };
      if (complete) {
        args.from = from;
        args.to = to;
      } else {
        args.range = state.range;
      }
      return Promise.resolve(api.call("tags.statsReport", args)).then(function(r) {
        return r && r.result !== void 0 ? r.result : r;
      }).then(function(data) {
        if (id === runtime.seq) bus.set({ data, error: "", loading: false });
      }).catch(function(e) {
        if (id === runtime.seq) bus.set({ error: String(e && e.message || e || "load failed"), loading: false });
      });
    }
    function schedule() {
      if (runtime.timer) clearTimeout(runtime.timer);
      runtime.timer = setTimeout(function() {
        runtime.timer = null;
        load(true);
      }, 800);
    }
    function bind(api) {
      if (typeof api.subscribe === "function") {
        runtime.off = api.subscribe(function(payload) {
          var event = payload && payload.event;
          if (EVENTS.indexOf(event) < 0) return;
          if (typeof document !== "undefined" && document.visibilityState && document.visibilityState !== "visible") {
            runtime.pending = true;
            return;
          }
          schedule();
        });
      }
      if (typeof document !== "undefined" && !runtime.visBound) {
        runtime.visBound = true;
        document.addEventListener("visibilitychange", function() {
          if (document.visibilityState === "visible" && runtime.pending) {
            runtime.pending = false;
            schedule();
          }
        });
      }
    }
    function unbind() {
      if (typeof runtime.off === "function") runtime.off();
      runtime.off = null;
      if (runtime.timer) clearTimeout(runtime.timer);
      runtime.timer = null;
    }
    function ensure(api) {
      if (!api || typeof api.call !== "function") return;
      if (runtime.api !== api) {
        runtime.api = api;
        unbind();
        bus.set({ data: null, error: "", loading: true });
        bind(api);
        loadConfig();
        return;
      }
      if (!get().ready) {
        loadConfig();
        return;
      }
      if (!get().data && !get().loading && !get().error) load(false);
    }
    function refresh() {
      return load(false);
    }
    function setRange(key) {
      bus.set({ range: RANGES.indexOf(key) >= 0 ? key : "30d", rangePinned: true, custom: null });
      return load(false);
    }
    function setCustom(next) {
      var from = next && next.from || "";
      var to = next && next.to || "";
      bus.set({ custom: { from, to } });
      if (!from && !to || from && to && from <= to) return load(false);
      return Promise.resolve();
    }
    function clearCustom() {
      bus.set({ custom: null });
      return load(false);
    }
    function reset() {
      unbind();
      runtime.api = null;
      runtime.seq = 0;
      runtime.cfgLoading = false;
      runtime.pending = false;
      bus.set(seed());
    }
    function useSnapshot(React2) {
      return busLib.useSnapshot(React2, bus);
    }
    module2.exports = {
      RANGES,
      CFG_FALLBACK,
      bus,
      get,
      subscribe,
      ensure,
      load,
      refresh,
      setRange,
      setCustom,
      clearCustom,
      reset,
      topOf,
      rangeOf,
      useSnapshot
    };
  }
});

// packages/addons/tags/client/stats/spec.cjs
var require_spec = __commonJS({
  "packages/addons/tags/client/stats/spec.cjs"(exports2, module2) {
    "use strict";
    var SPEC = {
      wide: {
        key: "wide",
        shellClass: "wbg-stats-wide",
        layout: "two",
        kpiClass: "wbg-kpis wbg-kpis-4",
        histHeight: 0,
        trendHeight: 0,
        donutLegendBottom: false,
        staleCols: ["name", "count", "lastUsedAt"],
        recentCols: ["name", "count", "lastUsedAt"]
      },
      mid: {
        key: "mid",
        shellClass: "wbg-stats-mid",
        layout: "flow",
        kpiClass: "wbg-kpis wbg-kpis-4",
        histHeight: 0,
        trendHeight: 0,
        donutLegendBottom: false,
        staleCols: ["name", "count", "lastUsedAt"],
        recentCols: ["name", "count", "lastUsedAt"]
      },
      compact: {
        key: "compact",
        shellClass: "wbg-stats-compact",
        layout: "flow",
        kpiClass: "wbg-kpis wbg-kpis-2",
        histHeight: 120,
        trendHeight: 180,
        donutLegendBottom: true,
        // ≤759 只留「名称 + 至多 2 个数值列」；近期新增按 69 §3.4 留名称 + 使用数。
        staleCols: ["name", "count"],
        recentCols: ["name", "count"]
      },
      narrow: {
        key: "narrow",
        shellClass: "wbg-stats-narrow",
        layout: "flow",
        kpiClass: "wbg-kpis wbg-kpis-2",
        histHeight: 120,
        trendHeight: 140,
        donutLegendBottom: true,
        // ≤519：沉睡标签按 69 §4.3 线框留「标签名 + 闲置天数」，近期新增留「标签名 + 使用数」。
        staleCols: ["name", "idleDays"],
        recentCols: ["name", "count"]
      }
    };
    module2.exports = { SPEC };
  }
});

// packages/addons/tags/client/stats/top-tags.cjs
var require_top_tags = __commonJS({
  "packages/addons/tags/client/stats/top-tags.cjs"(exports2, module2) {
    var React2 = require("react");
    var h2 = React2.createElement;
    function TopTags(props) {
      var rows = props.rows || [];
      var en = props.lang === "en";
      var activePair = React2.useState(0);
      var active = Math.min(activePair[0], Math.max(0, rows.length - 1));
      var setActive = activePair[1];
      var max = rows.reduce(function(n, row) {
        return Math.max(n, Number(row.count) || 0);
      }, 0);
      function move(event, index) {
        var next = index;
        if (event.key === "ArrowDown") next = Math.min(rows.length - 1, index + 1);
        else if (event.key === "ArrowUp") next = Math.max(0, index - 1);
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = rows.length - 1;
        else return;
        event.preventDefault();
        setActive(next);
        var buttons = event.currentTarget.parentElement.querySelectorAll("button");
        if (buttons[next]) buttons[next].focus();
      }
      return h2(
        "section",
        { className: "wbg-scard wbg-top-card", "aria-label": en ? "Top 100 tags" : "Top 100 \u6807\u7B7E" },
        h2(
          "div",
          { className: "wbg-chead" },
          h2("span", { className: "wbg-ctitle" }, en ? "Top 100 tags" : "Top 100 \u6807\u7B7E"),
          h2("span", { className: "wbg-cnote" }, en ? props.total + " tags total" : "\u5171 " + props.total + " \u4E2A\u6807\u7B7E")
        ),
        h2(
          "div",
          { className: "wbg-top-scroll" },
          h2(
            "div",
            { className: "wbg-top-head", "aria-hidden": true },
            h2("span", null, "#"),
            h2("span", null, en ? "Tag" : "\u6807\u7B7E"),
            h2("span", null, en ? "Uses" : "\u6B21\u6570")
          ),
          h2("div", { className: "wbg-top-rows" }, rows.map(function(row, index) {
            return h2(
              "button",
              {
                key: row.id,
                type: "button",
                className: "wbg-top-row",
                tabIndex: index === active ? 0 : -1,
                "aria-label": en ? "Rank " + (index + 1) + ", " + row.name + ", " + row.count + " uses" : "\u7B2C" + (index + 1) + "\u540D\uFF0C" + row.name + "\uFF0C" + row.count + "\u6B21",
                onFocus: function() {
                  setActive(index);
                },
                onKeyDown: function(event) {
                  move(event, index);
                },
                onClick: function() {
                  if (props.onSelect) props.onSelect(row);
                }
              },
              h2("span", { className: "wbg-top-rank" }, index + 1),
              h2(
                "span",
                { className: "wbg-top-name", title: row.name },
                h2("span", { className: "wbg-top-fill", "aria-hidden": true, style: { width: (max > 0 ? Math.max(0, Number(row.count) / max) * (rows.length === 1 ? 50 : 90) : 0) + "%" } }),
                h2("span", { className: "wbg-top-label" }, row.name)
              ),
              h2("span", { className: "wbg-top-count" }, row.count)
            );
          }))
        )
      );
    }
    module2.exports = { TopTags };
  }
});

// packages/addons/tags/client/views/stats.cjs
var require_stats = __commonJS({
  "packages/addons/tags/client/views/stats.cjs"(exports2, module2) {
    var React2 = require("react");
    var h2 = React2.createElement;
    var charts = require_charts();
    var statsStore = require_store();
    var SPEC = require_spec().SPEC;
    var TopTags = require_top_tags().TopTags;
    var COPY = {
      zh: {
        range7: "\u8FD1 7 \u5929",
        range30: "\u8FD1 30 \u5929",
        range90: "\u8FD1 90 \u5929",
        range365: "\u8FD1 1 \u5E74",
        rangeAll: "\u5168\u90E8",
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
        tags: "\u6807\u7B7E\u603B\u6570",
        used: "\u5DF2\u4F7F\u7528",
        mappings: "\u5173\u8054\u603B\u6570",
        items: "\u8986\u76D6\u5BF9\u8C61",
        avgPerItem: "\u5E73\u5747\u6BCF\u5BF9\u8C61",
        newTags: "\u8303\u56F4\u5185\u65B0\u589E\u6807\u7B7E",
        newMappings: "\u8303\u56F4\u5185\u65B0\u589E\u5173\u8054",
        times: "\u6761",
        current: "\u5F53\u524D",
        inRange: "\u8303\u56F4\u5185",
        ofTotal: "\u5360\u603B\u91CF",
        usage: "\u4F7F\u7528\u6B21\u6570\u5206\u5E03",
        usageNote: "\u6309\u6807\u7B7E\u7684\u5173\u8054\u6761\u6570\u5206\u6876",
        bin0: "0 \u6B21",
        bin1: "1\u20132 \u6B21",
        bin2: "3\u20135 \u6B21",
        bin3: "6\u201310 \u6B21",
        bin4: ">10 \u6B21",
        types: "\u5173\u8054\u5BF9\u8C61\u7C7B\u578B",
        typesNote: "\u6761\u6570=\u5173\u8054\u6761\u6570\uFF0C\u5BF9\u8C61=\u53BB\u91CD\u5BF9\u8C61\uFF1B\u7269\u54C1\u5373\u50A8\u7269\u6A21\u5757\u4E2D\u7684\u7269\u4EF6",
        trend: "\u65B0\u589E\u6807\u7B7E / \u5173\u8054\u8D8B\u52BF",
        trendNote: "\u5305\u542B\u540E\u6765\u89E3\u9664\u7684\u5173\u8054\uFF08\u5386\u53F2\u65B0\u589E\uFF09",
        newTagSeries: "\u65B0\u589E\u6807\u7B7E",
        newMapSeries: "\u65B0\u589E\u5173\u8054",
        stale: "\u6C89\u7761\u6807\u7B7E",
        staleNote: "\u4ECE\u672A\u4F7F\u7528\u6216 90 \u5929\u672A\u4F7F\u7528",
        recent: "\u6700\u8FD1\u4F7F\u7528",
        recentNote: "\u6309\u6700\u8FD1\u4F7F\u7528\u65F6\u95F4\u964D\u5E8F",
        colName: "\u6807\u7B7E",
        colCount: "\u4F7F\u7528\u6B21\u6570",
        colLast: "\u6700\u8FD1\u4F7F\u7528",
        colShare: "\u5360\u6BD4",
        colIdle: "\u95F2\u7F6E",
        idleUnit: "\u5929",
        never: "\u4ECE\u672A\u4F7F\u7528",
        noStale: "\u6CA1\u6709\u6C89\u7761\u6807\u7B7E",
        noRecent: "\u8FD8\u6CA1\u6709\u4F7F\u7528\u8BB0\u5F55",
        noData: "\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u5728\u300C\u6807\u7B7E\u300D\u9875\u521B\u5EFA\u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u6C47\u603B",
        typeSite: "\u7AD9\u70B9",
        typeTask: "\u4EFB\u52A1",
        typeStorage: "\u7269\u54C1",
        typeOther: "\u5176\u4ED6"
      },
      en: {
        range7: "7 days",
        range30: "30 days",
        range90: "90 days",
        range365: "1 year",
        rangeAll: "All",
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
        tags: "Tags",
        used: "Used",
        mappings: "Mappings",
        items: "Objects",
        avgPerItem: "Avg per object",
        newTags: "New tags",
        newMappings: "New mappings",
        times: "",
        current: "Current",
        inRange: "In range",
        ofTotal: "of total",
        usage: "Usage distribution",
        usageNote: "Tags bucketed by mapping count",
        bin0: "0",
        bin1: "1\u20132",
        bin2: "3\u20135",
        bin3: "6\u201310",
        bin4: ">10",
        types: "Object types",
        typesNote: "Links vs distinct objects; Items are storage-module records",
        trend: "New tags / mappings",
        trendNote: "Includes mappings later removed",
        newTagSeries: "Tags",
        newMapSeries: "Mappings",
        stale: "Stale tags",
        staleNote: "Never used or unused for 90 days",
        recent: "Recently used",
        recentNote: "Most recent first",
        colName: "Tag",
        colCount: "Uses",
        colLast: "Last used",
        colShare: "Share",
        colIdle: "Idle",
        idleUnit: "d",
        never: "Never",
        noStale: "No stale tags",
        noRecent: "No usage yet",
        noData: "No tags yet. Create one on the Tags page and the summary appears here.",
        typeSite: "Sites",
        typeTask: "Tasks",
        typeStorage: "Items",
        typeOther: "Other"
      }
    };
    var DAY = 864e5;
    function TagsStatsBody(props) {
      var lang = props.lang === "en" ? "en" : "zh";
      var t = COPY[lang];
      var api = props.api;
      var opts = props.shellOpts || SPEC.wide;
      var ch = React2.useMemo(function() {
        return charts.makeCharts("wbg");
      }, []);
      var snap = statsStore.useSnapshot(React2);
      React2.useEffect(function() {
        statsStore.ensure(api);
      }, [api]);
      var cfg = snap.cfg || {};
      var cfgSections = Array.isArray(cfg["stats.sections"]) ? cfg["stats.sections"] : null;
      function sectionOn(key) {
        return !cfgSections || cfgSections.indexOf(key) >= 0;
      }
      var data = snap.data;
      var err = snap.error;
      var loading = snap.loading;
      var custom = snap.custom || {};
      var customFrom = custom.from || "";
      var customTo = custom.to || "";
      var customOk = !!(customFrom && customTo && customFrom <= customTo);
      var customHint = "";
      if (!customOk && (customFrom || customTo)) {
        customHint = customFrom && customTo ? t.rangeInvalid : t.rangeIncomplete;
      }
      var todayDay = React2.useMemo(function() {
        var d = /* @__PURE__ */ new Date();
        function p(n) {
          return String(n).padStart(2, "0");
        }
        return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
      }, []);
      var options = statsStore.RANGES.map(function(key) {
        return { key, label: t["range" + (key === "all" ? "All" : key.replace("d", ""))] };
      });
      function listColumn(key) {
        if (key === "count") return { key: "count", label: t.colCount, num: true };
        if (key === "lastUsedAt") {
          return {
            key: "lastUsedAt",
            label: t.colLast,
            render: function(row) {
              return row.lastUsedAt ? ch.dateText(row.lastUsedAt) : t.never;
            }
          };
        }
        if (key === "idleDays") {
          return {
            key: "idleDays",
            label: t.colIdle,
            num: true,
            render: function(row) {
              if (!row.lastUsedAt) return t.never;
              var days = Math.floor((Date.now() - Number(row.lastUsedAt)) / DAY);
              return (days > 0 ? days : 0) + " " + t.idleUnit;
            }
          };
        }
        return { key: "name", label: t.colName, className: "wbg-c-name" };
      }
      function columnsOf(keys) {
        return (keys || ["name"]).map(listColumn);
      }
      var nodes = {};
      if (!data && loading) nodes.sk = h2(ch.Skeleton, { key: "sk" });
      if (!data && !loading && err) nodes.err = h2(ch.Card, { key: "err", span: 12 }, h2(ch.Empty, { text: t.loadFail }));
      if (data && data.totals) {
        var totals = data.totals;
        var rates = data.rates || {};
        var b = data.breakdowns || {};
        var usageLabel = { "0": t.bin0, "1-2": t.bin1, "3-5": t.bin2, "6-10": t.bin3, "10+": t.bin4 };
        var usageData = (b.usage || []).map(function(row) {
          return Object.assign({}, row, { label: usageLabel[row.key] || row.label });
        });
        var typeName = { site: t.typeSite, task: t.typeTask, storage: t.typeStorage, other: t.typeOther };
        var types = b.itemTypes || [];
        var donutData = types.map(function(x, i) {
          var items = Number(x.items) || 0;
          return {
            key: x.key,
            label: typeName[x.key] || x.label,
            count: x.mappings,
            note: lang === "en" ? items + " objects" : items + " \u5BF9\u8C61",
            color: ch.colors[i]
          };
        });
        var donutAria = types.map(function(x) {
          var items = Number(x.items) || 0;
          return lang === "en" ? (typeName[x.key] || x.label) + " " + x.mappings + " links, " + items + " objects" : (typeName[x.key] || x.label) + " " + x.mappings + " \u6761\u5173\u8054\uFF0C" + items + " \u4E2A\u5BF9\u8C61";
        }).join(lang === "en" ? "; " : "\uFF1B");
        nodes.kpi = h2(
          "div",
          { key: "kpi", className: opts.kpiClass || "wbg-kpis" },
          h2(ch.Kpi, { label: t.tags, value: totals.tags, hint: t.current, lang }),
          h2(ch.Kpi, { label: t.used, value: totals.used, hint: ch.pct(rates.usedRatio) + " " + t.ofTotal, tone: "ok", lang }),
          h2(ch.Kpi, { label: t.mappings, value: totals.mappings, hint: t.current, lang }),
          h2(ch.Kpi, { label: t.items, value: totals.items, hint: t.current, lang }),
          h2(ch.Kpi, { label: t.avgPerItem, value: totals.avgPerItem, unit: t.times, hint: t.current, lang }),
          h2(ch.Kpi, { label: t.newTags, value: totals.newTags, hint: t.inRange, lang }),
          h2(ch.Kpi, { label: t.newMappings, value: totals.newMappings, hint: t.inRange, lang }),
          h2(ch.Kpi, { label: t.stale, value: data.lists && data.lists.stale ? data.lists.stale.length : 0, hint: t.current, lang })
        );
        if (totals.tags === 0) {
          nodes.empty = h2(ch.Card, { key: "empty", span: 12 }, h2(ch.Empty, { text: t.noData }));
        } else {
          nodes.usage = h2(
            ch.Card,
            { key: "usage", span: 6, title: t.usage, note: t.usageNote },
            h2(ch.Histogram, { data: usageData, lang, color: ch.colors[0], height: opts.histHeight || void 0 })
          );
          nodes.top = h2(TopTags, {
            key: "top",
            rows: (data.rankings && data.rankings.topTags || []).slice(0, 100),
            total: totals.tags,
            lang,
            onSelect: function(row) {
              if (props.onNavigate) props.onNavigate("tags", { text: row.name });
            }
          });
          nodes.types = h2(
            ch.Card,
            { key: "types", span: 4, title: t.types, note: t.typesNote },
            h2(ch.Donut, {
              data: donutData,
              total: totals.mappings,
              lang,
              centerLabel: t.mappings,
              aria: donutAria,
              legendBottom: !!opts.donutLegendBottom
            })
          );
          nodes.trend = h2(
            ch.Card,
            { key: "trend", span: 8, title: t.trend, note: t.trendNote },
            h2(ch.Trend, {
              data: data.trend || [],
              lang,
              height: opts.trendHeight || void 0,
              series: [
                { key: "tags", label: t.newTagSeries, color: ch.colors[0] },
                { key: "mappings", label: t.newMapSeries, color: ch.colors[1] }
              ]
            })
          );
          nodes.stale = h2(
            ch.Card,
            { key: "stale", span: 6, title: t.stale, note: t.staleNote },
            h2(ch.DataTable, {
              rows: data.lists && data.lists.stale || [],
              lang,
              empty: t.noStale,
              columns: columnsOf(opts.staleCols)
            })
          );
          nodes.recent = h2(
            ch.Card,
            { key: "recent", span: 6, title: t.recent, note: t.recentNote },
            h2(ch.DataTable, {
              rows: data.lists && data.lists.recent || [],
              lang,
              empty: t.noRecent,
              columns: columnsOf(opts.recentCols)
            })
          );
        }
        nodes.warn = h2(ch.Warnings, { key: "warn", items: data.warnings || [] });
      }
      function visible(key) {
        var node = nodes[key];
        if (!node) return null;
        if (key === "kpi") return cfg["stats.showKpi"] !== false ? node : null;
        if (key === "sk" || key === "err" || key === "empty" || key === "warn") return node;
        return sectionOn(key) ? node : null;
      }
      var rootClass = "wbg-stats" + (opts.shellClass ? " " + opts.shellClass : "");
      var head = h2(ch.RangeSwitch, {
        options,
        value: customFrom || customTo ? null : snap.range,
        onChange: function(key) {
          statsStore.setRange(key);
        },
        custom: { from: customFrom, to: customTo },
        onCustomChange: function(next) {
          statsStore.setCustom(next);
        },
        onCustomClear: function() {
          statsStore.clearCustom();
        },
        customHint,
        today: todayDay,
        fromLabel: t.rangeFrom,
        toLabel: t.rangeTo,
        clearLabel: t.rangeClear,
        customAria: t.rangeCustom,
        onRefresh: function() {
          statsStore.refresh();
        },
        loading,
        generatedAt: data && data.generatedAt,
        refreshLabel: t.refresh,
        timeLabel: t.asOf
      });
      var errBar = err && data ? h2(ch.ErrorBar, { message: err, onRetry: function() {
        statsStore.refresh();
      }, retryLabel: t.retry }) : null;
      if (opts.layout === "two") {
        var main = ["sk", "err", "empty", "usage", "types", "trend", "stale", "recent", "warn"].map(visible).filter(Boolean);
        return h2(
          "div",
          { className: rootClass, "data-wb-layout": opts.key },
          head,
          errBar,
          h2("div", { className: "wbg-sgrid" }, visible("kpi")),
          h2(
            "div",
            { className: "wbg-stats-columns" },
            visible("top") ? h2("div", { className: "wbg-top-column" }, visible("top")) : null,
            h2("div", { className: "wbg-sgrid wbg-stats-main" }, main)
          )
        );
      }
      var flow = ["kpi", "sk", "err", "empty", "top", "usage", "types", "trend", "stale", "recent", "warn"].map(visible).filter(Boolean);
      return h2(
        "div",
        { className: rootClass, "data-wb-layout": opts.key },
        head,
        errBar,
        h2("div", { className: "wbg-sgrid wbg-stats-flow" }, flow)
      );
    }
    function TagsStatsView(props) {
      return TagsStatsBody(Object.assign({}, props, { shellOpts: SPEC.wide }));
    }
    module2.exports = { TagsStatsView, TagsStatsBody };
  }
});

// packages/addons/tags/client/views/stats/wide.cjs
var require_wide = __commonJS({
  "packages/addons/tags/client/views/stats/wide.cjs"(exports2, module2) {
    "use strict";
    var statsView = require_stats();
    var SPEC = require_spec().SPEC;
    function TagsStatsWide2(props) {
      return statsView.TagsStatsBody(Object.assign({}, props, { shellOpts: SPEC.wide }));
    }
    module2.exports = TagsStatsWide2;
  }
});

// packages/addons/tags/client/views/stats/mid.cjs
var require_mid = __commonJS({
  "packages/addons/tags/client/views/stats/mid.cjs"(exports2, module2) {
    "use strict";
    var statsView = require_stats();
    var SPEC = require_spec().SPEC;
    function TagsStatsMid2(props) {
      return statsView.TagsStatsBody(Object.assign({}, props, { shellOpts: SPEC.mid }));
    }
    module2.exports = TagsStatsMid2;
  }
});

// packages/addons/tags/client/views/stats/compact.cjs
var require_compact = __commonJS({
  "packages/addons/tags/client/views/stats/compact.cjs"(exports2, module2) {
    "use strict";
    var statsView = require_stats();
    var SPEC = require_spec().SPEC;
    function TagsStatsCompact2(props) {
      return statsView.TagsStatsBody(Object.assign({}, props, { shellOpts: SPEC.compact }));
    }
    module2.exports = TagsStatsCompact2;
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

// packages/addons/tags/client/views/stats/narrow.cjs
var require_narrow = __commonJS({
  "packages/addons/tags/client/views/stats/narrow.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var charts = require_charts();
    var statsStore = require_store();
    var panelHost = require_panel_host();
    var injectStyles = require_inject_styles();
    var PANEL_STYLE_ID = "wb-addon-tags-panel-css";
    var NARROW_STYLE_ID = "wb-addon-tags-stats-narrow-css";
    var NARROW_CSS = [
      ".wbg-stats-narrow{display:flex;flex-direction:column;flex:1;min-height:0;color:inherit;font-size:13px}",
      ".wbg-narrow-stats{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:auto;padding:10px 10px 16px}",
      ".wbg-narrow-head{display:flex;align-items:center;gap:8px;flex:none}",
      ".wbg-narrow-head h2{margin:0;font-size:17px;font-weight:640}",
      ".wbg-narrow-scope{color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));font-size:12px}",
      ".wbg-narrow-top,.wbg-narrow-empty{display:flex;flex-direction:column;gap:8px;border:1px solid var(--wb-line);border-radius:12px;background:var(--wb-card,transparent);padding:12px}",
      ".wbg-narrow-top-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}",
      ".wbg-narrow-top-head h3{margin:0;font-size:14px;font-weight:640}",
      ".wbg-narrow-rank{position:relative;display:grid;grid-template-columns:20px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:40px;padding:0 8px;border:0;border-radius:8px;background:transparent;color:inherit;font-size:13px;text-align:left;cursor:pointer;overflow:hidden}",
      ".wbg-narrow-rank:hover,.wbg-narrow-rank:focus-visible{background:color-mix(in oklab,var(--wb-accent) 8%,transparent)}",
      ".wbg-narrow-rank:focus-visible{outline:2px solid var(--wb-accent);outline-offset:-2px}",
      ".wbg-narrow-pos{color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));font-variant-numeric:tabular-nums}",
      ".wbg-narrow-name{position:relative;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbg-narrow-fill{position:absolute;left:0;top:50%;height:18px;transform:translateY(-50%);border-radius:999px;background:color-mix(in oklab,var(--wb-accent) 16%,transparent);z-index:0}",
      ".wbg-narrow-name>span{position:relative;z-index:1}",
      ".wbg-narrow-count{z-index:1;color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));font-variant-numeric:tabular-nums}",
      ".wbg-narrow-empty{display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center;color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent))}",
      ".wbg-iconbtn{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;flex:none;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface,transparent);color:inherit;cursor:pointer;padding:0}",
      ".wbg-iconbtn:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbg-btn{border:1px solid var(--wb-line);background:var(--wb-surface,transparent);color:inherit;border-radius:8px;padding:9px 12px;font-size:12.5px;min-height:40px;cursor:pointer}",
      ".wbg-btn:disabled{opacity:.5;cursor:not-allowed}",
      ".wbg-btn.ghost{background:transparent}",
      ".wbg-input{border:1px solid var(--wb-line);border-radius:8px;background:var(--wb-surface,transparent);color:inherit;font-size:16px;padding:8px 10px;min-height:40px;box-sizing:border-box}",
      ".wbg-input:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbg-choice{min-height:40px;padding:8px 12px;border:1px solid var(--wb-line);border-radius:999px;background:var(--wb-surface,transparent);color:inherit;font-size:12.5px;cursor:pointer}",
      ".wbg-choice[aria-pressed=true],.wbg-choice.on{border-color:var(--wb-accent);color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 10%,transparent)}",
      ".wbg-choice-row{display:flex;flex-wrap:wrap;gap:8px}",
      ".wbg-panel-caliber{display:flex;flex-direction:column;gap:12px;padding:4px 14px 16px;min-height:0}",
      ".wbg-panel-h{margin:0;font-size:13px;font-weight:640}",
      ".wbg-custom-row{display:flex;gap:8px}",
      ".wbg-custom-row .wbg-input{flex:1;min-width:0}",
      ".wbg-custom-ops{display:flex;gap:8px;align-items:center}",
      ".wbg-notes{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));font-size:12px}",
      ".wbg-hint{color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));font-size:12px}",
      ".wbg-grow{flex:1}",
      ".wbg-error{display:flex;align-items:center;gap:8px;border:1px solid color-mix(in oklab,var(--wb-danger) 45%,transparent);border-radius:10px;padding:8px 10px;font-size:12.5px}",
      ".wbg-empty{display:flex;flex-direction:column;align-items:center;gap:8px;border:1px dashed var(--wb-line);border-radius:12px;padding:20px 12px;text-align:center}",
      ".wbg-skel{display:flex;flex-direction:column;gap:8px;border:1px solid var(--wb-line);border-radius:12px;padding:12px}",
      ".wbg-skel i{display:block;height:12px;border-radius:999px;background:color-mix(in oklab,currentColor 10%,transparent)}",
      "@media (prefers-reduced-motion:reduce){.wbg-narrow-rank{transition:none}}"
    ].join("");
    var COPY = {
      zh: {
        title: "\u6807\u7B7E\u7EDF\u8BA1",
        range: { "7d": "\u8FD1 7 \u5929", "30d": "\u8FD1 30 \u5929", "90d": "\u8FD1 90 \u5929", "365d": "\u8FD1\u4E00\u5E74", all: "\u5168\u90E8" },
        caliber: "\u53E3\u5F84",
        panelTitle: "\u8303\u56F4\u4E0E\u53E3\u5F84",
        rangeTitle: "\u65F6\u95F4\u8303\u56F4",
        customTitle: "\u81EA\u5B9A\u4E49\u533A\u95F4",
        customFrom: "\u5F00\u59CB\u65E5\u671F",
        customTo: "\u7ED3\u675F\u65E5\u671F",
        apply: "\u5E94\u7528",
        clear: "\u6E05\u9664",
        noteTitle: "\u53E3\u5F84\u8BF4\u660E",
        noteTags: "\u53EA\u7EDF\u8BA1\u672A\u5220\u9664\u7684\u6807\u7B7E\u3002",
        noteMappings: "\u5173\u8054\u603B\u6570 = \u6807\u7B7E\u4E0E\u5BF9\u8C61\u7684\u6620\u5C04\u6761\u6570\u3002",
        noteItems: "\u8986\u76D6\u5BF9\u8C61 = \u53BB\u91CD\u540E\u7684\u5BF9\u8C61\u6570\u91CF\u3002",
        updated: "\u66F4\u65B0\u65F6\u95F4",
        refresh: "\u5237\u65B0",
        retry: "\u91CD\u8BD5",
        loadFail: "\u52A0\u8F7D\u5931\u8D25\uFF1A",
        tags: "\u6807\u7B7E\u603B\u6570",
        used: "\u5DF2\u4F7F\u7528",
        mappings: "\u5173\u8054\u603B\u6570",
        items: "\u8986\u76D6\u5BF9\u8C61",
        top: "\u4F7F\u7528\u6392\u884C",
        topNote: "\u6309\u5F15\u7528\u6B21\u6570\u6392\u5E8F\uFF0C\u70B9\u4E00\u6761\u770B\u8BE5\u6807\u7B7E\u7684\u8BB0\u5F55",
        noTop: "\u8FD8\u6CA1\u6709\u5F15\u7528\u6570\u636E",
        noData: "\u6682\u65E0\u7EDF\u8BA1\u6570\u636E",
        loading: "\u52A0\u8F7D\u4E2D",
        empty: "\u8FD1 30 \u5929\u5185\u6CA1\u6709\u65B0\u589E",
        rank: "\u7B2C",
        times: "\u6B21"
      },
      en: {
        title: "Tag stats",
        range: { "7d": "7d", "30d": "30d", "90d": "90d", "365d": "1y", all: "All" },
        caliber: "Scope",
        panelTitle: "Range and scope",
        rangeTitle: "Time range",
        customTitle: "Custom range",
        customFrom: "From",
        customTo: "To",
        apply: "Apply",
        clear: "Clear",
        noteTitle: "How counts work",
        noteTags: "Only non-deleted tags are counted.",
        noteMappings: "Links = tag-to-object mapping rows.",
        noteItems: "Items = distinct objects covered.",
        updated: "Updated",
        refresh: "Refresh",
        retry: "Retry",
        loadFail: "Load failed: ",
        tags: "Tags",
        used: "In use",
        mappings: "Links",
        items: "Items",
        top: "Most used",
        topNote: "Sorted by references; tap one to open its records",
        noTop: "No references yet",
        noData: "No stats yet",
        loading: "Loading",
        empty: "Nothing new in 30 days",
        rank: "No.",
        times: "x"
      }
    };
    function rangeLabel(t, range, custom) {
      if (custom && custom.from && custom.to) return custom.from + " \u2192 " + custom.to;
      return t.range && t.range[range] || range;
    }
    function CaliberPanel(props) {
      var ch = props.ch, snap = props.snap, t = props.t, close = props.close;
      var local = React2.useState({ from: snap.custom && snap.custom.from || "", to: snap.custom && snap.custom.to || "" });
      var draft = local[0];
      function setDraft(patch) {
        local[1](Object.assign({}, draft, patch));
      }
      var options = statsStore.RANGES.map(function(key) {
        return h2("button", {
          key,
          type: "button",
          className: "wbg-choice",
          "aria-pressed": snap.range === key && !(snap.custom && snap.custom.from),
          onClick: function() {
            statsStore.setRange(key);
          }
        }, t.range && t.range[key] || key);
      });
      var generatedAt = snap.data && snap.data.generatedAt;
      return h2(
        "div",
        { className: "wbg-panel-caliber" },
        h2("h3", { className: "wbg-panel-h" }, t.rangeTitle),
        h2("div", { className: "wbg-choice-row" }, options),
        h2("h3", { className: "wbg-panel-h" }, t.customTitle),
        h2(
          "div",
          { className: "wbg-custom-row" },
          h2(
            "label",
            null,
            t.customFrom,
            h2("input", {
              className: "wbg-input",
              type: "date",
              value: draft.from,
              onChange: function(event) {
                setDraft({ from: event.target.value });
              }
            })
          ),
          h2(
            "label",
            null,
            t.customTo,
            h2("input", {
              className: "wbg-input",
              type: "date",
              value: draft.to,
              onChange: function(event) {
                setDraft({ to: event.target.value });
              }
            })
          )
        ),
        h2(
          "div",
          { className: "wbg-custom-ops" },
          h2("button", {
            className: "wbg-btn",
            type: "button",
            onClick: function() {
              statsStore.setCustom({ from: draft.from, to: draft.to });
            }
          }, t.apply),
          h2("button", {
            className: "wbg-btn ghost",
            type: "button",
            onClick: function() {
              local[1]({ from: "", to: "" });
              statsStore.clearCustom();
            }
          }, t.clear),
          h2("span", { className: "wbg-grow" }),
          h2("button", {
            className: "wbg-btn ghost",
            type: "button",
            onClick: function() {
              statsStore.refresh();
              close();
            }
          }, t.refresh)
        ),
        h2("h3", { className: "wbg-panel-h" }, t.noteTitle),
        h2(
          "ul",
          { className: "wbg-notes" },
          h2("li", null, t.noteTags),
          h2("li", null, t.noteMappings),
          h2("li", null, t.noteItems)
        ),
        generatedAt ? h2("div", { className: "wbg-hint" }, t.updated + " " + String(generatedAt)) : null
      );
    }
    var STACKS = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var FALLBACK_STACK = null;
    function stackFor(api) {
      if (!STACKS || !api || typeof api !== "object") {
        if (!FALLBACK_STACK) FALLBACK_STACK = panelHost.createStore();
        return FALLBACK_STACK;
      }
      if (!STACKS.has(api)) STACKS.set(api, panelHost.createStore());
      return STACKS.get(api);
    }
    function TagsStatsNarrow2(props) {
      var lang = props.lang === "en" ? "en" : "zh";
      var t = COPY[lang];
      var ch = React2.useMemo(function() {
        return charts.makeCharts("wbg");
      }, []);
      var snap = statsStore.useSnapshot(React2);
      var stack = stackFor(props.api);
      React2.useEffect(function() {
        statsStore.ensure(props.api);
      }, [props.api]);
      React2.useEffect(function() {
        injectStyles({ id: PANEL_STYLE_ID, css: panelHost.styles, addon: "wb-addon-tags" });
        injectStyles({ id: NARROW_STYLE_ID, css: NARROW_CSS, addon: "wb-addon-tags" });
      }, []);
      var data = snap.data;
      var totals = data && data.totals || {};
      var topTags = data && data.rankings && data.rankings.topTags || [];
      var generatedAt = data && data.generatedAt;
      var stale = !!(snap.error && data);
      function openCaliber() {
        stack.push({
          id: "caliber",
          kind: "bottom",
          title: t.panelTitle,
          render: function(bag) {
            return h2(CaliberPanel, { ch, snap, t, close: bag.close });
          }
        });
      }
      var kpi = h2(
        "div",
        { className: "wbg-kpis wbg-kpis-2" },
        h2(ch.Kpi, { key: "tags", label: t.tags, value: Number(totals.tags || 0), lang }),
        h2(ch.Kpi, { key: "used", label: t.used, value: Number(totals.used || 0), lang }),
        h2(ch.Kpi, { key: "mappings", label: t.mappings, value: Number(totals.mappings || 0), lang }),
        h2(ch.Kpi, { key: "items", label: t.items, value: Number(totals.items || 0), lang })
      );
      var rankMax = topTags.reduce(function(max, row) {
        return Math.max(max, Number(row.count || 0));
      }, 0) || 1;
      var topCard = h2(
        "section",
        { className: "wbg-narrow-top" },
        h2(
          "div",
          { className: "wbg-narrow-top-head" },
          h2("h3", null, t.top),
          h2("span", { className: "wbg-hint" }, t.topNote)
        ),
        topTags.length ? topTags.map(function(row, index) {
          var count = Number(row.count || 0);
          var pct = Math.max(4, Math.round(count / rankMax * 100));
          return h2(
            "button",
            {
              key: String(row.id || index),
              type: "button",
              className: "wbg-narrow-rank",
              "aria-label": t.rank + (index + 1) + " " + row.name + " " + count + t.times,
              onClick: function() {
                if (typeof props.onNavigate === "function") props.onNavigate("tags", { text: row.name });
              }
            },
            h2("span", { className: "wbg-narrow-pos" }, String(index + 1)),
            h2(
              "span",
              { className: "wbg-narrow-name" },
              h2("i", { className: "wbg-narrow-fill", style: { width: pct + "%" }, "aria-hidden": "true" }),
              h2("span", null, String(row.name || ""))
            ),
            h2("span", { className: "wbg-narrow-count" }, String(count))
          );
        }) : h2("div", { className: "wbg-narrow-empty" }, t.noTop)
      );
      var body = h2(
        "div",
        { className: "wbg-narrow-stats" },
        h2(
          "div",
          { className: "wbg-narrow-head" },
          h2("h2", null, t.title),
          h2("span", { className: "wbg-narrow-scope" }, rangeLabel(t, snap.range, snap.custom)),
          h2("button", {
            className: "wbg-iconbtn",
            type: "button",
            "aria-label": t.caliber,
            onClick: openCaliber
          }, t.caliber),
          h2("button", {
            className: "wbg-iconbtn",
            type: "button",
            "aria-label": t.refresh,
            disabled: !!snap.loading,
            onClick: function() {
              statsStore.refresh();
            }
          }, t.refresh)
        ),
        snap.error && !data ? h2(
          "div",
          { className: "wbg-error", role: "alert" },
          h2("span", null, t.loadFail + String(snap.error)),
          h2("button", { className: "wbg-btn", type: "button", onClick: function() {
            statsStore.refresh();
          } }, t.retry)
        ) : null,
        stale ? h2(
          "div",
          { className: "wbg-error", role: "alert" },
          h2("span", null, t.loadFail + String(snap.error)),
          h2("button", { className: "wbg-btn", type: "button", onClick: function() {
            statsStore.refresh();
          } }, t.retry)
        ) : null,
        snap.loading && !data ? h2(
          "div",
          { className: "wbg-kpis wbg-kpis-2" },
          [0, 1, 2, 3].map(function(i) {
            return h2("div", { className: "wbg-skel", key: i }, h2("i", { style: { width: "40%" } }), h2("i", { style: { width: "64%" } }));
          })
        ) : null,
        !data && !snap.loading && !snap.error ? h2("div", { className: "wbg-empty" }, h2("strong", null, t.noData)) : null,
        data ? kpi : null,
        data ? topCard : null,
        generatedAt ? h2("div", { className: "wbg-hint" }, t.updated + " " + String(generatedAt)) : null
      );
      return h2(
        "div",
        { className: "wbg-stats wbg-stats-narrow", "data-wb-layout": "narrow" },
        h2(panelHost.PanelHost, { h: h2, React: React2, store: stack }, body)
      );
    }
    module2.exports = TagsStatsNarrow2;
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

// packages/addons/tags/client/records/copy.cjs
var require_copy = __commonJS({
  "packages/addons/tags/client/records/copy.cjs"(exports2, module2) {
    var COPY = {
      zh: {
        title: "\u6807\u7B7E",
        hint: "\u6807\u7B7E\u7528\u4E8E\u7ED9\u7AD9\u70B9\u7B49\u4E1A\u52A1\u5F52\u7C7B\uFF1B\u6240\u6709\u6570\u636E\u4FDD\u5B58\u5728\u672C\u5730\u3002",
        search: "\u641C\u7D22\u6807\u7B7E\u540D\u79F0",
        find: "\u641C\u7D22",
        clear: "\u6E05\u7A7A",
        create: "\u65B0\u5EFA\u6807\u7B7E",
        name: "\u6807\u7B7E\u540D\u79F0",
        namePlaceholder: "\u8F93\u5165\u6807\u7B7E\u540D\u79F0\uFF0C\u6700\u591A 64 \u5B57",
        createTime: "\u521B\u5EFA\u65F6\u95F4",
        ops: "\u64CD\u4F5C",
        empty: "\u8FD8\u6CA1\u6709\u6807\u7B7E\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u5427",
        noMatch: "\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E",
        loading: "\u52A0\u8F7D\u4E2D\u2026",
        error: "\u52A0\u8F7D\u5931\u8D25\uFF1A",
        retry: "\u91CD\u8BD5",
        save: "\u521B\u5EFA",
        cancel: "\u53D6\u6D88",
        del: "\u5220\u9664",
        confirmDel: "\u786E\u8BA4\u5220\u9664",
        confirmBatch: "\u786E\u8BA4\u5220\u9664\u9009\u4E2D",
        selected: "\u5DF2\u9009",
        selectAll: "\u5168\u9009",
        total: "\u5171",
        items: "\u4E2A\u6807\u7B7E",
        page: "\u7B2C",
        pageUnit: "\u9875",
        prev: "\u4E0A\u4E00\u9875",
        next: "\u4E0B\u4E00\u9875",
        created: "\u5DF2\u521B\u5EFA",
        deleted: "\u5DF2\u5220\u9664",
        needName: "\u6807\u7B7E\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A",
        tooLong: "\u6807\u7B7E\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC7 64 \u4E2A\u5B57\u7B26",
        rename: "\u91CD\u547D\u540D",
        renameSave: "\u4FDD\u5B58",
        renameHint: "\u56DE\u8F66\u4FDD\u5B58\uFF0CEsc \u53D6\u6D88\uFF1B\u540D\u79F0\u4E0D\u80FD\u4E0E\u5176\u5B83\u6807\u7B7E\u91CD\u590D",
        renamed: "\u5DF2\u91CD\u547D\u540D",
        dupExisting: "\u6807\u7B7E\u5DF2\u5B58\u5728\uFF0C\u5DF2\u9009\u4E2D",
        refresh: "\u5237\u65B0",
        batchHint: "\u5220\u9664\u53EA\u79FB\u9664\u6807\u7B7E\uFF0C\u5173\u8054\u6570\u636E\u4FDD\u7559\u5728\u4E1A\u52A1\u8868\u4E2D",
        // 三字段就地编辑
        color: "\u989C\u8272",
        changeColor: "\u6539\u8272",
        followName: "\u8DDF\u968F\u540D\u79F0",
        group: "\u5206\u7EC4",
        changeGroup: "\u6539\u5206\u7EC4",
        moveGroup: "\u79FB\u52A8\u5206\u7EC4",
        groupPlaceholder: "\u8F93\u5165\u5206\u7EC4\u540D\uFF0C\u7559\u7A7A\u8868\u793A\u672A\u5206\u7EC4",
        newGroup: "\u65B0\u5206\u7EC4",
        ungrouped: "\u672A\u5206\u7EC4",
        allGroups: "\u5168\u90E8\u6807\u7B7E",
        groups: "\u5206\u7EC4",
        groupEmptyHint: "\u8FD8\u6CA1\u6709\u5206\u7EC4\uFF0C\u8F93\u5165\u540D\u79F0\u5373\u53EF\u65B0\u5EFA",
        saved: "\u5DF2\u4FDD\u5B58",
        saveFailed: "\u4FDD\u5B58\u5931\u8D25\uFF1A",
        // 引用
        references: "\u5F15\u7528",
        refCount: "\u6761\u5F15\u7528",
        viewAll: "\u67E5\u770B\u5168\u90E8",
        toggleRefs: "\u5C55\u5F00\u5F15\u7528",
        collapseRefs: "\u6536\u8D77\u5F15\u7528",
        refsEmpty: "\u8FD8\u6CA1\u6709\u5BF9\u8C61\u5F15\u7528\u8FD9\u4E2A\u6807\u7B7E",
        refTypeAll: "\u5168\u90E8",
        refTypeSite: "\u7AD9\u70B9",
        refTypeTask: "\u4EFB\u52A1",
        refTypeStorage: "\u5B58\u50A8",
        refTypeOther: "\u5176\u5B83",
        refLoading: "\u5F15\u7528\u52A0\u8F7D\u4E2D\u2026",
        noRefsOfType: "\u8BE5\u7C7B\u578B\u4E0B\u6CA1\u6709\u5F15\u7528",
        // 长按菜单与确认
        more: "\u66F4\u591A",
        menuHint: "\u957F\u6309\u6807\u7B7E\u53EF\u4EE5\u91CD\u547D\u540D\u3001\u6539\u8272\u3001\u79FB\u52A8\u5206\u7EC4\u3001\u5408\u5E76\u6216\u5220\u9664",
        merge: "\u5408\u5E76",
        mergeTitle: "\u5408\u5E76\u6807\u7B7E",
        mergeInto: "\u5408\u5E76\u5230",
        mergeWarn: "\u5408\u5E76\u4F1A\u5220\u9664\u6E90\u6807\u7B7E\uFF0C\u5E76\u628A\u5B83\u7684\u5F15\u7528\u8F6C\u5230\u76EE\u6807\u6807\u7B7E\uFF1B\u76EE\u6807\u5DF2\u6709\u7684\u540C\u540D\u5F15\u7528\u4F1A\u88AB\u8DF3\u8FC7\u3002",
        mergeSource: "\u6E90\u6807\u7B7E",
        mergeTarget: "\u76EE\u6807\u6807\u7B7E",
        mergePick: "\u9009\u62E9\u76EE\u6807\u6807\u7B7E",
        merged: "\u5DF2\u5408\u5E76\u6807\u7B7E",
        confirmMerge: "\u786E\u8BA4\u5408\u5E76",
        deleteWarn: "\u5220\u9664\u53EA\u79FB\u9664\u6807\u7B7E\uFF0C\u5F15\u7528\u5B83\u7684\u4E1A\u52A1\u6570\u636E\u4F1A\u4FDD\u7559\u3002",
        danger: "\u5371\u9669\u64CD\u4F5C",
        noTarget: "\u8BF7\u9009\u62E9\u8981\u5408\u5E76\u5230\u7684\u6807\u7B7E",
        // 面板与筛选
        filter: "\u7B5B\u9009",
        sort: "\u6392\u5E8F",
        sortUpdated: "\u6700\u8FD1\u66F4\u65B0",
        sortName: "\u540D\u79F0",
        sortCount: "\u5F15\u7528\u6700\u591A",
        apply: "\u5E94\u7528",
        reset: "\u91CD\u7F6E",
        done: "\u5B8C\u6210",
        close: "\u5173\u95ED",
        back: "\u8FD4\u56DE",
        searchTitle: "\u641C\u7D22\u6807\u7B7E",
        searchPlaceholder: "\u8F93\u5165\u6807\u7B7E\u540D\u79F0",
        noMatchHint: "\u6362\u4E2A\u5173\u952E\u8BCD\uFF0C\u6216\u6E05\u7A7A\u641C\u7D22\u6761\u4EF6",
        // 列表加载
        loadMore: "\u52A0\u8F7D\u66F4\u591A",
        noMore: "\u6CA1\u6709\u66F4\u591A\u4E86",
        totalCount: "\u4E2A",
        expand: "\u5C55\u5F00",
        collapse: "\u6536\u8D77",
        // 六态
        offline: "\u5F53\u524D\u79BB\u7EBF",
        offlineHint: "\u8054\u7F51\u540E\u624D\u80FD\u4FEE\u6539\u6807\u7B7E",
        countUnit: "\u6B21",
        // 统计窄档
        statsTitle: "\u7EDF\u8BA1",
        statsRange: "\u65F6\u95F4\u8303\u56F4",
        statsCaliber: "\u53E3\u5F84",
        statsUsage: "\u4F7F\u7528\u6392\u884C",
        statsMore: "\u66F4\u591A\u6307\u6807",
        statsUpdatedAt: "\u66F4\u65B0\u4E8E",
        statsEmpty: "\u8FD9\u6BB5\u65F6\u95F4\u8FD8\u6CA1\u6709\u6807\u7B7E\u4F7F\u7528\u8BB0\u5F55",
        statsTop10: "\u4F7F\u7528\u6700\u591A\u7684 10 \u4E2A\u6807\u7B7E"
      },
      en: {
        title: "Tags",
        hint: "Tags classify sites and other business data; everything stays local.",
        search: "Search tag name",
        find: "Search",
        clear: "Clear",
        create: "New tag",
        name: "Tag name",
        namePlaceholder: "Tag name, up to 64 characters",
        createTime: "Created",
        ops: "Actions",
        empty: "No tags yet. Create the first one.",
        noMatch: "No matching tags",
        loading: "Loading\u2026",
        error: "Failed to load: ",
        retry: "Retry",
        save: "Create",
        cancel: "Cancel",
        del: "Delete",
        confirmDel: "Confirm delete",
        confirmBatch: "Delete selected",
        selected: "Selected",
        selectAll: "Select all",
        total: "Total",
        items: "tags",
        page: "Page",
        pageUnit: "",
        prev: "Prev",
        next: "Next",
        created: "Created",
        deleted: "Deleted",
        needName: "Tag name is required",
        tooLong: "Tag name cannot exceed 64 characters",
        rename: "Rename",
        renameSave: "Save",
        renameHint: "Enter to save, Esc to cancel; the name must be unique",
        renamed: "Renamed",
        dupExisting: "Tag already exists; selected",
        refresh: "Refresh",
        batchHint: "Deleting a tag keeps business data in place",
        color: "Color",
        changeColor: "Change color",
        followName: "Follow name",
        group: "Group",
        changeGroup: "Change group",
        moveGroup: "Move group",
        groupPlaceholder: "Group name; empty means ungrouped",
        newGroup: "New group",
        ungrouped: "Ungrouped",
        allGroups: "All tags",
        groups: "Groups",
        groupEmptyHint: "No groups yet. Type a name to create one.",
        saved: "Saved",
        saveFailed: "Save failed: ",
        references: "References",
        refCount: "references",
        viewAll: "View all",
        toggleRefs: "Show references",
        collapseRefs: "Hide references",
        refsEmpty: "No object references this tag yet",
        refTypeAll: "All",
        refTypeSite: "Sites",
        refTypeTask: "Tasks",
        refTypeStorage: "Storage",
        refTypeOther: "Other",
        refLoading: "Loading references\u2026",
        noRefsOfType: "No references of this type",
        more: "More",
        menuHint: "Long-press a tag to rename, recolor, move, merge or delete it",
        merge: "Merge",
        mergeTitle: "Merge tag",
        mergeInto: "Merge into",
        mergeWarn: "Merging deletes the source tag and moves its references to the target; duplicates are skipped.",
        mergeSource: "Source",
        mergeTarget: "Target",
        mergePick: "Pick a target tag",
        merged: "Tags merged",
        confirmMerge: "Confirm merge",
        deleteWarn: "Deleting a tag keeps the business data that references it.",
        danger: "Danger zone",
        noTarget: "Pick a target tag first",
        filter: "Filter",
        sort: "Sort",
        sortUpdated: "Recently updated",
        sortName: "Name",
        sortCount: "Most referenced",
        apply: "Apply",
        reset: "Reset",
        done: "Done",
        close: "Close",
        back: "Back",
        searchTitle: "Search tags",
        searchPlaceholder: "Type a tag name",
        noMatchHint: "Try another keyword or clear the search",
        loadMore: "Load more",
        noMore: "No more tags",
        totalCount: "",
        expand: "Show",
        collapse: "Hide",
        offline: "Offline",
        offlineHint: "Connect to change tags",
        countUnit: "uses",
        statsTitle: "Stats",
        statsRange: "Range",
        statsCaliber: "Method",
        statsUsage: "Usage ranking",
        statsMore: "More metrics",
        statsUpdatedAt: "Updated",
        statsEmpty: "No tag usage in this range",
        statsTop10: "Top 10 most used tags"
      }
    };
    module2.exports = { COPY, copyFor: function(lang) {
      return COPY[lang === "en" ? "en" : "zh"];
    } };
  }
});

// packages/addons/tags/client/records/palette.cjs
var require_palette = __commonJS({
  "packages/addons/tags/client/records/palette.cjs"(exports2, module2) {
    var PALETTE = ["#5B8FF9", "#5AD8A6", "#F6BD16", "#E8684A", "#6DC8EC", "#9270CA", "#FF9D4D", "#269A99"];
    function indexForName(seed) {
      var text = String(seed == null ? "" : seed);
      var n = 0;
      for (var i = 0; i < text.length; i += 1) n = n * 31 + text.charCodeAt(i) >>> 0;
      return n % PALETTE.length;
    }
    function explicitIndex(row) {
      var raw = row && row.color;
      var text = raw == null ? "" : String(raw).trim();
      if (!/^[0-7]$/.test(text)) return -1;
      return Number(text);
    }
    function toneOf(row) {
      var i = explicitIndex(row);
      if (i < 0) i = indexForName(row && row.name);
      return PALETTE[i];
    }
    function swatches() {
      return PALETTE.map(function(value, index) {
        return { index, value, key: String(index) };
      });
    }
    module2.exports = {
      PALETTE,
      indexForName,
      explicitIndex,
      toneOf,
      swatches
    };
  }
});

// packages/addons/tags/client/records/store.cjs
var require_store2 = __commonJS({
  "packages/addons/tags/client/records/store.cjs"(exports2, module2) {
    var configClient = require_config_client();
    var panelsMod = require_panel_host();
    var COPY = require_copy();
    var palette = require_palette();
    var CFG_FALLBACK = {
      "list.pageSize": 18,
      "form.maxNameLength": 64,
      "ui.confirmDelete": true,
      "ui.toastDuration": 2600
    };
    var STORES = /* @__PURE__ */ new Map();
    function bucketKey(api) {
      return api || STORES;
    }
    function numberOr(value, fallback, min) {
      var n = Math.floor(Number(value));
      return n >= min ? n : fallback;
    }
    function unwrap(r) {
      if (r && typeof r.ok === "boolean") return r;
      return { ok: true, result: r };
    }
    function createStore(api, opts) {
      var t = COPY.copyFor(opts.lang);
      var cfg = opts.cfg || {};
      var s = {
        api: api || null,
        lang: opts.lang === "en" ? "en" : "zh",
        t,
        cfg,
        pageSize: numberOr(cfg["list.pageSize"], 18, 1),
        maxName: numberOr(cfg["form.maxNameLength"], 64, 8),
        confirmDelete: cfg["ui.confirmDelete"] !== false,
        toastMs: numberOr(cfg["ui.toastDuration"], 2600, 800),
        // 数据
        rows: [],
        total: 0,
        pages: 0,
        page: 1,
        groups: [],
        loaded: false,
        loading: true,
        loadingMore: false,
        error: "",
        // 查询
        text: String(opts.viewParams && opts.viewParams.text || ""),
        query: String(opts.viewParams && opts.viewParams.text || ""),
        group: "",
        sort: "updated",
        // 展开与引用
        expanded: "",
        refs: {},
        // 分区折叠（默认全开）
        closedGroups: {},
        // 就地编辑
        editId: "",
        editName: "",
        paletteId: "",
        groupPickId: "",
        // 宽档删除二次确认
        confirmId: "",
        // 反馈
        toast: "",
        // 面板栈（bottom/full/dialog）与长按菜单
        panels: panelsMod.createStore(),
        menu: null,
        started: false,
        listeners: []
      };
      function notify() {
        var list = s.listeners.slice();
        for (var i = 0; i < list.length; i += 1) {
          try {
            list[i]();
          } catch (e) {
          }
        }
      }
      function subscribe(fn) {
        s.listeners.push(fn);
        return function() {
          var i = s.listeners.indexOf(fn);
          if (i >= 0) s.listeners.splice(i, 1);
        };
      }
      function say(msg) {
        s.toast = String(msg || "");
        if (s.toastTimer) clearTimeout(s.toastTimer);
        if (!s.toast) {
          notify();
          return;
        }
        s.toastTimer = setTimeout(function() {
          s.toast = "";
          notify();
        }, s.toastMs);
        notify();
      }
      function clearToast() {
        if (s.toastTimer) clearTimeout(s.toastTimer);
        s.toast = "";
        notify();
      }
      function call(name, args) {
        if (!api || typeof api.call !== "function") {
          return Promise.resolve({ ok: false, error: t.offline, offline: true });
        }
        var result;
        try {
          result = api.call(name, args);
        } catch (e) {
          return Promise.resolve({ ok: false, error: String(e && e.message || e) });
        }
        return Promise.resolve(result).then(unwrap, function(e) {
          return { ok: false, error: String(e && e.message || e) };
        });
      }
      function applyData(data) {
        s.rows = Array.isArray(data.records) ? data.records : [];
        s.total = Number(data.total || 0);
        s.pages = Number(data.pages || 0);
        s.groups = Array.isArray(data.groups) ? data.groups : [];
        s.loaded = true;
        s.error = "";
      }
      function load(page, append) {
        var target = page || 1;
        if (!api || typeof api.call !== "function") {
          s.loaded = true;
          s.loading = false;
          s.loadingMore = false;
          notify();
          return Promise.resolve();
        }
        if (append) s.loadingMore = true;
        else s.loading = true;
        notify();
        return call("tags.list", {
          pageNumber: target,
          pageSize: s.pageSize,
          text: s.query,
          group: s.group,
          sort: s.sort
        }).then(function(r) {
          s.loading = false;
          s.loadingMore = false;
          if (r && r.ok) {
            var data = r.result || {};
            if (append) {
              var seen = {};
              var merged = [];
              (s.rows || []).concat(data.records || []).forEach(function(row) {
                var key = String(row && row.id);
                if (seen[key]) return;
                seen[key] = 1;
                merged.push(row);
              });
              s.rows = merged;
              s.total = Number(data.total || s.total);
              s.pages = Number(data.pages || s.pages);
              s.page = target;
            } else {
              applyData(data);
              s.page = target;
            }
          } else {
            s.error = r && r.error || "load failed";
          }
          notify();
        });
      }
      function refresh() {
        return load(1, false);
      }
      function goto(page) {
        var max = Math.max(1, Number(s.pages) || 1);
        var target = Math.min(Math.max(1, Number(page) || 1), max);
        return load(target, false);
      }
      function ensure() {
        if (s.started) return Promise.resolve();
        s.started = true;
        if (api && typeof api.subscribe === "function") {
          s.off = api.subscribe(function(payload) {
            if (!payload || payload.event !== "tags-changed") return;
            if (s.editing()) return;
            if (s.page > 1) load(s.page, false);
            else load(1, false);
          });
        }
        return load(1, false);
      }
      function dispose() {
        if (typeof s.off === "function") s.off();
        if (s.toastTimer) clearTimeout(s.toastTimer);
      }
      function setText(value) {
        s.text = String(value == null ? "" : value);
        notify();
      }
      function applySearch(text) {
        s.query = String(text == null ? s.text : text).trim();
        s.text = s.query;
        return load(1, false);
      }
      function clearSearch() {
        s.text = "";
        s.query = "";
        return load(1, false);
      }
      function setGroup(name) {
        s.group = String(name || "");
        return load(1, false);
      }
      function setSort(key) {
        s.sort = ["updated", "name", "count"].indexOf(key) >= 0 ? key : "updated";
        return load(1, false);
      }
      function toggleGroup(name) {
        var key = String(name || "");
        if (s.closedGroups[key]) delete s.closedGroups[key];
        else s.closedGroups[key] = true;
        notify();
      }
      function sections() {
        var order = [];
        var map = {};
        s.rows.forEach(function(row) {
          var name = String(row && row.group || "");
          if (!map[name]) {
            map[name] = { name, label: name || t.ungrouped, rows: [] };
            order.push(name);
          }
          map[name].rows.push(row);
        });
        return order.map(function(name) {
          return map[name];
        });
      }
      function editing() {
        return !!s.editId;
      }
      function beginRename(row) {
        if (!row) return;
        s.editId = String(row.id);
        s.editName = String(row.name || "");
        s.paletteId = "";
        s.groupPickId = "";
        notify();
      }
      function setEditName(value) {
        s.editName = String(value == null ? "" : value);
        notify();
      }
      function cancelRename() {
        s.editId = "";
        s.editName = "";
        notify();
      }
      function cancelConfirm() {
        s.confirmId = "";
        notify();
      }
      function saveRename() {
        var id = s.editId;
        if (!id) return Promise.resolve(false);
        var value = String(s.editName || "").trim();
        if (!value) {
          say(t.needName);
          return Promise.resolve(false);
        }
        if (value.length > s.maxName) {
          say(t.tooLong);
          return Promise.resolve(false);
        }
        var current = s.rows.filter(function(row) {
          return String(row.id) === String(id);
        })[0];
        if (current && value === String(current.name || "")) {
          cancelRename();
          return Promise.resolve(true);
        }
        if (s.renaming) return Promise.resolve(false);
        s.renaming = true;
        cancelRename();
        return call("tags.update", { id, name: value }).then(function(r) {
          s.renaming = false;
          if (r && r.ok) {
            say(t.renamed + "\uFF1A" + value);
            return load(s.page, false).then(function() {
              return true;
            });
          }
          say(r && r.error || t.saveFailed);
          return false;
        });
      }
      function toggleRefs(row) {
        if (!row) return;
        var id = String(row.id);
        if (s.expanded === id) {
          s.expanded = "";
          notify();
          return;
        }
        s.expanded = id;
        notify();
        if (!s.refs[id]) loadRefs(id, "");
      }
      function loadRefs(id, itemType) {
        var key = String(id);
        var slot = s.refs[key] || (s.refs[key] = { total: 0, counts: [], rows: [], loading: true, error: "", itemType: "" });
        slot.loading = true;
        slot.error = "";
        slot.itemType = String(itemType || "");
        notify();
        return call("tags.references", {
          id: key,
          pageNumber: 1,
          pageSize: 3,
          itemType: slot.itemType
        }).then(function(r) {
          slot.loading = false;
          if (r && r.ok) {
            var data = r.result || {};
            slot.total = Number(data.total || 0);
            slot.counts = Array.isArray(data.counts) ? data.counts : [];
            slot.rows = Array.isArray(data.records) ? data.records : [];
          } else {
            slot.error = r && r.error || "load failed";
          }
          notify();
          return slot;
        });
      }
      function fetchRefs(id, opts2) {
        var args = opts2 || {};
        return call("tags.references", {
          id: String(id),
          pageNumber: args.pageNumber || 1,
          pageSize: args.pageSize || 20,
          itemType: args.itemType || ""
        }).then(function(r) {
          if (r && r.ok) return r.result || {};
          return { records: [], total: 0, pages: 0, counts: [], error: r && r.error || "load failed" };
        });
      }
      function openPalette(row) {
        var id = row ? String(row.id) : "";
        s.paletteId = s.paletteId === id ? "" : id;
        s.groupPickId = "";
        notify();
      }
      function openGroupPick(row) {
        var id = row ? String(row.id) : "";
        s.groupPickId = s.groupPickId === id ? "" : id;
        s.paletteId = "";
        notify();
      }
      function closeInline() {
        s.paletteId = "";
        s.groupPickId = "";
        notify();
      }
      function setColor(row, index) {
        if (!row) return Promise.resolve(false);
        var value = index === "" || index === null || index === void 0 ? "" : String(index);
        var id = String(row.id);
        s.paletteId = "";
        notify();
        return call("tags.setStyle", { id, color: value }).then(function(r) {
          if (r && r.ok) {
            say(t.saved);
            return load(s.page, false).then(function() {
              return true;
            });
          }
          say(r && r.error || t.saveFailed);
          return false;
        });
      }
      function setGroupOf(row, name) {
        if (!row) return Promise.resolve(false);
        var id = String(row.id);
        var value = String(name || "").trim();
        s.groupPickId = "";
        notify();
        return call("tags.setStyle", { id, group: value }).then(function(r) {
          if (r && r.ok) {
            say(t.saved);
            return load(s.page, false).then(function() {
              return true;
            });
          }
          say(r && r.error || t.saveFailed);
          return false;
        });
      }
      function moveToGroup(row, name) {
        return setGroupOf(row, name);
      }
      function create(payload) {
        var value = String(payload && payload.name || "").trim();
        if (!value) return Promise.resolve({ ok: false, error: t.needName });
        if (value.length > s.maxName) return Promise.resolve({ ok: false, error: t.tooLong });
        s.saving = true;
        notify();
        return call("tags.create", { name: value }).then(function(r) {
          s.saving = false;
          if (!r.ok) {
            notify();
            return r;
          }
          var created = r.result && r.result.tag || {};
          var extra = [];
          if (payload && payload.color !== void 0 && payload.color !== "") {
            extra.push(call("tags.setStyle", { id: String(created.id || r.result && r.result.id || ""), color: String(payload.color) }));
          }
          if (payload && payload.group) {
            extra.push(call("tags.setStyle", { id: String(created.id || r.result && r.result.id || ""), group: String(payload.group) }));
          }
          return Promise.all(extra).then(function() {
            var existed = r.result && r.result.existing;
            say((existed ? t.dupExisting : t.created) + "\uFF1A" + value);
            s.text = "";
            s.query = "";
            return load(1, false).then(function() {
              return r;
            });
          });
        });
      }
      function requestDelete(row) {
        if (!row) return Promise.resolve(false);
        if (!s.confirmDelete || String(s.confirmId) === String(row.id)) {
          s.confirmId = "";
          return remove(row);
        }
        s.confirmId = String(row.id);
        notify();
        return Promise.resolve(false);
      }
      function remove(row) {
        if (!row) return Promise.resolve(false);
        return call("tags.delete", { id: String(row.id) }).then(function(r) {
          if (r && r.ok) {
            say(t.deleted);
            if (s.rows.length === 1 && s.page > 1) return load(s.page - 1, false).then(function() {
              return true;
            });
            return load(s.page, false).then(function() {
              return true;
            });
          }
          say(r && r.error || t.saveFailed);
          return false;
        });
      }
      function merge(source, targetId) {
        if (!source) return Promise.resolve(false);
        var target = String(targetId || "");
        if (!target) {
          say(t.noTarget);
          return Promise.resolve(false);
        }
        if (target === String(source.id)) {
          say(t.noTarget);
          return Promise.resolve(false);
        }
        return call("tags.merge", { sourceId: String(source.id), targetId: target }).then(function(r) {
          if (r && r.ok) {
            say(t.merged);
            return load(1, false).then(function() {
              return true;
            });
          }
          say(r && r.error || t.saveFailed);
          return false;
        });
      }
      function batchRemove(ids) {
        var list = Array.isArray(ids) ? ids.slice() : [];
        if (!list.length) return Promise.resolve(0);
        return list.reduce(function(chain, id) {
          return chain.then(function(n) {
            return call("tags.delete", { id: String(id) }).then(function(r) {
              return n + (r && r.ok ? 1 : 0);
            });
          });
        }, Promise.resolve(0)).then(function(done) {
          say(t.deleted + (done ? "\uFF08" + done + "\uFF09" : ""));
          return load(1, false).then(function() {
            return done;
          });
        });
      }
      function openMenu(row, rect) {
        s.menu = { row, rect: rect || null };
        notify();
      }
      function closeMenu() {
        s.menu = null;
        notify();
      }
      function openPanel(spec) {
        s.panels.push(spec);
        notify();
      }
      function closePanel() {
        s.panels.pop();
        notify();
      }
      function loadMore() {
        if (s.loadingMore || s.page >= s.pages) return Promise.resolve();
        return load(s.page + 1, true);
      }
      var methods = {
        ensure,
        refresh,
        goto,
        dispose,
        subscribe,
        say,
        clearToast,
        setText,
        applySearch,
        clearSearch,
        setGroup,
        setSort,
        toggleGroup,
        sections,
        beginRename,
        setEditName,
        cancelRename,
        saveRename,
        cancelConfirm,
        toggleRefs,
        loadRefs,
        fetchRefs,
        openPalette,
        openGroupPick,
        closeInline,
        setColor,
        setGroupOf,
        moveToGroup,
        create,
        remove,
        requestDelete,
        merge,
        batchRemove,
        openMenu,
        closeMenu,
        openPanel,
        closePanel,
        loadMore,
        editing
      };
      Object.keys(methods).forEach(function(key) {
        s[key] = methods[key];
      });
      s.swatches = palette.swatches();
      s.toneOf = palette.toneOf;
      return s;
    }
    function storeFor(api, opts) {
      var bucket = bucketKey(api);
      var key = String(opts.viewParams && opts.viewParams.text || "");
      if (!STORES.has(bucket)) STORES.set(bucket, /* @__PURE__ */ new Map());
      var map = STORES.get(bucket);
      if (!map.has(key)) map.set(key, createStore(api, opts));
      return map.get(key);
    }
    function useRecordsStore(React2, props) {
      var lang = props.lang === "en" ? "en" : "zh";
      var cfg = configClient.useConfig(props.api, "tags", CFG_FALLBACK);
      var ref = React2.useRef(null);
      var tick = React2.useState(0);
      if (cfg.ready && !ref.current) {
        ref.current = storeFor(props.api, { lang, cfg: cfg.values, viewParams: props.viewParams });
      }
      var store = ref.current;
      React2.useEffect(function() {
        if (store) store.ensure();
      }, [store]);
      React2.useEffect(function() {
        if (!store) return void 0;
        var off = store.subscribe(function() {
          tick[1](function(v) {
            return v + 1;
          });
        });
        return off;
      }, [store]);
      return { store: cfg.ready ? store : null, ready: cfg.ready };
    }
    module2.exports = {
      CFG_FALLBACK,
      createStore,
      storeFor,
      useRecordsStore,
      palette
    };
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

// packages/addons/tags/client/records/parts.cjs
var require_parts = __commonJS({
  "packages/addons/tags/client/records/parts.cjs"(exports2, module2) {
    var React2 = require("react");
    var h2 = React2.createElement;
    var icons2 = require_icons2();
    var Icon2 = icons2.Icon;
    var gestures = require_gestures();
    var makeButton = require_button();
    var makeSkeleton = require_skeleton();
    var palette = require_palette();
    var Button = makeButton({ prefix: "wbg", Icon: function(props) {
      return h2(Icon2, { name: props.name, size: props.size || 16 });
    } });
    function typeLabel(t, itemType) {
      var key = String(itemType || "");
      if (key === "site") return t.refTypeSite;
      if (key === "task") return t.refTypeTask;
      if (key === "storage") return t.refTypeStorage;
      if (!key) return t.refTypeOther;
      return key;
    }
    function TopBar(props) {
      var store = props.store, t = props.t;
      var title = props.title || t.title;
      var children = [
        h2("div", { className: "wbg-head-title", key: "title" }, h2("h2", null, title), props.sub === false ? null : h2("div", { className: "wbg-sub" }, t.hint)),
        props.searchInline ? h2(
          "div",
          { className: "wbg-toolbar", key: "search" },
          h2("input", {
            className: "wbg-input wbg-search",
            value: store.text,
            placeholder: t.search,
            "aria-label": t.search,
            maxLength: 64,
            onChange: function(event) {
              store.setText(event && event.target ? event.target.value : "");
            },
            onKeyDown: function(event) {
              if (event && event.key === "Enter") {
                if (event.preventDefault) event.preventDefault();
                store.applySearch();
              }
            }
          }),
          h2(Button, { "aria-label": t.find, onClick: function() {
            store.applySearch();
          } }, t.find),
          h2(Button, { kind: "ghost", "aria-label": t.clear, onClick: function() {
            store.clearSearch();
          } }, t.clear)
        ) : null,
        h2(
          "div",
          { className: "wbg-tools", key: "tools" },
          h2(Button, { icon: "search", iconOnly: true, "aria-label": t.searchTitle, onClick: props.onSearch }),
          h2(Button, {
            icon: "settings",
            iconOnly: true,
            "aria-label": t.filter,
            "aria-pressed": !!(store.group || store.sort !== "updated"),
            onClick: props.onFilter
          }),
          h2(Button, { icon: "refresh", iconOnly: true, "aria-label": t.refresh, onClick: function() {
            store.refresh();
          } }),
          h2(Button, { icon: "plus", iconOnly: true, kind: "primary", "aria-label": t.create, onClick: props.onCreate })
        )
      ];
      if (props.tools) children.splice(1, 0, props.tools);
      return h2("div", { className: "wbg-head" }, children);
    }
    function NameEditor(props) {
      var store = props.store, t = props.t, row = props.row;
      return h2("input", {
        className: "wbg-input " + (props.compact ? "wbg-rename" : "wbg-rename"),
        value: store.editName,
        maxLength: store.maxName,
        autoFocus: true,
        "aria-label": t.name,
        title: t.renameHint,
        onChange: function(event) {
          store.setEditName(event && event.target ? event.target.value : "");
        },
        onInput: function(event) {
          store.setEditName(event && event.target ? event.target.value : "");
        },
        onKeyDown: function(event) {
          var key = event && event.key;
          if (key === "Enter") {
            if (event.preventDefault) event.preventDefault();
            store.saveRename();
          } else if (key === "Escape" || key === "Esc") {
            if (event.preventDefault) event.preventDefault();
            store.cancelRename();
          }
        },
        onBlur: function() {
          if (String(store.editId) === String(row.id)) store.saveRename();
        }
      });
    }
    function ColorPalette(props) {
      var store = props.store, t = props.t, row = props.row;
      var current = palette.explicitIndex(row);
      var swatches = store.swatches.map(function(sw) {
        return h2("button", {
          key: sw.key,
          className: "wbg-swatch",
          type: "button",
          "aria-label": t.color + " " + (sw.index + 1),
          "aria-pressed": current === sw.index,
          style: { "--swatch-color": sw.value },
          onClick: function() {
            store.setColor(row, sw.index);
          }
        }, null);
      });
      swatches.push(h2("button", {
        key: "follow",
        className: "wbg-swatch follow",
        type: "button",
        "aria-pressed": current < 0,
        onClick: function() {
          store.setColor(row, "");
        }
      }, t.followName));
      return h2("div", { className: "wbg-palette", role: "group", "aria-label": t.color }, swatches);
    }
    function GroupPicker(props) {
      var store = props.store, t = props.t, row = props.row;
      var textState = React2.useState("");
      var text = textState[0], setText = textState[1];
      var options = [{ name: "", label: t.ungrouped }].concat((store.groups || []).map(function(item) {
        return { name: String(item.name || ""), label: String(item.name || t.ungrouped), count: item.count };
      }));
      return h2(
        "div",
        { className: "wbg-gpick", role: "group", "aria-label": t.changeGroup },
        h2("div", { className: "wbg-gpick-list" }, options.map(function(opt) {
          return h2("button", {
            key: opt.name || "__none__",
            className: "wbg-gbadge" + (opt.name ? "" : " none"),
            type: "button",
            "aria-pressed": String(row.group || "") === opt.name,
            onClick: function() {
              store.setGroupOf(row, opt.name);
            }
          }, opt.label);
        })),
        (store.groups || []).length ? null : h2("div", { className: "wbg-hint" }, t.groupEmptyHint),
        h2(
          "div",
          { className: "wbg-gpick-new" },
          h2("input", {
            className: "wbg-input",
            value: text,
            placeholder: t.groupPlaceholder,
            "aria-label": t.newGroup,
            maxLength: 32,
            onChange: function(event) {
              setText(event && event.target ? event.target.value : "");
            }
          }),
          h2("button", {
            className: "wbg-btn",
            type: "button",
            onClick: function() {
              store.setGroupOf(row, text);
              setText("");
            }
          }, t.save)
        )
      );
    }
    function RefsBlock(props) {
      var store = props.store, t = props.t, row = props.row;
      var slot = store.refs[String(row.id)];
      if (!slot || slot.loading) return h2("div", { className: "wbg-refs" }, h2("span", { className: "wbg-refs-empty" }, t.refLoading));
      if (slot.error) {
        return h2(
          "div",
          { className: "wbg-refs" },
          h2("span", { className: "wbg-refs-empty" }, t.error + slot.error),
          h2("button", { className: "wbg-refs-more", type: "button", onClick: function() {
            store.loadRefs(row.id, "");
          } }, t.retry)
        );
      }
      if (!slot.total) return h2("div", { className: "wbg-refs" }, h2("span", { className: "wbg-refs-empty" }, t.refsEmpty));
      var rows = (slot.rows || []).slice(0, 3).map(function(item, index) {
        return h2(
          "div",
          { className: "wbg-ref", key: String(item.id || index) },
          h2("span", { className: "wbg-ref-type" }, typeLabel(t, item.itemType)),
          h2("span", { className: "wbg-ref-id" }, String(item.itemId || ""))
        );
      });
      var more = slot.total > 3 || props.onViewAll && slot.total ? h2("button", { className: "wbg-refs-more", type: "button", onClick: function() {
        if (props.onViewAll) props.onViewAll(row);
      } }, t.viewAll + " " + slot.total + " " + t.refCount + " \u203A") : null;
      return h2("div", { className: "wbg-refs" }, rows, more);
    }
    function TagCard(props) {
      var store = props.store, t = props.t, row = props.row;
      var useLongPress = gestures.useLongPress(React2, {
        onLongPress: function(info) {
          store.openMenu(row, info);
        }
      });
      var editing = String(store.editId) === String(row.id);
      var paletteOpen = String(store.paletteId) === String(row.id);
      var groupOpen = String(store.groupPickId) === String(row.id);
      var expanded = String(store.expanded) === String(row.id);
      var count = Number(row.count || 0);
      var groupText = String(row.group || "");
      return h2(
        "article",
        {
          className: "wbg-card",
          style: { "--tag-color": store.toneOf(row) },
          "data-tag-id": String(row.id),
          onContextMenu: function(event) {
            if (event.preventDefault) event.preventDefault();
            store.openMenu(row, null);
          }
        },
        h2(
          "div",
          Object.assign({ className: "wbg-card-main" }, useLongPress.handlers),
          h2("button", { className: "wbg-dot", type: "button", "aria-label": t.changeColor, title: t.changeColor, onClick: function() {
            store.openPalette(row);
          } }, null),
          editing ? h2("div", { className: "wbg-name-edit" }, h2(NameEditor, { store, t, row })) : h2("button", { className: "wbg-name-btn", type: "button", title: t.renameHint, "aria-label": t.rename, onClick: function() {
            store.beginRename(row);
          } }, String(row.name || "")),
          h2("button", {
            className: "wbg-count",
            type: "button",
            "aria-expanded": expanded,
            "aria-label": t.toggleRefs,
            onClick: function() {
              store.toggleRefs(row);
            }
          }, count + " " + t.countUnit),
          props.showGroup === false ? null : h2("button", {
            className: "wbg-gbadge" + (groupText ? "" : " none"),
            type: "button",
            "aria-label": t.changeGroup,
            title: t.changeGroup,
            onClick: function() {
              store.openGroupPick(row);
            }
          }, groupText || t.ungrouped)
        ),
        paletteOpen ? h2(ColorPalette, { store, t, row }) : null,
        groupOpen ? h2(GroupPicker, { store, t, row }) : null,
        expanded ? h2(RefsBlock, { store, t, row, onViewAll: props.onViewAll }) : null
      );
    }
    function TagTableRow(props) {
      var store = props.store, t = props.t, row = props.row;
      var editing = String(store.editId) === String(row.id);
      var confirmId = store.confirmId;
      var count = Number(row.count || 0);
      var groupText = String(row.group || "");
      var cells = [
        editing ? h2("div", { className: "wbg-name", key: "name" }, h2(NameEditor, { store, t, row })) : h2(
          "div",
          { className: "wbg-name", key: "name" },
          h2("span", {
            className: "wbg-chip",
            title: t.renameHint,
            onDoubleClick: function() {
              store.beginRename(row);
            }
          }, String(row.name || ""))
        )
      ];
      if (props.showColor !== false) cells.push(h2("span", { className: "wbg-c", key: "color" }, h2("span", { className: "wbg-sdot" })));
      if (props.showGroup !== false) {
        cells.push(h2("button", {
          key: "group",
          className: "wbg-gbadge" + (groupText ? "" : " none"),
          type: "button",
          "aria-label": t.changeGroup,
          onClick: function() {
            store.openPalette ? store.openGroupPick(row) : null;
          }
        }, groupText || t.ungrouped));
      }
      cells.push(h2("span", { className: "wbg-c wbg-c-count", key: "count" }, String(count)));
      if (props.showTime) cells.push(h2("span", { className: "wbg-time", key: "time" }, String(row.createTime || "")));
      cells.push(h2(
        "div",
        { className: "wbg-ops", key: "ops" },
        editing ? [
          h2("button", { className: "wbg-btn", type: "button", key: "save", onClick: function() {
            store.saveRename();
          } }, t.renameSave),
          h2("button", { className: "wbg-btn ghost", type: "button", key: "cancel", onClick: function() {
            store.cancelRename();
          } }, t.cancel)
        ] : [
          h2("button", { className: "wbg-btn ghost", type: "button", key: "rename", "aria-label": t.rename, title: t.rename, onClick: function() {
            store.beginRename(row);
          } }, t.rename),
          h2("button", { className: "wbg-btn danger", type: "button", key: "del", "aria-label": t.del, onClick: function() {
            store.requestDelete(row);
          } }, String(confirmId) === String(row.id) ? t.confirmDel : t.del)
        ]
      ));
      if (props.selectable) {
        cells.unshift(h2("input", {
          className: "wbg-check",
          type: "checkbox",
          key: "check",
          "aria-label": String(row.name || ""),
          checked: props.checked,
          onChange: function() {
            if (props.onToggle) props.onToggle(row);
          }
        }));
      }
      var style = { "--tag-color": store.toneOf(row), "--wbg-cols": props.columns };
      return h2("div", { className: props.rowClass || "wbg-trow", style, "data-tag-id": String(row.id) }, cells);
    }
    function GroupSection(props) {
      var store = props.store, t = props.t;
      var section = props.section;
      var closed = !!store.closedGroups[section.name];
      var cardsClass = props.layout === "two" ? "wbg-cards two" : "wbg-cards";
      return h2(
        "section",
        { className: "wbg-gsec", key: section.name || "__none__", "data-group": section.name },
        h2(
          "button",
          {
            className: "wbg-ghead",
            type: "button",
            "aria-expanded": !closed,
            onClick: function() {
              store.toggleGroup(section.name);
            }
          },
          h2("span", { className: "wbg-chev", "aria-hidden": "true" }, "\u203A"),
          h2("span", { className: "wbg-ghead-name" }, section.label),
          h2("span", { className: "wbg-ghead-count" }, String(section.rows.length))
        ),
        closed ? null : h2("div", { className: cardsClass }, section.rows.map(function(row) {
          return h2(TagCard, {
            key: String(row.id),
            store,
            t,
            row,
            showGroup: false,
            onViewAll: props.onViewAll
          });
        }))
      );
    }
    function EmptyState(props) {
      var t = props.t;
      var searching = !!props.searching;
      return h2(
        "div",
        { className: "wbg-empty" },
        h2(Icon2, { name: "tags", size: 28 }),
        h2("strong", null, searching ? t.noMatch : t.empty),
        h2("span", null, searching ? t.noMatchHint : t.hint),
        searching ? h2(Button, { onClick: props.onClear }, t.clear) : h2(Button, { kind: "primary", onClick: props.onCreate }, t.create)
      );
    }
    var Skeleton = makeSkeleton({ prefix: "wbg", text: function(lang) {
      return lang === "en" ? "Loading\u2026" : "\u8BFB\u53D6\u4E2D\u2026";
    } });
    function ErrorBar(props) {
      var t = props.t;
      return h2(
        "div",
        { className: "wbg-error", role: "alert" },
        h2("span", null, t.error + String(props.error || "")),
        h2(Button, { onClick: props.onRetry }, t.retry)
      );
    }
    function Toast(props) {
      if (!props.message) return null;
      return h2("div", { className: "wbg-toast", role: "status", "aria-live": "polite" }, String(props.message));
    }
    function BottomBar(props) {
      var t = props.t, store = props.store;
      var hasMore = store.pages > 0 && store.page < store.pages;
      return h2(
        "div",
        { className: "wbg-bottom" },
        h2(Button, { kind: "primary", icon: "plus", "aria-label": t.create, onClick: props.onCreate }, t.create),
        h2("span", { className: "wbg-grow" }),
        hasMore ? h2(Button, { className: "wbg-loadmore", disabled: store.loadingMore, onClick: function() {
          store.loadMore();
        } }, store.loadingMore ? t.loading : t.loadMore) : h2("span", { className: "wbg-hint" }, t.total + " " + store.total + " " + t.items)
      );
    }
    function Pager(props) {
      var t = props.t, store = props.store;
      if (store.pages <= 1) return h2("div", { className: "wbg-pager" }, t.total + " " + store.total + " " + t.items);
      return h2(
        "div",
        { className: "wbg-pager" },
        h2("span", null, t.total + " " + store.total + " " + t.items),
        h2("span", { className: "wbg-grow" }),
        h2(Button, { disabled: store.page <= 1, onClick: function() {
          store.goto(store.page - 1);
        } }, t.prev),
        h2("span", null, t.page + " " + store.page + " / " + store.pages + " " + t.pageUnit),
        h2(Button, { disabled: store.page >= store.pages, onClick: function() {
          store.goto(store.page + 1);
        } }, t.next)
      );
    }
    module2.exports = {
      typeLabel,
      TopBar,
      NameEditor,
      ColorPalette,
      GroupPicker,
      RefsBlock,
      TagCard,
      TagTableRow,
      GroupSection,
      EmptyState,
      Skeleton,
      ErrorBar,
      Toast,
      BottomBar,
      Pager
    };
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

// packages/addons/tags/client/records/panels.cjs
var require_panels = __commonJS({
  "packages/addons/tags/client/records/panels.cjs"(exports2, module2) {
    var React2 = require("react");
    var h2 = React2.createElement;
    var icons2 = require_icons2();
    var Icon2 = icons2.Icon;
    var panelsMod = require_panel_host();
    var listPager = require_list_pager();
    var parts = require_parts();
    var palette = require_palette();
    function SearchPanel(props) {
      var store = props.store, t = props.t, close = props.close;
      var state = React2.useState(store.query || "");
      var text = state[0], setText = state[1];
      function submit() {
        store.applySearch(text);
        close();
      }
      var picks = (store.rows || []).slice(0, 6).map(function(row) {
        return h2(
          "button",
          {
            key: String(row.id),
            className: "wbg-panel-item",
            type: "button",
            onClick: function() {
              store.applySearch(String(row.name || ""));
              close();
            },
            style: { "--tag-color": palette.toneOf(row) }
          },
          h2("span", { className: "wbg-sdot" }),
          h2("span", { className: "wbg-grow" }, String(row.name || "")),
          h2("span", { className: "wbg-hint" }, String(row.count || 0) + " " + t.countUnit)
        );
      });
      return h2(
        "div",
        { className: "wbg-panel" },
        h2(
          "div",
          { className: "wbg-panel-search" },
          h2("input", {
            className: "wbg-input",
            autoFocus: true,
            value: text,
            placeholder: t.searchPlaceholder,
            "aria-label": t.search,
            onChange: function(event) {
              setText(event && event.target ? event.target.value : "");
            },
            onKeyDown: function(event) {
              if (event && event.key === "Enter") {
                if (event.preventDefault) event.preventDefault();
                submit();
              }
            }
          }),
          h2("button", { className: "wbg-btn", type: "button", onClick: submit }, t.find),
          h2("button", { className: "wbg-btn ghost", type: "button", onClick: function() {
            setText("");
            store.clearSearch();
            close();
          } }, t.clear)
        ),
        picks.length ? h2(
          "div",
          { className: "wbg-panel-list" },
          h2("div", { className: "wbg-panel-title" }, t.title),
          picks
        ) : h2("div", { className: "wbg-panel-list" }, h2("div", { className: "wbg-hint" }, t.noMatchHint))
      );
    }
    function FilterPanel(props) {
      var store = props.store, t = props.t, close = props.close;
      var groups = [{ name: "", label: t.allGroups, count: store.total }].concat((store.groups || []).map(function(item) {
        return { name: String(item.name || ""), label: String(item.name || t.ungrouped), count: item.count };
      }));
      var sorts = [
        { key: "updated", label: t.sortUpdated },
        { key: "name", label: t.sortName },
        { key: "count", label: t.sortCount }
      ];
      return h2(
        "div",
        { className: "wbg-panel" },
        h2("div", { className: "wbg-panel-title" }, t.groups),
        h2("div", { className: "wbg-choice" }, groups.map(function(item) {
          return h2(
            "button",
            {
              key: item.name || "__all__",
              type: "button",
              "aria-pressed": String(store.group) === item.name,
              onClick: function() {
                store.setGroup(item.name);
              }
            },
            h2("span", { className: "wbg-grow" }, item.label),
            h2("span", { className: "wbg-side-count" }, String(item.count || 0))
          );
        })),
        h2("div", { className: "wbg-panel-title" }, t.sort),
        h2("div", { className: "wbg-choice" }, sorts.map(function(item) {
          return h2("button", {
            key: item.key,
            type: "button",
            "aria-pressed": store.sort === item.key,
            onClick: function() {
              store.setSort(item.key);
            }
          }, item.label);
        }))
      );
    }
    function CreatePanel(props) {
      var store = props.store, t = props.t, close = props.close;
      var nameS = React2.useState("");
      var name = nameS[0], setName = nameS[1];
      var colorS = React2.useState("");
      var color = colorS[0], setColor = colorS[1];
      var groupS = React2.useState(String(store.group || ""));
      var group = groupS[0], setGroup = groupS[1];
      var errS = React2.useState("");
      var err = errS[0], setErr = errS[1];
      var busyS = React2.useState(false);
      var busy = busyS[0], setBusy = busyS[1];
      function submit() {
        setErr("");
        setBusy(true);
        store.create({ name, color, group }).then(function(r) {
          setBusy(false);
          if (r && r.ok) {
            close();
            return;
          }
          setErr(r && r.error || t.saveFailed);
        });
      }
      var swatches = store.swatches.map(function(sw) {
        return h2("button", {
          key: sw.key,
          className: "wbg-swatch",
          type: "button",
          "aria-label": t.color + " " + (sw.index + 1),
          "aria-pressed": String(color) === sw.key,
          style: { "--swatch-color": sw.value },
          onClick: function() {
            setColor(String(sw.index));
          }
        }, null);
      });
      swatches.push(h2("button", {
        key: "follow",
        className: "wbg-swatch follow",
        type: "button",
        "aria-pressed": color === "",
        onClick: function() {
          setColor("");
        }
      }, t.followName));
      return h2(
        "div",
        { className: "wbg-panel" },
        h2(
          "div",
          { className: "wbg-field" },
          h2("span", { className: "wbg-label" }, t.name),
          h2("input", {
            className: "wbg-input",
            autoFocus: true,
            value: name,
            maxLength: store.maxName,
            placeholder: t.namePlaceholder,
            "aria-label": t.name,
            onChange: function(event) {
              setName(event && event.target ? event.target.value : "");
            },
            onKeyDown: function(event) {
              if (event && event.key === "Enter") {
                if (event.preventDefault) event.preventDefault();
                submit();
              }
            }
          })
        ),
        h2("div", { className: "wbg-field" }, h2("span", { className: "wbg-label" }, t.color), h2("div", { className: "wbg-palette" }, swatches)),
        h2(
          "div",
          { className: "wbg-field" },
          h2("span", { className: "wbg-label" }, t.group),
          h2("input", {
            className: "wbg-input",
            value: group,
            maxLength: 32,
            placeholder: t.groupPlaceholder,
            "aria-label": t.newGroup,
            onChange: function(event) {
              setGroup(event && event.target ? event.target.value : "");
            }
          })
        ),
        err ? h2("div", { className: "wbg-formerr" }, err) : null,
        h2(
          "div",
          { className: "wbg-panel-foot" },
          h2("button", { className: "wbg-btn primary", type: "button", disabled: busy, onClick: submit }, busy ? t.loading : t.save),
          h2("button", { className: "wbg-btn ghost", type: "button", onClick: close }, t.cancel)
        )
      );
    }
    function MovePanel(props) {
      var store = props.store, t = props.t, close = props.close, row = props.row;
      var newS = React2.useState("");
      var text = newS[0], setText = newS[1];
      var options = [{ name: "", label: t.ungrouped }].concat((store.groups || []).map(function(item) {
        return { name: String(item.name || ""), label: String(item.name || t.ungrouped), count: item.count };
      }));
      function apply(name) {
        store.moveToGroup(row, name).then(function() {
          close();
        });
      }
      return h2(
        "div",
        { className: "wbg-panel" },
        h2("div", { className: "wbg-hint" }, String(row && row.name || "")),
        h2("div", { className: "wbg-choice" }, options.map(function(item) {
          return h2("button", {
            key: item.name || "__none__",
            type: "button",
            "aria-pressed": String(row && row.group || "") === item.name,
            onClick: function() {
              apply(item.name);
            }
          }, h2("span", { className: "wbg-grow" }, item.label), h2("span", { className: "wbg-side-count" }, String(item.count || 0)));
        })),
        h2(
          "div",
          { className: "wbg-gpick-new" },
          h2("input", {
            className: "wbg-input",
            value: text,
            maxLength: 32,
            placeholder: t.groupPlaceholder,
            "aria-label": t.newGroup,
            onChange: function(event) {
              setText(event && event.target ? event.target.value : "");
            }
          }),
          h2("button", { className: "wbg-btn", type: "button", onClick: function() {
            apply(text);
          } }, t.save)
        )
      );
    }
    function MergeDialog(props) {
      var store = props.store, t = props.t, close = props.close, row = props.row;
      var targetS = React2.useState("");
      var target = targetS[0], setTarget = targetS[1];
      var errS = React2.useState("");
      var err = errS[0], setErr = errS[1];
      var options = (store.rows || []).filter(function(item) {
        return String(item.id) !== String(row.id);
      });
      return h2(
        "div",
        { className: "wbg-panel" },
        h2("div", { className: "wbg-panel-title" }, t.mergeTitle),
        h2("div", { className: "wbg-warn" }, t.mergeWarn),
        h2(
          "div",
          { className: "wbg-field" },
          h2("span", { className: "wbg-label" }, t.mergeSource),
          h2("div", null, String(row.name || "") + " \xB7 " + String(row.count || 0) + " " + t.refCount)
        ),
        h2(
          "div",
          { className: "wbg-field" },
          h2("span", { className: "wbg-label" }, t.mergeTarget),
          h2("div", { className: "wbg-choice" }, options.length ? options.map(function(item) {
            return h2(
              "button",
              {
                key: String(item.id),
                type: "button",
                "aria-pressed": String(target) === String(item.id),
                onClick: function() {
                  setTarget(String(item.id));
                  setErr("");
                }
              },
              h2("span", { className: "wbg-sdot", style: { "--tag-color": palette.toneOf(item) } }),
              h2("span", { className: "wbg-grow" }, String(item.name || "")),
              h2("span", { className: "wbg-side-count" }, String(item.count || 0) + " " + t.refCount)
            );
          }) : h2("div", { className: "wbg-hint" }, t.noTarget))
        ),
        err ? h2("div", { className: "wbg-formerr" }, err) : null,
        h2(
          "div",
          { className: "wbg-panel-foot" },
          h2("button", {
            className: "wbg-btn primary",
            type: "button",
            disabled: !target,
            onClick: function() {
              if (!target) {
                setErr(t.noTarget);
                return;
              }
              store.merge(row, target).then(function() {
                close();
              });
            }
          }, t.confirmMerge),
          h2("button", { className: "wbg-btn ghost", type: "button", onClick: close }, t.cancel)
        )
      );
    }
    function DeleteDialog(props) {
      var store = props.store, t = props.t, close = props.close, row = props.row;
      var busyS = React2.useState(false);
      var busy = busyS[0], setBusy = busyS[1];
      return h2(
        "div",
        { className: "wbg-panel" },
        h2("div", { className: "wbg-panel-title" }, t.del + " \xB7 " + String(row && row.name || "")),
        h2("div", { className: "wbg-warn" }, t.deleteWarn),
        h2("div", { className: "wbg-hint" }, String(row && row.count || 0) + " " + t.refCount),
        h2(
          "div",
          { className: "wbg-panel-foot" },
          h2("button", {
            className: "wbg-btn danger",
            type: "button",
            disabled: busy,
            onClick: function() {
              setBusy(true);
              store.remove(row).then(function() {
                close();
              });
            }
          }, t.confirmDel),
          h2("button", { className: "wbg-btn ghost", type: "button", onClick: close }, t.cancel)
        )
      );
    }
    function RefsPanel(props) {
      var store = props.store, t = props.t, row = props.row;
      var state = React2.useState({ page: 1, itemType: "", rows: [], total: 0, pages: 0, counts: [], loading: true, error: "" });
      var view = state[0], setView = state[1];
      function load(page, itemType) {
        setView(Object.assign({}, view, { loading: true, error: "" }));
        store.fetchRefs(row.id, { pageNumber: page, pageSize: 20, itemType }).then(function(data) {
          setView({
            page,
            itemType,
            rows: Array.isArray(data.records) ? data.records : [],
            total: Number(data.total || 0),
            pages: Number(data.pages || 0),
            counts: Array.isArray(data.counts) ? data.counts : [],
            loading: false,
            error: data.error || ""
          });
        });
      }
      React2.useEffect(function() {
        load(1, "");
      }, []);
      var filters = [{ key: "", label: t.refTypeAll, count: view.total }].concat((view.counts || []).map(function(item) {
        return { key: String(item.itemType || ""), label: parts.typeLabel(t, item.itemType), count: item.count };
      }));
      var rows = (view.rows || []).map(function(item) {
        return h2(
          "div",
          { className: "wbg-panel-item", key: String(item.id) },
          h2("span", { className: "wbg-ref-type" }, parts.typeLabel(t, item.itemType)),
          h2("span", { className: "wbg-grow" }, String(item.itemId || "")),
          h2("span", { className: "wbg-hint" }, String(item.createTime || ""))
        );
      });
      return h2(
        "div",
        { className: "wbg-panel" },
        h2("div", { className: "wbg-gpick-list" }, filters.map(function(item) {
          return h2("button", {
            key: item.key || "__all__",
            className: "wbg-gbadge" + (view.itemType === item.key ? "" : " none"),
            type: "button",
            "aria-pressed": view.itemType === item.key,
            onClick: function() {
              load(1, item.key);
            }
          }, item.label + " " + item.count);
        })),
        view.loading ? h2("div", { className: "wbg-hint" }, t.refLoading) : view.error ? h2("div", { className: "wbg-error" }, t.error + view.error) : rows.length ? h2("div", { className: "wbg-panel-list" }, rows) : h2("div", { className: "wbg-empty" }, h2("strong", null, t.noRefsOfType)),
        view.pages > 1 ? h2(listPager.ListPager, {
          page: view.page,
          pageSize: 20,
          total: view.total,
          label: t.references,
          onChange: function(page) {
            load(page, view.itemType);
          }
        }) : null
      );
    }
    function openPanel(store, spec) {
      store.openPanel(Object.assign({ id: spec.id || "wb-tags-panel" }, spec));
    }
    function openSearch(store, t) {
      openPanel(store, {
        id: "wb-tags-search",
        kind: "full",
        title: t.searchTitle,
        hideBase: true,
        render: function(ctx) {
          return h2(SearchPanel, { store, t, close: ctx.close });
        }
      });
    }
    function openFilter(store, t) {
      openPanel(store, {
        id: "wb-tags-filter",
        kind: "bottom",
        title: t.filter,
        footer: h2(
          "div",
          { className: "wbg-panel-foot" },
          h2("button", { className: "wbg-btn ghost", type: "button", onClick: function() {
            store.setGroup("");
            store.setSort("updated");
          } }, t.reset),
          h2("button", { className: "wbg-btn primary", type: "button", onClick: function() {
            store.closePanel();
          } }, t.done)
        ),
        render: function(ctx) {
          return h2(FilterPanel, { store, t, close: ctx.close });
        }
      });
    }
    function openCreate(store, t) {
      openPanel(store, {
        id: "wb-tags-create",
        kind: "bottom",
        title: t.create,
        render: function(ctx) {
          return h2(CreatePanel, { store, t, close: ctx.close });
        }
      });
    }
    function openMove(store, t, row) {
      openPanel(store, {
        id: "wb-tags-move",
        kind: "bottom",
        title: t.moveGroup,
        render: function(ctx) {
          return h2(MovePanel, { store, t, close: ctx.close, row });
        }
      });
    }
    function openRefs(store, t, row) {
      openPanel(store, {
        id: "wb-tags-refs",
        kind: "full",
        title: t.references + " \xB7 " + String(row.name || ""),
        hideBase: true,
        render: function() {
          return h2(RefsPanel, { store, t, row });
        }
      });
    }
    function openMerge(store, t, row) {
      openPanel(store, {
        id: "wb-tags-merge",
        kind: "dialog",
        title: t.mergeTitle,
        render: function(ctx) {
          return h2(MergeDialog, { store, t, close: ctx.close, row });
        }
      });
    }
    function openDelete(store, t, row) {
      openPanel(store, {
        id: "wb-tags-delete",
        kind: "dialog",
        title: t.del,
        render: function(ctx) {
          return h2(DeleteDialog, { store, t, close: ctx.close, row });
        }
      });
    }
    module2.exports = {
      SearchPanel,
      FilterPanel,
      CreatePanel,
      MovePanel,
      MergeDialog,
      DeleteDialog,
      RefsPanel,
      openSearch,
      openFilter,
      openCreate,
      openMove,
      openRefs,
      openMerge,
      openDelete,
      createStore: panelsMod.createStore
    };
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

// wb-shared:switch
var require_switch = __commonJS({
  "wb-shared:switch"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Aswitch \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "switch")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 switch\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["switch"];
  }
});

// packages/addons/tags/client/records/styles.cjs
var require_styles = __commonJS({
  "packages/addons/tags/client/records/styles.cjs"(exports2, module2) {
    var CSS = [
      // —— 画布与顶栏 ——
      ".wbg-root{--wbg-line:var(--wb-line,var(--dsw-alias-border-l2,color-mix(in oklab,currentColor 16%,transparent)));--wbg-surface:var(--wb-surface,var(--dsw-alias-bg-layer-1,color-mix(in oklab,currentColor 4%,transparent)));--wbg-card:var(--wb-card,var(--dsw-alias-bg-layer-1,transparent));--wbg-accent:var(--wb-accent,var(--dsw-alias-brand-primary));--wbg-muted:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));--wbg-danger:var(--wb-danger,var(--dsw-alias-state-error-primary));--wbg-ok:var(--wb-ok,var(--dsw-alias-state-success-primary));--wbg-warn:var(--wb-warn,var(--dsw-alias-state-warning-primary));display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:auto;color:inherit;font-size:13px;padding:10px 10px 16px}",
      ".wbg-root *{box-sizing:border-box}",
      ".wbg-head{display:flex;align-items:center;gap:8px;flex:none}",
      ".wbg-head-title{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}",
      ".wbg-head-title h2{margin:0;font-size:16px;font-weight:680;letter-spacing:.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".wbg-sub{font-size:12px;color:var(--wbg-muted);line-height:1.5}",
      ".wbg-grow{flex:1;min-width:0}",
      ".wbg-body{display:flex;flex-direction:column;gap:12px;min-height:0;flex:1}",
      ".wbg-tools{display:flex;align-items:center;gap:8px;flex:none}",
      ".wbg-iconbtn{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;flex:none;border:1px solid transparent;border-radius:10px;background:transparent;color:inherit;cursor:pointer;padding:0}",
      ".wbg-iconbtn:hover{background:color-mix(in oklab,var(--wbg-accent) 10%,transparent);border-color:color-mix(in oklab,var(--wbg-accent) 25%,transparent)}",
      ".wbg-iconbtn:focus-visible{outline:2px solid var(--wbg-accent);outline-offset:1px}",
      ".wbg-iconbtn.bordered{border-color:var(--wbg-line);background:var(--wbg-surface)}",
      ".wbg-iconbtn[aria-pressed=true]{color:var(--wbg-accent);border-color:color-mix(in oklab,var(--wbg-accent) 45%,transparent)}",
      ".wbg-svg{display:block;flex:none}",
      // —— 输入与按钮 ——
      ".wbg-input{border:1px solid var(--wbg-line);background:transparent;color:inherit;border-radius:8px;padding:9px 11px;font-size:16px;outline:none;min-width:0}",
      ".wbg-input:focus-visible{outline:2px solid var(--wbg-accent);outline-offset:1px;border-color:var(--wbg-accent)}",
      ".wbg-btn.wbg-icon-only{padding:0;width:40px;height:40px;justify-content:center}",
      ".wbg-btn.wbg-icon-only .wbg-btn-label{display:none}",
      ".wbg-btn{border:1px solid var(--wbg-line);background:var(--wbg-surface);color:inherit;border-radius:8px;padding:9px 12px;font-size:12.5px;cursor:pointer;white-space:nowrap;line-height:1.3;display:inline-flex;align-items:center;gap:6px;min-height:40px}",
      ".wbg-btn:hover{border-color:var(--wbg-accent)}",
      ".wbg-btn:focus-visible{outline:2px solid var(--wbg-accent);outline-offset:1px}",
      ".wbg-btn.primary{background:var(--wbg-accent);border-color:var(--wbg-accent);color:var(--dsw-alias-label-primary-inverted,#fff);font-weight:600}",
      ".wbg-btn.ghost{background:transparent}",
      ".wbg-btn.danger{color:var(--wbg-danger);border-color:color-mix(in oklab,var(--wbg-danger) 45%,transparent)}",
      ".wbg-btn:disabled{opacity:.5;cursor:not-allowed}",
      ".wbg-btn .wbg-btn-label{white-space:nowrap}",
      // —— 列表骨架/错误/空态 ——
      ".wbg-empty,.wbg-loading{border:1px dashed var(--wbg-line);border-radius:12px;padding:34px 16px;text-align:center;font-size:12.5px;color:var(--wbg-muted);display:flex;flex-direction:column;align-items:center;gap:10px}",
      ".wbg-empty strong{font-size:13.5px;color:inherit;font-weight:600}",
      ".wbg-empty span{line-height:1.6;max-width:36ch}",
      ".wbg-error{border:1px solid color-mix(in oklab,var(--wbg-danger) 40%,transparent);border-radius:10px;padding:12px 14px;color:var(--wbg-danger);font-size:12.5px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}",
      ".wbg-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:820;background:var(--dsw-alias-toast-bg,rgba(20,20,20,.88));color:var(--dsw-alias-toast-label,#fff);border-radius:9px;padding:10px 14px;font-size:12.5px;box-shadow:0 8px 24px rgba(0,0,0,.18);pointer-events:none;max-width:88vw}",
      ".wbg-hint{font-size:11.5px;color:var(--wbg-muted);line-height:1.5}",
      // —— 分组分区 ——
      ".wbg-groups{display:flex;flex-direction:column;gap:10px;min-height:0}",
      ".wbg-gsec{display:flex;flex-direction:column;gap:8px}",
      ".wbg-ghead{display:flex;align-items:center;gap:8px;width:100%;min-height:40px;padding:4px 2px;background:transparent;border:0;color:inherit;cursor:pointer;text-align:left;font-size:12.5px;font-weight:600}",
      ".wbg-ghead:hover{color:var(--wbg-accent)}",
      ".wbg-ghead:focus-visible{outline:2px solid var(--wbg-accent);outline-offset:2px;border-radius:8px}",
      ".wbg-ghead-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbg-ghead-count{font-variant-numeric:tabular-nums;color:var(--wbg-muted);font-weight:500}",
      ".wbg-chev{transition:transform 160ms ease-out;color:var(--wbg-muted)}",
      ".wbg-ghead[aria-expanded=true] .wbg-chev{transform:rotate(90deg)}",
      // —— 卡片（单列/双列）——
      ".wbg-cards{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}",
      ".wbg-list{display:flex;flex-direction:column;gap:6px;min-height:0}",
      ".wbg-listhead{display:flex;align-items:center;gap:10px;font-size:11.5px;color:var(--wbg-muted);padding:0 4px}",
      ".wbg-row{display:flex;align-items:center;gap:10px;border:1px solid var(--wbg-line);border-left:3px solid var(--tag-color);border-radius:10px;padding:10px 12px;background:color-mix(in oklab,var(--tag-color) 7%,var(--wbg-card));min-height:44px}",
      ".wbg-row:hover{background:color-mix(in oklab,var(--tag-color) 11%,var(--wbg-card))}",
      ".wbg-cards.two{grid-template-columns:repeat(2,minmax(0,1fr))}",
      ".wbg-card{display:flex;flex-direction:column;gap:8px;border:1px solid var(--wbg-line);border-left:3px solid var(--tag-color);border-radius:12px;padding:12px;background:color-mix(in oklab,var(--tag-color) 7%,var(--wbg-card))}",
      ".wbg-card:hover{background:color-mix(in oklab,var(--tag-color) 11%,var(--wbg-card))}",
      ".wbg-card-main{display:flex;align-items:center;gap:10px;min-width:0}",
      ".wbg-dot{width:40px;height:40px;flex:none;border:0;background:transparent;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;border-radius:999px}",
      ".wbg-dot::after{content:'';display:block;width:22px;height:22px;border-radius:999px;background:var(--tag-color);box-shadow:inset 0 0 0 2px color-mix(in oklab,currentColor 22%,transparent)}",
      ".wbg-dot:focus-visible{outline:2px solid var(--wbg-accent);outline-offset:1px}",
      ".wbg-name-btn{flex:1;min-width:0;border:0;background:transparent;color:inherit;text-align:left;font-size:15px;font-weight:640;padding:9px 2px;cursor:text;border-radius:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbg-name-btn:focus-visible{outline:2px solid var(--wbg-accent);outline-offset:0}",
      ".wbg-count{border:0;background:transparent;color:var(--wbg-muted);font-size:12px;cursor:pointer;padding:9px 6px;border-radius:8px;white-space:nowrap;font-variant-numeric:tabular-nums;min-height:40px}",
      ".wbg-count:hover{color:var(--wbg-accent)}",
      ".wbg-gbadge{border:1px solid color-mix(in oklab,var(--tag-color) 35%,var(--wbg-line));background:color-mix(in oklab,var(--tag-color) 14%,transparent);color:inherit;border-radius:999px;padding:6px 10px;font-size:11.5px;cursor:pointer;white-space:nowrap;min-height:32px;display:inline-flex;align-items:center;gap:4px}",
      ".wbg-gbadge:hover{border-color:var(--wbg-accent)}",
      ".wbg-gbadge.none{color:var(--wbg-muted);border-style:dashed;background:transparent}",
      ".wbg-name-edit{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}",
      ".wbg-name-edit .wbg-input{width:100%}",
      // —— 就地色板与分组选择 ——
      ".wbg-palette{display:flex;align-items:center;gap:6px;flex-wrap:wrap;border:1px solid var(--wbg-line);border-radius:10px;padding:8px;background:var(--wbg-surface)}",
      ".wbg-swatch{width:40px;height:40px;flex:none;border:1px solid var(--wbg-line);border-radius:999px;background:transparent;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0}",
      ".wbg-swatch::after{content:'';width:22px;height:22px;border-radius:999px;background:var(--swatch-color,var(--wbg-muted))}",
      ".wbg-swatch[aria-pressed=true]{border-color:var(--wbg-accent);box-shadow:inset 0 0 0 2px var(--wbg-accent)}",
      ".wbg-swatch:focus-visible{outline:2px solid var(--wbg-accent);outline-offset:1px}",
      ".wbg-swatch.follow{width:auto;padding:0 10px;font-size:11.5px;color:inherit;gap:6px}",
      ".wbg-swatch.follow::after{display:none}",
      ".wbg-gpick{display:flex;flex-direction:column;gap:8px;border:1px solid var(--wbg-line);border-radius:10px;padding:8px;background:var(--wbg-surface)}",
      ".wbg-gpick-list{display:flex;flex-wrap:wrap;gap:6px}",
      ".wbg-gpick-new{display:flex;gap:8px}",
      ".wbg-gpick-new .wbg-input{flex:1}",
      // —— 引用内联 ——
      ".wbg-refs{display:flex;flex-direction:column;gap:6px;border-top:1px dashed var(--wbg-line);padding-top:8px}",
      ".wbg-ref{display:flex;align-items:center;gap:8px;font-size:12px;min-height:32px;padding:2px 0}",
      ".wbg-ref-type{flex:none;border-radius:6px;padding:2px 7px;font-size:11px;background:color-mix(in oklab,var(--wbg-accent) 12%,transparent);color:inherit}",
      ".wbg-ref-id{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--wbg-muted);font-family:var(--dsw-alias-font-mono,ui-monospace,monospace)}",
      ".wbg-refs-more{align-self:flex-start;border:0;background:transparent;color:var(--wbg-accent);font-size:12px;cursor:pointer;padding:8px 2px;min-height:40px;display:inline-flex;align-items:center;gap:4px}",
      ".wbg-refs-empty{font-size:12px;color:var(--wbg-muted)}",
      // —— 表格（宽档与紧凑档）——
      ".wbg-table{display:flex;flex-direction:column;gap:6px;min-height:0}",
      ".wbg-thead,.wbg-trow{display:grid;grid-template-columns:var(--wbg-cols);align-items:center;gap:10px;padding:8px 10px}",
      ".wbg-thead{font-size:11.5px;color:var(--wbg-muted);padding-top:0}",
      ".wbg-trow{border:1px solid var(--wbg-line);border-left:3px solid var(--tag-color);border-radius:10px;background:color-mix(in oklab,var(--tag-color) 7%,var(--wbg-card));min-height:44px}",
      ".wbg-trow:hover{background:color-mix(in oklab,var(--tag-color) 11%,var(--wbg-card))}",
      ".wbg-c{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbg-c-count{font-variant-numeric:tabular-nums;color:var(--wbg-muted);font-size:12px}",
      ".wbg-check{width:16px;height:16px;accent-color:var(--wbg-accent);flex:none;cursor:pointer}",
      ".wbg-chip{display:inline-flex;align-items:center;max-width:100%;border-radius:999px;padding:4px 10px;font-size:12.5px;font-weight:600;line-height:1.2;color:var(--tag-color);background:color-mix(in oklab,var(--tag-color) 18%,transparent);border:1px solid color-mix(in oklab,var(--tag-color) 35%,transparent);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbg-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbg-rename{width:100%;padding:6px 9px;font-size:12.5px;border-radius:999px;min-height:34px}",
      ".wbg-time{font-size:12px;color:var(--wbg-muted);white-space:nowrap;font-variant-numeric:tabular-nums}",
      ".wbg-ops{display:flex;align-items:center;gap:6px;flex:none}",
      ".wbg-sdot{width:14px;height:14px;border-radius:999px;background:var(--tag-color);flex:none;display:inline-block}",
      // —— 侧栏（760–899）——
      ".wbg-mid{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:12px;align-items:start;min-height:0}",
      ".wbg-side{display:flex;flex-direction:column;gap:8px;border:1px solid var(--wbg-line);border-radius:12px;padding:10px;background:var(--wbg-surface);position:sticky;top:0}",
      ".wbg-side-head{font-size:11.5px;color:var(--wbg-muted);font-weight:600;letter-spacing:.3px}",
      ".wbg-side-item{display:flex;align-items:center;gap:8px;min-height:36px;border:0;background:transparent;color:inherit;cursor:pointer;border-radius:8px;padding:0 6px;font-size:12.5px;text-align:left;width:100%}",
      ".wbg-side-item:hover{background:color-mix(in oklab,var(--wbg-accent) 10%,transparent)}",
      ".wbg-side-item[aria-pressed=true]{background:color-mix(in oklab,var(--wbg-accent) 14%,transparent);color:var(--wbg-accent);font-weight:600}",
      ".wbg-side-item .wbg-grow{text-align:left}",
      ".wbg-side-count{font-variant-numeric:tabular-nums;color:var(--wbg-muted);font-size:11.5px}",
      // —— 底条、创建表单、批量条、分页 ——
      // 底条是主平面唯一常驻操作（新建），滚动时吸在底部，别让用户滑到列表尾巴才找得到。
      ".wbg-bottom{position:sticky;bottom:-16px;z-index:5;display:flex;align-items:center;gap:8px;flex:none;border-top:1px solid var(--wbg-line);padding:10px 0 calc(10px + env(safe-area-inset-bottom,0px));background:var(--dsw-alias-bg-base,var(--wbg-card))}",
      ".wbg-create{display:flex;align-items:center;gap:8px;flex-wrap:wrap;border:1px solid var(--wbg-line);border-radius:10px;padding:10px 12px;background:color-mix(in oklab,var(--wbg-accent) 5%,transparent)}",
      ".wbg-create .wbg-input{flex:1;min-width:160px}",
      ".wbg-formerr{font-size:12px;color:var(--wbg-danger);flex-basis:100%}",
      ".wbg-batch{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;border:1px solid color-mix(in oklab,var(--wbg-accent) 35%,transparent);background:color-mix(in oklab,var(--wbg-accent) 7%,transparent);border-radius:9px;padding:7px 10px}",
      ".wbg-pager{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--wbg-muted);padding-top:2px}",
      ".wbg-loadmore{width:100%;min-height:44px;border:1px solid var(--wbg-line);border-radius:10px;background:transparent;color:inherit;font-size:12.5px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}",
      ".wbg-loadmore:disabled{opacity:.55;cursor:default}",
      // —— 面板内共用 ——
      ".wbg-panel{display:flex;flex-direction:column;gap:12px;padding:4px 14px 16px;min-height:0}",
      ".wbg-panel-title{font-size:13px;font-weight:640}",
      ".wbg-panel-foot{display:flex;gap:8px;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--wbg-line);background:var(--wbg-card)}",
      ".wbg-panel-foot .wbg-btn{flex:1;justify-content:center}",
      ".wbg-field{display:flex;flex-direction:column;gap:6px}",
      ".wbg-field label,.wbg-field .wbg-label{font-size:11.5px;color:var(--wbg-muted)}",
      ".wbg-choice{display:flex;flex-direction:column;gap:6px}",
      ".wbg-choice button{display:flex;align-items:center;gap:10px;min-height:44px;border:1px solid var(--wbg-line);border-radius:10px;background:transparent;color:inherit;font-size:13px;padding:8px 10px;text-align:left;cursor:pointer}",
      ".wbg-choice button[aria-pressed=true]{border-color:var(--wbg-accent);background:color-mix(in oklab,var(--wbg-accent) 10%,transparent)}",
      ".wbg-choice .wbg-grow{text-align:left}",
      ".wbg-panel-search{display:flex;gap:8px;padding:8px 14px 0}",
      ".wbg-panel-search .wbg-input{flex:1}",
      ".wbg-panel-list{display:flex;flex-direction:column;gap:6px;padding:8px 14px 16px;overflow:auto;min-height:0}",
      ".wbg-panel-item{display:flex;align-items:center;gap:10px;min-height:44px;border:1px solid var(--wbg-line);border-radius:10px;background:var(--wbg-card);color:inherit;font-size:13px;padding:8px 10px;cursor:pointer;text-align:left;width:100%}",
      ".wbg-panel-item:hover{border-color:var(--wbg-accent)}",
      ".wbg-panel-item .wbg-grow{text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbg-warn{font-size:12px;line-height:1.6;border:1px solid color-mix(in oklab,var(--wbg-warn) 45%,transparent);background:color-mix(in oklab,var(--wbg-warn) 8%,transparent);color:inherit;border-radius:10px;padding:10px 12px}",
      // 共享骨架屏（lib/skeleton.cjs）的类名：本体与三条占位线。
      ".wbg-skeleton{display:flex;flex-direction:column;gap:12px}",
      ".wbg-grid{display:grid;gap:12px}",
      ".wbg-skeleton-card{display:flex;flex-direction:column;gap:8px;border:1px solid var(--wbg-line);border-radius:12px;padding:12px}",
      ".wbg-sk{display:block;height:12px;border-radius:999px;background:linear-gradient(90deg,var(--wbg-surface),color-mix(in oklab,currentColor 10%,transparent),var(--wbg-surface));background-size:200% 100%;animation:wbg-shimmer 1.2s linear infinite}",
      ".wbg-sk:nth-child(2){width:72%}",
      ".wbg-sk:nth-child(3){width:45%}",
      ".wbg-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}",
      "@keyframes wbg-shimmer{0%{background-position:0 0}100%{background-position:-200% 0}}",
      "@media (prefers-reduced-motion:reduce){.wbg-sk{animation:none}.wbg-chev{transition:none}}",
      // —— 像素细节：只在这里改间距/字号/圆角，不改结构 ——
      ":where([data-wb-lt520]) .wbg-root{padding:8px 8px 12px;gap:10px}",
      ":where([data-wb-lt520]) .wbg-card{padding:10px}",
      ":where([data-wb-lt520]) .wbg-cards{gap:10px}",
      ":where([data-wb-lt760]) .wbg-search{width:100%;max-width:none}",
      ":where([data-wb-lt760]) .wbg-trow{padding:8px 10px}",
      require_date_picker_styles()("wbg"),
      require_switch().styles
    ].join("\n");
    module2.exports = { CSS };
  }
});

// packages/addons/tags/client/records/shell.cjs
var require_shell = __commonJS({
  "packages/addons/tags/client/records/shell.cjs"(exports2, module2) {
    var React2 = require("react");
    var h2 = React2.createElement;
    var injectStyles = require_inject_styles();
    var panelHost = require_panel_host();
    var quickMenu = require_quick_menu();
    var storeMod = require_store2();
    var COPY = require_copy();
    var parts = require_parts();
    var panels = require_panels();
    var icons2 = require_icons2();
    var Icon2 = icons2.Icon;
    var styles = require_styles();
    var STYLE_ID = "wb-addon-tags-records-css";
    function ensureStyles() {
      injectStyles({ id: STYLE_ID, css: styles.CSS, addon: "wb-addon-tags" });
      injectStyles({ id: "wb-addon-tags-panel-css", css: panelHost.styles, addon: "wb-addon-tags" });
    }
    function menuItems(store, t, row) {
      var count = Number(row && row.count || 0);
      return [
        {
          key: "rename",
          label: t.rename,
          icon: h2(Icon2, { name: "pencil", size: 16 }),
          onSelect: function() {
            store.closeMenu();
            store.beginRename(row);
          }
        },
        {
          key: "color",
          label: t.changeColor,
          onSelect: function() {
            store.closeMenu();
            store.openPalette(row);
          }
        },
        {
          key: "group",
          label: t.moveGroup,
          onSelect: function() {
            store.closeMenu();
            panels.openMove(store, t, row);
          }
        },
        {
          key: "refs",
          label: t.references,
          onSelect: function() {
            store.closeMenu();
            panels.openRefs(store, t, row);
          }
        },
        {
          key: "merge",
          label: t.merge,
          onSelect: function() {
            store.closeMenu();
            panels.openMerge(store, t, row);
          }
        },
        {
          key: "delete",
          label: t.del,
          tone: "danger",
          confirm: { text: t.deleteWarn + " " + count + " " + t.refCount, label: t.confirmDel },
          onSelect: function() {
            store.closeMenu();
            store.remove(row);
          }
        }
      ];
    }
    function RecordsScreen(props) {
      ensureStyles();
      var st = storeMod.useRecordsStore(React2, props);
      var t = st.store && st.store.t || COPY.copyFor(props.lang);
      var variant = props.variant || "wide";
      if (!st.ready || !st.store) {
        return h2(
          "div",
          { className: "wbg-root wbg-records-" + variant, "data-wb-records": variant },
          h2("div", { className: "wbg-loading" }, t.loading)
        );
      }
      var store = st.store;
      var Layout = props.layout;
      var ctx = {
        h: h2,
        React: React2,
        store,
        t,
        panels,
        variant,
        onSearch: function() {
          panels.openSearch(store, t);
        },
        onFilter: function() {
          panels.openFilter(store, t);
        },
        onCreate: function() {
          panels.openCreate(store, t);
        },
        onViewAll: function(row) {
          panels.openRefs(store, t, row);
        }
      };
      var searching = !!(store.query || store.group);
      var content = [
        store.error ? h2(parts.ErrorBar, {
          key: "err",
          t,
          error: store.error,
          onRetry: function() {
            store.refresh();
          }
        }) : null,
        !store.loaded ? h2(parts.Skeleton, { key: "sk" }) : null,
        store.loaded && !store.rows.length ? h2(parts.EmptyState, {
          key: "empty",
          t,
          searching,
          onClear: function() {
            store.clearSearch();
            store.setGroup("");
          },
          onCreate: ctx.onCreate
        }) : null,
        store.loaded && store.rows.length ? h2(Layout, { key: "layout", ctx }) : null
      ].filter(Boolean);
      var body = h2(
        "div",
        { className: "wbg-body" },
        h2(parts.TopBar, {
          store,
          t,
          title: props.title,
          searchInline: !!props.searchInline,
          onSearch: ctx.onSearch,
          onFilter: ctx.onFilter,
          onCreate: ctx.onCreate
        }),
        content
      );
      var menu = store.menu ? h2(quickMenu.QuickMenu, {
        h: h2,
        React: React2,
        x: store.menu.rect && store.menu.rect.x,
        y: store.menu.rect && store.menu.rect.y,
        items: menuItems(store, t, store.menu.row),
        onClose: function() {
          store.closeMenu();
        },
        width: 220,
        label: t.more
      }) : null;
      return h2(
        "div",
        { className: "wbg-root wbg-records-" + variant, "data-wb-records": variant },
        h2(panelHost.PanelHost, { h: h2, React: React2, store: store.panels }, body),
        menu,
        h2(parts.Toast, { message: store.toast })
      );
    }
    module2.exports = { RecordsScreen, ensureStyles, menuItems };
  }
});

// packages/addons/tags/client/views/records/wide.cjs
var require_wide2 = __commonJS({
  "packages/addons/tags/client/views/records/wide.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var shell = require_shell();
    var parts = require_parts();
    var copy = require_copy();
    var COLS = "22px minmax(0,1fr) 64px 148px 132px";
    function WideLayout(props) {
      var ctx = props.ctx;
      var store = ctx.store, t = ctx.t;
      var rows = store.rows || [];
      var selState = React2.useState({});
      var sel = selState[0] || {};
      var keys = Object.keys(sel).filter(function(key) {
        return sel[key];
      });
      var allChecked = rows.length > 0 && keys.length === rows.length;
      function toggle(row) {
        var next = Object.assign({}, sel);
        if (next[String(row.id)]) delete next[String(row.id)];
        else next[String(row.id)] = true;
        selState[1](next);
      }
      function toggleAll() {
        if (allChecked) {
          selState[1]({});
          return;
        }
        var next = {};
        rows.forEach(function(row) {
          next[String(row.id)] = true;
        });
        selState[1](next);
      }
      return h2(
        "div",
        { className: "wbg-wide" },
        keys.length ? h2(
          "div",
          { className: "wbg-batch" },
          h2("span", null, t.selected + " " + keys.length),
          h2("button", {
            className: "wbg-btn danger",
            type: "button",
            onClick: function() {
              store.batchRemove(keys.map(Number));
              selState[1]({});
            }
          }, t.confirmBatch),
          h2("button", { className: "wbg-btn ghost", type: "button", onClick: function() {
            selState[1]({});
          } }, t.cancel),
          h2("span", { className: "wbg-hint" }, t.batchHint)
        ) : null,
        h2(
          "div",
          { className: "wbg-listhead", style: { "--wbg-cols": COLS } },
          h2("input", {
            type: "checkbox",
            className: "wbg-check",
            checked: allChecked,
            "aria-label": t.selectAll,
            onChange: toggleAll
          }),
          h2("span", null, t.name),
          h2("span", null, t.references),
          h2("span", null, t.createTime),
          h2("span", null, t.ops)
        ),
        h2(
          "div",
          { className: "wbg-list" },
          rows.map(function(row) {
            var checked = !!sel[String(row.id)];
            return h2(parts.TagTableRow, {
              key: String(row.id),
              store,
              t,
              row,
              columns: COLS,
              showGroup: false,
              showTime: true,
              showColor: false,
              rowClass: "wbg-row",
              selectable: true,
              checked,
              onToggle: function() {
                toggle(row);
              }
            });
          })
        ),
        h2(parts.Pager, {
          store,
          t,
          page: store.page,
          pages: store.pages,
          total: store.total
        })
      );
    }
    function TagsRecordsWide2(props) {
      return h2(shell.RecordsScreen, Object.assign({}, props, {
        variant: "wide",
        layout: WideLayout,
        searchInline: true
      }));
    }
    module2.exports = TagsRecordsWide2;
  }
});

// packages/addons/tags/client/views/records/mid.cjs
var require_mid2 = __commonJS({
  "packages/addons/tags/client/views/records/mid.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var shell = require_shell();
    var parts = require_parts();
    var COLS = "minmax(0,1fr) 22px 88px 64px 120px";
    function SideItem(props) {
      return h2(
        "button",
        {
          className: "wbg-side-item",
          type: "button",
          "aria-pressed": props.active,
          onClick: props.onClick
        },
        h2("span", { className: "wbg-grow" }, props.label),
        props.count === void 0 || props.count === "" || props.count === null ? null : h2("span", { className: "wbg-side-count" }, String(props.count))
      );
    }
    function MidLayout(props) {
      var ctx = props.ctx;
      var store = ctx.store, t = ctx.t;
      var rows = store.rows || [];
      var ungrouped = rows.filter(function(row) {
        return !String(row.group || "");
      }).length;
      var activeGroup = String(store.group || "");
      return h2(
        "div",
        { className: "wbg-mid" },
        h2(
          "div",
          { className: "wbg-table" },
          h2(
            "div",
            { className: "wbg-thead", style: { "--wbg-cols": COLS } },
            h2("span", null, t.name),
            h2("span", null, t.color),
            h2("span", null, t.group),
            h2("span", null, t.references),
            h2("span", null, t.ops)
          ),
          rows.map(function(row) {
            return h2(parts.TagTableRow, {
              key: String(row.id),
              store,
              t,
              row,
              columns: COLS,
              showGroup: true,
              showTime: false,
              rowClass: "wbg-trow"
            });
          })
        ),
        h2(
          "aside",
          { className: "wbg-side", "aria-label": t.filter },
          h2("div", { className: "wbg-side-head" }, t.groups),
          h2(SideItem, {
            label: t.allGroups,
            count: store.total,
            active: activeGroup === "",
            onClick: function() {
              store.setGroup("");
            }
          }),
          (store.groups || []).map(function(item) {
            var name = String(item.name || "");
            return h2(SideItem, {
              key: name,
              label: name || t.ungrouped,
              count: item.count,
              active: activeGroup === name,
              onClick: function() {
                store.setGroup(name);
              }
            });
          }),
          ungrouped ? h2(SideItem, {
            label: t.ungrouped,
            count: ungrouped,
            active: activeGroup === "__none__",
            onClick: function() {
              store.setGroup("__none__");
            }
          }) : null,
          h2("div", { className: "wbg-side-head" }, t.sort),
          h2(SideItem, { label: t.sortUpdated, count: "", active: store.sort === "updated", onClick: function() {
            store.setSort("updated");
          } }),
          h2(SideItem, { label: t.sortName, count: "", active: store.sort === "name", onClick: function() {
            store.setSort("name");
          } }),
          h2(SideItem, { label: t.sortCount, count: "", active: store.sort === "count", onClick: function() {
            store.setSort("count");
          } }),
          h2("div", { className: "wbg-hint" }, t.total + " " + store.total + " " + t.items)
        )
      );
    }
    function TagsRecordsMid2(props) {
      return h2(shell.RecordsScreen, Object.assign({}, props, {
        variant: "mid",
        layout: MidLayout,
        searchInline: false
      }));
    }
    module2.exports = TagsRecordsMid2;
  }
});

// packages/addons/tags/client/views/records/compact.cjs
var require_compact2 = __commonJS({
  "packages/addons/tags/client/views/records/compact.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var shell = require_shell();
    var parts = require_parts();
    function CompactLayout(props) {
      var ctx = props.ctx;
      var store = ctx.store, t = ctx.t;
      return h2(
        "div",
        { className: "wbg-groups" },
        store.sections().map(function(section) {
          return h2(parts.GroupSection, {
            key: section.name || "__none__",
            store,
            t,
            section,
            layout: "two",
            onViewAll: ctx.onViewAll
          });
        }),
        h2(parts.BottomBar, { store, t, onCreate: ctx.onCreate })
      );
    }
    function TagsRecordsCompact2(props) {
      return h2(shell.RecordsScreen, Object.assign({}, props, {
        variant: "compact",
        layout: CompactLayout,
        searchInline: false
      }));
    }
    module2.exports = TagsRecordsCompact2;
  }
});

// packages/addons/tags/client/views/records/narrow.cjs
var require_narrow2 = __commonJS({
  "packages/addons/tags/client/views/records/narrow.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h2 = React2.createElement;
    var shell = require_shell();
    var parts = require_parts();
    function NarrowLayout(props) {
      var ctx = props.ctx;
      var store = ctx.store, t = ctx.t;
      return h2(
        "div",
        { className: "wbg-groups" },
        store.sections().map(function(section) {
          return h2(parts.GroupSection, {
            key: section.name || "__none__",
            store,
            t,
            section,
            layout: "one",
            onViewAll: ctx.onViewAll
          });
        }),
        h2("div", { className: "wbg-hint" }, t.menuHint),
        h2(parts.BottomBar, { store, t, onCreate: ctx.onCreate })
      );
    }
    function TagsRecordsNarrow2(props) {
      return h2(shell.RecordsScreen, Object.assign({}, props, {
        variant: "narrow",
        layout: NarrowLayout,
        searchInline: false
      }));
    }
    module2.exports = TagsRecordsNarrow2;
  }
});

// packages/addons/tags/client/client.src.cjs
var React = require("react");
var h = React.createElement;
var host = typeof window !== "undefined" ? window.__WB_HOST__ : null;
if (!host) throw new Error("[tags] window.__WB_HOST__ \u4E0D\u5B58\u5728");
var icons = require_icons2();
var ICONS = icons.ICONS;
var tabIcon = icons.tabIcon;
var TagsStatsWide = require_wide();
var TagsStatsMid = require_mid();
var TagsStatsCompact = require_compact();
var TagsStatsNarrow = require_narrow();
var TagsRecordsWide = require_wide2();
var TagsRecordsMid = require_mid2();
var TagsRecordsCompact = require_compact2();
var TagsRecordsNarrow = require_narrow2();
host.registerAddon({
  id: "wb-addon-tags",
  version: "1.10.15",
  icon: ICONS.tag,
  views: [
    {
      id: "stats",
      icon: tabIcon("chart"),
      title: { zh: "\u7EDF\u8BA1", en: "Stats" },
      component: TagsStatsWide,
      display: [
        { id: "mid", when: { maxWidth: 899 }, component: TagsStatsMid },
        { id: "compact", when: { maxWidth: 759 }, component: TagsStatsCompact },
        { id: "narrow", when: { maxWidth: 519 }, component: TagsStatsNarrow }
      ]
    },
    {
      id: "tags",
      icon: tabIcon("tags"),
      title: { zh: "\u8BB0\u5F55", en: "Records" },
      component: TagsRecordsWide,
      display: [
        { id: "mid", when: { maxWidth: 899 }, component: TagsRecordsMid },
        { id: "compact", when: { maxWidth: 759 }, component: TagsRecordsCompact },
        { id: "narrow", when: { maxWidth: 519 }, component: TagsRecordsNarrow }
      ]
    }
  ]
});
module.exports = { name: "dsh-workbench-tags", inject: [], apply: function() {
} };
    return module.exports;
  },
});
