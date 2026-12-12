// 由 scripts/build/build-addon-clients.mjs 生成；请修改对应 client/client.src.cjs 后重新构建。
window.__ModuleLoader__ = window.__ModuleLoader__ || { modules: {}, load: function (m) { this.modules[m.id] = m.factory; } };
window.__ModuleLoader__.load({
  id: "dsh-workbench-vault",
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
    module2.exports = function iconLabel(h, Icon2, text, options) {
      var opts = options || {};
      var cls = "wb-icon-label" + (opts.short ? " wb-icon-label-short" : "") + (Icon2 ? "" : " wb-icon-label-fallback");
      return h(
        "span",
        { className: cls, title: typeof text === "string" ? text : void 0 },
        Icon2 ? h(Icon2, { size: 14, strokeWidth: 2, "aria-hidden": true, focusable: false }) : null,
        h("span", { className: "wb-icon-label-text" }, text)
      );
    };
    module2.exports.styles = ".wb-icon-label{display:inline-flex;align-items:center;gap:5px;max-width:100%;vertical-align:middle;text-align:start}.wb-icon-label>svg{flex:none}.wb-icon-label>span{min-width:0;overflow-wrap:anywhere}button .wb-icon-label:not(.wb-icon-label-fallback) .wb-icon-label-text{" + VISUALLY_HIDDEN + "}button .wb-icon-label.wb-icon-label-short .wb-icon-label-text{position:static;width:auto;height:auto;margin:0;overflow:visible;clip-path:none;white-space:normal}";
  }
});

// packages/addons/lib/icons.cjs
var require_icons = __commonJS({
  "packages/addons/lib/icons.cjs"(exports2, module2) {
    "use strict";
    var h = require("react").createElement;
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
        return h(C, attrs);
      }
      var set = { ICONS, Icon: Icon2 };
      set.label = function(name, text, options2) {
        return require_icon_label()(h, function NamedIcon(props) {
          return h(Icon2, Object.assign({ name }, props));
        }, text, options2);
      };
      if (opts.tabIcon) {
        set.tabIcon = function(name) {
          return function TabIcon() {
            return h(Icon2, { name, size: 14 });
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs
var shield_exports = {};
__export(shield_exports, {
  __iconData: () => __iconData,
  default: () => Shield
});
var __iconData, Shield;
var init_shield = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs"() {
    init_createLucideIcon();
    __iconData = {
      name: "shield",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
            key: "oel41y"
          }
        ]
      ]
    };
    __iconData.node;
    Shield = createLucideIcon(__iconData);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
var shield_check_exports = {};
__export(shield_check_exports, {
  __iconData: () => __iconData2,
  default: () => ShieldCheck
});
var __iconData2, ShieldCheck;
var init_shield_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs"() {
    init_createLucideIcon();
    __iconData2 = {
      name: "shield-check",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
            key: "oel41y"
          }
        ],
        ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
      ]
    };
    __iconData2.node;
    ShieldCheck = createLucideIcon(__iconData2);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-off.mjs
var shield_off_exports = {};
__export(shield_off_exports, {
  __iconData: () => __iconData3,
  default: () => ShieldOff
});
var __iconData3, ShieldOff;
var init_shield_off = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-off.mjs"() {
    init_createLucideIcon();
    __iconData3 = {
      name: "shield-off",
      size: 24,
      node: [
        ["path", { d: "m2 2 20 20", key: "1ooewy" }],
        [
          "path",
          {
            d: "M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71",
            key: "1jlk70"
          }
        ],
        [
          "path",
          {
            d: "M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264",
            key: "18rp1v"
          }
        ]
      ]
    };
    __iconData3.node;
    ShieldOff = createLucideIcon(__iconData3);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-plus.mjs
var shield_plus_exports = {};
__export(shield_plus_exports, {
  __iconData: () => __iconData4,
  default: () => ShieldPlus
});
var __iconData4, ShieldPlus;
var init_shield_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-plus.mjs"() {
    init_createLucideIcon();
    __iconData4 = {
      name: "shield-plus",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
            key: "oel41y"
          }
        ],
        ["path", { d: "M9 12h6", key: "1c52cq" }],
        ["path", { d: "M12 9v6", key: "199k2o" }]
      ]
    };
    __iconData4.node;
    ShieldPlus = createLucideIcon(__iconData4);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-exclamation-point.mjs
var __iconData5, ShieldExclamationPoint;
var init_shield_exclamation_point = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-exclamation-point.mjs"() {
    init_createLucideIcon();
    __iconData5 = {
      name: "shield-exclamation-point",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
            key: "oel41y"
          }
        ],
        ["path", { d: "M12 8v4", key: "1got3b" }],
        ["path", { d: "M12 16h.01", key: "1drbdi" }]
      ],
      aliases: ["shield-alert"]
    };
    __iconData5.node;
    ShieldExclamationPoint = createLucideIcon(__iconData5);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-alert.mjs
var shield_alert_exports = {};
__export(shield_alert_exports, {
  default: () => ShieldExclamationPoint
});
var init_shield_alert = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-alert.mjs"() {
    init_shield_exclamation_point();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs
var lock_exports = {};
__export(lock_exports, {
  __iconData: () => __iconData6,
  default: () => Lock
});
var __iconData6, Lock;
var init_lock = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs"() {
    init_createLucideIcon();
    __iconData6 = {
      name: "lock",
      size: 24,
      node: [
        ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
        ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
      ]
    };
    __iconData6.node;
    Lock = createLucideIcon(__iconData6);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock-open.mjs
var lock_open_exports = {};
__export(lock_open_exports, {
  __iconData: () => __iconData7,
  default: () => LockOpen
});
var __iconData7, LockOpen;
var init_lock_open = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock-open.mjs"() {
    init_createLucideIcon();
    __iconData7 = {
      name: "lock-open",
      size: 24,
      node: [
        ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
        ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
      ],
      aliases: ["unlock"]
    };
    __iconData7.node;
    LockOpen = createLucideIcon(__iconData7);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock-keyhole.mjs
var lock_keyhole_exports = {};
__export(lock_keyhole_exports, {
  __iconData: () => __iconData8,
  default: () => LockKeyhole
});
var __iconData8, LockKeyhole;
var init_lock_keyhole = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock-keyhole.mjs"() {
    init_createLucideIcon();
    __iconData8 = {
      name: "lock-keyhole",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
        ["rect", { x: "3", y: "10", width: "18", height: "12", rx: "2", key: "6s8ecr" }],
        ["path", { d: "M7 10V7a5 5 0 0 1 10 0v3", key: "1pqi11" }]
      ]
    };
    __iconData8.node;
    LockKeyhole = createLucideIcon(__iconData8);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key-round.mjs
var key_round_exports = {};
__export(key_round_exports, {
  __iconData: () => __iconData9,
  default: () => KeyRound
});
var __iconData9, KeyRound;
var init_key_round = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key-round.mjs"() {
    init_createLucideIcon();
    __iconData9 = {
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
    __iconData9.node;
    KeyRound = createLucideIcon(__iconData9);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key-square.mjs
var key_square_exports = {};
__export(key_square_exports, {
  __iconData: () => __iconData10,
  default: () => KeySquare
});
var __iconData10, KeySquare;
var init_key_square = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key-square.mjs"() {
    init_createLucideIcon();
    __iconData10 = {
      name: "key-square",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z",
            key: "165ttr"
          }
        ],
        ["path", { d: "m14 7 3 3", key: "1r5n42" }],
        [
          "path",
          {
            d: "m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814",
            key: "1ubxi2"
          }
        ]
      ]
    };
    __iconData10.node;
    KeySquare = createLucideIcon(__iconData10);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-key.mjs
var book_key_exports = {};
__export(book_key_exports, {
  __iconData: () => __iconData11,
  default: () => BookKey
});
var __iconData11, BookKey;
var init_book_key = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-key.mjs"() {
    init_createLucideIcon();
    __iconData11 = {
      name: "book-key",
      size: 24,
      node: [
        ["path", { d: "M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15", key: "4azifu" }],
        ["path", { d: "M17 2v6", key: "qgmh37" }],
        ["path", { d: "M17 4h2", key: "13vrzo" }],
        ["path", { d: "M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20", key: "192hzx" }],
        ["circle", { cx: "17", cy: "10", r: "2", key: "y0i25j" }]
      ]
    };
    __iconData11.node;
    BookKey = createLucideIcon(__iconData11);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/hash.mjs
var hash_exports = {};
__export(hash_exports, {
  __iconData: () => __iconData12,
  default: () => Hash
});
var __iconData12, Hash;
var init_hash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/hash.mjs"() {
    init_createLucideIcon();
    __iconData12 = {
      name: "hash",
      size: 24,
      node: [
        ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
        ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
        ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
        ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
      ]
    };
    __iconData12.node;
    Hash = createLucideIcon(__iconData12);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user-round.mjs
var user_round_exports = {};
__export(user_round_exports, {
  __iconData: () => __iconData13,
  default: () => UserRound
});
var __iconData13, UserRound;
var init_user_round = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user-round.mjs"() {
    init_createLucideIcon();
    __iconData13 = {
      name: "user-round",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
        ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
      ],
      aliases: ["user-2"]
    };
    __iconData13.node;
    UserRound = createLucideIcon(__iconData13);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
var smartphone_exports = {};
__export(smartphone_exports, {
  __iconData: () => __iconData14,
  default: () => Smartphone
});
var __iconData14, Smartphone;
var init_smartphone = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs"() {
    init_createLucideIcon();
    __iconData14 = {
      name: "smartphone",
      size: 24,
      node: [
        ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
        ["path", { d: "M12 18h.01", key: "mhygvu" }]
      ]
    };
    __iconData14.node;
    Smartphone = createLucideIcon(__iconData14);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/id-card.mjs
var id_card_exports = {};
__export(id_card_exports, {
  __iconData: () => __iconData15,
  default: () => IdCard
});
var __iconData15, IdCard;
var init_id_card = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/id-card.mjs"() {
    init_createLucideIcon();
    __iconData15 = {
      name: "id-card",
      size: 24,
      node: [
        ["path", { d: "M13 19a4 4 0 00-8 0", key: "cugzd5" }],
        ["path", { d: "M16 10h2", key: "8sgtl7" }],
        ["path", { d: "M16 14h2", key: "epxaof" }],
        ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
        ["rect", { x: "2", y: "5", width: "20", height: "14", rx: "2", key: "qneu4z" }]
      ]
    };
    __iconData15.node;
    IdCard = createLucideIcon(__iconData15);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ticket.mjs
var ticket_exports = {};
__export(ticket_exports, {
  __iconData: () => __iconData16,
  default: () => Ticket
});
var __iconData16, Ticket;
var init_ticket = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ticket.mjs"() {
    init_createLucideIcon();
    __iconData16 = {
      name: "ticket",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
            key: "qn84l0"
          }
        ],
        ["path", { d: "M13 5v2", key: "dyzc3o" }],
        ["path", { d: "M13 17v2", key: "1ont0d" }],
        ["path", { d: "M13 11v2", key: "1wjjxi" }]
      ]
    };
    __iconData16.node;
    Ticket = createLucideIcon(__iconData16);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tag.mjs
var tag_exports = {};
__export(tag_exports, {
  __iconData: () => __iconData17,
  default: () => Tag
});
var __iconData17, Tag;
var init_tag = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tag.mjs"() {
    init_createLucideIcon();
    __iconData17 = {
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
    __iconData17.node;
    Tag = createLucideIcon(__iconData17);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/text-align-start.mjs
var __iconData18, TextAlignStart;
var init_text_align_start = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/text-align-start.mjs"() {
    init_createLucideIcon();
    __iconData18 = {
      name: "text-align-start",
      size: 24,
      node: [
        ["path", { d: "M21 5H3", key: "1fi0y6" }],
        ["path", { d: "M15 12H3", key: "6jk70r" }],
        ["path", { d: "M17 19H3", key: "z6ezky" }]
      ],
      aliases: ["text", "align-left"]
    };
    __iconData18.node;
    TextAlignStart = createLucideIcon(__iconData18);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/align-left.mjs
var align_left_exports = {};
__export(align_left_exports, {
  default: () => TextAlignStart
});
var init_align_left = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/align-left.mjs"() {
    init_text_align_start();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs
var database_exports = {};
__export(database_exports, {
  __iconData: () => __iconData19,
  default: () => Database
});
var __iconData19, Database;
var init_database = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs"() {
    init_createLucideIcon();
    __iconData19 = {
      name: "database",
      size: 24,
      node: [
        ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
        ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
        ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
      ]
    };
    __iconData19.node;
    Database = createLucideIcon(__iconData19);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder.mjs
var folder_exports = {};
__export(folder_exports, {
  __iconData: () => __iconData20,
  default: () => Folder
});
var __iconData20, Folder;
var init_folder = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder.mjs"() {
    init_createLucideIcon();
    __iconData20 = {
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
    __iconData20.node;
    Folder = createLucideIcon(__iconData20);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder-tree.mjs
var folder_tree_exports = {};
__export(folder_tree_exports, {
  __iconData: () => __iconData21,
  default: () => FolderTree
});
var __iconData21, FolderTree;
var init_folder_tree = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder-tree.mjs"() {
    init_createLucideIcon();
    __iconData21 = {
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
    __iconData21.node;
    FolderTree = createLucideIcon(__iconData21);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
var layers_exports = {};
__export(layers_exports, {
  __iconData: () => __iconData22,
  default: () => Layers
});
var __iconData22, Layers;
var init_layers = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs"() {
    init_createLucideIcon();
    __iconData22 = {
      name: "layers",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
            key: "zw3jo"
          }
        ],
        [
          "path",
          {
            d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
            key: "1wduqc"
          }
        ],
        [
          "path",
          {
            d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
            key: "kqbvx6"
          }
        ]
      ],
      aliases: ["layers-3"]
    };
    __iconData22.node;
    Layers = createLucideIcon(__iconData22);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs
var list_exports = {};
__export(list_exports, {
  __iconData: () => __iconData23,
  default: () => List
});
var __iconData23, List;
var init_list = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs"() {
    init_createLucideIcon();
    __iconData23 = {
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
    __iconData23.node;
    List = createLucideIcon(__iconData23);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/link-2.mjs
var link_2_exports = {};
__export(link_2_exports, {
  __iconData: () => __iconData24,
  default: () => Link2
});
var __iconData24, Link2;
var init_link_2 = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/link-2.mjs"() {
    init_createLucideIcon();
    __iconData24 = {
      name: "link-2",
      size: 24,
      node: [
        ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
        ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
        ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
      ]
    };
    __iconData24.node;
    Link2 = createLucideIcon(__iconData24);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs
var eye_exports = {};
__export(eye_exports, {
  __iconData: () => __iconData25,
  default: () => Eye
});
var __iconData25, Eye;
var init_eye = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs"() {
    init_createLucideIcon();
    __iconData25 = {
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
    __iconData25.node;
    Eye = createLucideIcon(__iconData25);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs
var pencil_exports = {};
__export(pencil_exports, {
  __iconData: () => __iconData26,
  default: () => Pencil
});
var __iconData26, Pencil;
var init_pencil = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs"() {
    init_createLucideIcon();
    __iconData26 = {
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
    __iconData26.node;
    Pencil = createLucideIcon(__iconData26);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs
var plus_exports = {};
__export(plus_exports, {
  __iconData: () => __iconData27,
  default: () => Plus
});
var __iconData27, Plus;
var init_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs"() {
    init_createLucideIcon();
    __iconData27 = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }]
      ]
    };
    __iconData27.node;
    Plus = createLucideIcon(__iconData27);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
var refresh_cw_exports = {};
__export(refresh_cw_exports, {
  __iconData: () => __iconData28,
  default: () => RefreshCw
});
var __iconData28, RefreshCw;
var init_refresh_cw = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs"() {
    init_createLucideIcon();
    __iconData28 = {
      name: "refresh-cw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }]
      ]
    };
    __iconData28.node;
    RefreshCw = createLucideIcon(__iconData28);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData29, Trash;
var init_trash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs"() {
    init_createLucideIcon();
    __iconData29 = {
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
    __iconData29.node;
    Trash = createLucideIcon(__iconData29);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
var x_exports = {};
__export(x_exports, {
  __iconData: () => __iconData30,
  default: () => X
});
var __iconData30, X;
var init_x = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs"() {
    init_createLucideIcon();
    __iconData30 = {
      name: "x",
      size: 24,
      node: [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
      ]
    };
    __iconData30.node;
    X = createLucideIcon(__iconData30);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
var search_exports = {};
__export(search_exports, {
  __iconData: () => __iconData31,
  default: () => Search
});
var __iconData31, Search;
var init_search = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs"() {
    init_createLucideIcon();
    __iconData31 = {
      name: "search",
      size: 24,
      node: [
        ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
        ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
      ]
    };
    __iconData31.node;
    Search = createLucideIcon(__iconData31);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs
var sliders_horizontal_exports = {};
__export(sliders_horizontal_exports, {
  __iconData: () => __iconData32,
  default: () => SlidersHorizontal
});
var __iconData32, SlidersHorizontal;
var init_sliders_horizontal = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs"() {
    init_createLucideIcon();
    __iconData32 = {
      name: "sliders-horizontal",
      size: 24,
      node: [
        ["path", { d: "M10 5H3", key: "1qgfaw" }],
        ["path", { d: "M12 19H3", key: "yhmn1j" }],
        ["path", { d: "M14 3v4", key: "1sua03" }],
        ["path", { d: "M16 17v4", key: "1q0r14" }],
        ["path", { d: "M21 12h-9", key: "1o4lsq" }],
        ["path", { d: "M21 19h-5", key: "1rlt1p" }],
        ["path", { d: "M21 5h-7", key: "1oszz2" }],
        ["path", { d: "M8 10v4", key: "tgpxqk" }],
        ["path", { d: "M8 12H3", key: "a7s4jb" }]
      ]
    };
    __iconData32.node;
    SlidersHorizontal = createLucideIcon(__iconData32);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
var info_exports = {};
__export(info_exports, {
  __iconData: () => __iconData33,
  default: () => Info
});
var __iconData33, Info;
var init_info = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs"() {
    init_createLucideIcon();
    __iconData33 = {
      name: "info",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 16v-4", key: "1dtifu" }],
        ["path", { d: "M12 8h.01", key: "e9boi3" }]
      ]
    };
    __iconData33.node;
    Info = createLucideIcon(__iconData33);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
var circle_check_exports = {};
__export(circle_check_exports, {
  __iconData: () => __iconData34,
  default: () => CircleCheck
});
var __iconData34, CircleCheck;
var init_circle_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs"() {
    init_createLucideIcon();
    __iconData34 = {
      name: "circle-check",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
      ],
      aliases: ["check-circle-2"]
    };
    __iconData34.node;
    CircleCheck = createLucideIcon(__iconData34);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
var __iconData35, TriangleExclamationPoint;
var init_triangle_exclamation_point = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs"() {
    init_createLucideIcon();
    __iconData35 = {
      name: "triangle-exclamation-point",
      size: 24,
      node: [
        [
          "path",
          {
            d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
            key: "wmoenq"
          }
        ],
        ["path", { d: "M12 9v4", key: "juzpu7" }],
        ["path", { d: "M12 17h.01", key: "p32p05" }]
      ],
      aliases: ["alert-triangle", "triangle-alert"]
    };
    __iconData35.node;
    TriangleExclamationPoint = createLucideIcon(__iconData35);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-alert.mjs
var triangle_alert_exports = {};
__export(triangle_alert_exports, {
  default: () => TriangleExclamationPoint
});
var init_triangle_alert = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-alert.mjs"() {
    init_triangle_exclamation_point();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
var __iconData36, CircleExclamationPoint;
var init_circle_exclamation_point = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs"() {
    init_createLucideIcon();
    __iconData36 = {
      name: "circle-exclamation-point",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
        ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
      ],
      aliases: ["alert-circle", "circle-alert"]
    };
    __iconData36.node;
    CircleExclamationPoint = createLucideIcon(__iconData36);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-alert.mjs
var circle_alert_exports = {};
__export(circle_alert_exports, {
  default: () => CircleExclamationPoint
});
var init_circle_alert = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-alert.mjs"() {
    init_circle_exclamation_point();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw-clock.mjs
var __iconData37, RotateCcwClock;
var init_rotate_ccw_clock = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw-clock.mjs"() {
    init_createLucideIcon();
    __iconData37 = {
      name: "rotate-ccw-clock",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
        ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
        ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
      ],
      aliases: ["history"]
    };
    __iconData37.node;
    RotateCcwClock = createLucideIcon(__iconData37);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/history.mjs
var history_exports = {};
__export(history_exports, {
  default: () => RotateCcwClock
});
var init_history = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/history.mjs"() {
    init_rotate_ccw_clock();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var arrow_left_exports = {};
__export(arrow_left_exports, {
  __iconData: () => __iconData38,
  default: () => ArrowLeft
});
var __iconData38, ArrowLeft;
var init_arrow_left = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs"() {
    init_createLucideIcon();
    __iconData38 = {
      name: "arrow-left",
      size: 24,
      node: [
        ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
        ["path", { d: "M19 12H5", key: "x3x0zl" }]
      ]
    };
    __iconData38.node;
    ArrowLeft = createLucideIcon(__iconData38);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs
var __iconData39, Ellipsis;
var init_ellipsis = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs"() {
    init_createLucideIcon();
    __iconData39 = {
      name: "ellipsis",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
        ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
        ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
      ],
      aliases: ["more-horizontal"]
    };
    __iconData39.node;
    Ellipsis = createLucideIcon(__iconData39);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs
var copy_exports = {};
__export(copy_exports, {
  __iconData: () => __iconData40,
  default: () => Copy
});
var __iconData40, Copy;
var init_copy = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs"() {
    init_createLucideIcon();
    __iconData40 = {
      name: "copy",
      size: 24,
      node: [
        ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
        ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
      ]
    };
    __iconData40.node;
    Copy = createLucideIcon(__iconData40);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
var check_exports = {};
__export(check_exports, {
  __iconData: () => __iconData41,
  default: () => Check
});
var __iconData41, Check;
var init_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs"() {
    init_createLucideIcon();
    __iconData41 = {
      name: "check",
      size: 24,
      node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
    };
    __iconData41.node;
    Check = createLucideIcon(__iconData41);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wand-sparkles.mjs
var wand_sparkles_exports = {};
__export(wand_sparkles_exports, {
  __iconData: () => __iconData42,
  default: () => WandSparkles
});
var __iconData42, WandSparkles;
var init_wand_sparkles = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wand-sparkles.mjs"() {
    init_createLucideIcon();
    __iconData42 = {
      name: "wand-sparkles",
      size: 24,
      node: [
        [
          "path",
          {
            d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",
            key: "ul74o6"
          }
        ],
        ["path", { d: "m14 7 3 3", key: "1r5n42" }],
        ["path", { d: "M5 6v4", key: "ilb8ba" }],
        ["path", { d: "M19 14v4", key: "blhpug" }],
        ["path", { d: "M10 2v2", key: "7u0qdc" }],
        ["path", { d: "M7 8H3", key: "zfb6yr" }],
        ["path", { d: "M21 16h-4", key: "1cnmox" }],
        ["path", { d: "M11 3H9", key: "1obp7u" }]
      ],
      aliases: ["wand-2"]
    };
    __iconData42.node;
    WandSparkles = createLucideIcon(__iconData42);
  }
});

// packages/addons/vault/client/ui/icons.cjs
var require_icons2 = __commonJS({
  "packages/addons/vault/client/ui/icons.cjs"(exports2, module2) {
    "use strict";
    var icons = require_icons();
    var SIZES = { inline: 14, card: 16, section: 20, empty: 28 };
    function sizeOf(props) {
      var size = props.size;
      if (typeof size === "number") return size;
      return SIZES[size] || SIZES.inline;
    }
    var set = icons.create(
      "wbv",
      {
        // 状态与保险箱
        "shield": (init_shield(), __toCommonJS(shield_exports)).default,
        "shield-check": (init_shield_check(), __toCommonJS(shield_check_exports)).default,
        "shield-off": (init_shield_off(), __toCommonJS(shield_off_exports)).default,
        "shield-plus": (init_shield_plus(), __toCommonJS(shield_plus_exports)).default,
        "shield-alert": (init_shield_alert(), __toCommonJS(shield_alert_exports)).default,
        "lock": (init_lock(), __toCommonJS(lock_exports)).default,
        "lock-open": (init_lock_open(), __toCommonJS(lock_open_exports)).default,
        "lock-keyhole": (init_lock_keyhole(), __toCommonJS(lock_keyhole_exports)).default,
        "key-round": (init_key_round(), __toCommonJS(key_round_exports)).default,
        "key-square": (init_key_square(), __toCommonJS(key_square_exports)).default,
        "book-key": (init_book_key(), __toCommonJS(book_key_exports)).default,
        "hash": (init_hash(), __toCommonJS(hash_exports)).default,
        // 凭据类型（kinds.cjs 的八类一图）
        "user-round": (init_user_round(), __toCommonJS(user_round_exports)).default,
        "smartphone": (init_smartphone(), __toCommonJS(smartphone_exports)).default,
        "id-card": (init_id_card(), __toCommonJS(id_card_exports)).default,
        "ticket": (init_ticket(), __toCommonJS(ticket_exports)).default,
        "tag": (init_tag(), __toCommonJS(tag_exports)).default,
        "align-left": (init_align_left(), __toCommonJS(align_left_exports)).default,
        // 容器与集合
        "database": (init_database(), __toCommonJS(database_exports)).default,
        "folder": (init_folder(), __toCommonJS(folder_exports)).default,
        "folder-tree": (init_folder_tree(), __toCommonJS(folder_tree_exports)).default,
        "layers": (init_layers(), __toCommonJS(layers_exports)).default,
        "list": (init_list(), __toCommonJS(list_exports)).default,
        "link-2": (init_link_2(), __toCommonJS(link_2_exports)).default,
        // 操作
        "eye": (init_eye(), __toCommonJS(eye_exports)).default,
        "pencil": (init_pencil(), __toCommonJS(pencil_exports)).default,
        "plus": (init_plus(), __toCommonJS(plus_exports)).default,
        "refresh-cw": (init_refresh_cw(), __toCommonJS(refresh_cw_exports)).default,
        "trash-2": (init_trash_2(), __toCommonJS(trash_2_exports)).default,
        "x": (init_x(), __toCommonJS(x_exports)).default,
        "search": (init_search(), __toCommonJS(search_exports)).default,
        "sliders-horizontal": (init_sliders_horizontal(), __toCommonJS(sliders_horizontal_exports)).default,
        // 瞬时状态与提示条四态
        "info": (init_info(), __toCommonJS(info_exports)).default,
        "circle-check": (init_circle_check(), __toCommonJS(circle_check_exports)).default,
        "triangle-alert": (init_triangle_alert(), __toCommonJS(triangle_alert_exports)).default,
        "circle-alert": (init_circle_alert(), __toCommonJS(circle_alert_exports)).default,
        "history": (init_history(), __toCommonJS(history_exports)).default,
        "arrow-left": (init_arrow_left(), __toCommonJS(arrow_left_exports)).default,
        "more-horizontal": (init_more_horizontal(), __toCommonJS(more_horizontal_exports)).default,
        "copy": (init_copy(), __toCommonJS(copy_exports)).default,
        "check": (init_check(), __toCommonJS(check_exports)).default,
        "wand-sparkles": (init_wand_sparkles(), __toCommonJS(wand_sparkles_exports)).default
      },
      { fallback: "shield", sizeOf, classNameAppend: true }
    );
    module2.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label, SIZES };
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

// wb-shared:vault-lock
var require_vault_lock = __commonJS({
  "wb-shared:vault-lock"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Avault-lock \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "vault-lock")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 vault-lock\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["vault-lock"];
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

// wb-shared:icon-label
var require_icon_label2 = __commonJS({
  "wb-shared:icon-label"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Aicon-label \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "icon-label")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 icon-label\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["icon-label"];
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
var chevron_right_exports = {};
__export(chevron_right_exports, {
  __iconData: () => __iconData43,
  default: () => ChevronRight
});
var __iconData43, ChevronRight;
var init_chevron_right = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs"() {
    init_createLucideIcon();
    __iconData43 = {
      name: "chevron-right",
      size: 24,
      node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
    };
    __iconData43.node;
    ChevronRight = createLucideIcon(__iconData43);
  }
});

// packages/addons/lib/disclosure-styles.cjs
var require_disclosure_styles = __commonJS({
  "packages/addons/lib/disclosure-styles.cjs"(exports2, module2) {
    "use strict";
    module2.exports = [
      ".wb-disc{min-width:0;border:0;padding:0;margin:0}",
      // 原生 details/summary 保留键盘与无障碍语义，这里只接管观感：去掉默认三角并铺满整行。
      ".wb-disc>summary{display:flex;align-items:center;gap:6px;cursor:pointer;font-size:12.5px;font-weight:600;line-height:1.6;color:inherit;user-select:none;list-style:none;padding:2px 8px 2px 2px;margin:-2px -8px -2px -2px;border-radius:7px}",
      ".wb-disc>summary::-webkit-details-marker{display:none}",
      '.wb-disc>summary::marker{content:""}',
      ".wb-disc>summary:hover{background:color-mix(in oklab,currentColor 6%,transparent)}",
      ".wb-disc>summary:focus-visible{outline:2px solid var(--wb-accent,var(--dsw-alias-brand-primary,Highlight));outline-offset:2px}",
      ".wb-disc-chev{flex:0 0 auto;width:14px;height:14px;transition:transform 160ms ease}",
      ".wb-disc[open]>summary .wb-disc-chev{transform:rotate(90deg)}",
      ".wb-disc-title{min-width:0;overflow-wrap:anywhere}",
      ".wb-disc-meta{font-weight:400;font-size:12px;color:var(--wb-muted,var(--dsw-alias-label-tertiary,GrayText))}",
      // 说明较长时改成两行：标题独占一行，口径说明落在标题下方并与标题左对齐。
      // 只在调用方显式传 stacked 时生效，别的折叠面板仍是一行紧凑头。
      '.wb-disc-stacked>summary{display:grid;grid-template-columns:14px minmax(0,1fr);grid-template-areas:"chev title" ". meta";column-gap:6px;row-gap:2px;align-items:center}',
      ".wb-disc-stacked .wb-disc-chev{grid-area:chev}",
      ".wb-disc-stacked .wb-disc-title{grid-area:title}",
      ".wb-disc-stacked .wb-disc-meta{grid-area:meta;line-height:1.5;overflow-wrap:anywhere}",
      ".wb-disc-body{margin-top:8px;min-width:0;animation:wb-disc-in 160ms ease}",
      "@keyframes wb-disc-in{from{opacity:0;transform:translateY(-2px)}to{opacity:1;transform:none}}",
      "@media(prefers-reduced-motion:reduce){.wb-disc-chev{transition:none}.wb-disc-body{animation:none}}"
    ].join("\n");
  }
});

// packages/addons/lib/disclosure.cjs
var require_disclosure = __commonJS({
  "packages/addons/lib/disclosure.cjs"(exports2, module2) {
    "use strict";
    var ChevronRight2 = (init_chevron_right(), __toCommonJS(chevron_right_exports)).default;
    function createDisclosure(React) {
      var h = React.createElement;
      function Disclosure(props) {
        var cls = "wb-disc" + (props.stacked ? " wb-disc-stacked" : "") + (props.className ? " " + props.className : "");
        var attrs = Object.assign({ className: cls }, props.attrs || {});
        if (props.open !== void 0) attrs.open = !!props.open;
        else if (props.defaultOpen !== void 0) attrs.open = !!props.defaultOpen;
        if (props.onToggle) attrs.onToggle = props.onToggle;
        return h(
          "details",
          attrs,
          h(
            "summary",
            null,
            h(ChevronRight2, { className: "wb-disc-chev", "aria-hidden": true, focusable: false }),
            h("span", { className: "wb-disc-title" }, props.title),
            props.meta != null && props.meta !== "" ? h("span", { className: "wb-disc-meta" }, props.meta) : null
          ),
          h("div", { className: "wb-disc-body" }, props.children)
        );
      }
      return { Disclosure, css: require_disclosure_styles() };
    }
    module2.exports = { createDisclosure, css: require_disclosure_styles() };
  }
});

// packages/addons/lib/section-fold.cjs
var require_section_fold = __commonJS({
  "packages/addons/lib/section-fold.cjs"(exports2, module2) {
    "use strict";
    var disclosure = require_disclosure();
    var KEY_PREFIX = "wb-fold:";
    var FOLD_STYLES = [
      // 折叠头右侧那一簇：摘要（可选）+ 计数徽标。flex 是为了让摘要在窄屏上省略而不是换行。
      ".wbfold-meta{display:flex;align-items:center;gap:6px;min-width:0}",
      // 收起态的摘要：只说「里面大概有什么」，超宽截断，字号与计数一致（12px 口径）。
      ".wbfold-hint{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;color:var(--wb-muted)}",
      // 计数徽标：折叠头右侧的小胶囊，比裸文字更像「数量」而不是「备注」。
      ".wbfold-count{flex:none;min-width:18px;padding:0 5px;border-radius:999px;border:1px solid var(--wb-line);background:var(--wb-surface);color:var(--wb-muted);font-size:11px;line-height:1.6;text-align:center;font-variant-numeric:tabular-nums}",
      // 折叠区分段之间的呼吸位：不做分割线，靠间距分层（分割线会和卡片边框打架）。
      ".wbfold{min-width:0}",
      ".wbfold+.wbfold{margin-top:2px}"
    ].join("\n");
    function foldKey(id, scope) {
      var tail = String(id === void 0 || id === null ? "section" : id);
      return KEY_PREFIX + (scope ? String(scope) + ":" : "") + tail;
    }
    function readFold(key, storage) {
      try {
        var box = storage || (typeof localStorage !== "undefined" ? localStorage : null);
        if (!box || !key) return null;
        var raw = box.getItem(key);
        if (raw === null || raw === void 0) return null;
        if (raw === "1" || raw === "true") return true;
        if (raw === "0" || raw === "false") return false;
        return null;
      } catch (error) {
        return null;
      }
    }
    function writeFold(key, open, storage) {
      try {
        var box = storage || (typeof localStorage !== "undefined" ? localStorage : null);
        if (!box || !key) return false;
        box.setItem(key, open ? "1" : "0");
        return true;
      } catch (error) {
        return false;
      }
    }
    function defaultOpenFor(input) {
      var opts = input || {};
      if (typeof opts.defaultOpen === "boolean") return opts.defaultOpen;
      var strategy = opts.strategy || "first";
      if (strategy === "always" || strategy === "all") return true;
      if (strategy === "never" || strategy === "none") return false;
      return Number(opts.index) === 0;
    }
    function createSectionFold(React) {
      var h = React.createElement;
      var D = disclosure.createDisclosure(React);
      function SectionFold(props) {
        var key = props.storageKey ? foldKey(props.id, props.storageKey) : null;
        var stored = key ? readFold(key) : null;
        var open = stored === null ? defaultOpenFor({ defaultOpen: props.defaultOpen, strategy: props.strategy, index: props.index }) : stored;
        var meta;
        if (props.count === void 0 || props.count === null) meta = props.meta;
        else {
          meta = h("span", { className: "wbfold-meta" }, [
            props.hint ? h("span", { className: "wbfold-hint", key: "hint", title: typeof props.hint === "string" ? props.hint : void 0 }, props.hint) : null,
            h("span", { className: "wbfold-count", key: "count", "aria-label": (props.countLabel || "\u6761\u6570") + " " + props.count }, String(props.count))
          ]);
        }
        return h(D.Disclosure, {
          className: ("wbfold " + (props.className || "")).trim(),
          title: props.title,
          meta,
          attrs: { "data-wb-fold": String(props.id || "") },
          // 受控时直接把 open 交出去；否则用 defaultOpen 保留原生开合行为。
          open: props.open,
          defaultOpen: props.open === void 0 ? open : void 0,
          onToggle: function(event) {
            var next = !!(event && event.currentTarget && event.currentTarget.open);
            if (key && props.open === void 0) writeFold(key, next);
            if (typeof props.onToggle === "function") props.onToggle(next, props.id);
          }
        }, props.children);
      }
      return { SectionFold, css: disclosure.css.concat(FOLD_STYLES) };
    }
    module2.exports = {
      KEY_PREFIX,
      foldKey,
      readFold,
      writeFold,
      defaultOpenFor,
      createSectionFold,
      css: require_disclosure_styles().concat(FOLD_STYLES)
    };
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

// packages/addons/vault/client/ui/styles.cjs
var require_styles = __commonJS({
  "packages/addons/vault/client/ui/styles.cjs"(exports2, module2) {
    "use strict";
    module2.exports = [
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
      ".wbv-sec-single{min-width:0}"
    ].concat(require_stepper().styles, require_staged_dialog().styles).concat(require_vault_lock().create({ prefix: "wbv" }).styles()).concat(require_filter_checklist_styles(), require_list_pager().styles).concat(require_client_base_styles().secretFieldStyles, require_icon_label2().styles, require_switch().styles, require_panel_host().styles, require_section_fold().css, require_sticky_bar().styles, require_quick_menu().styles);
  }
});

// packages/addons/lib/view-props.cjs
var require_view_props = __commonJS({
  "packages/addons/lib/view-props.cjs"(exports2, module2) {
    "use strict";
    var LANG_FALLBACK = "zh";
    function normalizeLang(lang) {
      return lang === "en" ? "en" : LANG_FALLBACK;
    }
    module2.exports = function createWithProps(h, React, Slot) {
      if (typeof h !== "function") throw new TypeError("view-props: h \u5FC5\u987B\u662F\u51FD\u6570\uFF0C\u6CE8\u518C\u58F3\u5E94\u4F20\u5404\u81EA\u7684 h");
      return function withProps(Inner, title) {
        if (typeof Inner !== "function") throw new TypeError("view-props: Inner \u5FC5\u987B\u662F\u7EC4\u4EF6\u51FD\u6570");
        function Wrapped(props) {
          var p = props || {};
          var next = Object.assign({}, p, {
            h,
            React,
            title,
            lang: normalizeLang(p.lang)
          });
          if (typeof Slot === "function") next.Slot = Slot;
          return h(Inner, next);
        }
        Wrapped.displayName = "wbViewProps(" + (Inner.displayName || Inner.name || "View") + ")";
        return Wrapped;
      };
    };
    module2.exports.normalizeLang = normalizeLang;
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

// wb-shared:client-common
var require_client_common = __commonJS({
  "wb-shared:client-common"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Aclient-common \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "client-common")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 client-common\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["client-common"];
  }
});

// packages/addons/vault/client/ui/common.cjs
var require_common = __commonJS({
  "packages/addons/vault/client/ui/common.cjs"(exports2, module2) {
    "use strict";
    module2.exports = require_client_common()("wbv");
  }
});

// packages/addons/vault/client/ui/notice.cjs
var require_notice = __commonJS({
  "packages/addons/vault/client/ui/notice.cjs"(exports2, module2) {
    "use strict";
    var Icons = require_icons2();
    var GLYPHS2 = Icons.ICONS;
    var NOTICE_GLYPH = {
      info: "info",
      ok: "circle-check",
      warn: "triangle-alert",
      error: "circle-alert"
    };
    function Notice(props) {
      var h = props.h;
      var text = props.text || props.children;
      if (!text) return null;
      var kind = NOTICE_GLYPH[props.kind] ? props.kind : "info";
      var Glyph = GLYPHS2[NOTICE_GLYPH[kind]];
      return h(
        "div",
        { className: "wbv-notice " + kind, role: kind === "error" ? "alert" : "status" },
        h(Glyph, { size: Icons.SIZES.inline, "aria-hidden": true, focusable: false }),
        h("span", { className: "wbv-notice-text" }, text)
      );
    }
    module2.exports = { Notice, NOTICE_GLYPH };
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

// packages/addons/vault/client/ui/page.cjs
var require_page = __commonJS({
  "packages/addons/vault/client/ui/page.cjs"(exports2, module2) {
    "use strict";
    var DS = require_dropdown_select();
    var Icons = require_icons2();
    function isCompactVariant(variant) {
      return variant === "compact";
    }
    function PageHead(props) {
      var h = props.h;
      var hasTitleRow = !!(props.title || props.count || props.pill);
      var main = hasTitleRow || props.sub ? h(
        "div",
        { className: "wbv-head-main" },
        hasTitleRow ? h(
          "div",
          { className: "wbv-title-row" },
          props.title ? h("h2", { className: "wbv-title" }, props.title) : null,
          props.count ? h("span", { className: "wbv-count" }, props.count) : null,
          props.pill || null
        ) : null,
        props.sub ? h("p", { className: "wbv-sub" }, props.sub) : null
      ) : null;
      var actions = props.actions ? h("div", { className: "wbv-head-actions" }, props.actions) : null;
      if (!main && !actions) return null;
      return h("div", { className: "wbv-head" }, main, actions);
    }
    function Toolbar(props) {
      var h = props.h;
      return h("div", { className: "wbv-toolbar" }, props.children);
    }
    function Card(props) {
      var h = props.h;
      var Icon2 = props.icon;
      return h(
        "section",
        { className: "wbv-card" + (props.className ? " " + props.className : "") },
        props.title || props.actions ? h(
          "div",
          { className: "wbv-card-head" },
          props.title ? h(
            "h3",
            { className: "wbv-card-title" },
            Icon2 ? [h(Icon2, { size: Icons.SIZES.card, "aria-hidden": true, focusable: false }), props.title] : props.title
          ) : h("span", null),
          props.actions ? h("div", { className: "wbv-card-actions" }, props.actions) : null
        ) : null,
        props.children
      );
    }
    function Stat(props) {
      var h = props.h;
      var Icon2 = props.icon;
      return h(
        "div",
        { className: "wbv-stat" },
        h(
          "div",
          { className: "wbv-stat-label" },
          Icon2 ? [h(Icon2, { size: Icons.SIZES.inline, "aria-hidden": true, focusable: false }), props.label] : props.label
        ),
        h("div", { className: "wbv-stat-value" }, props.value),
        props.hint ? h("div", { className: "wbv-stat-hint" }, props.hint) : null
      );
    }
    function EmptyState(props) {
      var h = props.h;
      var Icon2 = props.icon;
      return h(
        "div",
        { className: "wbv-empty-card" },
        Icon2 ? h("span", { className: "wbv-empty-icon" }, h(Icon2, { size: Icons.SIZES.empty, strokeWidth: 1.6, "aria-hidden": true, focusable: false })) : null,
        props.title ? h("div", { className: "wbv-empty-title" }, props.title) : null,
        props.hint ? h("div", { className: "wbv-muted" }, props.hint) : null,
        props.children ? h("div", { className: "wbv-empty-actions" }, props.children) : null
      );
    }
    function DataTable(props) {
      var h = props.h;
      var cols = props.columns || [];
      var rows = props.rows || [];
      return h(
        "div",
        { className: "wbv-table-wrap", role: "region", "aria-label": props.label || "\u6570\u636E\u8868", tabIndex: 0 },
        h(
          "table",
          { className: "wbv-table" },
          h(
            "thead",
            null,
            h(
              "tr",
              null,
              cols.map(function(c) {
                return h(
                  "th",
                  {
                    key: c.key,
                    scope: "col",
                    className: [c.align === "right" ? "wbv-right" : "", c.className || ""].filter(Boolean).join(" ") || void 0,
                    style: c.width ? { width: c.width } : null
                  },
                  c.label
                );
              })
            )
          ),
          h(
            "tbody",
            null,
            rows.length ? rows.map(function(row, i) {
              return props.renderRow(row, i);
            }) : h("tr", null, h("td", { className: "wbv-table-empty", colSpan: cols.length || 1 }, props.empty || "\u6682\u65E0\u6570\u636E"))
          )
        )
      );
    }
    function control(tag) {
      return function Control(props) {
        var h = props.h;
        var rest = {};
        for (var k in props) {
          if (k !== "h" && k !== "className") rest[k] = props[k];
        }
        rest.className = ("wbv-" + tag + " " + (props.className || "")).trim();
        return h(tag, rest);
      };
    }
    function CardRow(props) {
      var h = props.h;
      return h(
        "div",
        { className: "wbv-card-row" + (props.className ? " " + props.className : ""), "data-row-id": props.rowId },
        h(
          "div",
          { className: "wbv-card-row-top" },
          h(
            "div",
            { className: "wbv-card-row-main" },
            h("div", { className: "wbv-card-row-title" }, props.title),
            props.badges ? h("div", { className: "wbv-card-row-badges" }, props.badges) : null
          ),
          props.actions && props.actions.length ? h("div", { className: "wbv-card-row-actions" }, props.actions) : null
        ),
        props.note ? h("div", { className: "wbv-card-row-note" }, props.note) : null,
        props.meta ? h("div", { className: "wbv-card-row-meta" }, props.meta) : null,
        props.children
      );
    }
    function IconAction(props) {
      var h = props.h;
      var Icon2 = props.Icon;
      var label = props.label;
      return h(
        "button",
        {
          type: "button",
          className: "wbv-icon-btn" + (props.kind ? " " + props.kind : ""),
          title: label,
          "aria-label": label,
          disabled: props.disabled,
          onClick: props.onClick
        },
        Icon2 ? h(Icon2, { size: Icons.SIZES.inline, "aria-hidden": "true" }) : null,
        h("span", { className: "wbv-sr-only" }, props.text || label)
      );
    }
    module2.exports = {
      CardRow,
      IconAction,
      isCompactVariant,
      PageHead,
      Toolbar,
      Card,
      Stat,
      EmptyState,
      DataTable,
      Input: control("input"),
      // 下拉一律走共享控件；这里保留「h 由调用方传入」的既有签名，只把弹层换成主题内绘制。
      Select: function VaultSelect(props) {
        var h = props.h;
        var rest = {};
        for (var k in props) if (k !== "h" && k !== "className") rest[k] = props[k];
        rest.className = "wbdd-trigger wbv-select" + (props.className ? " " + props.className : "");
        return h(DS.Select, rest);
      },
      Textarea: control("textarea")
    };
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

// packages/addons/vault/client/ui/dialog.cjs
var require_dialog = __commonJS({
  "packages/addons/vault/client/ui/dialog.cjs"(exports2, module2) {
    "use strict";
    var createOverlay = require_overlay();
    var stagedFactory = require_staged_dialog();
    var Icons = require_icons2();
    var GLYPHS2 = Icons.ICONS;
    var Dialog = createOverlay({
      tag: "div",
      maskClass: "wbv-modal",
      dialogClass: "wbv-modal-box",
      ariaLabelledByOf: function(props) {
        return props.titleId || null;
      },
      header: function(props) {
        var h = props.h;
        if (!props.title && !props.onClose) return null;
        var Close = GLYPHS2["x"];
        return h(
          "div",
          { className: "wbv-modal-head" },
          props.title ? h(
            "h3",
            { className: "wbv-modal-title", id: props.titleId },
            // 标题文字保持为唯一子节点（有图标时放进数组），读屏与文本断言都能拿到标题原文。
            props.icon && GLYPHS2[props.icon] ? [
              h(GLYPHS2[props.icon], { size: Icons.SIZES.card, "aria-hidden": true, focusable: false }),
              h("span", { className: "wbv-modal-title-text" }, props.title)
            ] : props.title
          ) : h("span", null),
          props.onClose ? h(
            "button",
            {
              type: "button",
              className: "wbv-icon-btn",
              "aria-label": props.closeLabel || "\u5173\u95ED",
              title: props.closeLabel || "\u5173\u95ED",
              disabled: props.busy,
              onClick: props.onClose
            },
            Close ? h(Close, { size: Icons.SIZES.inline, strokeWidth: 2, "aria-hidden": true, focusable: false }) : "\xD7"
          ) : null
        );
      }
    });
    function ConfirmDialog(props) {
      var h = props.h;
      return h(
        Dialog,
        {
          h,
          React: props.React,
          title: props.title || "\u8BF7\u786E\u8BA4",
          titleId: props.titleId || "wbv-confirm-title",
          icon: props.icon || (props.primary ? "" : "triangle-alert"),
          onClose: props.busy ? null : props.onCancel,
          closeOnEscape: !props.busy,
          closeOnMask: !props.busy,
          busy: props.busy
        },
        props.message ? h("p", { className: "wbv-modal-sub" }, props.message) : null,
        props.children ? h("div", { className: "wbv-modal-body" }, props.children) : null,
        h(
          "div",
          { className: "wbv-modal-foot" },
          h("button", { type: "button", className: "wbv-btn", disabled: props.busy, onClick: props.onCancel }, props.cancelText || "\u53D6\u6D88"),
          h(
            "button",
            {
              type: "button",
              className: "wbv-btn " + (props.primary ? "primary" : "danger"),
              disabled: props.busy,
              onClick: props.onConfirm
            },
            props.busy ? props.busyText || "\u5904\u7406\u4E2D\u2026" : props.confirmText || "\u786E\u8BA4"
          )
        )
      );
    }
    var FormDialog = stagedFactory.createStagedDialog({
      tag: "div",
      maskClass: "wbv-modal",
      dialogClass: "wbv-modal-box",
      displayName: "VaultFormDialog",
      ariaLabelledByOf: function(props) {
        return props.titleId || null;
      },
      header: function(props) {
        var h = props.h;
        if (!props.title && !props.onClose) return null;
        var Close = GLYPHS2["x"];
        return h(
          "div",
          { className: "wbv-modal-head" },
          props.title ? h(
            "h3",
            { className: "wbv-modal-title", id: props.titleId },
            // 标题文字保持为唯一子节点（有图标时放进数组），读屏与文本断言都能拿到标题原文。
            props.icon && GLYPHS2[props.icon] ? [
              h(GLYPHS2[props.icon], { size: Icons.SIZES.card, "aria-hidden": true, focusable: false }),
              h("span", { className: "wbv-modal-title-text" }, props.title)
            ] : props.title
          ) : h("span", null),
          props.onClose ? h(
            "button",
            {
              type: "button",
              className: "wbv-icon-btn",
              "aria-label": props.closeLabel || "\u5173\u95ED",
              title: props.closeLabel || "\u5173\u95ED",
              disabled: !!props.submitting,
              onClick: props.onClose
            },
            Close ? h(Close, { size: Icons.SIZES.inline, strokeWidth: 2, "aria-hidden": true, focusable: false }) : "\xD7"
          ) : null
        );
      },
      closeOnEscape: function(props) {
        return !props.submitting;
      },
      closeOnMask: function(props) {
        return !props.submitting;
      }
    });
    module2.exports = { Dialog, ConfirmDialog, FormDialog };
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

// packages/addons/vault/client/views/slot-bind-site-groups.cjs
var require_slot_bind_site_groups = __commonJS({
  "packages/addons/vault/client/views/slot-bind-site-groups.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var N = require_notice();
    var IconsSizes = require_icons2().SIZES;
    var Page = require_page();
    var Dialog = require_dialog().Dialog;
    var FilterChecklist = require_filter_checklist();
    var GLYPHS2 = require_icons2().ICONS;
    var KIND = "site";
    module2.exports = function createSlotBindSiteGroups(deps) {
      var React = deps.React;
      var h = deps.h;
      var injectCss = typeof deps.injectCss === "function" ? deps.injectCss : function() {
      };
      var Key = GLYPHS2["key-round"];
      return function SlotBindSiteGroups(props) {
        React.useEffect(function() {
          injectCss();
        }, []);
        var api = props.api;
        var item = props.item || null;
        var en = props.lang === "en";
        var openS = React.useState(false);
        var stateS = React.useState({ loading: false, groups: [], bound: {}, error: "" });
        var busyS = React.useState("");
        var queryS = React.useState("");
        if (!item || item.kind !== KIND || !item.id) return null;
        function load() {
          stateS[1](function(old) {
            return Object.assign({}, old, { loading: true, error: "" });
          });
          Promise.all([
            C.call(api, "vault.groupList"),
            C.call(api, "vault.bindingsOf", { subjectType: KIND, subjectId: item.id })
          ]).then(function(r) {
            var bound = {};
            (r[1] && r[1].items || []).forEach(function(b) {
              bound[String(b.groupId)] = true;
            });
            stateS[1]({ loading: false, groups: r[0] && r[0].items || [], bound, error: "" });
          }).catch(function(e) {
            stateS[1]({ loading: false, groups: [], bound: {}, error: C.errText(e) });
          });
        }
        function openDialog() {
          queryS[1]("");
          openS[1](true);
          load();
        }
        function toggle(group) {
          var id = String(group.id);
          var on = !!stateS[0].bound[id];
          busyS[1](id);
          var action = on ? C.call(api, "vault.unbind", { subjectType: KIND, subjectId: item.id, groupId: id }) : C.call(api, "vault.bind", { subjectType: KIND, subjectId: item.id, groupId: id });
          action.then(function() {
            stateS[1](function(old) {
              var bound = Object.assign({}, old.bound);
              if (on) delete bound[id];
              else bound[id] = true;
              return Object.assign({}, old, { bound, error: "" });
            });
          }).catch(function(e) {
            stateS[1](function(old) {
              return Object.assign({}, old, { error: C.errText(e) });
            });
          }).then(function() {
            busyS[1]("");
          });
        }
        var state = stateS[0];
        var title = String(item.title || item.id);
        var q = String(queryS[0] || "").trim().toLowerCase();
        var selectedIds = Object.keys(state.bound);
        var items = state.groups.filter(function(group) {
          return !q || String(group.name || "").toLowerCase().indexOf(q) >= 0;
        }).map(function(group) {
          return {
            id: String(group.id),
            name: String(group.name || group.id),
            meta: (group.secretCount || 0) + (en ? " secrets" : " \u6761\u51ED\u636E"),
            // 只有凭据集组确实带了自定义颜色才画点；默认 accent 不画，否则一片同色点纯噪声。
            dot: group.color ? String(group.color) : ""
          };
        });
        var body;
        if (state.loading) {
          body = h(C.Empty, { h, text: en ? "Loading\u2026" : "\u8BFB\u53D6\u4E2D\u2026" });
        } else if (!state.groups.length) {
          body = h(Page.EmptyState, {
            h,
            title: en ? "No credential groups yet" : "\u8FD8\u6CA1\u6709\u51ED\u636E\u96C6\u7EC4",
            hint: en ? "Create one in the vault's Groups page, then come back to link this site." : "\u5148\u5230\u4FDD\u9669\u7BB1\u300C\u51ED\u636E\u96C6\u7EC4\u300D\u65B0\u5EFA\u51ED\u636E\u96C6\u7EC4\uFF0C\u518D\u56DE\u8FD9\u91CC\u5173\u8054\u672C\u7AD9\u70B9\u3002"
          });
        } else {
          body = h(FilterChecklist, {
            items,
            selected: selectedIds,
            title: en ? "All groups" : "\u5168\u90E8\u51ED\u636E\u96C6\u7EC4",
            total: state.groups.length,
            selectedText: en ? "Selected" : "\u5DF2\u9009",
            selectedSuffix: en ? " groups" : " \u4E2A\u51ED\u636E\u96C6\u7EC4",
            hideClear: true,
            disabledIds: busyS[0] ? [busyS[0]] : [],
            query: queryS[0],
            onQuery: function(next) {
              queryS[1](next);
            },
            onToggle: function(id) {
              var group = state.groups.filter(function(g) {
                return String(g.id) === String(id);
              })[0];
              if (group) toggle(group);
            },
            searchPlaceholder: en ? "Search group name" : "\u641C\u7D22\u51ED\u636E\u96C6\u7EC4\u540D",
            emptyText: en ? "No groups" : "\u8FD8\u6CA1\u6709\u51ED\u636E\u96C6\u7EC4",
            noMatchText: en ? "No matching groups" : "\u6CA1\u6709\u5339\u914D\u7684\u51ED\u636E\u96C6\u7EC4",
            noMoreText: "",
            autoFocus: true
          });
        }
        return h(
          React.Fragment,
          null,
          h(
            C.Btn,
            {
              h,
              title: en ? "Credential groups" : "\u51ED\u636E\u96C6\u7EC4",
              "aria-label": en ? "Credential groups" : "\u51ED\u636E\u96C6\u7EC4",
              className: "wbv-slot-icon",
              onClick: openDialog
            },
            Key ? h(Key, { size: IconsSizes.inline, strokeWidth: 2, "aria-hidden": "true" }) : null
          ),
          openS[0] ? h(
            Dialog,
            {
              h,
              React,
              title: (en ? "Credential groups \xB7 " : "\u51ED\u636E\u96C6\u7EC4 \xB7 ") + title,
              titleId: "wbv-site-groups-title",
              onClose: function() {
                openS[1](false);
              }
            },
            h(
              "div",
              { className: "wbv-modal-body" },
              h(
                "p",
                { className: "wbv-modal-sub" },
                en ? "Checked means linked; unchecking removes the link. Only vault_binding changes, credentials stay untouched." : "\u52FE\u9009\u5373\u5173\u8054\u5230\u8BE5\u51ED\u636E\u96C6\u7EC4\uFF0C\u53D6\u6D88\u52FE\u9009\u5373\u89E3\u9664\uFF1B\u53EA\u6539\u5173\u8054\uFF0C\u4E0D\u52A8\u51ED\u636E\u4E0E\u51ED\u636E\u96C6\u3002"
              ),
              h(N.Notice, { h, kind: "error", text: state.error }),
              body
            ),
            h(
              "div",
              { className: "wbv-modal-foot" },
              h(
                "span",
                { className: "wbv-muted wbv-grow" },
                en ? "Mapping is owned by the vault." : "\u5173\u8054\u7531\u4FDD\u9669\u7BB1\u7EF4\u62A4\uFF0C\u7AD9\u70B9\u8FD9\u91CC\u53EA\u662F\u5165\u53E3\u3002"
              ),
              h(C.Btn, { h, onClick: function() {
                openS[1](false);
              } }, en ? "Close" : "\u5173\u95ED")
            )
          ) : null
        );
      };
    };
  }
});

// packages/addons/lib/client/query.cjs
var require_query = __commonJS({
  "packages/addons/lib/client/query.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var DEFAULT_STALE_TIME = 0;
    var DEFAULT_THROTTLE = 80;
    var DEFAULT_MAX_ENTRIES = 200;
    function stableStringify(value) {
      var seen = [];
      function walk(node) {
        if (node === void 0) return "undefined";
        if (node === null) return "null";
        var type = typeof node;
        if (type === "function") return "[function]";
        if (type === "number" || type === "boolean") return String(node);
        if (type === "bigint") return node.toString() + "n";
        if (type === "string") return JSON.stringify(node);
        if (type !== "object") return JSON.stringify(String(node));
        if (seen.indexOf(node) >= 0) return "[circular]";
        seen.push(node);
        var out;
        if (Array.isArray(node)) {
          out = "[" + node.map(walk).join(",") + "]";
        } else {
          var keys = Object.keys(node).sort();
          out = "{" + keys.map(function(k) {
            return JSON.stringify(k) + ":" + walk(node[k]);
          }).join(",") + "}";
        }
        seen.pop();
        return out;
      }
      return walk(value);
    }
    function makeKey(domain, action, args) {
      return String(domain || "-") + "::" + String(action || "-") + "::" + stableStringify(args || {});
    }
    function unwrapResult(response, domain, action) {
      if (response && response.ok === false) {
        var message = response.error || response.message || "\u670D\u52A1\u7AEF\u62D2\u7EDD\u4E86\u8FD9\u6B21\u8C03\u7528";
        var err = new Error("\u57DF " + domain + " \u7684 action " + action + " \u8C03\u7528\u5931\u8D25\uFF1A" + message);
        err.payload = response;
        if (response.code !== void 0) err.code = response.code;
        throw err;
      }
      return response && response.result !== void 0 ? response.result : response;
    }
    function matchKeyPattern(pattern, key) {
      if (!pattern) return true;
      var parts = String(pattern).split("*");
      if (parts.length === 1) return key.indexOf(parts[0]) >= 0;
      var rest = key;
      for (var i = 0; i < parts.length; i += 1) {
        var part = parts[i];
        if (!part) continue;
        var at = rest.indexOf(part);
        if (at < 0) return false;
        rest = rest.slice(at + part.length);
      }
      return true;
    }
    function normalizeRules(spec, options) {
      var rules = [].concat(spec && spec.invalidateOn ? spec.invalidateOn : []).concat(options && options.invalidateOn ? options.invalidateOn : []);
      return rules.map(function(rule) {
        if (!rule) return null;
        if (typeof rule === "string") return { event: rule };
        if (!rule.event) return null;
        return rule;
      }).filter(Boolean);
    }
    function createQueryLayer(config) {
      var cfg = config || {};
      var now = cfg.now || function() {
        return Date.now();
      };
      var setTimer = cfg.setTimeout || function(fn, ms) {
        return setTimeout(fn, ms);
      };
      var clearTimer = cfg.clearTimeout || function(id) {
        clearTimeout(id);
      };
      var throttleMs = cfg.throttleMs === void 0 ? DEFAULT_THROTTLE : cfg.throttleMs;
      var staleTime = cfg.staleTime === void 0 ? DEFAULT_STALE_TIME : cfg.staleTime;
      var maxEntries = cfg.maxEntries || DEFAULT_MAX_ENTRIES;
      var entries = /* @__PURE__ */ new Map();
      var eventIndex = /* @__PURE__ */ new Map();
      var pending = /* @__PURE__ */ new Set();
      var timer = null;
      var bound = null;
      var lastConnected = null;
      var stats = { requests: 0, rounds: 0, errors: 0, aborted: 0, releases: 0 };
      function emit(entry) {
        entry.listeners.forEach(function(fn) {
          try {
            fn(entry.snap);
          } catch (e) {
            console.error(e);
          }
        });
      }
      function setState(entry, patch) {
        var next = {};
        for (var k in entry.snap) next[k] = entry.snap[k];
        for (var j in patch) next[j] = patch[j];
        entry.snap = next;
        emit(entry);
      }
      function abortEntry(entry, reason) {
        if (!entry.controller) return;
        try {
          entry.controller.abort(reason || "released");
          stats.aborted += 1;
        } catch (e) {
        }
        entry.controller = null;
        entry.inflight = null;
      }
      function start(entry, force) {
        if (entry.inflight) return entry.inflight;
        var controller = typeof AbortController === "function" ? new AbortController() : null;
        entry.controller = controller;
        var seq = entry.seq + 1;
        entry.seq = seq;
        stats.requests += 1;
        setState(entry, { fetching: true, status: entry.snap.data === void 0 || force === "cold" ? "loading" : entry.snap.status, error: "" });
        var callArgs = [entry.action, entry.args];
        if (controller) callArgs.push({ signal: controller.signal });
        var started;
        try {
          if (!entry.api) throw new Error("\u67E5\u8BE2\u5C42\u672A\u7ED1\u5B9A\u5BBF\u4E3B\u7684 api\uFF0C\u65E0\u6CD5\u8C03\u7528 action " + entry.action);
          started = Promise.resolve(entry.api.call.apply(entry.api, callArgs));
        } catch (e) {
          started = Promise.reject(e);
        }
        var promise = started.then(function(response) {
          return unwrapResult(response, entry.domain, entry.action);
        }).then(function(data) {
          if (entry.seq !== seq) return void 0;
          entry.inflight = null;
          entry.controller = null;
          entry.stale = false;
          setState(entry, { status: "success", data, error: "", fetching: false, updatedAt: now() });
          return data;
        }).catch(function(e) {
          if (entry.seq !== seq) return void 0;
          entry.inflight = null;
          entry.controller = null;
          if (e && (e.name === "AbortError" || controller && controller.signal.aborted)) {
            setState(entry, { fetching: false, status: entry.snap.data === void 0 ? "idle" : "success" });
            return void 0;
          }
          stats.errors += 1;
          setState(entry, { status: "error", error: readableError(e), fetching: false });
          throw e;
        });
        entry.inflight = promise;
        promise.catch(function() {
        });
        return promise;
      }
      function readableError(e) {
        if (!e) return "\u67E5\u8BE2\u5931\u8D25";
        if (typeof e === "string") return e;
        return e.message || e.error || String(e);
      }
      function ensureRules(entry, rules) {
        entry.rules = rules;
        rules.forEach(function(rule) {
          var idxKey = entry.domain + "::" + rule.event;
          var set = eventIndex.get(idxKey);
          if (!set) {
            set = /* @__PURE__ */ new Set();
            eventIndex.set(idxKey, set);
          }
          set.add(entry);
        });
      }
      function rulesMatch(entry, event, data) {
        return entry.rules.some(function(rule) {
          if (rule.event !== event) return false;
          if (typeof rule.match === "function") {
            try {
              return Boolean(rule.match(data, entry.args));
            } catch (e) {
              return false;
            }
          }
          if (rule.keys) {
            var patterns = Array.isArray(rule.keys) ? rule.keys : [rule.keys];
            return patterns.some(function(pattern) {
              return matchKeyPattern(pattern, entry.key);
            });
          }
          return true;
        });
      }
      function evictIfNeeded() {
        if (entries.size <= maxEntries) return;
        var idle = [];
        entries.forEach(function(entry) {
          if (entry.users === 0 && !entry.inflight) idle.push(entry);
        });
        idle.sort(function(a, b) {
          return (a.snap.updatedAt || 0) - (b.snap.updatedAt || 0);
        });
        for (var i = 0; i < idle.length && entries.size > maxEntries; i += 1) drop(idle[i]);
      }
      function drop(entry) {
        entries.delete(entry.key);
        entry.rules.forEach(function(rule) {
          var set = eventIndex.get(entry.domain + "::" + rule.event);
          if (set) {
            set.delete(entry);
            if (!set.size) eventIndex.delete(entry.domain + "::" + rule.event);
          }
        });
      }
      function observe(spec, options) {
        var opts = options || {};
        var domainDefault = spec.domain || bound && bound.api && bound.api.domainId || "-";
        var key = spec.key || makeKey(domainDefault, spec.action, spec.args);
        var entry = entries.get(key);
        if (!entry) {
          entry = {
            key,
            domain: domainDefault,
            action: spec.action,
            args: spec.args || {},
            api: bound && bound.api,
            users: 0,
            listeners: /* @__PURE__ */ new Set(),
            inflight: null,
            controller: null,
            seq: 0,
            stale: true,
            rules: [],
            snap: { status: "idle", data: void 0, error: "", fetching: false, updatedAt: 0 }
          };
          entries.set(key, entry);
          evictIfNeeded();
        } else {
          entry.args = spec.args || entry.args;
          entry.action = spec.action || entry.action;
          entry.domain = domainDefault;
        }
        if (spec.api) entry.api = spec.api;
        ensureRules(entry, normalizeRules(spec, opts));
        if (!entry.api && bound) entry.api = bound.api;
        return {
          key,
          layer: layerApi,
          get snap() {
            return entry.snap;
          },
          get rules() {
            return entry.rules;
          },
          subscribe: function(fn) {
            entry.listeners.add(fn);
            return function() {
              entry.listeners.delete(fn);
            };
          },
          /** 标记还有人在看；首帧立刻取数（有新鲜缓存则直接命中）。 */
          retain: function(force) {
            entry.users += 1;
            if (!entry.api && bound) entry.api = bound.api;
            if (force || entry.stale || entry.snap.status === "idle" || entry.snap.status === "error") return start(entry);
            var ttl = spec.staleTime === void 0 ? opts.staleTime === void 0 ? staleTime : opts.staleTime : spec.staleTime;
            if (ttl <= 0 || now() - (entry.snap.updatedAt || 0) >= ttl) return start(entry);
            return entry.inflight;
          },
          release: function() {
            entry.users = Math.max(0, entry.users - 1);
            stats.releases += 1;
            if (entry.users === 0) abortEntry(entry, "unmounted");
          },
          refetch: function() {
            return start(entry);
          },
          invalidate: function(hard) {
            entry.stale = true;
            if (hard && !entry.inflight) entry.snap = { status: "idle", data: entry.snap.data, error: "", fetching: false, updatedAt: 0 };
            if (entry.users > 0) return start(entry);
            return Promise.resolve();
          },
          abort: function() {
            abortEntry(entry, "manual");
          },
          peek: function() {
            return entry;
          }
        };
      }
      function markStale(key) {
        var entry = entries.get(key);
        if (!entry) return;
        entry.stale = true;
      }
      function handleEvent(payload) {
        if (!payload || !payload.event) return 0;
        var domain = payload.domainId || payload.domain;
        var idxKey = String(domain) + "::" + String(payload.event);
        var set = eventIndex.get(idxKey);
        if (!set || !set.size) return 0;
        var hits = 0;
        set.forEach(function(entry) {
          if (!entries.has(entry.key)) return;
          if (!rulesMatch(entry, payload.event, payload.data)) return;
          pending.add(entry.key);
          hits += 1;
        });
        if (hits) scheduleFlush();
        return hits;
      }
      function scheduleFlush() {
        if (timer) return;
        timer = setTimer(function() {
          timer = null;
          flush();
        }, throttleMs);
      }
      function flush() {
        if (timer) {
          clearTimer(timer);
          timer = null;
        }
        if (!pending.size) return [];
        var keys = Array.from(pending);
        pending.clear();
        stats.rounds += 1;
        keys.forEach(function(key) {
          var entry = entries.get(key);
          if (!entry) return;
          entry.stale = true;
          if (entry.users > 0) start(entry);
        });
        return keys;
      }
      function invalidate(match) {
        var keys = [];
        entries.forEach(function(entry) {
          if (!match || match(entry)) keys.push(entry.key);
        });
        keys.forEach(function(key) {
          pending.add(key);
          markStale(key);
        });
        if (keys.length) scheduleFlush();
        return keys;
      }
      function refetchAll() {
        entries.forEach(function(entry) {
          entry.stale = true;
          if (entry.users > 0) pending.add(entry.key);
        });
        if (pending.size) scheduleFlush();
        return pending.size;
      }
      function onConnected(ok) {
        var was = lastConnected;
        lastConnected = Boolean(ok);
        if (was === false && ok === true) refetchAll();
      }
      var layerApi = {
        observe,
        handleEvent,
        flush,
        invalidate,
        refetchAll,
        setConnected: onConnected,
        stats: function() {
          return { entries: entries.size, inflight: countInflight(), pending: pending.size, requests: stats.requests, rounds: stats.rounds, errors: stats.errors, aborted: stats.aborted };
        },
        keys: function() {
          return Array.from(entries.keys());
        },
        reset: function() {
          entries.forEach(function(entry) {
            abortEntry(entry, "reset");
          });
          entries.clear();
          eventIndex.clear();
          pending.clear();
          if (timer) {
            clearTimer(timer);
            timer = null;
          }
          stats = { requests: 0, rounds: 0, errors: 0, aborted: 0, releases: 0 };
        },
        /** 绑定宿主能力：domain-event 订阅 + 连接状态；重复调用幂等。 */
        bind: function(api) {
          if (!api) return layerApi;
          if (bound && bound.api === api) return layerApi;
          layerApi.unbind();
          var offEvent = typeof api.subscribe === "function" ? api.subscribe(function(payload) {
            handleEvent(payload);
          }) : function() {
          };
          var offConn = typeof api.onConnection === "function" ? api.onConnection(function(ok) {
            onConnected(ok);
          }) : function() {
          };
          if (typeof api.isConnected === "function") lastConnected = Boolean(api.isConnected());
          bound = { api, offEvent: offEvent || function() {
          }, offConn: offConn || function() {
          } };
          return layerApi;
        },
        unbind: function() {
          if (!bound) return;
          try {
            bound.offEvent();
          } catch (e) {
          }
          try {
            bound.offConn();
          } catch (e) {
          }
          bound = null;
        },
        isBound: function() {
          return Boolean(bound);
        }
      };
      function countInflight() {
        var n = 0;
        entries.forEach(function(entry) {
          if (entry.inflight) n += 1;
        });
        return n;
      }
      return layerApi;
    }
    var sharedLayer = null;
    function defaultLayer() {
      if (!sharedLayer) sharedLayer = createQueryLayer();
      return sharedLayer;
    }
    function layerFor(api) {
      var layer = defaultLayer();
      if (api) layer.bind(api);
      return layer;
    }
    function useQuery(ReactImpl, api, spec, options) {
      var React2 = ReactImpl || require("react");
      var opts = options || {};
      var layer = layerFor(api);
      var handle = layer.observe(Object.assign({}, spec, { api }), opts);
      var initial = React2.useState(handle.snap);
      var snap = initial[0];
      var setSnap = initial[1];
      var enabled = opts.enabled === void 0 ? true : Boolean(opts.enabled);
      React2.useEffect(function() {
        var off = handle.subscribe(function(next) {
          setSnap(next);
        });
        setSnap(handle.snap);
        if (enabled) handle.retain();
        return function() {
          off();
          if (enabled) handle.release();
        };
      }, [handle.key, enabled]);
      return {
        key: handle.key,
        status: snap.status,
        // 首帧（还没 retain）也算 loading：页面不会先闪一下空态再变加载中。
        loading: (snap.status === "loading" || snap.status === "idle") && snap.data === void 0,
        fetching: Boolean(snap.fetching),
        data: snap.data,
        error: snap.error || "",
        updatedAt: snap.updatedAt || 0,
        refetch: function() {
          return handle.refetch();
        },
        invalidate: function(hard) {
          return handle.invalidate(hard);
        }
      };
    }
    function useAction(ReactImpl, api, action, options) {
      var React2 = ReactImpl || require("react");
      var opts = options || {};
      var state = React2.useState({ loading: false, error: "", data: null });
      var st = state[0];
      var setSt = state[1];
      var seq = React2.useRef(0);
      var mounted = React2.useRef(true);
      var controller = React2.useRef(null);
      React2.useEffect(function() {
        mounted.current = true;
        return function() {
          mounted.current = false;
          var ctl = controller.current;
          if (ctl && typeof ctl.abort === "function") {
            try {
              ctl.abort("unmounted");
            } catch (e) {
            }
          }
        };
      }, []);
      function run(args) {
        var my = seq.current + 1;
        seq.current = my;
        var ctl = typeof AbortController === "function" ? new AbortController() : null;
        controller.current = ctl;
        setSt({ loading: true, error: "", data: st.data });
        var callArgs = [action, args || {}];
        if (ctl) callArgs.push({ signal: ctl.signal });
        return Promise.resolve().then(function() {
          return api.call.apply(api, callArgs);
        }).then(function(response) {
          return unwrapResult(response, opts.domain || api.domainId || "-", action);
        }).then(function(data) {
          if (seq.current === my && mounted.current) setSt({ loading: false, error: "", data });
          return data;
        }).catch(function(e) {
          if (e && (e.name === "AbortError" || ctl && ctl.signal.aborted)) return void 0;
          var message = e && e.message ? e.message : String(e);
          if (seq.current === my && mounted.current) setSt({ loading: false, error: message, data: st.data });
          throw e;
        });
      }
      return {
        run,
        reset: function() {
          setSt({ loading: false, error: "", data: null });
        },
        loading: st.loading,
        error: st.error,
        data: st.data
      };
    }
    module2.exports = {
      useQuery,
      useAction,
      createQueryLayer,
      defaultLayer,
      makeKey,
      stableStringify,
      unwrapResult,
      matchKeyPattern,
      DEFAULT_STALE_TIME,
      DEFAULT_THROTTLE
    };
  }
});

// packages/addons/vault/client/ui/store.cjs
var require_store = __commonJS({
  "packages/addons/vault/client/ui/store.cjs"(exports2, module2) {
    "use strict";
    var buckets = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function looseSlot() {
      return { value: {}, version: 0, bump: null };
    }
    function slot(api, key, init) {
      if (!buckets || !api || typeof api !== "object" && typeof api !== "function") return looseSlot();
      var bucket = buckets.get(api);
      if (!bucket) {
        bucket = {};
        buckets.set(api, bucket);
      }
      if (!bucket[key]) {
        var fresh = looseSlot();
        fresh.value = typeof init === "function" ? init() : {};
        bucket[key] = fresh;
      }
      return bucket[key];
    }
    function read(state) {
      return state.value;
    }
    function write(state, patch) {
      var next = typeof patch === "function" ? patch(state.value) : patch;
      if (next && typeof next === "object" && !Array.isArray(next)) {
        state.value = Object.assign({}, state.value, next);
      } else {
        state.value = next;
      }
      state.version += 1;
      if (typeof state.bump === "function") state.bump(state.version);
      return state.value;
    }
    function use(React, state) {
      var pair = React.useState(state.version);
      state.bump = pair[1];
      return state.value;
    }
    var SCROLL_LEAVES = ".wbv-table-wrap,.wbv-cards,.wbv-list-body,.wbv-body";
    function scrollLeaf(host) {
      return host && host.querySelector ? host.querySelector(SCROLL_LEAVES) : null;
    }
    function scrollProps(React, ledger) {
      var ref = React.useRef(null);
      React.useEffect(function() {
        var leaf = scrollLeaf(ref.current);
        if (leaf && ledger && ledger.scrollTop) leaf.scrollTop = ledger.scrollTop;
      }, []);
      return {
        ref,
        onScroll: function(e) {
          var host = ref.current;
          var leaf = scrollLeaf(host);
          var target = e && e.target || leaf;
          if (!leaf || !target || target !== leaf) return;
          ledger.scrollTop = leaf.scrollTop || 0;
        }
      };
    }
    module2.exports = { slot, read, write, use, scrollProps };
  }
});

// packages/addons/vault/client/views/status/state.cjs
var require_state = __commonJS({
  "packages/addons/vault/client/views/status/state.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var Query = require_query();
    var store = require_store();
    var VIEW_KEY = "status";
    var STATUS_STALE_MS = 5e3;
    function init() {
      return {
        busy: false,
        pass: "",
        pass2: "",
        msg: "",
        showMain: false,
        showConfirm: false,
        showUnlock: false
      };
    }
    function useModel(props, tier) {
      var h = props.h;
      var api = props.api;
      var lang = props.lang || "zh";
      var React = props.React;
      var setupBox = React.useRef(null);
      var slot = store.slot(api, VIEW_KEY, init);
      var snap = store.use(React, slot);
      function set(patch) {
        store.write(slot, patch);
      }
      function now() {
        return slot.value;
      }
      var fresh = typeof props.variant === "string" && props.variant ? STATUS_STALE_MS : 0;
      var statusQ = Query.useQuery(React, api, { action: "vault.status", args: {}, staleTime: fresh }, {});
      var status = statusQ.data;
      var error = statusQ.error;
      var refresh = function() {
        return statusQ.refetch();
      };
      function run(fn) {
        set({ busy: true, msg: "" });
        return fn().then(function() {
          set({ pass: "", pass2: "", busy: false });
          refresh();
        }).catch(function(e) {
          set({ msg: C.errText(e), busy: false });
        });
      }
      function enterPressed(e) {
        if (!e || e.key !== "Enter") return false;
        if (e.isComposing || e.keyCode === 229) return false;
        if (e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return false;
        return true;
      }
      function unlockNow() {
        if (now().busy) return;
        if (!now().pass) return set({ msg: "\u8BF7\u8F93\u5165\u53E3\u4EE4" });
        run(function() {
          return C.call(api, "vault.unlock", { passphrase: now().pass });
        });
      }
      function setupNow() {
        if (now().busy) return;
        if (now().pass.length < 12) return set({ msg: "\u53E3\u4EE4\u81F3\u5C11 12 \u4E2A\u5B57\u7B26" });
        if (now().pass !== now().pass2) return set({ msg: "\u4E24\u6B21\u8F93\u5165\u4E0D\u4E00\u81F4" });
        run(function() {
          return C.call(api, "vault.setup", { passphrase: now().pass });
        });
      }
      return {
        props,
        h,
        React,
        api,
        lang,
        C,
        tier,
        snap,
        setupBox,
        status,
        error,
        loading: statusQ.loading,
        refresh,
        run,
        enterPressed,
        unlockNow,
        setupNow,
        setBusy: function(v) {
          set({ busy: v });
        },
        setPass: function(v) {
          set({ pass: v });
        },
        setPass2: function(v) {
          set({ pass2: v });
        },
        setMsg: function(v) {
          set({ msg: v });
        },
        setShow: function(key, v) {
          var patch = {};
          patch[key] = v;
          set(patch);
        }
      };
    }
    module2.exports = { useModel, STATUS_STALE_MS };
  }
});

// wb-shared:secret-field
var require_secret_field = __commonJS({
  "wb-shared:secret-field"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Asecret-field \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "secret-field")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 secret-field\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["secret-field"];
  }
});

// packages/addons/vault/client/ui/reset-guide.cjs
var require_reset_guide = __commonJS({
  "packages/addons/vault/client/ui/reset-guide.cjs"(exports2, module2) {
    "use strict";
    var Dialog = require_dialog().Dialog;
    var N = require_notice();
    var SecretField = require_secret_field();
    var SW = require_switch();
    var PHRASE = "\u91CD\u7F6E\u4FDD\u9669\u7BB1";
    module2.exports = function ResetGuide(props) {
      var h = props.h;
      var C = props.C;
      var api = props.api;
      var React = props.React;
      var onDone = props.onDone || function() {
      };
      var openS = React.useState(false);
      var passS = React.useState("");
      var pass2S = React.useState("");
      var phraseS = React.useState("");
      var clearS = React.useState(true);
      var showS = React.useState(false);
      var show2S = React.useState(false);
      var busyS = React.useState(false);
      var msgS = React.useState("");
      var ready = !busyS[0] && phraseS[0].trim() === PHRASE && passS[0].length >= 12 && passS[0] === pass2S[0];
      function start() {
        passS[1]("");
        pass2S[1]("");
        phraseS[1]("");
        msgS[1]("");
        openS[1](true);
      }
      function close() {
        if (busyS[0]) return;
        openS[1](false);
      }
      function submit() {
        if (busyS[0]) return;
        if (phraseS[0].trim() !== PHRASE) return msgS[1]("\u8BF7\u624B\u8F93\u786E\u8BA4\u77ED\u8BED\u300C" + PHRASE + "\u300D");
        if (passS[0].length < 12) return msgS[1]("\u65B0\u53E3\u4EE4\u81F3\u5C11 12 \u4E2A\u5B57\u7B26");
        if (passS[0] !== pass2S[0]) return msgS[1]("\u4E24\u6B21\u8F93\u5165\u7684\u65B0\u53E3\u4EE4\u4E0D\u4E00\u81F4");
        busyS[1](true);
        msgS[1]("");
        C.call(api, "vault.reset", { confirm: PHRASE, passphrase: passS[0], keepSecrets: !clearS[0] }).then(function() {
          busyS[1](false);
          openS[1](false);
          passS[1]("");
          pass2S[1]("");
          phraseS[1]("");
          onDone();
        }).catch(function(e) {
          busyS[1](false);
          msgS[1](C.errText(e));
        });
      }
      var hint = h(
        "p",
        { className: "wbv-muted wbv-reset-hint" },
        "\u5FD8\u8BB0\u4E3B\u53E3\u4EE4\u540E\uFF0C\u5DF2\u4FDD\u5B58\u7684\u51ED\u636E\u65E0\u6CD5\u518D\u89E3\u5BC6\u3002",
        // 入口写文字而不是「图标 + 长文案」：共享 iconLabel 在按钮里会把长文案视觉隐藏，
        // 只剩一个钥匙图标，用户根本不知道这里能重建。
        h(C.Btn, { h, kind: "ghost", className: "wbv-forgot", onClick: start, title: "\u5FD8\u8BB0\u4E3B\u53E3\u4EE4\uFF1F" }, "\u5FD8\u8BB0\u4E3B\u53E3\u4EE4\uFF1F")
      );
      var dialog = !openS[0] ? null : h(
        Dialog,
        {
          h,
          React,
          title: "\u91CD\u5EFA\u4FDD\u9669\u7BB1",
          titleId: "wbv-reset-title",
          icon: "shield-alert",
          busy: busyS[0],
          onClose: close
        },
        h(N.Notice, {
          h,
          kind: "warn",
          text: "\u8FD9\u4F1A\u66F4\u6362\u4E3B\u53E3\u4EE4\u5E76\u91CD\u5EFA\u672C\u673A\u4FDD\u9669\u7BB1\uFF1A\u6CA1\u6709\u5BFC\u51FA\u3001\u6CA1\u6709\u6062\u590D\u7801\uFF1B\u662F\u5426\u540C\u65F6\u6E05\u7A7A\u5DF2\u4FDD\u5B58\u7684\u51ED\u636E\u7531\u4F60\u4E0B\u9762\u7684\u52FE\u9009\u51B3\u5B9A\u3002"
        }),
        h(
          "ul",
          { className: "wbv-guide" },
          h("li", null, "\u65E7\u5BC6\u6587\u7528\u65E7\u4E3B\u53E3\u4EE4\u5305\u88F9\uFF0C\u5FD8\u8BB0\u53E3\u4EE4\u5C31\u518D\u4E5F\u89E3\u4E0D\u5F00\u2014\u2014\u91CD\u5EFA\u53EA\u662F\u7ED9\u4F60\u4E00\u6761\u91CD\u65B0\u5F00\u59CB\u7684\u8DEF\u3002"),
          h("li", null, "\u6E05\u7A7A\u53EA\u9488\u5BF9\u8FD9\u4E2A\u4FDD\u9669\u7BB1\u7684\u51ED\u636E\u3001\u51ED\u636E\u96C6\u4E0E\u51ED\u636E\u96C6\u7EC4\uFF0C\u5176\u5B83\u6A21\u5757\u7684\u6570\u636E\u4E0D\u53D7\u5F71\u54CD\u3002"),
          h("li", null, "\u91CD\u5EFA\u540E\u7ACB\u523B\u751F\u6548\uFF1A\u672C\u673A\u76F4\u63A5\u5C31\u662F\u5DF2\u89E3\u9501\u7684\u7A7A\u4FDD\u9669\u7BB1\uFF0C\u53EF\u4EE5\u9A6C\u4E0A\u5F55\u5165\u65B0\u51ED\u636E\u3002")
        ),
        h(
          "div",
          { className: "wbv-form-grid" },
          h(
            C.Field,
            { h, label: "\u65B0\u4E3B\u53E3\u4EE4\uFF08\u81F3\u5C11 12 \u4F4D\uFF09", hint: "\u7528\u4E8E\u6D3E\u751F\u65B0\u5BC6\u94A5\uFF0C\u8BF7\u81EA\u884C\u59A5\u5584\u4FDD\u5B58" },
            h(SecretField, {
              h,
              autoComplete: "new-password",
              ariaLabel: "\u65B0\u4E3B\u53E3\u4EE4",
              value: passS[0],
              show: showS[0],
              onChange: passS[1],
              onToggle: function() {
                showS[1](!showS[0]);
              }
            })
          ),
          h(
            C.Field,
            { h, label: "\u786E\u8BA4\u65B0\u4E3B\u53E3\u4EE4" },
            h(SecretField, {
              h,
              autoComplete: "new-password",
              ariaLabel: "\u786E\u8BA4\u65B0\u4E3B\u53E3\u4EE4",
              value: pass2S[0],
              show: show2S[0],
              onChange: pass2S[1],
              onToggle: function() {
                show2S[1](!show2S[0]);
              }
            })
          ),
          h(
            C.Field,
            {
              h,
              label: "\u65E7\u51ED\u636E\u600E\u4E48\u5904\u7406",
              hint: clearS[0] ? "\u91CD\u5EFA\u540E\u65E7\u51ED\u636E\u5168\u90E8\u6E05\u7A7A\uFF0C\u4E91\u7AEF\u4E5F\u4F1A\u8DDF\u7740\u5220\u6389\u3002\u82E5\u65B0\u53E3\u4EE4\u6B63\u597D\u8FD8\u80FD\u89E3\u5F00\u539F\u6709\u94A5\u5319\uFF0C\u5219\u7167\u5E38\u4FDD\u7559\u3001\u5185\u5BB9\u53EF\u8BFB\u3002" : "\u65E7\u51ED\u636E\u4E00\u884C\u4E0D\u52A8\uFF1B\u82E5\u65B0\u53E3\u4EE4\u80FD\u89E3\u5F00\u539F\u6709\u94A5\u5319\u5C31\u7167\u5E38\u663E\u793A\uFF0C\u89E3\u4E0D\u5F00\u5219\u6682\u65F6\u8BFB\u4E0D\u51FA\u660E\u6587\u3002"
            },
            h(SW.Switch, {
              h,
              checked: clearS[0],
              label: "\u540C\u65F6\u6E05\u7A7A\u91CD\u5EFA\u524D\u7684\u65E7\u51ED\u636E",
              ariaLabel: "\u540C\u65F6\u6E05\u7A7A\u91CD\u5EFA\u524D\u7684\u65E7\u51ED\u636E",
              onChange: function(next) {
                clearS[1](next);
              }
            })
          ),
          h(
            C.Field,
            { h, label: "\u786E\u8BA4\u77ED\u8BED", hint: "\u624B\u8F93\u300C" + PHRASE + "\u300D\u4EE5\u786E\u8BA4\u4F60\u7406\u89E3\u540E\u679C" },
            h("input", {
              className: "wbv-input",
              type: "text",
              autoComplete: "off",
              "aria-label": "\u786E\u8BA4\u77ED\u8BED",
              placeholder: PHRASE,
              value: phraseS[0],
              onChange: function(e) {
                phraseS[1](e.target.value);
              }
            })
          )
        ),
        h(N.Notice, { h, kind: "error", text: msgS[0] }),
        h(
          "div",
          { className: "wbv-modal-foot" },
          h("span", { className: "wbv-grow wbv-muted" }, "\u6309\u94AE\u8981\u7B49\u4E09\u4E2A\u8F93\u5165\u6846\u90FD\u586B\u5BF9\u624D\u4F1A\u53D8\u53EF\u7528\u3002"),
          h(C.Btn, { h, disabled: busyS[0], onClick: close }, "\u53D6\u6D88"),
          // 破坏性按钮直接写文字：共享 iconLabel 在按钮里会把长文案视觉隐藏，
          // 只剩一个图标的小方块，既看不出要做什么，也容易误点。
          h(
            C.Btn,
            { h, kind: "danger", disabled: !ready, onClick: submit },
            busyS[0] ? "\u91CD\u5EFA\u4E2D\u2026" : "\u91CD\u5EFA\u4FDD\u9669\u7BB1"
          )
        )
      );
      return h("div", { className: "wbv-reset" }, hint, dialog);
    };
  }
});

// wb-shared:disclosure
var require_disclosure2 = __commonJS({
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

// packages/addons/vault/client/views/status/parts.cjs
var require_parts = __commonJS({
  "packages/addons/vault/client/views/status/parts.cjs"(exports2, module2) {
    "use strict";
    var GLYPHS2 = require_icons2().ICONS;
    var C = require_common();
    var N = require_notice();
    var P = require_page();
    var iconLabel = require_icon_label2();
    var SecretField = require_secret_field();
    var ResetGuide = require_reset_guide();
    var createDisclosure = require_disclosure2().createDisclosure;
    var Lock2 = GLYPHS2["lock"];
    var Unlock = GLYPHS2["lock-open"];
    var ShieldPlus2 = GLYPHS2["shield-plus"];
    var Refresh = GLYPHS2["refresh-cw"];
    function renderHead(M, sub, actions) {
      var h = M.h;
      return h(P.PageHead, { h, title: null, sub, actions });
    }
    function renderLoading(M) {
      var h = M.h;
      return h(
        "div",
        { className: "wbv" },
        renderHead(M, "\u6B63\u5728\u8BFB\u53D6\u4FDD\u9669\u7BB1\u72B6\u6001\u2026", null),
        h(C.Empty, { h, text: "\u6B63\u5728\u8BFB\u53D6\u4FDD\u9669\u7BB1\u72B6\u6001\u2026" })
      );
    }
    function renderError(M) {
      var h = M.h;
      return h(
        "div",
        { className: "wbv" },
        renderHead(M, "\u8BFB\u53D6\u72B6\u6001\u5931\u8D25\uFF0C\u53EF\u4EE5\u91CD\u8BD5\uFF1B\u53E3\u4EE4\u4E0E\u51ED\u636E\u4E0D\u4F1A\u56E0\u6B64\u4E22\u5931\u3002", [
          h(C.Btn, { h, key: "retry", onClick: M.refresh }, iconLabel(h, Refresh, "\u91CD\u8BD5", { short: true }))
        ]),
        h(N.Notice, { h, kind: "error", text: M.error })
      );
    }
    function renderSetup(M) {
      var h = M.h;
      var snap = M.snap;
      return h(
        "div",
        { className: "wbv" },
        renderHead(M, "\u53E3\u4EE4\u53EA\u7528\u4E8E\u6D3E\u751F\u5BC6\u94A5\uFF0C\u4E0D\u4F1A\u843D\u5E93\uFF1B\u5FD8\u8BB0\u53E3\u4EE4\u65E0\u6CD5\u6062\u590D\u5DF2\u4FDD\u5B58\u7684\u51ED\u636E\u3002", [
          h(C.Pill, { h, kind: "warn", key: "state" }, "\u5C1A\u672A\u521D\u59CB\u5316")
        ]),
        h(N.Notice, { h, kind: "info", text: "\u4E3B\u53E3\u4EE4\u662F\u4FDD\u9669\u7BB1\u552F\u4E00\u7684\u94A5\u5319\uFF1A\u4E0D\u843D\u5E93\u3001\u4E0D\u4E0A\u4E91\uFF0C\u5FD8\u8BB0\u540E\u65E0\u6CD5\u6062\u590D\u5DF2\u4FDD\u5B58\u7684\u51ED\u636E\uFF1B\u521B\u5EFA\u540E\u8BF7\u5728\u6240\u6709\u8BBE\u5907\u4E0A\u4F7F\u7528\u540C\u4E00\u4E2A\u4E3B\u53E3\u4EE4\u3002" }),
        h(
          P.Card,
          { h, title: "\u521B\u5EFA\u4FDD\u9669\u7BB1", icon: ShieldPlus2 },
          h(
            "div",
            { className: "wbv-form-grid", ref: M.setupBox },
            h(
              C.Field,
              { h, label: "\u4E3B\u53E3\u4EE4\uFF08\u81F3\u5C11 12 \u4F4D\uFF09", hint: "\u7528\u4E8E\u6D3E\u751F\u5BC6\u94A5\uFF0C\u8BF7\u81EA\u884C\u59A5\u5584\u4FDD\u5B58" },
              h(SecretField, {
                h,
                autoComplete: "new-password",
                ariaLabel: "\u4E3B\u53E3\u4EE4",
                value: snap.pass,
                show: snap.showMain,
                onChange: M.setPass,
                onToggle: function() {
                  M.setShow("showMain", !snap.showMain);
                },
                autoFocus: true,
                onKeyDown: function(e) {
                  if (!M.enterPressed(e)) return;
                  e.preventDefault();
                  var box = M.setupBox.current;
                  var next = box && box.querySelector ? box.querySelector('input[aria-label="\u786E\u8BA4\u53E3\u4EE4"]') : null;
                  if (next && next.focus) next.focus();
                }
              })
            ),
            h(
              C.Field,
              { h, label: "\u786E\u8BA4\u53E3\u4EE4" },
              h(SecretField, {
                h,
                autoComplete: "new-password",
                ariaLabel: "\u786E\u8BA4\u53E3\u4EE4",
                value: snap.pass2,
                show: snap.showConfirm,
                onChange: M.setPass2,
                onToggle: function() {
                  M.setShow("showConfirm", !snap.showConfirm);
                },
                onKeyDown: function(e) {
                  if (!M.enterPressed(e)) return;
                  e.preventDefault();
                  M.setupNow();
                }
              })
            )
          ),
          h(N.Notice, { h, kind: "error", text: snap.msg }),
          h(
            "div",
            { className: "wbv-form-actions" },
            h("span", { className: "wbv-grow" }),
            h(
              C.Btn,
              { h, kind: "primary", disabled: snap.busy, onClick: M.setupNow },
              iconLabel(h, ShieldPlus2, snap.busy ? "\u521D\u59CB\u5316\u4E2D\u2026" : "\u521B\u5EFA\u4FDD\u9669\u7BB1", { short: true })
            )
          )
        )
      );
    }
    function renderLocked(M) {
      var h = M.h;
      var snap = M.snap;
      return h(
        "div",
        { className: "wbv wbv-lock-screen" },
        h("div", { className: "wbv-lock-shape", "aria-hidden": true }, h(Unlock, { size: 28 })),
        h("h2", { className: "wbv-lock-title" }, "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A"),
        h(
          "p",
          { className: "wbv-lock-hint" },
          "\u8F93\u5165\u4E3B\u53E3\u4EE4\u89E3\u9501\u3002\u89E3\u9501\u72B6\u6001\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u8FDB\u7A0B\u5185\u5B58\uFF0C\u7A7A\u95F2\u8D85\u65F6\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002"
        ),
        h(
          "div",
          { className: "wbv-form-grid" },
          h(
            C.Field,
            { h, label: "\u4E3B\u53E3\u4EE4" },
            h(SecretField, {
              h,
              autoComplete: "current-password",
              ariaLabel: "\u4E3B\u53E3\u4EE4",
              value: snap.pass,
              show: snap.showUnlock,
              onChange: M.setPass,
              onToggle: function() {
                M.setShow("showUnlock", !snap.showUnlock);
              },
              autoFocus: true,
              onKeyDown: function(e) {
                if (!M.enterPressed(e)) return;
                e.preventDefault();
                M.unlockNow();
              }
            })
          )
        ),
        h(N.Notice, { h, kind: "error", text: snap.msg }),
        h(
          "div",
          { className: "wbv-form-actions wbv-lock-foot" },
          h("span", { className: "wbv-grow wbv-muted" }, "\u8FDE\u7EED\u5931\u8D25 5 \u6B21\u4F1A\u9501\u5B9A 5 \u5206\u949F\uFF1B\u4E3B\u53E3\u4EE4\u4E0E\u5176\u5B83\u8BBE\u5907\u4E0D\u4E00\u81F4\u65F6\u540C\u6837\u62A5\u300C\u53E3\u4EE4\u9519\u8BEF\u300D\u3002"),
          h(
            C.Btn,
            { h, kind: "primary", disabled: snap.busy, onClick: M.unlockNow },
            iconLabel(h, Unlock, snap.busy ? "\u89E3\u9501\u4E2D\u2026" : "\u89E3\u9501", { short: true })
          )
        ),
        h(ResetGuide, { h, C, api: M.api, React: M.React, onDone: M.refresh })
      );
    }
    function renderStats(M, half) {
      var h = M.h;
      var status = M.status;
      return h(
        "div",
        { className: "wbv-stats" + (half ? " wbv-stats-half" : "") },
        h(P.Stat, { h, icon: GLYPHS2["key-round"], label: "\u51ED\u636E\u6570\u91CF", value: status.secretCount || 0 }),
        h(P.Stat, { h, icon: GLYPHS2["folder"], label: "\u51ED\u636E\u96C6\u7EC4\u6570\u91CF", value: status.groupCount || 0 }),
        h(P.Stat, { h, icon: GLYPHS2["hash"], label: "\u4E3B\u53E3\u4EE4\u6307\u7EB9", value: status.passphraseHint || "\u2014", hint: "\u5404\u8BBE\u5907\u663E\u793A\u4E00\u81F4\u5373\u540C\u4E00\u4E2A\u4E3B\u53E3\u4EE4" }),
        h(P.Stat, { h, icon: GLYPHS2["history"], label: "\u4E0A\u6B21\u89E3\u9501", value: C.fmtTime(status.lastUnlockAt, M.lang) })
      );
    }
    var FINGERPRINT_SUB = "\u7531\u4E3B\u53E3\u4EE4\u6D3E\u751F\uFF0C\u7528\u6765\u6838\u5BF9\u5404\u8BBE\u5907\u662F\u5426\u540C\u4E00\u4E2A\u53E3\u4EE4\uFF1Bagent \u53EA\u80FD\u770B\u5230\u540D\u79F0\u548C\u5907\u6CE8\uFF0C\u67E5\u770B\u660E\u6587\u5FC5\u987B\u7531\u4F60\u5728\u754C\u9762\u4E0A\u64CD\u4F5C\u3002";
    function renderFingerprint(M, folded) {
      var h = M.h;
      var hint = M.status.passphraseHint || "\u2014";
      if (!folded) return h(N.Notice, { h, kind: "info", text: "\u4E3B\u53E3\u4EE4\u6307\u7EB9 " + hint + "\uFF1A" + FINGERPRINT_SUB });
      var D = createDisclosure(M.React && M.React.createElement ? M.React : { createElement: h });
      return h(
        D.Disclosure,
        { title: "\u4E3B\u53E3\u4EE4\u6307\u7EB9\u8BF4\u660E", meta: hint },
        h("div", { className: "wbv-muted" }, FINGERPRINT_SUB)
      );
    }
    function renderLegacy(M) {
      var h = M.h;
      var legacy = M.status.legacy;
      if (!legacy || legacy.unreadable !== true) return null;
      return h(N.Notice, {
        h,
        kind: "warn",
        text: "\u7559\u6709 " + (M.status.secretCount || 0) + " \u6761\u91CD\u5EFA\u524D\u7684\u51ED\u636E\uFF08\u65E7\u53E3\u4EE4\u6307\u7EB9 " + (legacy.passphraseHint || "\u2014") + "\uFF09\uFF0C\u5F53\u524D\u4E3B\u53E3\u4EE4\u89E3\u4E0D\u5F00\u5B83\u4EEC\uFF1B\u5B83\u4EEC\u7684\u660E\u6587\u8981\u7B49\u7528\u5F53\u65F6\u7684\u4E3B\u53E3\u4EE4\u91CD\u5EFA\u65F6\u624D\u8BFB\u5F97\u51FA\u6765\u3002"
      });
    }
    function renderMsg(M) {
      var h = M.h;
      return h(N.Notice, { h, kind: "error", text: M.snap.msg });
    }
    module2.exports = {
      renderHead,
      renderLoading,
      renderError,
      renderSetup,
      renderLocked,
      renderStats,
      renderFingerprint,
      renderLegacy,
      renderMsg
    };
  }
});

// packages/addons/vault/client/views/status/wide.cjs
var require_wide = __commonJS({
  "packages/addons/vault/client/views/status/wide.cjs"(exports2, module2) {
    "use strict";
    var State = require_state();
    var Parts = require_parts();
    var GLYPHS2 = require_icons2().ICONS;
    var C = require_common();
    var iconLabel = require_icon_label2();
    module2.exports = function StatusWide(props) {
      var M = State.useModel(props, "wide");
      if (M.loading) return Parts.renderLoading(M);
      if (M.error) return Parts.renderError(M);
      if (!M.status || !M.status.initialized) return Parts.renderSetup(M);
      var h = M.h;
      if (M.status.locked) return Parts.renderLocked(M);
      return h(
        "div",
        { className: "wbv" },
        Parts.renderHead(M, "\u660E\u6587\u53EA\u5728\u672C\u673A\u89E3\u9501\u540E\u53EF\u89C1\uFF1B\u4E0B\u65B9\u662F\u6982\u51B5\u4E0E\u5FEB\u6377\u64CD\u4F5C\u3002", [
          h(C.Pill, { h, kind: "ok", key: "state" }, iconLabel(h, GLYPHS2["lock-open"], "\u5DF2\u89E3\u9501")),
          h(
            C.Btn,
            { h, key: "lock", onClick: function() {
              M.run(function() {
                return C.call(M.api, "vault.lock");
              });
            } },
            iconLabel(h, GLYPHS2["lock"], "\u7ACB\u5373\u9501\u5B9A", { short: true })
          )
        ]),
        Parts.renderStats(M, false),
        Parts.renderFingerprint(M, false),
        Parts.renderLegacy(M),
        Parts.renderMsg(M)
      );
    };
  }
});

// packages/addons/vault/client/views/status.cjs
var require_status = __commonJS({
  "packages/addons/vault/client/views/status.cjs"(exports2, module2) {
    "use strict";
    module2.exports = require_wide();
  }
});

// packages/addons/vault/client/views/status/compact.cjs
var require_compact = __commonJS({
  "packages/addons/vault/client/views/status/compact.cjs"(exports2, module2) {
    "use strict";
    var State = require_state();
    var Parts = require_parts();
    var GLYPHS2 = require_icons2().ICONS;
    var C = require_common();
    var iconLabel = require_icon_label2();
    module2.exports = function StatusCompact(props) {
      var M = State.useModel(props, "compact");
      if (M.loading) return Parts.renderLoading(M);
      if (M.error) return Parts.renderError(M);
      if (!M.status || !M.status.initialized) return Parts.renderSetup(M);
      var h = M.h;
      if (M.status.locked) return Parts.renderLocked(M);
      return h(
        "div",
        { className: "wbv" },
        Parts.renderHead(M, null, [
          h(C.Pill, { h, kind: "ok", key: "state" }, iconLabel(h, GLYPHS2["lock-open"], "\u5DF2\u89E3\u9501")),
          h(
            C.Btn,
            { h, key: "lock", onClick: function() {
              M.run(function() {
                return C.call(M.api, "vault.lock");
              });
            } },
            iconLabel(h, GLYPHS2["lock"], "\u7ACB\u5373\u9501\u5B9A", { short: true })
          )
        ]),
        Parts.renderStats(M, true),
        Parts.renderFingerprint(M, false),
        Parts.renderLegacy(M),
        Parts.renderMsg(M)
      );
    };
  }
});

// packages/addons/vault/client/views/status/narrow.cjs
var require_narrow = __commonJS({
  "packages/addons/vault/client/views/status/narrow.cjs"(exports2, module2) {
    "use strict";
    var State = require_state();
    var Parts = require_parts();
    var GLYPHS2 = require_icons2().ICONS;
    var C = require_common();
    var iconLabel = require_icon_label2();
    module2.exports = function StatusNarrow(props) {
      var M = State.useModel(props, "narrow");
      if (M.loading) return Parts.renderLoading(M);
      if (M.error) return Parts.renderError(M);
      if (!M.status || !M.status.initialized) return Parts.renderSetup(M);
      var h = M.h;
      if (M.status.locked) return Parts.renderLocked(M);
      return h(
        "div",
        { className: "wbv" },
        Parts.renderHead(M, null, [
          h(C.Pill, { h, kind: "ok", key: "state" }, iconLabel(h, GLYPHS2["lock-open"], "\u5DF2\u89E3\u9501")),
          h(
            C.Btn,
            { h, key: "lock", onClick: function() {
              M.run(function() {
                return C.call(M.api, "vault.lock");
              });
            } },
            iconLabel(h, GLYPHS2["lock"], "\u7ACB\u5373\u9501\u5B9A", { short: true })
          )
        ]),
        Parts.renderStats(M, true),
        Parts.renderFingerprint(M, true),
        Parts.renderLegacy(M),
        Parts.renderMsg(M)
      );
    };
  }
});

// packages/addons/vault/client/ui/kinds.cjs
var require_kinds = __commonJS({
  "packages/addons/vault/client/ui/kinds.cjs"(exports2, module2) {
    "use strict";
    var Icons = require_icons2();
    var KIND_LABEL = {
      password: "\u5BC6\u7801",
      account: "\u8D26\u53F7",
      phone: "\u624B\u673A\u53F7",
      id_card: "\u8EAB\u4EFD\u8BC1\u53F7",
      token: "Token | Key",
      app_password: "\u6388\u6743\u7801",
      text: "\u6587\u672C",
      other: "\u5176\u5B83"
    };
    var KIND_ICON = {
      password: "key-round",
      account: "user-round",
      phone: "smartphone",
      id_card: "id-card",
      token: "ticket",
      app_password: "book-key",
      text: "align-left",
      other: "tag"
    };
    var CREATABLE_KINDS = ["password", "account", "phone", "id_card", "token", "app_password", "text", "other"];
    var KIND_ALIAS = { api_key: "token" };
    function normalizeKind(kind) {
      var value = String(kind == null ? "" : kind);
      return KIND_ALIAS[value] || value;
    }
    function kindsOf(row) {
      var list = [];
      if (row && Array.isArray(row.kinds) && row.kinds.length) list = row.kinds.slice();
      else if (row && row.kind) list = [row.kind];
      var seen = [];
      list.forEach(function(kind) {
        var value = normalizeKind(kind);
        if (value && seen.indexOf(value) < 0) seen.push(value);
      });
      return seen;
    }
    function kindEntries(list) {
      var arr = Array.isArray(list) ? list : list ? [list] : [];
      var seen = {};
      var out = [];
      arr.forEach(function(kind) {
        var id = normalizeKind(kind);
        if (!id || seen[id]) return;
        seen[id] = true;
        out.push({ id, label: KIND_LABEL[id] || id });
      });
      if (!out.length) return [{ id: "other", label: KIND_LABEL.other }];
      return out;
    }
    function kindLabels(list) {
      return kindEntries(list).map(function(entry) {
        return entry.label;
      });
    }
    function kindsText(list) {
      return kindLabels(list).join(" / ");
    }
    function kindPills(hh, kinds) {
      return hh("div", { className: "wbv-chips" }, kindEntries(kinds).map(function(entry) {
        return hh(
          "span",
          { key: entry.id, className: "wbv-pill k-" + entry.id, title: entry.label },
          hh(Icons.Icon, { name: KIND_ICON[entry.id] || KIND_ICON.other, size: "inline", "aria-hidden": true }),
          hh("span", { className: "wbv-pill-text" }, entry.label)
        );
      }));
    }
    function matchesKinds(row, picked) {
      var want = picked || [];
      if (!want.length) return false;
      var kinds = kindsOf(row);
      if (!kinds.length) return want.indexOf("other") >= 0;
      return kinds.some(function(kind) {
        return want.indexOf(kind) >= 0;
      });
    }
    function toggleKind(list, kind) {
      var arr = (list || []).slice();
      var at = arr.indexOf(kind);
      if (at >= 0) arr.splice(at, 1);
      else arr.push(kind);
      return arr;
    }
    function kindChecks(hh, selected, onToggle, label) {
      var picked = selected || [];
      return hh("div", { className: "wbv-check-list", role: "group", "aria-label": label || "\u51ED\u636E\u7C7B\u578B\uFF08\u53EF\u591A\u9009\uFF09" }, CREATABLE_KINDS.map(function(kind) {
        return hh(
          "label",
          { key: kind, className: "wbv-check" },
          hh("input", {
            type: "checkbox",
            checked: picked.indexOf(kind) >= 0,
            onChange: function() {
              onToggle(kind);
            }
          }),
          hh(
            "span",
            { className: "wbv-check-text" },
            hh(Icons.Icon, { name: KIND_ICON[kind] || KIND_ICON.other, size: "inline", "aria-hidden": true }),
            hh("span", null, KIND_LABEL[kind] || kind)
          )
        );
      }));
    }
    module2.exports = {
      KIND_LABEL,
      KIND_ICON,
      CREATABLE_KINDS,
      KIND_ALIAS,
      kindsOf,
      kindEntries,
      kindLabels,
      kindsText,
      kindPills,
      matchesKinds,
      toggleKind,
      kindChecks
    };
  }
});

// packages/addons/vault/client/ui/lock.cjs
var require_lock = __commonJS({
  "packages/addons/vault/client/ui/lock.cjs"(exports2, module2) {
    "use strict";
    var L = require_vault_lock().create({
      prefix: "wbv",
      Icon: require_icons2().ICONS.lock,
      title: { zh: "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A", en: "Vault is locked" },
      hint: {
        zh: "\u8BF7\u5148\u5728\u300C\u4FDD\u9669\u7BB1\u300D\u9875\u89E3\u9501\uFF1B\u89E3\u9501\u540E\u672C\u9875\u4F1A\u81EA\u52A8\u6062\u590D\u5217\u8868\u4E0E\u8BE6\u60C5\u3002",
        en: "Unlock it on the Vault page first; this page recovers automatically once unlocked."
      }
    });
    var C = require_common();
    var N = require_notice();
    var SecretField = require_secret_field();
    function Gate(props) {
      var h = props.h;
      var React = props.React;
      var api = props.api;
      var label = props.title || "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A";
      var hint = props.hint || "\u8F93\u5165\u4E3B\u53E3\u4EE4\u89E3\u9501\u3002\u89E3\u9501\u72B6\u6001\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u8FDB\u7A0B\u5185\u5B58\uFF0C\u7A7A\u95F2\u8D85\u65F6\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002";
      var valueS = React.useState("");
      var showS = React.useState(false);
      var busyS = React.useState(false);
      var errS = React.useState(props.error || "");
      function submit(e) {
        if (e && typeof e.preventDefault === "function") e.preventDefault();
        if (busyS[0] || !valueS[0]) return;
        busyS[1](true);
        errS[1]("");
        C.call(api, "vault.unlock", { passphrase: valueS[0] }).then(function() {
          busyS[1](false);
          valueS[1]("");
          if (props.onUnlocked) props.onUnlocked();
        }).catch(function(err) {
          busyS[1](false);
          errS[1](C.errText(err));
        });
      }
      return h(
        "div",
        { className: "wbv-gate" },
        h("div", { className: "wbv-gate-title" }, label),
        h("p", { className: "wbv-gate-hint" }, hint),
        h(N.Notice, { h, kind: "error", text: errS[0] }),
        h(
          "form",
          {
            className: "wbv-gate-form",
            onSubmit: submit
          },
          h(
            C.Field,
            { h, label: "\u4E3B\u53E3\u4EE4" },
            h(SecretField, {
              h,
              show: showS[0],
              value: valueS[0],
              autoFocus: true,
              autoComplete: "current-password",
              placeholder: "\u8F93\u5165\u4E3B\u53E3\u4EE4",
              onChange: function(v) {
                valueS[1](v);
              },
              onToggle: function() {
                showS[1](!showS[0]);
              }
            })
          ),
          h(
            "div",
            { className: "wbv-gate-foot" },
            h(C.Btn, { h, kind: "primary", type: "submit" }, busyS[0] ? "\u89E3\u9501\u4E2D\u2026" : "\u89E3\u9501")
          )
        )
      );
    }
    var API = {
      POLL_MS: L.POLL_MS,
      prefix: L.prefix,
      use: function(opts) {
        return L.use(Object.assign({ pollMs: API.POLL_MS }, opts));
      },
      Panel: L.Panel,
      Gate,
      styles: L.styles
    };
    module2.exports = API;
  }
});

// packages/addons/vault/client/ui/panel.cjs
var require_panel = __commonJS({
  "packages/addons/vault/client/ui/panel.cjs"(exports2, module2) {
    "use strict";
    var PS = require_panel_host();
    function createStage(React, h) {
      var store = PS.createStore();
      return {
        store,
        /** 视图根：基础内容 + 所有打开的面板。 */
        host: function(content) {
          return h(PS.PanelHost, { h, React, store }, content);
        },
        /**
         * 打开（或更新）一层面板。同一个 id 已在栈里时：它在栈顶就原地替换（避免闪一下），
         * 否则先 pop 再 push，保证新面板落在最上面。
         */
        open: function(spec) {
          if (!spec || !spec.id) return null;
          var existing = store.find(spec.id);
          if (existing) {
            if (store.top() === existing) return store.replace(spec);
            store.pop(spec.id);
          }
          return store.push(spec);
        },
        /** 按 id 关掉一层；不存在时是空操作（解锁/切后台会重复调用）。 */
        close: function(id) {
          if (!store.find(id)) return null;
          return store.pop(id);
        },
        has: function(id) {
          return !!store.find(id);
        },
        depth: function() {
          return store.depth();
        },
        /** 关掉栈顶，返回被关掉的那层（返回键用）。 */
        popTop: function() {
          return store.pop();
        },
        topKind: function() {
          var top = store.top();
          return top ? top.kind || "bottom" : "";
        }
      };
    }
    function useStage(React, h) {
      var created = React.useState(function() {
        return createStage(React, h);
      });
      return created[0];
    }
    module2.exports = {
      createStage,
      useStage,
      styles: PS.styles,
      PanelHost: PS.PanelHost
    };
  }
});

// packages/addons/vault/client/ui/ask-passphrase.cjs
var require_ask_passphrase = __commonJS({
  "packages/addons/vault/client/ui/ask-passphrase.cjs"(exports2, module2) {
    "use strict";
    var SecretField = require_secret_field();
    var Dialog = require_dialog().Dialog;
    var N = require_notice();
    module2.exports = function AskPassphraseModal(props) {
      var h = props.h;
      var C = props.C;
      return h(
        Dialog,
        {
          h,
          React: props.React,
          title: props.title || "\u8F93\u5165\u4E3B\u53E3\u4EE4",
          titleId: "wbv-ask-passphrase-title",
          icon: "lock-keyhole",
          onClose: props.busy ? null : props.onCancel,
          closeOnEscape: !props.busy,
          closeOnMask: !props.busy,
          busy: props.busy,
          // 首焦点交给输入框（下面 SecretField 的 autoFocus），不要落在对话框容器上。
          autoFocus: false
        },
        props.hint ? h("p", { className: "wbv-modal-sub" }, props.hint) : null,
        h(
          "div",
          { className: "wbv-modal-body" },
          h(
            C.Field,
            { h, label: props.label || "\u4E3B\u53E3\u4EE4" },
            h(SecretField, {
              h,
              autoFocus: true,
              autoComplete: "current-password",
              value: props.value,
              disabled: props.busy,
              show: props.show,
              ariaLabel: props.label || "\u4E3B\u53E3\u4EE4",
              onChange: props.onChange,
              onToggle: props.onToggle,
              onKeyDown: function(e) {
                if (e.key === "Enter" && props.value && !props.busy) props.onConfirm();
              }
            })
          ),
          props.error ? h(N.Notice, { h, kind: "error", text: props.error }) : null
        ),
        h(
          "div",
          { className: "wbv-modal-foot" },
          h(C.Btn, { h, disabled: props.busy, onClick: props.onCancel }, "\u53D6\u6D88"),
          h(C.Btn, { h, kind: "primary", disabled: props.busy || !props.value, onClick: props.onConfirm }, props.busy ? "\u5904\u7406\u4E2D\u2026" : "\u786E\u8BA4")
        )
      );
    };
  }
});

// packages/addons/vault/client/ui/reveal.cjs
var require_reveal = __commonJS({
  "packages/addons/vault/client/ui/reveal.cjs"(exports2, module2) {
    "use strict";
    var Dialog = require_dialog().Dialog;
    var AskPassphrase = require_ask_passphrase();
    var N = require_notice();
    var AUTO_HIDE_SECONDS = 30;
    var TICK_MS = 1e3;
    var REVEAL_ID = "vault-reveal";
    function isLockedText(text) {
      return /保险箱已锁定|请先解锁/.test(String(text || ""));
    }
    module2.exports = function useReveal(ctx) {
      var React = ctx.React;
      var h = ctx.h;
      var api = ctx.api;
      var C = ctx.C;
      var onError = ctx.onError || function() {
      };
      var onNotice = ctx.onNotice || function() {
      };
      var onLocked = ctx.onLocked || null;
      var stage = ctx.stage || null;
      var revealS = React.useState(null);
      var unlockS = React.useState(null);
      var pendingS = React.useState(null);
      var noteS = React.useState("");
      var busyS = React.useState(false);
      var leftS = React.useState(0);
      var openRef = React.useRef(null);
      var leftRef = React.useRef(0);
      var noteRef = React.useRef("");
      var timers = React.useRef({ auto: null, tick: null });
      var triggerRef = React.useRef(null);
      leftRef.current = leftS[0];
      noteRef.current = noteS[0];
      function clipApi() {
        if (typeof navigator === "undefined" || !navigator.clipboard) return null;
        var clip = navigator.clipboard;
        return typeof clip.writeText === "function" ? clip : null;
      }
      function setNote(text) {
        noteRef.current = text;
        noteS[1](text);
      }
      function clearTimers() {
        if (timers.current.auto) {
          clearTimeout(timers.current.auto);
          timers.current.auto = null;
        }
        if (timers.current.tick) {
          clearInterval(timers.current.tick);
          timers.current.tick = null;
        }
      }
      function arm() {
        clearTimers();
        leftRef.current = AUTO_HIDE_SECONDS;
        leftS[1](AUTO_HIDE_SECONDS);
        timers.current.tick = setInterval(function() {
          leftRef.current = Math.max(0, leftRef.current - 1);
          leftS[1](leftRef.current);
        }, TICK_MS);
        timers.current.auto = setTimeout(function() {
          hide("auto");
        }, AUTO_HIDE_SECONDS * TICK_MS);
      }
      function clearClipboardQuiet() {
        var clip = clipApi();
        if (!clip) return;
        try {
          Promise.resolve(clip.writeText("")).catch(function() {
          });
        } catch (e) {
        }
      }
      function hide(reason) {
        var cur = openRef.current;
        clearTimers();
        openRef.current = null;
        revealS[1](null);
        leftS[1](0);
        noteS[1]("");
        noteRef.current = "";
        if (stage) stage.close(REVEAL_ID);
        if (cur && cur.copied) clearClipboardQuiet();
        if (reason === "auto") onNotice("\u660E\u6587\u5DF2\u81EA\u52A8\u9690\u85CF\u3002");
        else if (reason === "background") onNotice("\u5207\u6362\u5230\u540E\u53F0\uFF0C\u660E\u6587\u5DF2\u6536\u56DE\u3002");
        var trigger = triggerRef.current;
        triggerRef.current = null;
        if (reason !== "lock" && trigger && typeof trigger.focus === "function") {
          try {
            trigger.focus();
          } catch (e) {
          }
        }
      }
      function closeReveal() {
        hide("user");
      }
      function extend() {
        if (!openRef.current) return;
        setNote("");
        arm();
      }
      function copy() {
        var cur = openRef.current;
        if (!cur) return;
        var clip = clipApi();
        if (!clip) {
          setNote("\u5F53\u524D\u73AF\u5883\u6CA1\u6709\u526A\u8D34\u677F\u6743\u9650\uFF0C\u8BF7\u624B\u52A8\u9009\u4E2D\u590D\u5236\u3002");
          return;
        }
        Promise.resolve(clip.writeText(cur.secret)).then(function() {
          if (!openRef.current) return;
          openRef.current = Object.assign({}, openRef.current, { copied: true });
          revealS[1](openRef.current);
          setNote("\u5DF2\u590D\u5236\uFF0C\u7528\u5B8C\u8BF7\u70B9\u300C\u6E05\u7A7A\u526A\u8D34\u677F\u300D\u3002");
        }, function() {
          setNote("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u4E2D\u590D\u5236\u3002");
        });
      }
      function clearClipboard() {
        var clip = clipApi();
        if (!clip) {
          setNote("\u5F53\u524D\u73AF\u5883\u6CA1\u6709\u526A\u8D34\u677F\u6743\u9650\uFF0C\u65E0\u6CD5\u6E05\u7A7A\u3002");
          return;
        }
        Promise.resolve(clip.writeText("")).then(function() {
          if (openRef.current) {
            openRef.current = Object.assign({}, openRef.current, { copied: false });
            revealS[1](openRef.current);
          }
          setNote("\u526A\u8D34\u677F\u5DF2\u6E05\u7A7A\u3002");
        }, function() {
          setNote("\u6E05\u7A7A\u5931\u8D25\uFF0C\u8BF7\u590D\u5236\u4E00\u6BB5\u65E0\u5173\u6587\u672C\u8986\u76D6\u3002");
        });
      }
      function renderBar() {
        return h(
          "div",
          { className: "wbv-reveal-bar" },
          h(
            "span",
            { className: "wbv-reveal-count", role: "status", "aria-live": "polite" },
            "\u660E\u6587\u5C06\u5728 " + leftRef.current + " \u79D2\u540E\u81EA\u52A8\u9690\u85CF"
          ),
          h(C.Btn, { h, kind: "ghost", onClick: extend }, "\u7EE7\u7EED\u663E\u793A")
        );
      }
      function renderBody() {
        var cur = openRef.current;
        if (!cur) return null;
        return h(
          "div",
          { className: "wbv-reveal" },
          renderBar(),
          h("div", { className: "wbv-secret", tabIndex: 0, "aria-label": "\u51ED\u636E\u660E\u6587" }, cur.secret),
          h(N.Notice, {
            h,
            kind: "warn",
            text: "\u660E\u6587\u663E\u793A\u5728\u5C4F\u5E55\u4E0A\u65F6\uFF0C\u907F\u514D\u622A\u5C4F\u6216\u5171\u4EAB\u5C4F\u5E55\uFF1B\u5173\u95ED\u5F39\u5C42\u5373\u6E05\u7A7A\u3002"
          }),
          h("p", { className: "wbv-reveal-note", role: "status" }, noteRef.current || "\u660E\u6587\u4E0D\u4F1A\u5199\u5165\u65E5\u5FD7\uFF0C\u4E5F\u4E0D\u4F1A\u8FDB URL\u3002")
        );
      }
      function renderFoot() {
        if (!openRef.current) return null;
        return h(
          "div",
          { className: "wbv-modal-foot" },
          h(C.Btn, { h, onClick: copy }, "\u590D\u5236"),
          h(C.Btn, { h, onClick: clearClipboard }, "\u6E05\u7A7A\u526A\u8D34\u677F"),
          h("span", { className: "wbv-grow" }),
          h(C.Btn, { h, kind: "primary", onClick: closeReveal }, "\u5173\u95ED")
        );
      }
      function openPanel() {
        stage.open({
          id: REVEAL_ID,
          kind: ctx.narrow ? "bottom" : "dialog",
          title: "\u51ED\u636E\u660E\u6587 \xB7 " + (openRef.current ? openRef.current.name : ""),
          dismissible: true,
          maskLabel: "\u5173\u95ED\u660E\u6587",
          render: renderBody,
          footer: renderFoot
        });
      }
      function show(row, retried) {
        if (!row) return;
        busyS[1](true);
        noteS[1]("");
        noteRef.current = "";
        triggerRef.current = typeof document !== "undefined" ? document.activeElement : null;
        C.call(api, "vault.secretReveal", { id: row.id }).then(function(r) {
          busyS[1](false);
          openRef.current = { id: row.id, name: row.name, secret: r && r.secret || "", copied: false };
          revealS[1](openRef.current);
          arm();
          if (stage) openPanel();
        }).catch(function(e) {
          busyS[1](false);
          var text = C.errText(e);
          if (isLockedText(text)) {
            if (onLocked) {
              onLocked(text);
              onNotice("\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF0C\u8BF7\u5148\u89E3\u9501\u3002");
              return;
            }
            if (!retried) {
              pendingS[1]({ id: row.id, name: row.name, retried: true });
              unlockS[1]({ value: "", busy: false, error: "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF0C\u8F93\u5165\u4E3B\u53E3\u4EE4\u540E\u4F1A\u81EA\u52A8\u7EE7\u7EED\u67E5\u770B\u3002", show: false });
              return;
            }
          }
          onError(text);
        });
      }
      function cancelUnlock() {
        if (unlockS[0] && unlockS[0].busy) return;
        unlockS[1](null);
        pendingS[1](null);
      }
      function confirmUnlock() {
        var u = unlockS[0];
        if (!u || !u.value) return;
        unlockS[1](Object.assign({}, u, { busy: true, error: "" }));
        C.call(api, "vault.unlock", { passphrase: u.value }).then(function() {
          var p = pendingS[0];
          unlockS[1](null);
          pendingS[1](null);
          if (p) show(p, true);
        }).catch(function(e) {
          unlockS[1](Object.assign({}, u, { busy: false, error: C.errText(e) }));
        });
      }
      React.useEffect(function() {
        if (typeof document === "undefined" || !document.addEventListener) return void 0;
        function onVisibility() {
          if (document.hidden && openRef.current) hide("background");
        }
        document.addEventListener("visibilitychange", onVisibility);
        return function() {
          document.removeEventListener("visibilitychange", onVisibility);
          clearTimers();
        };
      }, []);
      var overlay = null;
      if (!stage && revealS[0]) {
        overlay = h(Dialog, {
          h,
          React,
          title: "\u51ED\u636E\u660E\u6587 \xB7 " + revealS[0].name,
          titleId: "wbv-reveal-title",
          onClose: closeReveal
        }, h("div", { className: "wbv-modal-body" }, renderBody()), renderFoot());
      }
      var view = h(
        "div",
        { className: "wbv-reveal-host" },
        unlockS[0] ? h(AskPassphrase, {
          h,
          React,
          C,
          title: "\u89E3\u9501\u4FDD\u9669\u7BB1",
          hint: "\u89E3\u9501\u72B6\u6001\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u8FDB\u7A0B\u5185\u5B58\uFF0C\u7A7A\u95F2\u8D85\u65F6\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002",
          label: "\u4E3B\u53E3\u4EE4",
          value: unlockS[0].value,
          busy: unlockS[0].busy,
          error: unlockS[0].error,
          show: unlockS[0].show,
          onChange: function(v) {
            unlockS[1](Object.assign({}, unlockS[0], { value: v }));
          },
          onToggle: function() {
            unlockS[1](Object.assign({}, unlockS[0], { show: !unlockS[0].show }));
          },
          onCancel: cancelUnlock,
          onConfirm: confirmUnlock
        }) : null,
        overlay
      );
      return {
        show,
        close: closeReveal,
        busy: busyS[0],
        view,
        /** 明文是否正在屏幕上（视图切屏/锁定时用来判断要不要先收回）。 */
        isOpen: function() {
          return !!openRef.current;
        },
        secondsLeft: function() {
          return leftRef.current;
        }
      };
    };
    module2.exports.AUTO_HIDE_SECONDS = AUTO_HIDE_SECONDS;
    module2.exports.REVEAL_ID = REVEAL_ID;
  }
});

// wb-shared:search-picker
var require_search_picker = __commonJS({
  "wb-shared:search-picker"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Asearch-picker \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "search-picker")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 search-picker\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["search-picker"];
  }
});

// packages/addons/vault/client/views/secrets-form.cjs
var require_secrets_form = __commonJS({
  "packages/addons/vault/client/views/secrets-form.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var P = require_page();
    var K = require_kinds();
    var FormDialog = require_dialog().FormDialog;
    var SecretField = require_secret_field();
    var Switch = require_switch().Switch;
    function renderSecretForm(ctx) {
      var h = ctx.h;
      var React = ctx.React;
      var formS = ctx.formS;
      var showSecretS = ctx.showSecretS;
      var fillS = ctx.fillS;
      var busyS = ctx.busyS;
      var msgS = ctx.msgS;
      var save = ctx.save;
      var closeForm = ctx.closeForm;
      return h(FormDialog, {
        h,
        React,
        title: formS[0].id ? "\u7F16\u8F91\u51ED\u636E" : "\u65B0\u589E\u51ED\u636E",
        titleId: "wbv-secret-form-title",
        icon: formS[0].id ? "pencil" : "plus",
        bodyClassName: "wbv-modal-body",
        steps: [
          {
            key: "basic",
            label: "\u57FA\u672C\u4FE1\u606F",
            hint: "\u540D\u79F0\u4E0E\u7C7B\u578B",
            render: function(hh) {
              return hh(
                "div",
                { className: "wbctl-form" },
                hh(
                  C.Field,
                  { h: hh, label: "\u540D\u79F0" },
                  hh(P.Input, {
                    h: hh,
                    value: formS[0].name,
                    placeholder: "\u5982 \u5DE5\u4F5C\u90AE\u7BB1 / GitHub",
                    onChange: function(e) {
                      formS[1](Object.assign({}, formS[0], { name: e.target.value }));
                    }
                  })
                ),
                hh(
                  C.Field,
                  { h: hh, label: "\u7C7B\u578B\uFF08\u53EF\u591A\u9009\uFF09", hint: "\u81F3\u5C11\u4E00\u4E2A\uFF1B\u540C\u4E00\u6761\u51ED\u636E\u53EF\u540C\u65F6\u662F\u8D26\u53F7\u4E0E\u5BC6\u7801" },
                  K.kindChecks(hh, formS[0].kinds, function(kind) {
                    var next = K.toggleKind(formS[0].kinds, kind);
                    formS[1](Object.assign({}, formS[0], {
                      kinds: next,
                      multiline: next.indexOf("text") >= 0
                    }));
                  })
                )
              );
            },
            validate: function() {
              if (!formS[0].name.trim()) return "\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A";
              return (formS[0].kinds || []).length ? "" : "\u7C7B\u578B\u81F3\u5C11\u8981\u9009\u4E00\u4E2A";
            }
          },
          {
            key: "secret",
            label: "\u660E\u6587\u4E0E\u5907\u6CE8",
            hint: "\u5FC5\u586B",
            render: function(hh) {
              return hh(
                "div",
                { className: "wbctl-form" },
                (formS[0].kinds || []).indexOf("text") >= 0 ? hh(
                  "div",
                  { className: "full" },
                  hh(
                    C.Field,
                    { h: hh, label: "\u5185\u5BB9\u683C\u5F0F", hint: "\u591A\u884C\u4F1A\u539F\u6837\u4FDD\u5B58\u6362\u884C\u4E0E\u7A7A\u884C\uFF0C\u9002\u5408\u5907\u7528\u7801\u3001\u8BF4\u660E\u3001\u8DEF\u7531\u4FE1\u606F" },
                    hh(Switch, {
                      h: hh,
                      checked: formS[0].multiline === true,
                      label: formS[0].multiline ? "\u591A\u884C" : "\u5355\u884C",
                      onChange: function() {
                        formS[1](Object.assign({}, formS[0], { multiline: formS[0].multiline !== true }));
                      }
                    })
                  )
                ) : null,
                hh(
                  "div",
                  { className: "full" },
                  hh(
                    C.Field,
                    {
                      h: hh,
                      label: "\u660E\u6587",
                      hint: formS[0].id ? "\u5DF2\u56DE\u586B\u5F53\u524D\u660E\u6587\uFF08\u9ED8\u8BA4\u906E\u853D\uFF0C\u70B9\u53F3\u4FA7\u773C\u775B\u67E5\u770B\uFF09\uFF1B\u4FDD\u5B58\u540E\u8986\u76D6\u539F\u503C" : "\u660E\u6587\u53EA\u5728\u672C\u673A\u52A0\u5BC6\u4FDD\u5B58\uFF0C\u4E0D\u4F1A\u8FDB\u65E5\u5FD7"
                    },
                    hh(SecretField, {
                      h: hh,
                      show: showSecretS[0],
                      value: formS[0].secret,
                      multiline: formS[0].multiline === true,
                      placeholder: formS[0].id ? fillS[0] ? "\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u660E\u6587\u2026" : "\u5F53\u524D\u660E\u6587" : formS[0].multiline ? "\u6574\u6BB5\u6587\u672C\uFF0C\u53EF\u6362\u884C" : "\u5BC6\u7801 / \u624B\u673A\u53F7 / \u8BC1\u4EF6\u53F7 / token",
                      onChange: function(v) {
                        formS[1](Object.assign({}, formS[0], { secret: v }));
                      },
                      onToggle: function() {
                        showSecretS[1](!showSecretS[0]);
                      }
                    })
                  )
                ),
                hh(
                  "div",
                  { className: "full" },
                  hh(
                    C.Field,
                    { h: hh, label: "\u5907\u6CE8", hint: "\u975E\u654F\u611F\u4FE1\u606F\uFF08\u7528\u6237\u540D\u3001URL\u3001\u8FC7\u671F\u63D0\u9192\uFF09" },
                    hh(P.Input, {
                      h: hh,
                      value: formS[0].note || "",
                      placeholder: "\u4F8B\u5982\uFF1A\u7528\u6237\u540D\u3001URL\u3001\u8FC7\u671F\u63D0\u9192",
                      onChange: function(e) {
                        formS[1](Object.assign({}, formS[0], { note: e.target.value }));
                      }
                    })
                  )
                )
              );
            },
            validate: function() {
              if (fillS[0]) return "\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u660E\u6587\uFF0C\u8BF7\u7A0D\u5019";
              return formS[0].secret ? "" : "\u8BF7\u586B\u5199\u660E\u6587";
            }
          }
        ],
        submitting: busyS[0] || fillS[0],
        error: msgS[0],
        onClose: busyS[0] ? null : closeForm,
        onSubmit: function() {
          save(false);
        },
        submitText: "\u4FDD\u5B58",
        cancelText: "\u53D6\u6D88",
        nextText: "\u4E0B\u4E00\u6B65",
        backText: "\u4E0A\u4E00\u6B65"
      });
    }
    module2.exports = { renderSecretForm };
  }
});

// packages/addons/vault/client/views/secrets-dialogs.cjs
var require_secrets_dialogs = __commonJS({
  "packages/addons/vault/client/views/secrets-dialogs.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var P = require_page();
    var Dialog = require_dialog().Dialog;
    var ConfirmDialog = require_dialog().ConfirmDialog;
    var AskPassphrase = require_ask_passphrase();
    function renderUnlock(ctx) {
      var h = ctx.h;
      var unlockS = ctx.unlockS;
      if (!unlockS[0]) return null;
      return h(AskPassphrase, {
        h,
        React: ctx.React,
        C,
        title: "\u89E3\u9501\u4FDD\u9669\u7BB1",
        hint: "\u89E3\u9501\u72B6\u6001\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u8FDB\u7A0B\u5185\u5B58\uFF0C\u7A7A\u95F2\u8D85\u65F6\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002",
        label: "\u4E3B\u53E3\u4EE4",
        value: unlockS[0].value,
        busy: unlockS[0].busy,
        error: unlockS[0].error,
        show: unlockS[0].show,
        onChange: function(v) {
          unlockS[1](Object.assign({}, unlockS[0], { value: v }));
        },
        onToggle: function() {
          unlockS[1](Object.assign({}, unlockS[0], { show: !unlockS[0].show }));
        },
        onCancel: function() {
          if (unlockS[0].busy) return;
          unlockS[1](null);
          if (ctx.fillPendingS[0]) {
            ctx.fillPendingS[1](null);
            ctx.closeForm();
            ctx.msgS[1]("\u5DF2\u5173\u95ED\u7F16\u8F91\uFF1A\u67E5\u770B\u5F53\u524D\u660E\u6587\u9700\u8981\u5148\u89E3\u9501\u3002");
          }
        },
        onConfirm: ctx.confirmUnlock
      });
    }
    function renderSetsOf(ctx) {
      var h = ctx.h;
      var d = ctx.setsOfS[0];
      if (!d) return null;
      var setIndex = ctx.setIndex;
      var items = (d.row.setIds || []).map(function(id) {
        return { id, name: setIndex[id] && setIndex[id].name || id, count: setIndex[id] ? setIndex[id].count : 0 };
      }).sort(function(a, b) {
        return String(a.name).localeCompare(String(b.name), "zh-Hans-CN");
      });
      return h(
        Dialog,
        {
          h,
          React: ctx.React,
          title: "\u6240\u5C5E\u51ED\u636E\u96C6",
          titleId: "wbv-sets-of-title",
          onClose: function() {
            ctx.setsOfS[1](null);
          },
          closeLabel: "\u5173\u95ED"
        },
        h("p", { className: "wbv-modal-sub" }, "\u300C" + d.row.name + "\u300D\u5171 " + items.length + " \u4E2A\u51ED\u636E\u96C6\uFF1B\u51ED\u636E\u96C6\u5F52\u5C5E\u5728\u300C\u51ED\u636E\u96C6\u300D\u9875\u4FEE\u6539\u3002"),
        items.length ? h(
          "div",
          { className: "wbv-chips wbv-sets-of" },
          items.map(function(item) {
            return h(
              "span",
              { key: item.id, className: "wbv-chip", title: item.name + " \xB7 " + item.count + " \u6761" },
              h("span", null, item.name),
              h("span", { className: "wbv-muted" }, item.count + " \u6761")
            );
          })
        ) : h(C.Empty, { h, text: "\u672A\u52A0\u5165\u4EFB\u4F55\u51ED\u636E\u96C6" }),
        h(
          "div",
          { className: "wbv-modal-foot" },
          h(C.Btn, { h, onClick: function() {
            ctx.setsOfS[1](null);
          } }, "\u5173\u95ED")
        )
      );
    }
    function renderDelete(ctx) {
      var h = ctx.h;
      var delS = ctx.delS;
      if (!delS[0]) return null;
      return h(ConfirmDialog, {
        h,
        React: ctx.React,
        title: "\u5220\u9664\u51ED\u636E\u300C" + delS[0].row.name + "\u300D\uFF1F",
        message: "\u7ED1\u5B9A\u5B83\u7684\u8FDE\u63A5\u5668\u4F1A\u5931\u6548\uFF1B\u5220\u9664\u540E\u660E\u6587\u65E0\u6CD5\u6062\u590D\u3002",
        confirmText: "\u786E\u8BA4\u5220\u9664",
        busyText: "\u5220\u9664\u4E2D\u2026",
        busy: ctx.busyS[0],
        onCancel: function() {
          if (!ctx.busyS[0]) delS[1](null);
        },
        onConfirm: ctx.confirmRemove
      });
    }
    module2.exports = { renderUnlock, renderSetsOf, renderDelete };
  }
});

// packages/addons/vault/client/views/secrets/parts.cjs
var require_parts2 = __commonJS({
  "packages/addons/vault/client/views/secrets/parts.cjs"(exports2, module2) {
    "use strict";
    var Icons = require_icons2();
    var GLYPHS2 = Icons.ICONS;
    var C = require_common();
    var N = require_notice();
    var P = require_page();
    var iconLabel = require_icon_label2();
    var K = require_kinds();
    var renderSecretForm = require_secrets_form().renderSecretForm;
    var D = require_secrets_dialogs();
    var Eye2 = GLYPHS2["eye"];
    var Pencil2 = GLYPHS2["pencil"];
    var Trash2 = GLYPHS2["trash-2"];
    var Folders = GLYPHS2["folder"];
    var SearchPicker = require_search_picker();
    var Lock2 = require_lock();
    var KIND_ITEMS = K.CREATABLE_KINDS.map(function(kind) {
      return { id: kind, name: K.KIND_LABEL[kind] || kind };
    });
    var KIND_TEXTS = {
      all: "\u51ED\u636E\u7C7B\u578B",
      selected: "\u5DF2\u9009",
      clear: "\u6E05\u7A7A",
      selectAll: "\u5168\u9009",
      searchPlaceholder: "\u641C\u7D22\u7C7B\u578B",
      empty: "\u6CA1\u6709\u53EF\u9009\u7C7B\u578B",
      noMatch: "\u6CA1\u6709\u5339\u914D\u7684\u7C7B\u578B",
      noMore: "\u5171 " + K.CREATABLE_KINDS.length + " \u79CD\u7C7B\u578B"
    };
    function renderKindPicker(M) {
      var h = M.h;
      return h(SearchPicker, {
        h: M.h,
        React: M.React,
        mode: "multi",
        selectAll: true,
        label: "\u7C7B\u578B",
        title: "\u51ED\u636E\u7C7B\u578B",
        items: KIND_ITEMS,
        selected: M.pickedKinds,
        autoFocus: false,
        classes: { root: "wbv-filter", btn: "wbv-filter-btn", btnOn: "on", menu: "wbv-filter-menu" },
        texts: KIND_TEXTS,
        onChange: function(next) {
          M.setKinds(next);
        }
      });
    }
    function renderToolbar(M) {
      var h = M.h;
      return h(
        P.Toolbar,
        { h },
        h(P.Input, {
          h,
          className: "wbv-search",
          placeholder: "\u641C\u7D22\u540D\u79F0\u3001\u5907\u6CE8\u6216\u51ED\u636E\u96C6",
          "aria-label": "\u641C\u7D22\u51ED\u636E",
          value: M.snap.q,
          onChange: function(e) {
            M.setQ(e.target.value);
          },
          onKeyDown: function(e) {
            if (e.key === "Enter") M.load();
          }
        }),
        renderKindPicker(M),
        h("span", { className: "wbv-toolbar-tail" })
      );
    }
    function noteOf(meta) {
      if (!meta) return "";
      if (meta.note) return String(meta.note);
      return [meta.username, meta.url].filter(Boolean).join(" \xB7 ");
    }
    function emptyForm() {
      return { id: "", name: "", kinds: ["password"], secret: "", note: "", multiline: false, setId: "", groupId: "" };
    }
    function metaOf(row) {
      try {
        return JSON.parse(row.meta || "{}");
      } catch (e) {
        return {};
      }
    }
    function columnsFor(tier) {
      if (tier === "mid") {
        return [
          { key: "name", label: "\u540D\u79F0" },
          { key: "note", label: "\u5907\u6CE8" },
          { key: "ops", label: "\u64CD\u4F5C", align: "right" }
        ];
      }
      return [
        { key: "name", label: "\u540D\u79F0" },
        { key: "kind", label: "\u7C7B\u578B", className: "wbv-c-kind" },
        { key: "note", label: "\u5907\u6CE8" },
        { key: "used", label: "\u6700\u8FD1\u4F7F\u7528", className: "wbv-c-used" },
        { key: "ops", label: "\u64CD\u4F5C", align: "right" }
      ];
    }
    function kindAnchor(M, row) {
      var h = M.h;
      var kinds = K.kindsOf(row);
      var first = K.kindEntries(kinds)[0];
      return h(
        "span",
        { className: "wbv-cell-kind", title: K.kindsText(kinds) },
        h(Icons.Icon, { name: K.KIND_ICON[first.id] || K.KIND_ICON.other, size: "inline" })
      );
    }
    function renderRow(M, row) {
      var h = M.h;
      var meta = metaOf(row);
      var withKind = M.tier !== "mid";
      return h(
        "tr",
        { key: row.id },
        h(
          "td",
          null,
          h("div", { className: "wbv-cell-name" }, kindAnchor(M, row), h("div", { className: "wbv-cell-main" }, row.name)),
          h("div", { className: "wbv-cell-sub" }, row.id)
        ),
        withKind ? h("td", { className: "wbv-c-kind", title: K.kindsText(K.kindsOf(row)) }, K.kindPills(h, K.kindsOf(row))) : null,
        h("td", null, noteOf(meta) || "\u2014"),
        withKind ? h("td", { className: "wbv-c-used" }, C.fmtTime(row.lastUsedAt, M.lang)) : null,
        h("td", null, h(
          "div",
          { className: "wbv-actions" },
          h(C.Btn, { h, kind: "ghost", onClick: function() {
            M.revealRow(row);
          } }, iconLabel(h, Eye2, "\u67E5\u770B")),
          h(C.Btn, { h, kind: "ghost", onClick: function() {
            M.startEdit(row);
          } }, iconLabel(h, Pencil2, "\u7F16\u8F91")),
          // 凭据集信息改到操作列：一条凭据可能挂十几个凭据集，铺在列表里会把行高撑成好几行。
          h(C.Btn, {
            h,
            kind: "ghost",
            title: "\u67E5\u770B\u6240\u5C5E\u51ED\u636E\u96C6",
            "aria-label": "\u67E5\u770B\u6240\u5C5E\u51ED\u636E\u96C6",
            onClick: function() {
              M.openSets(row);
            }
          }, iconLabel(h, Folders, "\u6240\u5C5E\u51ED\u636E\u96C6")),
          h(C.Btn, { h, kind: "ghost wbv-delete", onClick: function() {
            M.remove(row);
          } }, iconLabel(h, Trash2, "\u5220\u9664"))
        ))
      );
    }
    function renderTable(M, rows) {
      var h = M.h;
      return h(P.DataTable, { h: M.h, label: "\u51ED\u636E\u5217\u8868", columns: columnsFor(M.tier), rows, renderRow: function(row) {
        return renderRow(M, row);
      } });
    }
    function renderCards(M, rows, detailed) {
      var h = M.h;
      return h("div", { className: "wbv-cards" }, rows.map(function(row) {
        return h("button", {
          key: row.id,
          type: "button",
          className: "wbv-card-btn",
          onClick: function() {
            M.openRow(row);
          }
        }, h(P.CardRow, {
          h,
          rowId: row.id,
          // 标题本身带行锚图标：卡片档与表格档同一枚图标，不是另起一套映射。
          title: h(M.React.Fragment, null, kindAnchor(M, row), h("span", { className: "wbv-card-row-title-text" }, row.name)),
          badges: K.kindPills(h, K.kindsOf(row)),
          meta: detailed ? "\u6700\u8FD1\u4F7F\u7528 " + (row.lastUsedAt ? C.fmtTime(row.lastUsedAt, M.lang) : "\u4ECE\u672A\u4F7F\u7528") : ""
        }));
      }));
    }
    function renderDetailBody(M) {
      var h = M.h;
      var row = M.snap.activeRow;
      if (!row) return null;
      var meta = metaOf(row);
      return h(
        M.React.Fragment,
        null,
        h("div", { className: "wbv-detail-title" }, row.name),
        h("div", { className: "wbv-detail-meta" }, K.kindPills(h, K.kindsOf(row))),
        h(
          "div",
          { className: "wbv-field" },
          h("span", { className: "wbv-field-label" }, "\u5907\u6CE8"),
          h("div", { className: "wbv-field-value" }, noteOf(meta) || "\u672A\u586B\u5199")
        ),
        h(
          "div",
          { className: "wbv-field" },
          h("span", { className: "wbv-field-label" }, "\u6700\u8FD1\u4F7F\u7528"),
          h(
            "div",
            { className: "wbv-field-value" },
            row.lastUsedAt ? C.fmtTime(row.lastUsedAt, M.lang) : "\u4ECE\u672A\u4F7F\u7528"
          )
        ),
        h(
          "div",
          { className: "wbv-muted" },
          "\u660E\u6587\u4E0D\u5728\u8FD9\u91CC\u94FA\u5F00\uFF1A\u70B9\u4E0B\u65B9\u300C\u67E5\u770B\u660E\u6587\u300D\u5728\u72EC\u7ACB\u62BD\u5C49\u91CC\u770B\uFF0C30 \u79D2\u540E\u81EA\u52A8\u9690\u85CF\u3002"
        )
      );
    }
    function renderDetailFoot(M) {
      var h = M.h;
      var row = M.snap.activeRow;
      if (!row) return null;
      return h(
        "div",
        { className: "wbv-modal-foot" },
        h(C.Btn, { h, kind: "primary", onClick: function() {
          M.revealRow(row);
        } }, iconLabel(h, Eye2, "\u67E5\u770B\u660E\u6587")),
        h(C.Btn, { h, onClick: function() {
          M.startEdit(row);
        } }, iconLabel(h, Pencil2, "\u7F16\u8F91")),
        h(C.Btn, { h, onClick: function() {
          M.openSets(row);
        } }, iconLabel(h, Folders, "\u6240\u5C5E\u51ED\u636E\u96C6")),
        h(C.Btn, { h, kind: "danger", onClick: function() {
          M.remove(row);
        } }, iconLabel(h, Trash2, "\u5220\u9664"))
      );
    }
    function renderLockedNotice(M) {
      if (!M.locked || !M.lockedInline) return null;
      var h = M.h;
      return h(N.Notice, { h: M.h, kind: "error", text: "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF1A\u65B0\u589E\u3001\u7F16\u8F91\u548C\u67E5\u770B\u660E\u6587\u90FD\u9700\u8981\u5148\u7528\u4E3B\u53E3\u4EE4\u89E3\u9501\u3002\u70B9\u53F3\u4E0A\u89D2\u300C\u89E3\u9501\u300D\uFF0C\u6216\u76F4\u63A5\u4FDD\u5B58\u65F6\u6309\u63D0\u793A\u89E3\u9501\u3002" });
    }
    function renderListBody(M, rows, onEmptyAction) {
      var h = M.h;
      if (M.snap.loading) return h(C.Empty, { h, text: "\u8BFB\u53D6\u4E2D\u2026" });
      var picked = M.snap.kinds || [];
      if (!picked.length) {
        return h(P.EmptyState, {
          h,
          icon: GLYPHS2["tag"],
          title: "\u672A\u9009\u62E9\u7C7B\u578B",
          hint: "\u7C7B\u578B\u7B5B\u9009\u91CC\u81F3\u5C11\u8981\u52FE\u9009\u4E00\u79CD\u7C7B\u578B\uFF1B\u70B9\u300C\u5168\u9009\u300D\u53EF\u4EE5\u6062\u590D\u663E\u793A\u5168\u90E8\u51ED\u636E\u3002"
        });
      }
      if (!rows.length) {
        return h(P.EmptyState, {
          h,
          icon: M.filtered ? GLYPHS2["search"] : GLYPHS2["key-round"],
          title: M.filtered ? "\u6CA1\u6709\u5339\u914D\u7684\u51ED\u636E" : "\u8FD8\u6CA1\u6709\u51ED\u636E",
          hint: M.filtered ? "\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u7C7B\u578B\u8BD5\u8BD5\u3002" : "\u65B0\u589E\u4E00\u6761\u540E\uFF0C\u628A\u5B83\u52A0\u5165\u51ED\u636E\u96C6\uFF1B\u7AD9\u70B9\u8D26\u53F7\u4F1A\u81EA\u52A8\u7528\u8D26\u53F7 id \u4F5C\u4E3A\u51ED\u636E\u96C6\u540D\uFF0C\u5E76\u628A\u767B\u5F55\u540D\u5199\u8FDB\u8D26\u53F7\u3002"
        }, M.filtered ? null : onEmptyAction);
      }
      return M.cardList ? renderCards(M, rows, M.tier === "compact") : renderTable(M, rows);
    }
    function renderOverlays(M, opts) {
      var h = M.h;
      var skipForm = !!(opts && opts.skipForm);
      return [
        M.snap.editing && !skipForm ? renderSecretForm({
          h,
          React: M.React,
          formS: M.formS,
          showSecretS: M.showSecretS,
          fillS: M.fillS,
          busyS: M.busyS,
          msgS: M.msgS,
          save: M.save,
          closeForm: M.closeForm
        }) : null,
        D.renderUnlock({
          h,
          React: M.React,
          unlockS: M.unlockS,
          fillPendingS: M.fillPendingS,
          closeForm: M.closeForm,
          confirmUnlock: M.confirmUnlock,
          msgS: M.msgS
        }),
        D.renderSetsOf({ h, React: M.React, setsOfS: M.setsOfS, setIndex: M.setIndex }),
        D.renderDelete({ h, React: M.React, delS: M.delS, busyS: M.busyS, confirmRemove: M.confirmRemove })
      ];
    }
    function renderReveal(M) {
      return M.reveal.view;
    }
    function renderLoading(M) {
      var h = M.h;
      return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h, text: "\u6B63\u5728\u8BFB\u53D6\u4FDD\u9669\u7BB1\u72B6\u6001\u2026" }));
    }
    function renderGateBase(M) {
      var h = M.h;
      return h(
        "div",
        { className: "wbv wbv-gate-base" },
        h(Lock2.Gate, {
          h,
          React: M.React,
          C,
          api: M.api,
          error: M.guard.error,
          onUnlocked: function() {
            M.refreshGuard();
            M.load();
          }
        })
      );
    }
    function renderErrorNotice(M) {
      var h = M.h;
      return h(N.Notice, { h: M.h, kind: "error", text: M.snap.error || M.snap.msg });
    }
    function renderCreateButton(M, label) {
      var h = M.h;
      return h(C.Btn, { h, kind: "primary", onClick: M.startCreate }, iconLabel(h, GLYPHS2["plus"], label || "\u65B0\u589E\u51ED\u636E", { short: true }));
    }
    module2.exports = {
      noteOf,
      emptyForm,
      metaOf,
      KIND_ITEMS,
      KIND_TEXTS,
      renderKindPicker,
      renderToolbar,
      columnsFor,
      kindAnchor,
      renderRow,
      renderTable,
      renderCards,
      renderDetailBody,
      renderDetailFoot,
      renderLockedNotice,
      renderListBody,
      renderOverlays,
      renderReveal,
      renderLoading,
      renderGateBase,
      renderErrorNotice,
      renderCreateButton
    };
  }
});

// packages/addons/vault/client/views/secrets/state.cjs
var require_state2 = __commonJS({
  "packages/addons/vault/client/views/secrets/state.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var GLYPHS2 = require_icons2().ICONS;
    var K = require_kinds();
    var P = require_page();
    var Lock2 = require_lock();
    var Panel = require_panel();
    var Reveal = require_reveal();
    var Store = require_store();
    var iconLabel = require_icon_label2();
    var SearchPicker = require_search_picker();
    var Parts = require_parts2();
    var VIEW_KEY = "secrets";
    var DETAIL_ID = "vault-secret-detail";
    var FILTER_ID = "vault-secret-filter";
    var GATE_ID = "vault-gate";
    var REVEAL_ID = "vault-reveal";
    var PANEL_IDS = [GATE_ID, DETAIL_ID, REVEAL_ID, FILTER_ID];
    var stages = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var stageFallback = null;
    function stageOf(props) {
      var key = props.api;
      if (!stages || !key || typeof key !== "object" && typeof key !== "function") {
        if (!stageFallback) stageFallback = Panel.createStage(props.React, props.h);
        return stageFallback;
      }
      var hit = stages.get(key);
      if (!hit) {
        hit = Panel.createStage(props.React, props.h);
        stages.set(key, hit);
      }
      return hit;
    }
    var ledgers = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var models = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var ledgerFallback = { seq: 0, settled: "" };
    function ledgerOf(api) {
      if (!ledgers || !api || typeof api !== "object" && typeof api !== "function") return ledgerFallback;
      var hit = ledgers.get(api);
      if (!hit) {
        hit = { seq: 0, settled: "" };
        ledgers.set(api, hit);
      }
      return hit;
    }
    function init() {
      return {
        loading: true,
        rows: [],
        error: "",
        q: "",
        // 类型筛选默认全选：与「不筛选」等价，用户取消勾选后才真正收窄。
        kinds: K.CREATABLE_KINDS.slice(),
        status: null,
        sets: [],
        form: Parts.emptyForm(),
        editing: false,
        showSecret: false,
        busy: false,
        msg: "",
        unlock: null,
        // { value, busy, error, show } 解锁弹层
        filling: false,
        // 编辑时正在回填当前明文
        fillPending: null,
        // { row, retried } 锁定后要回填的那一条
        del: null,
        // { row } 删除确认弹层
        setsOf: null,
        // { row } 所属凭据集弹层
        activeRow: null,
        // 当前详情行：宽/中档由面板读它，窄屏直接靠它切「详情屏」
        setFilter: "",
        // 中档左栏的凭据集筛选（空串 = 全部）
        step: 0,
        // 窄屏新增/编辑的分步索引（0 类型 / 1 字段 / 2 归属分组）
        guard: null
        // 上一次壳记下的守卫快照，换档首帧直接沿用
      };
    }
    function useModel(props, tier) {
      var h = props.h;
      var api = props.api;
      var lang = props.lang || "zh";
      var React = props.React;
      var slot = Store.slot(api, VIEW_KEY, init);
      var snap = Store.use(React, slot);
      var guard = Lock2.use({ api, C, React });
      var ledger = ledgerOf(api);
      var scroll = Store.scrollProps(React, ledger);
      var stage = stageOf(props);
      var cardList = tier === "compact" || tier === "narrow";
      function set(patch) {
        return Store.write(slot, patch);
      }
      function now() {
        return slot.value;
      }
      var reveal = Reveal({
        api,
        C,
        React,
        h,
        stage,
        scroll,
        narrow: cardList,
        onError: function(text) {
          set({ msg: text });
        },
        onNotice: function(text) {
          set({ msg: text });
        },
        // 取明文时才撞上锁定：交给锁层（它固定在栈顶，任何弹层都盖不过去）。
        onLocked: function() {
          guard.refresh();
        }
      });
      var lastGuard = snap.guard;
      var g = guard.ready ? { ready: true, locked: Boolean(guard.locked), initialized: Boolean(guard.initialized), error: guard.error || "" } : lastGuard || { ready: false, locked: true, initialized: false, error: "" };
      function isLockedText(text) {
        return /保险箱已锁定|请先解锁/.test(String(text || ""));
      }
      function load() {
        if (g.locked) {
          set({ loading: false, rows: [], error: "" });
          return;
        }
        var seq = ledger.seq += 1;
        set({ loading: true });
        Promise.all([
          // 类型不走服务端 kind 参数：列表本来就全量返回（不分页），在渲染前按多选结果过滤，
          // 勾选/取消就立即生效，不会出现「请求带的是上一次筛选值」的晚一拍问题。
          // 将来若给凭据列表加分页，必须把这段过滤搬回服务端（listSecrets 的 kinds 数组）。
          C.call(api, "vault.secretList", { q: now().q }),
          C.call(api, "vault.status").catch(function() {
            return null;
          }),
          C.call(api, "vault.setList", {}).catch(function() {
            return { items: [] };
          })
        ]).then(function(r) {
          if (ledger.seq !== seq) return;
          set({
            loading: false,
            rows: r[0] && (r[0].items || r[0].secrets) || [],
            error: "",
            status: r[1],
            sets: r[2] && r[2].items || []
          });
        }).catch(function(e) {
          if (ledger.seq !== seq) return;
          set({ loading: false, rows: [], error: C.errText(e) });
        });
      }
      function resetLocked() {
        ledger.seq += 1;
        reveal.close();
        set({
          loading: false,
          rows: [],
          error: "",
          unlock: null,
          del: null,
          setsOf: null,
          form: Parts.emptyForm(),
          editing: false,
          showSecret: false,
          fillPending: null,
          msg: "",
          activeRow: null,
          step: 0,
          setFilter: ""
        });
      }
      function openFilters() {
        stage.open({
          id: FILTER_ID,
          kind: "bottom",
          title: "\u641C\u7D22\u4E0E\u7B5B\u9009",
          dismissible: true,
          maskLabel: "\u5173\u95ED\u641C\u7D22\u4E0E\u7B5B\u9009",
          render: function() {
            return filterSheet();
          },
          footer: function() {
            return h(
              "div",
              { className: "wbv-sheet-foot" },
              h(C.Btn, { h, onClick: load }, iconLabel(h, GLYPHS2["refresh-cw"], "\u5237\u65B0", { short: true })),
              h(C.Btn, { h, onClick: function() {
                set({ q: "" });
                load();
              } }, "\u6E05\u7A7A\u641C\u7D22"),
              h(C.Btn, {
                h,
                kind: "primary",
                onClick: function() {
                  load();
                  stage.close(FILTER_ID);
                }
              }, "\u5E94\u7528")
            );
          }
        });
      }
      function filterSheet() {
        return h(
          "div",
          { className: "wbv-filter-sheet" },
          h(P.Input, {
            h,
            className: "wbv-search",
            placeholder: "\u641C\u7D22\u540D\u79F0\u3001\u5907\u6CE8\u6216\u51ED\u636E\u96C6",
            "aria-label": "\u641C\u7D22\u51ED\u636E",
            "data-autofocus": "",
            value: now().q,
            onChange: function(e) {
              set({ q: e.target.value });
            },
            onKeyDown: function(e) {
              if (e.key === "Enter") {
                load();
                stage.close(FILTER_ID);
              }
            }
          }),
          h("div", { className: "wbv-filter-sheet-row" }, Parts.renderKindPicker(model))
        );
      }
      function openDetail(row) {
        set({ activeRow: row, msg: "" });
      }
      function closeDetail() {
        set({ activeRow: null });
      }
      function setSetFilter(id) {
        set({ setFilter: id || "" });
      }
      function patchForm(patch) {
        set({ form: Object.assign({}, now().form, patch || {}), msg: "" });
      }
      function setStep(index) {
        set({ step: Math.max(0, Math.min(2, Number(index) || 0)) });
      }
      function openRow(row) {
        set({ activeRow: row });
        stage.open({
          id: DETAIL_ID,
          kind: "full",
          title: "\u51ED\u636E\u8BE6\u60C5",
          dismissible: true,
          maskLabel: "\u8FD4\u56DE\u51ED\u636E\u5217\u8868",
          render: function() {
            return Parts.renderDetailBody(model);
          },
          footer: function() {
            return Parts.renderDetailFoot(model);
          }
        });
      }
      function startCreate() {
        set({ form: Parts.emptyForm(), showSecret: false, editing: true, msg: "", step: 0 });
      }
      function startEdit(row) {
        var meta = Parts.metaOf(row);
        set({
          showSecret: false,
          editing: true,
          msg: "",
          step: 0,
          form: {
            id: row.id,
            name: row.name,
            kinds: K.kindsOf(row),
            secret: "",
            note: Parts.noteOf(meta),
            multiline: meta.multiline === true,
            // 编辑时归属已有集合；改用它走 set 的 secretIds 差量代价太大，改成「只能新增挂靠」：
            // 已挂在某个集合上时把该集合预选上，保存时带 setId 表示「也挂到这里」。
            setId: (row.setIds || [])[0] || "",
            groupId: ""
          }
        });
        fillSecret(row, false);
      }
      function fillSecret(row, retried) {
        set({ filling: true });
        C.call(api, "vault.secretReveal", { id: row.id }).then(function(r) {
          set({ filling: false });
          var old = now().form;
          if (!old || old.id !== row.id || old.secret) return;
          var filled = r && r.secret || "";
          var multi = old.multiline || /[\r\n]/.test(filled);
          set({ form: Object.assign({}, old, { secret: filled, multiline: multi }) });
        }).catch(function(e) {
          set({ filling: false });
          var text = C.errText(e);
          if (isLockedText(text) && !retried) {
            set({ fillPending: { row, retried: true } });
            askUnlock("\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF0C\u8F93\u5165\u4E3B\u53E3\u4EE4\u540E\u4F1A\u81EA\u52A8\u56DE\u586B\u5F53\u524D\u660E\u6587\u3002");
            return;
          }
          set({ msg: "\u6CA1\u80FD\u8BFB\u5230\u5F53\u524D\u660E\u6587\uFF1A" + text });
        });
      }
      function closeForm() {
        set({ editing: false, showSecret: false, fillPending: null, form: Parts.emptyForm() });
      }
      function askUnlock(hint) {
        set({ unlock: { value: "", busy: false, error: hint || "", show: false } });
      }
      function confirmUnlock() {
        var u = now().unlock;
        if (!u || !u.value) return;
        set({ unlock: Object.assign({}, u, { busy: true, error: "" }) });
        C.call(api, "vault.unlock", { passphrase: u.value }).then(function() {
          var p = now().fillPending;
          set({ unlock: null, msg: "", fillPending: null });
          if (p) fillSecret(p.row, true);
          else if (now().editing) save(true);
          else load();
        }).catch(function(e) {
          set({ unlock: Object.assign({}, now().unlock || u, { busy: false, error: C.errText(e) }) });
        });
      }
      function save(alreadyUnlocked) {
        var f = now().form;
        if (!f.name.trim()) return set({ msg: "\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A" });
        if (!f.secret) return set({ msg: "\u8BF7\u586B\u5199\u660E\u6587" });
        var status = now().status;
        if (!alreadyUnlocked && status && status.locked) {
          set({ msg: "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF0C\u8BF7\u5148\u89E3\u9501\u518D\u4FDD\u5B58" });
          askUnlock("\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF0C\u8F93\u5165\u4E3B\u53E3\u4EE4\u540E\u4F1A\u81EA\u52A8\u7EE7\u7EED\u4FDD\u5B58\u3002");
          return;
        }
        set({ busy: true, msg: "" });
        var meta = {};
        var note = (f.note || "").trim();
        if (note) meta.note = note;
        if (f.multiline && (f.kinds || []).indexOf("text") >= 0) meta.multiline = true;
        var payload = { name: f.name.trim(), kinds: f.kinds, meta };
        payload.secret = f.secret;
        if (f.id) payload.id = f.id;
        if (!f.id) {
          if (f.setId) payload.setId = f.setId;
          else if (f.groupId) payload.groupId = f.groupId;
        }
        var p = f.id ? C.call(api, "vault.secretUpdate", payload) : C.call(api, "vault.secretCreate", payload);
        p.then(function() {
          set({ busy: false, editing: false, showSecret: false, form: Parts.emptyForm() });
          load();
        }).catch(function(e) {
          set({ busy: false });
          var text = C.errText(e);
          set({ msg: text });
          load();
          if (isLockedText(text)) askUnlock("\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF0C\u8F93\u5165\u4E3B\u53E3\u4EE4\u540E\u4F1A\u81EA\u52A8\u7EE7\u7EED\u4FDD\u5B58\u3002");
        });
      }
      function remove(row) {
        set({ del: { row } });
      }
      function confirmRemove() {
        var d = now().del;
        if (!d) return;
        set({ busy: true, msg: "" });
        C.call(api, "vault.secretDelete", { id: d.row.id }).then(function() {
          set({ busy: false, del: null });
          load();
        }).catch(function(e) {
          set({ busy: false, msg: C.errText(e) });
        });
      }
      function openSets(row) {
        set({ msg: "", setsOf: { row } });
      }
      function revealRow(row) {
        set({ msg: "" });
        reveal.show(row);
      }
      React.useEffect(function() {
        if (!guard.ready) return;
        var next = { ready: true, locked: Boolean(guard.locked), initialized: Boolean(guard.initialized), error: guard.error || "" };
        var prev = slot.value.guard;
        if (!prev || prev.ready !== next.ready || prev.locked !== next.locked || prev.error !== next.error) set({ guard: next });
        var want = next.locked ? "locked" : "open";
        if (ledger.settled === want) return;
        ledger.settled = want;
        if (next.locked) {
          resetLocked();
          return;
        }
        load();
      }, [guard.ready, guard.locked]);
      React.useEffect(function() {
        if (!g.ready) return;
        if (stage.has(GATE_ID)) stage.close(GATE_ID);
      }, [g.ready, g.locked]);
      React.useEffect(function() {
        var row = slot.value.activeRow;
        if (row) openRow(row);
      }, []);
      React.useEffect(function() {
        return function() {
          PANEL_IDS.forEach(function(id) {
            if (stage.has(id)) stage.close(id);
          });
        };
      }, []);
      var rows = snap.rows || [];
      var pickedKinds = snap.kinds || [];
      var allKindsPicked = pickedKinds.length >= K.CREATABLE_KINDS.length;
      var bySet = snap.setFilter ? rows.filter(function(row) {
        return (row.setIds || []).indexOf(snap.setFilter) >= 0;
      }) : rows;
      var visibleRows = pickedKinds.length ? bySet.filter(function(row) {
        return K.matchesKinds(row, pickedKinds);
      }) : [];
      var setIndex = {};
      (snap.sets || []).forEach(function(s) {
        setIndex[s.id] = { name: s.name, count: Number(s.secretCount || 0) };
      });
      function field(key) {
        return {
          get 0() {
            return slot.value[key];
          },
          1: function(v) {
            var patch = {};
            patch[key] = typeof v === "function" ? v(slot.value[key]) : v;
            set(patch);
          }
        };
      }
      var model = {
        props,
        h,
        React,
        api,
        lang,
        C,
        K,
        tier,
        cardList,
        lockedInline: tier === "wide" || tier === "mid",
        snap,
        guard: g,
        stage,
        reveal,
        rows: visibleRows,
        locked: Boolean(snap.status && snap.status.locked),
        pickedKinds,
        allKindsPicked,
        filtered: Boolean(snap.q || !allKindsPicked),
        setIndex,
        load,
        refreshGuard: function() {
          guard.refresh();
        },
        openFilters,
        openRow,
        openDetail,
        closeDetail,
        patchForm,
        setStep,
        setSetFilter,
        startCreate,
        startEdit,
        closeForm,
        save,
        remove,
        confirmRemove,
        openSets,
        revealRow,
        askUnlock,
        confirmUnlock,
        setQ: function(v) {
          set({ q: v });
        },
        setKinds: function(v) {
          set({ kinds: v });
        },
        formS: field("form"),
        showSecretS: field("showSecret"),
        fillS: field("filling"),
        busyS: field("busy"),
        msgS: field("msg"),
        unlockS: field("unlock"),
        fillPendingS: field("fillPending"),
        delS: field("del"),
        setsOfS: field("setsOf"),
        kindsS: field("kinds"),
        qS: field("q"),
        stepS: field("step")
      };
      if (!models || !api || typeof api !== "object") return model;
      var live = models.get(api);
      if (!live) {
        live = {};
        models.set(api, live);
      }
      Object.keys(live).forEach(function(k) {
        delete live[k];
      });
      model = Object.assign(live, model);
      return model;
    }
    module2.exports = { useModel, noteOf: Parts.noteOf, emptyForm: Parts.emptyForm, KIND_ITEMS: Parts.KIND_ITEMS, KIND_TEXTS: Parts.KIND_TEXTS };
  }
});

// packages/addons/vault/client/views/secrets.cjs
var require_secrets = __commonJS({
  "packages/addons/vault/client/views/secrets.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var GLYPHS2 = require_icons2().ICONS;
    var P = require_page();
    var iconLabel = require_icon_label2();
    var State = require_state2();
    var Parts = require_parts2();
    module2.exports = function SecretsWide(props) {
      var M = State.useModel(props, "wide");
      var h = M.h;
      if (!M.guard.ready) return Parts.renderLoading(M);
      if (M.guard.locked) return Parts.renderGateBase(M);
      return M.stage.host(h(
        "div",
        Object.assign({ className: "wbv" }, M.scroll),
        Parts.renderReveal(M),
        h(P.PageHead, {
          h,
          count: M.snap.loading ? "" : M.rows.length + " \u6761\u51ED\u636E",
          actions: [
            h(C.Btn, { h, key: "refresh", onClick: M.load }, iconLabel(h, GLYPHS2["refresh-cw"], "\u5237\u65B0", { short: true })),
            M.locked ? h(C.Btn, { h, key: "unlock", kind: "primary", onClick: function() {
              M.askUnlock("");
            } }, iconLabel(h, GLYPHS2["lock-open"], "\u89E3\u9501", { short: true })) : null,
            h(C.Btn, { h, key: "create", kind: "primary", onClick: M.startCreate }, iconLabel(h, GLYPHS2["plus"], "\u65B0\u589E\u51ED\u636E", { short: true }))
          ]
        }),
        Parts.renderToolbar(M),
        Parts.renderLockedNotice(M),
        Parts.renderErrorNotice(M),
        Parts.renderListBody(M, M.rows, Parts.renderCreateButton(M)),
        Parts.renderOverlays(M)
      ));
    };
    module2.exports.noteOf = Parts.noteOf;
  }
});

// packages/addons/vault/client/views/lock-screen.cjs
var require_lock_screen = __commonJS({
  "packages/addons/vault/client/views/lock-screen.cjs"(exports2, module2) {
    "use strict";
    var SecretField = require_secret_field();
    var C = require_common();
    var GLYPHS2 = require_icons2().ICONS;
    function biometricAvailable() {
      if (typeof window === "undefined") return false;
      var host = window.__WB_HOST__;
      return !!(host && typeof host.biometricUnlock === "function");
    }
    module2.exports = function LockScreen(props) {
      var h = props.h;
      var React = props.React;
      var api = props.api;
      var title = props.title || "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A";
      var hint = props.hint || "\u4E3B\u53E3\u4EE4\u53EA\u5728\u672C\u673A\u6821\u9A8C\uFF1B\u89E3\u9501\u72B6\u6001\u5B58\u5728\u5F53\u524D\u8FDB\u7A0B\u5185\u5B58\uFF0C\u7A7A\u95F2\u8D85\u65F6\u4F1A\u81EA\u52A8\u9501\u5B9A\u3002";
      var valueS = React.useState("");
      var showS = React.useState(false);
      var busyS = React.useState(false);
      var errS = React.useState("");
      var bioS = React.useState(false);
      function submit() {
        var value = String(valueS[0] || "");
        if (busyS[0]) return;
        if (!value) {
          errS[1]("\u8BF7\u8F93\u5165\u4E3B\u53E3\u4EE4");
          return;
        }
        busyS[1](true);
        errS[1]("");
        C.call(api, "vault.unlock", { passphrase: value }).then(function() {
          busyS[1](false);
          valueS[1]("");
          if (typeof props.onUnlocked === "function") props.onUnlocked();
        }).catch(function(e) {
          busyS[1](false);
          errS[1](C.errText(e));
        });
      }
      function biometric() {
        if (bioS[0]) return;
        bioS[1](true);
        errS[1]("");
        var host = typeof window === "undefined" ? null : window.__WB_HOST__;
        Promise.resolve(host && host.biometricUnlock()).then(function(ok) {
          bioS[1](false);
          if (ok === false) {
            errS[1]("\u7CFB\u7EDF\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u7528\u4E3B\u53E3\u4EE4\u89E3\u9501");
            return;
          }
          if (typeof props.onUnlocked === "function") props.onUnlocked();
        }).catch(function(e) {
          bioS[1](false);
          errS[1](C.errText(e));
        });
      }
      var bio = biometricAvailable();
      return h(
        "div",
        { className: "wbv wbv-lock-screen" + (props.className ? " " + props.className : "") },
        h(
          "div",
          { className: "wbv-lock-shape", "aria-hidden": "true" },
          h(GLYPHS2.lock, { size: 28, strokeWidth: 1.4, "aria-hidden": "true", className: "wbv-svg" })
        ),
        h("h2", { className: "wbv-lock-title" }, title),
        h("p", { className: "wbv-lock-hint" }, hint),
        h(
          "form",
          {
            className: "wbv-gate-form",
            onSubmit: function(e) {
              e.preventDefault();
              submit();
            }
          },
          h(
            C.Field,
            { h, label: "\u4E3B\u53E3\u4EE4" },
            h(SecretField, {
              h,
              value: valueS[0],
              show: showS[0],
              onToggle: function() {
                showS[1](!showS[0]);
              },
              onChange: function(v) {
                valueS[1](v);
              },
              autoFocus: true,
              autoComplete: "current-password",
              placeholder: "\u8F93\u5165\u4E3B\u53E3\u4EE4",
              disabled: busyS[0],
              onKeyDown: function(e) {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submit();
                }
              }
            })
          ),
          errS[0] ? h(C.Notice, { h, kind: "error", text: errS[0] }) : null,
          h(
            "div",
            { className: "wbv-gate-foot" },
            h(
              C.Btn,
              { h, kind: "primary", type: "submit", disabled: busyS[0] },
              busyS[0] ? "\u89E3\u9501\u4E2D\u2026" : "\u89E3\u9501"
            )
          ),
          bio ? h(
            "div",
            { className: "wbv-lock-bio" },
            h(
              C.Btn,
              { h, kind: "ghost", onClick: biometric, disabled: bioS[0] || busyS[0] },
              bioS[0] ? "\u7B49\u5F85\u7CFB\u7EDF\u9A8C\u8BC1\u2026" : "\u7528\u9762\u5BB9 / \u6307\u7EB9\u89E3\u9501"
            )
          ) : null
        ),
        h("p", { className: "wbv-lock-foot" }, "\u660E\u6587\u53D6\u7528\u6C38\u8FDC\u9700\u8981\u8FD9\u4E00\u6B21\u89E3\u9501\uFF1B\u89E3\u9501\u540E 30 \u79D2\u4E0D\u64CD\u4F5C\u4F1A\u81EA\u52A8\u6536\u56DE\u660E\u6587\u3002")
      );
    };
    module2.exports.biometricAvailable = biometricAvailable;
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

// packages/addons/vault/client/ui/clip.cjs
var require_clip = __commonJS({
  "packages/addons/vault/client/ui/clip.cjs"(exports2, module2) {
    "use strict";
    var CLEAR_AFTER_MS = 3e4;
    var timer = null;
    function clipboard() {
      if (typeof navigator === "undefined" || !navigator.clipboard) return null;
      var clip = navigator.clipboard;
      return typeof clip.writeText === "function" ? clip : null;
    }
    function clearLater(text) {
      var clip = clipboard();
      if (!clip) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function() {
        timer = null;
        Promise.resolve(clip.writeText("")).catch(function() {
        });
      }, CLEAR_AFTER_MS);
      if (typeof text !== "string") return;
    }
    function copy(text) {
      var clip = clipboard();
      if (!clip) return Promise.resolve({ ok: false, reason: "\u5F53\u524D\u73AF\u5883\u6CA1\u6709\u526A\u8D34\u677F\u6743\u9650\uFF0C\u8BF7\u624B\u52A8\u9009\u4E2D\u590D\u5236\u3002" });
      var value = String(text === null || text === void 0 ? "" : text);
      if (!value) return Promise.resolve({ ok: false, reason: "\u8FD9\u4E00\u9879\u662F\u7A7A\u7684\uFF0C\u6CA1\u6709\u53EF\u590D\u5236\u7684\u5185\u5BB9\u3002" });
      return Promise.resolve(clip.writeText(value)).then(function() {
        clearLater(value);
        return { ok: true, reason: "" };
      }, function() {
        return { ok: false, reason: "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u4E2D\u590D\u5236\u3002" };
      });
    }
    function clearNow() {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      var clip = clipboard();
      if (!clip) return Promise.resolve(false);
      return Promise.resolve(clip.writeText("")).then(function() {
        return true;
      }, function() {
        return false;
      });
    }
    module2.exports = { copy, clearNow, CLEAR_AFTER_MS };
  }
});

// packages/addons/vault/client/views/secrets/quick.cjs
var require_quick = __commonJS({
  "packages/addons/vault/client/views/secrets/quick.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var clip = require_clip();
    var LOCKED_TEXT = /保险箱已锁定|请先解锁/;
    function note(M, text) {
      if (M && M.msgS) M.msgS[1](text);
    }
    function copySecret(M, row) {
      return C.call(M.api, "vault.secretReveal", { id: row.id }).then(function(r) {
        var secret = r && r.secret || "";
        if (!secret) {
          note(M, "\u8FD9\u4E00\u6761\u6CA1\u6709\u53EF\u590D\u5236\u7684\u660E\u6587\u3002");
          return false;
        }
        return clip.copy(secret).then(function(res) {
          note(M, res.ok ? "\u5DF2\u590D\u5236\u5BC6\u7801\uFF08\u526A\u8D34\u677F 30 \u79D2\u540E\u81EA\u52A8\u6E05\u7A7A\uFF09\u3002" : res.reason);
          return res.ok;
        });
      }, function(e) {
        var text = C.errText(e);
        if (LOCKED_TEXT.test(text)) {
          note(M, "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF0C\u8BF7\u5148\u89E3\u9501\u518D\u590D\u5236\u5BC6\u7801\u3002");
          if (typeof M.askUnlock === "function") M.askUnlock("\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF0C\u8F93\u5165\u4E3B\u53E3\u4EE4\u540E\u5373\u53EF\u590D\u5236\u5BC6\u7801\u3002");
          return false;
        }
        note(M, text);
        return false;
      });
    }
    function menuItems(M, row, opts) {
      var o = opts || {};
      var revealed = typeof M.reveal.isOpen === "function" && M.reveal.isOpen();
      return [
        revealed ? { key: "hide", label: "\u9690\u85CF\u660E\u6587", icon: "eye", onSelect: function() {
          M.reveal.close();
          if (o.onClose) o.onClose();
        } } : { key: "show", label: "\u663E\u793A\u660E\u6587", icon: "eye", onSelect: function() {
          M.reveal.show(row);
          if (o.onClose) o.onClose();
        } },
        { key: "copy-secret", label: "\u590D\u5236\u5BC6\u7801", icon: "key-round", onSelect: function() {
          copySecret(M, row);
          if (o.onClose) o.onClose();
        } },
        { key: "edit", label: "\u7F16\u8F91", icon: "pencil", onSelect: function() {
          if (o.onEdit) o.onEdit(row);
          if (o.onClose) o.onClose();
        } }
      ];
    }
    module2.exports = {
      copySecret,
      menuItems
    };
  }
});

// packages/addons/vault/client/views/secrets/screen.cjs
var require_screen = __commonJS({
  "packages/addons/vault/client/views/secrets/screen.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var N = require_notice();
    var P = require_page();
    var K = require_kinds();
    var GLYPHS2 = require_icons2().ICONS;
    var iconLabel = require_icon_label2();
    var gestures = require_gestures();
    var QuickMenu = require_quick_menu();
    var Quick = require_quick();
    var Parts = require_parts2();
    var CAPTURE_NOTE = "\u9632\u622A\u5C4F\u63D0\u9192\uFF1A\u7CFB\u7EDF\u7EA7\u622A\u5C4F/\u5F55\u5C4F\u65E0\u6CD5\u88AB\u7F51\u9875\u7981\u6B62\u3002\u660E\u6587\u53EA\u5728\u72EC\u7ACB\u5F39\u5C42\u51FA\u73B0\uFF0C30 \u79D2\u540E\u81EA\u52A8\u9690\u85CF\uFF0C\u79BB\u5F00\u9875\u9762\u7ACB\u5373\u6536\u56DE\u3002";
    function metaOf(row) {
      return Parts.metaOf(row);
    }
    function SecretRow(props) {
      var M = props.M;
      var row = props.row;
      var h = M.h;
      var React = M.React;
      var meta = metaOf(row);
      var press = gestures.useLongPress(React, {
        onLongPress: function(point) {
          props.onMenu(row, point);
        }
      });
      function activate(fn) {
        return function() {
          if (press.consume()) return;
          fn();
        };
      }
      return h(
        "div",
        Object.assign({
          className: "wbv-sec",
          "data-row-id": row.id,
          role: "button",
          tabIndex: 0,
          onClick: activate(function() {
            M.openDetail(row);
          }),
          onKeyDown: function(e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              M.openDetail(row);
            }
          }
        }, press.handlers),
        h(P.CardRow, {
          h,
          rowId: row.id,
          // 卡片档与表格档共用同一枚类型图标：窄档列表只有卡片，图标必须挂在名称左侧。
          title: h(React.Fragment, null, Parts.kindAnchor(M, row), h("span", { className: "wbv-card-row-title-text" }, row.name)),
          badges: K.kindPills(h, K.kindsOf(row)),
          // 备注是唯一的口径：旧数据的 meta.username 由 Parts.noteOf 回退拼进来，不再单独占一行。
          meta: Parts.noteOf(meta) || "",
          actions: [
            h(P.IconAction, {
              h,
              Icon: GLYPHS2["key-round"],
              label: "\u590D\u5236\u5BC6\u7801",
              onClick: function(e) {
                if (e && e.stopPropagation) e.stopPropagation();
                Quick.copySecret(M, row);
              }
            }),
            h(P.IconAction, {
              h,
              Icon: GLYPHS2["more-horizontal"],
              label: "\u66F4\u591A\u64CD\u4F5C",
              onClick: function(e) {
                if (e && e.stopPropagation) e.stopPropagation();
                var rect = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : null;
                props.onMenu(row, rect ? { clientX: rect.left, clientY: rect.bottom } : { clientX: 0, clientY: 0 });
              }
            })
          ]
        })
      );
    }
    function SecretList(props) {
      var M = props.M;
      var h = M.h;
      var React = M.React;
      var menuS = React.useState(null);
      function openMenu(row, point) {
        menuS[1]({ row, x: point && point.clientX, y: point && point.clientY });
      }
      var menu = menuS[0];
      return h(
        "div",
        { className: "wbv-sec-list" },
        props.search ? h(
          "div",
          { className: "wbv-sec-search" },
          h(P.Input, {
            h,
            className: "wbv-search",
            placeholder: "\u641C\u7D22\u540D\u79F0\u3001\u5907\u6CE8\u6216\u51ED\u636E\u96C6",
            "aria-label": "\u641C\u7D22\u51ED\u636E",
            value: M.snap.q,
            onChange: function(e) {
              M.setQ(e.target.value);
            },
            onKeyDown: function(e) {
              if (e.key === "Enter") M.load();
            }
          }),
          h(C.Btn, { h, kind: "ghost", onClick: M.openFilters }, "\u7B5B\u9009")
        ) : null,
        M.filtered ? h("div", { className: "wbv-sec-count" }, M.rows.length + " / " + (M.snap.rows || []).length + " \u6761") : null,
        M.snap.loading ? h(C.Empty, { h, text: "\u8BFB\u53D6\u4E2D\u2026" }) : M.rows.length ? M.rows.map(function(row) {
          return h(SecretRow, { key: row.id, M, row, onMenu: openMenu });
        }) : h(P.EmptyState, {
          h,
          icon: M.filtered ? GLYPHS2["search"] : GLYPHS2["key-round"],
          title: M.filtered ? "\u6CA1\u6709\u5339\u914D\u7684\u51ED\u636E" : "\u8FD8\u6CA1\u6709\u51ED\u636E",
          hint: M.filtered ? "\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u7C7B\u578B\u8BD5\u8BD5\u3002" : "\u65B0\u589E\u4E00\u6761\u540E\uFF0C\u628A\u5B83\u52A0\u5165\u51ED\u636E\u96C6\u3002"
        }, M.filtered ? null : Parts.renderCreateButton(M, "\u65B0\u589E\u51ED\u636E")),
        menu ? h(QuickMenu.QuickMenu, {
          h,
          React,
          x: menu.x,
          y: menu.y,
          label: "\u51ED\u636E\u64CD\u4F5C",
          items: Quick.menuItems(M, menu.row, {
            onEdit: function(row) {
              M.startEdit(row);
            },
            onClose: function() {
              menuS[1](null);
            }
          }),
          onClose: function() {
            menuS[1](null);
          }
        }) : null
      );
    }
    function passField(M, row) {
      var h = M.h;
      return h(
        "div",
        { className: "wbv-pass" },
        h("span", { className: "wbv-field-label" }, "\u5BC6\u7801"),
        h(
          "button",
          {
            type: "button",
            className: "wbv-pass-btn",
            "aria-label": "\u67E5\u770B\u660E\u6587",
            "data-reveal-entry": "field",
            onClick: function() {
              M.revealRow(row);
            }
          },
          h("code", { className: "wbv-pass-mask" }, "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"),
          h("span", { className: "wbv-pass-hint" }, "\u70B9\u6309\u663E\u793A")
        ),
        h("p", { className: "wbv-hint" }, "\u660E\u6587\u5728\u72EC\u7ACB\u5F39\u5C42\u91CC\u663E\u793A\uFF0C30 \u79D2\u540E\u81EA\u52A8\u9690\u85CF\uFF1B\u590D\u5236\u540E\u526A\u8D34\u677F\u4E5F\u5728 30 \u79D2\u540E\u6E05\u7A7A\u3002")
      );
    }
    function renderDetailPane(M, opts) {
      var h = M.h;
      var o = opts || {};
      var row = M.snap.activeRow;
      if (!row) {
        return h(P.EmptyState, {
          h,
          icon: GLYPHS2["key-round"],
          title: "\u9009\u4E00\u6761\u51ED\u636E",
          hint: "\u5DE6\u8FB9\u70B9\u4E00\u6761\u67E5\u770B\u8BE6\u60C5\uFF1B\u5BC6\u7801\u9ED8\u8BA4\u906E\u853D\uFF0C\u70B9\u300C\u67E5\u770B\u660E\u6587\u300D\u624D\u51FA\u73B0\u3002"
        });
      }
      var meta = metaOf(row);
      var sets = (M.snap.sets || []).filter(function(s) {
        return (row.setIds || []).indexOf(s.id) >= 0;
      });
      return h(
        "div",
        { className: "wbv-sec-detail" },
        o.narrow ? h(
          "div",
          { className: "wbv-screen-head" },
          h(P.IconAction, { h, Icon: GLYPHS2["arrow-left"], label: "\u8FD4\u56DE\u51ED\u636E\u5217\u8868", onClick: function() {
            M.closeDetail();
          } }),
          h("span", { className: "wbv-screen-title" }, "\u51ED\u636E\u8BE6\u60C5")
        ) : null,
        h(N.Notice, { h, kind: "warn", text: CAPTURE_NOTE }),
        h("h3", { className: "wbv-detail-title" }, row.name),
        h("div", { className: "wbv-detail-meta" }, K.kindPills(h, K.kindsOf(row))),
        passField(M, row),
        meta.url ? h(
          "div",
          { className: "wbv-field" },
          h("span", { className: "wbv-field-label" }, "\u7F51\u5740"),
          h("div", { className: "wbv-field-value" }, meta.url)
        ) : null,
        h(
          "div",
          { className: "wbv-field" },
          h("span", { className: "wbv-field-label" }, "\u5907\u6CE8"),
          h("div", { className: "wbv-field-value" }, Parts.noteOf(meta) || "\u672A\u586B\u5199")
        ),
        h(
          "div",
          { className: "wbv-field" },
          h("span", { className: "wbv-field-label" }, "\u6240\u5C5E\u51ED\u636E\u96C6"),
          sets.length ? h("div", { className: "wbv-chips" }, sets.map(function(s) {
            return h("span", { className: "wbv-chip", key: s.id }, s.name);
          })) : h("div", { className: "wbv-field-value" }, "\u672A\u52A0\u5165\u51ED\u636E\u96C6")
        ),
        h(
          "div",
          { className: "wbv-field" },
          h("span", { className: "wbv-field-label" }, "\u6700\u8FD1\u4F7F\u7528"),
          h("div", { className: "wbv-field-value" }, row.lastUsedAt ? C.fmtTime(row.lastUsedAt, M.lang) : "\u4ECE\u672A\u4F7F\u7528")
        ),
        // 底部这一行不再放「查看明文」：iconLabel 会把文字视觉隐藏，剩下的青色方块
        // 既没有可见文案、又和字段内入口重复。主操作改成「复制密码」，最常用的动作带文字。
        h(
          "div",
          { className: "wbv-sec-actions" },
          h(C.Btn, { h, kind: "primary", onClick: function() {
            Quick.copySecret(M, row);
          } }, "\u590D\u5236\u5BC6\u7801"),
          h(C.Btn, { h, onClick: function() {
            M.startEdit(row);
          } }, iconLabel(h, GLYPHS2.pencil, "\u7F16\u8F91")),
          h(C.Btn, { h, kind: "danger", onClick: function() {
            M.remove(row);
          } }, iconLabel(h, GLYPHS2["trash-2"], "\u5220\u9664"))
        )
      );
    }
    function renderRail(M) {
      var h = M.h;
      var sets = M.snap.sets || [];
      var activeSet = M.snap.setFilter || "";
      function chip(id, label, count) {
        return h(
          "button",
          {
            key: id || "all",
            type: "button",
            className: "wbv-rail-item" + (activeSet === id ? " on" : ""),
            onClick: function() {
              M.setSetFilter(id);
            }
          },
          h("span", { className: "wbv-rail-name" }, label),
          h("span", { className: "wbv-rail-count" }, String(count))
        );
      }
      return h(
        "aside",
        { className: "wbv-rail", "aria-label": "\u51ED\u636E\u96C6\u7B5B\u9009" },
        h("div", { className: "wbv-rail-title" }, "\u51ED\u636E\u96C6"),
        chip("", "\u5168\u90E8\u51ED\u636E", (M.snap.rows || []).length),
        sets.map(function(s) {
          var n = (M.snap.rows || []).filter(function(r) {
            return (r.setIds || []).indexOf(s.id) >= 0;
          }).length;
          return chip(s.id, s.name, n);
        })
      );
    }
    module2.exports = {
      CAPTURE_NOTE,
      SecretList,
      renderDetailPane,
      renderRail,
      renderListPane: function(M, opts) {
        var h = M.h;
        var o = opts || {};
        return h(SecretList, { M, search: o.search !== false });
      }
    };
  }
});

// packages/addons/vault/client/views/secrets/mid.cjs
var require_mid = __commonJS({
  "packages/addons/vault/client/views/secrets/mid.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var GLYPHS2 = require_icons2().ICONS;
    var P = require_page();
    var iconLabel = require_icon_label2();
    var LockScreen = require_lock_screen();
    var State = require_state2();
    var Parts = require_parts2();
    var Screen = require_screen();
    module2.exports = function SecretsMid(props) {
      var M = State.useModel(props, "mid");
      var h = M.h;
      if (!M.guard.ready) return M.stage.host(Parts.renderLoading(M));
      if (M.guard.locked) {
        return M.stage.host(h(LockScreen, {
          h,
          React: M.React,
          api: M.api,
          onUnlocked: function() {
            M.refreshGuard();
            M.load();
          }
        }));
      }
      return M.stage.host(h(
        M.React.Fragment,
        null,
        h(
          "div",
          Object.assign({ className: "wbv" }, M.scroll),
          h(P.PageHead, {
            h,
            count: M.snap.loading ? "" : (M.snap.rows || []).length + " \u6761\u51ED\u636E",
            actions: [
              h(C.Btn, { h, key: "refresh", onClick: M.load }, iconLabel(h, GLYPHS2["refresh-cw"], "\u5237\u65B0", { short: true })),
              h(C.Btn, { h, key: "create", kind: "primary", onClick: M.startCreate }, iconLabel(h, GLYPHS2.plus, "\u65B0\u589E\u51ED\u636E", { short: true }))
            ]
          }),
          Parts.renderErrorNotice(M),
          h(
            "div",
            { className: "wbv-panes wbv-panes-3" },
            Screen.renderRail(M),
            h("div", { className: "wbv-pane-list" }, Screen.renderListPane(M, { search: true })),
            h("div", { className: "wbv-pane-detail" }, Screen.renderDetailPane(M, {}))
          )
        ),
        M.reveal.view,
        Parts.renderOverlays(M)
      ));
    };
  }
});

// packages/addons/vault/client/views/secrets/compact.cjs
var require_compact2 = __commonJS({
  "packages/addons/vault/client/views/secrets/compact.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var GLYPHS2 = require_icons2().ICONS;
    var P = require_page();
    var LockScreen = require_lock_screen();
    var State = require_state2();
    var Parts = require_parts2();
    var Screen = require_screen();
    module2.exports = function SecretsCompact(props) {
      var M = State.useModel(props, "compact");
      var h = M.h;
      if (!M.guard.ready) return M.stage.host(Parts.renderLoading(M));
      if (M.guard.locked) {
        return M.stage.host(h(LockScreen, {
          h,
          React: M.React,
          api: M.api,
          onUnlocked: function() {
            M.refreshGuard();
            M.load();
          }
        }));
      }
      return M.stage.host(h(
        M.React.Fragment,
        null,
        h(
          "div",
          Object.assign({ className: "wbv" }, M.scroll),
          h(P.PageHead, {
            h,
            count: M.snap.loading ? "" : (M.snap.rows || []).length + " \u6761\u51ED\u636E",
            actions: [
              h(C.Btn, { h, key: "filter", onClick: M.openFilters }, "\u7B5B\u9009"),
              h(C.Btn, { h, key: "create", kind: "primary", onClick: M.startCreate }, "\u65B0\u589E\u51ED\u636E")
            ]
          }),
          Parts.renderErrorNotice(M),
          h(
            "div",
            { className: "wbv-panes" },
            h("div", { className: "wbv-pane-list" }, Screen.renderListPane(M, { search: true })),
            h("div", { className: "wbv-pane-detail" }, Screen.renderDetailPane(M, {}))
          )
        ),
        M.reveal.view,
        Parts.renderOverlays(M)
      ));
    };
  }
});

// packages/addons/vault/client/views/secrets/generate.cjs
var require_generate = __commonJS({
  "packages/addons/vault/client/views/secrets/generate.cjs"(exports2, module2) {
    "use strict";
    var SETS = {
      lower: "abcdefghijklmnopqrstuvwxyz",
      upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      digits: "0123456789",
      symbols: "!@#$%^&*()-_=+[]{};:,.?"
    };
    var AMBIGUOUS = "Il1O0o5S8B";
    var MIN_LENGTH = 8;
    var MAX_LENGTH = 40;
    var prefs = { length: 20, upper: true, digits: true, symbols: true, avoidAmbiguous: true };
    function randomInt(max) {
      var bound = Number(max) || 0;
      if (bound <= 0) return 0;
      var cryptoObj = typeof globalThis !== "undefined" ? globalThis.crypto : void 0;
      if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
        var buf = new Uint32Array(1);
        var limit = Math.floor(4294967295 / bound) * bound;
        for (var i = 0; i < 32; i += 1) {
          cryptoObj.getRandomValues(buf);
          if (buf[0] < limit) return buf[0] % bound;
        }
        return buf[0] % bound;
      }
      return Math.floor(Math.random() * bound);
    }
    function poolOf(set, opts) {
      var chars = String(SETS[set] || "");
      if (!opts || !opts.avoidAmbiguous) return chars;
      return chars.split("").filter(function(c) {
        return AMBIGUOUS.indexOf(c) < 0;
      }).join("");
    }
    function clampLength(value) {
      var n = Math.round(Number(value) || prefs.length);
      return Math.max(MIN_LENGTH, Math.min(MAX_LENGTH, n));
    }
    function setsOf(input) {
      var o = input || prefs;
      var out = ["lower"];
      if (o.upper !== false) out.push("upper");
      if (o.digits !== false) out.push("digits");
      if (o.symbols) out.push("symbols");
      return out;
    }
    function generate(input) {
      var o = input || prefs;
      var length = clampLength(o.length);
      var sets = setsOf(o);
      var pools = sets.map(function(key) {
        return poolOf(key, o);
      }).filter(function(p) {
        return p.length > 0;
      });
      if (!pools.length) return "";
      var all = pools.join("");
      var chars = [];
      pools.forEach(function(pool) {
        chars.push(pool.charAt(randomInt(pool.length)));
      });
      while (chars.length < length) chars.push(all.charAt(randomInt(all.length)));
      for (var i = chars.length - 1; i > 0; i -= 1) {
        var j = randomInt(i + 1);
        var tmp = chars[i];
        chars[i] = chars[j];
        chars[j] = tmp;
      }
      return chars.slice(0, length).join("");
    }
    function strength(text) {
      var value = String(text || "");
      var kinds = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(function(re) {
        return re.test(value);
      }).length;
      var score = value.length + kinds * 4;
      if (!value) return { level: "empty", label: "\u8FD8\u6CA1\u6709\u751F\u6210", hint: "" };
      if (score < 24) return { level: "weak", label: "\u504F\u5F31", hint: "\u52A0\u957F\u5230 16 \u4F4D\u4EE5\u4E0A\uFF0C\u6216\u6253\u5F00\u6570\u5B57/\u7B26\u53F7" };
      if (score < 32) return { level: "ok", label: "\u591F\u7528", hint: "\u91CD\u8981\u8D26\u53F7\u5EFA\u8BAE 20 \u4F4D\u4EE5\u4E0A" };
      return { level: "strong", label: "\u8F83\u5F3A", hint: "\u957F\u5EA6\u4E0E\u5B57\u7B26\u96C6\u90FD\u591F" };
    }
    function previewBox(h, text, level) {
      return h(
        "div",
        { className: "wbv-gen-preview", "data-level": level },
        h("code", { className: "wbv-gen-code" }, text || "\uFF08\u5148\u628A\u4E0B\u9762\u7684\u957F\u5EA6\u8C03\u5230 8 \u4EE5\u4E0A\uFF09")
      );
    }
    function GeneratorSheet(props) {
      var h = props.h;
      var React = props.React;
      var C = props.C;
      var lenS = React.useState(prefs.length);
      var textS = React.useState(props.initial || generate(prefs));
      var flagsS = React.useState({ upper: prefs.upper, digits: prefs.digits, symbols: prefs.symbols, avoidAmbiguous: prefs.avoidAmbiguous });
      function apply(nextLen, flags) {
        prefs.length = clampLength(nextLen);
        prefs.upper = !!flags.upper;
        prefs.digits = !!flags.digits;
        prefs.symbols = !!flags.symbols;
        prefs.avoidAmbiguous = !!flags.avoidAmbiguous;
        lenS[1](prefs.length);
        flagsS[1]({ upper: prefs.upper, digits: prefs.digits, symbols: prefs.symbols, avoidAmbiguous: prefs.avoidAmbiguous });
        textS[1](generate(prefs));
      }
      var info = strength(textS[0]);
      return h(
        "div",
        { className: "wbv-gen" },
        previewBox(h, textS[0], info.level),
        h(
          "div",
          { className: "wbv-gen-row" },
          h("span", { className: "wbv-label" }, "\u957F\u5EA6"),
          h(
            "div",
            { className: "wbv-gen-len" },
            h(C.Btn, {
              h,
              "aria-label": "\u51CF\u5C11\u957F\u5EA6",
              disabled: lenS[0] <= MIN_LENGTH,
              onClick: function() {
                apply(lenS[0] - 2, flagsS[0]);
              }
            }, "\u2212"),
            h("span", { className: "wbv-gen-value", "data-testid": "wbv-gen-length" }, String(lenS[0])),
            h(C.Btn, {
              h,
              "aria-label": "\u589E\u52A0\u957F\u5EA6",
              disabled: lenS[0] >= MAX_LENGTH,
              onClick: function() {
                apply(lenS[0] + 2, flagsS[0]);
              }
            }, "+")
          )
        ),
        h(
          "div",
          { className: "wbv-gen-flags" },
          ["upper", "digits", "symbols", "avoidAmbiguous"].map(function(key) {
            var labels = { upper: "\u5927\u5199\u5B57\u6BCD", digits: "\u6570\u5B57", symbols: "\u7B26\u53F7", avoidAmbiguous: "\u53BB\u6389\u6613\u6DF7\u5B57\u7B26" };
            return h(
              "label",
              { className: "wbv-check-label", key },
              h("input", {
                type: "checkbox",
                className: "wbv-check",
                checked: !!flagsS[0][key],
                onChange: function(e) {
                  var flags = Object.assign({}, flagsS[0]);
                  flags[key] = e.target.checked;
                  apply(lenS[0], flags);
                }
              }),
              h("span", { className: "wbv-check-text" }, labels[key])
            );
          })
        ),
        h("p", { className: "wbv-hint" }, info.label + (info.hint ? " \xB7 " + info.hint : "") + "\uFF1B\u751F\u6210\u7684\u53E3\u4EE4\u4E0D\u4F1A\u4E0A\u4F20\uFF0C\u4E5F\u4E0D\u4F1A\u81EA\u52A8\u4FDD\u5B58\u3002"),
        h(
          "div",
          { className: "wbv-gen-foot" },
          h(C.Btn, { h, onClick: function() {
            textS[1](generate(prefs));
          } }, "\u6362\u4E00\u4E2A"),
          h(C.Btn, { h, kind: "primary", onClick: function() {
            if (props.onUse) props.onUse(textS[0]);
          } }, "\u4F7F\u7528\u8FD9\u4E2A\u5BC6\u7801")
        )
      );
    }
    function openSheet(M, onUse) {
      var h = M.h;
      M.stage.open({
        id: "vault-password-generator",
        kind: "bottom",
        title: "\u751F\u6210\u5BC6\u7801",
        dismissible: true,
        maskLabel: "\u8FD4\u56DE\u8868\u5355",
        render: function() {
          return h(GeneratorSheet, {
            h,
            React: M.React,
            C: M.C,
            onUse: function(text) {
              onUse(text);
              M.stage.close("vault-password-generator");
            }
          });
        }
      });
    }
    module2.exports = {
      SETS,
      MIN_LENGTH,
      MAX_LENGTH,
      generate,
      strength,
      openSheet,
      GeneratorSheet
    };
  }
});

// packages/addons/vault/client/views/secrets/form-screen.cjs
var require_form_screen = __commonJS({
  "packages/addons/vault/client/views/secrets/form-screen.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var N = require_notice();
    var P = require_page();
    var K = require_kinds();
    var GLYPHS2 = require_icons2().ICONS;
    var iconLabel = require_icon_label2();
    var SecretField = require_secret_field();
    var Stepper = require_stepper();
    var SB = require_sticky_bar();
    var Switch = require_switch();
    var Generate = require_generate();
    var STEPS = [
      { key: "kind", label: "\u7C7B\u578B", hint: "\u5148\u7528\u7C7B\u578B\u51B3\u5B9A\u540E\u4E24\u6B65\u586B\u4EC0\u4E48" },
      { key: "fields", label: "\u5B57\u6BB5", hint: "\u540D\u79F0\u4E0E\u660E\u6587\u5FC5\u586B" },
      { key: "owner", label: "\u5F52\u5C5E\u5206\u7EC4", hint: "\u53EF\u4EE5\u8DF3\u8FC7", optional: true }
    ];
    function toggleKind(M, f, kind) {
      var kinds = (f.kinds || []).slice();
      var i = kinds.indexOf(kind);
      if (i >= 0) kinds.splice(i, 1);
      else kinds.push(kind);
      M.patchForm({ kinds, multiline: kinds.indexOf("text") >= 0 ? f.multiline : false });
    }
    function stepKind(M, f) {
      var h = M.h;
      return h(
        "div",
        { className: "wbv-step" },
        h("h3", { className: "wbv-section-title" }, "\u8FD9\u6761\u51ED\u636E\u662F\u4EC0\u4E48"),
        h("p", { className: "wbv-hint" }, "\u53EF\u591A\u9009\uFF1A\u7AD9\u70B9\u8D26\u53F7\u901A\u5E38\u662F\u300C\u8D26\u53F7 + \u5BC6\u7801\u300D\uFF1BAPI key \u4E0E token \u53EA\u9009\u5BF9\u5E94\u7C7B\u578B\u3002"),
        K.kindChecks(h, f.kinds, function(kind) {
          toggleKind(M, f, kind);
        })
      );
    }
    function stepFields(M, f) {
      var h = M.h;
      var texts = (f.kinds || []).indexOf("text") >= 0;
      return h(
        "div",
        { className: "wbv-step" },
        h(
          C.Field,
          { h, label: "\u540D\u79F0", hint: "1\u2013100 \u5B57\uFF0C\u540C\u540D\u4F1A\u63D0\u793A\u51B2\u7A81" },
          h(P.Input, {
            h,
            value: f.name,
            placeholder: "\u4F8B\u5982\uFF1A\u5BB6\u5EAD NAS / \u516C\u53F8 VPN",
            onChange: function(e) {
              M.patchForm({ name: e.target.value });
            }
          })
        ),
        texts ? h(
          C.Field,
          { h, label: "\u5185\u5BB9\u683C\u5F0F", hint: "\u591A\u884C\u4F1A\u539F\u6837\u4FDD\u5B58\u6362\u884C\u4E0E\u7A7A\u884C" },
          h(Switch, {
            h,
            checked: f.multiline === true,
            label: f.multiline ? "\u591A\u884C" : "\u5355\u884C",
            onChange: function() {
              M.patchForm({ multiline: f.multiline !== true });
            }
          })
        ) : null,
        h(
          C.Field,
          {
            h,
            label: "\u660E\u6587",
            hint: f.id ? "\u5DF2\u56DE\u586B\u5F53\u524D\u660E\u6587\uFF08\u9ED8\u8BA4\u906E\u853D\uFF0C\u70B9\u773C\u775B\u67E5\u770B\uFF09\uFF1B\u4FDD\u5B58\u540E\u8986\u76D6\u539F\u503C" : "\u53EA\u5728\u672C\u673A\u52A0\u5BC6\u4FDD\u5B58\uFF0C\u4E0D\u4F1A\u8FDB\u65E5\u5FD7\uFF0C\u4E5F\u4E0D\u4F1A\u88AB\u5BA1\u8BA1\u8BB0\u5F55"
          },
          h(SecretField, {
            h,
            show: M.snap.showSecret,
            value: f.secret,
            multiline: f.multiline === true,
            placeholder: f.id ? M.snap.filling ? "\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u660E\u6587\u2026" : "\u5F53\u524D\u660E\u6587" : f.multiline ? "\u6574\u6BB5\u6587\u672C\uFF0C\u53EF\u6362\u884C" : "\u5BC6\u7801 / \u624B\u673A\u53F7 / \u8BC1\u4EF6\u53F7 / token",
            onChange: function(v) {
              M.patchForm({ secret: v });
            },
            onToggle: function() {
              M.showSecretS[1](!M.snap.showSecret);
            }
          })
        ),
        h(
          "div",
          { className: "wbv-step-actions" },
          h(C.Btn, {
            h,
            onClick: function() {
              Generate.openSheet(M, function(text) {
                M.patchForm({ secret: text });
              });
            }
          }, iconLabel(h, GLYPHS2["wand-sparkles"], "\u751F\u6210\u5BC6\u7801", { short: true }))
        ),
        h(
          C.Field,
          { h, label: "\u5907\u6CE8", hint: "\u975E\u654F\u611F\u4FE1\u606F\uFF08\u7528\u6237\u540D\u3001URL\u3001\u8FC7\u671F\u63D0\u9192\uFF09" },
          h(P.Input, {
            h,
            value: f.note || "",
            placeholder: "\u4F8B\u5982\uFF1A\u7528\u6237\u540D\u3001URL\u3001\u8FC7\u671F\u63D0\u9192",
            onChange: function(e) {
              M.patchForm({ note: e.target.value });
            }
          })
        )
      );
    }
    function stepOwner(M, f) {
      var h = M.h;
      if (f.id) {
        return h(
          "div",
          { className: "wbv-step" },
          h("h3", { className: "wbv-section-title" }, "\u5F52\u5C5E\u5206\u7EC4"),
          h(N.Notice, { h, kind: "info", text: "\u7F16\u8F91\u5DF2\u6709\u51ED\u636E\u4E0D\u6539\u5F52\u5C5E\uFF1A\u60F3\u6362\u96C6\u5408\uFF0C\u8BF7\u5230\u300C\u51ED\u636E\u96C6\u300D\u9875\u8C03\u6574\uFF0C\u907F\u514D\u8FD9\u91CC\u8BEF\u628A\u5DF2\u6302\u7684\u96C6\u5408\u6362\u6389\u3002" })
        );
      }
      var sets = M.snap.sets || [];
      function choice(id, label, count, value) {
        return h(
          "label",
          { key: id || "none", className: "wbv-choice-row" },
          h("input", {
            type: "radio",
            name: "wbv-owner",
            checked: value === id,
            onChange: function() {
              M.patchForm({ setId: id, groupId: "" });
            }
          }),
          h("span", { className: "wbv-choice-text" }, label),
          count === null ? null : h("span", { className: "wbv-chip" }, String(count))
        );
      }
      return h(
        "div",
        { className: "wbv-step" },
        h("h3", { className: "wbv-section-title" }, "\u653E\u5230\u54EA\u4E2A\u51ED\u636E\u96C6"),
        h("p", { className: "wbv-hint" }, "\u8DF3\u8FC7\u4E5F\u884C\uFF1A\u4E4B\u540E\u53EF\u4EE5\u5728\u300C\u51ED\u636E\u96C6\u300D\u9875\u628A\u5B83\u6302\u4E0A\u53BB\u3002"),
        sets.length ? h(
          "div",
          { className: "wbv-choice-list" },
          choice("", "\u5148\u4E0D\u5F52\u5C5E", null, f.setId)
        ) : null,
        sets.length ? sets.map(function(s) {
          return choice(s.id, s.name, Number(s.secretCount || 0), f.setId);
        }) : h(P.EmptyState, {
          h,
          icon: GLYPHS2.folder,
          title: "\u8FD8\u6CA1\u6709\u51ED\u636E\u96C6",
          hint: "\u5148\u4FDD\u5B58\uFF0C\u4E4B\u540E\u5728\u300C\u51ED\u636E\u96C6\u300D\u9875\u65B0\u5EFA\u4E00\u4E2A\u96C6\u5408\u518D\u6302\u8FDB\u6765\u3002"
        })
      );
    }
    function validate(M, step) {
      var f = M.snap.form;
      if (step === 0) return (f.kinds || []).length ? "" : "\u81F3\u5C11\u8981\u9009\u4E00\u4E2A\u7C7B\u578B";
      if (step === 1) {
        if (!f.name.trim()) return "\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A";
        if (M.snap.filling) return "\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u660E\u6587\uFF0C\u8BF7\u7A0D\u5019";
        return f.secret ? "" : "\u8BF7\u586B\u5199\u660E\u6587";
      }
      return "";
    }
    function renderFormScreen(M) {
      var h = M.h;
      var f = M.snap.form;
      var step = Math.max(0, Math.min(STEPS.length - 1, M.snap.step || 0));
      var last = step === STEPS.length - 1;
      var err = validate(M, step);
      function next() {
        if (err) {
          M.msgS[1](err);
          return;
        }
        if (last) {
          M.save(false);
          return;
        }
        M.setStep(step + 1);
      }
      return h(
        "div",
        { className: "wbv wbv-form-screen" },
        h(
          "div",
          { className: "wbv-screen-head" },
          h(C.Btn, { h, kind: "ghost", onClick: function() {
            M.closeForm();
          } }, "\u53D6\u6D88"),
          h("span", { className: "wbv-screen-title" }, f.id ? "\u7F16\u8F91\u51ED\u636E" : "\u65B0\u589E\u51ED\u636E")
        ),
        h(
          "div",
          { className: "wbv-form-steps" },
          h(Stepper.Steps, {
            h,
            steps: STEPS,
            current: step,
            maxVisited: step,
            onJump: function(i) {
              M.setStep(i);
            },
            disabled: M.snap.busy,
            invalid: err ? { [step]: true } : null
          })
        ),
        h(
          "div",
          Object.assign({ className: "wbv-form-body" }, M.scroll),
          step === 0 ? stepKind(M, f) : step === 1 ? stepFields(M, f) : stepOwner(M, f),
          M.snap.msg ? h(N.Notice, { h, kind: "error", text: M.snap.msg }) : null,
          h("div", { style: SB.spacerStyle(8) })
        ),
        h(
          SB.StickyBar,
          {
            h,
            flow: "inline",
            tone: "accent",
            label: "\u8868\u5355\u64CD\u4F5C",
            note: err || (last ? "\u4FDD\u5B58\u540E\u56DE\u5230\u5217\u8868" : "")
          },
          h(C.Btn, {
            h,
            onClick: function() {
              if (step > 0) M.setStep(step - 1);
              else M.closeForm();
            }
          }, step > 0 ? "\u4E0A\u4E00\u6B65" : "\u53D6\u6D88"),
          h(C.Btn, {
            h,
            kind: "primary",
            disabled: M.snap.busy || M.snap.filling,
            "data-autofocus": "",
            onClick: next
          }, M.snap.busy ? "\u4FDD\u5B58\u4E2D\u2026" : last ? "\u4FDD\u5B58" : "\u4E0B\u4E00\u6B65")
        )
      );
    }
    module2.exports = { renderFormScreen, STEPS, validate };
  }
});

// packages/addons/vault/client/views/secrets/narrow.cjs
var require_narrow2 = __commonJS({
  "packages/addons/vault/client/views/secrets/narrow.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var GLYPHS2 = require_icons2().ICONS;
    var P = require_page();
    var D = require_secrets_dialogs();
    var LockScreen = require_lock_screen();
    var State = require_state2();
    var Parts = require_parts2();
    var Screen = require_screen();
    var Form = require_form_screen();
    module2.exports = function SecretsNarrow(props) {
      var M = State.useModel(props, "narrow");
      var h = M.h;
      if (!M.guard.ready) return M.stage.host(Parts.renderLoading(M));
      if (M.guard.locked) {
        return M.stage.host(h(LockScreen, {
          h,
          React: M.React,
          api: M.api,
          onUnlocked: function() {
            M.refreshGuard();
            M.load();
          }
        }));
      }
      function listScreen() {
        return h(
          "div",
          Object.assign({ className: "wbv" }, M.scroll),
          h(P.PageHead, {
            h,
            count: M.snap.loading ? "" : (M.snap.rows || []).length + " \u6761\u51ED\u636E",
            actions: [
              h(C.Btn, { h, key: "create", kind: "primary", onClick: M.startCreate }, "\u65B0\u589E\u51ED\u636E")
            ]
          }),
          Parts.renderErrorNotice(M),
          Screen.renderListPane(M, { search: true }),
          M.locked ? Parts.renderLockedNotice(M) : null
        );
      }
      var body;
      if (M.snap.editing) body = Form.renderFormScreen(M);
      else if (M.snap.activeRow) body = h("div", Object.assign({ className: "wbv" }, M.scroll), Screen.renderDetailPane(M, { narrow: true }));
      else body = listScreen();
      return M.stage.host(h(
        M.React.Fragment,
        null,
        body,
        M.reveal.view,
        D.renderUnlock({
          h,
          React: M.React,
          unlockS: M.unlockS,
          fillPendingS: M.fillPendingS,
          closeForm: M.closeForm,
          confirmUnlock: M.confirmUnlock,
          msgS: M.msgS
        }),
        D.renderSetsOf({ h, React: M.React, setsOfS: M.setsOfS, setIndex: M.setIndex }),
        D.renderDelete({ h, React: M.React, delS: M.delS, busyS: M.busyS, confirmRemove: M.confirmRemove })
      ));
    };
  }
});

// packages/addons/vault/client/views/sets/parts.cjs
var require_parts3 = __commonJS({
  "packages/addons/vault/client/views/sets/parts.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var N = require_notice();
    var P = require_page();
    var K = require_kinds();
    var GLYPHS2 = require_icons2().ICONS;
    var Icon2 = require_icons2().Icon;
    var FilterChecklist = require_filter_checklist();
    var ListPager = require_list_pager();
    var iconLabel = require_icon_label2();
    var Dialog = require_dialog().Dialog;
    var ConfirmDialog = require_dialog().ConfirmDialog;
    var FormDialog = require_dialog().FormDialog;
    var Layers2 = GLYPHS2["layers"];
    var Plus2 = GLYPHS2["plus"];
    var Refresh = GLYPHS2["refresh-cw"];
    var Eye2 = GLYPHS2["eye"];
    function renderToolbar(M) {
      var h = M.h;
      return h(
        P.Toolbar,
        { h },
        h(P.Input, {
          h,
          className: "wbv-search",
          placeholder: "\u641C\u7D22\u51ED\u636E\u96C6\u540D\u6216\u63CF\u8FF0",
          "aria-label": "\u641C\u7D22\u51ED\u636E\u96C6",
          value: M.snap.q,
          onChange: function(e) {
            M.setQ(e.target.value);
          }
        }),
        h("span", { className: "wbv-toolbar-tail" })
      );
    }
    function renderSearch(M) {
      var h = M.h;
      return h(P.Input, {
        h,
        className: "wbv-search",
        placeholder: "\u641C\u7D22\u51ED\u636E\u96C6\u540D\u6216\u63CF\u8FF0",
        "aria-label": "\u641C\u7D22\u51ED\u636E\u96C6",
        value: M.snap.q,
        onChange: function(e) {
          M.setQ(e.target.value);
        }
      });
    }
    function renderEmpty(M) {
      var h = M.h;
      var q = String(M.snap.q || "").trim();
      return h(P.EmptyState, {
        h,
        icon: q ? GLYPHS2["search"] : Layers2,
        title: q ? "\u6CA1\u6709\u5339\u914D\u7684\u51ED\u636E\u96C6" : "\u8FD8\u6CA1\u6709\u51ED\u636E\u96C6",
        hint: q ? "\u6362\u4E2A\u5173\u952E\u8BCD\u8BD5\u8BD5\u3002" : "\u65B0\u5EFA\u4E00\u4E2A\u540E\uFF0C\u53EF\u4EE5\u628A\u51ED\u636E\u548C\u51ED\u636E\u96C6\u7EC4\u90FD\u6302\u8FDB\u6765\u3002"
      }, h(
        C.Btn,
        { h, kind: "primary", onClick: M.startCreate },
        h(Icon2, { name: "plus", size: "inline", "aria-hidden": true }),
        "\u65B0\u5EFA\u51ED\u636E\u96C6"
      ));
    }
    function renderLoading(M) {
      var h = M.h;
      return h(C.Empty, { h, text: "\u8BFB\u53D6\u51ED\u636E\u96C6\u2026" });
    }
    function renderItems(M, onPick) {
      var h = M.h;
      var pick = onPick || function(setRow) {
        M.openSet(setRow);
      };
      var page = ListPager.clampPage(M.snap.page, M.items.length, M.pageSize);
      return ListPager.pageSlice(M.items, page, M.pageSize).map(function(setRow) {
        var on = M.active && M.active.id === setRow.id;
        return h(
          "button",
          {
            key: setRow.id,
            type: "button",
            className: "wbv-item" + (on ? " on" : ""),
            "aria-pressed": on ? "true" : "false",
            onClick: function() {
              pick(setRow);
            }
          },
          h(
            "div",
            { className: "wbv-item-top" },
            h(Icon2, { name: "layers", size: "inline", className: "wbv-item-icon", "aria-hidden": true }),
            h("span", { className: "wbv-item-title" }, setRow.name),
            h("span", { className: "wbv-grow" }),
            h("span", { className: "wbv-pill" }, (setRow.secretCount || 0) + " \u6761")
          ),
          h(
            "div",
            { className: "wbv-item-sub" },
            (setRow.description || "\u2014") + " \xB7 " + (setRow.groupIds || []).length + " \u4E2A\u51ED\u636E\u96C6\u7EC4"
          )
        );
      });
    }
    function renderCards(M, detailed) {
      var h = M.h;
      var page = ListPager.clampPage(M.snap.page, M.items.length, M.pageSize);
      return ListPager.pageSlice(M.items, page, M.pageSize).map(function(setRow) {
        var on = M.active && M.active.id === setRow.id;
        return h("button", {
          key: setRow.id,
          type: "button",
          className: "wbv-card-btn" + (on ? " on" : ""),
          "aria-pressed": on ? "true" : "false",
          onClick: function() {
            M.openDetailPanel(setRow);
          }
        }, h(P.CardRow, {
          h,
          title: setRow.name,
          badges: h("span", { className: "wbv-pill" }, (setRow.secretCount || 0) + " \u6761"),
          note: detailed ? setRow.description || "\u672A\u586B\u5199\u63CF\u8FF0" : "",
          meta: detailed ? (setRow.groupIds || []).length + " \u4E2A\u51ED\u636E\u96C6\u7EC4" : ""
        }));
      });
    }
    function renderPager(M) {
      var h = M.h;
      if (ListPager.pageCount(M.items.length, M.pageSize) <= 1) return null;
      var page = ListPager.clampPage(M.snap.page, M.items.length, M.pageSize);
      return h(ListPager, {
        h,
        key: "pager",
        page,
        pageSize: M.pageSize,
        total: M.items.length,
        label: "\u51ED\u636E\u96C6",
        onChange: function(next) {
          M.setPage(next);
        }
      });
    }
    function renderScroll(M, children, className) {
      var h = M.h;
      return h("div", Object.assign({ className: className || "wbv-list-body" }, M.scroll), children);
    }
    function renderListBody(M, rows, pager) {
      var h = M.h;
      return renderScroll(M, [
        M.snap.loading ? renderLoading(M) : M.items.length === 0 ? renderEmpty(M) : rows,
        pager || null
      ]);
    }
    function renderDetailBody(M) {
      var h = M.h;
      var active = M.active;
      var detail = M.detail || {};
      if (!active) return h(C.Empty, { h, text: "\u5DE6\u4FA7\u9009\u4E00\u4E2A\u51ED\u636E\u96C6\uFF0C\u67E5\u770B\u51ED\u636E\u4E0E\u51ED\u636E\u96C6\u7EC4\u3002" });
      return h(
        M.React.Fragment,
        null,
        h(
          "div",
          { className: "wbv-muted", style: { marginBottom: "10px" } },
          active.description || "\u672A\u586B\u5199\u63CF\u8FF0"
        ),
        detail.error ? h(N.Notice, { h, kind: "error", text: detail.error }) : null,
        h(
          "div",
          { className: "wbv-section-title" },
          h(Icon2, { name: "key-round", size: "section", "aria-hidden": true }),
          "\u51ED\u636E\u96C6\u5185\u51ED\u636E"
        ),
        (detail.secrets || []).length === 0 ? h("div", { className: "wbv-muted" }, "\u8FD8\u6CA1\u6709\u51ED\u636E\u3002\u70B9\u53F3\u4E0A\u89D2\u300C\u7F16\u8F91\u300D\uFF0C\u5728\u9762\u677F\u91CC\u52FE\u9009\u8981\u6302\u5165\u7684\u51ED\u636E\u3002") : h("div", { className: "wbv-cards" }, (detail.secrets || []).map(function(s) {
          return h(P.CardRow, {
            h,
            key: s.id,
            rowId: s.id,
            title: s.name,
            badges: K.kindPills(h, K.kindsOf(s)),
            note: s.note ? s.note : "\u672A\u586B\u5907\u6CE8",
            meta: C.fmtTime(s.updatedAt, M.lang),
            actions: [
              h(C.Btn, {
                h,
                key: "eye",
                kind: "ghost",
                disabled: M.reveal.busy,
                title: "\u67E5\u770B\u660E\u6587",
                "aria-label": "\u67E5\u770B\u660E\u6587",
                onClick: function() {
                  M.reveal.show(s);
                }
              }, iconLabel(h, Eye2, "\u67E5\u770B\u660E\u6587"))
            ]
          });
        })),
        h(
          "div",
          { className: "wbv-section-title", style: { marginTop: "14px" } },
          h(Icon2, { name: "folder-tree", size: "card", "aria-hidden": true }),
          "\u6302\u9760\u51ED\u636E\u96C6\u7EC4"
        ),
        h(
          "div",
          { className: "wbv-chips" },
          (M.snap.groups || []).length === 0 ? h("span", { className: "wbv-muted" }, "\u8FD8\u6CA1\u6709\u51ED\u636E\u96C6\u7EC4\u3002") : (M.snap.groups || []).map(function(grp) {
            var on = (detail.groups || []).indexOf(grp.id) >= 0;
            return h(
              "label",
              { key: grp.id, className: "wbv-chip", style: { cursor: "pointer" } },
              h("input", {
                type: "checkbox",
                checked: on,
                disabled: M.snap.busy,
                onChange: function(e) {
                  M.toggleGroup(grp.id, e.target.checked);
                }
              }),
              h("span", null, grp.name)
            );
          })
        )
      );
    }
    function renderDetailFoot(M) {
      var h = M.h;
      var active = M.active;
      if (!active) return null;
      return h(
        "div",
        { className: "wbv-modal-foot" },
        h(
          C.Btn,
          { h, onClick: function() {
            M.startEdit(active);
          } },
          h(Icon2, { name: "pencil", size: "inline", "aria-hidden": true }),
          "\u7F16\u8F91"
        ),
        h(
          C.Btn,
          { h, kind: "danger", onClick: function() {
            M.removeSet(active);
          } },
          h(Icon2, { name: "trash-2", size: "inline", "aria-hidden": true }),
          "\u5220\u9664\u51ED\u636E\u96C6"
        )
      );
    }
    function renderFormDialog(M) {
      var h = M.h;
      var React = M.React;
      var draft = M.snap.draft;
      if (!draft) return null;
      function patch(v) {
        M.patchDraft(v);
      }
      return h(FormDialog, {
        h,
        React,
        title: draft.id ? "\u7F16\u8F91\u51ED\u636E\u96C6" : "\u65B0\u5EFA\u51ED\u636E\u96C6",
        titleId: "wbv-set-form-title",
        icon: draft.id ? "pencil" : "plus",
        bodyClassName: "wbv-modal-body",
        steps: [
          {
            key: "basic",
            label: "\u57FA\u672C\u4FE1\u606F",
            hint: "\u51ED\u636E\u96C6\u540D\u4E0E\u5916\u89C2",
            render: function(hh) {
              return hh(
                "div",
                { className: "wbctl-form" },
                hh(
                  C.Field,
                  { h: hh, label: "\u51ED\u636E\u96C6\u540D", hint: "\u51ED\u636E\u96C6\u662F\u51ED\u636E\u7684\u5F52\u7C7B\u5BB9\u5668\uFF0C\u540D\u79F0\u5728\u51ED\u636E\u96C6\u9875\u53EF\u89C1" },
                  hh(P.Input, {
                    h: hh,
                    autoFocus: true,
                    value: draft.name,
                    placeholder: "\u5982 acc_1 / \u5DE5\u4F5C\u90AE\u7BB1",
                    onChange: function(e) {
                      patch({ name: e.target.value });
                    }
                  })
                ),
                hh(
                  C.Field,
                  { h: hh, label: "\u63CF\u8FF0", hint: "\u53EF\u9009\uFF0C\u4E00\u53E5\u8BDD\u8BF4\u660E\u7528\u9014" },
                  hh(P.Input, {
                    h: hh,
                    value: draft.description,
                    placeholder: "\u53EF\u9009",
                    onChange: function(e) {
                      patch({ description: e.target.value });
                    }
                  })
                )
              );
            },
            validate: function() {
              return String(draft.name || "").trim() ? "" : "\u51ED\u636E\u96C6\u540D\u4E0D\u80FD\u4E3A\u7A7A";
            }
          },
          {
            key: "secrets",
            label: "\u5173\u8054\u51ED\u636E",
            hint: "\u53EF\u8DF3\u8FC7\uFF1B\u4FDD\u5B58\u51ED\u636E\u96C6\u65F6\u4E00\u5E76\u5EFA\u7ACB\u5173\u8054",
            optional: true,
            render: function(hh) {
              var q = (M.snap.pickQ || "").trim().toLowerCase();
              var rows = (M.snap.secrets || []).filter(function(sec) {
                if (!q) return true;
                var kind = K.KIND_LABEL[sec.kind] || sec.kind || "";
                return (sec.name || "").toLowerCase().indexOf(q) >= 0 || kind.toLowerCase().indexOf(q) >= 0;
              });
              var notes = draft.notes || {};
              var picked = (draft.secretIds || []).map(function(id) {
                var hit = (M.snap.secrets || []).filter(function(sec) {
                  return sec.id === id;
                })[0];
                return { id, name: hit ? hit.name : id };
              });
              function setNote(id, value) {
                var next = Object.assign({}, notes);
                next[id] = value;
                patch({ notes: next });
              }
              function toggleSecret(id) {
                var ids = (draft.secretIds || []).slice();
                var at = ids.indexOf(id);
                if (at >= 0) ids.splice(at, 1);
                else ids.push(id);
                patch({ secretIds: ids });
              }
              return hh(
                "div",
                { className: "wbctl-form" },
                hh(
                  "div",
                  { className: "full" },
                  picked.length ? hh(C.Field, {
                    h: hh,
                    label: "\u672C\u51ED\u636E\u96C6\u7684\u5907\u6CE8",
                    hint: "\u53EF\u9009\uFF1A\u6BCF\u884C\u53EA\u4F5C\u7528\u4E8E\u300C\u8FD9\u6761\u51ED\u636E + \u8FD9\u4E2A\u51ED\u636E\u96C6\u300D\uFF0C\u4E0D\u5F71\u54CD\u51ED\u636E\u672C\u4F53\u7684\u5907\u6CE8"
                  }, picked.map(function(item) {
                    return hh(
                      "div",
                      { key: item.id, className: "wbv-note-row" },
                      hh("span", { className: "wbv-note-name", title: item.name }, item.name),
                      hh(P.Input, {
                        h: hh,
                        value: notes[item.id] || "",
                        maxLength: 200,
                        placeholder: "\u5982\uFF1A\u5DE5\u4F5C\u90AE\u7BB1 / \u6BCF\u6708\u8F6E\u6362",
                        "aria-label": item.name + " \u7684\u5907\u6CE8",
                        onChange: function(e) {
                          setNote(item.id, e.target.value);
                        }
                      })
                    );
                  })) : null,
                  hh(
                    C.Field,
                    { h: hh, label: "\u51ED\u636E", hint: "\u4E0A\u9762\u76F4\u63A5\u641C\u3001\u4E0B\u9762\u76F4\u63A5\u52FE\uFF1B\u7A7A\u51ED\u636E\u96C6\u4E5F\u80FD\u4FDD\u5B58\uFF0C\u7A0D\u540E\u518D\u6302" },
                    hh(FilterChecklist, {
                      items: rows.map(function(sec) {
                        return { id: sec.id, name: sec.name, meta: K.KIND_LABEL[sec.kind] || sec.kind };
                      }),
                      selected: draft.secretIds || [],
                      onToggle: toggleSecret,
                      query: M.snap.pickQ,
                      onQuery: function(v) {
                        M.setPickQ(v);
                      },
                      title: "\u4FDD\u9669\u7BB1\u91CC\u7684\u51ED\u636E",
                      total: (M.snap.secrets || []).length,
                      selectedText: "\u5DF2\u9009",
                      clearText: "\u6E05\u7A7A",
                      onClear: function() {
                        if (M.snap.busy) return;
                        patch({ secretIds: [] });
                      },
                      searchPlaceholder: "\u641C\u7D22\u51ED\u636E\u540D\u6216\u7C7B\u578B",
                      emptyText: "\u4FDD\u9669\u7BB1\u8FD8\u6CA1\u6709\u51ED\u636E\uFF0C\u5148\u53BB\u51ED\u636E\u9875\u65B0\u5EFA\u4E00\u6761",
                      noMatchText: "\u6CA1\u6709\u5339\u914D\u7684\u51ED\u636E",
                      loadingText: "\u8BFB\u53D6\u4E2D\u2026",
                      disabled: M.snap.busy,
                      autoFocus: false
                    })
                  )
                )
              );
            },
            validate: function() {
              return "";
            }
          }
        ],
        submitting: M.snap.busy,
        error: M.snap.msg,
        onClose: M.snap.busy ? null : function() {
          M.patchDraft(null);
        },
        onSubmit: M.saveDraft,
        submitText: "\u4FDD\u5B58",
        cancelText: "\u53D6\u6D88",
        nextText: "\u4E0B\u4E00\u6B65",
        backText: "\u4E0A\u4E00\u6B65"
      });
    }
    function renderDeleteConfirm(M) {
      var h = M.h;
      var del = M.snap.del;
      if (!del) return null;
      return h(ConfirmDialog, {
        h,
        React: M.React,
        title: "\u5220\u9664\u51ED\u636E\u96C6\u300C" + del.set.name + "\u300D\uFF1F",
        message: "\u53EA\u89E3\u9664\u4E0E\u51ED\u636E\u3001\u51ED\u636E\u96C6\u7EC4\u7684\u5173\u8054\uFF0C\u51ED\u636E\u672C\u8EAB\u4FDD\u7559\u3002",
        confirmText: "\u786E\u8BA4\u5220\u9664",
        busyText: "\u5220\u9664\u4E2D\u2026",
        busy: M.snap.busy,
        onCancel: function() {
          if (!M.snap.busy) M.setDel(null);
        },
        onConfirm: M.confirmRemoveSet
      });
    }
    function renderNotice(M) {
      var h = M.h;
      return h(N.Notice, { h, kind: "error", text: M.snap.error || M.snap.msg });
    }
    function renderCreateBtn(M, short) {
      var h = M.h;
      return h(
        C.Btn,
        { h, key: "create", kind: "primary", onClick: M.startCreate },
        iconLabel(h, Plus2, "\u65B0\u5EFA\u51ED\u636E\u96C6", { short: Boolean(short) })
      );
    }
    function renderRefreshBtn(M, short) {
      var h = M.h;
      return h(
        C.Btn,
        { h, key: "refresh", onClick: M.load },
        iconLabel(h, Refresh, "\u5237\u65B0", { short: Boolean(short) })
      );
    }
    module2.exports = {
      renderToolbar,
      renderSearch,
      renderEmpty,
      renderLoading,
      renderItems,
      renderCards,
      renderPager,
      renderListBody,
      renderScroll,
      renderDetailBody,
      renderDetailFoot,
      renderFormDialog,
      renderDeleteConfirm,
      renderNotice,
      renderCreateBtn,
      renderRefreshBtn
    };
  }
});

// packages/addons/vault/client/views/sets/state.cjs
var require_state3 = __commonJS({
  "packages/addons/vault/client/views/sets/state.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var K = require_kinds();
    var Lock2 = require_lock();
    var Reveal = require_reveal();
    var Panel = require_panel();
    var store = require_store();
    var Parts = require_parts3();
    var VIEW_KEY = "sets";
    var DETAIL_ID = "vault-set-detail";
    var SET_PAGE_SIZE = 10;
    var stages = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var ledgers = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var models = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function init() {
      return {
        loading: true,
        items: [],
        error: "",
        secrets: [],
        groups: [],
        active: null,
        // 当前选中的凭据集（换档不丢）
        detail: { setId: "", secrets: [], groups: [], error: "" },
        q: "",
        page: 1,
        msg: "",
        busy: false,
        draft: null,
        // { id?, name, description, secretIds, prevSecretIds, notes }
        del: null,
        // { set } 删除确认
        pickQ: "",
        // 弹窗第二步的凭据搜索词
        groupFilter: "",
        // 中档左栏的凭据集组筛选（空串 = 全部）
        guard: null
        // 上一次壳记下的守卫快照
      };
    }
    function stageFor(React, h, api) {
      if (!stages) return Panel.createStage(React, h);
      var hit = stages.get(api);
      if (!hit) {
        hit = Panel.createStage(React, h);
        stages.set(api, hit);
      }
      return hit;
    }
    function ledgerFor(api) {
      if (!ledgers) return { seq: 0, settled: false };
      var hit = ledgers.get(api);
      if (!hit) {
        hit = { seq: 0, settled: false };
        ledgers.set(api, hit);
      }
      return hit;
    }
    function useModel(props, tier) {
      var h = props.h;
      var api = props.api;
      var lang = props.lang || "zh";
      var React = props.React;
      var slot = store.slot(api, VIEW_KEY, init);
      var snap = store.use(React, slot);
      var ledger = ledgerFor(api);
      var scroll = store.scrollProps(React, ledger);
      var stage = stageFor(React, h, api);
      function set(patch) {
        store.write(slot, patch);
      }
      function now() {
        return slot.value;
      }
      var guard = Lock2.use({ api, C, React });
      var g = guard.ready ? { ready: true, locked: guard.locked, initialized: guard.initialized, error: guard.error } : snap.guard || { ready: false, locked: true, initialized: false, error: "" };
      var reveal = Reveal({ api, C, React, h, onError: function(text) {
        set({ msg: text });
      } });
      function load() {
        if (g.locked) return;
        var seq = ledger.seq += 1;
        set({ loading: true });
        Promise.all([
          C.call(api, "vault.setList", { q: now().q }),
          C.call(api, "vault.secretList", {}),
          C.call(api, "vault.groupList", {})
        ]).then(function(r) {
          if (ledger.seq !== seq) return;
          set({
            loading: false,
            items: r[0] && r[0].items || [],
            secrets: r[1] && (r[1].items || r[1].secrets) || [],
            groups: r[2] && r[2].items || [],
            error: ""
          });
          var cur = now().active;
          if (cur) openSet(cur);
        }).catch(function(e) {
          if (ledger.seq !== seq) return;
          set({ loading: false, items: [], error: C.errText(e) });
        });
      }
      React.useEffect(function() {
        if (!guard.ready) return;
        store.write(slot, { guard: g });
        if (g.locked) {
          ledger.seq += 1;
          ledger.settled = true;
          set({
            loading: false,
            items: [],
            secrets: [],
            groups: [],
            active: null,
            detail: { setId: "", secrets: [], groups: [], error: "" },
            q: "",
            draft: null,
            del: null,
            msg: ""
          });
          stage.close(DETAIL_ID);
          reveal.close();
          return;
        }
        if (ledger.settled) return;
        ledger.settled = true;
        load();
      }, [guard.ready, guard.locked]);
      function clearActive() {
        set({ active: null, detail: { setId: "", secrets: [], groups: [], error: "" } });
      }
      function setGroupFilter(id) {
        set({ groupFilter: id || "" });
      }
      function openSet(row) {
        set({ active: row, detail: { setId: row.id, secrets: [], groups: [], error: "" } });
        var seq = ledger.seq += 1;
        return C.call(api, "vault.setGet", { id: row.id }).then(function(r) {
          if (ledger.seq !== seq) return;
          set({ detail: { setId: row.id, secrets: r && r.secrets || [], groups: r && r.groupIds || [], error: "" } });
        }).catch(function(e) {
          if (ledger.seq !== seq) return;
          set({ detail: { setId: row.id, secrets: [], groups: [], error: C.errText(e) } });
        });
      }
      function openDetailPanel(row) {
        return openSet(row).then(function() {
          model = Object.assign(model, {});
          stage.open({
            id: DETAIL_ID,
            kind: "full",
            title: row && row.name || "\u51ED\u636E\u96C6\u8BE6\u60C5",
            dismissible: true,
            maskLabel: "\u8FD4\u56DE\u51ED\u636E\u96C6\u5217\u8868",
            render: function() {
              return Parts.renderDetailBody(model);
            },
            footer: function() {
              return Parts.renderDetailFoot(model);
            }
          });
        });
      }
      function startCreate() {
        set({ draft: { name: "", description: "", secretIds: [], prevSecretIds: [], notes: {} }, pickQ: "", msg: "" });
      }
      function startEdit(setRow) {
        var current = now().detail.setId === setRow.id ? now().detail.secrets : [];
        var ids = current.map(function(s) {
          return s.id;
        });
        var notes = {};
        current.forEach(function(s) {
          if (s.note) notes[s.id] = s.note;
        });
        set({
          draft: {
            id: setRow.id,
            name: setRow.name,
            description: setRow.description || "",
            secretIds: ids,
            prevSecretIds: ids.slice(),
            notes
          },
          pickQ: "",
          msg: ""
        });
      }
      function patchDraft(patch) {
        if (!patch) {
          set({ draft: null });
          return;
        }
        var d = now().draft;
        if (!d) return;
        set({ draft: Object.assign({}, d, patch) });
      }
      function saveDraft() {
        var d = now().draft;
        if (!d || !String(d.name || "").trim()) return set({ msg: "\u51ED\u636E\u96C6\u540D\u4E0D\u80FD\u4E3A\u7A7A" });
        set({ busy: true, msg: "" });
        var secrets = [];
        var next = d.secretIds || [];
        var notes = d.notes || {};
        next.forEach(function(id) {
          secrets.push({ id, note: String(notes[id] || "") });
        });
        var body = { name: String(d.name).trim(), description: d.description || "" };
        if (secrets.length) body.secrets = secrets;
        var req = d.id ? C.call(api, "vault.setUpdate", Object.assign({ id: d.id }, body)) : C.call(api, "vault.setCreate", body);
        req.then(function() {
          var removed = (d.prevSecretIds || []).filter(function(id) {
            return next.indexOf(id) < 0;
          });
          if (!d.id || !removed.length) return null;
          var jobs = removed.map(function(secretId) {
            return C.call(api, "vault.setDetachSecret", { setId: d.id, secretId });
          });
          return Promise.all(jobs).catch(function(e) {
            set({ msg: "\u51ED\u636E\u96C6\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u6709\u51ED\u636E\u6CA1\u80FD\u79FB\u51FA\uFF1A" + C.errText(e) });
          });
        }).then(function() {
          set({ busy: false, draft: null });
          if (!d.id) set({ page: 1 });
          load();
        }).catch(function(e) {
          set({ busy: false, msg: C.errText(e) });
        });
      }
      function removeSet(setRow) {
        set({ del: { set: setRow } });
      }
      function confirmRemoveSet() {
        var d = now().del;
        if (!d) return;
        set({ busy: true, msg: "" });
        C.call(api, "vault.setDelete", { id: d.set.id }).then(function() {
          set({ busy: false, del: null, active: null });
          load();
        }).catch(function(e) {
          set({ busy: false, msg: C.errText(e) });
        });
      }
      function toggleGroup(groupId, on) {
        var active = now().active;
        if (!active) return;
        set({ busy: true, msg: "" });
        var action = on ? "vault.groupAttachSet" : "vault.groupDetachSet";
        C.call(api, action, { groupId, setId: active.id }).then(function() {
          set({ busy: false });
          openSet(active);
          load();
        }).catch(function(e) {
          set({ busy: false, msg: C.errText(e) });
        });
      }
      function setQ(v) {
        set({ q: v, page: 1 });
      }
      function setPage(v) {
        set({ page: v });
      }
      function setPickQ(v) {
        set({ pickQ: v });
      }
      function setDel(v) {
        set({ del: v });
      }
      React.useEffect(function() {
        var cur = now().active;
        if (cur) openSet(cur);
      }, []);
      React.useEffect(function() {
        return function() {
          if (stage.has(DETAIL_ID)) stage.close(DETAIL_ID);
        };
      }, []);
      var items = (snap.items || []).filter(function(setRow) {
        var q = (snap.q || "").trim();
        if (q && (setRow.name || "").indexOf(q) < 0 && (setRow.description || "").indexOf(q) < 0) return false;
        if (snap.groupFilter && (setRow.groupIds || []).indexOf(snap.groupFilter) < 0) return false;
        return true;
      });
      var model = {
        props,
        h,
        React,
        api,
        lang,
        C,
        K,
        tier,
        snap,
        guard: g,
        stage,
        scroll,
        reveal,
        items,
        pageSize: SET_PAGE_SIZE,
        detail: snap.detail,
        active: snap.active,
        locked: Boolean(snap.guard && snap.guard.locked) || Boolean((snap.items || []).length === 0 && g.locked),
        load,
        refreshGuard: function() {
          guard.refresh();
        },
        openSet,
        openDetailPanel,
        startCreate,
        startEdit,
        patchDraft,
        saveDraft,
        removeSet,
        confirmRemoveSet,
        toggleGroup,
        setQ,
        setPage,
        setPickQ,
        clearActive,
        setGroupFilter,
        groups: snap.groups || [],
        setDel
      };
      if (!models || !api || typeof api !== "object") return model;
      var live = models.get(api);
      if (!live) {
        live = {};
        models.set(api, live);
      }
      Object.keys(live).forEach(function(k) {
        delete live[k];
      });
      model = Object.assign(live, model);
      return model;
    }
    module2.exports = { useModel, SET_PAGE_SIZE, DETAIL_ID };
  }
});

// packages/addons/vault/client/views/sets.cjs
var require_sets = __commonJS({
  "packages/addons/vault/client/views/sets.cjs"(exports2, module2) {
    "use strict";
    var State = require_state3();
    var Parts = require_parts3();
    var C = require_common();
    var N = require_notice();
    var P = require_page();
    var Lock2 = require_lock();
    var GLYPHS2 = require_icons2().ICONS;
    var Layers2 = GLYPHS2["layers"];
    module2.exports = function SetsWide(props) {
      var h = props.h;
      var M = State.useModel(props, "wide");
      if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h, text: "\u6B63\u5728\u8BFB\u53D6\u4FDD\u9669\u7BB1\u72B6\u6001\u2026" }));
      if (M.guard.locked) return h(Lock2.Panel, { h, C, lang: M.lang, error: M.guard.error });
      var active = M.active;
      var screen = h(
        "div",
        Object.assign({ className: "wbv" }, M.scroll),
        M.reveal.view,
        h(P.PageHead, {
          h,
          count: M.snap.loading ? "" : M.items.length + " \u4E2A\u51ED\u636E\u96C6",
          actions: [Parts.renderRefreshBtn(M), Parts.renderCreateBtn(M)]
        }),
        Parts.renderToolbar(M),
        Parts.renderNotice(M),
        h(
          "div",
          { className: "wbv-split" },
          h(
            "div",
            { className: "wbv-list" },
            h(
              "div",
              { className: "wbv-list-body" },
              M.snap.loading ? Parts.renderLoading(M) : M.items.length === 0 ? Parts.renderEmpty(M) : Parts.renderItems(M),
              Parts.renderPager(M)
            )
          ),
          h(P.Card, {
            h,
            title: active ? active.name : null,
            icon: active ? Layers2 : null,
            actions: active ? [
              h(
                C.Btn,
                { h, key: "edit", onClick: function() {
                  M.startEdit(active);
                } },
                h("span", null, "\u7F16\u8F91")
              ),
              h(
                C.Btn,
                { h, key: "del", kind: "danger", onClick: function() {
                  M.removeSet(active);
                } },
                h("span", null, "\u5220\u9664\u51ED\u636E\u96C6")
              )
            ] : null
          }, Parts.renderDetailBody(M))
        ),
        Parts.renderFormDialog(M),
        Parts.renderDeleteConfirm(M)
      );
      return M.stage.host(screen);
    };
  }
});

// packages/addons/vault/client/views/sets/screen.cjs
var require_screen2 = __commonJS({
  "packages/addons/vault/client/views/sets/screen.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var N = require_notice();
    var P = require_page();
    var GLYPHS2 = require_icons2().ICONS;
    var iconLabel = require_icon_label2();
    var sectionFold = require_section_fold();
    var Parts = require_parts3();
    var foldMakers = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var foldFallback = null;
    function sectionFoldOf(M) {
      var React = M.React && typeof M.React.createElement === "function" ? M.React : { createElement: M.h };
      if (!foldMakers || !React) {
        if (!foldFallback) foldFallback = sectionFold.createSectionFold(React);
        return foldFallback;
      }
      var hit = foldMakers.get(React);
      if (!hit) {
        hit = sectionFold.createSectionFold(React);
        foldMakers.set(React, hit);
      }
      return hit;
    }
    function sectionsOf(M) {
      var items = M.items || [];
      var groups = M.groups || [];
      var used = {};
      var out = groups.map(function(grp) {
        var rows = items.filter(function(setRow2) {
          return (setRow2.groupIds || []).indexOf(grp.id) >= 0;
        });
        rows.forEach(function(setRow2) {
          used[setRow2.id] = true;
        });
        return { id: grp.id, title: grp.name, count: rows.length, rows };
      }).filter(function(sec) {
        return sec.count > 0;
      });
      var loose = items.filter(function(setRow2) {
        return !used[setRow2.id];
      });
      if (loose.length) out.push({ id: "", title: "\u672A\u5206\u7EC4", count: loose.length, rows: loose });
      return out;
    }
    function foldHint(sec) {
      var rows = sec.rows || [];
      var names = rows.slice(0, 2).map(function(row) {
        return row.name;
      }).filter(Boolean);
      if (!names.length) return "";
      return rows.length > names.length ? names.join("\u3001") + " \u7B49 " + rows.length + " \u4E2A" : names.join("\u3001");
    }
    function setRow(M, setRowData, onPick, dense) {
      var h = M.h;
      var on = M.active && M.active.id === setRowData.id;
      var groupText = (setRowData.groupIds || []).length + " \u4E2A\u51ED\u636E\u96C6\u7EC4";
      var countPill = h("span", { className: "wbv-pill" }, (setRowData.secretCount || 0) + " \u6761");
      var row = dense ? {
        className: "dense",
        title: h("span", { className: "wbv-set-line" }, [
          h("span", { className: "wbv-set-line-name" }, setRowData.name),
          countPill
        ]),
        note: h("span", { className: "wbv-set-note" }, [
          setRowData.description ? h("span", { className: "wbv-set-note-text" }, setRowData.description) : null,
          h("span", { className: "wbv-set-note-meta" }, setRowData.description ? " \xB7 " + groupText : groupText)
        ])
      } : { title: setRowData.name, badges: countPill, note: setRowData.description || "", meta: groupText };
      return h("button", {
        key: setRowData.id,
        type: "button",
        className: "wbv-card-btn" + (on ? " on" : ""),
        "aria-pressed": on ? "true" : "false",
        "data-row-id": setRowData.id,
        onClick: function() {
          (onPick || function(r) {
            M.openSet(r);
          })(setRowData);
        }
      }, h(P.CardRow, Object.assign({ h, rowId: setRowData.id }, row)));
    }
    function renderGroupedList(M, opts) {
      var h = M.h;
      var o = opts || {};
      var D = sectionFoldOf(M).SectionFold;
      if (M.snap.loading) return h(C.Empty, { h, text: "\u8BFB\u53D6\u51ED\u636E\u96C6\u2026" });
      if (!M.items.length) return Parts.renderEmpty(M);
      var sections = sectionsOf(M);
      return h("div", { className: "wbv-sec-group" }, sections.map(function(sec) {
        var key = sec.id || "loose";
        var cards = h("div", { className: "wbv-cards wbv-cards-dense" }, sec.rows.map(function(row) {
          return setRow(M, row, o.onPick, true);
        }));
        if (sec.count === 1) return h("div", { key, className: "wbv-sec-single" }, cards);
        return h(D, {
          key,
          id: key,
          title: sec.title,
          count: sec.count,
          countLabel: "\u4E2A\u51ED\u636E\u96C6",
          hint: foldHint(sec),
          strategy: "never",
          storageKey: o.foldScope || "vault-sets",
          react: M.React,
          className: "wbv-set-section"
        }, cards);
      }));
    }
    function renderRail(M) {
      var h = M.h;
      var groups = M.groups || [];
      var active = M.snap.groupFilter || "";
      function item(id, label, count) {
        return h(
          "button",
          {
            key: id || "all",
            type: "button",
            className: "wbv-rail-item" + (active === id ? " on" : ""),
            onClick: function() {
              M.setGroupFilter(id);
            }
          },
          h("span", { className: "wbv-rail-name" }, label),
          h("span", { className: "wbv-rail-count" }, String(count))
        );
      }
      return h(
        "aside",
        { className: "wbv-rail", "aria-label": "\u51ED\u636E\u96C6\u7EC4\u7B5B\u9009" },
        h("div", { className: "wbv-rail-title" }, "\u51ED\u636E\u96C6\u7EC4"),
        item("", "\u5168\u90E8\u51ED\u636E\u96C6", (M.snap.items || []).length),
        groups.map(function(grp) {
          var n = (M.snap.items || []).filter(function(s) {
            return (s.groupIds || []).indexOf(grp.id) >= 0;
          }).length;
          return item(grp.id, grp.name, n);
        })
      );
    }
    function renderDetailPane(M, opts) {
      var h = M.h;
      var o = opts || {};
      if (!M.active) {
        return h(P.EmptyState, {
          h,
          icon: GLYPHS2.folder,
          title: "\u9009\u4E00\u4E2A\u51ED\u636E\u96C6",
          hint: "\u5DE6\u8FB9\u70B9\u4E00\u4E2A\u770B\u5B83\u91CC\u9762\u7684\u51ED\u636E\u4E0E\u6302\u9760\u7684\u51ED\u636E\u96C6\u7EC4\u3002"
        });
      }
      return h(
        "div",
        { className: "wbv-sec-detail" },
        o.narrow ? h(
          "div",
          { className: "wbv-screen-head" },
          h(P.IconAction, { h, Icon: GLYPHS2["arrow-left"], label: "\u8FD4\u56DE\u51ED\u636E\u96C6\u5217\u8868", onClick: function() {
            M.clearActive();
          } }),
          h("span", { className: "wbv-screen-title" }, M.active.name)
        ) : null,
        M.snap.msg ? h(N.Notice, { h, kind: "error", text: M.snap.msg }) : null,
        Parts.renderDetailBody(M),
        h("div", { className: "wbv-sec-actions" }, Parts.renderDetailFoot(M))
      );
    }
    module2.exports = {
      sectionsOf,
      renderGroupedList,
      renderRail,
      renderDetailPane,
      renderSetRow: setRow
    };
  }
});

// packages/addons/vault/client/views/sets/mid.cjs
var require_mid2 = __commonJS({
  "packages/addons/vault/client/views/sets/mid.cjs"(exports2, module2) {
    "use strict";
    var State = require_state3();
    var Parts = require_parts3();
    var Screen = require_screen2();
    var C = require_common();
    var P = require_page();
    var Lock2 = require_lock();
    module2.exports = function SetsMid(props) {
      var h = props.h;
      var M = State.useModel(props, "mid");
      var GLYPHS2 = require_icons2().ICONS;
      var iconLabel = require_icon_label2();
      if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h, text: "\u6B63\u5728\u8BFB\u53D6\u4FDD\u9669\u7BB1\u72B6\u6001\u2026" }));
      if (M.guard.locked) return h(Lock2.Panel, { h, C, lang: M.lang, error: M.guard.error });
      return M.stage.host(h(
        M.React.Fragment,
        null,
        h(
          "div",
          Object.assign({ className: "wbv" }, M.scroll),
          h(P.PageHead, {
            h,
            count: M.snap.loading ? "" : M.items.length + " \u4E2A\u51ED\u636E\u96C6",
            actions: [
              h(C.Btn, { h, key: "refresh", onClick: M.load }, iconLabel(h, GLYPHS2["refresh-cw"], "\u5237\u65B0", { short: true })),
              Parts.renderCreateBtn(M, true)
            ]
          }),
          h("div", { className: "wbv-toolbar" }, Parts.renderSearch(M)),
          Parts.renderNotice(M),
          h(
            "div",
            { className: "wbv-panes wbv-panes-3" },
            Screen.renderRail(M),
            h(
              "div",
              { className: "wbv-pane-list" },
              h(
                "div",
                { className: "wbv-list-body" },
                M.snap.loading ? Parts.renderLoading(M) : M.items.length === 0 ? Parts.renderEmpty(M) : h("div", { className: "wbv-cards" }, M.items.map(function(setRow) {
                  return Screen.renderSetRow(M, setRow, M.openSet);
                })),
                Parts.renderPager(M)
              )
            ),
            h("div", { className: "wbv-pane-detail" }, Screen.renderDetailPane(M, {}))
          )
        ),
        M.reveal.view,
        Parts.renderFormDialog(M),
        Parts.renderDeleteConfirm(M)
      ));
    };
  }
});

// packages/addons/vault/client/views/sets/compact.cjs
var require_compact3 = __commonJS({
  "packages/addons/vault/client/views/sets/compact.cjs"(exports2, module2) {
    "use strict";
    var State = require_state3();
    var Parts = require_parts3();
    var Screen = require_screen2();
    var C = require_common();
    var P = require_page();
    var Lock2 = require_lock();
    module2.exports = function SetsCompact(props) {
      var h = props.h;
      var M = State.useModel(props, "compact");
      if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h, text: "\u6B63\u5728\u8BFB\u53D6\u4FDD\u9669\u7BB1\u72B6\u6001\u2026" }));
      if (M.guard.locked) return h(Lock2.Panel, { h, C, lang: M.lang, error: M.guard.error });
      return M.stage.host(h(
        M.React.Fragment,
        null,
        h(
          "div",
          Object.assign({ className: "wbv" }, M.scroll),
          h(P.PageHead, { h, count: M.snap.loading ? "" : M.items.length + " \u4E2A\u51ED\u636E\u96C6", actions: [Parts.renderRefreshBtn(M, true), Parts.renderCreateBtn(M, true)] }),
          h("div", { className: "wbv-toolbar" }, Parts.renderSearch(M)),
          Parts.renderNotice(M),
          h(
            "div",
            { className: "wbv-panes" },
            h(
              "div",
              { className: "wbv-pane-list" },
              h("div", { className: "wbv-list-body" }, Screen.renderGroupedList(M, { onPick: M.openSet, foldScope: "vault-sets-compact" }))
            ),
            h("div", { className: "wbv-pane-detail" }, Screen.renderDetailPane(M, {}))
          )
        ),
        M.reveal.view,
        Parts.renderFormDialog(M),
        Parts.renderDeleteConfirm(M)
      ));
    };
  }
});

// packages/addons/vault/client/views/sets/narrow.cjs
var require_narrow3 = __commonJS({
  "packages/addons/vault/client/views/sets/narrow.cjs"(exports2, module2) {
    "use strict";
    var State = require_state3();
    var Parts = require_parts3();
    var Screen = require_screen2();
    var C = require_common();
    var P = require_page();
    var Lock2 = require_lock();
    module2.exports = function SetsNarrow(props) {
      var h = props.h;
      var M = State.useModel(props, "narrow");
      if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h, text: "\u6B63\u5728\u8BFB\u53D6\u4FDD\u9669\u7BB1\u72B6\u6001\u2026" }));
      if (M.guard.locked) return h(Lock2.Panel, { h, C, lang: M.lang, error: M.guard.error });
      var body;
      if (M.active) {
        body = h("div", Object.assign({ className: "wbv" }, M.scroll), Screen.renderDetailPane(M, { narrow: true }));
      } else {
        body = h(
          "div",
          Object.assign({ className: "wbv" }, M.scroll),
          h(P.PageHead, { h, count: M.snap.loading ? "" : M.items.length + " \u4E2A\u51ED\u636E\u96C6", actions: [Parts.renderCreateBtn(M, true)] }),
          h("div", { className: "wbv-toolbar" }, Parts.renderSearch(M)),
          Parts.renderNotice(M),
          h("div", { className: "wbv-body" }, Screen.renderGroupedList(M, { onPick: M.openSet, foldScope: "vault-sets-narrow" }))
        );
      }
      return M.stage.host(h(
        M.React.Fragment,
        null,
        body,
        M.reveal.view,
        Parts.renderFormDialog(M),
        Parts.renderDeleteConfirm(M)
      ));
    };
  }
});

// packages/addons/vault/client/views/groups/state.cjs
var require_state4 = __commonJS({
  "packages/addons/vault/client/views/groups/state.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var Lock2 = require_lock();
    var Reveal = require_reveal();
    var Panel = require_panel();
    var store = require_store();
    var VIEW_KEY = "groups";
    var DETAIL_ID = "vault-group-detail";
    var GROUP_PAGE_SIZE = 20;
    var PICK_PAGE = 20;
    var stages = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var ledgers = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var models = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function filterGroups(rows, keyword) {
      var q = String(keyword || "").trim().toLowerCase();
      var list = rows || [];
      if (!q) return list;
      return list.filter(function(row) {
        return String(row.name || "").toLowerCase().indexOf(q) >= 0;
      });
    }
    function init() {
      return {
        loading: true,
        rows: [],
        error: "",
        msg: "",
        busy: false,
        form: null,
        // { mode, id, name, description, setIds, error, busy }
        active: null,
        // 当前选中的凭据集组（换档不丢）
        detail: { id: null, rows: [], loading: false, error: "" },
        // 组内每个凭据集一段
        groupPage: 1,
        q: "",
        // 左栏按名称过滤，纯客户端，不落库
        subjects: null,
        // 模块关联对象的只读弹层
        sets: [],
        del: null,
        // { row, moveTo }
        pick: { q: "", rows: [], page: 1, loading: false },
        guard: null
      };
    }
    function stageFor(React, h, api) {
      if (!stages) return Panel.createStage(React, h);
      var hit = stages.get(api);
      if (!hit) {
        hit = Panel.createStage(React, h);
        stages.set(api, hit);
      }
      return hit;
    }
    function ledgerFor(api) {
      if (!ledgers) return { seq: 0, settled: false };
      var hit = ledgers.get(api);
      if (!hit) {
        hit = { seq: 0, settled: false };
        ledgers.set(api, hit);
      }
      return hit;
    }
    function useModel(props, tier) {
      var h = props.h;
      var api = props.api;
      var lang = props.lang || "zh";
      var React = props.React;
      var slot = store.slot(api, VIEW_KEY, init);
      var snap = store.use(React, slot);
      var ledger = ledgerFor(api);
      var scroll = store.scrollProps(React, ledger);
      var stage = stageFor(React, h, api);
      function set(patch) {
        store.write(slot, patch);
      }
      function now() {
        return slot.value;
      }
      var guard = Lock2.use({ api, C, React });
      var g = guard.ready ? { ready: true, locked: guard.locked, initialized: guard.initialized, error: guard.error } : snap.guard || { ready: false, locked: true, initialized: false, error: "" };
      var cardList = tier === "compact" || tier === "narrow";
      var reveal = Reveal({ api, C, React, h, onError: function(text) {
        set({ msg: text });
      } });
      function setsOfGroup(row) {
        return (now().sets || []).filter(function(set2) {
          return (set2.groupIds || []).indexOf(row.id) >= 0;
        });
      }
      function load() {
        if (g.locked) {
          set({ loading: false, rows: [], error: "" });
          return;
        }
        reveal.close();
        var seq = ledger.seq += 1;
        set({ loading: true });
        Promise.all([
          C.call(api, "vault.groupList"),
          C.call(api, "vault.setList", {}).catch(function() {
            return { items: [] };
          })
        ]).then(function(r) {
          if (ledger.seq !== seq) return;
          set({
            loading: false,
            rows: r[0] && r[0].items || [],
            sets: r[1] && r[1].items || [],
            error: ""
          });
          var cur = now().active;
          if (cur) {
            var hit = (r[0] && r[0].items || []).filter(function(grp) {
              return grp.id === cur.id;
            })[0];
            set({ active: hit || null });
            if (!hit) set({ detail: { id: null, rows: [], loading: false, error: "" } });
          }
        }).catch(function(e) {
          if (ledger.seq !== seq) return;
          set({ loading: false, rows: [], error: C.errText(e) });
        });
      }
      React.useEffect(function() {
        if (!guard.ready) return;
        store.write(slot, { guard: g });
        if (g.locked) {
          ledger.seq += 1;
          ledger.settled = true;
          set({
            loading: false,
            rows: [],
            sets: [],
            active: null,
            detail: { id: null, rows: [], loading: false, error: "" },
            form: null,
            del: null,
            subjects: null,
            pick: { q: "", rows: [], page: 1, loading: false },
            msg: ""
          });
          stage.close(DETAIL_ID);
          reveal.close();
          return;
        }
        if (ledger.settled) return;
        ledger.settled = true;
        load();
      }, [guard.ready, guard.locked]);
      function patchForm(patch) {
        var f = now().form;
        if (!patch) {
          set({ form: null });
          return;
        }
        if (!f) return;
        set({ form: Object.assign({}, f, patch) });
      }
      function openCreate() {
        set({
          form: { mode: "create", id: "", name: "", description: "", setIds: [], error: "", busy: false },
          pick: { q: "", rows: [], page: 1, loading: false }
        });
      }
      function openEdit(row) {
        set({
          form: {
            mode: "edit",
            id: row.id,
            name: row.name || "",
            description: row.description || "",
            setIds: setsOfGroup(row).map(function(s) {
              return s.id;
            }),
            error: "",
            busy: false
          },
          pick: { q: "", rows: [], page: 1, loading: false }
        });
      }
      function closeForm() {
        var f = now().form;
        if (f && f.busy) return;
        set({ form: null });
      }
      function toggleFormSet(id) {
        var f = now().form;
        if (!f) return;
        var cur = f.setIds || [];
        var next = cur.indexOf(id) >= 0 ? cur.filter(function(x) {
          return x !== id;
        }) : cur.concat([id]);
        patchForm({ setIds: next });
      }
      function pickQuery(v) {
        set({ pick: Object.assign({}, now().pick, { q: v, page: 1, loading: true }) });
      }
      function pickMore() {
        var p = now().pick;
        if (p.page * PICK_PAGE >= p.rows.length) return;
        set({ pick: Object.assign({}, p, { page: p.page + 1 }) });
      }
      function pickClear() {
        patchForm({ setIds: [] });
        set({ pick: Object.assign({}, now().pick, { q: "", page: 1 }) });
      }
      function syncSets(groupId, setIds) {
        return Promise.all(setIds.map(function(setId) {
          return C.call(api, "vault.groupAttachSet", { groupId, setId }).then(
            function() {
              return 0;
            },
            function() {
              return 1;
            }
          );
        })).then(function(results) {
          return results.reduce(function(sum, n) {
            return sum + n;
          }, 0);
        });
      }
      function unsyncSets(groupId, setIds) {
        return Promise.all(setIds.map(function(setId) {
          return C.call(api, "vault.groupDetachSet", { groupId, setId }).then(
            function() {
              return 0;
            },
            function() {
              return 1;
            }
          );
        })).then(function(results) {
          return results.reduce(function(sum, n) {
            return sum + n;
          }, 0);
        });
      }
      function submitForm() {
        var f = now().form;
        if (!f) return;
        if (!f.name.trim()) return patchForm({ error: "\u51ED\u636E\u96C6\u7EC4\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A" });
        var name = f.name.trim();
        var description = f.description.trim();
        patchForm({ busy: true, error: "" });
        if (f.mode === "create") {
          C.call(api, "vault.groupCreate", { name, description }).then(function(r) {
            return syncSets(r && r.id, f.setIds || []).then(function(failed) {
              set({ form: null });
              set({ msg: failed ? "\u51ED\u636E\u96C6\u7EC4\u5DF2\u521B\u5EFA\uFF0C" + failed + " \u4E2A\u51ED\u636E\u96C6\u6302\u8F7D\u5931\u8D25\uFF0C\u53EF\u518D\u6B21\u7F16\u8F91\u8865\u6302" : "" });
              load();
            });
          }).catch(function(e) {
            patchForm({ busy: false, error: C.errText(e) });
          });
          return;
        }
        var group = (now().rows || []).filter(function(grp) {
          return grp.id === f.id;
        })[0];
        if (!group) return patchForm({ busy: false, error: "\u8FD9\u4E2A\u51ED\u636E\u96C6\u7EC4\u5DF2\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u8BD5" });
        var attached = setsOfGroup(group).map(function(set2) {
          return set2.id;
        });
        var toAdd = (f.setIds || []).filter(function(id) {
          return attached.indexOf(id) < 0;
        });
        var toRemove = attached.filter(function(id) {
          return (f.setIds || []).indexOf(id) < 0;
        });
        var renamed = name !== String(group.name || "");
        var redescribed = description !== String(group.description || "");
        var update = renamed || redescribed ? C.call(api, "vault.groupUpdate", { id: f.id, name, description }) : Promise.resolve(null);
        update.then(function() {
          return Promise.all([syncSets(f.id, toAdd), unsyncSets(f.id, toRemove)]);
        }).then(function(counts) {
          var failed = (counts[0] || 0) + (counts[1] || 0);
          set({ form: null });
          set({ msg: failed ? "\u51ED\u636E\u96C6\u7EC4\u5DF2\u4FDD\u5B58\uFF0C" + failed + " \u4E2A\u51ED\u636E\u96C6\u8C03\u6574\u5931\u8D25\uFF0C\u53EF\u518D\u6B21\u7F16\u8F91\u8865\u505A" : "" });
          load();
        }).catch(function(e) {
          patchForm({ busy: false, error: C.errText(e) });
        });
      }
      function remove(row) {
        set({ del: { row, moveTo: "" } });
      }
      function setDel(v) {
        set({ del: v });
      }
      function confirmRemove() {
        var d = now().del;
        if (!d) return;
        set({ busy: true, msg: "" });
        C.call(api, "vault.groupDelete", { id: d.row.id, moveTo: d.moveTo || void 0 }).then(function() {
          set({ busy: false, del: null });
          var cur = now().active;
          if (cur && cur.id === d.row.id) {
            set({ active: null, detail: { id: null, rows: [], loading: false, error: "" } });
            reveal.close();
          }
          load();
        }).catch(function(e) {
          set({ busy: false, msg: C.errText(e) });
        });
      }
      function selectGroup(row) {
        if (g.locked) return;
        var cur = now().active;
        if (cur && cur.id === row.id) return;
        reveal.close();
        set({ active: row });
        return null;
      }
      function openDetail(row) {
        selectGroup(row);
        setsOfGroup(row);
        return null;
      }
      function clearActive() {
        reveal.close();
        set({ active: null });
      }
      function openDetailPanel(row) {
        selectGroup(row);
        stage.open({
          id: DETAIL_ID,
          kind: "full",
          title: row && row.name || "\u51ED\u636E\u96C6\u7EC4\u8BE6\u60C5",
          dismissible: true,
          maskLabel: "\u8FD4\u56DE\u51ED\u636E\u96C6\u7EC4\u5217\u8868",
          render: function() {
            return Parts.renderDetailBody(model);
          },
          footer: function() {
            return Parts.renderDetailFoot(model);
          }
        });
        return null;
      }
      function showSubjects(row) {
        set({ subjects: { group: row, items: [], loading: true, error: "" } });
        var seq = ledger.seq += 1;
        C.call(api, "vault.subjectsOf", { groupId: row.id }).then(function(r) {
          if (ledger.seq !== seq) return;
          set({ subjects: { group: row, items: r && r.items || [], loading: false, error: "" } });
        }).catch(function(e) {
          if (ledger.seq !== seq) return;
          set({ subjects: { group: row, items: [], loading: false, error: C.errText(e) } });
        });
      }
      function setPick(patch) {
        if (!patch) return;
        set({ pick: Object.assign({}, now().pick, patch) });
      }
      function setQ(v) {
        set({ q: v, groupPage: 1 });
      }
      function setPage(v) {
        set({ groupPage: v });
      }
      function setSubjects(v) {
        set({ subjects: v });
      }
      function setPickPage(v) {
        set({ pick: Object.assign({}, now().pick, { page: v }) });
      }
      var formOpen = Boolean(snap.form);
      var pickQ = snap.pick.q;
      React.useEffect(function() {
        if (!formOpen) return void 0;
        var alive = true;
        var timer = setTimeout(function() {
          set({ pick: Object.assign({}, now().pick, { loading: true }) });
          C.call(api, "vault.setList", pickQ ? { q: pickQ } : {}).then(function(r) {
            if (!alive) return;
            set({ pick: { q: pickQ, rows: r && r.items || [], page: 1, loading: false } });
          }).catch(function() {
            if (alive) set({ pick: Object.assign({}, now().pick, { loading: false }) });
          });
        }, pickQ ? 200 : 0);
        return function() {
          alive = false;
          clearTimeout(timer);
        };
      }, [formOpen, pickQ]);
      var active = snap.active;
      var activeSets = active ? setsOfGroup(active).slice().sort(function(a, b) {
        return String(a.name).localeCompare(String(b.name), "zh-Hans-CN");
      }) : [];
      var activeSetKey = activeSets.map(function(s) {
        return s.id;
      }).join(",");
      var activeId = active ? active.id : "";
      React.useEffect(function() {
        if (!activeId || g.locked) {
          set({ detail: { id: null, rows: [], loading: false, error: "" } });
          return void 0;
        }
        var alive = true;
        set({ detail: { id: activeId, rows: [], loading: true, error: "" } });
        var jobs = activeSets.map(function(setRow) {
          return C.call(api, "vault.setGet", { id: setRow.id }).then(function(r) {
            return { id: setRow.id, name: setRow.name, secrets: r && r.secrets || [], error: "" };
          }).catch(function(e) {
            return { id: setRow.id, name: setRow.name, secrets: [], error: C.errText(e) };
          });
        });
        Promise.all(jobs).then(function(rows2) {
          if (!alive) return;
          set({ detail: { id: activeId, rows: rows2, loading: false, error: "" } });
        });
        return function() {
          alive = false;
        };
      }, [activeId, activeSetKey, g.locked]);
      React.useEffect(function() {
        var cur = now().active;
        if (cur && tier === "narrow") openDetailPanel(cur);
      }, []);
      React.useEffect(function() {
        return function() {
          if (stage.has(DETAIL_ID)) stage.close(DETAIL_ID);
        };
      }, []);
      var keyword = String(snap.q || "").trim();
      var rows = filterGroups(snap.rows, keyword);
      var model = {
        props,
        h,
        React,
        api,
        lang,
        C,
        tier,
        snap,
        guard: g,
        stage,
        scroll,
        reveal,
        cardList,
        rows,
        keyword,
        pageSize: GROUP_PAGE_SIZE,
        pickPage: PICK_PAGE,
        active,
        activeSets,
        load,
        refreshGuard: function() {
          guard.refresh();
        },
        openCreate,
        openEdit,
        closeForm,
        patchForm,
        toggleFormSet,
        pickQuery,
        pickMore,
        pickClear,
        submitForm,
        remove,
        setDel,
        confirmRemove,
        selectGroup,
        openDetail,
        clearActive,
        openDetailPanel,
        setsOfGroup,
        showSubjects,
        setSubjects,
        setQ,
        setPage,
        setPickPage,
        setPick
      };
      if (!models || !api || typeof api !== "object") return model;
      var live = models.get(api);
      if (!live) {
        live = {};
        models.set(api, live);
      }
      Object.keys(live).forEach(function(k) {
        delete live[k];
      });
      model = Object.assign(live, model);
      return model;
    }
    var Parts = null;
    function bindParts(mod) {
      Parts = mod;
    }
    module2.exports = {
      useModel,
      filterGroups,
      bindParts,
      GROUP_PAGE_SIZE,
      DETAIL_ID
    };
  }
});

// packages/addons/vault/client/views/groups-form.cjs
var require_groups_form = __commonJS({
  "packages/addons/vault/client/views/groups-form.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var N = require_notice();
    var P = require_page();
    var Dialog = require_dialog().Dialog;
    var FilterChecklist = require_filter_checklist();
    function renderGroupForm(ctx) {
      var h = ctx.h;
      var React = ctx.React;
      var formS = ctx.formS;
      var pickS = ctx.pickS;
      var patchForm = ctx.patchForm;
      var toggleFormSet = ctx.toggleFormSet;
      var pickQuery = ctx.pickQuery;
      var pickClear = ctx.pickClear;
      var pickMore = ctx.pickMore;
      var closeForm = ctx.closeForm;
      var submitForm = ctx.submitForm;
      var PICK_PAGE = ctx.PICK_PAGE;
      return h(
        Dialog,
        {
          h,
          React,
          title: formS[0].mode === "edit" ? "\u7F16\u8F91\u51ED\u636E\u96C6\u7EC4" : "\u65B0\u5EFA\u51ED\u636E\u96C6\u7EC4",
          titleId: "wbv-group-form-title",
          icon: formS[0].mode === "edit" ? "pencil" : "plus",
          busy: formS[0].busy,
          onClose: closeForm,
          closeOnEscape: !formS[0].busy,
          closeOnMask: !formS[0].busy,
          autoFocus: false
        },
        h(
          "div",
          { className: "wbv-modal-body" },
          h(
            C.Field,
            { h, label: "\u51ED\u636E\u96C6\u7EC4\u540D\u79F0" },
            h(P.Input, {
              h,
              value: formS[0].name,
              placeholder: "\u5982 \u5C11\u6570\u6D3E / \u5DE5\u4F5C\u90AE\u7BB1",
              disabled: formS[0].busy,
              autoFocus: true,
              onChange: function(e) {
                patchForm({ name: e.target.value });
              }
            })
          ),
          h(
            C.Field,
            { h, label: "\u63CF\u8FF0" },
            h(P.Input, {
              h,
              value: formS[0].description,
              placeholder: "\u53EF\u9009",
              disabled: formS[0].busy,
              onChange: function(e) {
                patchForm({ description: e.target.value });
              }
            })
          ),
          h(
            C.Field,
            { h, label: "\u51ED\u636E\u96C6\uFF08\u53EF\u591A\u9009\uFF09", hint: "\u52FE\u9009\u7684\u51ED\u636E\u96C6\u4F1A\u4E00\u5E76\u6302\u5230\u8FD9\u4E2A\u51ED\u636E\u96C6\u7EC4" },
            h(FilterChecklist, {
              items: pickS[0].rows.slice(0, pickS[0].page * PICK_PAGE).map(function(set) {
                return { id: set.id, name: set.name, meta: (set.secretCount || 0) + " \u6761" };
              }),
              selected: formS[0].setIds || [],
              onToggle: toggleFormSet,
              query: pickS[0].q,
              onQuery: pickQuery,
              title: "\u5168\u90E8\u51ED\u636E\u96C6",
              total: pickS[0].rows.length,
              selectedText: "\u5DF2\u9009",
              clearText: "\u6E05\u7A7A",
              onClear: pickClear,
              searchPlaceholder: "\u641C\u7D22\u51ED\u636E\u96C6\u540D\u3001\u8D26\u53F7\u6216\u63CF\u8FF0",
              loading: pickS[0].loading,
              hasMore: pickS[0].page * PICK_PAGE < pickS[0].rows.length,
              onLoadMore: pickMore,
              emptyText: "\u8FD8\u6CA1\u6709\u51ED\u636E\u96C6\uFF0C\u53EF\u5148\u5EFA\u7EC4\uFF0C\u518D\u5230\u300C\u51ED\u636E\u96C6\u300D\u9875\u65B0\u5EFA",
              noMatchText: "\u6CA1\u6709\u5339\u914D\u7684\u51ED\u636E\u96C6",
              noMoreText: pickS[0].rows.length > PICK_PAGE ? "\u6CA1\u6709\u66F4\u591A" : "",
              loadingText: "\u52A0\u8F7D\u4E2D\u2026",
              disabled: formS[0].busy,
              autoFocus: false
            })
          ),
          h(N.Notice, { h, kind: "error", text: formS[0].error })
        ),
        h(
          "div",
          { className: "wbv-modal-foot" },
          h("span", { className: "wbv-grow" }),
          h(C.Btn, { h, disabled: formS[0].busy, onClick: closeForm }, "\u53D6\u6D88"),
          h(
            C.Btn,
            { h, kind: "primary", disabled: formS[0].busy, onClick: submitForm },
            formS[0].busy ? formS[0].mode === "edit" ? "\u4FDD\u5B58\u4E2D\u2026" : "\u521B\u5EFA\u4E2D\u2026" : formS[0].mode === "edit" ? "\u4FDD\u5B58" : "\u521B\u5EFA"
          )
        )
      );
    }
    module2.exports = { renderGroupForm };
  }
});

// packages/addons/vault/client/views/groups/parts.cjs
var require_parts4 = __commonJS({
  "packages/addons/vault/client/views/groups/parts.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var N = require_notice();
    var P = require_page();
    var K = require_kinds();
    var GLYPHS2 = require_icons2().ICONS;
    var Icon2 = require_icons2().Icon;
    var ListPager = require_list_pager();
    var iconLabel = require_icon_label2();
    var Dialog = require_dialog().Dialog;
    var ConfirmDialog = require_dialog().ConfirmDialog;
    var renderGroupForm = require_groups_form().renderGroupForm;
    var Folder2 = GLYPHS2["folder"];
    var Plus2 = GLYPHS2["plus"];
    var Refresh = GLYPHS2["refresh-cw"];
    var Eye2 = GLYPHS2["eye"];
    function page(M) {
      return ListPager.clampPage(M.snap.groupPage, M.rows.length, M.pageSize);
    }
    function renderListPane(M, body) {
      var h = M.h;
      return h(
        "div",
        { className: "wbv-list" },
        h(P.Input, {
          h,
          className: "wbv-search",
          placeholder: "\u6309\u540D\u79F0\u8FC7\u6EE4\u51ED\u636E\u96C6\u7EC4",
          "aria-label": "\u6309\u540D\u79F0\u8FC7\u6EE4\u51ED\u636E\u96C6\u7EC4",
          value: M.snap.q,
          onChange: function(e) {
            M.setQ(e.target.value);
          }
        }),
        body,
        renderPager(M)
      );
    }
    function picker(M, onPick) {
      return onPick || function(row) {
        M.selectGroup(row);
      };
    }
    function renderItems(M, onPick) {
      var h = M.h;
      var pick = picker(M, onPick);
      return ListPager.pageSlice(M.rows, page(M), M.pageSize).map(function(row) {
        var on = M.active && M.active.id === row.id;
        var sets = M.setsOfGroup(row);
        return h(
          "button",
          {
            key: row.id,
            type: "button",
            className: "wbv-item" + (on ? " on" : ""),
            "aria-pressed": on ? "true" : "false",
            onClick: function() {
              pick(row);
            }
          },
          h(
            "div",
            { className: "wbv-item-top" },
            h(Icon2, { name: "folder", size: "inline", className: "wbv-item-icon", "aria-hidden": true }),
            h("span", { className: "wbv-item-title" }, row.name),
            h("span", { className: "wbv-grow" }),
            h("span", { className: "wbv-pill" }, (row.secretCount || 0) + " \u6761")
          ),
          h(
            "div",
            { className: "wbv-item-sub" },
            (row.description || "\u2014") + " \xB7 " + sets.length + " \u4E2A\u51ED\u636E\u96C6"
          )
        );
      });
    }
    function renderCards(M, detailed, onPick) {
      var h = M.h;
      var pick = picker(M, onPick);
      return ListPager.pageSlice(M.rows, page(M), M.pageSize).map(function(row) {
        var on = M.active && M.active.id === row.id;
        var sets = detailed ? M.setsOfGroup(row) : [];
        return h("button", {
          key: row.id,
          type: "button",
          className: "wbv-card-btn" + (on ? " on" : ""),
          "aria-pressed": on ? "true" : "false",
          onClick: function() {
            pick(row);
          }
        }, h(P.CardRow, {
          h,
          title: row.name,
          badges: h("span", { className: "wbv-pill" }, (row.secretCount || 0) + " \u6761"),
          note: detailed ? row.description || "\u672A\u586B\u5199\u63CF\u8FF0" : "",
          meta: detailed ? sets.length + " \u4E2A\u51ED\u636E\u96C6" : ""
        }));
      });
    }
    function renderPager(M) {
      var h = M.h;
      if (ListPager.pageCount(M.rows.length, M.pageSize) <= 1) return null;
      return h(ListPager, {
        h,
        page: page(M),
        pageSize: M.pageSize,
        total: M.rows.length,
        label: "\u51ED\u636E\u96C6\u7EC4",
        key: "group-pager",
        onChange: function(next) {
          M.setPage(next);
        }
      });
    }
    function renderListBody(M, rows) {
      var h = M.h;
      return h(
        "div",
        { className: "wbv-list-body" },
        M.snap.loading ? h(C.Empty, { h, text: "\u8BFB\u53D6\u51ED\u636E\u96C6\u7EC4\u2026" }) : M.snap.rows.length === 0 ? h(P.EmptyState, {
          h,
          icon: Folder2,
          title: "\u8FD8\u6CA1\u6709\u51ED\u636E\u96C6\u7EC4",
          hint: "\u5EFA\u4E00\u4E2A\u7EC4\uFF0C\u628A\u51ED\u636E\u96C6\u6302\u8FDB\u6765\uFF0C\u518D\u628A\u6A21\u5757\u5BF9\u8C61\u5173\u8054\u5230\u7EC4\u3002"
        }, h(
          C.Btn,
          { h, kind: "primary", onClick: M.openCreate },
          h(Icon2, { name: "plus", size: "inline", "aria-hidden": true }),
          "\u65B0\u5EFA\u51ED\u636E\u96C6\u7EC4"
        )) : M.rows.length === 0 ? h(P.EmptyState, {
          h,
          icon: GLYPHS2["search"],
          title: "\u6CA1\u6709\u5339\u914D\u7684\u51ED\u636E\u96C6\u7EC4",
          hint: "\u6362\u4E2A\u5173\u952E\u8BCD\u8BD5\u8BD5\u3002"
        }, h(C.Btn, { h, onClick: function() {
          M.setQ("");
        } }, "\u6E05\u7A7A\u8FC7\u6EE4")) : rows
      );
    }
    function renderGroupSets(M, active) {
      var h = M.h;
      var groupSets = M.setsOfGroup(active);
      if (groupSets.length === 0) {
        return h(
          "div",
          { className: "wbv-muted", style: { marginTop: "10px" } },
          "\u8FD9\u4E2A\u51ED\u636E\u96C6\u7EC4\u8FD8\u6CA1\u6302\u51ED\u636E\u96C6\u3002\u70B9\u53F3\u4E0A\u89D2\u300C\u7F16\u8F91\u300D\u628A\u51ED\u636E\u96C6\u6302\u8FDB\u6765\uFF0C\u7EC4\u91CC\u5C31\u4F1A\u5E26\u4E0A\u5B83\u4EEC\u7684\u51ED\u636E\u3002"
        );
      }
      var detail = M.snap.detail;
      return h(M.React.Fragment, null, groupSets.map(function(setRow, i) {
        var hit = detail.id === active.id ? detail.rows.filter(function(r) {
          return r.id === setRow.id;
        })[0] || null : null;
        var body;
        if (!hit || detail.loading) body = h("div", { className: "wbv-muted" }, "\u8BFB\u53D6\u4E2D\u2026");
        else if (hit.error) body = h(N.Notice, { h, kind: "error", text: hit.error });
        else if (hit.secrets.length === 0) body = h("div", { className: "wbv-muted" }, "\u8FD9\u4E2A\u51ED\u636E\u96C6\u8FD8\u6CA1\u6709\u51ED\u636E\u3002");
        else body = h("div", { className: "wbv-cards" }, hit.secrets.map(function(sec) {
          return h(P.CardRow, {
            h,
            key: sec.id,
            rowId: sec.id,
            title: sec.name,
            badges: K.kindPills(h, K.kindsOf(sec)),
            note: sec.note ? sec.note : "\u672A\u586B\u5907\u6CE8",
            meta: C.fmtTime(sec.updatedAt, M.lang),
            actions: [
              h(C.Btn, {
                h,
                key: "eye",
                kind: "ghost",
                title: "\u67E5\u770B\u660E\u6587",
                "aria-label": "\u67E5\u770B\u660E\u6587",
                onClick: function() {
                  M.reveal.show(sec);
                }
              }, iconLabel(h, Eye2, "\u67E5\u770B\u660E\u6587"))
            ]
          });
        }));
        return h(
          "div",
          { key: setRow.id, className: "wbv-set-block" },
          h(
            "div",
            { className: "wbv-label", style: { marginTop: i === 0 ? "14px" : "12px" } },
            setRow.name + " \xB7 " + ((setRow.secretCount || 0) + " \u6761")
          ),
          body
        );
      }));
    }
    function renderDetailBody(M) {
      var h = M.h;
      var active = M.active;
      return !active ? h(C.Empty, { h, text: "\u5DE6\u4FA7\u9009\u4E00\u4E2A\u51ED\u636E\u96C6\u7EC4\uFF0C\u67E5\u770B\u7EC4\u5185\u51ED\u636E\u96C6\u4E0E\u51ED\u636E\u3002" }) : h(
        M.React.Fragment,
        null,
        h(
          "div",
          { className: "wbv-muted", style: { marginBottom: "10px" } },
          active.description || "\u672A\u586B\u5199\u63CF\u8FF0"
        ),
        // 挂载凭据集不再单独列一排胶囊：下面每段明细的标题已经写着「集合名 · N 条」。
        renderGroupSets(M, active)
      );
    }
    function renderDetailFoot(M) {
      var h = M.h;
      var active = M.active;
      if (!active) return null;
      return h(
        "div",
        { className: "wbv-modal-foot" },
        h(
          C.Btn,
          { h, key: "edit", onClick: function() {
            M.openEdit(active);
          } },
          h(Icon2, { name: "pencil", size: "inline", "aria-hidden": true }),
          "\u7F16\u8F91"
        ),
        h(
          C.Btn,
          { h, key: "subjects", onClick: function() {
            M.showSubjects(active);
          } },
          h(Icon2, { name: "link-2", size: "inline", "aria-hidden": true }),
          "\u5173\u8054\u5BF9\u8C61"
        ),
        h(
          C.Btn,
          { h, key: "del", kind: "danger", onClick: function() {
            M.remove(active);
          } },
          h(Icon2, { name: "trash-2", size: "inline", "aria-hidden": true }),
          "\u5220\u9664\u51ED\u636E\u96C6\u7EC4"
        )
      );
    }
    function formSlot(M) {
      var f = M.snap.form;
      return {
        get 0() {
          return f;
        },
        1: function(v) {
          M.patchForm(v);
        }
      };
    }
    function pickSlot(M) {
      return {
        get 0() {
          return M.snap.pick;
        },
        1: function(v) {
          M.setPick(v);
        }
      };
    }
    function renderForm(M) {
      if (!M.snap.form) return null;
      return renderGroupForm({
        h: M.h,
        React: M.React,
        formS: formSlot(M),
        pickS: pickSlot(M),
        patchForm: M.patchForm,
        toggleFormSet: M.toggleFormSet,
        pickQuery: M.pickQuery,
        pickClear: M.pickClear,
        pickMore: M.pickMore,
        closeForm: M.closeForm,
        submitForm: M.submitForm,
        PICK_PAGE: M.pickPage
      });
    }
    function renderDeleteConfirm(M) {
      var h = M.h;
      var del = M.snap.del;
      if (!del) return null;
      return h(
        ConfirmDialog,
        {
          h,
          React: M.React,
          title: "\u5220\u9664\u51ED\u636E\u96C6\u7EC4\u300C" + del.row.name + "\u300D\uFF1F",
          message: "\u53EA\u5220\u9664\u51ED\u636E\u96C6\u7EC4\u4E0E\u51ED\u636E\u96C6\u3001\u5173\u8054\u5BF9\u8C61\u7684\u7ED1\u5B9A\uFF0C\u51ED\u636E\u4E0E\u51ED\u636E\u96C6\u672C\u8EAB\u90FD\u4FDD\u7559\u3002",
          confirmText: "\u786E\u8BA4\u5220\u9664",
          busyText: "\u5220\u9664\u4E2D\u2026",
          busy: M.snap.busy,
          onCancel: function() {
            if (!M.snap.busy) M.setDel(null);
          },
          onConfirm: M.confirmRemove
        },
        h(
          C.Field,
          { h, label: "\u7EC4\u5185\u51ED\u636E\u96C6\u6539\u6302\u5230", hint: "\u7559\u7A7A\u8868\u793A\u4ECE\u6240\u6709\u51ED\u636E\u96C6\u7EC4\u79FB\u51FA\uFF08\u51ED\u636E\u96C6\u4E0E\u51ED\u636E\u4E0D\u5220\uFF09" },
          h(
            P.Select,
            {
              h,
              value: del.moveTo,
              disabled: M.snap.busy,
              onChange: function(e) {
                M.setDel({ row: del.row, moveTo: e.target.value });
              }
            },
            h("option", { value: "" }, "\u4E0D\u8F6C\u79FB\uFF08\u79FB\u51FA\u51ED\u636E\u96C6\u7EC4\uFF09"),
            M.snap.rows.filter(function(grp) {
              return grp.id !== del.row.id;
            }).map(function(grp) {
              return h("option", { key: grp.id, value: grp.id }, grp.name);
            })
          )
        )
      );
    }
    function renderSubjects(M) {
      var h = M.h;
      var subjects = M.snap.subjects;
      if (!subjects) return null;
      return h(
        Dialog,
        {
          h,
          React: M.React,
          title: "\u300C" + subjects.group.name + "\u300D\u7684\u5173\u8054\u5BF9\u8C61",
          titleId: "wbv-group-subjects-title",
          onClose: function() {
            M.setSubjects(null);
          }
        },
        h(
          "div",
          { className: "wbv-modal-body" },
          subjects.loading ? h(C.Empty, { h, text: "\u8BFB\u53D6\u4E2D\u2026" }) : subjects.error ? h(N.Notice, { h, kind: "error", text: subjects.error }) : subjects.items.length === 0 ? h(P.EmptyState, {
            h,
            title: "\u8FD8\u6CA1\u6709\u6A21\u5757\u5173\u8054\u5230\u8FD9\u4E2A\u51ED\u636E\u96C6\u7EC4",
            hint: "\u5173\u8054\u5728\u4E1A\u52A1\u65B9\u754C\u9762\u91CC\u8BBE\u7F6E\uFF08\u4F8B\u5982\u7AD9\u70B9\u8BB0\u5F55\u9875\u7684\u300C\u51ED\u636E\u96C6\u7EC4\u300D\uFF09\uFF1B\u8FD9\u91CC\u53EA\u8BFB\u3002"
          }) : h(P.DataTable, {
            h,
            label: "\u5173\u8054\u5BF9\u8C61",
            columns: [{ key: "type", label: "\u7C7B\u578B" }, { key: "id", label: "\u5BF9\u8C61 id" }, { key: "title", label: "\u6807\u9898" }],
            rows: subjects.items,
            renderRow: function(item, i) {
              return h(
                "tr",
                { key: i },
                h("td", null, h("span", { className: "wbv-pill" }, item.subjectType)),
                h("td", null, h("span", { className: "wbv-code" }, item.subjectId)),
                h("td", null, item.title || "\u2014")
              );
            }
          })
        ),
        h(
          "div",
          { className: "wbv-modal-foot" },
          h("span", { className: "wbv-muted wbv-grow" }, "\u5173\u8054\u5728\u4E1A\u52A1\u65B9\u754C\u9762\u91CC\u8BBE\u7F6E\uFF08\u4F8B\u5982\u7AD9\u70B9\u8BB0\u5F55\u9875\u7684\u300C\u51ED\u636E\u96C6\u7EC4\u300D\uFF09\uFF1B\u8FD9\u91CC\u53EA\u8BFB\u3002"),
          h(C.Btn, { h, onClick: function() {
            M.setSubjects(null);
          } }, "\u5173\u95ED")
        )
      );
    }
    function renderRefreshBtn(M, short) {
      var h = M.h;
      return h(C.Btn, { h, key: "refresh", onClick: M.load }, iconLabel(h, Refresh, "\u5237\u65B0", { short: Boolean(short) }));
    }
    function renderCreateBtn(M, short) {
      var h = M.h;
      return h(
        C.Btn,
        { h, key: "create", kind: "primary", onClick: M.openCreate },
        iconLabel(h, Plus2, "\u65B0\u5EFA\u51ED\u636E\u96C6\u7EC4", { short: Boolean(short) })
      );
    }
    function renderNotice(M) {
      var h = M.h;
      return h(N.Notice, { h, kind: "error", text: M.snap.error || M.snap.msg });
    }
    function renderCount(M) {
      if (M.snap.loading) return "";
      return M.keyword ? M.rows.length + " / " + M.snap.rows.length + " \u4E2A\u51ED\u636E\u96C6\u7EC4" : M.rows.length + " \u4E2A\u51ED\u636E\u96C6\u7EC4";
    }
    module2.exports = {
      renderListPane,
      renderListBody,
      renderItems,
      renderCards,
      renderPager,
      renderGroupSets,
      renderDetailBody,
      renderDetailFoot,
      renderForm,
      renderDeleteConfirm,
      renderSubjects,
      renderRefreshBtn,
      renderCreateBtn,
      renderNotice,
      renderCount
    };
  }
});

// packages/addons/vault/client/views/groups.cjs
var require_groups = __commonJS({
  "packages/addons/vault/client/views/groups.cjs"(exports2, module2) {
    "use strict";
    var State = require_state4();
    var Parts = require_parts4();
    var C = require_common();
    var P = require_page();
    var Lock2 = require_lock();
    State.bindParts(Parts);
    module2.exports = function GroupsView(props) {
      var h = props.h;
      var M = State.useModel(props, "wide");
      if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h, text: "\u6B63\u5728\u8BFB\u53D6\u4FDD\u9669\u7BB1\u72B6\u6001\u2026" }));
      if (M.guard.locked) return h(Lock2.Panel, { h, C, lang: M.lang, error: M.guard.error });
      return M.stage.host(h(
        "div",
        Object.assign({ className: "wbv" }, M.scroll),
        M.reveal.view,
        h(P.PageHead, {
          h,
          count: Parts.renderCount(M),
          sub: "\u628A\u51ED\u636E\u96C6\u5F52\u7EC4\uFF0C\u518D\u628A\u4E1A\u52A1\u6A21\u5757\u7684\u5BF9\u8C61\u5173\u8054\u5230\u7EC4\uFF1B\u7EC4\u672C\u8EAB\u4E0D\u5B58\u660E\u6587\u3002",
          actions: [Parts.renderRefreshBtn(M), Parts.renderCreateBtn(M)]
        }),
        Parts.renderNotice(M),
        h(
          "div",
          { className: "wbv-split" },
          // renderListPane 自己就是 `.wbv-list`（.wbv-split 的第一条轨道），这里不再套一层。
          // 宽档右栏就是详情，点行只换右栏（selectGroup）；压栈会把同一份详情再叠一层整屏抽屉。
          Parts.renderListPane(M, Parts.renderListBody(M, Parts.renderItems(M, M.selectGroup))),
          h("div", { className: "wbv-detail" }, Parts.renderDetailBody(M), Parts.renderDetailFoot(M))
        ),
        Parts.renderForm(M),
        Parts.renderDeleteConfirm(M),
        Parts.renderSubjects(M)
      ));
    };
    module2.exports.filterGroups = State.filterGroups;
  }
});

// packages/addons/vault/client/views/groups/mid.cjs
var require_mid3 = __commonJS({
  "packages/addons/vault/client/views/groups/mid.cjs"(exports2, module2) {
    "use strict";
    var State = require_state4();
    var Parts = require_parts4();
    var C = require_common();
    var P = require_page();
    var Lock2 = require_lock();
    State.bindParts(Parts);
    module2.exports = function GroupsMid(props) {
      var h = props.h;
      var M = State.useModel(props, "mid");
      if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h, text: "\u6B63\u5728\u8BFB\u53D6\u4FDD\u9669\u7BB1\u72B6\u6001\u2026" }));
      if (M.guard.locked) return h(Lock2.Panel, { h, C, lang: M.lang, error: M.guard.error });
      return M.stage.host(h(
        M.React.Fragment,
        null,
        h(
          "div",
          Object.assign({ className: "wbv" }, M.scroll),
          h(P.PageHead, { h, count: Parts.renderCount(M), sub: "\u628A\u51ED\u636E\u96C6\u5F52\u7EC4\uFF0C\u518D\u628A\u4E1A\u52A1\u6A21\u5757\u7684\u5BF9\u8C61\u5173\u8054\u5230\u7EC4\u3002", actions: [Parts.renderRefreshBtn(M, true), Parts.renderCreateBtn(M, true)] }),
          Parts.renderNotice(M),
          h(
            "div",
            { className: "wbv-panes" },
            h("div", { className: "wbv-pane-list" }, Parts.renderListPane(M, Parts.renderListBody(M, Parts.renderItems(M, M.openDetail)))),
            h(
              "div",
              { className: "wbv-pane-detail" },
              h("div", { className: "wbv-body" }, Parts.renderDetailBody(M)),
              h("div", { className: "wbv-sec-actions" }, Parts.renderDetailFoot(M))
            )
          )
        ),
        M.reveal.view,
        Parts.renderForm(M),
        Parts.renderDeleteConfirm(M),
        Parts.renderSubjects(M)
      ));
    };
  }
});

// packages/addons/vault/client/views/groups/narrow.cjs
var require_narrow4 = __commonJS({
  "packages/addons/vault/client/views/groups/narrow.cjs"(exports2, module2) {
    "use strict";
    var State = require_state4();
    var Parts = require_parts4();
    var C = require_common();
    var P = require_page();
    var Lock2 = require_lock();
    var GLYPHS2 = require_icons2().ICONS;
    State.bindParts(Parts);
    module2.exports = function GroupsNarrow(props) {
      var h = props.h;
      var M = State.useModel(props, "narrow");
      if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h, text: "\u6B63\u5728\u8BFB\u53D6\u4FDD\u9669\u7BB1\u72B6\u6001\u2026" }));
      if (M.guard.locked) return h(Lock2.Panel, { h, C, lang: M.lang, error: M.guard.error });
      var body;
      if (M.active) {
        body = h(
          "div",
          Object.assign({ className: "wbv" }, M.scroll),
          h(
            "div",
            { className: "wbv-screen-head" },
            h(P.IconAction, { h, Icon: GLYPHS2["arrow-left"], label: "\u8FD4\u56DE\u51ED\u636E\u96C6\u7EC4\u5217\u8868", onClick: function() {
              M.clearActive();
            } }),
            h("span", { className: "wbv-screen-title" }, M.active.name)
          ),
          h("div", { className: "wbv-body" }, Parts.renderDetailBody(M)),
          h("div", { className: "wbv-sec-actions" }, Parts.renderDetailFoot(M))
        );
      } else {
        body = h(
          "div",
          Object.assign({ className: "wbv" }, M.scroll),
          h(P.PageHead, { h, count: Parts.renderCount(M), actions: [Parts.renderCreateBtn(M, true)] }),
          Parts.renderNotice(M),
          h(
            "div",
            { className: "wbv-body" },
            Parts.renderListPane(M, Parts.renderListBody(M, Parts.renderCards(M, false, M.openDetailPanel)))
          )
        );
      }
      return M.stage.host(h(
        M.React.Fragment,
        null,
        body,
        M.reveal.view,
        Parts.renderForm(M),
        Parts.renderDeleteConfirm(M),
        Parts.renderSubjects(M)
      ));
    };
  }
});

// packages/addons/vault/client/views/config.cjs
var require_config = __commonJS({
  "packages/addons/vault/client/views/config.cjs"(exports2, module2) {
    "use strict";
    var GLYPHS2 = require_icons2().ICONS;
    var Icon2 = require_icons2().Icon;
    var C = require_common();
    var N = require_notice();
    var P = require_page();
    var SecretField = require_secret_field();
    module2.exports = function ConfigView(props) {
      var h = props.h;
      var api = props.api;
      var React = props.React;
      var st = React.useState(null);
      var oldPass = React.useState("");
      var newPass = React.useState("");
      var newPass2 = React.useState("");
      var msg = React.useState("");
      var busy = React.useState(false);
      var tick = React.useState(0);
      var show = React.useState({ old: false, next: false, again: false });
      React.useEffect(function() {
        C.call(api, "vault.status").then(function(s) {
          st[1](s);
        }).catch(function(e) {
          msg[1](C.errText(e));
        });
      }, [tick[0]]);
      function run(p) {
        busy[1](true);
        msg[1]("");
        p.then(function() {
          busy[1](false);
          tick[1](tick[0] + 1);
        }).catch(function(e) {
          busy[1](false);
          msg[1](C.errText(e));
        });
      }
      function changePass() {
        if (newPass[0].length < 12) return msg[1]("\u65B0\u53E3\u4EE4\u81F3\u5C11 12 \u4E2A\u5B57\u7B26");
        if (newPass[0] !== newPass2[0]) return msg[1]("\u4E24\u6B21\u8F93\u5165\u7684\u65B0\u53E3\u4EE4\u4E0D\u4E00\u81F4");
        run(C.call(api, "vault.changePassphrase", { oldPassphrase: oldPass[0], newPassphrase: newPass[0] }));
        oldPass[1]("");
        newPass[1]("");
        newPass2[1]("");
      }
      var status = st[0];
      var hint = status && status.passphraseHint ? status.passphraseHint : "\u5C1A\u672A\u751F\u6210";
      return h(
        "div",
        { className: "wbv" },
        h(P.PageHead, {
          h,
          sub: "\u4E3B\u53E3\u4EE4\u662F\u4F60\u81EA\u5DF1\u8BB0\u4F4F\u7684\u90A3\u4E32\u53E3\u4EE4\uFF1A\u4E0D\u843D\u5E93\u3001\u4E0D\u4E0A\u4E91\uFF0C\u6362\u8BBE\u5907\u4E5F\u8F93\u5165\u540C\u4E00\u4E2A\u3002",
          pill: status ? h("span", { className: "wbv-pill" + (status.locked ? " warn" : " ok") }, status.locked ? "\u5DF2\u9501\u5B9A" : "\u5DF2\u89E3\u9501") : null
        }),
        h(N.Notice, { h, kind: "error", text: msg[0] }),
        h(
          P.Card,
          { h, title: "\u4E3B\u53E3\u4EE4\u662F\u4EC0\u4E48", icon: GLYPHS2["lock-keyhole"] },
          h(
            "p",
            { className: "wbv-sub" },
            "\u4E3B\u53E3\u4EE4\u662F\u4F60\u81EA\u5DF1\u8BB0\u4F4F\u7684\u90A3\u4E32\u53E3\u4EE4\uFF0C\u7528\u6765\u6D3E\u751F\u5BC6\u94A5\u5305\u88F9\u4FDD\u9669\u7BB1\u7684 DEK\uFF08\u771F\u6B63\u52A0\u5BC6\u51ED\u636E\u7684\u5BC6\u94A5\uFF09\u3002\u53E3\u4EE4\u672C\u8EAB\u65E2\u4E0D\u843D\u5E93\u4E5F\u4E0D\u4E0A\u4E91\uFF0C\u4E91\u7AEF\u53EA\u6709 KDF \u53C2\u6570\u3001\u5305\u88F9\u540E\u7684 DEK \u4E0E\u5BC6\u6587\uFF0C\u6240\u4EE5\u5FD8\u8BB0\u53E3\u4EE4\u65E0\u6CD5\u627E\u56DE\u3002\u540C\u4E00\u4FDD\u9669\u7BB1\u5728\u6240\u6709\u8BBE\u5907\u4E0A\u5FC5\u987B\u4F7F\u7528\u540C\u4E00\u4E2A\u4E3B\u53E3\u4EE4\u2014\u2014\u6362\u8BBE\u5907\u3001\u91CD\u88C5\u3001\u6362\u673A\u90FD\u662F\u8F93\u5165\u5B83\uFF0C\u800C\u4E0D\u662F\u300C\u91CD\u65B0\u521D\u59CB\u5316\u300D\u3002\u5982\u679C\u67D0\u53F0\u8BBE\u5907\u663E\u793A\u300C\u53E3\u4EE4\u9519\u8BEF\u300D\uFF0C99% \u662F\u8FD9\u53F0\u8BBE\u5907\u4E0A\u8F93\u5165\u7684\u4E3B\u53E3\u4EE4\u4E0E\u6700\u65E9\u7684\u8BBE\u5907\u4E0D\u4E00\u81F4\u3002"
          ),
          h(
            "div",
            { className: "wbv-form-actions" },
            h(
              "span",
              { className: "wbv-muted wbv-grow" },
              "\u4E3B\u53E3\u4EE4\u6307\u7EB9\uFF1A" + hint + "\uFF08\u7531\u53E3\u4EE4\u6D3E\u751F\u7684\u5BC6\u94A5\u7B97\u51FA\uFF0C\u4E0D\u542B\u53E3\u4EE4\u672C\u8EAB\uFF1B\u5404\u8BBE\u5907\u663E\u793A\u4E00\u81F4\u5373\u8868\u793A\u662F\u540C\u4E00\u4E2A\u4E3B\u53E3\u4EE4\uFF09"
            ),
            h(
              C.Btn,
              { h, disabled: busy[0] || !status || status.locked, onClick: function() {
                tick[1](tick[0] + 1);
              } },
              h(Icon2, { name: "refresh-cw", size: "inline", "aria-hidden": true }),
              "\u5237\u65B0\u6307\u7EB9"
            )
          )
        ),
        h(
          P.Card,
          { h, title: "\u4FEE\u6539\u4E3B\u53E3\u4EE4", icon: GLYPHS2["key-round"] },
          h(
            "p",
            { className: "wbv-sub" },
            "\u53EA\u91CD\u5305 DEK \u5E76\u66F4\u65B0\u6307\u7EB9\uFF0C\u4E0D\u4F1A\u91CD\u65B0\u52A0\u5BC6\u5DF2\u6709\u51ED\u636E\uFF1B\u6539\u5B8C\u540E\u5176\u5B83\u8BBE\u5907\u4E0B\u6B21\u89E3\u9501\u65F6\u7528\u65B0\u53E3\u4EE4\uFF0C\u4ECD\u7528\u65E7\u53E3\u4EE4\u4F1A\u63D0\u793A\u300C\u4E3B\u53E3\u4EE4\u5DF2\u5728\u5176\u5B83\u8BBE\u5907\u4FEE\u6539\u300D\u3002"
          ),
          h(
            "div",
            { className: "wbv-form-grid" },
            h(
              C.Field,
              { h, label: "\u5F53\u524D\u53E3\u4EE4" },
              h(SecretField, {
                h,
                show: show[0].old,
                value: oldPass[0],
                autoComplete: "current-password",
                onChange: function(v) {
                  oldPass[1](v);
                },
                onToggle: function() {
                  show[1](Object.assign({}, show[0], { old: !show[0].old }));
                }
              })
            ),
            h(
              C.Field,
              { h, label: "\u65B0\u53E3\u4EE4\uFF08\u81F3\u5C11 12 \u4F4D\uFF09" },
              h(SecretField, {
                h,
                show: show[0].next,
                value: newPass[0],
                autoComplete: "new-password",
                onChange: function(v) {
                  newPass[1](v);
                },
                onToggle: function() {
                  show[1](Object.assign({}, show[0], { next: !show[0].next }));
                }
              })
            ),
            h(
              C.Field,
              { h, label: "\u518D\u8F93\u4E00\u6B21\u65B0\u53E3\u4EE4" },
              h(SecretField, {
                h,
                show: show[0].again,
                value: newPass2[0],
                autoComplete: "new-password",
                onChange: function(v) {
                  newPass2[1](v);
                },
                onToggle: function() {
                  show[1](Object.assign({}, show[0], { again: !show[0].again }));
                }
              })
            )
          ),
          h(
            "div",
            { className: "wbv-form-actions" },
            h("span", { className: "wbv-grow" }),
            h(
              C.Btn,
              { h, kind: "primary", disabled: busy[0], onClick: changePass },
              h(Icon2, { name: "key-round", size: "inline", "aria-hidden": true }),
              "\u4FEE\u6539\u53E3\u4EE4"
            )
          )
        )
      );
    };
  }
});

// packages/addons/vault/client/client.src.cjs
var ICONSET = require_icons2();
var GLYPHS = ICONSET.ICONS;
(function() {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    if (typeof console !== "undefined") console.error("[dsh-workbench-vault] \u5BBF\u4E3B\u524D\u7AEF\u672A\u5C31\u7EEA\uFF0C\u65E0\u6CD5\u6CE8\u518C\u63D2\u4EF6\u754C\u9762");
    module.exports = { name: "dsh-workbench-vault", inject: [], apply: function() {
    } };
    return;
  }
  var React = require("react");
  var h = React.createElement;
  var CSS_ARR = require_styles();
  var CSS = Array.isArray(CSS_ARR) ? CSS_ARR.join("\n") : String(CSS_ARR || "");
  function tabIcon(name) {
    return function() {
      return h(ICONSET.Icon, { name, size: "inline" });
    };
  }
  var withProps = require_view_props()(h, React, host.Slot);
  var injectStyles = require_inject_styles();
  function ensureStyles() {
    injectStyles({ id: "wb-vault-style", css: CSS, addon: "wb-addon-vault" });
  }
  ensureStyles();
  var slotBindSiteGroups = require_slot_bind_site_groups()({
    React,
    h,
    injectCss: ensureStyles
  });
  var StatusView = withProps(require_status(), "\u4FDD\u9669\u7BB1");
  var StatusWideView = withProps(require_wide(), "\u4FDD\u9669\u7BB1");
  var StatusCompactView = withProps(require_compact(), "\u4FDD\u9669\u7BB1");
  var StatusNarrowView = withProps(require_narrow(), "\u4FDD\u9669\u7BB1");
  var SecretsView = withProps(require_secrets(), "\u51ED\u636E");
  var SecretsMidView = withProps(require_mid(), "\u51ED\u636E");
  var SecretsCompactView = withProps(require_compact2(), "\u51ED\u636E");
  var SecretsNarrowView = withProps(require_narrow2(), "\u51ED\u636E");
  var SetsView = withProps(require_sets(), "\u51ED\u636E\u96C6");
  var SetsMidView = withProps(require_mid2(), "\u51ED\u636E\u96C6");
  var SetsCompactView = withProps(require_compact3(), "\u51ED\u636E\u96C6");
  var SetsNarrowView = withProps(require_narrow3(), "\u51ED\u636E\u96C6");
  var GroupsView = withProps(require_groups(), "\u51ED\u636E\u96C6\u7EC4");
  var GroupsMidView = withProps(require_mid3(), "\u51ED\u636E\u96C6\u7EC4");
  var GroupsNarrowView = withProps(require_narrow4(), "\u51ED\u636E\u96C6\u7EC4");
  var ConfigView = withProps(require_config(), "\u8BBE\u7F6E");
  host.registerAddon({
    id: "wb-addon-vault",
    version: "0.10.7",
    icon: GLYPHS["shield-check"],
    slots: [{ slot: "item.actions", id: "vault.bind-site-groups", order: 90, component: slotBindSiteGroups }],
    views: [
      {
        id: "status",
        icon: tabIcon("shield"),
        title: { zh: "\u4FDD\u9669\u7BB1", en: "Vault" },
        component: StatusView,
        // 三档各自独立：≥900 四张指标横排；520–899 指标两列两行；≤519 独立锁页 + 2×2 + 折叠指纹。
        // 锁定态在每一档都用同一份整屏锁页，但放在各壳自己的分支里（不是壳内按宽度判断）。
        display: [
          { id: "wide", when: { minWidth: 900 }, component: StatusWideView },
          { id: "compact", when: { maxWidth: 899 }, component: StatusCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: StatusNarrowView }
        ]
      },
      {
        id: "secrets",
        icon: tabIcon("key-round"),
        title: { zh: "\u51ED\u636E", en: "Secrets" },
        component: SecretsView,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: SecretsMidView },
          { id: "compact", when: { maxWidth: 759 }, component: SecretsCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: SecretsNarrowView }
        ]
      },
      {
        id: "sets",
        icon: tabIcon("layers"),
        title: { zh: "\u51ED\u636E\u96C6", en: "Sets" },
        component: SetsView,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: SetsMidView },
          { id: "compact", when: { maxWidth: 759 }, component: SetsCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: SetsNarrowView }
        ]
      },
      {
        id: "groups",
        icon: tabIcon("folder"),
        title: { zh: "\u51ED\u636E\u96C6\u7EC4", en: "Groups" },
        component: GroupsView,
        display: [
          // 组页只有两块真内容（列表 / 组明细），所以 520–899 合成一档两栏：
          // 再拆一档只是同一份版面换宽度，属于「为分档而分档」。
          { id: "mid", when: { maxWidth: 899 }, component: GroupsMidView },
          { id: "narrow", when: { maxWidth: 519 }, component: GroupsNarrowView }
        ]
      },
      { id: "config", icon: tabIcon("sliders-horizontal"), title: { zh: "\u8BBE\u7F6E", en: "Settings" }, component: ConfigView }
    ]
  });
  module.exports = { name: "dsh-workbench-vault", inject: [], apply: function() {
  } };
})();
    return module.exports;
  },
});
