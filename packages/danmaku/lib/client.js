// 由 scripts/build/build-addon-clients.mjs 生成；请修改对应 client/client.src.cjs 后重新构建。
window.__ModuleLoader__ = window.__ModuleLoader__ || { modules: {}, load: function (m) { this.modules[m.id] = m.factory; } };
window.__ModuleLoader__.load({
  id: "dsh-workbench-danmaku",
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-down.mjs
var arrow_down_exports = {};
__export(arrow_down_exports, {
  __iconData: () => __iconData,
  default: () => ArrowDown
});
var __iconData, ArrowDown;
var init_arrow_down = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-down.mjs"() {
    init_createLucideIcon();
    __iconData = {
      name: "arrow-down",
      size: 24,
      node: [
        ["path", { d: "M12 5v14", key: "s699le" }],
        ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
      ]
    };
    __iconData.node;
    ArrowDown = createLucideIcon(__iconData);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var arrow_left_exports = {};
__export(arrow_left_exports, {
  __iconData: () => __iconData2,
  default: () => ArrowLeft
});
var __iconData2, ArrowLeft;
var init_arrow_left = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs"() {
    init_createLucideIcon();
    __iconData2 = {
      name: "arrow-left",
      size: 24,
      node: [
        ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
        ["path", { d: "M19 12H5", key: "x3x0zl" }]
      ]
    };
    __iconData2.node;
    ArrowLeft = createLucideIcon(__iconData2);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.mjs
var arrow_up_exports = {};
__export(arrow_up_exports, {
  __iconData: () => __iconData3,
  default: () => ArrowUp
});
var __iconData3, ArrowUp;
var init_arrow_up = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.mjs"() {
    init_createLucideIcon();
    __iconData3 = {
      name: "arrow-up",
      size: 24,
      node: [
        ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
        ["path", { d: "M12 19V5", key: "x0mq9r" }]
      ]
    };
    __iconData3.node;
    ArrowUp = createLucideIcon(__iconData3);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
var check_exports = {};
__export(check_exports, {
  __iconData: () => __iconData4,
  default: () => Check
});
var __iconData4, Check;
var init_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs"() {
    init_createLucideIcon();
    __iconData4 = {
      name: "check",
      size: 24,
      node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
    };
    __iconData4.node;
    Check = createLucideIcon(__iconData4);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
var chevron_down_exports = {};
__export(chevron_down_exports, {
  __iconData: () => __iconData5,
  default: () => ChevronDown
});
var __iconData5, ChevronDown;
var init_chevron_down = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs"() {
    init_createLucideIcon();
    __iconData5 = {
      name: "chevron-down",
      size: 24,
      node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
    };
    __iconData5.node;
    ChevronDown = createLucideIcon(__iconData5);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
var chevron_up_exports = {};
__export(chevron_up_exports, {
  __iconData: () => __iconData6,
  default: () => ChevronUp
});
var __iconData6, ChevronUp;
var init_chevron_up = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs"() {
    init_createLucideIcon();
    __iconData6 = {
      name: "chevron-up",
      size: 24,
      node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
    };
    __iconData6.node;
    ChevronUp = createLucideIcon(__iconData6);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs
var copy_exports = {};
__export(copy_exports, {
  __iconData: () => __iconData7,
  default: () => Copy
});
var __iconData7, Copy;
var init_copy = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs"() {
    init_createLucideIcon();
    __iconData7 = {
      name: "copy",
      size: 24,
      node: [
        ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
        ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
      ]
    };
    __iconData7.node;
    Copy = createLucideIcon(__iconData7);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs
var database_exports = {};
__export(database_exports, {
  __iconData: () => __iconData8,
  default: () => Database
});
var __iconData8, Database;
var init_database = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs"() {
    init_createLucideIcon();
    __iconData8 = {
      name: "database",
      size: 24,
      node: [
        ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
        ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
        ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
      ]
    };
    __iconData8.node;
    Database = createLucideIcon(__iconData8);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs
var eye_exports = {};
__export(eye_exports, {
  __iconData: () => __iconData9,
  default: () => Eye
});
var __iconData9, Eye;
var init_eye = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs"() {
    init_createLucideIcon();
    __iconData9 = {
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
    __iconData9.node;
    Eye = createLucideIcon(__iconData9);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs
var __iconData10, Ellipsis;
var init_ellipsis = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs"() {
    init_createLucideIcon();
    __iconData10 = {
      name: "ellipsis",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
        ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
        ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
      ],
      aliases: ["more-horizontal"]
    };
    __iconData10.node;
    Ellipsis = createLucideIcon(__iconData10);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
var search_exports = {};
__export(search_exports, {
  __iconData: () => __iconData11,
  default: () => Search
});
var __iconData11, Search;
var init_search = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs"() {
    init_createLucideIcon();
    __iconData11 = {
      name: "search",
      size: 24,
      node: [
        ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
        ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
      ]
    };
    __iconData11.node;
    Search = createLucideIcon(__iconData11);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
var send_exports = {};
__export(send_exports, {
  __iconData: () => __iconData12,
  default: () => Send
});
var __iconData12, Send;
var init_send = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs"() {
    init_createLucideIcon();
    __iconData12 = {
      name: "send",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
            key: "1ffxy3"
          }
        ],
        ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
      ]
    };
    __iconData12.node;
    Send = createLucideIcon(__iconData12);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs
var sliders_horizontal_exports = {};
__export(sliders_horizontal_exports, {
  __iconData: () => __iconData13,
  default: () => SlidersHorizontal
});
var __iconData13, SlidersHorizontal;
var init_sliders_horizontal = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs"() {
    init_createLucideIcon();
    __iconData13 = {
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
    __iconData13.node;
    SlidersHorizontal = createLucideIcon(__iconData13);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/upload.mjs
var upload_exports = {};
__export(upload_exports, {
  __iconData: () => __iconData14,
  default: () => Upload
});
var __iconData14, Upload;
var init_upload = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/upload.mjs"() {
    init_createLucideIcon();
    __iconData14 = {
      name: "upload",
      size: 24,
      node: [
        ["path", { d: "M12 3v12", key: "1x0j5s" }],
        ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
        ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
      ]
    };
    __iconData14.node;
    Upload = createLucideIcon(__iconData14);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs
var list_exports = {};
__export(list_exports, {
  __iconData: () => __iconData15,
  default: () => List
});
var __iconData15, List;
var init_list = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs"() {
    init_createLucideIcon();
    __iconData15 = {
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
    __iconData15.node;
    List = createLucideIcon(__iconData15);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/megaphone.mjs
var megaphone_exports = {};
__export(megaphone_exports, {
  __iconData: () => __iconData16,
  default: () => Megaphone
});
var __iconData16, Megaphone;
var init_megaphone = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/megaphone.mjs"() {
    init_createLucideIcon();
    __iconData16 = {
      name: "megaphone",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
            key: "q8bfy3"
          }
        ],
        ["path", { d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14", key: "1853fq" }],
        ["path", { d: "M8 6v8", key: "15ugcq" }]
      ]
    };
    __iconData16.node;
    Megaphone = createLucideIcon(__iconData16);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/monitor.mjs
var monitor_exports = {};
__export(monitor_exports, {
  __iconData: () => __iconData17,
  default: () => Monitor
});
var __iconData17, Monitor;
var init_monitor = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/monitor.mjs"() {
    init_createLucideIcon();
    __iconData17 = {
      name: "monitor",
      size: 24,
      node: [
        ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
        ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
        ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
      ]
    };
    __iconData17.node;
    Monitor = createLucideIcon(__iconData17);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs
var pencil_exports = {};
__export(pencil_exports, {
  __iconData: () => __iconData18,
  default: () => Pencil
});
var __iconData18, Pencil;
var init_pencil = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs"() {
    init_createLucideIcon();
    __iconData18 = {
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
    __iconData18.node;
    Pencil = createLucideIcon(__iconData18);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
var play_exports = {};
__export(play_exports, {
  __iconData: () => __iconData19,
  default: () => Play
});
var __iconData19, Play;
var init_play = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs"() {
    init_createLucideIcon();
    __iconData19 = {
      name: "play",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
            key: "10ikf1"
          }
        ]
      ]
    };
    __iconData19.node;
    Play = createLucideIcon(__iconData19);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs
var plus_exports = {};
__export(plus_exports, {
  __iconData: () => __iconData20,
  default: () => Plus
});
var __iconData20, Plus;
var init_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs"() {
    init_createLucideIcon();
    __iconData20 = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }]
      ]
    };
    __iconData20.node;
    Plus = createLucideIcon(__iconData20);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/power.mjs
var power_exports = {};
__export(power_exports, {
  __iconData: () => __iconData21,
  default: () => Power
});
var __iconData21, Power;
var init_power = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/power.mjs"() {
    init_createLucideIcon();
    __iconData21 = {
      name: "power",
      size: 24,
      node: [
        ["path", { d: "M12 2v10", key: "mnfbl" }],
        ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
      ]
    };
    __iconData21.node;
    Power = createLucideIcon(__iconData21);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
var refresh_cw_exports = {};
__export(refresh_cw_exports, {
  __iconData: () => __iconData22,
  default: () => RefreshCw
});
var __iconData22, RefreshCw;
var init_refresh_cw = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs"() {
    init_createLucideIcon();
    __iconData22 = {
      name: "refresh-cw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }]
      ]
    };
    __iconData22.node;
    RefreshCw = createLucideIcon(__iconData22);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs
var settings_exports = {};
__export(settings_exports, {
  __iconData: () => __iconData23,
  default: () => Settings
});
var __iconData23, Settings;
var init_settings = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs"() {
    init_createLucideIcon();
    __iconData23 = {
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
    __iconData23.node;
    Settings = createLucideIcon(__iconData23);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData24, Trash;
var init_trash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs"() {
    init_createLucideIcon();
    __iconData24 = {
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
    __iconData24.node;
    Trash = createLucideIcon(__iconData24);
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
  __iconData: () => __iconData25,
  default: () => X
});
var __iconData25, X;
var init_x = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs"() {
    init_createLucideIcon();
    __iconData25 = {
      name: "x",
      size: 24,
      node: [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
      ]
    };
    __iconData25.node;
    X = createLucideIcon(__iconData25);
  }
});

// packages/addons/danmaku/client/ui/icons.cjs
var require_icons2 = __commonJS({
  "packages/addons/danmaku/client/ui/icons.cjs"(exports2, module2) {
    "use strict";
    var icons2 = require_icons();
    var set = icons2.create("wbdm", {
      "arrow-down": (init_arrow_down(), __toCommonJS(arrow_down_exports)).default,
      "arrow-left": (init_arrow_left(), __toCommonJS(arrow_left_exports)).default,
      "arrow-up": (init_arrow_up(), __toCommonJS(arrow_up_exports)).default,
      "check": (init_check(), __toCommonJS(check_exports)).default,
      "chevron-down": (init_chevron_down(), __toCommonJS(chevron_down_exports)).default,
      "chevron-up": (init_chevron_up(), __toCommonJS(chevron_up_exports)).default,
      "copy": (init_copy(), __toCommonJS(copy_exports)).default,
      "database": (init_database(), __toCommonJS(database_exports)).default,
      "eye": (init_eye(), __toCommonJS(eye_exports)).default,
      "more-horizontal": (init_more_horizontal(), __toCommonJS(more_horizontal_exports)).default,
      "search": (init_search(), __toCommonJS(search_exports)).default,
      "send": (init_send(), __toCommonJS(send_exports)).default,
      "sliders-horizontal": (init_sliders_horizontal(), __toCommonJS(sliders_horizontal_exports)).default,
      "upload": (init_upload(), __toCommonJS(upload_exports)).default,
      "list": (init_list(), __toCommonJS(list_exports)).default,
      "megaphone": (init_megaphone(), __toCommonJS(megaphone_exports)).default,
      "monitor": (init_monitor(), __toCommonJS(monitor_exports)).default,
      "pencil": (init_pencil(), __toCommonJS(pencil_exports)).default,
      "play": (init_play(), __toCommonJS(play_exports)).default,
      "plus": (init_plus(), __toCommonJS(plus_exports)).default,
      "power": (init_power(), __toCommonJS(power_exports)).default,
      "refresh-cw": (init_refresh_cw(), __toCommonJS(refresh_cw_exports)).default,
      "settings": (init_settings(), __toCommonJS(settings_exports)).default,
      "trash-2": (init_trash_2(), __toCommonJS(trash_2_exports)).default,
      "x": (init_x(), __toCommonJS(x_exports)).default
    });
    module2.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label };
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

// wb-shared:card-list
var require_card_list = __commonJS({
  "wb-shared:card-list"(exports2, module2) {
    var t = window.__WB_SHARED__;
    if (!t || !t.modules) throw new Error("[wb-shared] \u5BBF\u4E3B\u6CA1\u6709\u63D0\u4F9B\u5171\u4EAB\u5C42 window.__WB_SHARED__\uFF1Acard-list \u65E0\u6CD5\u52A0\u8F7D");
    if (t.version !== 3) {
      throw new Error("[wb-shared] \u5171\u4EAB\u8868\u7248\u672C\u4E0D\u5339\u914D\uFF1A\u63D2\u4EF6\u9700\u8981 v3\uFF0C\u5BBF\u4E3B\u662F v" + t.version);
    }
    if (!Object.prototype.hasOwnProperty.call(t.modules, "card-list")) {
      throw new Error("[wb-shared] \u5BBF\u4E3B\u5171\u4EAB\u8868\u7F3A\u5C11\u6A21\u5757 card-list\uFF0C\u8868\u7248\u672C " + (t.version || "?"));
    }
    if (!t.firstUseAt) t.firstUseAt = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    module2.exports = t.modules["card-list"];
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

// packages/addons/lib/skeleton.cjs
var require_skeleton = __commonJS({
  "packages/addons/lib/skeleton.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    module2.exports = function createSkeleton(options) {
      var opts = options || {};
      var prefix = opts.prefix;
      var text = opts.text || function(lang) {
        return lang === "en" ? "Loading\u2026" : "\u8BFB\u53D6\u4E2D\u2026";
      };
      return function Skeleton(props) {
        var label = props.label || text(props.lang);
        return h(
          "div",
          { className: prefix + "-root " + prefix + "-grid " + prefix + "-skeleton", role: "status", "aria-label": label, "aria-busy": true },
          h("span", { className: prefix + "-sr" }, label),
          [0, 1, 2].map(function(i) {
            return h(
              "div",
              { key: i, className: prefix + "-card " + prefix + "-skeleton-card", "aria-hidden": true },
              h("div", { className: prefix + "-sk" }),
              h("div", { className: prefix + "-sk" }),
              h("div", { className: prefix + "-sk" })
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
    var createSkeleton = require_skeleton();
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
      var h = props.h;
      var kind = KINDS[props.kind] ? props.kind : "empty";
      var lang = props.lang === "en" ? "en" : "zh";
      var pack = TEXT[kind];
      var title = props.title !== void 0 && props.title !== null ? props.title : pack.title[lang];
      var description = props.description !== void 0 && props.description !== null ? props.description : pack.desc[lang];
      if (kind === "skeleton") {
        var Skeleton = skeletonFor(props.prefix);
        return h("div", {
          className: "wbstate" + (props.className ? " " + props.className : ""),
          "data-kind": "skeleton",
          role: "status",
          "aria-busy": true,
          "aria-label": props.label || title
        }, h(Skeleton, { lang, label: props.label || title }));
      }
      var actions = [];
      if (kind === "error" || kind === "offline") {
        var retry = props.onRetry || props.onAction;
        if (typeof retry === "function") {
          actions.push(h("button", {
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
          actions.push(h("button", {
            key: "act",
            type: "button",
            className: "wbstate-act",
            "data-primary": "1",
            onClick: props.onAction
          }, props.actionLabel || pack.action[lang]));
        }
      }
      return h("div", {
        className: "wbstate" + (props.className ? " " + props.className : ""),
        "data-kind": kind,
        role: kind === "error" ? "alert" : "status"
      }, [
        h(
          "div",
          { className: "wbstate-title", key: "title" },
          kind === "offline" || kind === "locked" ? [h("span", { className: "wbstate-dot", key: "dot", "aria-hidden": "true" }), title] : title
        ),
        description ? h("div", { className: "wbstate-desc", key: "desc" }, description) : null,
        actions.length ? h("div", { className: "wbstate-acts", key: "acts" }, actions) : null,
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

// packages/addons/danmaku/client/library/preview.cjs
var require_preview = __commonJS({
  "packages/addons/danmaku/client/library/preview.cjs"(exports2, module2) {
    "use strict";
    var TONE_COLOR = {
      normal: "var(--wb-text)",
      accent: "var(--wb-accent)",
      success: "var(--wb-ok)",
      warn: "var(--wb-warn)",
      danger: "var(--wb-danger)"
    };
    var FONT_STACK = {
      rounded: '"SF Pro Rounded", "PingFang SC", system-ui, sans-serif',
      serif: 'Georgia, "Songti SC", serif',
      mono: "ui-monospace, SFMono-Regular, Menlo, monospace"
    };
    function previewStyle(style) {
      var s = style || {};
      var size = Number(s.fontSize);
      var opacity = Number(s.opacity);
      var out = {
        color: TONE_COLOR[s.tone] || TONE_COLOR.normal,
        fontSize: (isFinite(size) && size > 0 ? size : 16) + "px",
        background: s.card === false ? "transparent" : "var(--wb-card)",
        borderColor: s.card === false ? "transparent" : "var(--wb-line)"
      };
      if (isFinite(opacity) && opacity > 0) out.opacity = String(opacity);
      if (s.fontWeight) out.fontWeight = String(s.fontWeight);
      if (s.fontFamily && FONT_STACK[s.fontFamily]) out.fontFamily = FONT_STACK[s.fontFamily];
      return out;
    }
    function summaryOf(style, t) {
      var s = style || {};
      var parts = [];
      if (t && t.tones && s.tone) parts.push(t.tones[s.tone] || s.tone);
      if (s.fontSize) parts.push(s.fontSize + (t ? t.unitPx : "px"));
      parts.push(s.card === false ? t ? t.cardOff : "text" : t ? t.cardOn : "card");
      return parts.join(" \xB7 ");
    }
    function PreviewPane(props) {
      var h = props.h;
      var t = props.t || {};
      var style = props.style || {};
      var body = String(props.body || "").trim();
      var collapsed = props.foldable === true && props.open !== true;
      if (collapsed) {
        return h("button", {
          type: "button",
          className: "wbdm-pv-fold",
          "aria-expanded": "false",
          onClick: props.onToggle
        }, [
          h("span", { key: "dot", className: "wbdm-dot " + (style.tone || "normal"), "aria-hidden": "true" }),
          h("span", { key: "label", className: "wbdm-pv-fold-label" }, t.previewCollapsed || "\u9884\u89C8"),
          h("span", { key: "sum", className: "wbdm-pv-fold-sum" }, summaryOf(style, t)),
          h("span", { key: "chev", className: "wbdm-pv-chev", "aria-hidden": "true" }, "\u25BE")
        ]);
      }
      var chip = h("div", {
        key: "chip",
        className: "wbdm-pv-chip" + (style.card === false ? " wbdm-pv-plain" : ""),
        "data-tone": style.tone || "normal",
        style: previewStyle(style)
      }, body || t.previewPlaceholder || "\u8F93\u5165\u5185\u5BB9\uFF0C\u8FD9\u91CC\u4F1A\u5B9E\u65F6\u9884\u89C8");
      return h("div", { className: "wbdm-pv", "data-open": "1", style: props.height ? { height: props.height } : void 0 }, [
        props.foldable ? h("button", {
          key: "fold",
          type: "button",
          className: "wbdm-pv-bar",
          "aria-expanded": "true",
          onClick: props.onToggle
        }, [
          h("span", { key: "label", className: "wbdm-pv-fold-label" }, t.previewCollapsed || "\u9884\u89C8"),
          h("span", { key: "sum", className: "wbdm-pv-fold-sum" }, summaryOf(style, t)),
          h("span", { key: "chev", className: "wbdm-pv-chev", "aria-hidden": "true" }, "\u25B4")
        ]) : h("div", { key: "cap", className: "wbdm-pv-cap" }, t.previewStage || "\u5B9E\u65F6\u9884\u89C8"),
        h("div", { key: "stage", className: "wbdm-pv-stage" }, chip)
      ]);
    }
    var styles2 = [
      // 预览区：底色用 surface（比卡片低一档），气泡用 card 才有「压在内容上」的层次。
      ".wbdm-pv{display:flex;flex-direction:column;min-width:0;box-sizing:border-box;border:1px solid var(--wb-line);",
      "border-radius:12px;background:var(--wb-surface);overflow:hidden}",
      ".wbdm-pv-cap{padding:6px 10px 0;font-size:11px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".wbdm-pv-stage{flex:1;min-height:0;display:flex;align-items:center;padding:8px 12px;overflow:hidden}",
      ".wbdm-pv-chip{max-width:100%;padding:6px 12px;border:1px solid var(--wb-line);border-radius:8px;",
      "background:var(--wb-card);font-size:16px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
      "animation:wbdm-run 9s linear infinite}",
      ".wbdm-pv-chip.wbdm-pv-plain{background:transparent;border-color:transparent;text-shadow:0 1px 2px var(--wb-line)}",
      "@keyframes wbdm-run{0%{transform:translateX(38%)}100%{transform:translateX(-38%)}}",
      // 折叠条：一行高度里塞下「预览 + 颜色 + 字号 + 背景」，点整行展开。
      ".wbdm-pv-fold,.wbdm-pv-bar{display:flex;align-items:center;gap:8px;box-sizing:border-box;width:100%;min-height:40px;",
      "padding:0 10px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface);color:inherit;",
      "font:inherit;text-align:left;cursor:pointer}",
      ".wbdm-pv-bar{border:0;border-bottom:1px solid var(--wb-line);border-radius:0;min-height:32px;background:none}",
      ".wbdm-pv-fold-label{flex:none;font-size:13px}",
      ".wbdm-pv-fold-sum{flex:1;min-width:0;font-size:12px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".wbdm-pv-chev{flex:none;color:var(--wb-muted);font-size:12px}",
      "@media (prefers-reduced-motion: reduce){.wbdm-pv-chip{animation:none;margin:0 auto}}"
    ].join("\n");
    module2.exports = {
      PreviewPane,
      previewStyle,
      summaryOf,
      styles: styles2,
      TONE_COLOR,
      FONT_STACK
    };
  }
});

// packages/addons/danmaku/client/ui/styles.cjs
var require_styles = __commonJS({
  "packages/addons/danmaku/client/ui/styles.cjs"(exports2, module2) {
    "use strict";
    var baseStyles = require_client_base_styles();
    var SW = require_switch();
    var NF = require_number_field();
    var DS = require_dropdown_select();
    var CL = require_card_list();
    var SB = require_sticky_bar();
    var PS = require_panel_host();
    var SP = require_state_panel();
    var QM = require_quick_menu();
    var LP = require_list_pager();
    var preview = require_preview();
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
        '.wbdm-ibtn[data-on="1"]{color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 12%,transparent)}',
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
        ":where([data-wb-lt420]) .wbdm-num-sm .wbctl-num-box{width:60px}"
      ];
    }
    module2.exports = function styles2() {
      return baseStyles("wbdm").concat(pageStyles()).concat(SW.styles, NF.styles, DS.styles).concat([
        CL.styles,
        SB.styles,
        PS.styles,
        SP.styles,
        QM.styles,
        LP.styles,
        preview.styles
      ]);
    };
    module2.exports.pageStyles = pageStyles;
  }
});

// packages/addons/danmaku/client/overlay/style.cjs
var require_style = __commonJS({
  "packages/addons/danmaku/client/overlay/style.cjs"(exports2, module2) {
    "use strict";
    module2.exports = function overlayStyles() {
      return [
        ".wbdm-dm-root{position:fixed;inset:0;z-index:780;pointer-events:none;overflow:hidden;contain:layout paint;-webkit-app-region:no-drag}",
        ".wbdm-dm-root[data-layer=overlay]{position:absolute;inset:0;z-index:20}",
        ".wbdm-dm-field{position:absolute;inset:0;overflow:hidden}",
        ".wbdm-dm-chip{position:absolute;left:0;top:0;display:inline-flex;align-items:center;gap:7px;padding:4px 13px 4px 11px;border-radius:999px;",
        "border:1px solid var(--wbdm-border,rgba(0,0,0,.10));background:var(--wbdm-chip-bg,rgba(255,255,255,.82));",
        "color:var(--wbdm-fg);font-size:var(--wbdm-font-size,15px);font-weight:480;line-height:1.45;white-space:nowrap;letter-spacing:.012em;",
        "opacity:var(--wbdm-opacity,1);box-shadow:0 3px 12px var(--wbdm-shadow,rgba(0,0,0,.10)),0 1px 2px rgba(0,0,0,.06);",
        "backdrop-filter:blur(7px) saturate(1.15);-webkit-backdrop-filter:blur(7px) saturate(1.15);",
        "will-change:transform;backface-visibility:hidden;contain:layout style}",
        ".wbdm-dm-tone-normal{color:var(--wbdm-fg)}",
        ".wbdm-dm-tone-accent{color:var(--wbdm-accent);border-color:var(--wbdm-accent)}",
        ".wbdm-dm-tone-success{color:var(--wbdm-ok);border-color:var(--wbdm-ok)}",
        ".wbdm-dm-tone-warn{color:var(--wbdm-warn);border-color:var(--wbdm-warn)}",
        ".wbdm-dm-tone-danger{color:var(--wbdm-danger);border-color:var(--wbdm-danger)}",
        ".wbdm-dm-chip.wbdm-dm-plain{background:none;border-color:transparent;box-shadow:none;padding:2px 3px;",
        "backdrop-filter:none;-webkit-backdrop-filter:none;text-shadow:0 1px 3px var(--wbdm-shadow,rgba(0,0,0,.35))}",
        "@media (prefers-reduced-motion: reduce){.wbdm-dm-chip{transition:none}}"
      ];
    };
  }
});

// packages/addons/danmaku/client/overlay/chip-style.cjs
var require_chip_style = __commonJS({
  "packages/addons/danmaku/client/overlay/chip-style.cjs"(exports2, module2) {
    "use strict";
    var FAMILY = {
      rounded: '"SF Pro Rounded", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif',
      serif: 'Georgia, "Songti SC", "Noto Serif CJK SC", serif',
      mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    };
    var TEXT_LIMIT = 140;
    function num(value, fallback) {
      if (value === "" || value === null || value === void 0) return fallback;
      var n = Number(value);
      return isFinite(n) ? n : fallback;
    }
    function clamp(n, min, max) {
      return Math.min(max, Math.max(min, n));
    }
    function textOf(payload) {
      var prefix = payload && payload.prefix ? payload.prefix + " " : "";
      return prefix + String(payload && payload.body || "").slice(0, TEXT_LIMIT);
    }
    function styleOf(payload, config) {
      var base = config || {};
      var p = payload || {};
      return {
        text: textOf(p),
        plain: p.card === false,
        fontSize: clamp(num(p.fontSize, num(base.fontSize, 15)), 10, 48),
        fontWeight: clamp(num(p.weight, 0) || 480, 300, 800),
        fontFamily: FAMILY[p.family] || "",
        opacity: clamp(num(p.opacity, num(base.opacity, 1)), 0.15, 1),
        speed: clamp(num(p.speed, num(base.speed, 150)), 30, 800)
      };
    }
    function buildChip(doc, payload, config) {
      var style = styleOf(payload, config);
      var el = doc.createElement("span");
      el.className = "wbdm-dm-chip wbdm-dm-tone-" + (payload && payload.tone ? payload.tone : "normal") + (style.plain ? " wbdm-dm-plain" : "");
      el.style.fontSize = style.fontSize + "px";
      el.style.fontWeight = String(style.fontWeight);
      if (style.fontFamily) el.style.fontFamily = style.fontFamily;
      el.style.opacity = String(style.opacity);
      el.textContent = style.text;
      return { el, style };
    }
    module2.exports = {
      FAMILY,
      textOf,
      styleOf,
      buildChip
    };
  }
});

// packages/addons/danmaku/client/overlay/layer.cjs
var require_layer = __commonJS({
  "packages/addons/danmaku/client/overlay/layer.cjs"(exports2, module2) {
    "use strict";
    var chipStyle = require_chip_style();
    var ACTIVE_LIMIT = 160;
    var LATE_LIMIT = 2e3;
    function num(value, fallback) {
      var n = Number(value);
      return isFinite(n) ? n : fallback;
    }
    function clamp(n, min, max) {
      return Math.min(max, Math.max(min, n));
    }
    function createWebLayer(options) {
      var root = options.root;
      var doc = root.ownerDocument;
      var win = doc.defaultView || window;
      var field = doc.createElement("div");
      field.className = "wbdm-dm-field";
      root.appendChild(field);
      var config = { speed: 150, lanes: 7, band: "full", fontSize: 15, opacity: 1, motion: "auto", enabled: true };
      var timers = /* @__PURE__ */ new Set();
      var anims = /* @__PURE__ */ new Set();
      var paused = false;
      var reduced = false;
      var disposed = false;
      try {
        reduced = win.matchMedia("(prefers-reduced-motion: reduce)").matches;
      } catch (error) {
        reduced = false;
      }
      function metrics(bandOverride) {
        var vw = field.clientWidth || win.innerWidth || 1200;
        var vh = field.clientHeight || win.innerHeight || 800;
        var lanes = clamp(Math.round(num(config.lanes, 7)), 1, 12);
        var bandTop = 6;
        var bandBottom = vh * 0.92;
        var band = bandOverride || config.band;
        if (band === "upper") bandBottom = vh * 0.5;
        else if (band === "lower") {
          bandTop = vh * 0.45;
          bandBottom = vh * 0.92;
        }
        var available = Math.max(120, bandBottom - bandTop);
        return { vw, lanes, laneH: clamp(available / lanes, 24, 4e3), top: bandTop };
      }
      function removeChip(el, anim) {
        if (anim) {
          anims.delete(anim);
          try {
            anim.cancel();
          } catch (error) {
          }
        }
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }
      function spawn(payload) {
        if (disposed || !config.enabled) return;
        if (!payload || !payload.body) return;
        if (anims.size >= ACTIVE_LIMIT) return;
        var m = metrics(payload.band);
        var made = chipStyle.buildChip(doc, payload, config);
        var el = made.el;
        field.appendChild(el);
        var width = el.offsetWidth || 120;
        var lane = Math.abs(Math.floor(num(payload.lane, 0))) % m.lanes;
        var height = el.offsetHeight || 30;
        el.style.top = Math.round(m.top + lane * m.laneH + Math.max(0, (m.laneH - height) / 2)) + "px";
        var still = reduced || config.motion === "off";
        var anim;
        if (still) {
          el.style.left = "6%";
          anim = el.animate(
            [
              { opacity: 0, transform: "translateY(6px)" },
              { opacity: made.style.opacity, transform: "translateY(0)", offset: 0.12 },
              { opacity: made.style.opacity, offset: 0.82 },
              { opacity: 0, transform: "translateY(-6px)" }
            ],
            { duration: 4200, easing: "ease-out", fill: "forwards" }
          );
        } else {
          var speed = made.style.speed;
          var startX = m.vw + 8;
          var endX = -(width + 8);
          var duration = Math.max(1200, (startX - endX) / speed * 1e3);
          anim = el.animate(
            [
              { transform: "translate3d(" + startX + "px,0,0)" },
              { transform: "translate3d(" + endX + "px,0,0)" }
            ],
            { duration, easing: "linear", fill: "forwards" }
          );
        }
        anims.add(anim);
        if (paused) anim.pause();
        anim.onfinish = function() {
          removeChip(el, anim);
        };
        anim.oncancel = function() {
          anims.delete(anim);
        };
      }
      function schedule(payload) {
        if (disposed) return;
        if (payload.preview) {
          spawn(payload);
          return;
        }
        var at = num(payload.at, 0);
        var delay = at > 0 ? at - Date.now() : 0;
        if (at > 0 && delay < -LATE_LIMIT) return;
        if (delay <= 0) {
          spawn(payload);
          return;
        }
        var timer = win.setTimeout(function() {
          timers.delete(timer);
          spawn(payload);
        }, delay);
        timers.add(timer);
      }
      function setPaused(next) {
        paused = Boolean(next);
        anims.forEach(function(anim) {
          try {
            if (paused) anim.pause();
            else anim.play();
          } catch (error) {
          }
        });
      }
      function setVar(name, value) {
        if (value === void 0 || value === null || value === "") return;
        root.style.setProperty(name, String(value));
      }
      function update(next) {
        var cfg = next || {};
        config = {
          speed: num(cfg.speed, config.speed),
          lanes: num(cfg.lanes, config.lanes),
          band: typeof cfg.band === "string" ? cfg.band : config.band,
          fontSize: num(cfg.fontSize, config.fontSize),
          opacity: num(cfg.opacity, config.opacity),
          motion: typeof cfg.motion === "string" ? cfg.motion : config.motion,
          enabled: cfg.enabled === void 0 ? config.enabled : Boolean(cfg.enabled)
        };
        setVar("--wbdm-font-size", clamp(config.fontSize, 11, 28) + "px");
        setVar("--wbdm-opacity", String(clamp(config.opacity, 0.2, 1)));
      }
      function applyTheme(theme) {
        if (!theme) return;
        setVar("--wbdm-fg", theme.fg);
        setVar("--wbdm-bg", theme.bg);
        setVar("--wbdm-border", theme.border);
        setVar("--wbdm-accent", theme.accent);
        setVar("--wbdm-ok", theme.ok);
        setVar("--wbdm-warn", theme.warn);
        setVar("--wbdm-danger", theme.danger);
        if (theme.bg) {
          setVar("--wbdm-chip-bg", "color-mix(in srgb, " + theme.bg + " 74%, transparent)");
        }
        if (theme.dark) setVar("--wbdm-shadow", "rgba(0,0,0,.45)");
        else setVar("--wbdm-shadow", "rgba(0,0,0,.12)");
      }
      function destroy() {
        disposed = true;
        timers.forEach(function(timer) {
          win.clearTimeout(timer);
        });
        timers.clear();
        anims.forEach(function(anim) {
          try {
            anim.cancel();
          } catch (error) {
          }
        });
        anims.clear();
        if (field.parentNode) field.parentNode.removeChild(field);
      }
      return {
        play: schedule,
        update,
        theme: applyTheme,
        pause: setPaused,
        destroy,
        get size() {
          return anims.size;
        }
      };
    }
    module2.exports = { createWebLayer };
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

// packages/addons/danmaku/client/overlay/mount.cjs
var require_mount = __commonJS({
  "packages/addons/danmaku/client/overlay/mount.cjs"(exports2, module2) {
    "use strict";
    var overlayStyle = require_style();
    var layerModule = require_layer();
    var configClient = require_config_client();
    var DOMAIN = "wb-addon-danmaku";
    var ACTION_PREFIX = "danmaku.";
    var STYLE_ID2 = "wbdm-dm-styles";
    var THEME_DEBOUNCE = 700;
    var DEFAULTS = {
      enabled: true,
      surface: "both",
      layer: "body",
      speed: 150,
      lanes: 7,
      band: "full",
      fontSize: 15,
      opacity: 0.92,
      motion: "auto",
      pauseOnInput: true
    };
    var THEME_VARS = {
      fg: ["--dsw-alias-label-primary"],
      bg: ["--dsw-alias-bg-layer-1", "--dsw-alias-bg-base", "--wb-card"],
      border: ["--dsw-alias-border-l2", "--dsw-alias-border-l3", "--wb-border"],
      accent: ["--dsw-alias-brand-primary", "--wb-accent"],
      ok: ["--dsw-alias-state-success-primary", "--wb-ok"],
      warn: ["--dsw-alias-state-warn-primary", "--wb-warn"],
      danger: ["--dsw-alias-state-error-primary", "--wb-danger"]
    };
    function injectStyles2() {
      if (document.getElementById(STYLE_ID2)) return;
      var style = document.createElement("style");
      style.id = STYLE_ID2;
      style.textContent = overlayStyle().join("");
      (document.head || document.documentElement).appendChild(style);
    }
    function call(action, args) {
      return fetch("/workbench/api/domains/" + DOMAIN + "/actions/" + encodeURIComponent(ACTION_PREFIX + action), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(args || {})
      }).then(function(res) {
        return res.json().catch(function() {
          return { ok: false, error: "HTTP " + res.status };
        });
      });
    }
    function readTheme() {
      var probe = document.body || document.documentElement;
      var cs = window.getComputedStyle(probe);
      var out = {};
      Object.keys(THEME_VARS).forEach(function(key) {
        var names = THEME_VARS[key];
        for (var i = 0; i < names.length; i += 1) {
          var value = cs.getPropertyValue(names[i]).trim();
          if (value) {
            out[key] = value;
            return;
          }
        }
      });
      var bg = out.bg || "";
      var rgb = /rgba?\(([^)]+)\)/.exec(bg);
      if (rgb) {
        var parts = rgb[1].split(",").map(function(part) {
          return parseFloat(part);
        });
        if (parts.length >= 3) {
          var l = (0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2]) / 255;
          out.dark = l < 0.45;
        }
      }
      if (out.dark === void 0) {
        out.dark = document.documentElement.classList.contains("dark");
      }
      return out;
    }
    function mount() {
      if (window.__WB_DANMAKU_MOUNTED__) return window.__WB_DANMAKU_MOUNTED__;
      injectStyles2();
      var root = document.createElement("div");
      root.className = "wbdm-dm-root";
      root.setAttribute("data-danmaku-root", "1");
      root.setAttribute("aria-hidden", "true");
      document.body.appendChild(root);
      var layer = layerModule.createWebLayer({ root });
      var config = Object.assign({}, DEFAULTS);
      var surface = null;
      var sse = null;
      var retries = 0;
      var configLoaded = false;
      var themeTimer = null;
      var lastThemeKey = "";
      var typingTimer = null;
      var TYPING_IDLE_MS = 3e3;
      function place(nextLayer) {
        var target = document.body;
        var mode = "body";
        if (nextLayer === "overlay") {
          var host = document.querySelector("[data-shell-overlay]");
          if (host) {
            target = host;
            mode = "overlay";
          }
        }
        root.setAttribute("data-layer", mode);
        if (root.parentNode !== target) target.appendChild(root);
      }
      function apply(values) {
        if (!values) return;
        config = Object.assign(config, values);
        layer.update(config);
        surface = config.surface || "both";
        var visible = config.enabled !== false && surface !== "desktop" && surface !== "none";
        root.style.display = visible ? "" : "none";
        root.style.zIndex = config.layer === "overlay" ? "" : "780";
        if (visible) place(config.layer);
      }
      function refresh() {
        return configClient.readConfig(null, DOMAIN, DEFAULTS, 0).then(function(values) {
          if (values && typeof values === "object") {
            retries = 0;
            configLoaded = true;
            apply(values);
          }
        });
      }
      function syncTheme() {
        window.clearTimeout(themeTimer);
        themeTimer = window.setTimeout(function() {
          var theme = readTheme();
          var key = JSON.stringify(theme);
          if (key === lastThemeKey) return;
          lastThemeKey = key;
          layer.theme(theme);
          call("theme", { colors: theme }).catch(function() {
          });
        }, THEME_DEBOUNCE);
      }
      function editableFrom(target) {
        if (!target || !target.closest) return null;
        return target.closest('input, textarea, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]');
      }
      function onTyping(event) {
        if (!configLoaded || !config.pauseOnInput) return;
        if (!editableFrom(event.target)) return;
        window.clearTimeout(typingTimer);
        layer.pause(true);
        typingTimer = window.setTimeout(function() {
          typingTimer = null;
          layer.pause(false);
        }, TYPING_IDLE_MS);
      }
      function onFocusOut(event) {
        if (!configLoaded || !config.pauseOnInput) return;
        if (!editableFrom(event.target)) return;
        window.clearTimeout(typingTimer);
        typingTimer = null;
        window.setTimeout(function() {
          layer.pause(false);
        }, 120);
      }
      function onVisible() {
        if (document.hidden) layer.pause(true);
        else {
          layer.pause(false);
          refresh();
        }
      }
      function connect() {
        if (sse) return;
        sse = new EventSource("/workbench/api/events");
        sse.addEventListener("domain-event", function(event) {
          var payload;
          try {
            payload = JSON.parse(event.data);
          } catch (error) {
            return;
          }
          if (!payload || payload.domainId !== DOMAIN) return;
          if (payload.event === "play") {
            layer.play(payload.data || {});
          } else if (payload.event === "changed") {
            refresh();
          }
        });
        sse.onopen = function() {
          if (!configLoaded) {
            retries = 0;
            refresh();
          }
        };
        sse.onerror = function() {
        };
      }
      document.addEventListener("input", onTyping, true);
      document.addEventListener("focusout", onFocusOut, true);
      document.addEventListener("visibilitychange", onVisible);
      try {
        var mq = window.matchMedia("(prefers-color-scheme: dark)");
        if (mq && mq.addEventListener) mq.addEventListener("change", syncTheme);
      } catch (error) {
      }
      var themeObserver = new MutationObserver(syncTheme);
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
      function destroy() {
        if (sse) sse.close();
        themeObserver.disconnect();
        layer.destroy();
        if (root.parentNode) root.parentNode.removeChild(root);
        document.removeEventListener("input", onTyping, true);
        document.removeEventListener("focusout", onFocusOut, true);
        document.removeEventListener("visibilitychange", onVisible);
        window.__WB_DANMAKU_MOUNTED__ = null;
      }
      var api = { refresh, destroy, layer, root };
      window.__WB_DANMAKU_MOUNTED__ = api;
      syncTheme();
      refresh();
      connect();
      return api;
    }
    module2.exports = { mount, call, DOMAIN };
  }
});

// packages/addons/danmaku/client/ui/copy.cjs
var require_copy = __commonJS({
  "packages/addons/danmaku/client/ui/copy.cjs"(exports2, module2) {
    "use strict";
    var ZH = {
      title: "\u5F39\u5E55",
      titleShort: "\u5F39\u5E55",
      hint: "\u6574\u4E2A DSH \u7A97\u53E3 \xB7 \u684C\u9762\u900F\u660E\u5C42 \xB7 \u81EA\u5DF1\u7EF4\u62A4\u5F39\u5E55\u5E93",
      tabs: { library: "\u5F39\u5E55\u5E93", config: "\u914D\u7F6E", data: "\u6570\u636E", actions: "Action" },
      loading: "\u6B63\u5728\u8BFB\u53D6\u5F39\u5E55\u2026",
      loadFail: "\u5F39\u5E55\u8BFB\u53D6\u5931\u8D25",
      retry: "\u91CD\u8BD5",
      addPlaceholder: "\u5199\u4E00\u6761\u4F1A\u53CD\u590D\u98D8\u8FC7\u7684\u5F39\u5E55\uFF0C\u6700\u591A 100 \u5B57",
      add: "\u6DFB\u52A0\u5F39\u5E55",
      adding: "\u6DFB\u52A0\u4E2D\u2026",
      added: "\u5DF2\u6DFB\u52A0",
      duplicate: "\u8FD9\u6761\u5F39\u5E55\u5DF2\u7ECF\u5728\u5E93\u91CC\u4E86",
      empty: "\u5F39\u5E55\u5E93\u8FD8\u662F\u7A7A\u7684\u3002\u5148\u52A0\u4E00\u6761\uFF0C\u5B83\u4F1A\u6309\u914D\u7F6E\u7684\u8282\u594F\u5728\u6574\u4E2A\u7A97\u53E3\u91CC\u5FAA\u73AF\u98D8\u8FC7\u3002",
      enabled: "\u542F\u7528\u4E2D",
      pausedTag: "\u5DF2\u505C\u7528",
      enable: "\u542F\u7528",
      disable: "\u505C\u7528",
      preview: "\u9884\u89C8",
      previewing: "\u5DF2\u53D1\u51FA",
      previewTooOften: "\u9884\u89C8\u592A\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5",
      edit: "\u7F16\u8F91",
      save: "\u4FDD\u5B58",
      cancel: "\u53D6\u6D88",
      remove: "\u5220\u9664",
      confirmRemove: "\u5220\u9664\u540E\u4E0D\u518D\u53C2\u4E0E\u8F6E\u64AD\uFF08\u53EF\u91CD\u65B0\u6DFB\u52A0\u76F8\u540C\u5185\u5BB9\uFF09\uFF0C\u786E\u5B9A\u5220\u9664\uFF1F",
      removed: "\u5DF2\u5220\u9664",
      moveUp: "\u4E0A\u79FB",
      moveDown: "\u4E0B\u79FB",
      tone: "\u989C\u8272",
      tones: { normal: "\u5E38\u89C4", accent: "\u4E3B\u9898\u8272", success: "\u6210\u529F", warn: "\u63D0\u9192", danger: "\u8B66\u793A" },
      card: "\u80CC\u666F",
      createTitle: "\u65B0\u5EFA\u5F39\u5E55",
      createHint: "\u65B0\u5EFA\u4E00\u6761\u5F39\u5E55\uFF0C\u53EF\u9009\u914D\u7F6E\u5916\u89C2\uFF1B\u4FDD\u5B58\u540E\u7ACB\u5373\u8FDB\u5165\u8F6E\u64AD\u3002",
      createSave: "\u6DFB\u52A0",
      detailTitle: "\u5F39\u5E55\u8BE6\u60C5",
      detailHint: "\u8FD9\u6761\u5F39\u5E55\u81EA\u5DF1\u7684\u5916\u89C2\uFF0C\u6539\u5B8C\u53EA\u5F71\u54CD\u5B83\u4E00\u6761\u3002",
      previewStage: "\u5B9E\u65F6\u9884\u89C8 \xB7 \u6539\u53C2\u6570\u7ACB\u5373\u751F\u6548\uFF0C\u4E0D\u5199\u5E93\u4E0D\u53D1\u5C4F",
      previewPlaceholder: "\u8F93\u5165\u5185\u5BB9\uFF0C\u8FD9\u91CC\u4F1A\u5B9E\u65F6\u9884\u89C8",
      sectionContent: "\u5185\u5BB9",
      sectionLook: "\u5916\u89C2",
      sectionMotion: "\u52A8\u6548",
      sectionRotate: "\u8F6E\u64AD",
      followGlobal: "\u8DDF\u968F\u5168\u5C40",
      fontSize: "\u5B57\u53F7",
      speed: "\u901F\u5EA6",
      opacity: "\u4E0D\u900F\u660E\u5EA6",
      weight: "\u5B57\u91CD",
      family: "\u5B57\u4F53",
      band: "\u6CF3\u9053\u533A\u57DF",
      prefix: "\u524D\u7F00",
      chance: "\u51FA\u73B0\u6743\u91CD",
      chanceHint: "\u8D8A\u5927\u8D8A\u5E38\u51FA\u73B0",
      weights: { 400: "\u5E38\u89C4", 500: "\u4E2D\u7B49", 600: "\u534A\u7C97", 700: "\u7C97" },
      families: { "": "\u7CFB\u7EDF\u9ED8\u8BA4", rounded: "\u5706\u6DA6", serif: "\u886C\u7EBF", mono: "\u7B49\u5BBD" },
      bands: { "": "\u8DDF\u968F\u5168\u5C40", full: "\u6574\u5C4F", upper: "\u4E0A\u534A\u5C4F", lower: "\u4E0B\u534A\u5C4F" },
      saveDetail: "\u4FDD\u5B58",
      saving: "\u4FDD\u5B58\u4E2D\u2026",
      prefixHint: "\u53EF\u9009\uFF0C\u6BD4\u5982 emoji \u524D\u7F00",
      bandHint: "\u8FD9\u6761\u5F39\u5E55\u8D70\u6574\u5C4F\u8FD8\u662F\u534A\u5C4F",
      saveAndPreview: "\u4FDD\u5B58\u5E76\u9884\u89C8",
      unitPx: "px",
      unitSpeed: "px/s",
      deleteLine: "\u5220\u9664\u8FD9\u6761",
      cardOn: "\u5361\u7247",
      cardOff: "\u7EAF\u6587\u5B57",
      cardHint: "\u53EA\u662F\u4E2A\u80CC\u666F\u5F00\u5173\uFF1A\u5173\u6389\u53EA\u7559\u6587\u5B57\uFF0C\u538B\u5728\u56FE\u4E0A\u66F4\u5E72\u51C0\uFF1B\u5F00\u4E0E\u5173\u90FD\u4E0D\u662F\u300C\u7C7B\u578B\u300D\uFF0C\u5176\u4F59\u5916\u89C2\u53C2\u6570\u7167\u6837\u81EA\u7531\u7EC4\u5408",
      stats: "\u5171 {total} \u6761 \xB7 \u542F\u7528 {enabled} \u6761 \xB7 \u505C\u7528 {paused} \u6761",
      kpiTotal: "\u5168\u90E8",
      kpiEnabled: "\u542F\u7528",
      kpiPaused: "\u505C\u7528",
      charCount: "{n}/100",
      configTitle: "\u5F39\u5E55\u914D\u7F6E",
      configHint: "\u914D\u7F6E\u5B58\u5BBF\u4E3B meta \u8868\uFF0C\u968F\u5DE5\u4F5C\u53F0\u4E00\u8D77\u8D70\uFF1B\u4FEE\u6539\u5373\u751F\u6548\u3002",
      resetAll: "\u5168\u90E8\u6062\u590D\u9ED8\u8BA4",
      resetDone: "\u5DF2\u6062\u590D\u9ED8\u8BA4\u914D\u7F6E",
      saved: "\u5DF2\u4FDD\u5B58",
      saveFail: "\u4FDD\u5B58\u5931\u8D25",
      desktopTitle: "\u684C\u9762\u5F39\u5E55",
      desktopHint: "\u684C\u9762\u5C42\u662F\u4E00\u4E2A\u900F\u660E\u3001\u7F6E\u9876\u3001\u9F20\u6807\u7A7F\u900F\u7684\u72EC\u7ACB\u7A97\u53E3\uFF1B\u9996\u6B21\u4F7F\u7528\u4F1A\u590D\u7528 ~/.dsh/electron\uFF0C\u627E\u4E0D\u5230\u624D\u4E0B\u8F7D\u4E00\u6B21\u3002",
      desktopPhase: {
        stopped: "\u672A\u8FD0\u884C",
        resolving: "\u51C6\u5907\u8FD0\u884C\u65F6",
        installing: "\u4E0B\u8F7D\u8FD0\u884C\u65F6",
        starting: "\u542F\u52A8\u4E2D",
        running: "\u8FD0\u884C\u4E2D",
        retrying: "\u7B49\u5F85\u91CD\u8BD5",
        error: "\u51FA\u9519"
      },
      desktopDisplays: "\u8986\u76D6 {n} \u5757\u5C4F\u5E55",
      desktopRestart: "\u91CD\u542F\u684C\u9762\u5F39\u5E55",
      desktopStop: "\u672C\u6B21\u505C\u6B62",
      desktopResume: "\u6062\u590D\u684C\u9762\u5F39\u5E55",
      desktopSuppressed: "\u5DF2\u901A\u8FC7\u6258\u76D8\u505C\u6B62\uFF08\u70B9\u300C\u6062\u590D\u300D\u91CD\u65B0\u62C9\u8D77\uFF09",
      desktopProtocol: "\u534F\u8BAE v{n}",
      desktopTheme: "\u4E3B\u9898\u5DF2\u540C\u6B65",
      desktopThemeMissing: "\u4E3B\u9898\u5C1A\u672A\u540C\u6B65\uFF08\u6253\u5F00\u4E00\u6B21\u8BBE\u7F6E\u9875\u5373\u53EF\uFF09",
      dataTitle: "\u6570\u636E",
      actionsTitle: "Action",
      charLimit: "\u6700\u591A 100 \u5B57\uFF0C\u7A7A\u767D\u4F1A\u5408\u5E76",
      loadAgain: "\u5237\u65B0",
      // —— 窄屏 v2：编辑即预览、发送条常驻底部 ——
      send: "\u53D1\u9001",
      sending: "\u53D1\u9001\u4E2D\u2026",
      sendHint: "\u5199\u70B9\u4EC0\u4E48\u518D\u53D1",
      newLine: "\u65B0\u5EFA",
      editingLine: "\u6B63\u5728\u7F16\u8F91\u7B2C {n} \u6761",
      filter: "\u7B5B\u9009",
      filterTitle: "\u7B5B\u9009\u5F39\u5E55",
      filterKeyword: "\u5173\u952E\u8BCD",
      filterKeywordHint: "\u6309\u5185\u5BB9\u91CC\u7684\u5B57\u7B5B",
      filterMode: "\u72B6\u6001",
      modeAll: "\u5168\u90E8",
      modeOn: "\u542F\u7528",
      modeOff: "\u505C\u7528",
      filterTone: "\u989C\u8272",
      filterBand: "\u6CF3\u9053",
      filterReset: "\u91CD\u7F6E",
      filterView: "\u67E5\u770B {n} \u6761",
      sortTitle: "\u6392\u5E8F",
      sortOrder: "\u5E93\u987A\u5E8F",
      sortOrderHint: "\u8F6E\u64AD\u987A\u5E8F\uFF1B\u4E0A\u4E0B\u79FB\u5199\u5728\u5E93\u91CC",
      sortRecent: "\u6700\u8FD1\u521B\u5EFA",
      sortText: "\u6309\u6587\u672C",
      more: "\u66F4\u591A",
      moreStyle: "\u66F4\u591A\u6837\u5F0F",
      moreTitle: "\u66F4\u591A\u6837\u5F0F",
      copyText: "\u590D\u5236\u6587\u672C",
      copyStyle: "\u590D\u5236\u6837\u5F0F",
      styleCopied: "\u6837\u5F0F\u5DF2\u590D\u5236\uFF0C\u4E0B\u6B21\u53D1\u9001\u6CBF\u7528",
      textCopied: "\u6587\u672C\u5DF2\u590D\u5236",
      copyUnavailable: "\u5F53\u524D\u73AF\u5883\u4E0D\u80FD\u5199\u526A\u8D34\u677F",
      rowTitle: "\u8FD9\u6761\u5F39\u5E55",
      importTitle: "\u6279\u91CF\u5BFC\u5165",
      importHint: "\u4E00\u884C\u4E00\u6761\uFF0C\u7A7A\u884C\u81EA\u52A8\u5FFD\u7565\uFF1B\u5BFC\u5165\u524D\u5148\u6821\u9A8C\u518D\u5199\u5E93",
      importPlaceholder: "\u65E9\u5B89\uFF0C\u4ECA\u5929\u4E5F\u8981\u52A0\u6CB9\n\u4E0B\u5348\u4E09\u70B9\u5F00\u4F1A\n\u8BB0\u5F97\u559D\u6C34",
      importPreview: "\u5C06\u5BFC\u5165 {n} \u6761",
      importEmpty: "\u8FD8\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u5185\u5BB9",
      importErrors: "{n} \u884C\u6709\u95EE\u9898",
      importConfirm: "\u5BFC\u5165 {n} \u6761",
      importDone: "\u5DF2\u5BFC\u5165 {n} \u6761",
      back: "\u8FD4\u56DE",
      kpiLine: "\u5171 {total} \u6761 \xB7 \u542F\u7528 {on} \u6761",
      emptyTitle: "\u5E93\u91CC\u8FD8\u6CA1\u6709\u5F39\u5E55",
      emptyHint: "\u5728\u4E0B\u9762\u5199\u4E00\u6761\uFF0C\u53D1\u9001\u540E\u7ACB\u523B\u4E0A\u5C4F",
      emptyAction: "\u5199\u4E00\u6761",
      errorTitle: "\u6CA1\u52A0\u8F7D\u51FA\u6765",
      errorHint: "\u68C0\u67E5\u8FDE\u63A5\u540E\u91CD\u8BD5",
      offlineTitle: "\u5DF2\u79BB\u7EBF",
      offlineHint: "\u53D1\u9001\u4F1A\u5931\u8D25\uFF0C\u6062\u590D\u540E\u518D\u8BD5",
      gotIt: "\u77E5\u9053\u4E86",
      previewCollapsed: "\u9884\u89C8",
      previewCollapseHint: "\u70B9\u5F00\u770B\u5F53\u524D\u6837\u5F0F",
      listEnd: "\u6CA1\u6709\u66F4\u591A\u4E86",
      selectMode: "\u9009\u62E9",
      selectModeOff: "\u9000\u51FA\u9009\u62E9",
      selectAll: "\u5168\u9009",
      selected: "\u5DF2\u9009 {n} \u6761",
      desktopStatus: "\u684C\u9762\u5C42",
      refresh: "\u5237\u65B0"
    };
    var EN = {
      title: "Danmaku",
      titleShort: "Danmaku",
      hint: "Whole DSH window \xB7 desktop overlay \xB7 your own library",
      tabs: { library: "Library", config: "Config", data: "Data", actions: "Actions" },
      loading: "Loading danmaku\u2026",
      loadFail: "Failed to load danmaku",
      retry: "Retry",
      addPlaceholder: "Write a line that keeps flying by (max 100 chars)",
      add: "Add",
      adding: "Adding\u2026",
      added: "Added",
      duplicate: "That line is already in the library",
      empty: "The library is empty. Add one line and it will loop across the whole window.",
      enabled: "On",
      pausedTag: "Paused",
      enable: "Enable",
      disable: "Disable",
      preview: "Preview",
      previewing: "Sent",
      previewTooOften: "Too many previews, try again shortly",
      edit: "Edit",
      save: "Save",
      cancel: "Cancel",
      remove: "Delete",
      confirmRemove: "Delete this line from rotation? You can add the same text again later.",
      removed: "Deleted",
      moveUp: "Up",
      moveDown: "Down",
      tone: "Tone",
      tones: { normal: "Normal", accent: "Accent", success: "Success", warn: "Warn", danger: "Danger" },
      card: "Background",
      createTitle: "New danmaku",
      createHint: "Create a danmaku with its own look; it joins the rotation right away.",
      createSave: "Add",
      detailTitle: "Danmaku details",
      detailHint: "Per-line look and motion; only this line changes.",
      previewStage: "Live preview \xB7 updates as you tweak, nothing is saved or sent",
      previewPlaceholder: "Type something to preview it here",
      sectionContent: "Content",
      sectionLook: "Look",
      sectionMotion: "Motion",
      sectionRotate: "Rotation",
      followGlobal: "Follow global",
      fontSize: "Font size",
      speed: "Speed",
      opacity: "Opacity",
      weight: "Weight",
      family: "Typeface",
      band: "Lane area",
      prefix: "Prefix",
      chance: "Weight",
      chanceHint: "Higher shows more often",
      weights: { 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold" },
      families: { "": "System", rounded: "Rounded", serif: "Serif", mono: "Mono" },
      bands: { "": "Follow global", full: "Full", upper: "Upper half", lower: "Lower half" },
      saveDetail: "Save",
      saving: "Saving\u2026",
      prefixHint: "Optional emoji or tag prefix",
      bandHint: "Lanes this line may use",
      saveAndPreview: "Save & preview",
      unitPx: "px",
      unitSpeed: "px/s",
      deleteLine: "Delete this line",
      cardOn: "Card",
      cardOff: "Text only",
      cardHint: 'Just a background switch: off keeps the text only, which reads cleaner over a picture. Neither state is a "type"; the other appearance options compose freely',
      stats: "{total} total \xB7 {enabled} on \xB7 {paused} off",
      kpiTotal: "Total",
      kpiEnabled: "Live",
      kpiPaused: "Paused",
      charCount: "{n}/100",
      configTitle: "Danmaku settings",
      configHint: "Stored in the host meta table; changes apply immediately.",
      resetAll: "Reset to defaults",
      resetDone: "Settings reset",
      saved: "Saved",
      saveFail: "Save failed",
      desktopTitle: "Desktop danmaku",
      desktopHint: "A transparent, always-on-top, click-through window. Reuses ~/.dsh/electron; downloads only when missing.",
      desktopPhase: {
        stopped: "Stopped",
        resolving: "Resolving runtime",
        installing: "Downloading runtime",
        starting: "Starting",
        running: "Running",
        retrying: "Retrying soon",
        error: "Error"
      },
      desktopDisplays: "Across {n} display(s)",
      desktopRestart: "Restart desktop layer",
      desktopStop: "Stop for this run",
      desktopResume: "Resume desktop layer",
      desktopSuppressed: "Stopped from the tray menu (click Resume to restart)",
      desktopProtocol: "protocol v{n}",
      desktopTheme: "Theme synced",
      desktopThemeMissing: "Theme not synced yet (open the config tab once)",
      dataTitle: "Data",
      actionsTitle: "Actions",
      charLimit: "Max 100 chars; whitespace is collapsed",
      loadAgain: "Refresh",
      // —— narrow v2: edit-is-preview, persistent send bar ——
      send: "Send",
      sending: "Sending\u2026",
      sendHint: "Write something first",
      newLine: "New",
      editingLine: "Editing line {n}",
      filter: "Filter",
      filterTitle: "Filter danmaku",
      filterKeyword: "Keyword",
      filterKeywordHint: "Match text inside the line",
      filterMode: "Status",
      modeAll: "All",
      modeOn: "On",
      modeOff: "Paused",
      filterTone: "Tone",
      filterBand: "Lane",
      filterReset: "Reset",
      filterView: "Show {n}",
      sortTitle: "Sort",
      sortOrder: "Library order",
      sortOrderHint: "Rotation order; move with up/down",
      sortRecent: "Newest first",
      sortText: "By text",
      more: "More",
      moreStyle: "More style",
      moreTitle: "More style",
      copyText: "Copy text",
      copyStyle: "Copy style",
      styleCopied: "Style copied; next send reuses it",
      textCopied: "Text copied",
      copyUnavailable: "Clipboard unavailable here",
      rowTitle: "This line",
      importTitle: "Bulk import",
      importHint: "One line each; blank lines are ignored. Validated before writing",
      importPlaceholder: "Morning, keep going\nMeeting at 3pm\nRemember water",
      importPreview: "Will import {n}",
      importEmpty: "Nothing to import yet",
      importErrors: "{n} line(s) need fixing",
      importConfirm: "Import {n}",
      importDone: "Imported {n}",
      back: "Back",
      kpiLine: "{total} total \xB7 {on} on",
      emptyTitle: "No lines yet",
      emptyHint: "Write one below \u2014 it goes live on send",
      emptyAction: "Write one",
      errorTitle: "Couldn't load",
      errorHint: "Check the connection and retry",
      offlineTitle: "Offline",
      offlineHint: "Sending fails until you're back",
      gotIt: "Got it",
      previewCollapsed: "Preview",
      previewCollapseHint: "Tap to see the current style",
      listEnd: "No more",
      selectMode: "Select",
      selectModeOff: "Exit select",
      selectAll: "Select all",
      selected: "{n} selected",
      desktopStatus: "Desktop",
      refresh: "Refresh"
    };
    function fmt(text, vars) {
      return String(text).replace(/\{(\w+)\}/g, function(all, key) {
        return vars && vars[key] !== void 0 ? String(vars[key]) : all;
      });
    }
    function pick(lang) {
      return lang === "en" ? EN : ZH;
    }
    module2.exports = { zh: ZH, en: EN, pick, fmt };
  }
});

// packages/addons/danmaku/client/library/store.cjs
var require_store = __commonJS({
  "packages/addons/danmaku/client/library/store.cjs"(exports2, module2) {
    "use strict";
    var panelHost = require_panel_host();
    var TONES = ["normal", "accent", "success", "warn", "danger"];
    var BANDS = ["", "full", "upper", "lower"];
    var WEIGHTS = [400, 500, 600, 700];
    var FAMILIES = ["", "rounded", "serif", "mono"];
    var MAX_BODY = 100;
    var LIMITS = {
      fontSize: { min: 10, max: 48 },
      speed: { min: 30, max: 800 },
      opacity: { min: 0.15, max: 1 },
      chance: { min: 1, max: 5 }
    };
    var STYLE_FIELDS = ["tone", "card", "fontSize", "speed", "opacity", "fontWeight", "fontFamily", "band", "prefix", "chance"];
    var STORES = /* @__PURE__ */ new Map();
    var SEQ = 0;
    function bucketKey(api) {
      if (!api) return "anonymous";
      if (!api.__wbdmBucket) {
        SEQ += 1;
        try {
          api.__wbdmBucket = "b" + SEQ;
        } catch (error) {
          return "frozen-" + String(SEQ);
        }
      }
      return String(api.__wbdmBucket);
    }
    function payloadOf(reply) {
      if (!reply) return {};
      if (reply.ok === false) throw new Error(reply.error || "\u8BF7\u6C42\u5931\u8D25");
      return reply.result === void 0 ? reply : reply.result;
    }
    function errText(error) {
      if (!error) return "\u8BF7\u6C42\u5931\u8D25";
      return String(error.message || error);
    }
    function numberOrNull(value) {
      if (value === "" || value === void 0 || value === null) return null;
      var n = Number(value);
      return isFinite(n) ? n : null;
    }
    function styleOf(row) {
      var src = row || {};
      return {
        tone: TONES.indexOf(src.tone) >= 0 ? src.tone : "normal",
        card: src.card !== false,
        fontSize: src.fontSize === null || src.fontSize === void 0 ? "" : String(src.fontSize),
        speed: src.speed === null || src.speed === void 0 ? "" : String(src.speed),
        opacity: src.opacity === null || src.opacity === void 0 ? "" : String(src.opacity),
        fontWeight: src.fontWeight === null || src.fontWeight === void 0 ? "" : String(src.fontWeight),
        fontFamily: src.fontFamily || "",
        band: src.band || "",
        prefix: src.prefix || "",
        chance: src.chance === null || src.chance === void 0 ? "" : String(src.chance)
      };
    }
    function blankDraft(clip) {
      var draft = {
        id: "",
        body: "",
        enabled: true,
        tone: "normal",
        card: true,
        fontSize: "",
        speed: "",
        opacity: "",
        fontWeight: "",
        fontFamily: "",
        band: "",
        prefix: "",
        chance: ""
      };
      if (clip) STYLE_FIELDS.forEach(function(key) {
        draft[key] = clip[key];
      });
      return draft;
    }
    function sameBody(a, b) {
      return String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();
    }
    function validate(draft, rows, lang) {
      var text = String(draft.body || "").trim();
      if (!text) return { field: "body", text: lang === "en" ? "Type something first" : "\u5199\u70B9\u4EC0\u4E48\u518D\u53D1" };
      if (text.length > MAX_BODY) {
        return { field: "body", text: (lang === "en" ? "At most " : "\u6700\u591A ") + MAX_BODY + (lang === "en" ? " characters" : " \u5B57") };
      }
      var clash = (rows || []).some(function(row) {
        return String(row.id) !== String(draft.id) && sameBody(row.body, text);
      });
      if (clash) return { field: "body", text: lang === "en" ? "This line is already in the library" : "\u5E93\u91CC\u5DF2\u6709\u540C\u5185\u5BB9\u7684\u5F39\u5E55" };
      var keys = Object.keys(LIMITS);
      for (var i = 0; i < keys.length; i += 1) {
        var key = keys[i];
        var raw = draft[key];
        if (raw === "" || raw === void 0 || raw === null) continue;
        var n = Number(raw);
        var limit = LIMITS[key];
        if (!isFinite(n) || n < limit.min || n > limit.max) {
          return {
            field: key,
            text: (lang === "en" ? "Out of range: " : "\u8D85\u51FA\u8303\u56F4\uFF1A") + limit.min + "\u2013" + limit.max
          };
        }
      }
      return null;
    }
    function createStore(api, opts) {
      var options = opts || {};
      var listeners = [];
      var state = {
        lang: options.lang === "en" ? "en" : "zh",
        loading: true,
        error: "",
        rows: [],
        total: 0,
        paused: false,
        enabledTotal: 0,
        /** 草稿：id 为空 = 新建（发送），否则是编辑库里那一条。 */
        draft: blankDraft(null),
        /** 就地校验的错误（只在发送条下方显示一行红字）。 */
        err: null,
        /** 预览区展开态（只有 ≤519 会用到折叠）。 */
        previewOpen: false,
        filter: { keyword: "", tone: "", band: "", mode: "all" },
        sort: "order",
        /** 列表页码：放在壳之上，换壳后还停在原来那一页（越界由 ListPager 的 clampPage 收敛）。 */
        page: 1,
        /** 「复制样式」的内存剪贴板，下次新建草稿沿用。 */
        styleClip: null,
        busy: false,
        toast: null,
        scrollTop: 0,
        online: typeof navigator === "undefined" ? true : navigator.onLine !== false
      };
      var panels = panelHost.createStore();
      var toastTimer = null;
      var ensured = false;
      function emit() {
        var list = listeners.slice();
        for (var i = 0; i < list.length; i += 1) {
          try {
            list[i](state);
          } catch (error) {
            if (typeof console !== "undefined") console.error("[danmaku-store] \u8BA2\u9605\u8005\u629B\u9519", error);
          }
        }
      }
      function patchState(patch2) {
        Object.keys(patch2).forEach(function(key) {
          state[key] = patch2[key];
        });
        emit();
      }
      function notify(text, tone) {
        state.toast = { text, tone: tone || "default" };
        emit();
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function() {
          state.toast = null;
          emit();
        }, 2400);
      }
      function refresh() {
        return api.call("danmaku.list", {}).then(function(reply) {
          var data = payloadOf(reply) || {};
          var rows = Array.isArray(data.items) ? data.items : [];
          state.rows = rows;
          state.total = typeof data.total === "number" ? data.total : rows.length;
          state.enabledTotal = rows.filter(function(row) {
            return row.enabled !== false;
          }).length;
          state.paused = data.paused === true;
          state.error = "";
          state.loading = false;
          if (state.draft.id && !rows.some(function(row) {
            return String(row.id) === String(state.draft.id);
          })) {
            state.draft = blankDraft(state.styleClip);
          }
          emit();
          return state;
        }).catch(function(error) {
          state.loading = false;
          state.error = errText(error);
          emit();
          return state;
        });
      }
      function ensure() {
        if (ensured) return;
        ensured = true;
        refresh();
        if (api && typeof api.subscribe === "function") {
          api.subscribe(function(msg) {
            if (!msg || msg.domainId !== "wb-addon-danmaku") return;
            refresh();
          });
        }
      }
      function visibleRows() {
        var f = state.filter;
        var keyword = String(f.keyword || "").trim().toLowerCase();
        var rows = (state.rows || []).filter(function(row) {
          if (f.mode === "enabled" && row.enabled === false) return false;
          if (f.mode === "paused" && row.enabled !== false) return false;
          if (f.tone && row.tone !== f.tone) return false;
          if (f.band && (row.band || "") !== f.band) return false;
          if (keyword && String(row.body || "").toLowerCase().indexOf(keyword) < 0) return false;
          return true;
        });
        if (state.sort === "recent") {
          rows = rows.slice().sort(function(a, b) {
            return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
          });
        } else if (state.sort === "text") {
          rows = rows.slice().sort(function(a, b) {
            return String(a.body || "").localeCompare(String(b.body || ""));
          });
        }
        return rows;
      }
      function activeFilters() {
        var f = state.filter;
        var n = 0;
        if (String(f.keyword || "").trim()) n += 1;
        if (f.tone) n += 1;
        if (f.band) n += 1;
        if (f.mode && f.mode !== "all") n += 1;
        return n;
      }
      function select(id) {
        var row = (state.rows || []).filter(function(item) {
          return String(item.id) === String(id);
        })[0];
        if (!row) return;
        var draft = blankDraft(null);
        draft.id = String(row.id);
        draft.body = String(row.body || "");
        draft.enabled = row.enabled !== false;
        var style = styleOf(row);
        STYLE_FIELDS.forEach(function(key) {
          draft[key] = style[key];
        });
        state.draft = draft;
        state.err = null;
        emit();
      }
      function newDraft(body) {
        var draft = blankDraft(state.styleClip);
        if (body !== void 0) draft.body = String(body);
        state.draft = draft;
        state.err = null;
        emit();
      }
      function patch(field, value) {
        state.draft = Object.assign({}, state.draft, { [field]: value });
        if (state.err && state.err.field === field) state.err = null;
        emit();
      }
      function setBody(text) {
        patch("body", text);
      }
      function argsFromDraft(draft) {
        var args = { body: String(draft.body || "").trim() };
        args.tone = draft.tone || "normal";
        args.card = draft.card !== false;
        args.enabled = draft.enabled !== false;
        ["fontSize", "speed", "opacity", "fontWeight", "fontFamily", "band", "prefix", "chance"].forEach(function(key) {
          var value = draft[key];
          if (key === "fontFamily" || key === "band" || key === "prefix") {
            if (value) args[key] = value;
            return;
          }
          var n = numberOrNull(value);
          if (n !== null) args[key] = n;
        });
        return args;
      }
      function send() {
        if (state.busy) return Promise.resolve(false);
        var problem = validate(state.draft, state.rows, state.lang);
        if (problem) {
          state.err = problem;
          emit();
          return Promise.resolve(false);
        }
        var editing = Boolean(state.draft.id);
        var args = argsFromDraft(state.draft);
        state.busy = true;
        emit();
        var name = editing ? "danmaku.update" : "danmaku.create";
        if (editing) args.id = state.draft.id;
        return api.call(name, args).then(function(reply) {
          payloadOf(reply);
          state.busy = false;
          state.err = null;
          if (!editing) {
            state.draft = blankDraft(state.styleClip);
          }
          notify(editing ? state.lang === "en" ? "Saved" : "\u5DF2\u4FDD\u5B58" : state.lang === "en" ? "Sent" : "\u5DF2\u53D1\u9001");
          return refresh().then(function() {
            return true;
          });
        }).catch(function(error) {
          state.busy = false;
          state.err = { field: "body", text: errText(error) };
          emit();
          return false;
        });
      }
      function toggle(id) {
        var row = (state.rows || []).filter(function(item) {
          return String(item.id) === String(id);
        })[0];
        if (!row) return Promise.resolve(false);
        return api.call("danmaku.update", { id: String(id), enabled: row.enabled === false }).then(function(reply) {
          payloadOf(reply);
          return refresh().then(function() {
            return true;
          });
        }).catch(function(error) {
          notify(errText(error), "danger");
          return false;
        });
      }
      function remove(id) {
        return api.call("danmaku.remove", { id: String(id) }).then(function(reply) {
          payloadOf(reply);
          if (String(state.draft.id) === String(id)) {
            state.draft = blankDraft(state.styleClip);
            state.err = null;
          }
          notify(state.lang === "en" ? "Deleted" : "\u5DF2\u5220\u9664");
          return refresh().then(function() {
            return true;
          });
        }).catch(function(error) {
          notify(errText(error), "danger");
          return false;
        });
      }
      function move(id, delta) {
        var rows = (state.rows || []).slice();
        var from = -1;
        for (var i = 0; i < rows.length; i += 1) if (String(rows[i].id) === String(id)) {
          from = i;
          break;
        }
        var to = from + delta;
        if (from < 0 || to < 0 || to >= rows.length) return Promise.resolve(false);
        var moved = rows.splice(from, 1)[0];
        rows.splice(to, 0, moved);
        state.rows = rows;
        emit();
        return api.call("danmaku.reorder", {
          ids: rows.map(function(row) {
            return String(row.id);
          })
        }).then(function(reply) {
          payloadOf(reply);
          return refresh().then(function() {
            return true;
          });
        }).catch(function(error) {
          notify(errText(error), "danger");
          return refresh().then(function() {
            return false;
          });
        });
      }
      function copyText(id) {
        var row = (state.rows || []).filter(function(item) {
          return String(item.id) === String(id);
        })[0];
        if (!row) return Promise.resolve(false);
        var text = String(row.body || "");
        var clip = typeof navigator !== "undefined" && navigator.clipboard;
        if (!clip || typeof clip.writeText !== "function") {
          notify(state.lang === "en" ? "Clipboard unavailable" : "\u5F53\u524D\u73AF\u5883\u4E0D\u80FD\u5199\u526A\u8D34\u677F", "warn");
          return Promise.resolve(false);
        }
        return clip.writeText(text).then(function() {
          notify(state.lang === "en" ? "Text copied" : "\u6587\u672C\u5DF2\u590D\u5236");
          return true;
        }).catch(function() {
          notify(state.lang === "en" ? "Clipboard unavailable" : "\u5F53\u524D\u73AF\u5883\u4E0D\u80FD\u5199\u526A\u8D34\u677F", "warn");
          return false;
        });
      }
      function copyStyle(id) {
        var row = (state.rows || []).filter(function(item) {
          return String(item.id) === String(id);
        })[0];
        if (!row) return false;
        state.styleClip = styleOf(row);
        notify(state.lang === "en" ? "Style copied" : "\u6837\u5F0F\u5DF2\u590D\u5236\uFF0C\u4E0B\u6B21\u53D1\u9001\u6CBF\u7528");
        return true;
      }
      function setFilter(patch2) {
        state.filter = Object.assign({}, state.filter, patch2);
        state.page = 1;
        emit();
      }
      function resetFilter() {
        state.filter = { keyword: "", tone: "", band: "", mode: "all" };
        state.page = 1;
        emit();
      }
      function setSort(key) {
        state.sort = key === "recent" || key === "text" ? key : "order";
        state.page = 1;
        emit();
      }
      function setPage(next) {
        var n = Math.floor(Number(next) || 1);
        state.page = n > 0 ? n : 1;
        emit();
      }
      function togglePreview() {
        state.previewOpen = !state.previewOpen;
        emit();
      }
      function parseImport(text) {
        var lines = String(text || "").split(/\r?\n/).map(function(line) {
          return line.trim();
        }).filter(Boolean);
        var records = [];
        var errors = [];
        var seen = /* @__PURE__ */ new Set();
        lines.forEach(function(line) {
          if (line.length > MAX_BODY) {
            errors.push({ line, text: (state.lang === "en" ? "Too long: " : "\u8D85\u957F\uFF1A") + line.slice(0, 12) });
            return;
          }
          if (seen.has(line.toLowerCase())) {
            errors.push({ line, text: state.lang === "en" ? "Duplicated in batch" : "\u672C\u6279\u91CD\u590D" });
            return;
          }
          seen.add(line.toLowerCase());
          records.push({ body: line });
        });
        return { records, errors, lines: lines.length };
      }
      function commitImport(records) {
        if (!records || !records.length) return Promise.resolve(false);
        return api.call("danmaku.bulkCreate", { records }).then(function(reply) {
          payloadOf(reply);
          notify((state.lang === "en" ? "Imported " : "\u5DF2\u5BFC\u5165 ") + records.length);
          return refresh().then(function() {
            return true;
          });
        }).catch(function(error) {
          notify(errText(error), "danger");
          return false;
        });
      }
      function enterSelect() {
        state.selecting = true;
        state.selection = [];
        emit();
      }
      function exitSelect() {
        state.selecting = false;
        state.selection = [];
        emit();
      }
      function toggleSelect(id) {
        var key = String(id);
        var next = (state.selection || []).slice();
        var at = next.indexOf(key);
        if (at >= 0) next.splice(at, 1);
        else next.push(key);
        state.selection = next;
        emit();
      }
      function selectAllVisible() {
        state.selection = visibleRows().map(function(row) {
          return String(row.id);
        });
        emit();
      }
      function removeSelected() {
        var ids = (state.selection || []).slice();
        if (!ids.length || state.busy) return Promise.resolve(false);
        state.busy = true;
        emit();
        return api.call("danmaku.bulkRemove", { ids }).then(function(reply) {
          payloadOf(reply);
          state.busy = false;
          if (ids.some(function(id) {
            return String(state.draft.id) === id;
          })) {
            state.draft = blankDraft(state.styleClip);
            state.err = null;
          }
          state.selecting = false;
          state.selection = [];
          notify((state.lang === "en" ? "Deleted " : "\u5DF2\u5220\u9664 ") + ids.length);
          return refresh().then(function() {
            return true;
          });
        }).catch(function(error) {
          state.busy = false;
          notify(errText(error), "danger");
          return false;
        });
      }
      return {
        state,
        panels,
        // 常量直接透传：壳与字段组不用再引 storeMod 第二次。
        TONES,
        BANDS,
        WEIGHTS,
        FAMILIES,
        MAX_BODY,
        LIMITS,
        ensure,
        refresh,
        subscribe: function(fn) {
          listeners.push(fn);
          return function() {
            var index = listeners.indexOf(fn);
            if (index >= 0) listeners.splice(index, 1);
          };
        },
        // 壳只调这些方法；全部改的是壳之上的同一份 state，换壳不丢。
        visibleRows,
        activeFilters,
        select,
        newDraft,
        patch,
        setBody,
        send,
        toggle,
        remove,
        move,
        copyText,
        copyStyle,
        setFilter,
        resetFilter,
        setSort,
        setPage,
        enterSelect,
        exitSelect,
        toggleSelect,
        selectAllVisible,
        removeSelected,
        togglePreview,
        notify,
        parseImport,
        commitImport,
        setScroll: function(top) {
          state.scrollTop = Number(top) || 0;
        },
        previewOf: function() {
          return { body: state.draft.body, style: styleOf(state.draft) };
        }
      };
    }
    function storeFor(api, opts) {
      var bucket = bucketKey(api);
      if (!STORES.has(bucket)) STORES.set(bucket, createStore(api, opts));
      return STORES.get(bucket);
    }
    function useLibrary(React2, props) {
      var store = storeFor(props.api, { lang: props.lang });
      var tick = React2.useState(0);
      React2.useEffect(function() {
        store.ensure();
      }, [store]);
      React2.useEffect(function() {
        return store.subscribe(function() {
          tick[1](function(v) {
            return v + 1;
          });
        });
      }, [store]);
      return store;
    }
    module2.exports = {
      createStore,
      storeFor,
      useLibrary,
      styleOf,
      validate,
      numberOrNull,
      TONES,
      BANDS,
      WEIGHTS,
      FAMILIES,
      LIMITS,
      MAX_BODY
    };
  }
});

// packages/addons/danmaku/client/library/parts.cjs
var require_parts = __commonJS({
  "packages/addons/danmaku/client/library/parts.cjs"(exports2, module2) {
    "use strict";
    var CL = require_card_list();
    var SB = require_sticky_bar();
    var SP = require_state_panel();
    var LP = require_list_pager();
    var I = require_icons2();
    var storeMod = require_store();
    var copy = require_copy();
    var PAGE_SIZE = 30;
    var DOT = { normal: "muted", accent: "accent", success: "ok", warn: "warn", danger: "danger" };
    function iconBtn(h, name, label, onClick, extra) {
      return h("button", Object.assign({
        type: "button",
        className: "wbdm-ibtn",
        "aria-label": label,
        title: label,
        onClick
      }, extra || {}), I.Icon({ name, size: 16 }));
    }
    function TopBar(props) {
      var h = props.h;
      var t = props.t || {};
      var store = props.store;
      var state = store.state;
      var filters = store.activeFilters();
      var sub = t.kpiLine ? copy.fmt(t.kpiLine, { total: state.total, on: state.enabledTotal }) : state.total + " \u6761";
      return h("div", { className: "wbdm-top" }, [
        h("div", { key: "row", className: "wbdm-top-row" }, [
          h("h2", { key: "title", className: "wbdm-title" }, t.title || "\u5F39\u5E55\u5E93"),
          h("div", { key: "acts", className: "wbdm-top-acts" }, [
            iconBtn(
              h,
              "sliders-horizontal",
              t.filter || "\u7B5B\u9009",
              props.onFilter,
              { "aria-pressed": filters ? "true" : "false", "data-on": filters ? "1" : "0" }
            ),
            iconBtn(h, "arrow-down", t.sortTitle || "\u6392\u5E8F", props.onSort),
            iconBtn(h, "more-horizontal", t.more || "\u66F4\u591A", props.onMore)
          ])
        ]),
        h("div", { key: "sub", className: "wbdm-top-sub" }, [
          h("span", { key: "t", className: "wbdm-sub-text" }, sub),
          filters ? h("button", {
            key: "clear",
            type: "button",
            className: "wbdm-link",
            onClick: function() {
              store.resetFilter();
            }
          }, t.filterReset || "\u6E05\u9664\u7B5B\u9009") : null
        ])
      ]);
    }
    function RowCard(props) {
      var h = props.h;
      var t = props.t || {};
      var row = props.row || {};
      var style = storeMod.styleOf(row);
      var meta = ["#" + (props.index + 1), props.timeText || ""].filter(Boolean);
      var badges = [
        { text: style.fontSize ? style.fontSize + "px" : t.followGlobal || "\u9ED8\u8BA4" },
        { text: style.card ? t.cardOn || "\u5361\u7247" : t.cardOff || "\u7EAF\u6587\u5B57" }
      ];
      return h(CL.Card, {
        h,
        density: props.density,
        dot: DOT[style.tone] || "muted",
        title: "",
        meta,
        badges,
        body: String(row.body || ""),
        active: props.active,
        className: "wbdm-row",
        actions: props.switchNode ? [props.switchNode] : []
      });
    }
    function ListPane(props) {
      var h = props.h;
      var React2 = props.React;
      var t = props.t || {};
      var store = props.store;
      var state = store.state;
      var rows = store.visibleRows();
      var pageSize = props.pageSize || PAGE_SIZE;
      var page = LP.clampPage(state.page, rows.length, pageSize);
      var slice = LP.pageSlice(rows, page, pageSize);
      var scrollRef = React2.useRef ? React2.useRef(null) : { current: null };
      var restored = React2.useRef ? React2.useRef(false) : { current: false };
      React2.useEffect(function() {
        if (restored.current) return;
        restored.current = true;
        var node = scrollRef.current;
        if (node && state.scrollTop > 0) node.scrollTop = state.scrollTop;
      }, []);
      function onScroll(event) {
        store.setScroll(event && event.currentTarget ? event.currentTarget.scrollTop : 0);
      }
      var empty = null;
      if (!state.loading && !rows.length) {
        empty = state.filter && store.activeFilters() ? h(SP.StatePanel, {
          h,
          React: React2,
          kind: "empty",
          lang: state.lang,
          title: t.filterTitle || "\u6CA1\u6709\u5339\u914D\u7ED3\u679C",
          description: t.filterReset || "\u6E05\u9664\u7B5B\u9009",
          actionLabel: t.filterReset || "\u6E05\u9664\u7B5B\u9009",
          onAction: function() {
            store.resetFilter();
          }
        }) : h(SP.StatePanel, {
          h,
          React: React2,
          kind: "empty",
          lang: state.lang,
          title: t.emptyTitle || "\u8FD8\u6CA1\u6709\u5F39\u5E55",
          description: t.emptyHint || "\u5728\u4E0B\u9762\u5199\u4E00\u53E5\uFF0C\u53D1\u51FA\u53BB\u5C31\u6709\u4E86",
          actionLabel: t.emptyAction || "\u5199\u4E00\u6761",
          onAction: function() {
            store.newDraft("");
          }
        });
      }
      var list = h(CL.CardList, {
        h,
        React: React2,
        items: slice,
        keyOf: function(row) {
          return row.id;
        },
        loading: state.loading,
        density: props.density,
        empty,
        renderItem: function(row, index) {
          return h(RowCard, {
            h,
            t,
            row,
            index: (page - 1) * pageSize + index,
            density: props.density,
            timeText: props.showTime === false ? "" : String(row.createdAt || "").slice(0, 10),
            active: String(state.draft.id) === String(row.id),
            switchNode: props.switchOf ? props.switchOf(row) : null
          });
        },
        onItemClick: function(row) {
          store.select(row.id);
        },
        onItemLongPress: props.onLongPress
      });
      var body = props.pull === false ? h("div", { className: "wbdm-scroll", onScroll, ref: function(node) {
        scrollRef.current = node;
      } }, list) : h(CL.PullRefresh, {
        h,
        React: React2,
        scrollRef,
        onScroll,
        disabled: props.pullDisabled,
        onRefresh: function() {
          return store.refresh();
        },
        refreshingLabel: t.loading || "\u5237\u65B0\u4E2D\u2026",
        releaseLabel: t.retry || "\u677E\u5F00\u5237\u65B0"
      }, list);
      return h("div", { className: "wbdm-list" }, [
        props.errorBar || null,
        body,
        rows.length > pageSize ? h("div", { key: "pager", className: "wbdm-pager-wrap" }, h(LP, {
          h,
          total: rows.length,
          page,
          pageSize,
          onChange: function(next) {
            store.setPage(next);
          },
          label: t.title || "\u5F39\u5E55\u5E93",
          prevText: t.back || "\u2039 \u4E0A\u4E00\u9875",
          nextText: t.more || "\u4E0B\u4E00\u9875 \u203A"
        })) : null
      ]);
    }
    function SendBar(props) {
      var h = props.h;
      var t = props.t || {};
      var store = props.store;
      var state = store.state;
      var draft = state.draft || {};
      var editing = Boolean(draft.id);
      var canSend = String(draft.body || "").trim().length > 0 && !state.busy;
      var err = state.err && state.err.field === "body" ? state.err : null;
      var editingIndex = editing ? (state.rows || []).findIndex(function(item) {
        return String(item.id) === String(state.draft.id);
      }) + 1 : 0;
      var hint = editing ? copy.fmt(t.editingLine || "\u6B63\u5728\u7F16\u8F91\u7B2C {n} \u6761", { n: editingIndex > 0 ? editingIndex : "" }) : t.sendHint || "";
      var input = h("input", {
        key: "input",
        className: "wbdm-send-input",
        type: "text",
        inputMode: "text",
        enterKeyHint: "send",
        maxLength: storeMod.MAX_BODY,
        value: String(draft.body || ""),
        placeholder: editing ? hint : t.addPlaceholder,
        "aria-label": t.sectionContent || "\u5F39\u5E55\u5185\u5BB9",
        "aria-invalid": err ? "true" : void 0,
        disabled: state.busy,
        onChange: function(event) {
          store.setBody(event.target.value);
        },
        onKeyDown: function(event) {
          if (event.key !== "Enter" || event.shiftKey) return;
          event.preventDefault();
          store.send();
        }
      });
      var primary = h("button", {
        key: "send",
        type: "button",
        className: "wbdm-send-btn",
        "data-primary": "1",
        disabled: canSend ? void 0 : true,
        onClick: function() {
          store.send();
        }
      }, [
        I.Icon({ key: "i", name: editing ? "check" : "send", size: 16 }),
        h("span", { key: "l" }, editing ? state.busy ? t.saving || "\u4FDD\u5B58\u4E2D\u2026" : t.save || "\u4FDD\u5B58" : state.busy ? t.sending || "\u53D1\u9001\u4E2D\u2026" : t.send || "\u53D1\u9001")
      ]);
      var lines = [
        h("div", { key: "row", className: "wbdm-send-row" }, [
          input,
          editing ? h("button", {
            key: "new",
            type: "button",
            className: "wbdm-send-alt",
            onClick: function() {
              store.newDraft("");
            }
          }, t.newLine || "\u65B0\u5EFA") : null,
          primary
        ]),
        err ? h("p", { key: "err", className: "wbdm-send-err", role: "alert" }, err.text) : h("p", { key: "hint", className: "wbdm-send-hint" }, hint)
      ];
      return h(SB.StickyBar, {
        h,
        className: "wbdm-send",
        flow: props.flow === "inline" ? "inline" : "fixed",
        label: editing ? t.edit || "\u7F16\u8F91\u5F39\u5E55" : t.send || "\u53D1\u9001\u5F39\u5E55"
      }, [h("div", { key: "in", className: "wbdm-send-in" }, lines)]);
    }
    function ErrorBar(props) {
      var h = props.h;
      var t = props.t || {};
      var state = props.store.state;
      if (!state.error) return null;
      return h("div", { className: "wbdm-errbar", role: "alert" }, [
        h("span", { key: "t", className: "wbdm-errbar-text" }, state.error),
        h("button", {
          key: "r",
          type: "button",
          className: "wbdm-btn ghost",
          onClick: function() {
            props.store.refresh();
          }
        }, t.retry || "\u91CD\u8BD5")
      ]);
    }
    function OfflineNotice(props) {
      var h = props.h;
      var React2 = props.React;
      var t = props.t || {};
      var state = props.store.state;
      var hidden = React2.useState(false);
      if (state.online !== false || hidden[0]) return null;
      return h("div", { className: "wbdm-notice", role: "status" }, [
        h("span", { key: "d", className: "wbdm-notice-dot", "aria-hidden": "true" }),
        h("span", { key: "t", className: "wbdm-notice-text" }, (t.offlineTitle || "\u79BB\u7EBF") + " \xB7 " + (t.offlineHint || "\u5199\u64CD\u4F5C\u6682\u4E0D\u53EF\u7528")),
        h("button", {
          key: "x",
          type: "button",
          className: "wbdm-ibtn sm",
          "aria-label": t.gotIt || "\u77E5\u9053\u4E86",
          onClick: function() {
            hidden[1](true);
          }
        }, I.Icon({ name: "x", size: 14 }))
      ]);
    }
    function SelectBar(props) {
      var h = props.h;
      var t = props.t || {};
      var store = props.store;
      var state = store.state;
      var n = (state.selection || []).length;
      return h(SB.StickyBar, {
        h,
        className: "wbdm-select",
        flow: "fixed",
        label: t.selectMode || "\u9009\u62E9\u6A21\u5F0F"
      }, [h("div", { key: "in", className: "wbdm-select-in" }, [
        h("span", { key: "n", className: "wbdm-select-n" }, copy.fmt(t.selected || "\u5DF2\u9009 {n} \u6761", { n })),
        h("button", {
          key: "all",
          type: "button",
          className: "wbdm-btn ghost",
          onClick: function() {
            store.selectAllVisible();
          }
        }, t.selectAll || "\u5168\u9009"),
        h("button", {
          key: "done",
          type: "button",
          className: "wbdm-btn ghost",
          onClick: function() {
            store.exitSelect();
          }
        }, t.cancel || "\u53D6\u6D88"),
        h("button", {
          key: "rm",
          type: "button",
          className: "wbdm-btn danger",
          disabled: !n || state.busy ? true : void 0,
          onClick: function() {
            store.removeSelected();
          }
        }, t.remove || "\u5220\u9664")
      ])]);
    }
    function Toast(props) {
      var h = props.h;
      var toast = props.store.state.toast;
      if (!toast || !toast.text) return null;
      return h("div", {
        className: "wbdm-toast",
        "data-tone": toast.tone || "default",
        role: "status",
        "aria-live": "polite"
      }, toast.text);
    }
    module2.exports = {
      PAGE_SIZE,
      TopBar,
      RowCard,
      ListPane,
      SendBar,
      SelectBar,
      ErrorBar,
      OfflineNotice,
      Toast
    };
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

// packages/addons/danmaku/client/library/form.cjs
var require_form = __commonJS({
  "packages/addons/danmaku/client/library/form.cjs"(exports2, module2) {
    "use strict";
    var common = require_client_common()("wbdm");
    var NF = require_number_field();
    var SW = require_switch();
    var DS = require_dropdown_select();
    var storeMod = require_store();
    function Field(props) {
      return common.Field({ h: props.h, label: props.label, hint: props.hint, children: props.children });
    }
    function ToneChips(props) {
      var h = props.h;
      var t = props.t || {};
      var value = props.value || "normal";
      return h(
        "div",
        { className: "wbdm-tones", role: "group", "aria-label": t.tone || "\u989C\u8272" },
        storeMod.TONES.map(function(tone) {
          var label = t.tones && t.tones[tone] || tone;
          return h("button", {
            key: tone,
            type: "button",
            className: "wbdm-tone-chip" + (tone === value ? " on" : ""),
            "data-tone": tone,
            "aria-pressed": tone === value ? "true" : "false",
            "aria-label": label,
            title: label,
            onClick: function() {
              props.onSelect(tone);
            }
          }, [
            h("span", { key: "dot", className: "wbdm-dot " + tone, "aria-hidden": "true" }),
            props.labels === false ? null : h("span", { key: "text", className: "wbdm-tone-text" }, label)
          ]);
        })
      );
    }
    function NumberInput(props) {
      var h = props.h;
      return h(NF.NumberField, {
        h: props.h,
        lang: props.lang,
        value: props.value === "" ? null : props.value,
        min: props.min,
        max: props.max,
        integer: props.integer !== false,
        step: props.step,
        hint: false,
        unit: props.unit,
        placeholder: props.t.followGlobal,
        ariaLabel: props.label,
        className: props.className,
        onCommit: function(next) {
          props.onPatch(props.field, next === null || next === void 0 ? "" : String(next));
        }
      });
    }
    function SelectInput(props) {
      var h = props.h;
      return h(DS.Select, {
        h: props.h,
        value: props.value,
        options: props.options,
        placeholder: props.t.followGlobal,
        className: props.className,
        onChange: function(event) {
          var raw = event && event.target ? event.target.value : event;
          props.onPatch(props.field, raw === void 0 || raw === null ? "" : String(raw));
        }
      });
    }
    function StyleStrip(props) {
      var h = props.h;
      var t = props.t || {};
      var draft = props.draft || {};
      return h("div", { className: "wbdm-strip" }, [
        h(ToneChips, { key: "tone", h, t, value: draft.tone, labels: props.toneLabels, onSelect: function(tone) {
          props.onPatch("tone", tone);
        } }),
        h("div", { key: "num", className: "wbdm-strip-num" }, [
          h("span", { key: "l", className: "wbdm-strip-label" }, t.fontSize || "\u5B57\u53F7"),
          h(NumberInput, {
            key: "f",
            h,
            t,
            lang: props.lang,
            field: "fontSize",
            value: draft.fontSize,
            min: storeMod.LIMITS.fontSize.min,
            max: storeMod.LIMITS.fontSize.max,
            unit: t.unitPx,
            label: t.fontSize,
            onPatch: props.onPatch,
            className: "wbdm-num-sm"
          })
        ]),
        props.speed ? h("div", { key: "speed", className: "wbdm-strip-num" }, [
          h("span", { key: "l", className: "wbdm-strip-label" }, t.speed || "\u901F\u5EA6"),
          h(NumberInput, {
            key: "s",
            h,
            t,
            lang: props.lang,
            field: "speed",
            value: draft.speed,
            min: storeMod.LIMITS.speed.min,
            max: storeMod.LIMITS.speed.max,
            unit: t.unitSpeed,
            label: t.speed,
            onPatch: props.onPatch,
            className: "wbdm-num-sm"
          })
        ]) : null,
        h("div", { key: "card", className: "wbdm-strip-card" }, [
          h("span", { key: "l", className: "wbdm-strip-label" }, draft.card === false ? t.cardOff || "\u7EAF\u6587\u5B57" : t.cardOn || "\u5361\u7247"),
          h(SW.Switch, {
            key: "s",
            h,
            checked: draft.card !== false,
            ariaLabel: t.card || "\u80CC\u666F",
            onChange: function(next) {
              props.onPatch("card", next);
            }
          })
        ]),
        props.onMore ? h("button", { key: "more", type: "button", className: "wbdm-btn ghost wbdm-strip-more", onClick: props.onMore }, t.moreStyle || "\u66F4\u591A\u6837\u5F0F") : null
      ]);
    }
    function MoreFields(props) {
      var h = props.h;
      var t = props.t || {};
      var draft = props.draft || {};
      return h("div", { className: "wbdm-fields" + (props.columns === 2 ? " is-two" : "") }, [
        h(
          Field,
          { key: "speed", h, label: t.speed || "\u901F\u5EA6" },
          h(NumberInput, {
            h,
            t,
            lang: props.lang,
            field: "speed",
            value: draft.speed,
            min: storeMod.LIMITS.speed.min,
            max: storeMod.LIMITS.speed.max,
            unit: t.unitSpeed,
            label: t.speed,
            onPatch: props.onPatch
          })
        ),
        h(
          Field,
          { key: "opacity", h, label: t.opacity || "\u4E0D\u900F\u660E\u5EA6" },
          h(NumberInput, {
            h,
            t,
            lang: props.lang,
            field: "opacity",
            value: draft.opacity,
            min: storeMod.LIMITS.opacity.min,
            max: storeMod.LIMITS.opacity.max,
            step: 0.05,
            integer: false,
            label: t.opacity,
            onPatch: props.onPatch
          })
        ),
        h(
          Field,
          { key: "weight", h, label: t.weight || "\u5B57\u91CD" },
          h(SelectInput, {
            h,
            t,
            field: "fontWeight",
            value: draft.fontWeight,
            onPatch: props.onPatch,
            options: [{ value: "", label: t.followGlobal }].concat(storeMod.WEIGHTS.map(function(w) {
              return { value: String(w), label: t.weights && t.weights[w] || String(w) };
            }))
          })
        ),
        h(
          Field,
          { key: "family", h, label: t.family || "\u5B57\u4F53" },
          h(SelectInput, {
            h,
            t,
            field: "fontFamily",
            value: draft.fontFamily,
            onPatch: props.onPatch,
            options: storeMod.FAMILIES.map(function(key) {
              return { value: key, label: t.families && t.families[key] || key || t.followGlobal };
            })
          })
        ),
        h(
          Field,
          { key: "band", h, label: t.band || "\u6CF3\u9053\u533A\u57DF", hint: t.bandHint },
          h(SelectInput, {
            h,
            t,
            field: "band",
            value: draft.band,
            onPatch: props.onPatch,
            options: storeMod.BANDS.map(function(key) {
              return { value: key, label: t.bands && t.bands[key] || key || t.followGlobal };
            })
          })
        ),
        h(
          Field,
          { key: "prefix", h, label: t.prefix || "\u524D\u7F00", hint: t.prefixHint },
          h("input", {
            className: "wbdm-input",
            type: "text",
            maxLength: 8,
            value: draft.prefix || "",
            placeholder: t.prefixHint,
            onChange: function(event) {
              props.onPatch("prefix", event.target.value);
            }
          })
        ),
        h(
          Field,
          { key: "chance", h, label: t.chance || "\u51FA\u73B0\u6743\u91CD", hint: t.chanceHint },
          h(NumberInput, {
            h,
            t,
            lang: props.lang,
            field: "chance",
            value: draft.chance,
            min: storeMod.LIMITS.chance.min,
            max: storeMod.LIMITS.chance.max,
            label: t.chance,
            onPatch: props.onPatch
          })
        )
      ]);
    }
    function ContentField(props) {
      var h = props.h;
      var t = props.t || {};
      var draft = props.draft || {};
      var len = String(draft.body || "").length;
      return h(
        Field,
        { h, label: t.sectionContent || "\u5185\u5BB9", hint: t.charLimit },
        h("div", { className: "wbdm-content" }, [
          h("textarea", {
            key: "ta",
            className: "wbdm-textarea",
            value: draft.body || "",
            maxLength: storeMod.MAX_BODY,
            rows: props.rows || 2,
            placeholder: t.addPlaceholder,
            "aria-label": t.sectionContent || "\u5185\u5BB9",
            onChange: function(event) {
              props.onPatch("body", event.target.value);
            }
          }),
          h("span", { key: "n", className: "wbdm-counter" }, len + "/" + storeMod.MAX_BODY)
        ])
      );
    }
    module2.exports = {
      Field,
      ToneChips,
      NumberInput,
      SelectInput,
      StyleStrip,
      MoreFields,
      ContentField
    };
  }
});

// packages/addons/danmaku/client/library/panels.cjs
var require_panels = __commonJS({
  "packages/addons/danmaku/client/library/panels.cjs"(exports2, module2) {
    "use strict";
    var SP = require_state_panel();
    var storeMod = require_store();
    var form = require_form();
    var copy = require_copy();
    function footRow(h, children) {
      return h("div", { className: "wbdm-panel-foot" }, children);
    }
    function choiceRow(h, label, options, value, onPick) {
      return h("div", { className: "wbdm-choice" }, [
        h("span", { key: "l", className: "wbdm-choice-label" }, label),
        h("div", { key: "o", className: "wbdm-choice-opts" }, options.map(function(option) {
          return h("button", {
            key: option.value === "" ? "all" : option.value,
            type: "button",
            className: "wbdm-choice-btn" + (String(value) === String(option.value) ? " on" : ""),
            "aria-pressed": String(value) === String(option.value) ? "true" : "false",
            onClick: function() {
              onPick(option.value);
            }
          }, option.label);
        }))
      ]);
    }
    function filterPanel(ctx) {
      var h = ctx.h;
      var React2 = ctx.React;
      var t = ctx.t || {};
      var store = ctx.store;
      return {
        id: "filter",
        kind: "bottom",
        title: t.filterTitle || "\u7B5B\u9009\u5F39\u5E55",
        height: "62%",
        render: function(panel) {
          var state = store.state;
          var f = state.filter;
          var count = store.visibleRows().length;
          var tones = [{ value: "", label: t.modeAll || "\u5168\u90E8" }].concat(storeMod.TONES.map(function(tone) {
            return { value: tone, label: t.tones && t.tones[tone] || tone };
          }));
          var bands = [{ value: "", label: t.modeAll || "\u5168\u90E8" }].concat(storeMod.BANDS.filter(Boolean).map(function(band) {
            return { value: band, label: t.bands && t.bands[band] || band };
          }));
          return [
            h("div", { key: "kw", className: "wbdm-panel-sec" }, [
              h("label", { key: "l", className: "wbdm-label", htmlFor: "wbdm-filter-kw" }, t.filterKeyword || "\u5173\u952E\u8BCD"),
              h("input", {
                key: "i",
                id: "wbdm-filter-kw",
                className: "wbdm-input",
                type: "search",
                value: f.keyword || "",
                placeholder: t.filterKeywordHint || "\u6309\u5185\u5BB9\u641C\u7D22",
                onChange: function(event) {
                  store.setFilter({ keyword: event.target.value });
                }
              })
            ]),
            h(
              "div",
              { key: "mode", className: "wbdm-panel-sec" },
              choiceRow(h, t.filterMode || "\u72B6\u6001", [
                { value: "all", label: t.modeAll || "\u5168\u90E8" },
                { value: "enabled", label: t.modeOn || "\u542F\u7528" },
                { value: "paused", label: t.modeOff || "\u6682\u505C" }
              ], f.mode || "all", function(next) {
                store.setFilter({ mode: next });
              })
            ),
            h(
              "div",
              { key: "tone", className: "wbdm-panel-sec" },
              choiceRow(h, t.filterTone || "\u989C\u8272", tones, f.tone || "", function(next) {
                store.setFilter({ tone: next });
              })
            ),
            h(
              "div",
              { key: "band", className: "wbdm-panel-sec" },
              choiceRow(h, t.filterBand || "\u6CF3\u9053", bands, f.band || "", function(next) {
                store.setFilter({ band: next });
              })
            ),
            h("div", { key: "foot", className: "wbdm-panel-actions" }, [
              h("button", {
                key: "reset",
                type: "button",
                className: "wbdm-btn ghost",
                onClick: function() {
                  store.resetFilter();
                }
              }, t.filterReset || "\u91CD\u7F6E"),
              h("button", {
                key: "view",
                type: "button",
                className: "wbdm-btn primary",
                onClick: function() {
                  store.setPage(1);
                  panel.close();
                }
              }, copy.fmt(t.filterView || "\u67E5\u770B {n} \u6761", { n: count }))
            ])
          ];
        }
      };
    }
    function stylePanel(ctx) {
      var h = ctx.h;
      var React2 = ctx.React;
      var t = ctx.t || {};
      var store = ctx.store;
      return {
        id: "style",
        kind: "bottom",
        title: t.moreStyle || "\u66F4\u591A\u6837\u5F0F",
        subtitle: t.moreTitle || "\u6539\u5B8C\u7ACB\u5373\u5728\u9884\u89C8\u533A\u751F\u6548",
        height: "87%",
        render: function() {
          return h("div", { className: "wbdm-panel-sec" }, h(form.MoreFields, {
            h,
            t,
            lang: store.state.lang,
            draft: store.state.draft,
            columns: 2,
            onPatch: function(field, value) {
              store.patch(field, value);
            }
          }));
        }
      };
    }
    function morePanel(ctx) {
      var h = ctx.h;
      var React2 = ctx.React;
      var t = ctx.t || {};
      var store = ctx.store;
      return {
        id: "more",
        kind: "bottom",
        title: t.more || "\u66F4\u591A",
        height: "half",
        render: function(panel) {
          var state = store.state;
          var sorts = [
            { value: "order", label: t.sortOrder || "\u5E93\u987A\u5E8F" },
            { value: "recent", label: t.sortRecent || "\u6700\u8FD1\u521B\u5EFA" },
            { value: "text", label: t.sortText || "\u6309\u6587\u672C" }
          ];
          return [
            h(
              "div",
              { key: "sort", className: "wbdm-panel-sec" },
              choiceRow(h, t.sortTitle || "\u6392\u5E8F", sorts, state.sort || "order", function(next) {
                store.setSort(next);
              })
            ),
            h("div", { key: "rows", className: "wbdm-panel-list" }, [
              h("button", {
                key: "sel",
                type: "button",
                className: "wbdm-panel-row",
                onClick: function() {
                  panel.close();
                  store.enterSelect();
                }
              }, t.selectMode || "\u9009\u62E9\u6A21\u5F0F"),
              h("button", {
                key: "imp",
                type: "button",
                className: "wbdm-panel-row",
                onClick: function() {
                  panel.close();
                  ctx.onImport();
                }
              }, t.importTitle || "\u6279\u91CF\u5BFC\u5165"),
              h("button", {
                key: "ref",
                type: "button",
                className: "wbdm-panel-row",
                onClick: function() {
                  panel.close();
                  store.refresh();
                }
              }, t.refresh || "\u5237\u65B0\u5217\u8868")
            ]),
            h("p", { key: "hint", className: "wbdm-hint-line" }, t.desktopStatus || "")
          ];
        }
      };
    }
    function importPanel(ctx) {
      var h = ctx.h;
      var React2 = ctx.React;
      var t = ctx.t || {};
      var store = ctx.store;
      return {
        id: "import",
        kind: "full",
        hideBase: true,
        title: t.importTitle || "\u6279\u91CF\u5BFC\u5165",
        subtitle: t.importHint || "\u4E00\u884C\u4E00\u6761\uFF0C\u5BFC\u5165\u524D\u4F1A\u5148\u6821\u9A8C",
        render: function(panel) {
          var draft = React2.useState("");
          var text = draft[0];
          var setText = draft[1];
          var busy = React2.useState(false);
          var parsed = store.parseImport(text);
          return [
            h("div", { key: "body", className: "wbdm-import" }, [
              h("textarea", {
                key: "ta",
                className: "wbdm-textarea wbdm-import-area",
                value: text,
                rows: 8,
                placeholder: t.importPlaceholder || "\u4E00\u884C\u4E00\u6761\u5F39\u5E55",
                "aria-label": t.importTitle || "\u6279\u91CF\u5BFC\u5165",
                onChange: function(event) {
                  setText(event.target.value);
                }
              }),
              h(
                "div",
                { key: "sum", className: "wbdm-import-sum" },
                copy.fmt(t.importPreview || "\u53EF\u5BFC\u5165 {n} \u6761", { n: parsed.records.length })
              ),
              parsed.errors.length ? h("ul", { key: "err", className: "wbdm-import-errs", role: "alert" }, parsed.errors.slice(0, 12).map(function(item) {
                return h("li", { key: item.line + item.text }, item.text);
              })) : null,
              !parsed.records.length && !parsed.errors.length ? h(SP.StatePanel, {
                key: "empty",
                h,
                React: React2,
                kind: "empty",
                lang: store.state.lang,
                title: t.importEmpty || "\u8FD8\u6CA1\u6709\u5185\u5BB9",
                description: t.importHint || "\u4E00\u884C\u4E00\u6761\uFF0C\u5BFC\u5165\u524D\u4F1A\u5148\u6821\u9A8C"
              }) : null
            ]),
            h("div", { key: "foot", className: "wbdm-panel-actions" }, [
              h("button", {
                key: "back",
                type: "button",
                className: "wbdm-btn ghost",
                onClick: function() {
                  panel.close();
                }
              }, t.back || "\u8FD4\u56DE"),
              h("button", {
                key: "go",
                type: "button",
                className: "wbdm-btn primary",
                disabled: !parsed.records.length || busy[0] ? true : void 0,
                onClick: function() {
                  busy[1](true);
                  store.commitImport(parsed.records).then(function(ok) {
                    busy[1](false);
                    if (ok) panel.close();
                  });
                }
              }, busy[0] ? t.saving || "\u5BFC\u5165\u4E2D\u2026" : copy.fmt(t.importConfirm || "\u5BFC\u5165 {n} \u6761", { n: parsed.records.length }))
            ])
          ];
        }
      };
    }
    module2.exports = {
      filterPanel,
      stylePanel,
      morePanel,
      importPanel,
      footRow,
      choiceRow
    };
  }
});

// packages/addons/danmaku/client/library/shell.cjs
var require_shell = __commonJS({
  "packages/addons/danmaku/client/library/shell.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var panelHost = require_panel_host();
    var quickMenu = require_quick_menu();
    var SW = require_switch();
    var SB = require_sticky_bar();
    var copy = require_copy();
    var I = require_icons2();
    var storeMod = require_store();
    var parts = require_parts();
    var panels = require_panels();
    var form = require_form();
    var preview = require_preview();
    function densityOf(variant) {
      return variant === "wide" ? "D3" : "D2";
    }
    function LibraryScreen(props) {
      var store = storeMod.useLibrary(React2, { api: props.api, lang: props.lang });
      var state = store.state;
      var t = copy.pick(state.lang);
      var variant = props.variant || "wide";
      var menu = React2.useState(null);
      var previewOf = store.previewOf();
      function openFilter() {
        store.panels.push(panels.filterPanel({ h, React: React2, t, store }));
      }
      function openStyle() {
        store.panels.push(panels.stylePanel({ h, React: React2, t, store }));
      }
      function openImport() {
        store.panels.push(panels.importPanel({ h, React: React2, t, store }));
      }
      function openMore() {
        store.panels.push(panels.morePanel({
          h,
          React: React2,
          t,
          store,
          onImport: openImport
        }));
      }
      function openMenu(row, point) {
        menu[1]({ row, point: point || {} });
      }
      function switchOf(row) {
        if (state.selecting) return null;
        return h(SW.Switch, {
          h,
          checked: row.enabled !== false,
          ariaLabel: (row.enabled !== false ? t.disable : t.enable) || "\u542F\u7528",
          onChange: function() {
            store.toggle(row.id);
          }
        });
      }
      var ctx = {
        h,
        React: React2,
        t,
        store,
        state,
        variant,
        density: densityOf(variant),
        openFilter,
        openStyle,
        openMore,
        openImport,
        openMenu,
        switchOf,
        /** 顶栏：窄档把标题缩短成「弹幕」。 */
        top: function(title) {
          return h(parts.TopBar, {
            h,
            t: title ? Object.assign({}, t, { title }) : t,
            store,
            onFilter: openFilter,
            onMore: openMore
          });
        },
        errBar: function() {
          return h(parts.ErrorBar, { h, t, store });
        },
        list: function(density, pull) {
          return h(parts.ListPane, {
            h,
            React: React2,
            t,
            store,
            density: density || densityOf(variant),
            pull,
            pullDisabled: state.busy,
            errorBar: h(parts.ErrorBar, { h, t, store }),
            onLongPress: openMenu,
            switchOf
          });
        },
        selectionBar: function() {
          return h(parts.SelectBar, { h, t, store });
        },
        send: function(flow) {
          return h(parts.SendBar, { h, t, store, flow });
        },
        preview: function(opts) {
          var options = opts || {};
          return h(preview.PreviewPane, {
            h,
            t,
            style: previewOf.style,
            body: previewOf.body,
            height: options.height,
            foldable: options.foldable,
            open: state.previewOpen,
            onToggle: function() {
              store.togglePreview();
            },
            foldableLabel: t.previewCollapsed
          });
        },
        strip: function(opts) {
          return h(form.StyleStrip, {
            h,
            t,
            lang: state.lang,
            draft: state.draft,
            onPatch: function(field, value) {
              store.patch(field, value);
            },
            speed: Boolean(opts && opts.speed),
            onMore: (opts && opts.more) === false ? null : openStyle
          });
        },
        fields: function(columns) {
          return h(form.MoreFields, {
            h,
            t,
            lang: state.lang,
            draft: state.draft,
            columns,
            onPatch: function(field, value) {
              store.patch(field, value);
            }
          });
        },
        content: function(rows) {
          return h(form.ContentField, {
            h,
            t,
            draft: state.draft,
            rows,
            onPatch: function(field, value) {
              store.patch(field, value);
            }
          });
        },
        offline: function() {
          return h(parts.OfflineNotice, { h, React: React2, t, store });
        },
        toast: function() {
          return h(parts.Toast, { h, store });
        }
      };
      var menuNode = menu[0] ? h(quickMenu.QuickMenu, {
        h,
        React: React2,
        x: menu[0].point && menu[0].point.clientX,
        y: menu[0].point && menu[0].point.clientY,
        label: t.rowTitle || "\u5F39\u5E55\u64CD\u4F5C",
        items: [
          { key: "edit", label: t.edit, icon: function() {
            return I.Icon({ name: "pencil", size: 15 });
          }, onSelect: function() {
            store.select(menu[0].row.id);
          } },
          { key: "copy-text", label: t.copyText, icon: function() {
            return I.Icon({ name: "copy", size: 15 });
          }, onSelect: function() {
            store.copyText(menu[0].row.id);
          } },
          { key: "copy-style", label: t.copyStyle, icon: function() {
            return I.Icon({ name: "check", size: 15 });
          }, onSelect: function() {
            store.copyStyle(menu[0].row.id);
          } },
          { key: "up", label: t.moveUp, icon: function() {
            return I.Icon({ name: "arrow-up", size: 15 });
          }, onSelect: function() {
            store.move(menu[0].row.id, -1);
          } },
          { key: "down", label: t.moveDown, icon: function() {
            return I.Icon({ name: "arrow-down", size: 15 });
          }, onSelect: function() {
            store.move(menu[0].row.id, 1);
          } },
          {
            key: "remove",
            label: t.remove,
            tone: "danger",
            icon: function() {
              return I.Icon({ name: "trash-2", size: 15 });
            },
            confirm: { text: t.confirmRemove },
            onSelect: function() {
              store.remove(menu[0].row.id);
            }
          }
        ],
        onClose: function() {
          menu[1](null);
        }
      }) : null;
      return h("div", { className: "wbdm wbdm-v-" + variant, "data-variant": variant }, [
        h(panelHost.PanelHost, { key: "host", h, React: React2, store: store.panels }, props.layout(ctx)),
        menuNode,
        ctx.toast()
      ]);
    }
    module2.exports = {
      LibraryScreen,
      densityOf,
      spacerStyle: SB.spacerStyle
    };
  }
});

// packages/addons/danmaku/client/library/shells/wide.cjs
var require_wide = __commonJS({
  "packages/addons/danmaku/client/library/shells/wide.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var shell = require_shell();
    function WideLayout(ctx) {
      return h("div", { className: "wbdm-screen wbdm-wide" }, [
        h("div", { key: "head", className: "wbdm-head" }, ctx.top()),
        h("div", { key: "two", className: "wbdm-two" }, [
          h("div", { key: "left", className: "wbdm-col wbdm-col-list" }, ctx.list("D3", false)),
          h("div", { key: "right", className: "wbdm-col wbdm-col-edit" }, [
            h("div", { key: "pv", className: "wbdm-edit-pv" }, ctx.preview({ height: 160, foldable: false })),
            h("div", { key: "form", className: "wbdm-edit" }, [ctx.content(2), ctx.strip()]),
            h("div", { key: "fields", className: "wbdm-edit-fields" }, ctx.fields(2)),
            h(
              "div",
              { key: "bar", className: "wbdm-edit-bar" },
              ctx.state.selecting ? ctx.selectionBar() : ctx.send("inline")
            )
          ])
        ])
      ]);
    }
    function DanmakuLibraryWide2(props) {
      return h(shell.LibraryScreen, Object.assign({}, props, { variant: "wide", layout: WideLayout }));
    }
    module2.exports = DanmakuLibraryWide2;
  }
});

// packages/addons/danmaku/client/library/shells/pad.cjs
var require_pad = __commonJS({
  "packages/addons/danmaku/client/library/shells/pad.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var shell = require_shell();
    function PadLayout(ctx) {
      return h("div", { className: "wbdm-screen wbdm-pad" }, [
        h("div", { key: "head", className: "wbdm-head" }, ctx.top()),
        h("div", { key: "two", className: "wbdm-two" }, [
          h("div", { key: "left", className: "wbdm-col wbdm-col-list" }, ctx.list("D2", true)),
          h("div", { key: "right", className: "wbdm-col wbdm-col-edit" }, [
            h("div", { key: "pv", className: "wbdm-edit-pv" }, ctx.preview({ height: 120, foldable: false })),
            h("div", { key: "form", className: "wbdm-edit" }, [ctx.content(2), ctx.strip({ more: false })]),
            h("div", { key: "fields", className: "wbdm-edit-fields" }, ctx.fields(1)),
            h(
              "div",
              { key: "bar", className: "wbdm-edit-bar" },
              ctx.state.selecting ? ctx.selectionBar() : ctx.send("inline")
            )
          ])
        ])
      ]);
    }
    function DanmakuLibraryPad2(props) {
      return h(shell.LibraryScreen, Object.assign({}, props, { variant: "pad", layout: PadLayout }));
    }
    module2.exports = DanmakuLibraryPad2;
  }
});

// packages/addons/danmaku/client/library/shells/compact.cjs
var require_compact = __commonJS({
  "packages/addons/danmaku/client/library/shells/compact.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var shell = require_shell();
    function CompactLayout(ctx) {
      return h("div", { className: "wbdm-screen wbdm-compact" }, [
        h("div", { key: "head", className: "wbdm-head" }, [
          ctx.top(),
          ctx.offline()
        ]),
        h("div", { key: "pv", className: "wbdm-pv-wrap" }, ctx.preview({ height: 120, foldable: false })),
        h("div", { key: "strip", className: "wbdm-strip-wrap" }, ctx.strip({ speed: true })),
        h("div", { key: "body", className: "wbdm-body" }, ctx.list("D2", true)),
        h(
          "div",
          { key: "bar", className: "wbdm-bar" },
          ctx.state.selecting ? ctx.selectionBar() : ctx.send("fixed")
        )
      ]);
    }
    function DanmakuLibraryCompact2(props) {
      return h(shell.LibraryScreen, Object.assign({}, props, { variant: "compact", layout: CompactLayout }));
    }
    module2.exports = DanmakuLibraryCompact2;
  }
});

// packages/addons/danmaku/client/library/shells/narrow.cjs
var require_narrow = __commonJS({
  "packages/addons/danmaku/client/library/shells/narrow.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var shell = require_shell();
    function NarrowLayout(ctx) {
      var t = ctx.t;
      return h("div", { className: "wbdm-screen wbdm-narrow" }, [
        h("div", { key: "head", className: "wbdm-head" }, [
          ctx.top(t.titleShort),
          ctx.offline()
        ]),
        h("div", { key: "pv", className: "wbdm-pv-wrap" }, ctx.preview({ height: 96, foldable: true })),
        h("div", { key: "strip", className: "wbdm-strip-wrap" }, ctx.strip()),
        h("div", { key: "body", className: "wbdm-body" }, ctx.list("D2", true)),
        h(
          "div",
          { key: "bar", className: "wbdm-bar" },
          ctx.state.selecting ? ctx.selectionBar() : ctx.send("fixed")
        )
      ]);
    }
    function DanmakuLibraryNarrow2(props) {
      return h(shell.LibraryScreen, Object.assign({}, props, { variant: "narrow", layout: NarrowLayout }));
    }
    module2.exports = DanmakuLibraryNarrow2;
  }
});

// packages/addons/danmaku/client/client.src.cjs
var GLYPHS = require_icons2().ICONS;
var React = require("react");
var styles = require_styles();
var overlay = require_mount();
var STYLE_ID = "wbdm-styles";
function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  var style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = styles().join("\n");
  (document.head || document.documentElement).appendChild(style);
}
injectStyles();
if (document.body) overlay.mount();
else document.addEventListener("DOMContentLoaded", function() {
  overlay.mount();
});
var ADDON_ID = "wb-addon-danmaku";
function hasAddon(host) {
  try {
    var list = host.addons || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i] && list[i].id === ADDON_ID) return true;
    }
  } catch (error) {
    return false;
  }
  return false;
}
var DanmakuLibraryWide = require_wide();
var DanmakuLibraryPad = require_pad();
var DanmakuLibraryCompact = require_compact();
var DanmakuLibraryNarrow = require_narrow();
var icons = {
  megaphone: GLYPHS["megaphone"],
  list: GLYPHS["list"],
  settings: GLYPHS["settings"],
  play: GLYPHS["play"]
};
function makeTab(React2) {
  return function tab(name) {
    var Icon2 = icons[name];
    return function TabIcon(props) {
      return React2.createElement(Icon2, props);
    };
  };
}
function definition() {
  var tab = makeTab(React);
  return {
    id: ADDON_ID,
    version: "0.4.18",
    icon: tab("megaphone"),
    views: [
      {
        id: "library",
        icon: tab("list"),
        title: { zh: "\u5F39\u5E55\u5E93", en: "Library" },
        // 兜底 component = 最宽档（未命中 display 时用它，≥900 也是它）。
        component: DanmakuLibraryWide,
        display: [
          { id: "pad", when: { maxWidth: 899 }, component: DanmakuLibraryPad },
          { id: "compact", when: { maxWidth: 759 }, component: DanmakuLibraryCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: DanmakuLibraryNarrow }
        ]
      }
    ]
  };
}
var tries = 0;
function boot() {
  var host = window.__WB_HOST__;
  if (!host || typeof host.registerAddon !== "function") {
    if (tries < 120) {
      tries += 1;
      window.setTimeout(boot, 150);
    }
    return;
  }
  if (hasAddon(host)) return;
  host.registerAddon(definition());
  [300, 900, 1800, 3600].forEach(function(delay) {
    window.setTimeout(function() {
      var h = window.__WB_HOST__;
      if (h && typeof h.registerAddon === "function" && !hasAddon(h)) h.registerAddon(definition());
    }, delay);
  });
}
boot();
module.exports = { name: "dsh-workbench-danmaku", inject: [], apply: function() {
} };
    return module.exports;
  },
});
