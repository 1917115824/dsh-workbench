// 由 scripts/build/build-addon-clients.mjs 生成；请修改对应 client/client.src.cjs 后重新构建。
window.__ModuleLoader__ = window.__ModuleLoader__ || { modules: {}, load: function (m) { this.modules[m.id] = m.factory; } };
window.__ModuleLoader__.load({
  id: "dsh-workbench-devtools",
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/braces.mjs
var braces_exports = {};
__export(braces_exports, {
  __iconData: () => __iconData,
  default: () => Braces
});
var __iconData, Braces;
var init_braces = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/braces.mjs"() {
    init_createLucideIcon();
    __iconData = {
      name: "braces",
      size: 24,
      node: [
        [
          "path",
          { d: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1", key: "ezmyqa" }
        ],
        [
          "path",
          {
            d: "M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
            key: "e1hn23"
          }
        ]
      ],
      aliases: ["curly-braces"]
    };
    __iconData.node;
    Braces = createLucideIcon(__iconData);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/binary.mjs
var binary_exports = {};
__export(binary_exports, {
  __iconData: () => __iconData2,
  default: () => Binary
});
var __iconData2, Binary;
var init_binary = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/binary.mjs"() {
    init_createLucideIcon();
    __iconData2 = {
      name: "binary",
      size: 24,
      node: [
        ["rect", { x: "14", y: "14", width: "4", height: "6", rx: "2", key: "p02svl" }],
        ["rect", { x: "6", y: "4", width: "4", height: "6", rx: "2", key: "xm4xkj" }],
        ["path", { d: "M6 20h4", key: "1i6q5t" }],
        ["path", { d: "M14 10h4", key: "ru81e7" }],
        ["path", { d: "M6 14h2v6", key: "16z9wg" }],
        ["path", { d: "M14 4h2v6", key: "1idq9u" }]
      ]
    };
    __iconData2.node;
    Binary = createLucideIcon(__iconData2);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
var clock_exports = {};
__export(clock_exports, {
  __iconData: () => __iconData3,
  default: () => Clock
});
var __iconData3, Clock;
var init_clock = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs"() {
    init_createLucideIcon();
    __iconData3 = {
      name: "clock",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
      ]
    };
    __iconData3.node;
    Clock = createLucideIcon(__iconData3);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eraser.mjs
var eraser_exports = {};
__export(eraser_exports, {
  __iconData: () => __iconData4,
  default: () => Eraser
});
var __iconData4, Eraser;
var init_eraser = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eraser.mjs"() {
    init_createLucideIcon();
    __iconData4 = {
      name: "eraser",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21",
            key: "g5wo59"
          }
        ],
        ["path", { d: "m5.082 11.09 8.828 8.828", key: "1wx5vj" }]
      ]
    };
    __iconData4.node;
    Eraser = createLucideIcon(__iconData4);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs
var copy_exports = {};
__export(copy_exports, {
  __iconData: () => __iconData5,
  default: () => Copy
});
var __iconData5, Copy;
var init_copy = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs"() {
    init_createLucideIcon();
    __iconData5 = {
      name: "copy",
      size: 24,
      node: [
        ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
        ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
      ]
    };
    __iconData5.node;
    Copy = createLucideIcon(__iconData5);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/download.mjs
var download_exports = {};
__export(download_exports, {
  __iconData: () => __iconData7,
  default: () => Download
});
var __iconData7, Download;
var init_download = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/download.mjs"() {
    init_createLucideIcon();
    __iconData7 = {
      name: "download",
      size: 24,
      node: [
        ["path", { d: "M12 15V3", key: "m9g1x1" }],
        ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
        ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
      ]
    };
    __iconData7.node;
    Download = createLucideIcon(__iconData7);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/upload.mjs
var upload_exports = {};
__export(upload_exports, {
  __iconData: () => __iconData8,
  default: () => Upload
});
var __iconData8, Upload;
var init_upload = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/upload.mjs"() {
    init_createLucideIcon();
    __iconData8 = {
      name: "upload",
      size: 24,
      node: [
        ["path", { d: "M12 3v12", key: "1x0j5s" }],
        ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
        ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
      ]
    };
    __iconData8.node;
    Upload = createLucideIcon(__iconData8);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/minimize-2.mjs
var minimize_2_exports = {};
__export(minimize_2_exports, {
  __iconData: () => __iconData9,
  default: () => Minimize2
});
var __iconData9, Minimize2;
var init_minimize_2 = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/minimize-2.mjs"() {
    init_createLucideIcon();
    __iconData9 = {
      name: "minimize-2",
      size: 24,
      node: [
        ["path", { d: "m14 10 7-7", key: "oa77jy" }],
        ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
        ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
        ["path", { d: "M4 14h6v6", key: "rmj7iw" }]
      ]
    };
    __iconData9.node;
    Minimize2 = createLucideIcon(__iconData9);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/text-quote.mjs
var text_quote_exports = {};
__export(text_quote_exports, {
  __iconData: () => __iconData10,
  default: () => TextQuote
});
var __iconData10, TextQuote;
var init_text_quote = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/text-quote.mjs"() {
    init_createLucideIcon();
    __iconData10 = {
      name: "text-quote",
      size: 24,
      node: [
        ["path", { d: "M17 5H3", key: "1cn7zz" }],
        ["path", { d: "M21 12H8", key: "scolzb" }],
        ["path", { d: "M21 19H8", key: "13qgcb" }],
        ["path", { d: "M3 12v7", key: "1ri8j3" }]
      ]
    };
    __iconData10.node;
    TextQuote = createLucideIcon(__iconData10);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/quote.mjs
var quote_exports = {};
__export(quote_exports, {
  __iconData: () => __iconData11,
  default: () => Quote
});
var __iconData11, Quote;
var init_quote = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/quote.mjs"() {
    init_createLucideIcon();
    __iconData11 = {
      name: "quote",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
            key: "rib7q0"
          }
        ],
        [
          "path",
          {
            d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
            key: "1ymkrd"
          }
        ]
      ]
    };
    __iconData11.node;
    Quote = createLucideIcon(__iconData11);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
var layers_exports = {};
__export(layers_exports, {
  __iconData: () => __iconData12,
  default: () => Layers
});
var __iconData12, Layers;
var init_layers = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs"() {
    init_createLucideIcon();
    __iconData12 = {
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
    __iconData12.node;
    Layers = createLucideIcon(__iconData12);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/undo-2.mjs
var undo_2_exports = {};
__export(undo_2_exports, {
  __iconData: () => __iconData13,
  default: () => Undo2
});
var __iconData13, Undo2;
var init_undo_2 = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/undo-2.mjs"() {
    init_createLucideIcon();
    __iconData13 = {
      name: "undo-2",
      size: 24,
      node: [
        ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
        ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
      ]
    };
    __iconData13.node;
    Undo2 = createLucideIcon(__iconData13);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/redo-2.mjs
var redo_2_exports = {};
__export(redo_2_exports, {
  __iconData: () => __iconData14,
  default: () => Redo2
});
var __iconData14, Redo2;
var init_redo_2 = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/redo-2.mjs"() {
    init_createLucideIcon();
    __iconData14 = {
      name: "redo-2",
      size: 24,
      node: [
        ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
        ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
      ]
    };
    __iconData14.node;
    Redo2 = createLucideIcon(__iconData14);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
var search_exports = {};
__export(search_exports, {
  __iconData: () => __iconData15,
  default: () => Search
});
var __iconData15, Search;
var init_search = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs"() {
    init_createLucideIcon();
    __iconData15 = {
      name: "search",
      size: 24,
      node: [
        ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
        ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
      ]
    };
    __iconData15.node;
    Search = createLucideIcon(__iconData15);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
var rotate_ccw_exports = {};
__export(rotate_ccw_exports, {
  __iconData: () => __iconData16,
  default: () => RotateCcw
});
var __iconData16, RotateCcw;
var init_rotate_ccw = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs"() {
    init_createLucideIcon();
    __iconData16 = {
      name: "rotate-ccw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
        ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
      ]
    };
    __iconData16.node;
    RotateCcw = createLucideIcon(__iconData16);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData17, Trash;
var init_trash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs"() {
    init_createLucideIcon();
    __iconData17 = {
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
    __iconData17.node;
    Trash = createLucideIcon(__iconData17);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
var __iconData18, TriangleExclamationPoint;
var init_triangle_exclamation_point = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs"() {
    init_createLucideIcon();
    __iconData18 = {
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
    __iconData18.node;
    TriangleExclamationPoint = createLucideIcon(__iconData18);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
var info_exports = {};
__export(info_exports, {
  __iconData: () => __iconData19,
  default: () => Info
});
var __iconData19, Info;
var init_info = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs"() {
    init_createLucideIcon();
    __iconData19 = {
      name: "info",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 16v-4", key: "1dtifu" }],
        ["path", { d: "M12 8h.01", key: "e9boi3" }]
      ]
    };
    __iconData19.node;
    Info = createLucideIcon(__iconData19);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list-indent-increase.mjs
var __iconData20, ListIndentIncrease;
var init_list_indent_increase = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list-indent-increase.mjs"() {
    init_createLucideIcon();
    __iconData20 = {
      name: "list-indent-increase",
      size: 24,
      node: [
        ["path", { d: "M21 5H11", key: "us1j55" }],
        ["path", { d: "M21 12H11", key: "wd7e0v" }],
        ["path", { d: "M21 19H11", key: "saa85w" }],
        ["path", { d: "m3 8 4 4-4 4", key: "1a3j6y" }]
      ],
      aliases: ["indent", "indent-increase"]
    };
    __iconData20.node;
    ListIndentIncrease = createLucideIcon(__iconData20);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/indent-increase.mjs
var indent_increase_exports = {};
__export(indent_increase_exports, {
  default: () => ListIndentIncrease
});
var init_indent_increase = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/indent-increase.mjs"() {
    init_list_indent_increase();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wand-sparkles.mjs
var wand_sparkles_exports = {};
__export(wand_sparkles_exports, {
  __iconData: () => __iconData21,
  default: () => WandSparkles
});
var __iconData21, WandSparkles;
var init_wand_sparkles = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wand-sparkles.mjs"() {
    init_createLucideIcon();
    __iconData21 = {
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
    __iconData21.node;
    WandSparkles = createLucideIcon(__iconData21);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right-left.mjs
var arrow_right_left_exports = {};
__export(arrow_right_left_exports, {
  __iconData: () => __iconData22,
  default: () => ArrowRightLeft
});
var __iconData22, ArrowRightLeft;
var init_arrow_right_left = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right-left.mjs"() {
    init_createLucideIcon();
    __iconData22 = {
      name: "arrow-right-left",
      size: 24,
      node: [
        ["path", { d: "m16 3 4 4-4 4", key: "1x1c3m" }],
        ["path", { d: "M20 7H4", key: "zbl0bi" }],
        ["path", { d: "m8 21-4-4 4-4", key: "h9nckh" }],
        ["path", { d: "M4 17h16", key: "g4d7ey" }]
      ]
    };
    __iconData22.node;
    ArrowRightLeft = createLucideIcon(__iconData22);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-braces.mjs
var __iconData23, FileBraces;
var init_file_braces = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-braces.mjs"() {
    init_createLucideIcon();
    __iconData23 = {
      name: "file-braces",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
            key: "1oefj6"
          }
        ],
        ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
        [
          "path",
          { d: "M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1", key: "1oajmo" }
        ],
        [
          "path",
          { d: "M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1", key: "mpwhp6" }
        ]
      ],
      aliases: ["file-json"]
    };
    __iconData23.node;
    FileBraces = createLucideIcon(__iconData23);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-json.mjs
var file_json_exports = {};
__export(file_json_exports, {
  default: () => FileBraces
});
var init_file_json = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-json.mjs"() {
    init_file_braces();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-down.mjs
var file_down_exports = {};
__export(file_down_exports, {
  __iconData: () => __iconData24,
  default: () => FileDown
});
var __iconData24, FileDown;
var init_file_down = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-down.mjs"() {
    init_createLucideIcon();
    __iconData24 = {
      name: "file-down",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
            key: "1oefj6"
          }
        ],
        ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
        ["path", { d: "M12 18v-6", key: "17g6i2" }],
        ["path", { d: "m9 15 3 3 3-3", key: "1npd3o" }]
      ]
    };
    __iconData24.node;
    FileDown = createLucideIcon(__iconData24);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/code.mjs
var code_exports = {};
__export(code_exports, {
  __iconData: () => __iconData25,
  default: () => Code
});
var __iconData25, Code;
var init_code = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/code.mjs"() {
    init_createLucideIcon();
    __iconData25 = {
      name: "code",
      size: 24,
      node: [
        ["path", { d: "m16 18 6-6-6-6", key: "eg8j8" }],
        ["path", { d: "m8 6-6 6 6 6", key: "ppft3o" }]
      ]
    };
    __iconData25.node;
    Code = createLucideIcon(__iconData25);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/hash.mjs
var hash_exports = {};
__export(hash_exports, {
  __iconData: () => __iconData26,
  default: () => Hash
});
var __iconData26, Hash;
var init_hash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/hash.mjs"() {
    init_createLucideIcon();
    __iconData26 = {
      name: "hash",
      size: 24,
      node: [
        ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
        ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
        ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
        ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
      ]
    };
    __iconData26.node;
    Hash = createLucideIcon(__iconData26);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
var chevron_left_exports = {};
__export(chevron_left_exports, {
  __iconData: () => __iconData27,
  default: () => ChevronLeft
});
var __iconData27, ChevronLeft;
var init_chevron_left = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs"() {
    init_createLucideIcon();
    __iconData27 = {
      name: "chevron-left",
      size: 24,
      node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
    };
    __iconData27.node;
    ChevronLeft = createLucideIcon(__iconData27);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs
var ellipsis_exports = {};
__export(ellipsis_exports, {
  __iconData: () => __iconData28,
  default: () => Ellipsis
});
var __iconData28, Ellipsis;
var init_ellipsis = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs"() {
    init_createLucideIcon();
    __iconData28 = {
      name: "ellipsis",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
        ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
        ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
      ],
      aliases: ["more-horizontal"]
    };
    __iconData28.node;
    Ellipsis = createLucideIcon(__iconData28);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
var play_exports = {};
__export(play_exports, {
  __iconData: () => __iconData29,
  default: () => Play
});
var __iconData29, Play;
var init_play = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs"() {
    init_createLucideIcon();
    __iconData29 = {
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
    __iconData29.node;
    Play = createLucideIcon(__iconData29);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs
var list_exports = {};
__export(list_exports, {
  __iconData: () => __iconData30,
  default: () => List
});
var __iconData30, List;
var init_list = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs"() {
    init_createLucideIcon();
    __iconData30 = {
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
    __iconData30.node;
    List = createLucideIcon(__iconData30);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/dice-5.mjs
var dice_5_exports = {};
__export(dice_5_exports, {
  __iconData: () => __iconData31,
  default: () => Dice5
});
var __iconData31, Dice5;
var init_dice_5 = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/dice-5.mjs"() {
    init_createLucideIcon();
    __iconData31 = {
      name: "dice-5",
      size: 24,
      node: [
        ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
        ["path", { d: "M16 8h.01", key: "cr5u4v" }],
        ["path", { d: "M8 8h.01", key: "1e4136" }],
        ["path", { d: "M8 16h.01", key: "18s6g9" }],
        ["path", { d: "M16 16h.01", key: "1f9h7w" }],
        ["path", { d: "M12 12h.01", key: "1mp3jc" }]
      ]
    };
    __iconData31.node;
    Dice5 = createLucideIcon(__iconData31);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/table.mjs
var table_exports = {};
__export(table_exports, {
  __iconData: () => __iconData32,
  default: () => Table
});
var __iconData32, Table;
var init_table = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/table.mjs"() {
    init_createLucideIcon();
    __iconData32 = {
      name: "table",
      size: 24,
      node: [
        ["path", { d: "M12 3v18", key: "108xh3" }],
        ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
        ["path", { d: "M3 9h18", key: "1pudct" }],
        ["path", { d: "M3 15h18", key: "5xshup" }]
      ]
    };
    __iconData32.node;
    Table = createLucideIcon(__iconData32);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
var file_text_exports = {};
__export(file_text_exports, {
  __iconData: () => __iconData33,
  default: () => FileText
});
var __iconData33, FileText;
var init_file_text = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs"() {
    init_createLucideIcon();
    __iconData33 = {
      name: "file-text",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
            key: "1oefj6"
          }
        ],
        ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
        ["path", { d: "M10 9H8", key: "b1mrlr" }],
        ["path", { d: "M16 13H8", key: "t4e002" }],
        ["path", { d: "M16 17H8", key: "z1uh3a" }]
      ]
    };
    __iconData33.node;
    FileText = createLucideIcon(__iconData33);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/table-2.mjs
var table_2_exports = {};
__export(table_2_exports, {
  __iconData: () => __iconData34,
  default: () => Table2
});
var __iconData34, Table2;
var init_table_2 = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/table-2.mjs"() {
    init_createLucideIcon();
    __iconData34 = {
      name: "table-2",
      size: 24,
      node: [
        ["path", { d: "M3 9h18", key: "1pudct" }],
        ["path", { d: "M9 3v18", key: "fh3hqa" }],
        ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]
      ]
    };
    __iconData34.node;
    Table2 = createLucideIcon(__iconData34);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs
var lock_exports = {};
__export(lock_exports, {
  __iconData: () => __iconData35,
  default: () => Lock
});
var __iconData35, Lock;
var init_lock = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs"() {
    init_createLucideIcon();
    __iconData35 = {
      name: "lock",
      size: 24,
      node: [
        ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
        ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
      ]
    };
    __iconData35.node;
    Lock = createLucideIcon(__iconData35);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key-round.mjs
var key_round_exports = {};
__export(key_round_exports, {
  __iconData: () => __iconData36,
  default: () => KeyRound
});
var __iconData36, KeyRound;
var init_key_round = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key-round.mjs"() {
    init_createLucideIcon();
    __iconData36 = {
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
    __iconData36.node;
    KeyRound = createLucideIcon(__iconData36);
  }
});

// packages/addons/devtools/client/ui/icons.cjs
var require_icons2 = __commonJS({
  "packages/addons/devtools/client/ui/icons.cjs"(exports2, module2) {
    "use strict";
    var icons = require_icons();
    var set = icons.create(
      "wbdt",
      {
        braces: (init_braces(), __toCommonJS(braces_exports)).default,
        binary: (init_binary(), __toCommonJS(binary_exports)).default,
        clock: (init_clock(), __toCommonJS(clock_exports)).default,
        eraser: (init_eraser(), __toCommonJS(eraser_exports)).default,
        copy: (init_copy(), __toCommonJS(copy_exports)).default,
        check: (init_check(), __toCommonJS(check_exports)).default,
        download: (init_download(), __toCommonJS(download_exports)).default,
        upload: (init_upload(), __toCommonJS(upload_exports)).default,
        "minimize-2": (init_minimize_2(), __toCommonJS(minimize_2_exports)).default,
        "text-quote": (init_text_quote(), __toCommonJS(text_quote_exports)).default,
        quote: (init_quote(), __toCommonJS(quote_exports)).default,
        layers: (init_layers(), __toCommonJS(layers_exports)).default,
        "undo-2": (init_undo_2(), __toCommonJS(undo_2_exports)).default,
        "redo-2": (init_redo_2(), __toCommonJS(redo_2_exports)).default,
        search: (init_search(), __toCommonJS(search_exports)).default,
        "rotate-ccw": (init_rotate_ccw(), __toCommonJS(rotate_ccw_exports)).default,
        trash: (init_trash_2(), __toCommonJS(trash_2_exports)).default,
        alert: (init_triangle_alert(), __toCommonJS(triangle_alert_exports)).default,
        info: (init_info(), __toCommonJS(info_exports)).default,
        indent: (init_indent_increase(), __toCommonJS(indent_increase_exports)).default,
        wand: (init_wand_sparkles(), __toCommonJS(wand_sparkles_exports)).default,
        "arrow-right-left": (init_arrow_right_left(), __toCommonJS(arrow_right_left_exports)).default,
        file: (init_file_json(), __toCommonJS(file_json_exports)).default,
        "file-down": (init_file_down(), __toCommonJS(file_down_exports)).default,
        code: (init_code(), __toCommonJS(code_exports)).default,
        hash: (init_hash(), __toCommonJS(hash_exports)).default,
        "chevron-left": (init_chevron_left(), __toCommonJS(chevron_left_exports)).default,
        "more-horizontal": (init_ellipsis(), __toCommonJS(ellipsis_exports)).default,
        play: (init_play(), __toCommonJS(play_exports)).default,
        list: (init_list(), __toCommonJS(list_exports)).default,
        dice: (init_dice_5(), __toCommonJS(dice_5_exports)).default,
        table: (init_table(), __toCommonJS(table_exports)).default,
        "file-text": (init_file_text(), __toCommonJS(file_text_exports)).default,
        "table-2": (init_table_2(), __toCommonJS(table_2_exports)).default,
        lock: (init_lock(), __toCommonJS(lock_exports)).default,
        key: (init_key_round(), __toCommonJS(key_round_exports)).default
      },
      { fallback: "braces", classNameAppend: true, tabIcon: true }
    );
    module2.exports = set;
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

// packages/addons/devtools/client/ui/styles.cjs
var require_styles = __commonJS({
  "packages/addons/devtools/client/ui/styles.cjs"(exports2, module2) {
    "use strict";
    var baseStyles = require_client_base_styles();
    var shared = require_client_common()("wbdt");
    var PREFIX = "wbdt";
    var MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
    module2.exports = baseStyles(PREFIX).concat([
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
      ".wbdt-main{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0}",
      ".wbdt-unit > *{flex:1 1 auto;min-height:0}",
      ".wbdt-main-head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;padding:10px 16px;border-bottom:1px solid var(--wb-line)}",
      ".wbdt-main-title{font-size:14px;font-weight:650;margin:0}",
      ".wbdt-main-desc{font-size:11px;color:var(--wb-muted)}",
      ".wbdt-units{position:relative;flex:1;min-height:0}",
      ".wbdt-unit{position:absolute;inset:0;display:flex;flex-direction:column;min-height:0;padding:10px 14px 14px;gap:8px}",
      ".wbdt-unit[hidden]{display:none}",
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
      ".wbdt-delim-input:focus-visible{border-color:var(--wb-accent)}"
    ].concat(shared.numberFieldStyles || []).concat(shared.switchStyles || []).concat(require_card_list().styles).concat(require_state_panel().styles).concat(require_sticky_bar().styles));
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

// packages/addons/devtools/client/ui/common.cjs
var require_common = __commonJS({
  "packages/addons/devtools/client/ui/common.cjs"(exports2, module2) {
    "use strict";
    module2.exports = require_client_common()("wbdt");
  }
});

// packages/addons/devtools/client/ui/session.cjs
var require_session = __commonJS({
  "packages/addons/devtools/client/ui/session.cjs"(exports2, module2) {
    "use strict";
    var STATE = {
      toolId: null,
      query: "",
      // 键 → 值：参数草稿、执行结果、执行中标记与错误文案，键形如 "bcrypt.text"。
      values: /* @__PURE__ */ Object.create(null),
      // 工具 id → 该工具注册的执行函数（单元渲染时写入，底条按钮调用）。
      runners: /* @__PURE__ */ Object.create(null),
      // 工具 id → 最近一次访问时间戳，用来决定哪些单元的实例要常驻。
      visited: /* @__PURE__ */ Object.create(null),
      // 工具 id → 执行状态 { state, title, description } ，null 表示无状态。
      statuses: /* @__PURE__ */ Object.create(null)
    };
    var listeners = [];
    function snapshot() {
      return STATE;
    }
    function notify() {
      listeners.slice().forEach(function(fn) {
        if (typeof fn === "function") fn();
      });
    }
    function subscribe(fn) {
      listeners.push(fn);
      return function() {
        var index = listeners.indexOf(fn);
        if (index >= 0) listeners.splice(index, 1);
      };
    }
    function set(patch) {
      if (!patch) return STATE;
      Object.keys(patch).forEach(function(key) {
        STATE[key] = patch[key];
      });
      notify();
      return STATE;
    }
    function read(key, initial) {
      return key in STATE.values ? STATE.values[key] : initial;
    }
    function write(key, value) {
      STATE.values[key] = value;
      return value;
    }
    function select(id) {
      if (!id) return;
      STATE.toolId = id;
      STATE.visited[id] = Date.now();
      notify();
    }
    function back() {
      STATE.toolId = null;
      notify();
    }
    function setQuery(query) {
      STATE.query = String(query || "");
      notify();
    }
    function setRunner(id, run, label) {
      STATE.runners[id] = { run, label };
    }
    function runnerOf(id) {
      return STATE.runners[id] || null;
    }
    function runTool(id) {
      var runner = STATE.runners[id];
      if (!runner || typeof runner.run !== "function") return false;
      runner.run();
      return true;
    }
    function setStatus(id, status) {
      STATE.statuses[id] = status || null;
      notify();
    }
    function statusOf(id) {
      return STATE.statuses[id] || null;
    }
    function useStored(React2, key, initial) {
      var pair = React2.useState(read(key, initial));
      var value = pair[0];
      var setValue = pair[1];
      if (!(key in STATE.values)) write(key, value);
      React2.useEffect(function() {
        return subscribe(function() {
          var next = read(key, value);
          if (next !== value) setValue(next);
        });
      }, [key]);
      return [
        value,
        function(next) {
          var resolved = typeof next === "function" ? next(read(key, value)) : next;
          write(key, resolved);
          setValue(resolved);
          notify();
        }
      ];
    }
    function useSession(React2) {
      var tick = React2.useState(0);
      var bump = tick[1];
      React2.useEffect(function() {
        return subscribe(function() {
          bump(function(value) {
            return value + 1;
          });
        });
      }, []);
      return STATE;
    }
    module2.exports = {
      snapshot,
      subscribe,
      set,
      read,
      write,
      select,
      back,
      setQuery,
      setRunner,
      runnerOf,
      runTool,
      setStatus,
      statusOf,
      useStored,
      useSession
    };
  }
});

// packages/addons/devtools/client/ui/i18n.cjs
var require_i18n = __commonJS({
  "packages/addons/devtools/client/ui/i18n.cjs"(exports2, module2) {
    "use strict";
    var ZH = {
      addonTitle: "\u5F00\u53D1\u8005\u5DE5\u5177",
      addonSub: "\u672C\u5730\u7EAF\u524D\u7AEF\u5C0F\u5DE5\u5177\uFF0C\u4E0D\u4E0A\u4F20\u3001\u4E0D\u4FDD\u5B58\u3001\u65E0\u5386\u53F2",
      search: "\u641C\u7D22\u5DE5\u5177",
      noMatch: "\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u5177",
      groupJson: "\u6570\u636E\u683C\u5F0F",
      groupEnc: "\u7F16\u7801\u8F6C\u6362",
      groupTime: "\u65F6\u95F4",
      groupCrypto: "\u52A0\u5BC6\u5DE5\u5177",
      unitHash: "\u54C8\u5E0C / HMAC",
      unitHashDesc: "\u4E00\u6B21\u7B97\u51FA MD5\u3001SHA\u3001SHA3\u3001RIPEMD160 \u516B\u79CD\u6458\u8981\uFF0C\u652F\u6301 HMAC",
      hashModeHash: "\u6458\u8981",
      hashModeHmac: "HMAC",
      hashInput: "\u8F93\u5165\u6587\u672C",
      hashInputPlaceholder: "\u8F93\u5165\u8981\u8BA1\u7B97\u6458\u8981\u7684\u6587\u672C\u2026",
      hashKey: "\u5BC6\u94A5",
      hashKeyPlaceholder: "HMAC \u5BC6\u94A5\uFF08\u6309 UTF-8 \u6587\u672C\u5904\u7406\uFF09",
      hashEncoding: "\u8F93\u51FA\u7F16\u7801",
      hashEmpty: "\u8F93\u5165\u5185\u5BB9\u540E\u8FD9\u91CC\u663E\u793A\u516B\u79CD\u6458\u8981",
      hashNote: "SHA3 \u6309\u539F\u7AD9\u53E3\u5F84\u4E3A Keccak-512\uFF0C\u4E0E\u6807\u51C6 SHA3-512 \u586B\u5145\u4E0D\u540C",
      unitAes: "AES / DES \u52A0\u89E3\u5BC6",
      unitAesDesc: "CryptoJS \u53E3\u5F84\u7684\u5E26\u76D0 AES \u4E0E 3DES \u52A0\u89E3\u5BC6",
      aesMode: "\u52A0\u89E3\u5BC6\u6A21\u5F0F",
      aesEncrypt: "\u52A0\u5BC6",
      aesDecrypt: "\u89E3\u5BC6",
      aesPassword: "\u53E3\u4EE4",
      aesPasswordPlaceholder: "\u8F93\u5165\u53E3\u4EE4\uFF08\u4E0D\u4FDD\u5B58\u3001\u4E0D\u4E0A\u4F20\uFF09",
      aesInput: "\u660E\u6587",
      aesCipher: "\u5BC6\u6587\uFF08Base64\uFF09",
      aesResult: "\u89E3\u5BC6\u7ED3\u679C",
      aesPlaceholder: "\u8F93\u5165\u8981\u52A0\u5BC6\u7684\u6587\u672C\u2026",
      aesCipherPlaceholder: "\u7C98\u8D34 Base64 \u5BC6\u6587\u2026",
      aesEmpty: "\u7ED3\u679C\u4F1A\u663E\u793A\u5728\u8FD9\u91CC",
      aesBad: "\u89E3\u5BC6\u5931\u8D25\uFF1A\u53E3\u4EE4\u6216\u5BC6\u6587\u4E0D\u5339\u914D",
      aesNote: "\u4E0E CryptoJS / openssl enc -md md5 \u7684\u5E26\u76D0\u683C\u5F0F\u4E92\u901A\uFF0C\u968F\u673A salt \u968F\u5BC6\u6587\u4FDD\u5B58",
      unitRsa: "RSA \u5BC6\u94A5\u5BF9",
      unitRsaDesc: "\u672C\u5730\u751F\u6210 RSA \u516C\u79C1\u94A5 PEM\uFF0C\u4E0D\u505A\u52A0\u89E3\u5BC6",
      rsaBits: "\u4F4D\u6570",
      rsaGenerate: "\u751F\u6210\u5BC6\u94A5\u5BF9",
      rsaBusy: "\u751F\u6210\u4E2D\u2026",
      rsaPublic: "\u516C\u94A5\uFF08PUBLIC KEY\uFF09",
      rsaPrivate: "\u79C1\u94A5\uFF08RSA PRIVATE KEY\uFF09",
      rsaEmpty: "\u70B9\u51FB\u300C\u751F\u6210\u5BC6\u94A5\u5BF9\u300D\u540E\u663E\u793A",
      rsaFail: "\u751F\u6210\u5931\u8D25\uFF1A\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BE5\u4F4D\u6570",
      rsaDone: "\u5DF2\u751F\u6210\uFF0C\u7528\u65F6 %s ms",
      rsaNote: "\u79C1\u94A5\u4E3A PKCS#1 \u683C\u5F0F\uFF08BEGIN RSA PRIVATE KEY\uFF09\uFF0C\u516C\u94A5\u4E3A SPKI\uFF1B\u751F\u6210\u8FC7\u7A0B\u4E0D\u8054\u7F51",
      unitBcrypt: "bcrypt \u54C8\u5E0C",
      unitBcryptDesc: "\u751F\u6210 bcrypt \u54C8\u5E0C\u5E76\u6821\u9A8C\u539F\u6587\u662F\u5426\u5339\u914D",
      bcCost: "cost",
      bcGenerate: "\u751F\u6210\u54C8\u5E0C",
      bcBusy: "\u8BA1\u7B97\u4E2D\u2026",
      bcInput: "\u660E\u6587",
      bcInputPlaceholder: "\u8F93\u5165\u8981\u54C8\u5E0C\u7684\u53E3\u4EE4\u6216\u6587\u672C",
      bcHash: "bcrypt \u54C8\u5E0C",
      bcEmpty: "\u7ED3\u679C\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC",
      bcCheck: "\u6821\u9A8C",
      bcCheckText: "\u5F85\u6821\u9A8C\u660E\u6587",
      bcCheckHash: "\u5F85\u6821\u9A8C\u54C8\u5E0C",
      bcMatch: "\u6821\u9A8C\u901A\u8FC7\uFF1A\u54C8\u5E0C\u4E0E\u660E\u6587\u5339\u914D",
      bcNoMatch: "\u6821\u9A8C\u5931\u8D25\uFF1A\u54C8\u5E0C\u4E0E\u660E\u6587\u4E0D\u5339\u914D",
      bcFail: "\u54C8\u5E0C\u8BA1\u7B97\u5931\u8D25",
      bcNote: "bcrypt \u53EA\u7528\u524D 72 \u5B57\u8282\uFF0C\u8D85\u957F\u53E3\u4EE4\u4F1A\u88AB\u622A\u65AD\uFF1Bcost \u8D8A\u5927\u8D8A\u6162\uFF0C\u9ED8\u8BA4 10\u3002",
      unitPwd: "\u5BC6\u7801\u751F\u6210\u5668",
      unitPwdDesc: "\u6309\u5B57\u7B26\u96C6\u4E0E\u957F\u5EA6\u751F\u6210\u968F\u673A\u5BC6\u7801\uFF0C\u5E76\u7ED9\u51FA\u71B5\u4E0E\u5F3A\u5EA6",
      pwdLength: "\u957F\u5EA6",
      pwdLower: "\u5C0F\u5199\u5B57\u6BCD",
      pwdUpper: "\u5927\u5199\u5B57\u6BCD",
      pwdDigits: "\u6570\u5B57",
      pwdSymbols: "\u7B26\u53F7",
      pwdGenerate: "\u91CD\u65B0\u751F\u6210",
      pwdEmpty: "\u70B9\u51FB\u300C\u91CD\u65B0\u751F\u6210\u300D\u751F\u6210\u5BC6\u7801",
      pwdWeak: "\u5F31",
      pwdMedium: "\u4E2D",
      pwdStrong: "\u5F3A",
      pwdEntropy: "\u7EA6 %s bit \u71B5",
      pwdAlphabet: "\u5B57\u7B26\u96C6 %s \u4E2A",
      pwdNote: "\u4F7F\u7528 crypto.getRandomValues \u751F\u6210\uFF0C\u7ED3\u679C\u4E0D\u4E0A\u4F20\u3001\u4E0D\u4FDD\u5B58\uFF1B\u5173\u95ED\u6700\u540E\u4E00\u4E2A\u5B57\u7B26\u96C6\u65F6\u4F1A\u4FDD\u7559\u81F3\u5C11\u4E00\u4E2A\u3002",
      csvHeader: "\u9996\u884C\u4E3A\u5B57\u6BB5\u540D",
      csvEmpty: "\u6CA1\u6709\u53EF\u8F6C\u6362\u7684\u6570\u636E",
      csvNeedArray: "\u9700\u8981\u4E00\u4E2A\u5BF9\u8C61\u6216\u5BF9\u8C61\u6570\u7EC4",
      csvNeedObjects: "\u6570\u7EC4\u91CC\u6BCF\u4E00\u9879\u90FD\u5FC5\u987B\u662F\u5BF9\u8C61",
      csvNoDelimiter: "\u5206\u9694\u7B26\u4E0D\u80FD\u4E3A\u7A7A",
      txtDelimiter: "\u5206\u9694\u7B26",
      txtComma: "\u9017\u53F7 ,",
      txtTab: "\u5236\u8868\u7B26 Tab",
      txtPipe: "\u7AD6\u7EBF |",
      txtSemicolon: "\u5206\u53F7 ;",
      txtCustom: "\u81EA\u5B9A\u4E49",
      txtCustomPlaceholder: "\u6700\u591A 3 \u4E2A\u5B57\u7B26",
      placeholderUnit: "\u8BE5\u5DE5\u5177\u8FD8\u5728\u5F00\u53D1\u4E2D",
      copy: "\u590D\u5236",
      copied: "\u5DF2\u590D\u5236",
      copyFail: "\u590D\u5236\u5931\u8D25",
      clear: "\u6E05\u7A7A",
      clearConfirm: "\u518D\u70B9\u4E00\u6B21\u6E05\u7A7A",
      paste: "\u7C98\u8D34",
      reset: "\u8FD8\u539F\u793A\u4F8B",
      format: "\u683C\u5F0F\u5316",
      minify: "\u538B\u7F29",
      stringify: "\u8F6C\u4E49",
      unescape: "\u53CD\u8F6C\u4E49",
      deepParse: "\u9012\u5F52\u89E3\u6790",
      undo: "\u64A4\u9500",
      redo: "\u91CD\u505A",
      indent: "\u7F29\u8FDB",
      strict: "\u4E25\u683C",
      jsonc: "JSONC",
      lenient: "\u5BBD\u5BB9",
      modeStrict: "\u4E25\u683C\uFF1A\u53EA\u63A5\u53D7\u6807\u51C6 JSON",
      modeJsonc: "JSONC\uFF1A\u5141\u8BB8\u6CE8\u91CA\u4E0E\u5C3E\u9017\u53F7",
      modeLenient: "\u5BBD\u5BB9\uFF1A\u81EA\u52A8\u4FEE\u5C3E\u9017\u53F7/\u65E0\u5F15\u53F7\u952E/\u5355\u5F15\u53F7/\u6CE8\u91CA",
      jsonInput: "JSON \u8F93\u5165",
      jsonOutput: "\u683C\u5F0F\u5316\u7ED3\u679C",
      jsonPlaceholder: "\u7C98\u8D34 JSON\uFF0C\u6216\u8F93\u5165 { \u540E\u7ACB\u5373\u56DE\u8F66\uFF0C\u8FD9\u91CC\u4F1A\u5B9E\u65F6\u683C\u5F0F\u5316\u2026",
      jsonOk: "\u89E3\u6790\u901A\u8FC7",
      jsonError: "\u89E3\u6790\u5931\u8D25",
      jsonEmpty: "\u5DE6\u4FA7\u8F93\u5165\u6216\u5BFC\u5165\u6587\u4EF6\u540E\u5F00\u59CB\u6821\u9A8C",
      jsonRepairs: "\u5DF2\u81EA\u52A8\u4FEE\u590D",
      jsonRepairList: "\u4FEE\u590D\u660E\u7EC6",
      jsonPlain: "\u5185\u5BB9\u4E0D\u662F JSON\uFF0C\u6309\u7EAF\u6587\u672C\u663E\u793A",
      jsonLarge: "\u5185\u5BB9\u8F83\u5927\uFF0C\u5EFA\u8BAE\u5173\u95ED\u8BED\u6CD5\u9AD8\u4EAE\u6216\u76F4\u63A5\u683C\u5F0F\u5316",
      deepDone: "\u9012\u5F52\u89E3\u6790\u5B8C\u6210",
      deepCount: "\u89E3\u6790\u51FA %s \u5904\u5185\u5D4C JSON",
      deepNone: "\u6CA1\u6709\u53D1\u73B0\u53EF\u89E3\u6790\u7684\u5185\u5D4C JSON \u5B57\u7B26\u4E32",
      unescapeFail: "\u5DE6\u4FA7\u5185\u5BB9\u4E0D\u662F\u8F6C\u4E49\u540E\u7684\u5B57\u7B26\u4E32",
      importFile: "\u5BFC\u5165",
      exportFile: "\u5BFC\u51FA",
      importTooBig: "\u6587\u4EF6\u8D85\u8FC7 20MB\uFF0C\u5DF2\u53D6\u6D88\u5BFC\u5165",
      importFail: "\u6587\u4EF6\u8BFB\u53D6\u5931\u8D25",
      exportName: "\u5BFC\u51FA\u6587\u4EF6\u540D",
      exportDone: "\u5DF2\u5BFC\u51FA",
      unitJson: "JSON \u683C\u5F0F\u5316",
      unitJsonDesc: "\u6821\u9A8C\u3001\u4FEE\u590D\u3001\u538B\u7F29\u4E0E\u9012\u5F52\u89E3\u6790\uFF0C\u5B9E\u65F6\u8F93\u51FA",
      unitEnc: "\u7F16\u7801\u8F6C\u6362",
      unitEncDesc: "URL\u3001Base64\u3001Hex \u4E0E HTML \u5B9E\u4F53\u7684\u7F16\u89E3\u7801",
      unitTs: "\u65F6\u95F4\u6233\u6362\u7B97",
      unitTsDesc: "Unix \u65F6\u95F4\u6233\u4E0E\u672C\u5730\u65F6\u95F4\u3001UTC\u3001ISO \u4E92\u8F6C",
      encInput: "\u539F\u6587",
      encOutput: "\u8F6C\u6362\u7ED3\u679C",
      encEncode: "\u7F16\u7801",
      encDecode: "\u89E3\u7801",
      encUrl: "URL \u7F16\u7801",
      encBase64: "Base64",
      encBase64Url: "Base64URL",
      encHex: "Hex",
      encHtml: "HTML \u5B9E\u4F53",
      encPlaceholder: "\u5728\u8FD9\u91CC\u8F93\u5165\u8981\u8F6C\u6362\u7684\u6587\u672C\u2026",
      encBad: "\u8F93\u5165\u65E0\u6CD5\u6309\u8BE5\u89C4\u5219\u89E3\u7801\uFF0C\u8BF7\u68C0\u67E5\u5B57\u7B26",
      encEmpty: "\u8F93\u5165\u540E\u8FD9\u91CC\u663E\u793A\u8F6C\u6362\u7ED3\u679C",
      tsInput: "\u65F6\u95F4\u6233\u6216\u65E5\u671F",
      tsPlaceholder: "1700000000000 \u6216 2024-01-01 08:00:00",
      tsNow: "\u5F53\u524D\u65F6\u95F4",
      tsLocal: "\u672C\u5730\u65F6\u95F4",
      tsUtc: "UTC",
      tsIso: "ISO 8601",
      tsSeconds: "\u79D2\u7EA7\u65F6\u95F4\u6233",
      tsMillis: "\u6BEB\u79D2\u65F6\u95F4\u6233",
      tsRelative: "\u76F8\u5BF9\u73B0\u5728",
      tsBad: "\u65E0\u6CD5\u8BC6\u522B\u4E3A\u65F6\u95F4\u6233\u6216\u65E5\u671F",
      tsJustNow: "\u521A\u521A",
      tsAgo: "\u524D",
      tsLater: "\u540E",
      tsDay: "\u5929",
      tsHour: "\u5C0F\u65F6",
      tsMinute: "\u5206\u949F",
      tsSecond: "\u79D2",
      tsExport: "\u5BFC\u51FA",
      jsoncTip: "JSONC \u5141\u8BB8 // \u4E0E /* */ \u6CE8\u91CA\u3001\u5C3E\u9017\u53F7",
      sizeHint: "%s \u5B57\u7B26 \xB7 %s \u884C",
      readError: "\u8BFB\u53D6\u5931\u8D25",
      jumpTo: "\u5B9A\u4F4D\u5230\u51FA\u9519\u5904",
      importDone: "\u5DF2\u5BFC\u5165 %s",
      pasteFail: "\u65E0\u6CD5\u8BFB\u53D6\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34",
      unescapeDone: "\u5DF2\u53CD\u8F6C\u4E49",
      unitXml: "XML \u683C\u5F0F\u5316",
      unitXmlDesc: "\u7F29\u8FDB\u91CD\u6392\u6216\u538B\u7F29 XML\uFF0C\u62A5\u9519\u5B9A\u4F4D\u5230\u884C\u5217",
      unitConvert: "\u683C\u5F0F\u4E92\u8F6C",
      unitConvertDesc: "JSON\u3001YAML\u3001XML\u3001CSV\u3001TSV\u3001TXT \u4E24\u4E24\u4E92\u8F6C",
      xmlMode: "XML \u5904\u7406\u65B9\u5F0F",
      xmlFormat: "\u683C\u5F0F\u5316",
      xmlMinify: "\u538B\u7F29",
      xmlInput: "XML \u539F\u6587",
      xmlOutput: "\u5904\u7406\u7ED3\u679C",
      xmlBad: "XML \u89E3\u6790\u5931\u8D25\uFF1A",
      xmlEmpty: "\u8F93\u5165\u540E\u8FD9\u91CC\u663E\u793A\u7ED3\u679C",
      xmlPlaceholder: '<root>\n  <item id="1">text</item>\n</root>',
      indentSpaces: "\u4E2A\u7A7A\u683C",
      indentTab: "Tab",
      errAt: "\u7B2C %s \u884C\uFF0C\u7B2C %s \u5217",
      convYamlInput: "YAML \u539F\u6587",
      convJsonInput: "JSON \u539F\u6587",
      convXmlInput: "XML \u539F\u6587",
      convOutput: "\u8F6C\u6362\u7ED3\u679C",
      convBad: "\u8F6C\u6362\u5931\u8D25\uFF1A",
      convEmpty: "\u8F93\u5165\u540E\u8FD9\u91CC\u663E\u793A\u7ED3\u679C",
      convSwap: "\u7ED3\u679C\u8F6C\u56DE\u5DE6\u4FA7",
      convYamlPlaceholder: "name: demo\nlist:\n  - a\n  - b",
      convJsonPlaceholder: '{\n  "name": "demo"\n}',
      convXmlPlaceholder: "<root><name>demo</name></root>",
      convSource: "\u6E90\u683C\u5F0F",
      convSourceText: "\u6E90\u6587\u672C",
      convTargets: "\u53EF\u8F6C\u6362\u4E3A",
      convNote: "\u516D\u79CD\u683C\u5F0F\u5171\u7528\u540C\u4E00\u4E2A\u8F6C\u6362\u5185\u6838\uFF1A\u5DE6\u4FA7\u9009\u6E90\u683C\u5F0F\uFF0C\u53F3\u4FA7\u70B9\u76EE\u6807\u683C\u5F0F\u5C31\u80FD\u770B\u5230\u7ED3\u679C\uFF1B\u8868\u683C\u7C7B\u683C\u5F0F\u53EF\u5207\u6362\u9996\u884C\u8868\u5934\u4E0E\u5206\u9694\u7B26\u3002",
      // 窄屏 v2：清单 / 工具页 / 执行条 / 状态条
      listTitle: "\u5DE5\u5177\u6E05\u5355",
      listSub: "10 \u4E2A\u672C\u5730\u5C0F\u5DE5\u5177\uFF0C\u70B9\u4E00\u4E2A\u8FDB\u5165\u5168\u5C4F",
      listCount: "%s \u4E2A\u5DE5\u5177",
      back: "\u8FD4\u56DE",
      backToList: "\u56DE\u5230\u5DE5\u5177\u6E05\u5355",
      more: "\u66F4\u591A",
      run: "\u6267\u884C",
      running: "\u6B63\u5728\u8BA1\u7B97\u2026",
      runFail: "\u6267\u884C\u5931\u8D25",
      retry: "\u91CD\u8BD5",
      about: "\u5173\u4E8E\u8FD9\u4E9B\u5DE5\u5177",
      aboutText: "\u5168\u90E8\u8BA1\u7B97\u5728\u672C\u673A\u6D4F\u89C8\u5668\u5185\u5B8C\u6210\uFF0C\u4E0D\u4E0A\u4F20\u3001\u4E0D\u4FDD\u5B58\u3001\u4E0D\u7559\u5386\u53F2\u3002",
      toolEmpty: "\u8FD9\u4E2A\u5DE5\u5177\u8FD8\u6CA1\u6709\u5185\u5BB9",
      toolError: "\u8FD9\u4E2A\u5DE5\u5177\u51FA\u9519\u4E86",
      unsupportedTitle: "\u8FD9\u4E2A\u5DE5\u5177\u9700\u8981\u66F4\u5BBD\u7684\u7A97\u53E3",
      unsupportedText: "\u5B83\u8981\u540C\u65F6\u770B\u4E24\u5757\u5B9E\u65F6\u5185\u5BB9\uFF0C\u8BF7\u5728 900px \u4EE5\u4E0A\u7684\u7A97\u53E3\u91CC\u4F7F\u7528\u3002",
      scrollHint: "\u8F93\u51FA\u533A\u53EF\u4E0A\u4E0B\u6EDA\u52A8",
      foldInput: "\u8F93\u5165",
      foldOutput: "\u7ED3\u679C"
    };
    var EN = {
      addonTitle: "Dev Tools",
      addonSub: "Local-only utilities. Nothing is uploaded, stored, or shared.",
      search: "Search tools",
      noMatch: "No matching tool",
      groupJson: "Data formats",
      groupEnc: "Encoding",
      groupTime: "Time",
      groupCrypto: "Crypto",
      unitHash: "Hash / HMAC",
      unitHashDesc: "MD5, SHA, SHA3 and RIPEMD160 digests in one pass, with HMAC",
      hashModeHash: "Hash",
      hashModeHmac: "HMAC",
      hashInput: "Input",
      hashInputPlaceholder: "Text to digest\u2026",
      hashKey: "Key",
      hashKeyPlaceholder: "HMAC key (UTF-8 text)",
      hashEncoding: "Output",
      hashEmpty: "Eight digests appear here once you type",
      hashNote: "SHA3 follows the original site: Keccak-512, not NIST SHA3-512 padding",
      unitAes: "AES / DES",
      unitAesDesc: "CryptoJS-compatible salted AES and 3DES",
      aesMode: "Mode",
      aesEncrypt: "Encrypt",
      aesDecrypt: "Decrypt",
      aesPassword: "Passphrase",
      aesPasswordPlaceholder: "Passphrase (never stored or uploaded)",
      aesInput: "Plain text",
      aesCipher: "Cipher (Base64)",
      aesResult: "Result",
      aesPlaceholder: "Text to encrypt\u2026",
      aesCipherPlaceholder: "Paste Base64 cipher\u2026",
      aesEmpty: "The result appears here",
      aesBad: "Decryption failed: wrong passphrase or cipher",
      aesNote: "Interoperates with CryptoJS / openssl enc -md md5 salted format; the random salt travels with the cipher",
      unitRsa: "RSA key pair",
      unitRsaDesc: "Generate RSA PEM key pairs locally, no encryption",
      rsaBits: "Bits",
      rsaGenerate: "Generate",
      rsaBusy: "Generating\u2026",
      rsaPublic: "Public key (PUBLIC KEY)",
      rsaPrivate: "Private key (RSA PRIVATE KEY)",
      rsaEmpty: "Click Generate to create a key pair",
      rsaFail: "Generation failed: this key size is unsupported here",
      rsaDone: "Generated in %s ms",
      rsaNote: "Private key is PKCS#1 (BEGIN RSA PRIVATE KEY), public key is SPKI; nothing leaves the page",
      unitBcrypt: "bcrypt hash",
      unitBcryptDesc: "Generate and verify bcrypt hashes",
      bcCost: "cost",
      bcGenerate: "Generate",
      bcBusy: "Hashing\u2026",
      bcInput: "Plain text",
      bcInputPlaceholder: "Text to hash",
      bcHash: "bcrypt hash",
      bcEmpty: "Result appears here",
      bcCheck: "Verify",
      bcCheckText: "Plain text",
      bcCheckHash: "Hash to verify",
      bcMatch: "Match: the hash belongs to this text",
      bcNoMatch: "No match: hash and text differ",
      bcFail: "Hashing failed",
      bcNote: "bcrypt only uses the first 72 bytes; cost higher is slower, default 10.",
      unitPwd: "Password generator",
      unitPwdDesc: "Generate random passwords by charset and length with entropy estimate",
      pwdLength: "Length",
      pwdLower: "Lowercase",
      pwdUpper: "Uppercase",
      pwdDigits: "Digits",
      pwdSymbols: "Symbols",
      pwdGenerate: "Regenerate",
      pwdEmpty: "Press Regenerate to create a password",
      pwdWeak: "Weak",
      pwdMedium: "Medium",
      pwdStrong: "Strong",
      pwdEntropy: "~%s bits of entropy",
      pwdAlphabet: "%s characters",
      pwdNote: "Generated with crypto.getRandomValues, never uploaded or stored; at least one charset stays on.",
      csvHeader: "First row is header",
      csvEmpty: "Nothing to convert",
      csvNeedArray: "Expect an object or an array of objects",
      csvNeedObjects: "Every array item must be an object",
      csvNoDelimiter: "Delimiter must not be empty",
      txtDelimiter: "Delimiter",
      txtComma: "Comma ,",
      txtTab: "Tab",
      txtPipe: "Pipe |",
      txtSemicolon: "Semicolon ;",
      txtCustom: "Custom",
      txtCustomPlaceholder: "Up to 3 chars",
      placeholderUnit: "This tool is not ready yet",
      copy: "Copy",
      copied: "Copied",
      copyFail: "Copy failed",
      clear: "Clear",
      clearConfirm: "Click again to clear",
      paste: "Paste",
      reset: "Reset sample",
      format: "Format",
      minify: "Minify",
      stringify: "Stringify",
      unescape: "Unescape",
      deepParse: "Deep parse",
      undo: "Undo",
      redo: "Redo",
      indent: "Indent",
      strict: "Strict",
      jsonc: "JSONC",
      lenient: "Lenient",
      modeStrict: "Strict: standard JSON only",
      modeJsonc: "JSONC: comments and trailing commas allowed",
      modeLenient: "Lenient: repairs trailing commas, bare keys, quotes, comments",
      jsonInput: "JSON input",
      jsonOutput: "Formatted output",
      jsonPlaceholder: "Paste JSON here, or type { and Enter \u2014 the output formats live.",
      jsonOk: "Valid",
      jsonError: "Parse error",
      jsonEmpty: "Type or import a file to validate",
      jsonRepairs: "Auto-fixed",
      jsonRepairList: "Fixes",
      jsonPlain: "Not JSON \u2014 shown as plain text",
      jsonLarge: "Large input: consider turning highlighting off or formatting directly",
      deepDone: "Deep parse finished",
      deepCount: "Parsed %s embedded JSON values",
      deepNone: "No embedded JSON string found",
      unescapeFail: "The input is not an escaped string literal",
      importFile: "Import",
      exportFile: "Export",
      importTooBig: "File exceeds 20MB, import cancelled",
      importFail: "Could not read the file",
      exportName: "Export file name",
      exportDone: "Exported",
      unitJson: "JSON formatter",
      unitJsonDesc: "Validate, repair, minify and deep-parse with live output",
      unitEnc: "Encoding",
      unitEncDesc: "URL, Base64, Hex and HTML entity codecs",
      unitTs: "Timestamps",
      unitTsDesc: "Unix timestamps to local time, UTC and ISO",
      encInput: "Plain text",
      encOutput: "Result",
      encEncode: "Encode",
      encDecode: "Decode",
      encUrl: "URL",
      encBase64: "Base64",
      encBase64Url: "Base64URL",
      encHex: "Hex",
      encHtml: "HTML entities",
      encPlaceholder: "Type text to convert\u2026",
      encBad: "Input cannot be decoded with this rule",
      encEmpty: "The result appears here",
      tsInput: "Timestamp or date",
      tsPlaceholder: "1700000000000 or 2024-01-01 08:00:00",
      tsNow: "Now",
      tsLocal: "Local time",
      tsUtc: "UTC",
      tsIso: "ISO 8601",
      tsSeconds: "Seconds",
      tsMillis: "Milliseconds",
      tsRelative: "Relative",
      tsBad: "Not a recognisable timestamp or date",
      tsJustNow: "just now",
      tsAgo: "ago",
      tsLater: "later",
      tsDay: "d",
      tsHour: "h",
      tsMinute: "m",
      tsSecond: "s",
      tsExport: "Export",
      jsoncTip: "JSONC allows // and /* */ comments and trailing commas",
      sizeHint: "%s chars \xB7 %s lines",
      readError: "Read failed",
      jumpTo: "Jump to error",
      importDone: "Imported %s",
      pasteFail: "Clipboard unavailable \u2014 paste manually",
      unescapeDone: "Unescaped",
      unitXml: "XML formatter",
      unitXmlDesc: "Re-indent or minify XML, with line and column errors",
      unitConvert: "Format convert",
      unitConvertDesc: "Convert between JSON, YAML, XML, CSV, TSV and TXT",
      xmlMode: "XML mode",
      xmlFormat: "Format",
      xmlMinify: "Minify",
      xmlInput: "XML input",
      xmlOutput: "Result",
      xmlBad: "XML error: ",
      xmlEmpty: "The result appears here",
      xmlPlaceholder: '<root>\n  <item id="1">text</item>\n</root>',
      indentSpaces: " spaces",
      indentTab: "Tab",
      errAt: "line %s, column %s",
      convYamlInput: "YAML input",
      convJsonInput: "JSON input",
      convXmlInput: "XML input",
      convOutput: "Result",
      convBad: "Conversion failed: ",
      convEmpty: "The result appears here",
      convSwap: "Move result to input",
      convYamlPlaceholder: "name: demo\nlist:\n  - a\n  - b",
      convJsonPlaceholder: '{\n  "name": "demo"\n}',
      convXmlPlaceholder: "<root><name>demo</name></root>",
      convSource: "Source",
      convSourceText: "Source text",
      convTargets: "Convert to",
      convNote: "All six formats share one conversion core. Pick a source format on the left, then click a target format on the right; table formats support header and delimiter options.",
      // Narrow-screen v2: list / tool page / run bar / status strip
      listTitle: "Tools",
      listSub: "Ten local utilities \u2014 tap one to open it full screen",
      listCount: "%s tools",
      back: "Back",
      backToList: "Back to tools",
      more: "More",
      run: "Run",
      running: "Computing\u2026",
      runFail: "Run failed",
      retry: "Retry",
      about: "About these tools",
      aboutText: "Everything is computed in this browser \u2014 nothing is uploaded, stored or logged.",
      toolEmpty: "Nothing here yet",
      toolError: "This tool failed",
      unsupportedTitle: "This tool needs a wider window",
      unsupportedText: "It shows two live panes side by side \u2014 use a window 900px or wider.",
      scrollHint: "Output scrolls here",
      foldInput: "Input",
      foldOutput: "Result"
    };
    function pick(lang) {
      return lang === "en" ? EN : ZH;
    }
    module2.exports = { pick, ZH, EN };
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

// packages/addons/devtools/client/units/json/syntax.cjs
var require_syntax = __commonJS({
  "packages/addons/devtools/client/units/json/syntax.cjs"(exports2, module2) {
    "use strict";
    var LIMITS = {
      depth: 128,
      // 语法树最大嵌套层数
      nodes: 2e5,
      // 最多接受多少个节点，防卡死
      highlight: 2e5,
      // 高亮扫描上限（字符）
      deepBytes: 2e5,
      // 单个内嵌字符串做递归解析的长度上限
      deepDepth: 12
      // 递归解析最多深入多少层
    };
    var NUMBER_STRICT = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
    var NUMBER_STRICT_PREFIX = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/;
    var NUMBER_LOOSE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;
    function ParseError(message, offset) {
      this.name = "ParseError";
      this.message = message;
      this.offset = offset;
    }
    ParseError.prototype = Object.create(Error.prototype);
    function isSpace(ch) {
      return ch === " " || ch === "\n" || ch === "	" || ch === "\r" || ch === "\v" || ch === "\f" || ch === "\xA0" || ch === "\uFEFF";
    }
    function lineOf(text, offset) {
      var before = text.slice(0, offset);
      var line = before.split("\n").length;
      var lastBreak = before.lastIndexOf("\n");
      var column = offset - lastBreak;
      return { line, column };
    }
    module2.exports = {
      LIMITS,
      NUMBER_STRICT,
      NUMBER_STRICT_PREFIX,
      NUMBER_LOOSE,
      ParseError,
      isSpace,
      lineOf
    };
  }
});

// packages/addons/devtools/client/units/json/parser.cjs
var require_parser = __commonJS({
  "packages/addons/devtools/client/units/json/parser.cjs"(exports2, module2) {
    "use strict";
    var syntax = require_syntax();
    var LIMITS = syntax.LIMITS;
    var NUMBER_STRICT = syntax.NUMBER_STRICT;
    var NUMBER_STRICT_PREFIX = syntax.NUMBER_STRICT_PREFIX;
    var NUMBER_LOOSE = syntax.NUMBER_LOOSE;
    var ParseError = syntax.ParseError;
    var isSpace = syntax.isSpace;
    var lineOf = syntax.lineOf;
    function Parser(text, mode) {
      this.t = text;
      this.i = 0;
      this.len = text.length;
      this.mode = mode === "strict" ? "strict" : mode === "jsonc" ? "jsonc" : "lenient";
      this.lenient = this.mode === "lenient";
      this.jsonc = this.mode === "jsonc";
      this.allowComments = this.lenient || this.jsonc;
      this.allowTrailing = this.lenient || this.jsonc;
      this.nodes = 0;
      this.repairs = [];
      this.stats = { bytes: text.length, maxDepth: 0 };
    }
    Parser.prototype.error = function(message) {
      throw new ParseError(message, this.i);
    };
    Parser.prototype.repair = function(kind, start, end, message) {
      if (this.jsonc && (kind === "comment" || kind === "trailing-comma")) return;
      this.repairs.push({ kind, start, end, message });
    };
    Parser.prototype.skipSpace = function() {
      var t = this.t;
      for (; ; ) {
        while (this.i < this.len && isSpace(t[this.i])) this.i += 1;
        if (!this.allowComments || t[this.i] !== "/") return;
        if (t[this.i + 1] === "/") {
          var start = this.i;
          while (this.i < this.len && t[this.i] !== "\n") this.i += 1;
          this.repair("comment", start, this.i, "\u5FFD\u7565\u4E86\u884C\u6CE8\u91CA");
          continue;
        }
        if (t[this.i + 1] === "*") {
          var blockStart = this.i;
          var close = t.indexOf("*/", this.i + 2);
          if (close < 0) this.error("\u5757\u6CE8\u91CA\u6CA1\u6709\u95ED\u5408");
          this.i = close + 2;
          this.repair("comment", blockStart, this.i, "\u5FFD\u7565\u4E86\u5757\u6CE8\u91CA");
          continue;
        }
        return;
      }
    };
    Parser.prototype.count = function(depth) {
      this.nodes += 1;
      if (this.nodes > LIMITS.nodes) this.error("\u8282\u70B9\u6570\u91CF\u8D85\u8FC7\u4E0A\u9650\uFF08" + LIMITS.nodes + "\uFF09");
      if (depth > this.stats.maxDepth) this.stats.maxDepth = depth;
      if (depth > LIMITS.depth) this.error("JSON \u5D4C\u5957\u8D85\u8FC7 " + LIMITS.depth + " \u5C42");
    };
    Parser.prototype.parseValue = function(depth) {
      this.skipSpace();
      if (this.i >= this.len) this.error("\u5185\u5BB9\u610F\u5916\u7ED3\u675F");
      this.count(depth);
      var ch = this.t[this.i];
      if (ch === "{") return this.parseObject(depth);
      if (ch === "[") return this.parseArray(depth);
      if (ch === '"') return this.parseString('"');
      if (ch === "'") {
        if (!this.lenient) this.error("JSON \u5B57\u7B26\u4E32\u5FC5\u987B\u4F7F\u7528\u53CC\u5F15\u53F7");
        var singleStart = this.i;
        var single = this.parseString("'");
        this.repair("single-quote", singleStart, this.i, "\u5355\u5F15\u53F7\u5B57\u7B26\u4E32\u6539\u4E3A\u53CC\u5F15\u53F7");
        return single;
      }
      if (ch === "-" || ch === "+" || ch >= "0" && ch <= "9" || ch === ".") return this.parseNumber();
      if (ch === "t" || ch === "f" || ch === "n") {
        var word = this.readWord();
        if (word.text === "true") return { type: "bool", value: true, start: word.start, end: word.end };
        if (word.text === "false") return { type: "bool", value: false, start: word.start, end: word.end };
        if (word.text === "null") return { type: "null", value: null, start: word.start, end: word.end };
        if (this.lenient) {
          this.repair("bare-word", word.start, word.end, "\u672A\u52A0\u5F15\u53F7\u7684\u6587\u672C\u6309\u5B57\u7B26\u4E32\u5904\u7406");
          return { type: "string", value: word.text, raw: word.text, start: word.start, end: word.end };
        }
        this.error("\u65E0\u6CD5\u8BC6\u522B\u7684\u5B57\u9762\u91CF\u300C" + word.text + "\u300D");
      }
      if (this.lenient) {
        var ident = this.readWord();
        if (ident.text === "NaN" || ident.text === "Infinity" || ident.text === "undefined") {
          this.repair("nan", ident.start, ident.end, "\u300C" + ident.text + "\u300D\u4E0D\u662F\u5408\u6CD5 JSON\uFF0C\u5DF2\u6309 null \u5904\u7406");
          return { type: "null", value: null, start: ident.start, end: ident.end };
        }
        this.repair("bare-word", ident.start, ident.end, "\u672A\u52A0\u5F15\u53F7\u7684\u6587\u672C\u6309\u5B57\u7B26\u4E32\u5904\u7406");
        return { type: "string", value: ident.text, raw: ident.text, start: ident.start, end: ident.end };
      }
      this.error("\u610F\u5916\u5B57\u7B26\u300C" + ch + "\u300D");
    };
    Parser.prototype.readWord = function() {
      var start = this.i;
      while (this.i < this.len && /[A-Za-z0-9_$]/.test(this.t[this.i])) this.i += 1;
      var text = this.t.slice(start, this.i);
      if (!text) this.error("\u610F\u5916\u5B57\u7B26\u300C" + this.t[start] + "\u300D");
      return { text, start, end: this.i };
    };
    Parser.prototype.parseNumber = function() {
      var start = this.i;
      var rest = this.t.slice(start);
      var strict = NUMBER_STRICT_PREFIX.exec(rest);
      var loose = strict ? strict : NUMBER_LOOSE.exec(rest);
      if (!loose) this.error("\u6570\u5B57\u683C\u5F0F\u4E0D\u6B63\u786E");
      this.i = start + loose[0].length;
      var raw = loose[0];
      if (!strict) this.repair("number-format", start, this.i, "\u6570\u5B57\u300C" + raw + "\u300D\u4E0D\u662F\u6807\u51C6 JSON \u5199\u6CD5\uFF0C\u5DF2\u89C4\u8303\u5316");
      var value = Number(raw.replace(/^\+/, ""));
      return { type: "number", value, raw, start, end: this.i };
    };
    Parser.prototype.parseString = function(quote) {
      var start = this.i;
      this.i += 1;
      var out = "";
      var t = this.t;
      while (this.i < this.len) {
        var ch = t[this.i];
        if (ch === quote) {
          this.i += 1;
          return { type: "string", value: out, raw: t.slice(start, this.i), start, end: this.i };
        }
        if (ch === "\\") {
          var esc = t[this.i + 1];
          if (esc === void 0) this.error("\u5B57\u7B26\u4E32\u672A\u95ED\u5408");
          if (esc === "u") {
            var hex = t.slice(this.i + 2, this.i + 6);
            if (!/^[0-9a-fA-F]{4}$/.test(hex)) this.error("\\u \u8F6C\u4E49\u9700\u8981 4 \u4F4D\u5341\u516D\u8FDB\u5236");
            out += String.fromCharCode(parseInt(hex, 16));
            this.i += 6;
            continue;
          }
          var map = { '"': '"', "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "	", "'": "'" };
          if (Object.prototype.hasOwnProperty.call(map, esc)) {
            out += map[esc];
            this.i += 2;
            continue;
          }
          if (this.lenient) {
            out += esc;
            this.repair("escape", this.i, this.i + 2, "\u672A\u77E5\u8F6C\u4E49\u300C\\" + esc + "\u300D\u5DF2\u6309\u5B57\u9762\u5904\u7406");
            this.i += 2;
            continue;
          }
          this.error("\u975E\u6CD5\u8F6C\u4E49\u300C\\" + esc + "\u300D");
        }
        if (ch === "\n") this.error("\u5B57\u7B26\u4E32\u91CC\u51FA\u73B0\u672A\u8F6C\u4E49\u7684\u6362\u884C");
        out += ch;
        this.i += 1;
      }
      this.i = start;
      this.error("\u5B57\u7B26\u4E32\u672A\u95ED\u5408");
    };
    Parser.prototype.parseObject = function(depth) {
      var start = this.i;
      this.i += 1;
      var entries = [];
      var seen = /* @__PURE__ */ Object.create(null);
      this.skipSpace();
      if (this.t[this.i] === "}") {
        this.i += 1;
        return { type: "object", entries, start, end: this.i };
      }
      for (; ; ) {
        this.skipSpace();
        if (this.i >= this.len) this.error("\u5BF9\u8C61\u6CA1\u6709\u95ED\u5408");
        var keyStart = this.i;
        var key;
        var keyRaw;
        var ch = this.t[this.i];
        if (ch === '"') {
          var keyNode = this.parseString('"');
          key = keyNode.value;
          keyRaw = keyNode.raw;
        } else if (ch === "'") {
          if (!this.lenient) this.error("\u952E\u540D\u5FC5\u987B\u4F7F\u7528\u53CC\u5F15\u53F7");
          var singleKey = this.parseString("'");
          key = singleKey.value;
          keyRaw = singleKey.raw;
          this.repair("single-quote", keyStart, singleKey.end, "\u5355\u5F15\u53F7\u952E\u540D\u6539\u4E3A\u53CC\u5F15\u53F7");
        } else if (this.lenient && /[A-Za-z_$]/.test(ch || "")) {
          var word = this.readWord();
          key = word.text;
          keyRaw = word.text;
          this.repair("unquoted-key", word.start, word.end, "\u952E\u540D\u300C" + key + "\u300D\u8865\u4E0A\u4E86\u5F15\u53F7");
        } else {
          this.error("\u5BF9\u8C61\u6210\u5458\u7684\u952E\u540D\u5FC5\u987B\u662F\u5B57\u7B26\u4E32");
        }
        this.skipSpace();
        if (this.t[this.i] !== ":") this.error("\u5BF9\u8C61\u6210\u5458\u7F3A\u5C11\u5192\u53F7");
        this.i += 1;
        var value = this.parseValue(depth + 1);
        if (seen[key] !== void 0) {
          this.repair("duplicate-key", keyStart, value.end, "\u91CD\u590D\u952E\u300C" + key + "\u300D\u540E\u8005\u751F\u6548");
          entries[seen[key]].value = value;
        } else {
          seen[key] = entries.length;
          entries.push({ key, keyRaw, value, keyStart });
        }
        this.skipSpace();
        ch = this.t[this.i];
        if (ch === ",") {
          var commaAt = this.i;
          this.i += 1;
          this.skipSpace();
          if (this.t[this.i] === "}") {
            if (!this.allowTrailing) this.error("\u5BF9\u8C61\u672B\u5C3E\u4E0D\u5141\u8BB8\u51FA\u73B0\u9017\u53F7");
            this.repair("trailing-comma", commaAt, this.i, "\u53BB\u6389\u4E86\u5BF9\u8C61\u672B\u5C3E\u7684\u9017\u53F7");
            this.i += 1;
            return { type: "object", entries, start, end: this.i };
          }
          continue;
        }
        if (ch === "}") {
          this.i += 1;
          return { type: "object", entries, start, end: this.i };
        }
        this.error("\u5BF9\u8C61\u6210\u5458\u4E4B\u95F4\u7F3A\u5C11\u9017\u53F7");
      }
    };
    Parser.prototype.parseArray = function(depth) {
      var start = this.i;
      this.i += 1;
      var items = [];
      this.skipSpace();
      if (this.t[this.i] === "]") {
        this.i += 1;
        return { type: "array", items, start, end: this.i };
      }
      for (; ; ) {
        items.push(this.parseValue(depth + 1));
        this.skipSpace();
        var ch = this.t[this.i];
        if (ch === ",") {
          var commaAt = this.i;
          this.i += 1;
          this.skipSpace();
          if (this.t[this.i] === "]") {
            if (!this.allowTrailing) this.error("\u6570\u7EC4\u672B\u5C3E\u4E0D\u5141\u8BB8\u51FA\u73B0\u9017\u53F7");
            this.repair("trailing-comma", commaAt, this.i, "\u53BB\u6389\u4E86\u6570\u7EC4\u672B\u5C3E\u7684\u9017\u53F7");
            this.i += 1;
            return { type: "array", items, start, end: this.i };
          }
          continue;
        }
        if (ch === "]") {
          this.i += 1;
          return { type: "array", items, start, end: this.i };
        }
        this.error("\u6570\u7EC4\u5143\u7D20\u4E4B\u95F4\u7F3A\u5C11\u9017\u53F7");
      }
    };
    module2.exports = { Parser };
  }
});

// packages/addons/devtools/client/units/json/engine.cjs
var require_engine = __commonJS({
  "packages/addons/devtools/client/units/json/engine.cjs"(exports2, module2) {
    "use strict";
    var syntax = require_syntax();
    var LIMITS = syntax.LIMITS;
    var NUMBER_STRICT = syntax.NUMBER_STRICT;
    var ParseError = syntax.ParseError;
    var lineOf = syntax.lineOf;
    var Parser = require_parser().Parser;
    function toValue(node) {
      switch (node.type) {
        case "object": {
          var obj = {};
          for (var i = 0; i < node.entries.length; i += 1) {
            var entry = node.entries[i];
            Object.defineProperty(obj, entry.key, {
              value: toValue(entry.value),
              writable: true,
              enumerable: true,
              configurable: true
            });
          }
          return obj;
        }
        case "array":
          return node.items.map(toValue);
        case "number":
          return node.value;
        default:
          return node.value;
      }
    }
    function quoteString(node) {
      if (node.raw === null) return String(node.value);
      if (node.raw && node.raw[0] === '"') {
        try {
          if (JSON.parse(node.raw) === node.value) return node.raw;
        } catch (error) {
        }
      }
      return JSON.stringify(node.value);
    }
    function numberText(node) {
      if (typeof node.value === "number" && isFinite(node.value)) {
        return NUMBER_STRICT.test(node.raw) ? node.raw : String(node.value);
      }
      return "null";
    }
    function serialize(node, indent, level) {
      var pad = "";
      var childPad = "";
      if (indent) {
        pad = new Array(level + 1).join(indent);
        childPad = new Array(level + 2).join(indent);
      }
      if (node.type === "object") {
        if (!node.entries.length) return "{}";
        var parts = node.entries.map(function(entry) {
          var keyRaw = entry.keyRaw && entry.keyRaw[0] === '"' ? entry.keyRaw : JSON.stringify(entry.key);
          var key = keyRaw;
          try {
            if (keyRaw[0] !== '"' || JSON.parse(keyRaw) !== entry.key) key = JSON.stringify(entry.key);
          } catch (error) {
            key = JSON.stringify(entry.key);
          }
          return key + ":" + (indent ? " " : "") + serialize(entry.value, indent, level + 1);
        });
        if (!indent) return "{" + parts.join(",") + "}";
        return "{\n" + childPad + parts.join(",\n" + childPad) + "\n" + pad + "}";
      }
      if (node.type === "array") {
        if (!node.items.length) return "[]";
        var items = node.items.map(function(item) {
          return serialize(item, indent, level + 1);
        });
        if (!indent) return "[" + items.join(",") + "]";
        return "[\n" + childPad + items.join(",\n" + childPad) + "\n" + pad + "]";
      }
      if (node.type === "string") return quoteString(node);
      if (node.type === "number") return numberText(node);
      if (node.type === "bool") return node.value ? "true" : "false";
      return "null";
    }
    function indentText(indent) {
      if (indent === "	" || indent === "tab") return "	";
      var n = Number(indent);
      if (!isFinite(n) || n < 0) n = 2;
      n = Math.max(0, Math.min(8, Math.round(n)));
      return new Array(n + 1).join(" ");
    }
    function parse(text, options) {
      var source = typeof text === "string" ? text : String(text == null ? "" : text);
      var mode = options && options.mode || "lenient";
      if (!source.trim()) {
        return { ok: false, empty: true, value: void 0, root: null, repairs: [], error: null, stats: { bytes: 0 } };
      }
      var parser = new Parser(source, mode);
      try {
        var root = parser.parseValue(1);
        parser.skipSpace();
        if (parser.i < parser.len) {
          var trailingFrom = parser.i;
          if (!parser.lenient) parser.error("\u6839\u8282\u70B9\u4E4B\u540E\u8FD8\u6709\u591A\u4F59\u5185\u5BB9");
          parser.skipSpace();
          if (parser.t[parser.i] === ",") {
            parser.i += 1;
            parser.skipSpace();
          }
          var rest = parser.t.slice(parser.i);
          var looksLikeMore = /^[{\["']/.test(rest) || /^-?\d/.test(rest) || /^(?:true|false|null)\b/.test(rest) || /^[A-Za-z_$][\w$]*\s*:/.test(rest);
          if (!looksLikeMore) {
            return StringResult(source, parser.repairs, parser.stats);
          }
          var items = [root];
          while (parser.i < parser.len) {
            parser.skipSpace();
            if (parser.t[parser.i] === ",") {
              parser.i += 1;
              parser.skipSpace();
            }
            if (parser.i >= parser.len) break;
            var keyPrefix = /^[A-Za-z_$][\w$]*\s*:/.exec(parser.t.slice(parser.i));
            if (keyPrefix) {
              parser.i += keyPrefix[0].length;
              parser.skipSpace();
            }
            items.push(parser.parseValue(1));
            parser.skipSpace();
          }
          parser.repair("multi-value", 0, source.length, "\u9876\u5C42\u6709\u591A\u4E2A\u503C\uFF0C\u5DF2\u5408\u5E76\u4E3A\u6570\u7EC4");
          root = { type: "array", items, start: 0, end: source.length, implicit: true };
        }
        return {
          ok: true,
          value: toValue(root),
          root,
          repairs: parser.repairs,
          error: null,
          stats: parser.stats
        };
      } catch (error) {
        if (!(error instanceof ParseError)) throw error;
        var at = typeof error.offset === "number" ? error.offset : 0;
        var place = lineOf(source, at);
        return {
          ok: false,
          value: void 0,
          root: null,
          repairs: parser.repairs,
          error: { message: error.message, offset: at, line: place.line, column: place.column },
          stats: parser.stats
        };
      }
    }
    function StringResult(source, repairs, stats) {
      return {
        ok: true,
        value: source,
        root: { type: "string", value: source, raw: null, start: 0, end: source.length },
        repairs: repairs.concat([{ kind: "plain-text", start: 0, end: source.length, message: "\u5185\u5BB9\u4E0D\u662F JSON\uFF0C\u5DF2\u6309\u7EAF\u6587\u672C\u5904\u7406" }]),
        error: null,
        stats
      };
    }
    function formatText(text, options) {
      var parsed = parse(text, options);
      if (!parsed.ok) return parsed;
      var indent = indentText(options && options.indent);
      return {
        ok: true,
        value: parsed.value,
        text: serialize(parsed.root, indent, 0),
        repairs: parsed.repairs,
        error: null,
        stats: parsed.stats
      };
    }
    function minifyText(text, options) {
      var parsed = parse(text, options);
      if (!parsed.ok) return parsed;
      return {
        ok: true,
        value: parsed.value,
        text: serialize(parsed.root, "", 0),
        repairs: parsed.repairs,
        error: null,
        stats: parsed.stats
      };
    }
    function stringifyText(text, options) {
      var parsed = parse(text, options);
      if (!parsed.ok) return parsed;
      return {
        ok: true,
        text: JSON.stringify(serialize(parsed.root, "", 0)),
        repairs: parsed.repairs,
        error: null,
        stats: parsed.stats
      };
    }
    function unescapeText(text) {
      var source = String(text == null ? "" : text).trim();
      if (!source) return { ok: false, error: { message: "\u5185\u5BB9\u4E3A\u7A7A" } };
      if (source[0] !== '"' || source[source.length - 1] !== '"') {
        return { ok: false, error: { message: "\u5F53\u524D\u5185\u5BB9\u4E0D\u662F\u5B57\u7B26\u4E32\u5B57\u9762\u91CF\uFF08\u9700\u8981\u4EE5\u53CC\u5F15\u53F7\u5305\u88F9\uFF09" } };
      }
      try {
        var value = JSON.parse(source);
        if (typeof value !== "string") return { ok: false, error: { message: "\u89E3\u51FA\u6765\u7684\u4E0D\u662F\u5B57\u7B26\u4E32" } };
        return { ok: true, text: value };
      } catch (error) {
        return { ok: false, error: { message: "\u8F6C\u4E49\u5199\u6CD5\u4E0D\u5408\u6CD5\uFF1A" + (error && error.message ? error.message : "\u65E0\u6CD5\u89E3\u6790") } };
      }
    }
    function deepParseValue(value, maxDepth) {
      var state = { count: 0, depth: 0 };
      var limit = typeof maxDepth === "number" && maxDepth > 0 ? maxDepth : LIMITS.deepDepth;
      function walk(node, depth) {
        if (depth > limit) return node;
        if (typeof node === "string") {
          var trimmed = node.trim();
          if (trimmed.length > 1 && (trimmed[0] === "{" || trimmed[0] === "[") && trimmed.length <= LIMITS.deepBytes) {
            var inner = parse(trimmed, { mode: "lenient" });
            if (inner.ok && inner.root && (inner.root.type === "object" || inner.root.type === "array")) {
              state.count += 1;
              if (depth + 1 > state.depth) state.depth = depth + 1;
              return walk(inner.value, depth + 1);
            }
          }
          return node;
        }
        if (Array.isArray(node)) {
          return node.map(function(item) {
            return walk(item, depth);
          });
        }
        if (node && typeof node === "object") {
          var out = {};
          Object.keys(node).forEach(function(key) {
            Object.defineProperty(out, key, { value: walk(node[key], depth), writable: true, enumerable: true, configurable: true });
          });
          return out;
        }
        return node;
      }
      var result = walk(value, 0);
      return { value: result, count: state.count, depth: state.depth };
    }
    function deepParseText(text, options) {
      var parsed = parse(text, options);
      if (!parsed.ok) return parsed;
      var deep = deepParseValue(parsed.value, LIMITS.deepDepth);
      var root = toAst(deep.value, 0);
      var indent = indentText(options && options.indent);
      return {
        ok: true,
        value: deep.value,
        text: serialize(root, indent, 0),
        count: deep.count,
        depth: deep.depth,
        repairs: parsed.repairs,
        error: null,
        stats: parsed.stats
      };
    }
    function toAst(value, depth) {
      if (depth > LIMITS.depth) throw new Error("\u9012\u5F52\u89E3\u6790\u7ED3\u679C\u8FC7\u6DF1");
      if (Array.isArray(value)) {
        return { type: "array", items: value.map(function(item) {
          return toAst(item, depth + 1);
        }) };
      }
      if (value && typeof value === "object") {
        return {
          type: "object",
          entries: Object.keys(value).map(function(key) {
            return { key, keyRaw: JSON.stringify(key), value: toAst(value[key], depth + 1) };
          })
        };
      }
      if (typeof value === "string") return { type: "string", value, raw: JSON.stringify(value) };
      if (typeof value === "number") return { type: "number", value, raw: String(value) };
      if (typeof value === "boolean") return { type: "bool", value };
      return { type: "null", value: null };
    }
    function tokenize(text) {
      var t = typeof text === "string" ? text : String(text == null ? "" : text);
      if (t.length > LIMITS.highlight) return [{ start: 0, end: t.length, type: "plain" }];
      var out = [];
      var i = 0;
      var n = t.length;
      function push(start2, end2, type) {
        if (end2 > start2) out.push({ start: start2, end: end2, type });
      }
      function afterSpaces(pos) {
        var j = pos;
        while (j < n && /\s/.test(t[j])) j += 1;
        return j;
      }
      while (i < n) {
        var ch = t[i];
        if (/\s/.test(ch)) {
          i += 1;
          continue;
        }
        if (ch === "/" && t[i + 1] === "/") {
          var lineStart = i;
          while (i < n && t[i] !== "\n") i += 1;
          push(lineStart, i, "comment");
          continue;
        }
        if (ch === "/" && t[i + 1] === "*") {
          var close = t.indexOf("*/", i + 2);
          var end = close < 0 ? n : close + 2;
          push(i, end, "comment");
          i = end;
          continue;
        }
        if (ch === '"' || ch === "'") {
          var start = i;
          i += 1;
          while (i < n) {
            if (t[i] === "\\") {
              i += 2;
              continue;
            }
            if (t[i] === ch) {
              i += 1;
              break;
            }
            if (t[i] === "\n") break;
            i += 1;
          }
          var isKey = t[afterSpaces(i)] === ":";
          push(start, i, isKey ? "key" : "string");
          continue;
        }
        if (ch >= "0" && ch <= "9" || ch === "-" || ch === "+") {
          var numStart = i;
          i += 1;
          while (i < n && /[0-9eE+\-.]/.test(t[i])) i += 1;
          push(numStart, i, "number");
          continue;
        }
        if (/[A-Za-z_$]/.test(ch)) {
          var wordStart = i;
          while (i < n && /[A-Za-z0-9_$]/.test(t[i])) i += 1;
          var word = t.slice(wordStart, i);
          var nextIsColon = t[afterSpaces(i)] === ":";
          if (nextIsColon) push(wordStart, i, "key");
          else if (/^(true|false|null|NaN|Infinity|undefined)$/.test(word)) push(wordStart, i, "literal");
          else push(wordStart, i, "key");
          continue;
        }
        push(i, i + 1, "punct");
        i += 1;
      }
      return out;
    }
    module2.exports = {
      LIMITS,
      tokenize,
      parse,
      toValue,
      serialize,
      formatText,
      minifyText,
      stringifyText,
      unescapeText,
      deepParseValue,
      deepParseText,
      toAst,
      indentText
    };
  }
});

// packages/addons/devtools/client/units/json/io.cjs
var require_io = __commonJS({
  "packages/addons/devtools/client/units/json/io.cjs"(exports2, module2) {
    "use strict";
    var MAX_IMPORT_BYTES = 20 * 1024 * 1024;
    var ACCEPT = [
      ".json",
      ".jsonc",
      ".json5",
      ".jsonl",
      ".ndjson",
      ".txt",
      ".log",
      ".csv",
      ".xml",
      ".yaml",
      ".yml"
    ].join(",");
    function readTextFile(file, limitBytes) {
      var limit = typeof limitBytes === "number" ? limitBytes : MAX_IMPORT_BYTES;
      return new Promise(function(resolve, reject) {
        if (!file) {
          reject(new Error("no-file"));
          return;
        }
        if (typeof file.size === "number" && file.size > limit) {
          reject(new Error("too-big"));
          return;
        }
        var reader = new FileReader();
        reader.onload = function() {
          resolve(String(reader.result == null ? "" : reader.result));
        };
        reader.onerror = function() {
          reject(new Error("read-failed"));
        };
        reader.readAsText(file);
      });
    }
    function downloadText(fileName, text, mime) {
      var name = String(fileName || "data.json");
      var blob = new Blob([String(text == null ? "" : text)], { type: mime || "application/json;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = name;
      anchor.style.display = "none";
      (document.body || document.documentElement).appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(function() {
        URL.revokeObjectURL(url);
      }, 1e3);
    }
    module2.exports = {
      MAX_IMPORT_BYTES,
      ACCEPT,
      readTextFile,
      downloadText
    };
  }
});

// packages/addons/devtools/client/units/json/editor.cjs
var require_editor = __commonJS({
  "packages/addons/devtools/client/units/json/editor.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var engine = require_engine();
    var LINE_HEIGHT = 20;
    function countLines(text) {
      if (!text) return 1;
      var n = 1;
      for (var i = 0; i < text.length; i += 1) if (text.charCodeAt(i) === 10) n += 1;
      return n;
    }
    function caretLineColumn(text, offset) {
      var before = text.slice(0, Math.max(0, Math.min(offset, text.length)));
      var line = before.split("\n").length;
      var column = before.length - before.lastIndexOf("\n");
      return { line, column };
    }
    function segments(text, tokens) {
      var out = [];
      var at = 0;
      for (var i = 0; i < tokens.length; i += 1) {
        var token = tokens[i];
        if (token.start > at) out.push({ text: text.slice(at, token.start), type: "" });
        out.push({ text: text.slice(token.start, token.end), type: token.type });
        at = token.end;
      }
      if (at < text.length) out.push({ text: text.slice(at), type: "" });
      return out;
    }
    var Editor = React2.forwardRef(function Editor2(props, ref) {
      var value = typeof props.value === "string" ? props.value : "";
      var readOnly = !!props.readOnly;
      var ariaLabel = props.ariaLabel || "JSON \u7F16\u8F91\u5668";
      var placeholder = props.placeholder || "";
      var indentUnit = props.indentUnit || "  ";
      var large = value.length > 2e5;
      var areaRef = React2.useRef(null);
      var preRef = React2.useRef(null);
      var gutterRef = React2.useRef(null);
      var composingRef = React2.useRef(false);
      var [composing, setComposing] = React2.useState(false);
      var [caret, setCaret] = React2.useState({ line: 1, column: 1 });
      var tokens = React2.useMemo(function() {
        return large ? [{ start: 0, end: value.length, type: "plain" }] : engine.tokenize(value);
      }, [value, large]);
      var lines = React2.useMemo(function() {
        var n = countLines(value);
        var out = new Array(n);
        for (var i2 = 1; i2 <= n; i2 += 1) out[i2 - 1] = String(i2);
        return out.join("\n");
      }, [value]);
      React2.useEffect(function() {
        var area = areaRef.current;
        if (!area) return;
        if (area.value !== value) area.value = value;
      }, [value]);
      function syncScroll() {
        var area = areaRef.current;
        if (!area) return;
        var shift = "translate(" + -area.scrollLeft + "px," + -area.scrollTop + "px)";
        if (preRef.current) preRef.current.style.transform = shift;
        if (gutterRef.current) gutterRef.current.style.transform = "translateY(" + -area.scrollTop + "px)";
      }
      React2.useEffect(function() {
        syncScroll();
      }, [value]);
      function notifyChange() {
        var area = areaRef.current;
        if (area && typeof props.onChange === "function") props.onChange(area.value);
      }
      function reportCaret() {
        var area = areaRef.current;
        if (!area) return;
        setCaret(caretLineColumn(area.value, area.selectionStart));
      }
      function insertText(text) {
        var area = areaRef.current;
        if (!area || readOnly) return;
        var start = area.selectionStart;
        var end = area.selectionEnd;
        area.setRangeText(text, start, end, "end");
        notifyChange();
        reportCaret();
      }
      function onKeyDown(event) {
        if (readOnly) return;
        if (event.key === "Tab") {
          event.preventDefault();
          var area = areaRef.current;
          if (!area) return;
          if (!event.shiftKey) {
            insertText(indentUnit);
            return;
          }
          var start = area.selectionStart;
          var lineStart = area.value.lastIndexOf("\n", start - 1) + 1;
          var before = area.value.slice(lineStart, start);
          var removable = 0;
          while (removable < indentUnit.length && before.charAt(before.length - 1 - removable) === " ") removable += 1;
          if (removable > 0) {
            area.setRangeText("", start - removable, start, "end");
            notifyChange();
            reportCaret();
          }
          return;
        }
        if (event.key === "Escape") {
          areaRef.current && areaRef.current.blur();
        }
      }
      function onCompositionStart() {
        composingRef.current = true;
        setComposing(true);
      }
      function onCompositionEnd() {
        composingRef.current = false;
        setComposing(false);
        notifyChange();
        reportCaret();
      }
      React2.useImperativeHandle(ref, function() {
        return {
          focus: function() {
            if (areaRef.current) areaRef.current.focus();
          },
          getValue: function() {
            return areaRef.current ? areaRef.current.value : "";
          },
          setValue: function(next) {
            if (areaRef.current) {
              areaRef.current.value = next;
              notifyChange();
            }
          },
          selectRange: function(start, end) {
            var area = areaRef.current;
            if (!area) return;
            area.focus();
            var safeStart = Math.max(0, Math.min(area.value.length, start || 0));
            var safeEnd = Math.max(safeStart, Math.min(area.value.length, typeof end === "number" ? end : safeStart));
            area.setSelectionRange(safeStart, safeEnd);
            var place = caretLineColumn(area.value, safeStart);
            var target = (place.line - 3) * LINE_HEIGHT;
            area.scrollTop = Math.max(0, target);
            syncScroll();
            reportCaret();
          },
          revealOffset: function(offset) {
            this.selectRange(offset, offset);
          }
        };
      });
      var body = segments(value, tokens);
      var children = [];
      for (var i = 0; i < body.length; i += 1) {
        var piece = body[i];
        children.push(
          piece.type ? h("span", { key: i, className: "wbdt-tk wbdt-tk-" + piece.type }, piece.text) : h(React2.Fragment, { key: i }, piece.text)
        );
      }
      return h(
        "div",
        {
          className: "wbdt-editor" + (readOnly ? " is-readonly" : "") + (composing ? " is-composing" : ""),
          style: props.style
        },
        h(
          "div",
          { className: "wbdt-gutter", "aria-hidden": "true" },
          h("pre", { className: "wbdt-gutter-inner", ref: gutterRef }, lines)
        ),
        h(
          "div",
          { className: "wbdt-code" },
          h(
            "pre",
            { className: "wbdt-pre", "aria-hidden": "true" },
            h("div", { className: "wbdt-pre-inner", ref: preRef }, children, "\n")
          ),
          h("textarea", {
            ref: areaRef,
            className: "wbdt-input",
            defaultValue: value,
            spellCheck: false,
            autoCapitalize: "off",
            autoCorrect: "off",
            autoComplete: "off",
            wrap: "off",
            readOnly,
            placeholder,
            "aria-label": ariaLabel,
            onInput: function() {
              notifyChange();
              syncScroll();
            },
            onScroll: syncScroll,
            onKeyDown,
            onKeyUp: reportCaret,
            onClick: reportCaret,
            onCompositionStart,
            onCompositionEnd
          })
        ),
        props.showStatus === false ? null : h(
          "div",
          { className: "wbdt-editor-foot" },
          h("span", null, "Ln " + caret.line + " : Col " + caret.column),
          h("span", null, value.length + " \u5B57\u7B26 \xB7 " + (value ? countLines(value) : 1) + " \u884C"),
          large ? h("span", { className: "wbdt-editor-warn" }, "\u5DF2\u8D85\u8FC7 20 \u4E07\u5B57\u7B26\uFF0C\u8BED\u6CD5\u9AD8\u4EAE\u5173\u95ED") : null
        )
      );
    });
    module2.exports = Editor;
    module2.exports.countLines = countLines;
    module2.exports.caretLineColumn = caretLineColumn;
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

// packages/addons/devtools/client/units/json/index.cjs
var require_json = __commonJS({
  "packages/addons/devtools/client/units/json/index.cjs"(exports2, module2) {
    "use strict";
    var DS = require_dropdown_select();
    var React2 = require("react");
    var engine = require_engine();
    var io = require_io();
    var Editor = require_editor();
    var C = require_common();
    var i18n = require_i18n();
    var session = require_session();
    var ui2 = require_icons2();
    var copyText = require_clipboard().copyText;
    function offsetToLine(text, offset) {
      var before = text.slice(0, Math.max(0, offset || 0));
      var line = before.split("\n").length;
      var column = before.length - before.lastIndexOf("\n");
      return { line, column };
    }
    function toolButton(h, C2, Icon2, name, label, onClick, options) {
      var opts = options || {};
      return h(
        C2.Btn,
        {
          key: opts.key || name,
          h,
          kind: opts.kind || "",
          title: opts.title || label,
          "aria-label": opts.title || label,
          onClick,
          disabled: opts.disabled
        },
        [
          h(Icon2, { key: "icon", name, size: 14 }),
          h("span", { key: "text", className: "wbdt-btn-text" }, label)
        ]
      );
    }
    module2.exports = function JsonUnit(props) {
      var h = props.h || React2.createElement;
      var lang = props.lang === "en" ? "en" : "zh";
      var T = i18n.pick(lang);
      var stacked = !!props.stacked;
      var Icon2 = ui2.Icon;
      var textState = session.useStored(React2, "json.textState", "");
      var text = textState[0], setText = textState[1];
      var modeState = session.useStored(React2, "json.modeState", "lenient");
      var mode = modeState[0], setMode = modeState[1];
      var indentState = session.useStored(React2, "json.indentState", 2);
      var indent = indentState[0], setIndent = indentState[1];
      var deferredState = session.useStored(React2, "json.deferredState", "");
      var deferred = deferredState[0], setDeferred = deferredState[1];
      var noticeState = React2.useState(null);
      var notice = noticeState[0], setNotice = noticeState[1];
      var repairOpenState = React2.useState(false);
      var repairOpen = repairOpenState[0], setRepairOpen = repairOpenState[1];
      var copyState = session.useStored(React2, "json.copyState", "");
      var copied = copyState[0], setCopied = copyState[1];
      var undoRef = React2.useRef([]);
      var redoRef = React2.useRef([]);
      var [historyTick, setHistoryTick] = React2.useState(0);
      var fileRef = React2.useRef(null);
      var editorRef = React2.useRef(null);
      var clearArmedRef = React2.useRef(false);
      React2.useEffect(
        function() {
          var delay = text.length > 2e5 ? 400 : 120;
          var timer = setTimeout(function() {
            setDeferred(text);
          }, delay);
          return function() {
            clearTimeout(timer);
          };
        },
        [text]
      );
      var parsed = React2.useMemo(
        function() {
          return engine.formatText(deferred, { mode, indent });
        },
        [deferred, mode, indent]
      );
      var repairs = parsed.repairs || [];
      var outputText = parsed.ok ? parsed.text : "";
      function pushUndo(previous) {
        undoRef.current.push(previous);
        if (undoRef.current.length > 100) undoRef.current.shift();
        redoRef.current = [];
        setHistoryTick(historyTick + 1);
      }
      function applyText(next, message) {
        pushUndo(text);
        setText(next);
        setDeferred(next);
        if (message) setNotice(message);
      }
      function undo() {
        if (!undoRef.current.length) return;
        var previous = undoRef.current.pop();
        redoRef.current.push(text);
        setText(previous);
        setDeferred(previous);
        setNotice({ kind: "info", text: T.undo });
        setHistoryTick(historyTick + 1);
      }
      function redo() {
        if (!redoRef.current.length) return;
        var next = redoRef.current.pop();
        undoRef.current.push(text);
        setText(next);
        setDeferred(next);
        setNotice({ kind: "info", text: T.redo });
        setHistoryTick(historyTick + 1);
      }
      function transform(kind) {
        if (!text.trim()) return;
        var result;
        if (kind === "format") result = engine.formatText(text, { mode, indent });
        else if (kind === "minify") result = engine.minifyText(text, { mode });
        else if (kind === "stringify") result = engine.stringifyText(text, { mode });
        else if (kind === "unescape") result = engine.unescapeText(text);
        else result = engine.deepParseText(text, { mode, indent });
        if (!result.ok) {
          setNotice({ kind: "error", text: result.error && result.error.message || T.jsonError });
          return;
        }
        if (kind === "unescape") {
          applyText(result.text, { kind: "ok", text: T.unescapeDone });
          return;
        }
        if (kind === "deep") {
          if (!result.count) {
            setNotice({ kind: "info", text: T.deepNone });
            return;
          }
          applyText(result.text, { kind: "ok", text: T.deepDone + " \xB7 " + T.deepCount.replace("%s", String(result.count)) });
          return;
        }
        var labels = { format: T.format, minify: T.minify, stringify: T.stringify };
        applyText(result.text, { kind: "ok", text: labels[kind] || "" });
      }
      function copyOutput() {
        if (!outputText) return;
        copyText(outputText).then(function(ok) {
          setCopied(ok ? T.copied : T.copyFail);
          setTimeout(function() {
            setCopied("");
          }, 1600);
        });
      }
      function pasteFromClipboard() {
        if (!navigator.clipboard || !navigator.clipboard.readText) {
          setNotice({ kind: "error", text: T.pasteFail });
          return;
        }
        navigator.clipboard.readText().then(
          function(value) {
            if (value) {
              applyText(value);
            }
          },
          function() {
            setNotice({ kind: "error", text: T.pasteFail });
          }
        );
      }
      function clearInput() {
        if (!text) return;
        if (!clearArmedRef.current) {
          clearArmedRef.current = true;
          setNotice({ kind: "info", text: T.clearConfirm });
          setTimeout(function() {
            clearArmedRef.current = false;
          }, 2400);
          return;
        }
        clearArmedRef.current = false;
        applyText("");
        setNotice(null);
      }
      function onPickFile(event) {
        var file = event.target.files && event.target.files[0];
        event.target.value = "";
        if (!file) return;
        io.readTextFile(file, io.MAX_IMPORT_BYTES).then(
          function(content) {
            applyText(content, { kind: "ok", text: T.importDone.replace("%s", file.name) });
          },
          function(error2) {
            setNotice({ kind: "error", text: error2 && error2.message === "too-big" ? T.importTooBig : T.importFail });
          }
        );
      }
      function exportOutput() {
        var body = outputText || text;
        if (!body) return;
        var stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").slice(0, 15);
        io.downloadText("devtools-" + stamp + ".json", body);
        setNotice({ kind: "ok", text: T.exportDone });
      }
      var modeButtons = [
        { id: "strict", label: T.strict, title: T.modeStrict },
        { id: "jsonc", label: T.jsonc, title: T.modeJsonc },
        { id: "lenient", label: T.lenient, title: T.modeLenient }
      ].map(function(item) {
        return h(
          "button",
          {
            key: item.id,
            type: "button",
            className: "wbdt-seg" + (mode === item.id ? " is-on" : ""),
            title: item.title,
            "aria-pressed": mode === item.id,
            onClick: function() {
              setMode(item.id);
            }
          },
          item.label
        );
      });
      var statusPill = parsed.empty ? null : parsed.ok ? h(C.Pill, { h, kind: "ok" }, T.jsonOk) : h(C.Pill, { h, kind: "error" }, T.jsonError);
      var repairPill = repairs.length > 0 ? h(
        "button",
        {
          type: "button",
          className: "wbdt-repair-pill",
          onClick: function() {
            setRepairOpen(!repairOpen);
          },
          title: T.jsonRepairList
        },
        T.jsonRepairs + " " + repairs.length
      ) : null;
      var error = parsed.ok ? null : parsed.error;
      var errorBar = error ? h(
        "div",
        { className: "wbdt-errorbar", role: "status" },
        h(Icon2, { name: "alert", size: 14 }),
        h("span", { className: "wbdt-errorbar-text" }, T.jsonError + "\uFF1A" + error.message),
        h("span", { className: "wbdt-errorbar-pos" }, "\u7B2C " + error.line + " \u884C \u7B2C " + error.column + " \u5217"),
        h(
          C.Btn,
          {
            h,
            kind: "ghost",
            onClick: function() {
              if (editorRef.current) editorRef.current.selectRange(error.offset, error.offset + 1);
            }
          },
          T.jumpTo
        )
      ) : null;
      var repairPanel = repairOpen && repairs.length ? h(
        "div",
        { className: "wbdt-repair-panel" },
        h("div", { className: "wbdt-repair-head" }, T.jsonRepairList),
        h(
          "ul",
          null,
          repairs.slice(0, 30).map(function(item, index) {
            var place = offsetToLine(deferred, item.start);
            return h(
              "li",
              { key: index },
              h("span", { className: "wbdt-repair-pos" }, place.line + ":" + place.column),
              h("span", null, item.message)
            );
          })
        ),
        repairs.length > 30 ? h("div", { className: "wbdt-repair-more" }, "\u2026 +" + (repairs.length - 30)) : null
      ) : null;
      var sizeHint = T.sizeHint.replace("%s", String((deferred || "").length)).replace("%s", String((deferred || "").split("\n").length));
      return h(
        "div",
        { className: "wbdt-json-unit" },
        h(
          "div",
          { className: "wbdt-toolbar" },
          h("div", { className: "wbdt-seg-group", role: "group", "aria-label": T.jsonInput }, modeButtons),
          h(
            "label",
            { className: "wbdt-inline-field" },
            h("span", null, T.indent),
            h(
              DS.Select,
              {
                value: String(indent),
                className: "wbdt-select",
                onChange: function(event) {
                  var raw = event.target.value;
                  setIndent(raw === "tab" ? "	" : Number(raw));
                }
              },
              [1, 2, 3, 4].map(function(n) {
                return h("option", { key: n, value: String(n) }, String(n) + " \u7A7A\u683C");
              }),
              h("option", { key: "tab", value: "tab" }, "Tab")
            )
          ),
          h("div", { className: "wbdt-toolbar-sep" }),
          toolButton(h, C, Icon2, "rotate-ccw", T.format, function() {
            transform("format");
          }),
          toolButton(h, C, Icon2, "minimize-2", T.minify, function() {
            transform("minify");
          }),
          toolButton(h, C, Icon2, "text-quote", T.stringify, function() {
            transform("stringify");
          }),
          toolButton(h, C, Icon2, "quote", T.unescape, function() {
            transform("unescape");
          }),
          toolButton(h, C, Icon2, "layers", T.deepParse, function() {
            transform("deep");
          }),
          h("div", { className: "wbdt-toolbar-sep" }),
          toolButton(
            h,
            C,
            Icon2,
            "undo-2",
            T.undo,
            undo,
            { key: "undo", disabled: !undoRef.current.length }
          ),
          toolButton(
            h,
            C,
            Icon2,
            "redo-2",
            T.redo,
            redo,
            { key: "redo", disabled: !redoRef.current.length }
          ),
          h("div", { className: "wbdt-toolbar-grow" }),
          toolButton(h, C, Icon2, "eraser", T.clear, clearInput, { key: "clear", kind: "ghost", disabled: !text }),
          toolButton(h, C, Icon2, "copy", T.paste, pasteFromClipboard, { key: "paste", kind: "ghost", title: T.paste }),
          toolButton(
            h,
            C,
            Icon2,
            "upload",
            T.importFile,
            function() {
              if (fileRef.current) fileRef.current.click();
            },
            { key: "import", kind: "ghost" }
          ),
          toolButton(
            h,
            C,
            Icon2,
            "download",
            T.exportFile,
            exportOutput,
            { key: "export", kind: "ghost", disabled: !outputText && !text }
          ),
          h("input", {
            key: "file",
            ref: fileRef,
            type: "file",
            accept: io.ACCEPT,
            style: { display: "none" },
            onChange: onPickFile
          })
        ),
        errorBar,
        notice ? h(C.Notice, {
          h,
          kind: notice.kind === "error" ? "error" : notice.kind,
          text: notice.text
        }) : null,
        h(
          "div",
          { className: "wbdt-json-status" },
          statusPill,
          repairPill,
          h("span", { className: "wbdt-status-hint" }, sizeHint),
          copied ? h("span", { className: "wbdt-status-copied" }, copied) : null
        ),
        repairPanel,
        h(
          "div",
          { className: "wbdt-panes" + (stacked ? " is-stacked" : "") },
          h(
            "section",
            { className: "wbdt-pane" },
            h(
              "header",
              { className: "wbdt-pane-head" },
              h("span", { className: "wbdt-pane-title" }, T.jsonInput),
              h("span", { className: "wbdt-pane-tip" }, mode === "jsonc" ? T.jsoncTip : "")
            ),
            h(Editor, {
              ref: editorRef,
              value: text,
              onChange: setText,
              ariaLabel: T.jsonInput,
              placeholder: T.jsonPlaceholder,
              indentUnit: typeof indent === "number" ? new Array(indent + 1).join(" ") : "	",
              style: { height: "100%" }
            })
          ),
          h(
            "section",
            { className: "wbdt-pane" },
            h(
              "header",
              { className: "wbdt-pane-head" },
              h("span", { className: "wbdt-pane-title" }, T.jsonOutput),
              h(
                "span",
                { className: "wbdt-pane-actions" },
                h(
                  C.Btn,
                  { h, kind: "ghost", onClick: copyOutput, disabled: !outputText, title: T.copy },
                  T.copy
                )
              )
            ),
            h(Editor, {
              value: outputText,
              readOnly: true,
              ariaLabel: T.jsonOutput,
              placeholder: parsed.empty ? T.jsonEmpty : "",
              showStatus: false,
              style: { height: "100%" }
            })
          )
        )
      );
    };
  }
});

// packages/addons/devtools/client/units/convert/yaml.cjs
var require_yaml = __commonJS({
  "packages/addons/devtools/client/units/convert/yaml.cjs"(exports2, module2) {
    "use strict";
    var NULL_WORDS = ["null", "Null", "NULL", "~"];
    var TRUE_WORDS = ["true", "True", "TRUE"];
    var FALSE_WORDS = ["false", "False", "FALSE"];
    var NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
    var UNSAFE_KEY_RE = /^[\d\-?:,[\]{}#&*!|>'"%@`\s]/;
    var PLAIN_SAFE_RE = /^[A-Za-z_][\w\-./ ]*$/;
    function YamlError(message, lineNo, column) {
      this.name = "YamlError";
      this.message = message;
      this.line = lineNo;
      this.column = column || 1;
    }
    YamlError.prototype = Object.create(Error.prototype);
    function fail(message, lineNo, column) {
      throw new YamlError(message, lineNo, column);
    }
    function stripComment(text) {
      var quote = null;
      for (var i = 0; i < text.length; i += 1) {
        var ch = text[i];
        if (quote) {
          if (quote === '"' && ch === "\\") i += 1;
          else if (ch === quote) quote = null;
          continue;
        }
        if (ch === '"' || ch === "'") {
          quote = ch;
          continue;
        }
        if (ch === "#" && (i === 0 || text[i - 1] === " " || text[i - 1] === "	")) {
          return text.slice(0, i).replace(/\s+$/, "");
        }
      }
      return text.replace(/\s+$/, "");
    }
    function findColon(text) {
      var quote = null;
      var depth = 0;
      for (var i = 0; i < text.length; i += 1) {
        var ch = text[i];
        if (quote) {
          if (quote === '"' && ch === "\\") i += 1;
          else if (ch === quote) quote = null;
          continue;
        }
        if (ch === '"' || ch === "'") quote = ch;
        else if (ch === "[" || ch === "{") depth += 1;
        else if (ch === "]" || ch === "}") depth -= 1;
        else if (ch === ":" && depth === 0 && (i === text.length - 1 || text[i + 1] === " ")) return i;
      }
      return -1;
    }
    function unquoteDouble(raw) {
      var inner = raw.slice(1, -1);
      if (inner.indexOf("\\") < 0) return inner;
      try {
        return JSON.parse('"' + inner + '"');
      } catch (error) {
        return inner.replace(/\\(["\\/])/g, "$1").replace(/\\n/g, "\n").replace(/\\t/g, "	");
      }
    }
    function unquoteSingle(raw) {
      return raw.slice(1, -1).replace(/''/g, "'");
    }
    function parseScalar(raw) {
      var text = raw.trim();
      if (text === "") return null;
      if (text[0] === '"' && text[text.length - 1] === '"' && text.length >= 2) return unquoteDouble(text);
      if (text[0] === "'" && text[text.length - 1] === "'" && text.length >= 2) return unquoteSingle(text);
      if (NULL_WORDS.indexOf(text) >= 0) return null;
      if (TRUE_WORDS.indexOf(text) >= 0) return true;
      if (FALSE_WORDS.indexOf(text) >= 0) return false;
      if (NUMBER_RE.test(text)) return Number(text);
      if (text[0] === "&" || text[0] === "*") fail("\u4E0D\u652F\u6301\u951A\u70B9\u4E0E\u522B\u540D\uFF08" + text[0] + "\uFF09", 0, 1);
      if (text[0] === "!") fail("\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6807\u7B7E\uFF08!\uFF09", 0, 1);
      return text;
    }
    function parseFlow(text, lineNo) {
      var pos = 0;
      function skip() {
        while (pos < text.length && (text[pos] === " " || text[pos] === "	")) pos += 1;
      }
      function readValue() {
        skip();
        var ch = text[pos];
        if (ch === "[" || ch === "{") return readCollection();
        if (ch === '"' || ch === "'") {
          var quote = ch;
          var start = pos;
          pos += 1;
          while (pos < text.length) {
            if (text[pos] === "\\" && quote === '"') pos += 2;
            else if (text[pos] === quote) {
              if (quote === "'" && text[pos + 1] === "'") pos += 2;
              else break;
            } else pos += 1;
          }
          if (pos >= text.length) fail("\u5F15\u53F7\u6CA1\u6709\u95ED\u5408", lineNo, start + 1);
          pos += 1;
          return parseScalar(text.slice(start, pos));
        }
        var from = pos;
        while (pos < text.length && text[pos] !== "," && text[pos] !== "]" && text[pos] !== "}") pos += 1;
        return parseScalar(text.slice(from, pos));
      }
      function readCollection() {
        var isSeq = text[pos] === "[";
        var close = isSeq ? "]" : "}";
        pos += 1;
        var result = isSeq ? [] : {};
        skip();
        if (text[pos] === close) {
          pos += 1;
          return result;
        }
        while (pos < text.length) {
          skip();
          if (isSeq) {
            result.push(readValue());
          } else {
            var keyStart = pos;
            if (text[pos] === '"' || text[pos] === "'") {
              readValue();
              var keyRaw = text.slice(keyStart, pos);
              var key = String(parseScalar(keyRaw));
              skip();
              if (text[pos] === ":") pos += 1;
              result[key] = readValue();
            } else {
              while (pos < text.length && text[pos] !== ":" && text[pos] !== "}" && text[pos] !== ",") pos += 1;
              var plainKey = String(parseScalar(text.slice(keyStart, pos)));
              if (text[pos] === ":") pos += 1;
              result[plainKey] = readValue();
            }
          }
          skip();
          if (text[pos] === ",") {
            pos += 1;
            continue;
          }
          if (text[pos] === close) {
            pos += 1;
            return result;
          }
          fail("\u6D41\u5F0F\u5199\u6CD5\u7F3A\u5C11 , \u6216 " + close, lineNo, pos + 1);
        }
        fail("\u6D41\u5F0F\u5199\u6CD5\u6CA1\u6709\u95ED\u5408", lineNo, pos + 1);
      }
      var value = readValue();
      skip();
      if (pos < text.length) fail("\u6D41\u5F0F\u5199\u6CD5\u540E\u9762\u8FD8\u6709\u591A\u4F59\u5185\u5BB9", lineNo, pos + 1);
      return value;
    }
    function parse(text) {
      var source = String(text == null ? "" : text).replace(/\r\n?/g, "\n").replace(/^\uFEFF/, "");
      var lines = [];
      source.split("\n").forEach(function(raw, index) {
        var no = index + 1;
        var stripped = stripComment(raw);
        if (!stripped.trim()) {
          lines.push({ no, blank: true, indent: 0, text: "" });
          return;
        }
        var body = stripped.replace(/^\t+/, function(tabs) {
          return " ".repeat(tabs.length);
        });
        var indent = body.match(/^ */)[0].length;
        lines.push({ no, indent, text: body.slice(indent) });
      });
      while (lines.length && (lines[0].blank || lines[0].text === "---")) lines.shift();
      var end = lines.findIndex(function(line) {
        return line.text === "...";
      });
      if (end >= 0) lines = lines.slice(0, end);
      while (lines.length && lines[lines.length - 1].blank) lines.pop();
      if (!lines.length) return { ok: true, value: null };
      function blockScalar(startIndex, header, parentIndent, lineNo) {
        var chomp = header.indexOf("-") >= 0 ? "strip" : header.indexOf("+") >= 0 ? "keep" : "";
        var folded = header[0] === ">";
        var collected = [];
        var j = startIndex;
        while (j < lines.length && (lines[j].blank || lines[j].indent > parentIndent)) {
          collected.push(lines[j]);
          j += 1;
        }
        var indents = collected.filter(function(line) {
          return !line.blank;
        }).map(function(line) {
          return line.indent;
        });
        var base = indents.length ? Math.min.apply(null, indents) : parentIndent + 2;
        var body = collected.map(function(line) {
          return line.blank ? "" : line.text.slice(Math.max(0, line.indent - base));
        });
        var value;
        if (folded) {
          var paragraphs = [];
          var current = [];
          body.forEach(function(lineText) {
            if (lineText === "") {
              if (current.length) {
                paragraphs.push(current.join(" "));
                current = [];
              }
            } else {
              current.push(lineText);
            }
          });
          if (current.length) paragraphs.push(current.join(" "));
          value = paragraphs.join("\n");
        } else {
          value = body.join("\n");
        }
        if (chomp === "keep") value += "\n";
        else if (chomp === "") value = value.replace(/\n+$/, "") + (value ? "\n" : "");
        return { value, index: j, lineNo };
      }
      function parseNode(index, indent) {
        while (index < lines.length && lines[index].blank) index += 1;
        var line = lines[index];
        if (!line) return { value: null, index };
        var text2 = line.text;
        if (text2 === "-" || text2.startsWith("- ")) return parseSequence(index, indent);
        if (findColon(text2) >= 0) return parseMapping(index, indent);
        if (text2[0] === "[" || text2[0] === "{") return { value: parseFlow(text2, line.no), index: index + 1 };
        if (text2[0] === "|" || text2[0] === ">") {
          var block = blockScalar(index + 1, text2, indent, line.no);
          return { value: block.value, index: block.index };
        }
        return { value: parseScalar(text2), index: index + 1 };
      }
      function parseMapping(index, indent) {
        var obj = {};
        var i = index;
        while (i < lines.length) {
          var line = lines[i];
          if (line.blank) {
            i += 1;
            continue;
          }
          if (line.indent < indent) break;
          if (line.indent > indent) fail("\u7F29\u8FDB\u4E0D\u4E00\u81F4\uFF08\u591A\u51FA " + (line.indent - indent) + " \u4E2A\u7A7A\u683C\uFF09", line.no, line.indent + 1);
          if (line.text === "-" || line.text.startsWith("- ")) break;
          var colon = findColon(line.text);
          if (colon < 0) fail("\u8FD9\u91CC\u9700\u8981\u300C\u952E: \u503C\u300D", line.no, 1);
          var rawKey = line.text.slice(0, colon).trim();
          if (!rawKey) fail("\u952E\u4E0D\u80FD\u4E3A\u7A7A", line.no, 1);
          var key = unquoteKey(rawKey);
          var rest = line.text.slice(colon + 1).trim();
          if (rest === "") {
            var next = i + 1;
            while (next < lines.length && lines[next].blank) next += 1;
            if (next < lines.length && lines[next].indent > indent) {
              var child = parseNode(next, lines[next].indent);
              obj[key] = child.value;
              i = child.index;
            } else {
              obj[key] = null;
              i = next;
            }
            continue;
          }
          if (rest[0] === "|" || rest[0] === ">") {
            var block = blockScalar(i + 1, rest, line.indent, line.no);
            obj[key] = block.value;
            i = block.index;
            continue;
          }
          if (rest[0] === "[" || rest[0] === "{") {
            obj[key] = parseFlow(rest, line.no);
            i += 1;
            continue;
          }
          obj[key] = parseScalar(rest);
          i += 1;
        }
        return { value: obj, index: i };
      }
      function parseSequence(index, indent) {
        var list = [];
        var i = index;
        while (i < lines.length) {
          var line = lines[i];
          if (line.blank) {
            i += 1;
            continue;
          }
          if (line.indent < indent) break;
          if (line.indent > indent) fail("\u7F29\u8FDB\u4E0D\u4E00\u81F4\uFF08\u591A\u51FA " + (line.indent - indent) + " \u4E2A\u7A7A\u683C\uFF09", line.no, line.indent + 1);
          if (line.text !== "-" && !line.text.startsWith("- ")) break;
          var rest = line.text === "-" ? "" : line.text.slice(2).trim();
          if (rest === "") {
            var next = i + 1;
            while (next < lines.length && lines[next].blank) next += 1;
            if (next < lines.length && lines[next].indent > indent) {
              var child = parseNode(next, lines[next].indent);
              list.push(child.value);
              i = child.index;
            } else {
              list.push(null);
              i = next;
            }
            continue;
          }
          var virtualIndent = indent + 2;
          lines[i] = { no: line.no, indent: virtualIndent, text: rest };
          if (rest[0] === "|" || rest[0] === ">") {
            var block = blockScalar(i + 1, rest, line.indent, line.no);
            list.push(block.value);
            i = block.index;
            continue;
          }
          if (rest[0] === "[" || rest[0] === "{") {
            list.push(parseFlow(rest, line.no));
            i += 1;
            continue;
          }
          if (findColon(rest) >= 0 || rest === "-" || rest.startsWith("- ")) {
            var item = parseNode(i, virtualIndent);
            list.push(item.value);
            i = item.index;
            continue;
          }
          list.push(parseScalar(rest));
          i += 1;
        }
        return { value: list, index: i };
      }
      function unquoteKey(raw) {
        if (raw[0] === '"' && raw[raw.length - 1] === '"' && raw.length >= 2) return unquoteDouble(raw);
        if (raw[0] === "'" && raw[raw.length - 1] === "'" && raw.length >= 2) return unquoteSingle(raw);
        return raw;
      }
      try {
        var result = parseNode(0, 0);
        var restIndex = result.index;
        while (restIndex < lines.length && lines[restIndex].blank) restIndex += 1;
        if (restIndex < lines.length) {
          fail("\u7B2C " + lines[restIndex].no + " \u884C\u7684\u7F29\u8FDB\u6216\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790", lines[restIndex].no, 1);
        }
        return { ok: true, value: result.value };
      } catch (error) {
        if (!(error instanceof YamlError)) throw error;
        return { ok: false, error: { message: error.message, line: error.line, column: error.column } };
      }
    }
    function scalarToYaml(value) {
      if (value === null || value === void 0) return "null";
      if (typeof value === "boolean") return value ? "true" : "false";
      if (typeof value === "number") return Number.isFinite(value) ? String(value) : "null";
      var text = String(value);
      if (!text) return '""';
      var needsQuote = UNSAFE_KEY_RE.test(text) || /[:#\n\t"',[\]{}&*!|>%@`]/.test(text) || /\s$/.test(text) || NULL_WORDS.indexOf(text) >= 0 || TRUE_WORDS.indexOf(text) >= 0 || FALSE_WORDS.indexOf(text) >= 0 || NUMBER_RE.test(text) || /^(?:-|\?|:)$/.test(text);
      return needsQuote ? JSON.stringify(text) : text;
    }
    function keyToYaml(key) {
      var text = String(key);
      if (!text) return '""';
      var needsQuote = !PLAIN_SAFE_RE.test(text) || /^(?:true|false|null|~)$/i.test(text) || NUMBER_RE.test(text) || UNSAFE_KEY_RE.test(text);
      return needsQuote ? JSON.stringify(text) : text;
    }
    function stringify(value) {
      var out = [];
      function emit(val, indent) {
        var pad = " ".repeat(indent);
        if (Array.isArray(val)) {
          if (!val.length) {
            out.push(pad + "[]");
            return;
          }
          val.forEach(function(item) {
            if (item !== null && typeof item === "object") {
              var nested = [];
              var saved = out;
              out = nested;
              emit(item, indent + 2);
              out = saved;
              var first = nested[0] !== void 0 ? nested[0].slice(indent + 2) : "";
              out.push(pad + "- " + first);
              nested.slice(1).forEach(function(line) {
                out.push(line);
              });
            } else {
              out.push(pad + "- " + scalarToYaml(item));
            }
          });
          return;
        }
        if (val !== null && typeof val === "object") {
          var keys = Object.keys(val);
          if (!keys.length) {
            out.push(pad + "{}");
            return;
          }
          keys.forEach(function(key) {
            var child = val[key];
            if (child !== null && typeof child === "object") {
              out.push(pad + keyToYaml(key) + ":");
              emit(child, indent + 2);
            } else {
              out.push(pad + keyToYaml(key) + ": " + scalarToYaml(child));
            }
          });
          return;
        }
        out.push(pad + scalarToYaml(val));
      }
      emit(value, 0);
      return out.join("\n") + "\n";
    }
    module2.exports = {
      parse,
      stringify,
      parseScalar,
      stripComment,
      findColon
    };
  }
});

// packages/addons/devtools/client/units/xml/xml.cjs
var require_xml = __commonJS({
  "packages/addons/devtools/client/units/xml/xml.cjs"(exports2, module2) {
    "use strict";
    var NAME_RE = /^[A-Za-z_:][-A-Za-z0-9_:.]*/;
    var NAME_FULL_RE = /^[A-Za-z_:][-A-Za-z0-9_:.]*$/;
    var NAMED_ENTITIES = { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'" };
    function lineColumn(text, offset) {
      var before = text.slice(0, offset);
      var last = before.lastIndexOf("\n");
      return { line: before.split("\n").length, column: offset - last };
    }
    function XmlError(message, offset) {
      this.name = "XmlError";
      this.message = message;
      this.offset = offset;
    }
    XmlError.prototype = Object.create(Error.prototype);
    function decodeEntities(raw) {
      if (raw.indexOf("&") < 0) return raw;
      return raw.replace(/&(#x?[0-9a-fA-F]+|[A-Za-z][A-Za-z0-9]*);/g, function(whole, body) {
        if (NAMED_ENTITIES[body]) return NAMED_ENTITIES[body];
        if (body[0] === "#") {
          var code = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
          if (isFinite(code) && code >= 0 && code <= 1114111) return String.fromCodePoint(code);
        }
        return whole;
      });
    }
    function escapeText(value) {
      return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    function escapeAttr(value) {
      return escapeText(value).replace(/"/g, "&quot;");
    }
    function parse(text) {
      var src = String(text == null ? "" : text).replace(/^\uFEFF/, "");
      var len = src.length;
      var i = 0;
      function place(offset) {
        return lineColumn(src, offset);
      }
      function fail(message, offset) {
        throw new XmlError(message, offset);
      }
      function skipSpace() {
        while (i < len && (src[i] === " " || src[i] === "\n" || src[i] === "	" || src[i] === "\r")) i += 1;
      }
      function readText() {
        var start = i;
        while (i < len && src[i] !== "<") i += 1;
        return { type: "text", value: decodeEntities(src.slice(start, i)), start, end: i };
      }
      function readComment() {
        var start = i;
        var end = src.indexOf("-->", i + 4);
        if (end < 0) fail("\u6CE8\u91CA\u6CA1\u6709\u95ED\u5408\uFF08\u7F3A\u5C11 -->\uFF09", start);
        var node = { type: "comment", value: src.slice(i + 4, end), start, end: end + 3 };
        i = end + 3;
        return node;
      }
      function readCdata() {
        var start = i;
        var end = src.indexOf("]]>", i + 9);
        if (end < 0) fail("CDATA \u6CA1\u6709\u95ED\u5408\uFF08\u7F3A\u5C11 ]]>\uFF09", start);
        var node = { type: "cdata", value: src.slice(i + 9, end), start, end: end + 3 };
        i = end + 3;
        return node;
      }
      function readProcessing() {
        var start = i;
        var end = src.indexOf("?>", i + 2);
        if (end < 0) fail("\u5904\u7406\u6307\u4EE4\u6CA1\u6709\u95ED\u5408\uFF08\u7F3A\u5C11 ?>\uFF09", start);
        var body = src.slice(i + 2, end);
        var node = { type: "pi", value: body, start, end: end + 2 };
        i = end + 2;
        return node;
      }
      function readDoctype() {
        var start = i;
        var depth = 0;
        while (i < len) {
          if (src[i] === "[") depth += 1;
          else if (src[i] === "]") depth -= 1;
          else if (src[i] === ">" && depth <= 0) {
            i += 1;
            return { type: "doctype", value: src.slice(start + 9, i - 1).trim(), start, end: i };
          }
          i += 1;
        }
        fail("DOCTYPE \u6CA1\u6709\u95ED\u5408", start);
      }
      function readName() {
        var match = NAME_RE.exec(src.slice(i));
        if (!match) fail("\u8FD9\u91CC\u9700\u8981\u6807\u7B7E\u540D", i);
        i += match[0].length;
        return match[0];
      }
      function readAttrValue() {
        var quote = src[i];
        if (quote !== '"' && quote !== "'") fail("\u5C5E\u6027\u503C\u5FC5\u987B\u7528\u5F15\u53F7\u5305\u8D77\u6765", i);
        var start = i + 1;
        var end = src.indexOf(quote, start);
        if (end < 0) fail("\u5C5E\u6027\u503C\u6CA1\u6709\u95ED\u5408", i);
        var raw = src.slice(start, end);
        i = end + 1;
        return decodeEntities(raw);
      }
      function readElement() {
        var start = i;
        i += 1;
        var name = readName();
        var attrs = [];
        var seen = {};
        while (i < len) {
          skipSpace();
          if (src[i] === "/" && src[i + 1] === ">") {
            i += 2;
            return { type: "element", name, attrs, children: [], selfClosed: true, start, end: i };
          }
          if (src[i] === ">") {
            i += 1;
            break;
          }
          var attrName = readName();
          if (Object.prototype.hasOwnProperty.call(seen, attrName)) fail("\u5C5E\u6027\u91CD\u590D\uFF1A" + attrName, i);
          seen[attrName] = true;
          skipSpace();
          if (src[i] !== "=") fail("\u5C5E\u6027 " + attrName + " \u7F3A\u5C11 =", i);
          i += 1;
          skipSpace();
          attrs.push({ name: attrName, value: readAttrValue() });
        }
        var children = [];
        while (i < len) {
          if (src[i] !== "<") {
            children.push(readText());
            continue;
          }
          if (src.startsWith("</", i)) {
            var closeStart = i;
            i += 2;
            var closeName = readName();
            skipSpace();
            if (src[i] !== ">") fail("\u7ED3\u675F\u6807\u7B7E\u6CA1\u6709\u95ED\u5408", i);
            i += 1;
            if (closeName !== name) fail("\u7ED3\u675F\u6807\u7B7E </" + closeName + "> \u4E0E\u5F00\u59CB\u6807\u7B7E <" + name + "> \u4E0D\u5339\u914D", closeStart);
            return { type: "element", name, attrs, children, selfClosed: false, start, end: i };
          }
          if (src.startsWith("<!--", i)) {
            children.push(readComment());
            continue;
          }
          if (src.startsWith("<![CDATA[", i)) {
            children.push(readCdata());
            continue;
          }
          if (src.startsWith("<?", i)) {
            children.push(readProcessing());
            continue;
          }
          if (src.startsWith("<!", i)) {
            children.push(readDoctype());
            continue;
          }
          children.push(readElement());
        }
        fail("\u5143\u7D20 <" + name + "> \u6CA1\u6709\u95ED\u5408", start);
      }
      var doc = { prolog: "", nodes: [] };
      try {
        if (src.startsWith("<?xml", 0)) doc.prolog = readProcessing().value;
        while (i < len) {
          if (src[i] !== "<") {
            var text = readText();
            if (text.value.trim()) fail("\u6839\u5143\u7D20\u4E4B\u5916\u4E0D\u80FD\u6709\u6587\u672C", text.start);
            continue;
          }
          if (src.startsWith("<!--", i)) {
            doc.nodes.push(readComment());
            continue;
          }
          if (src.startsWith("<?", i)) {
            doc.nodes.push(readProcessing());
            continue;
          }
          if (src.startsWith("<!DOCTYPE", i)) {
            doc.nodes.push(readDoctype());
            continue;
          }
          if (src.startsWith("</", i)) fail("\u591A\u4F59\u7684\u7ED3\u675F\u6807\u7B7E", i);
          doc.nodes.push(readElement());
        }
        var roots = doc.nodes.filter(function(node) {
          return node.type === "element";
        });
        if (!roots.length) fail("\u6CA1\u6709\u627E\u5230\u6839\u5143\u7D20", 0);
        return { ok: true, doc, root: roots[0] };
      } catch (error) {
        if (!(error instanceof XmlError)) throw error;
        var at = typeof error.offset === "number" ? error.offset : 0;
        var pos = place(at);
        return { ok: false, error: { message: error.message, offset: at, line: pos.line, column: pos.column } };
      }
    }
    function isTextOnly(node) {
      if (!node.children.length) return false;
      return node.children.every(function(child) {
        return child.type === "text";
      });
    }
    function textOf(node) {
      return node.children.map(function(child) {
        return child.type === "text" ? child.value : "";
      }).join("");
    }
    function openTag(node, indentText) {
      var tag = "<" + node.name;
      node.attrs.forEach(function(attr) {
        tag += " " + attr.name + '="' + escapeAttr(attr.value) + '"';
      });
      return tag;
    }
    function render(nodes, indentUnit, level, minify, out) {
      nodes.forEach(function(node) {
        if (node.type === "comment") {
          if (!minify) out.push(indentUnit.repeat(level) + "<!--" + node.value + "-->");
          else out.push("<!--" + node.value + "-->");
          return;
        }
        if (node.type === "cdata") {
          if (!minify) out.push(indentUnit.repeat(level) + "<![CDATA[" + node.value + "]]>");
          else out.push("<![CDATA[" + node.value + "]]>");
          return;
        }
        if (node.type === "pi") {
          if (!minify) out.push(indentUnit.repeat(level) + "<?" + node.value + "?>");
          else out.push("<?" + node.value + "?>");
          return;
        }
        if (node.type === "doctype") {
          if (!minify) out.push(indentUnit.repeat(level) + "<!DOCTYPE " + node.value + ">");
          else out.push("<!DOCTYPE " + node.value + ">");
          return;
        }
        if (node.type === "text") {
          var text = node.value;
          if (minify) {
            if (text.trim()) out.push(text);
          } else if (text.trim()) out.push(indentUnit.repeat(level) + text.trim());
          return;
        }
        var open = openTag(node);
        if (node.selfClosed || !node.children.length) {
          out.push((minify ? "" : indentUnit.repeat(level)) + open + (node.selfClosed ? "/>" : "></" + node.name + ">"));
          return;
        }
        if (isTextOnly(node)) {
          out.push((minify ? "" : indentUnit.repeat(level)) + open + ">" + escapeText(textOf(node)) + "</" + node.name + ">");
          return;
        }
        out.push((minify ? "" : indentUnit.repeat(level)) + open + ">");
        if (!minify) {
          render(node.children, indentUnit, level + 1, minify, out);
          out.push(indentUnit.repeat(level) + "</" + node.name + ">");
        } else {
          render(node.children, indentUnit, level + 1, minify, out);
          out.push("</" + node.name + ">");
        }
      });
    }
    function format(text, options) {
      var parsed = parse(text);
      if (!parsed.ok) return parsed;
      var opts = options || {};
      var indentUnit = opts.indent === "	" ? "	" : " ".repeat(Math.max(1, Math.min(8, Number(opts.indent) || 2)));
      var minify = Boolean(opts.minify);
      var out = [];
      if (parsed.doc.prolog) out.push("<?" + parsed.doc.prolog + "?>");
      parsed.doc.nodes.forEach(function(node) {
        if (node.type === "element") render([node], indentUnit, 0, minify, out);
        else if (node.type === "comment" || node.type === "doctype") render([node], indentUnit, 0, minify, out);
      });
      return { ok: true, text: out.join(minify ? "" : "\n") };
    }
    function elementToValue(node) {
      var attrs = node.attrs || [];
      var children = (node.children || []).filter(function(child) {
        return child.type === "element" || child.type === "text" && child.value.trim();
      });
      if (!attrs.length && !children.length) return null;
      if (!attrs.length && children.length === 1 && children[0].type === "text") return children[0].value.trim();
      var obj = {};
      attrs.forEach(function(attr) {
        if (Object.prototype.hasOwnProperty.call(obj, "@" + attr.name)) return;
        obj["@" + attr.name] = attr.value;
      });
      var text = node.children.filter(function(child) {
        return child.type === "text";
      }).map(function(child) {
        return child.value;
      }).join("").trim();
      if (text && !children.some(function(child) {
        return child.type === "element";
      })) obj["#text"] = text;
      children.forEach(function(child) {
        if (child.type !== "element") return;
        var value = elementToValue(child);
        if (Object.prototype.hasOwnProperty.call(obj, child.name)) {
          if (!Array.isArray(obj[child.name])) obj[child.name] = [obj[child.name]];
          obj[child.name].push(value);
        } else {
          obj[child.name] = value;
        }
      });
      if (text && children.some(function(child) {
        return child.type === "element";
      })) obj["#text"] = text;
      return obj;
    }
    function xmlToJson(text, options) {
      var parsed = parse(text);
      if (!parsed.ok) return parsed;
      var roots = parsed.doc.nodes.filter(function(node) {
        return node.type === "element";
      });
      if (roots.length !== 1) {
        return { ok: false, error: { message: "\u9700\u8981\u4E14\u53EA\u80FD\u6709\u4E00\u4E2A\u6839\u5143\u7D20\uFF0C\u5F53\u524D\u6709 " + roots.length + " \u4E2A", offset: 0, line: 1, column: 1 } };
      }
      var value = {};
      value[roots[0].name] = elementToValue(roots[0]);
      var indent = Math.max(1, Math.min(8, Number(options && options.indent) || 2));
      return { ok: true, value: JSON.stringify(value, null, indent) };
    }
    function scalarText(value) {
      if (value === null || value === void 0) return "";
      if (typeof value === "object") return "";
      return String(value);
    }
    function buildElement(name, value, indentUnit, level, out) {
      var pad = indentUnit.repeat(level);
      if (Array.isArray(value)) {
        value.forEach(function(item) {
          buildElement(name, item, indentUnit, level, out);
        });
        return;
      }
      if (value === null || value === void 0) {
        out.push(pad + "<" + name + "/>");
        return;
      }
      if (typeof value !== "object") {
        out.push(pad + "<" + name + ">" + escapeText(scalarText(value)) + "</" + name + ">");
        return;
      }
      var attrs = "";
      var inner = [];
      Object.keys(value).forEach(function(key) {
        if (key === "#text") {
          inner.push({ text: scalarText(value[key]) });
        } else if (key[0] === "@") {
          attrs += " " + key.slice(1) + '="' + escapeAttr(scalarText(value[key])) + '"';
        } else if (!NAME_FULL_RE.test(key)) {
          throw new Error("\u5B50\u6807\u7B7E\u540D\u4E0D\u5408\u6CD5\uFF1A" + key);
        } else {
          inner.push({ name: key, value: value[key] });
        }
      });
      if (!inner.length) {
        out.push(pad + "<" + name + attrs + "/>");
        return;
      }
      var onlyText = inner.length === 1 && inner[0].text !== void 0;
      if (onlyText) {
        out.push(pad + "<" + name + attrs + ">" + escapeText(inner[0].text) + "</" + name + ">");
        return;
      }
      out.push(pad + "<" + name + attrs + ">");
      inner.forEach(function(item) {
        if (item.text !== void 0) {
          if (item.text) out.push(pad + indentUnit + escapeText(item.text));
        } else {
          buildElement(item.name, item.value, indentUnit, level + 1, out);
        }
      });
      out.push(pad + "</" + name + ">");
    }
    function jsonToXml(value, options) {
      var indentUnit = (options && options.indent) === "	" ? "	" : " ".repeat(Math.max(1, Math.min(8, Number(options && options.indent) || 2)));
      var keys = value && typeof value === "object" && !Array.isArray(value) ? Object.keys(value) : [];
      if (keys.length !== 1 || keys[0][0] === "@" || keys[0] === "#text") {
        return { ok: false, error: { message: 'JSON \u9876\u5C42\u9700\u8981\u4E00\u4E2A\u6839\u5143\u7D20\u540D\uFF0C\u4F8B\u5982 {"root": {...}}', offset: 0, line: 1, column: 1 } };
      }
      try {
        var out = [];
        buildElement(keys[0], value[keys[0]], indentUnit, 0, out);
        return { ok: true, value: out.join("\n") };
      } catch (error) {
        return { ok: false, error: { message: error.message, offset: 0, line: 1, column: 1 } };
      }
    }
    module2.exports = {
      parse,
      format,
      xmlToJson,
      jsonToXml,
      elementToValue,
      decodeEntities,
      escapeText,
      escapeAttr,
      lineColumn
    };
  }
});

// packages/addons/devtools/client/units/shared/table.cjs
var require_table = __commonJS({
  "packages/addons/devtools/client/units/shared/table.cjs"(exports2, module2) {
    "use strict";
    function coerce(word) {
      if (word === "") return null;
      if (word === "null") return null;
      if (word === "true") return true;
      if (word === "false") return false;
      if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(word)) return Number(word);
      var first = word.charAt(0);
      if (first === "{" || first === "[") {
        try {
          return JSON.parse(word);
        } catch (err) {
          return word;
        }
      }
      return word;
    }
    function cell(value) {
      if (value === null || value === void 0) return "";
      if (typeof value === "string") return value;
      if (typeof value === "number" || typeof value === "boolean") return String(value);
      try {
        return JSON.stringify(value);
      } catch (err) {
        return String(value);
      }
    }
    function parseDelimited(text, opts) {
      var options = opts || {};
      var delimiter = options.delimiter === void 0 ? "," : options.delimiter;
      var quote = options.quote === void 0 ? '"' : options.quote;
      var header = options.header !== false;
      var body = String(text === void 0 || text === null ? "" : text);
      if (!body.trim()) return { ok: false, error: { message: "empty", line: 0 } };
      if (!delimiter) return { ok: false, error: { message: "no-delimiter", line: 0 } };
      var records = [];
      var record = [];
      var field = "";
      var line = 1;
      var i = 0;
      while (i < body.length) {
        var ch = body.charAt(i);
        if (ch === quote) {
          i += 1;
          while (i < body.length) {
            var c = body.charAt(i);
            if (c === quote) {
              if (body.charAt(i + 1) === quote) {
                field += quote;
                i += 2;
                continue;
              }
              i += 1;
              break;
            }
            if (c === "\n") line += 1;
            field += c;
            i += 1;
          }
          continue;
        }
        if (body.startsWith(delimiter, i)) {
          record.push(field);
          field = "";
          i += delimiter.length;
          continue;
        }
        if (ch === "\r" && body.charAt(i + 1) === "\n") {
          record.push(field);
          records.push(record);
          record = [];
          field = "";
          line += 1;
          i += 2;
          continue;
        }
        if (ch === "\n") {
          record.push(field);
          records.push(record);
          record = [];
          field = "";
          line += 1;
          i += 1;
          continue;
        }
        field += ch;
        i += 1;
      }
      if (field !== "" || record.length > 0) {
        record.push(field);
        records.push(record);
      }
      records = records.filter(function(row) {
        return row.some(function(word) {
          return word !== "";
        });
      });
      if (records.length === 0) return { ok: false, error: { message: "empty", line: 0 } };
      var keys;
      var rows;
      if (header) {
        keys = records[0];
        rows = records.slice(1);
      } else {
        keys = records[0].map(function(_, index) {
          return "col" + (index + 1);
        });
        rows = records;
      }
      return { ok: true, keys, rows };
    }
    function formatDelimited(keys, rows, opts) {
      var options = opts || {};
      var delimiter = options.delimiter === void 0 ? "," : options.delimiter;
      var quote = options.quote === void 0 ? '"' : options.quote;
      var header = options.header !== false;
      var lines = [];
      var needToQuote = function(text) {
        if (!quote) return false;
        if (text.indexOf(delimiter) >= 0) return true;
        if (text.indexOf(quote) >= 0) return true;
        if (text.indexOf("\n") >= 0 || text.indexOf("\r") >= 0) return true;
        return text !== text.trim();
      };
      var encode = function(value) {
        var text = cell(value);
        if (!needToQuote(text)) return text;
        return quote + text.split(quote).join(quote + quote) + quote;
      };
      if (header) {
        lines.push(
          keys.map(encode).join(delimiter)
        );
      }
      (rows || []).forEach(function(row) {
        lines.push(
          (row || []).map(encode).join(delimiter)
        );
      });
      return lines.join("\n") + "\n";
    }
    function rowsFromJson(value) {
      var list;
      if (Array.isArray(value)) list = value;
      else if (value && typeof value === "object") list = [value];
      else return { ok: false, error: { message: "need-array" } };
      if (list.length === 0) return { ok: false, error: { message: "empty-array" } };
      if (!list.every(function(item) {
        return item && typeof item === "object" && !Array.isArray(item);
      })) {
        return { ok: false, error: { message: "need-objects" } };
      }
      var keys = [];
      var seen = /* @__PURE__ */ Object.create(null);
      list.forEach(function(item) {
        Object.keys(item).forEach(function(key) {
          if (!seen[key]) {
            seen[key] = true;
            keys.push(key);
          }
        });
      });
      var rows = list.map(function(item) {
        return keys.map(function(key) {
          return cell(item[key]);
        });
      });
      return { ok: true, keys, rows };
    }
    function jsonFromRows(keys, rows) {
      return (rows || []).map(function(row) {
        var out = {};
        keys.forEach(function(key, index) {
          var word = row[index] === void 0 ? "" : row[index];
          if (word === "" && index >= row.length) return;
          Object.defineProperty(out, key, {
            value: coerce(word),
            enumerable: true,
            writable: true,
            configurable: true
          });
        });
        return out;
      });
    }
    module2.exports = {
      coerce,
      cell,
      parseDelimited,
      formatDelimited,
      rowsFromJson,
      jsonFromRows
    };
  }
});

// packages/addons/devtools/client/units/convert/model.cjs
var require_model = __commonJS({
  "packages/addons/devtools/client/units/convert/model.cjs"(exports2, module2) {
    "use strict";
    var yaml = require_yaml();
    var xml = require_xml();
    var table = require_table();
    var FORMATS = [
      { id: "json", label: "JSON", kind: "value" },
      { id: "yaml", label: "YAML", kind: "value" },
      { id: "xml", label: "XML", kind: "value" },
      { id: "csv", label: "CSV", kind: "table", delimiter: "," },
      { id: "tsv", label: "TSV", kind: "table", delimiter: "	" },
      { id: "txt", label: "TXT", kind: "table", delimiter: null }
    ];
    function byId(id) {
      for (var i = 0; i < FORMATS.length; i += 1) {
        if (FORMATS[i].id === id) return FORMATS[i];
      }
      return null;
    }
    function tableOptions(format, opts) {
      var options = opts || {};
      var delimiter = format.delimiter;
      if (delimiter === null) delimiter = trimmed(options.delimiter) || ",";
      return { delimiter, quote: '"', header: options.header !== false };
    }
    function trimmed(value) {
      return typeof value === "string" ? value.slice(0, 3) : "";
    }
    function xmlModel(text) {
      var parsed = xml.parse(text);
      if (!parsed.ok) return parsed;
      var roots = parsed.doc.nodes.filter(function(node) {
        return node.type === "element";
      });
      if (roots.length !== 1) {
        return {
          ok: false,
          error: { message: "\u9700\u8981\u4E14\u53EA\u80FD\u6709\u4E00\u4E2A\u6839\u5143\u7D20\uFF0C\u5F53\u524D\u6709 " + roots.length + " \u4E2A", line: 1, column: 1 }
        };
      }
      var value = {};
      value[roots[0].name] = xml.elementToValue(roots[0]);
      return { ok: true, value };
    }
    function parseModel(formatId, text, opts) {
      var format = byId(formatId);
      if (!format) return { ok: false, error: { message: "unknown-format" } };
      var body = String(text === void 0 || text === null ? "" : text);
      if (!body.trim()) return { ok: false, error: { message: "empty" } };
      if (format.kind === "table") {
        var sheet = table.parseDelimited(body, tableOptions(format, opts));
        if (!sheet.ok) return sheet;
        return { ok: true, model: { kind: "table", keys: sheet.keys, rows: sheet.rows } };
      }
      if (format.id === "json") {
        var value;
        try {
          value = JSON.parse(body);
        } catch (error) {
          return { ok: false, error: { message: error.message } };
        }
        return { ok: true, model: { kind: "value", value } };
      }
      if (format.id === "yaml") {
        var parsedYaml = yaml.parse(body);
        if (!parsedYaml.ok) return parsedYaml;
        return { ok: true, model: { kind: "value", value: parsedYaml.value } };
      }
      var parsedXml = xmlModel(body);
      if (!parsedXml.ok) return parsedXml;
      return { ok: true, model: { kind: "value", value: parsedXml.value } };
    }
    function serializeModel(formatId, model, opts) {
      var format = byId(formatId);
      if (!format) return { ok: false, error: { message: "unknown-format" } };
      var value = model.kind === "value" ? model.value : table.jsonFromRows(model.keys, model.rows);
      if (format.kind === "table") {
        var sheet = model.kind === "table" ? { ok: true, keys: model.keys, rows: model.rows } : table.rowsFromJson(value);
        if (!sheet.ok) return sheet;
        return {
          ok: true,
          text: table.formatDelimited(sheet.keys, sheet.rows, tableOptions(format, opts))
        };
      }
      if (format.id === "json") return { ok: true, text: JSON.stringify(value, null, 2) };
      if (format.id === "yaml") return { ok: true, text: yaml.stringify(value) };
      var out = xml.jsonToXml(value, { indent: 2 });
      if (!out.ok && value && typeof value === "object" && !isWrapped(value)) {
        var wrapped = {};
        wrapped.root = value;
        out = xml.jsonToXml(wrapped, { indent: 2 });
      }
      if (!out.ok) return out;
      return { ok: true, text: out.value };
    }
    function convert(fromId, toId, text, opts) {
      var parsed = parseModel(fromId, text, opts);
      if (!parsed.ok) return parsed;
      return serializeModel(toId, parsed.model, opts);
    }
    function targetsOf(formatId) {
      return FORMATS.filter(function(format) {
        return format.id !== formatId;
      });
    }
    function isWrapped(value) {
      if (Array.isArray(value)) return false;
      var keys = Object.keys(value);
      return keys.length === 1 && keys[0][0] !== "@" && keys[0] !== "#text";
    }
    module2.exports = {
      FORMATS,
      byId,
      targetsOf,
      parseModel,
      serializeModel,
      convert
    };
  }
});

// packages/addons/devtools/client/units/convert/index.cjs
var require_convert = __commonJS({
  "packages/addons/devtools/client/units/convert/index.cjs"(exports2, module2) {
    "use strict";
    var DS = require_dropdown_select();
    var React2 = require("react");
    var model = require_model();
    var C = require_common();
    var i18n = require_i18n();
    var session = require_session();
    var ui2 = require_icons2();
    var copyText = require_clipboard().copyText;
    var PRESETS = [
      { id: ",", labelKey: "txtComma" },
      { id: "	", labelKey: "txtTab" },
      { id: "|", labelKey: "txtPipe" },
      { id: ";", labelKey: "txtSemicolon" },
      { id: "custom", labelKey: "txtCustom" }
    ];
    function delimiterOf(preset, custom) {
      if (preset !== "custom") return preset;
      return String(custom || "").slice(0, 3) || ",";
    }
    function reasonOf(code, T) {
      if (code === "need-array" || code === "need-objects") return T.csvNeedObjects;
      if (code === "empty-array") return T.csvEmpty;
      if (code === "no-delimiter") return T.csvNoDelimiter;
      return T.convBad + code;
    }
    function errorText(error, T) {
      if (!error) return "";
      var known = { "need-array": 1, "need-objects": 1, "empty-array": 1, "no-delimiter": 1 };
      if (known[error.message]) return reasonOf(error.message, T);
      var text = T.convBad + error.message;
      if (error.line) text += "\uFF08" + T.errAt.replace("%s", error.line).replace("%s", error.column || 1) + "\uFF09";
      return text;
    }
    module2.exports = function ConvertUnit(props) {
      var h = props.h || React2.createElement;
      var lang = props.lang === "en" ? "en" : "zh";
      var T = i18n.pick(lang);
      var stacked = !!props.stacked;
      var Icon2 = ui2.Icon;
      var [source, setSource] = session.useStored(React2, "convert.source", "json");
      var [target, setTarget] = session.useStored(React2, "convert.target", "yaml");
      var [text, setText] = session.useStored(React2, "convert.text", "");
      var [deferred, setDeferred] = session.useStored(React2, "convert.deferred", "");
      var [header, setHeader] = session.useStored(React2, "convert.header", true);
      var [preset, setPreset] = session.useStored(React2, "convert.preset", ",");
      var [custom, setCustom] = session.useStored(React2, "convert.custom", "");
      var [copied, setCopied] = React2.useState("");
      React2.useEffect(
        function() {
          var timer = setTimeout(function() {
            setDeferred(text);
          }, 180);
          return function() {
            clearTimeout(timer);
          };
        },
        [text]
      );
      var delimiter = delimiterOf(preset, custom);
      var result = React2.useMemo(
        function() {
          if (!deferred.trim()) return { ok: true, text: "" };
          return model.convert(source, target, deferred, { delimiter, header });
        },
        [source, target, deferred, delimiter, header]
      );
      var sourceFormat = model.byId(source);
      var targetFormat = model.byId(target);
      var output = result.ok ? result.text : "";
      var needsTable = sourceFormat.kind === "table" || targetFormat.kind === "table";
      var needsDelimiter = source === "txt" || target === "txt";
      var errorTextValue = result.ok ? "" : errorText(result.error, T);
      function changeSource(next) {
        setSource(next);
        if (next === target) {
          var first = model.targetsOf(next)[0];
          if (first) setTarget(first.id);
        }
      }
      function copyResult() {
        if (!output) return;
        copyText(output).then(function(ok) {
          setCopied(ok ? T.copied : T.copyFail);
          setTimeout(function() {
            setCopied("");
          }, 1600);
        });
      }
      return h(
        "div",
        { className: "wbdt-conv" },
        h(
          "div",
          { className: "wbdt-toolbar" },
          h(
            "label",
            { className: "wbdt-inline-field" },
            T.convSource,
            h(
              DS.Select,
              {
                className: "wbdt-select",
                value: source,
                "aria-label": T.convSource,
                onChange: function(event) {
                  changeSource(event.target.value);
                }
              },
              model.FORMATS.map(function(format) {
                return h("option", { key: format.id, value: format.id }, format.label);
              })
            )
          ),
          needsDelimiter ? h(
            "label",
            { className: "wbdt-inline-field" },
            T.txtDelimiter,
            h(
              DS.Select,
              {
                className: "wbdt-select",
                value: preset,
                onChange: function(event) {
                  setPreset(event.target.value);
                }
              },
              PRESETS.map(function(item) {
                return h("option", { key: item.id, value: item.id }, T[item.labelKey]);
              })
            )
          ) : null,
          needsDelimiter && preset === "custom" ? h("input", {
            className: "wbdt-delim-input",
            type: "text",
            value: custom,
            maxLength: 3,
            placeholder: T.txtCustomPlaceholder,
            "aria-label": T.txtCustom,
            onChange: function(event) {
              setCustom(event.target.value);
            }
          }) : null,
          needsTable ? h(C.Switch, {
            h,
            checked: header,
            label: T.csvHeader,
            onChange: function(next) {
              setHeader(next);
            }
          }) : null,
          h("div", { className: "wbdt-toolbar-grow" }),
          h(
            C.Btn,
            {
              h,
              kind: "ghost",
              disabled: !output,
              title: T.convSwap,
              onClick: function() {
                setText(output);
                setSource(target);
                setTarget(source);
              }
            },
            h(Icon2, { name: "arrow-right-left", size: 13 }),
            T.convSwap
          ),
          h(
            C.Btn,
            {
              h,
              kind: "ghost",
              disabled: !text,
              title: T.clear,
              onClick: function() {
                setText("");
              }
            },
            h(Icon2, { name: "eraser", size: 13 }),
            T.clear
          ),
          copied ? h("span", { className: "wbdt-status-copied" }, copied) : null
        ),
        errorTextValue ? h(C.Notice, { h, kind: "error", text: errorTextValue }) : null,
        h(
          "div",
          { className: "wbdt-enc-grid" + (stacked ? " is-stacked" : "") },
          h(
            "section",
            { className: "wbdt-enc-panel" },
            h("header", { className: "wbdt-enc-head" }, h("span", null, T.convSourceText + " \xB7 " + sourceFormat.label)),
            h("textarea", {
              className: "wbdt-textarea",
              value: text,
              placeholder: placeholderOf(source, T),
              spellCheck: false,
              "aria-label": T.convSourceText,
              onChange: function(event) {
                setText(event.target.value);
              }
            })
          ),
          h(
            "section",
            { className: "wbdt-enc-panel" },
            h(
              "header",
              { className: "wbdt-enc-head" },
              h("span", null, T.convTargets + " \xB7 " + targetFormat.label),
              h(
                C.Btn,
                { h, kind: "ghost", onClick: copyResult, disabled: !output, title: T.copy },
                h(Icon2, { name: "copy", size: 13 }),
                T.copy
              )
            ),
            h(
              "div",
              { className: "wbdt-targets", role: "group", "aria-label": T.convTargets },
              model.targetsOf(source).map(function(format) {
                var active = format.id === target;
                return h(
                  "button",
                  {
                    key: format.id,
                    type: "button",
                    className: "wbdt-target" + (active ? " is-on" : ""),
                    "aria-pressed": active,
                    onClick: function() {
                      setTarget(format.id);
                    }
                  },
                  format.label
                );
              })
            ),
            h("textarea", {
              className: "wbdt-textarea",
              value: output,
              readOnly: true,
              placeholder: T.convEmpty,
              spellCheck: false,
              "aria-label": T.convOutput
            })
          )
        ),
        h("div", { className: "wbdt-hash-note" }, T.convNote)
      );
    };
    function placeholderOf(formatId, T) {
      if (formatId === "yaml") return T.convYamlPlaceholder;
      if (formatId === "xml") return T.convXmlPlaceholder;
      if (formatId === "csv") return "name,age\ndemo,18";
      if (formatId === "tsv") return "name	age\ndemo	18";
      if (formatId === "txt") return "demo,18\nother,20";
      return T.convJsonPlaceholder;
    }
  }
});

// packages/addons/devtools/client/units/xml/index.cjs
var require_xml2 = __commonJS({
  "packages/addons/devtools/client/units/xml/index.cjs"(exports2, module2) {
    "use strict";
    var DS = require_dropdown_select();
    var React2 = require("react");
    var xml = require_xml();
    var C = require_common();
    var i18n = require_i18n();
    var session = require_session();
    var ui2 = require_icons2();
    var copyText = require_clipboard().copyText;
    var INDENTS = ["2", "4", "tab"];
    module2.exports = function XmlUnit(props) {
      var h = props.h || React2.createElement;
      var lang = props.lang === "en" ? "en" : "zh";
      var T = i18n.pick(lang);
      var stacked = !!props.stacked;
      var Icon2 = ui2.Icon;
      var [text, setText] = session.useStored(React2, "xml.text", "");
      var [mode, setMode] = session.useStored(React2, "xml.mode", "format");
      var [indent, setIndent] = session.useStored(React2, "xml.indent", "2");
      var [copied, setCopied] = React2.useState("");
      var result = React2.useMemo(
        function() {
          if (!text.trim()) return { ok: true, text: "" };
          return xml.format(text, {
            indent: indent === "tab" ? "	" : Number(indent),
            minify: mode === "minify"
          });
        },
        [text, mode, indent]
      );
      var output = result.ok ? result.text : "";
      var errorText = result.ok ? "" : result.error.message + (result.error.line ? "\uFF08" + T.errAt.replace("%s", result.error.line).replace("%s", result.error.column) + "\uFF09" : "");
      function copyResult() {
        if (!output) return;
        copyText(output).then(function(ok) {
          setCopied(ok ? T.copied : T.copyFail);
          setTimeout(function() {
            setCopied("");
          }, 1600);
        });
      }
      return h(
        "div",
        { className: "wbdt-xml" },
        h(
          "div",
          { className: "wbdt-toolbar" },
          h(
            "div",
            { className: "wbdt-seg-group", role: "group", "aria-label": T.xmlMode },
            [
              { id: "format", label: T.xmlFormat },
              { id: "minify", label: T.xmlMinify }
            ].map(function(item) {
              return h(
                "button",
                {
                  key: item.id,
                  type: "button",
                  className: "wbdt-seg" + (mode === item.id ? " is-on" : ""),
                  "aria-pressed": mode === item.id,
                  onClick: function() {
                    setMode(item.id);
                  }
                },
                item.label
              );
            })
          ),
          h(
            "label",
            { className: "wbdt-inline-field", title: T.indent },
            h("span", null, T.indent),
            h(
              DS.Select,
              {
                className: "wbdt-select",
                value: indent,
                "aria-label": T.indent,
                onChange: function(event) {
                  setIndent(event.target.value);
                }
              },
              INDENTS.map(function(value) {
                return h(
                  "option",
                  { key: value, value },
                  value === "tab" ? T.indentTab : value + T.indentSpaces
                );
              })
            )
          ),
          h("div", { className: "wbdt-toolbar-grow" }),
          h(
            C.Btn,
            {
              h,
              kind: "ghost",
              onClick: function() {
                setText("");
              },
              disabled: !text,
              title: T.clear
            },
            h(Icon2, { name: "eraser", size: 13 }),
            T.clear
          ),
          copied ? h("span", { className: "wbdt-status-copied" }, copied) : null
        ),
        result.ok ? null : h(C.Notice, { h, kind: "error", text: T.xmlBad + errorText }),
        h(
          "div",
          { className: "wbdt-enc-grid" + (stacked ? " is-stacked" : "") },
          h(
            "section",
            { className: "wbdt-enc-panel" },
            h("header", { className: "wbdt-enc-head" }, h("span", null, T.xmlInput)),
            h("textarea", {
              className: "wbdt-textarea",
              value: text,
              placeholder: T.xmlPlaceholder,
              spellCheck: false,
              "aria-label": T.xmlInput,
              onChange: function(event) {
                setText(event.target.value);
              }
            })
          ),
          h(
            "section",
            { className: "wbdt-enc-panel" },
            h(
              "header",
              { className: "wbdt-enc-head" },
              h("span", null, T.xmlOutput),
              h(
                C.Btn,
                { h, kind: "ghost", onClick: copyResult, disabled: !output, title: T.copy },
                h(Icon2, { name: "copy", size: 13 }),
                T.copy
              )
            ),
            h("textarea", {
              className: "wbdt-textarea",
              value: output,
              readOnly: true,
              placeholder: T.xmlEmpty,
              spellCheck: false,
              "aria-label": T.xmlOutput
            })
          )
        )
      );
    };
  }
});

// packages/addons/devtools/client/units/encoding/codec.cjs
var require_codec = __commonJS({
  "packages/addons/devtools/client/units/encoding/codec.cjs"(exports2, module2) {
    "use strict";
    function toBytes(text) {
      return new TextEncoder().encode(String(text));
    }
    function fromBytes(bytes) {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    }
    function bytesToBinary(bytes) {
      var out = "";
      var chunk = 32768;
      for (var i = 0; i < bytes.length; i += chunk) {
        out += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
      }
      return out;
    }
    function binaryToBytes(binary) {
      var out = new Uint8Array(binary.length);
      for (var i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i) & 255;
      return out;
    }
    function base64Encode(text, urlSafe) {
      var encoded = btoa(bytesToBinary(toBytes(text)));
      if (!urlSafe) return encoded;
      return encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    function base64Decode(text, urlSafe) {
      var value = String(text).replace(/\s+/g, "");
      if (urlSafe) value = value.replace(/-/g, "+").replace(/_/g, "/");
      if (!/^[A-Za-z0-9+/]*={0,2}$/.test(value)) throw new Error("bad-base64");
      var padded = value;
      while (padded.length % 4 !== 0) padded += "=";
      return fromBytes(binaryToBytes(atob(padded)));
    }
    function hexEncode(text) {
      var bytes = toBytes(text);
      var out = "";
      for (var i = 0; i < bytes.length; i += 1) out += (bytes[i] < 16 ? "0" : "") + bytes[i].toString(16);
      return out;
    }
    function hexDecode(text) {
      var value = String(text).replace(/[\s:]/g, "").replace(/^0x/i, "");
      if (value.length % 2 !== 0) throw new Error("bad-hex-length");
      if (!/^[0-9a-fA-F]*$/.test(value)) throw new Error("bad-hex");
      var bytes = new Uint8Array(value.length / 2);
      for (var i = 0; i < bytes.length; i += 1) bytes[i] = parseInt(value.slice(i * 2, i * 2 + 2), 16);
      return fromBytes(bytes);
    }
    function urlEncode(text) {
      return encodeURIComponent(String(text));
    }
    function urlDecode(text) {
      return decodeURIComponent(String(text));
    }
    var HTML_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    var HTML_NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\xA0" };
    function htmlEncode(text) {
      return String(text).replace(/[&<>"']/g, function(ch) {
        return HTML_MAP[ch];
      });
    }
    function htmlDecode(text) {
      return String(text).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, function(all, body) {
        if (body.charAt(0) === "#") {
          var isHex = body.charAt(1) === "x" || body.charAt(1) === "X";
          var code = parseInt(isHex ? body.slice(2) : body.slice(1), isHex ? 16 : 10);
          if (!isFinite(code) || code < 0 || code > 1114111) return all;
          return String.fromCodePoint(code);
        }
        var named = HTML_NAMED[body];
        return named === void 0 ? all : named;
      });
    }
    function convert(codec, direction, text) {
      var input = String(text == null ? "" : text);
      var decode = direction === "decode";
      try {
        if (codec === "url") return { ok: true, text: decode ? urlDecode(input) : urlEncode(input) };
        if (codec === "base64") return { ok: true, text: decode ? base64Decode(input, false) : base64Encode(input, false) };
        if (codec === "base64url") return { ok: true, text: decode ? base64Decode(input, true) : base64Encode(input, true) };
        if (codec === "hex") return { ok: true, text: decode ? hexDecode(input) : hexEncode(input) };
        if (codec === "html") return { ok: true, text: decode ? htmlDecode(input) : htmlEncode(input) };
        return { ok: false, error: "unknown-codec" };
      } catch (error) {
        return { ok: false, error: error && error.message || "decode-failed" };
      }
    }
    module2.exports = {
      toBytes,
      fromBytes,
      base64Encode,
      base64Decode,
      hexEncode,
      hexDecode,
      urlEncode,
      urlDecode,
      htmlEncode,
      htmlDecode,
      convert
    };
  }
});

// packages/addons/devtools/client/units/encoding/index.cjs
var require_encoding = __commonJS({
  "packages/addons/devtools/client/units/encoding/index.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var codec = require_codec();
    var C = require_common();
    var i18n = require_i18n();
    var session = require_session();
    var ui2 = require_icons2();
    var copyText = require_clipboard().copyText;
    var CODECS = ["url", "base64", "base64url", "hex", "html"];
    module2.exports = function EncodingUnit(props) {
      var h = props.h || React2.createElement;
      var lang = props.lang === "en" ? "en" : "zh";
      var T = i18n.pick(lang);
      var stacked = !!props.stacked;
      var Icon2 = ui2.Icon;
      var [codecId, setCodecId] = session.useStored(React2, "encoding.codecId", "url");
      var [direction, setDirection] = session.useStored(React2, "encoding.direction", "encode");
      var [text, setText] = session.useStored(React2, "encoding.text", "");
      var [copied, setCopied] = React2.useState("");
      var labelOf = {
        url: T.encUrl,
        base64: T.encBase64,
        base64url: T.encBase64Url,
        hex: T.encHex,
        html: T.encHtml
      };
      var result = React2.useMemo(
        function() {
          if (!text) return { ok: true, text: "" };
          return codec.convert(codecId, direction, text);
        },
        [codecId, direction, text]
      );
      var output = result.ok ? result.text : "";
      function copyResult() {
        if (!output) return;
        copyText(output).then(function(ok) {
          setCopied(ok ? T.copied : T.copyFail);
          setTimeout(function() {
            setCopied("");
          }, 1600);
        });
      }
      return h(
        "div",
        { className: "wbdt-enc" },
        h(
          "div",
          { className: "wbdt-toolbar" },
          h(
            "div",
            { className: "wbdt-seg-group", role: "group", "aria-label": T.unitEnc },
            CODECS.map(function(id) {
              return h(
                "button",
                {
                  key: id,
                  type: "button",
                  className: "wbdt-seg" + (codecId === id ? " is-on" : ""),
                  "aria-pressed": codecId === id,
                  onClick: function() {
                    setCodecId(id);
                  }
                },
                labelOf[id]
              );
            })
          ),
          h(
            "div",
            { className: "wbdt-seg-group", role: "group", "aria-label": T.encEncode },
            [
              { id: "encode", label: T.encEncode },
              { id: "decode", label: T.encDecode }
            ].map(function(item) {
              return h(
                "button",
                {
                  key: item.id,
                  type: "button",
                  className: "wbdt-seg" + (direction === item.id ? " is-on" : ""),
                  "aria-pressed": direction === item.id,
                  onClick: function() {
                    setDirection(item.id);
                  }
                },
                item.label
              );
            })
          ),
          h("div", { className: "wbdt-toolbar-grow" }),
          h(C.Btn, { h, kind: "ghost", onClick: function() {
            setText("");
          }, disabled: !text, title: T.clear }, T.clear),
          copied ? h("span", { className: "wbdt-status-copied" }, copied) : null
        ),
        result.ok ? null : h(C.Notice, { h, kind: "error", text: T.encBad + (result.error ? "\uFF08" + result.error + "\uFF09" : "") }),
        h(
          "div",
          { className: "wbdt-enc-grid" + (stacked ? " is-stacked" : "") },
          h(
            "section",
            { className: "wbdt-enc-panel" },
            h("header", { className: "wbdt-enc-head" }, h("span", null, T.encInput)),
            h("textarea", {
              className: "wbdt-textarea",
              value: text,
              placeholder: T.encPlaceholder,
              spellCheck: false,
              "aria-label": T.encInput,
              onChange: function(event) {
                setText(event.target.value);
              }
            })
          ),
          h(
            "section",
            { className: "wbdt-enc-panel" },
            h(
              "header",
              { className: "wbdt-enc-head" },
              h("span", null, T.encOutput),
              h(
                C.Btn,
                { h, kind: "ghost", onClick: copyResult, disabled: !output, title: T.copy },
                h(Icon2, { name: "copy", size: 13 }),
                T.copy
              )
            ),
            h("textarea", {
              className: "wbdt-textarea",
              value: output,
              readOnly: true,
              placeholder: T.encEmpty,
              spellCheck: false,
              "aria-label": T.encOutput
            })
          )
        )
      );
    };
  }
});

// packages/addons/devtools/client/units/hash/md5.cjs
var require_md5 = __commonJS({
  "packages/addons/devtools/client/units/hash/md5.cjs"(exports2, module2) {
    "use strict";
    var MD5_S = [
      7,
      12,
      17,
      22,
      7,
      12,
      17,
      22,
      7,
      12,
      17,
      22,
      7,
      12,
      17,
      22,
      5,
      9,
      14,
      20,
      5,
      9,
      14,
      20,
      5,
      9,
      14,
      20,
      5,
      9,
      14,
      20,
      4,
      11,
      16,
      23,
      4,
      11,
      16,
      23,
      4,
      11,
      16,
      23,
      4,
      11,
      16,
      23,
      6,
      10,
      15,
      21,
      6,
      10,
      15,
      21,
      6,
      10,
      15,
      21,
      6,
      10,
      15,
      21
    ];
    var MD5_K = new Uint32Array(64);
    for (k = 0; k < 64; k += 1) MD5_K[k] = Math.floor(Math.abs(Math.sin(k + 1)) * 4294967296) >>> 0;
    var k;
    function padded(bytes) {
      var len = bytes.length;
      var total = ((len + 8 >> 6) + 1) * 64;
      var buf = new Uint8Array(total);
      buf.set(bytes, 0);
      buf[len] = 128;
      var bits = len * 8;
      var low = bits >>> 0;
      var high = Math.floor(bits / 4294967296) >>> 0;
      buf[total - 8] = low & 255;
      buf[total - 7] = low >>> 8 & 255;
      buf[total - 6] = low >>> 16 & 255;
      buf[total - 5] = low >>> 24 & 255;
      buf[total - 4] = high & 255;
      buf[total - 3] = high >>> 8 & 255;
      buf[total - 2] = high >>> 16 & 255;
      buf[total - 1] = high >>> 24 & 255;
      return buf;
    }
    module2.exports = function md5(bytes) {
      var buf = padded(bytes);
      var a0 = 1732584193;
      var b0 = 4023233417;
      var c0 = 2562383102;
      var d0 = 271733878;
      var M = new Uint32Array(16);
      for (var off = 0; off < buf.length; off += 64) {
        for (var j = 0; j < 16; j += 1) {
          var p = off + j * 4;
          M[j] = (buf[p] | buf[p + 1] << 8 | buf[p + 2] << 16 | buf[p + 3] << 24) >>> 0;
        }
        var a = a0;
        var b = b0;
        var c = c0;
        var d = d0;
        for (var i = 0; i < 64; i += 1) {
          var f;
          var g;
          if (i < 16) {
            f = b & c | ~b & d;
            g = i;
          } else if (i < 32) {
            f = d & b | ~d & c;
            g = (5 * i + 1) % 16;
          } else if (i < 48) {
            f = b ^ c ^ d;
            g = (3 * i + 5) % 16;
          } else {
            f = c ^ (b | ~d);
            g = 7 * i % 16;
          }
          var sum = a + f + MD5_K[i] + M[g] >>> 0;
          var s = MD5_S[i];
          a = d;
          d = c;
          c = b;
          b = b + ((sum << s | sum >>> 32 - s) >>> 0) >>> 0;
        }
        a0 = a0 + a >>> 0;
        b0 = b0 + b >>> 0;
        c0 = c0 + c >>> 0;
        d0 = d0 + d >>> 0;
      }
      var out = new Uint8Array(16);
      [a0, b0, c0, d0].forEach(function(word, idx) {
        out[idx * 4] = word & 255;
        out[idx * 4 + 1] = word >>> 8 & 255;
        out[idx * 4 + 2] = word >>> 16 & 255;
        out[idx * 4 + 3] = word >>> 24 & 255;
      });
      return out;
    };
  }
});

// packages/addons/devtools/client/units/hash/sha1.cjs
var require_sha1 = __commonJS({
  "packages/addons/devtools/client/units/hash/sha1.cjs"(exports2, module2) {
    "use strict";
    function padded(bytes) {
      var len = bytes.length;
      var total = ((len + 8 >> 6) + 1) * 64;
      var buf = new Uint8Array(total);
      buf.set(bytes, 0);
      buf[len] = 128;
      var bits = len * 8;
      var high = Math.floor(bits / 4294967296) >>> 0;
      buf[total - 8] = high >>> 24 & 255;
      buf[total - 7] = high >>> 16 & 255;
      buf[total - 6] = high >>> 8 & 255;
      buf[total - 5] = high & 255;
      buf[total - 4] = bits >>> 24 & 255;
      buf[total - 3] = bits >>> 16 & 255;
      buf[total - 2] = bits >>> 8 & 255;
      buf[total - 1] = bits & 255;
      return buf;
    }
    module2.exports = function sha1(bytes) {
      var buf = padded(bytes);
      var h0 = 1732584193;
      var h1 = 4023233417;
      var h2 = 2562383102;
      var h3 = 271733878;
      var h4 = 3285377520;
      var W = new Uint32Array(80);
      for (var off = 0; off < buf.length; off += 64) {
        for (var i = 0; i < 16; i += 1) {
          var p = off + i * 4;
          W[i] = (buf[p] << 24 | buf[p + 1] << 16 | buf[p + 2] << 8 | buf[p + 3]) >>> 0;
        }
        for (var j = 16; j < 80; j += 1) {
          var x = W[j - 3] ^ W[j - 8] ^ W[j - 14] ^ W[j - 16];
          W[j] = (x << 1 | x >>> 31) >>> 0;
        }
        var a = h0;
        var b = h1;
        var c = h2;
        var d = h3;
        var e = h4;
        for (var k = 0; k < 80; k += 1) {
          var f;
          var kk;
          if (k < 20) {
            f = b & c | ~b & d;
            kk = 1518500249;
          } else if (k < 40) {
            f = b ^ c ^ d;
            kk = 1859775393;
          } else if (k < 60) {
            f = b & c | b & d | c & d;
            kk = 2400959708;
          } else {
            f = b ^ c ^ d;
            kk = 3395469782;
          }
          var temp = (a << 5 | a >>> 27) + f + e + kk + W[k] >>> 0;
          e = d;
          d = c;
          c = (b << 30 | b >>> 2) >>> 0;
          b = a;
          a = temp;
        }
        h0 = h0 + a >>> 0;
        h1 = h1 + b >>> 0;
        h2 = h2 + c >>> 0;
        h3 = h3 + d >>> 0;
        h4 = h4 + e >>> 0;
      }
      var out = new Uint8Array(20);
      [h0, h1, h2, h3, h4].forEach(function(word, idx) {
        out[idx * 4] = word >>> 24 & 255;
        out[idx * 4 + 1] = word >>> 16 & 255;
        out[idx * 4 + 2] = word >>> 8 & 255;
        out[idx * 4 + 3] = word & 255;
      });
      return out;
    };
  }
});

// packages/addons/devtools/client/units/hash/sha256.cjs
var require_sha256 = __commonJS({
  "packages/addons/devtools/client/units/hash/sha256.cjs"(exports2, module2) {
    "use strict";
    var K = [
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ];
    var IV256 = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225];
    var IV224 = [3238371032, 914150663, 812702999, 4144912697, 4290775857, 1750603025, 1694076839, 3204075428];
    function core(bytes, iv, outBytes) {
      var len = bytes.length;
      var total = ((len + 8 >> 6) + 1) * 64;
      var buf = new Uint8Array(total);
      buf.set(bytes, 0);
      buf[len] = 128;
      var bits = len * 8;
      var high = Math.floor(bits / 4294967296) >>> 0;
      buf[total - 8] = high >>> 24 & 255;
      buf[total - 7] = high >>> 16 & 255;
      buf[total - 6] = high >>> 8 & 255;
      buf[total - 5] = high & 255;
      buf[total - 4] = bits >>> 24 & 255;
      buf[total - 3] = bits >>> 16 & 255;
      buf[total - 2] = bits >>> 8 & 255;
      buf[total - 1] = bits & 255;
      var h = new Uint32Array(iv);
      var W = new Uint32Array(64);
      for (var off = 0; off < buf.length; off += 64) {
        for (var i = 0; i < 16; i += 1) {
          var p = off + i * 4;
          W[i] = (buf[p] << 24 | buf[p + 1] << 16 | buf[p + 2] << 8 | buf[p + 3]) >>> 0;
        }
        for (var j = 16; j < 64; j += 1) {
          var w15 = W[j - 15];
          var w2 = W[j - 2];
          var s0 = (w15 >>> 7 | w15 << 25) ^ (w15 >>> 18 | w15 << 14) ^ w15 >>> 3;
          var s1 = (w2 >>> 17 | w2 << 15) ^ (w2 >>> 19 | w2 << 13) ^ w2 >>> 10;
          W[j] = W[j - 16] + s0 + W[j - 7] + s1 >>> 0;
        }
        var a = h[0];
        var b = h[1];
        var c = h[2];
        var d = h[3];
        var e = h[4];
        var f = h[5];
        var g = h[6];
        var hh = h[7];
        for (var k = 0; k < 64; k += 1) {
          var S1 = (e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7);
          var ch = e & f ^ ~e & g;
          var t1 = hh + S1 + ch + K[k] + W[k] >>> 0;
          var S0 = (a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10);
          var maj = a & b ^ a & c ^ b & c;
          var t2 = S0 + maj >>> 0;
          hh = g;
          g = f;
          f = e;
          e = d + t1 >>> 0;
          d = c;
          c = b;
          b = a;
          a = t1 + t2 >>> 0;
        }
        h[0] = h[0] + a >>> 0;
        h[1] = h[1] + b >>> 0;
        h[2] = h[2] + c >>> 0;
        h[3] = h[3] + d >>> 0;
        h[4] = h[4] + e >>> 0;
        h[5] = h[5] + f >>> 0;
        h[6] = h[6] + g >>> 0;
        h[7] = h[7] + hh >>> 0;
      }
      var out = new Uint8Array(outBytes);
      for (var n = 0; n < outBytes; n += 1) out[n] = h[n >> 2] >>> 24 - n % 4 * 8 & 255;
      return out;
    }
    module2.exports = {
      sha224: function(bytes) {
        return core(bytes, IV224, 28);
      },
      sha256: function(bytes) {
        return core(bytes, IV256, 32);
      }
    };
  }
});

// packages/addons/devtools/client/units/hash/sha512.cjs
var require_sha512 = __commonJS({
  "packages/addons/devtools/client/units/hash/sha512.cjs"(exports2, module2) {
    "use strict";
    var MASK64 = 0xffffffffffffffffn;
    var K = [
      0x428a2f98d728ae22n,
      0x7137449123ef65cdn,
      0xb5c0fbcfec4d3b2fn,
      0xe9b5dba58189dbbcn,
      0x3956c25bf348b538n,
      0x59f111f1b605d019n,
      0x923f82a4af194f9bn,
      0xab1c5ed5da6d8118n,
      0xd807aa98a3030242n,
      0x12835b0145706fben,
      0x243185be4ee4b28cn,
      0x550c7dc3d5ffb4e2n,
      0x72be5d74f27b896fn,
      0x80deb1fe3b1696b1n,
      0x9bdc06a725c71235n,
      0xc19bf174cf692694n,
      0xe49b69c19ef14ad2n,
      0xefbe4786384f25e3n,
      0x0fc19dc68b8cd5b5n,
      0x240ca1cc77ac9c65n,
      0x2de92c6f592b0275n,
      0x4a7484aa6ea6e483n,
      0x5cb0a9dcbd41fbd4n,
      0x76f988da831153b5n,
      0x983e5152ee66dfabn,
      0xa831c66d2db43210n,
      0xb00327c898fb213fn,
      0xbf597fc7beef0ee4n,
      0xc6e00bf33da88fc2n,
      0xd5a79147930aa725n,
      0x06ca6351e003826fn,
      0x142929670a0e6e70n,
      0x27b70a8546d22ffcn,
      0x2e1b21385c26c926n,
      0x4d2c6dfc5ac42aedn,
      0x53380d139d95b3dfn,
      0x650a73548baf63den,
      0x766a0abb3c77b2a8n,
      0x81c2c92e47edaee6n,
      0x92722c851482353bn,
      0xa2bfe8a14cf10364n,
      0xa81a664bbc423001n,
      0xc24b8b70d0f89791n,
      0xc76c51a30654be30n,
      0xd192e819d6ef5218n,
      0xd69906245565a910n,
      0xf40e35855771202an,
      0x106aa07032bbd1b8n,
      0x19a4c116b8d2d0c8n,
      0x1e376c085141ab53n,
      0x2748774cdf8eeb99n,
      0x34b0bcb5e19b48a8n,
      0x391c0cb3c5c95a63n,
      0x4ed8aa4ae3418acbn,
      0x5b9cca4f7763e373n,
      0x682e6ff3d6b2b8a3n,
      0x748f82ee5defb2fcn,
      0x78a5636f43172f60n,
      0x84c87814a1f0ab72n,
      0x8cc702081a6439ecn,
      0x90befffa23631e28n,
      0xa4506cebde82bde9n,
      0xbef9a3f7b2c67915n,
      0xc67178f2e372532bn,
      0xca273eceea26619cn,
      0xd186b8c721c0c207n,
      0xeada7dd6cde0eb1en,
      0xf57d4f7fee6ed178n,
      0x06f067aa72176fban,
      0x0a637dc5a2c898a6n,
      0x113f9804bef90daen,
      0x1b710b35131c471bn,
      0x28db77f523047d84n,
      0x32caab7b40c72493n,
      0x3c9ebe0a15c9bebcn,
      0x431d67c49c100d4cn,
      0x4cc5d4becb3e42b6n,
      0x597f299cfc657e2an,
      0x5fcb6fab3ad6faecn,
      0x6c44198c4a475817n
    ];
    var IV512 = [
      0x6a09e667f3bcc908n,
      0xbb67ae8584caa73bn,
      0x3c6ef372fe94f82bn,
      0xa54ff53a5f1d36f1n,
      0x510e527fade682d1n,
      0x9b05688c2b3e6c1fn,
      0x1f83d9abfb41bd6bn,
      0x5be0cd19137e2179n
    ];
    var IV384 = [
      0xcbbb9d5dc1059ed8n,
      0x629a292a367cd507n,
      0x9159015a3070dd17n,
      0x152fecd8f70e5939n,
      0x67332667ffc00b31n,
      0x8eb44a8768581511n,
      0xdb0c2e0d64f98fa7n,
      0x47b5481dbefa4fa4n
    ];
    function rotr64(x, n) {
      var k = BigInt(n);
      return (x >> k | x << 64n - k) & MASK64;
    }
    function core(bytes, iv, outBytes) {
      var len = bytes.length;
      var total = Math.ceil((len + 9) / 128) * 128;
      var buf = new Uint8Array(total);
      buf.set(bytes, 0);
      buf[len] = 128;
      var bits = BigInt(len) * 8n;
      for (var b = 0; b < 16; b += 1) {
        buf[total - 1 - b] = Number(bits >> BigInt(b * 8) & 0xffn);
      }
      var h = iv.slice();
      var W = new Array(80);
      for (var off = 0; off < total; off += 128) {
        for (var i = 0; i < 16; i += 1) {
          var p = off + i * 8;
          var w = 0n;
          for (var q = 0; q < 8; q += 1) w = w << 8n | BigInt(buf[p + q]);
          W[i] = w;
        }
        for (var j = 16; j < 80; j += 1) {
          var w15 = W[j - 15];
          var w2 = W[j - 2];
          var s0 = rotr64(w15, 1) ^ rotr64(w15, 8) ^ w15 >> 7n;
          var s1 = rotr64(w2, 19) ^ rotr64(w2, 61) ^ w2 >> 6n;
          W[j] = W[j - 16] + s0 + W[j - 7] + s1 & MASK64;
        }
        var a = h[0];
        var bb = h[1];
        var c = h[2];
        var d = h[3];
        var e = h[4];
        var f = h[5];
        var g = h[6];
        var hh = h[7];
        for (var k = 0; k < 80; k += 1) {
          var S1 = rotr64(e, 14) ^ rotr64(e, 18) ^ rotr64(e, 41);
          var ch = e & f ^ ~e & MASK64 & g;
          var t1 = hh + S1 + ch + K[k] + W[k] & MASK64;
          var S0 = rotr64(a, 28) ^ rotr64(a, 34) ^ rotr64(a, 39);
          var maj = a & bb ^ a & c ^ bb & c;
          var t2 = S0 + maj & MASK64;
          hh = g;
          g = f;
          f = e;
          e = d + t1 & MASK64;
          d = c;
          c = bb;
          bb = a;
          a = t1 + t2 & MASK64;
        }
        h[0] = h[0] + a & MASK64;
        h[1] = h[1] + bb & MASK64;
        h[2] = h[2] + c & MASK64;
        h[3] = h[3] + d & MASK64;
        h[4] = h[4] + e & MASK64;
        h[5] = h[5] + f & MASK64;
        h[6] = h[6] + g & MASK64;
        h[7] = h[7] + hh & MASK64;
      }
      var out = new Uint8Array(outBytes);
      for (var n = 0; n < outBytes; n += 1) {
        out[n] = Number(h[n >> 3] >> BigInt(56 - n % 8 * 8) & 0xffn);
      }
      return out;
    }
    module2.exports = {
      sha384: function(bytes) {
        return core(bytes, IV384, 48);
      },
      sha512: function(bytes) {
        return core(bytes, IV512, 64);
      }
    };
  }
});

// packages/addons/devtools/client/units/hash/ripemd160.cjs
var require_ripemd160 = __commonJS({
  "packages/addons/devtools/client/units/hash/ripemd160.cjs"(exports2, module2) {
    "use strict";
    var R1 = [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      7,
      4,
      13,
      1,
      10,
      6,
      15,
      3,
      12,
      0,
      9,
      5,
      2,
      14,
      11,
      8,
      3,
      10,
      14,
      4,
      9,
      15,
      8,
      1,
      2,
      7,
      0,
      6,
      13,
      11,
      5,
      12,
      1,
      9,
      11,
      10,
      0,
      8,
      12,
      4,
      13,
      3,
      7,
      15,
      14,
      5,
      6,
      2,
      4,
      0,
      5,
      9,
      7,
      12,
      2,
      10,
      14,
      1,
      3,
      8,
      11,
      6,
      15,
      13
    ];
    var R2 = [
      5,
      14,
      7,
      0,
      9,
      2,
      11,
      4,
      13,
      6,
      15,
      8,
      1,
      10,
      3,
      12,
      6,
      11,
      3,
      7,
      0,
      13,
      5,
      10,
      14,
      15,
      8,
      12,
      4,
      9,
      1,
      2,
      15,
      5,
      1,
      3,
      7,
      14,
      6,
      9,
      11,
      8,
      12,
      2,
      10,
      0,
      4,
      13,
      8,
      6,
      4,
      1,
      3,
      11,
      15,
      0,
      5,
      12,
      2,
      13,
      9,
      7,
      10,
      14,
      12,
      15,
      10,
      4,
      1,
      5,
      8,
      7,
      6,
      2,
      13,
      14,
      0,
      3,
      9,
      11
    ];
    var S1 = [
      11,
      14,
      15,
      12,
      5,
      8,
      7,
      9,
      11,
      13,
      14,
      15,
      6,
      7,
      9,
      8,
      7,
      6,
      8,
      13,
      11,
      9,
      7,
      15,
      7,
      12,
      15,
      9,
      11,
      7,
      13,
      12,
      11,
      13,
      6,
      7,
      14,
      9,
      13,
      15,
      14,
      8,
      13,
      6,
      5,
      12,
      7,
      5,
      11,
      12,
      14,
      15,
      14,
      15,
      9,
      8,
      9,
      14,
      5,
      6,
      8,
      6,
      5,
      12,
      9,
      15,
      5,
      11,
      6,
      8,
      13,
      12,
      5,
      12,
      13,
      14,
      11,
      8,
      5,
      6
    ];
    var S2 = [
      8,
      9,
      9,
      11,
      13,
      15,
      15,
      5,
      7,
      7,
      8,
      11,
      14,
      14,
      12,
      6,
      9,
      13,
      15,
      7,
      12,
      8,
      9,
      11,
      7,
      7,
      12,
      7,
      6,
      15,
      13,
      11,
      9,
      7,
      15,
      11,
      8,
      6,
      6,
      14,
      12,
      13,
      5,
      14,
      13,
      13,
      7,
      5,
      15,
      5,
      8,
      11,
      14,
      14,
      6,
      14,
      6,
      9,
      12,
      9,
      12,
      5,
      15,
      8,
      8,
      5,
      12,
      9,
      12,
      5,
      14,
      6,
      8,
      13,
      6,
      5,
      15,
      13,
      11,
      11
    ];
    var KL = [0, 1518500249, 1859775393, 2400959708, 2840853838];
    var KR = [1352829926, 1548603684, 1836072691, 2053994217, 0];
    function rotl32(x, n) {
      return (x << n | x >>> 32 - n) >>> 0;
    }
    function fLeft(round, x, y, z) {
      if (round === 0) return (x ^ y ^ z) >>> 0;
      if (round === 1) return (x & y | ~x & z) >>> 0;
      if (round === 2) return ((x | ~y) ^ z) >>> 0;
      if (round === 3) return (x & z | y & ~z) >>> 0;
      return (x ^ (y | ~z)) >>> 0;
    }
    function fRight(round, x, y, z) {
      if (round === 0) return (x ^ (y | ~z)) >>> 0;
      if (round === 1) return (x & z | y & ~z) >>> 0;
      if (round === 2) return ((x | ~y) ^ z) >>> 0;
      if (round === 3) return (x & y | ~x & z) >>> 0;
      return (x ^ y ^ z) >>> 0;
    }
    module2.exports = function ripemd160(bytes) {
      var len = bytes.length;
      var total = ((len + 8 >> 6) + 1) * 64;
      var buf = new Uint8Array(total);
      buf.set(bytes, 0);
      buf[len] = 128;
      var bits = len * 8;
      var high = Math.floor(bits / 4294967296) >>> 0;
      buf[total - 8] = bits & 255;
      buf[total - 7] = bits >>> 8 & 255;
      buf[total - 6] = bits >>> 16 & 255;
      buf[total - 5] = bits >>> 24 & 255;
      buf[total - 4] = high & 255;
      buf[total - 3] = high >>> 8 & 255;
      buf[total - 2] = high >>> 16 & 255;
      buf[total - 1] = high >>> 24 & 255;
      var h0 = 1732584193;
      var h1 = 4023233417;
      var h2 = 2562383102;
      var h3 = 271733878;
      var h4 = 3285377520;
      var X = new Uint32Array(16);
      for (var off = 0; off < total; off += 64) {
        for (var i = 0; i < 16; i += 1) {
          var p = off + i * 4;
          X[i] = (buf[p] | buf[p + 1] << 8 | buf[p + 2] << 16 | buf[p + 3] << 24) >>> 0;
        }
        var al = h0;
        var bl = h1;
        var cl = h2;
        var dl = h3;
        var el = h4;
        var ar = h0;
        var br = h1;
        var cr = h2;
        var dr = h3;
        var er = h4;
        for (var j = 0; j < 80; j += 1) {
          var round = j >> 4;
          var tl = rotl32(al + fLeft(round, bl, cl, dl) + X[R1[j]] + KL[round] >>> 0, S1[j]) + el >>> 0;
          al = el;
          el = dl;
          dl = rotl32(cl, 10);
          cl = bl;
          bl = tl;
          var tr = rotl32(ar + fRight(round, br, cr, dr) + X[R2[j]] + KR[round] >>> 0, S2[j]) + er >>> 0;
          ar = er;
          er = dr;
          dr = rotl32(cr, 10);
          cr = br;
          br = tr;
        }
        var t = h1 + cl + dr >>> 0;
        h1 = h2 + dl + er >>> 0;
        h2 = h3 + el + ar >>> 0;
        h3 = h4 + al + br >>> 0;
        h4 = h0 + bl + cr >>> 0;
        h0 = t;
      }
      var out = new Uint8Array(20);
      [h0, h1, h2, h3, h4].forEach(function(word, idx) {
        out[idx * 4] = word & 255;
        out[idx * 4 + 1] = word >>> 8 & 255;
        out[idx * 4 + 2] = word >>> 16 & 255;
        out[idx * 4 + 3] = word >>> 24 & 255;
      });
      return out;
    };
  }
});

// packages/addons/devtools/client/units/hash/keccak.cjs
var require_keccak = __commonJS({
  "packages/addons/devtools/client/units/hash/keccak.cjs"(exports2, module2) {
    "use strict";
    var MASK64 = 0xffffffffffffffffn;
    var RATE = 72;
    var RC = [
      0x0000000000000001n,
      0x0000000000008082n,
      0x800000000000808an,
      0x8000000080008000n,
      0x000000000000808bn,
      0x0000000080000001n,
      0x8000000080008081n,
      0x8000000000008009n,
      0x000000000000008an,
      0x0000000000000088n,
      0x0000000080008009n,
      0x000000008000000an,
      0x000000008000808bn,
      0x800000000000008bn,
      0x8000000000008089n,
      0x8000000000008003n,
      0x8000000000008002n,
      0x8000000000000080n,
      0x000000000000800an,
      0x800000008000000an,
      0x8000000080008081n,
      0x8000000000008080n,
      0x0000000080000001n,
      0x8000000080008008n
    ];
    var ROT = [
      [0, 36, 3, 41, 18],
      [1, 44, 10, 45, 2],
      [62, 6, 43, 15, 61],
      [28, 55, 25, 21, 56],
      [27, 20, 39, 8, 14]
    ];
    function rotl(x, n) {
      if (n === 0) return x;
      var k = BigInt(n);
      return (x << k | x >> 64n - k) & MASK64;
    }
    function permute(A) {
      var C = new Array(5);
      var B = new Array(25);
      for (var round = 0; round < 24; round += 1) {
        for (var x = 0; x < 5; x += 1) {
          C[x] = A[x] ^ A[x + 5] ^ A[x + 10] ^ A[x + 15] ^ A[x + 20];
        }
        for (var x2 = 0; x2 < 5; x2 += 1) {
          var d = C[(x2 + 4) % 5] ^ rotl(C[(x2 + 1) % 5], 1);
          for (var y = 0; y < 5; y += 1) A[x2 + 5 * y] ^= d;
        }
        for (var x3 = 0; x3 < 5; x3 += 1) {
          for (var y3 = 0; y3 < 5; y3 += 1) {
            B[y3 + 5 * ((2 * x3 + 3 * y3) % 5)] = rotl(A[x3 + 5 * y3], ROT[x3][y3]);
          }
        }
        for (var x4 = 0; x4 < 5; x4 += 1) {
          for (var y4 = 0; y4 < 5; y4 += 1) {
            A[x4 + 5 * y4] = B[x4 + 5 * y4] ^ ~B[(x4 + 1) % 5 + 5 * y4] & MASK64 & B[(x4 + 2) % 5 + 5 * y4];
          }
        }
        A[0] ^= RC[round];
      }
    }
    module2.exports = function keccak512(bytes) {
      var A = new Array(25);
      for (var i = 0; i < 25; i += 1) A[i] = 0n;
      var len = bytes.length;
      var total = Math.ceil((len + 1) / RATE) * RATE;
      var buf = new Uint8Array(total);
      buf.set(bytes, 0);
      buf[len] ^= 1;
      buf[total - 1] ^= 128;
      for (var off = 0; off < total; off += RATE) {
        for (var lane = 0; lane < RATE / 8; lane += 1) {
          var w = 0n;
          for (var q = 7; q >= 0; q -= 1) w = w << 8n | BigInt(buf[off + lane * 8 + q] || 0);
          A[lane] ^= w;
        }
        permute(A);
      }
      var out = new Uint8Array(64);
      for (var n = 0; n < 64; n += 1) {
        out[n] = Number(A[n >> 3] >> BigInt(n % 8 * 8) & 0xffn);
      }
      return out;
    };
  }
});

// packages/addons/devtools/client/units/hash/hmac.cjs
var require_hmac = __commonJS({
  "packages/addons/devtools/client/units/hash/hmac.cjs"(exports2, module2) {
    "use strict";
    function normalizeKey(keyBytes, hash, blockSize) {
      var key = keyBytes;
      if (key.length > blockSize) key = hash(key);
      var out = new Uint8Array(blockSize);
      out.set(key, 0);
      return out;
    }
    module2.exports = function hmac(algo, keyBytes, msgBytes) {
      var block = algo.blockSize;
      var key = normalizeKey(keyBytes, algo.hash, block);
      var inner = new Uint8Array(block + msgBytes.length);
      var outer = new Uint8Array(block + algo.hash(new Uint8Array(0)).length);
      for (var i = 0; i < block; i += 1) {
        inner[i] = key[i] ^ 54;
      }
      inner.set(msgBytes, block);
      var innerHash = algo.hash(inner);
      for (var j = 0; j < block; j += 1) {
        outer[j] = key[j] ^ 92;
      }
      outer.set(innerHash, block);
      return algo.hash(outer);
    };
  }
});

// packages/addons/devtools/client/units/hash/encode.cjs
var require_encode = __commonJS({
  "packages/addons/devtools/client/units/hash/encode.cjs"(exports2, module2) {
    "use strict";
    var TABLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    function hex(bytes) {
      var out = "";
      for (var i = 0; i < bytes.length; i += 1) {
        out += (bytes[i] < 16 ? "0" : "") + bytes[i].toString(16);
      }
      return out;
    }
    function base64(bytes) {
      var out = "";
      for (var i = 0; i < bytes.length; i += 3) {
        var b0 = bytes[i];
        var b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
        var b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
        out += TABLE[b0 >> 2];
        out += TABLE[(b0 & 3) << 4 | b1 >> 4];
        out += i + 1 < bytes.length ? TABLE[(b1 & 15) << 2 | b2 >> 6] : "=";
        out += i + 2 < bytes.length ? TABLE[b2 & 63] : "=";
      }
      return out;
    }
    function base64url(bytes) {
      return base64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    function binary(bytes) {
      var parts = [];
      for (var i = 0; i < bytes.length; i += 1) {
        parts.push(bytes[i].toString(2).padStart(8, "0"));
      }
      return parts.join(" ");
    }
    var ENCODERS = { hex, base64, base64url, binary };
    function encode(bytes, kind) {
      var fn = ENCODERS[kind] || hex;
      return fn(bytes);
    }
    module2.exports = { encode, hex, base64, base64url, binary, ENCODERS };
  }
});

// packages/addons/devtools/client/units/hash/digests.cjs
var require_digests = __commonJS({
  "packages/addons/devtools/client/units/hash/digests.cjs"(exports2, module2) {
    "use strict";
    var md5 = require_md5();
    var sha1 = require_sha1();
    var sha256 = require_sha256();
    var sha512 = require_sha512();
    var ripemd160 = require_ripemd160();
    var keccak512 = require_keccak();
    var hmac = require_hmac();
    var enc = require_encode();
    var ALGOS = [
      { id: "md5", label: "MD5", blockSize: 64, hash: md5 },
      { id: "sha1", label: "SHA1", blockSize: 64, hash: sha1 },
      { id: "sha224", label: "SHA224", blockSize: 64, hash: sha256.sha224 },
      { id: "sha256", label: "SHA256", blockSize: 64, hash: sha256.sha256 },
      { id: "sha384", label: "SHA384", blockSize: 128, hash: sha512.sha384 },
      { id: "sha512", label: "SHA512", blockSize: 128, hash: sha512.sha512 },
      { id: "sha3", label: "SHA3-512", blockSize: 72, hash: keccak512 },
      { id: "ripemd160", label: "RIPEMD160", blockSize: 64, hash: ripemd160 }
    ];
    function bytesOf(text) {
      return new TextEncoder().encode(text);
    }
    function digestAll(text, encoding) {
      var bytes = bytesOf(text);
      return ALGOS.map(function(algo) {
        var out = algo.hash(bytes);
        return { id: algo.id, label: algo.label, bytes: out, text: enc.encode(out, encoding) };
      });
    }
    function hmacAll(text, keyText, encoding) {
      var msg = bytesOf(text);
      var key = bytesOf(keyText);
      return ALGOS.map(function(algo) {
        var out = hmac(algo, key, msg);
        return { id: algo.id, label: algo.label, bytes: out, text: enc.encode(out, encoding) };
      });
    }
    module2.exports = {
      ALGOS,
      ENCODINGS: [
        { id: "hex", label: "Hex" },
        { id: "base64", label: "Base64" },
        { id: "base64url", label: "Base64url" },
        { id: "binary", label: "Binary" }
      ],
      digestAll,
      hmacAll
    };
  }
});

// packages/addons/devtools/client/units/hash/index.cjs
var require_hash = __commonJS({
  "packages/addons/devtools/client/units/hash/index.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var digests = require_digests();
    var i18n = require_i18n();
    var session = require_session();
    var C = require_common();
    var ui2 = require_icons2();
    var copyText = require_clipboard().copyText;
    var MODES = [
      { id: "hash", labelKey: "hashModeHash" },
      { id: "hmac", labelKey: "hashModeHmac" }
    ];
    module2.exports = function Hash2(props) {
      var h = props.h || React2.createElement;
      var T = i18n.pick(props.lang === "en" ? "en" : "zh");
      var Icon2 = ui2.Icon;
      var modeState = session.useStored(React2, "hash.modeState", "hash");
      var mode = modeState[0];
      var setMode = modeState[1];
      var textState = session.useStored(React2, "hash.textState", "");
      var text = textState[0];
      var setText = textState[1];
      var keyState = session.useStored(React2, "hash.keyState", "");
      var key = keyState[0];
      var setKey = keyState[1];
      var encState = session.useStored(React2, "hash.encState", "hex");
      var encoding = encState[0];
      var setEncoding = encState[1];
      var rowsState = session.useStored(React2, "hash.rowsState", []);
      var rows = rowsState[0];
      var setRows = rowsState[1];
      var copiedState = React2.useState("");
      var copied = copiedState[0];
      var setCopied = copiedState[1];
      React2.useEffect(
        function() {
          if (!text) {
            setRows([]);
            return void 0;
          }
          var timer = setTimeout(function() {
            try {
              setRows(mode === "hmac" ? digests.hmacAll(text, key, encoding) : digests.digestAll(text, encoding));
            } catch (err) {
              setRows([]);
            }
          }, 120);
          return function() {
            clearTimeout(timer);
          };
        },
        [mode, text, key, encoding]
      );
      function copyRow(row) {
        copyText(row.text).then(function(ok) {
          setCopied(row.id + ":" + (ok ? T.copied : T.copyFail));
          setTimeout(function() {
            setCopied("");
          }, 1600);
        });
      }
      var encSegs = digests.ENCODINGS.map(function(item) {
        return h(
          "button",
          {
            key: item.id,
            type: "button",
            className: "wbdt-seg" + (encoding === item.id ? " is-on" : ""),
            "aria-pressed": encoding === item.id,
            onClick: function() {
              setEncoding(item.id);
            }
          },
          item.label
        );
      });
      var modeSegs = MODES.map(function(item) {
        return h(
          "button",
          {
            key: item.id,
            type: "button",
            className: "wbdt-seg" + (mode === item.id ? " is-on" : ""),
            "aria-pressed": mode === item.id,
            onClick: function() {
              setMode(item.id);
            }
          },
          T[item.labelKey]
        );
      });
      return h(
        "div",
        { className: "wbdt-hash" },
        h(
          "div",
          { className: "wbdt-toolbar" },
          h("div", { className: "wbdt-seg-group", role: "group", "aria-label": T.unitHash }, modeSegs),
          h("div", { className: "wbdt-seg-group", role: "group", "aria-label": T.hashEncoding }, encSegs),
          h("div", { className: "wbdt-toolbar-grow" }),
          copied ? h("span", { className: "wbdt-status-copied" }, copied.slice(copied.indexOf(":") + 1)) : null,
          h(
            C.Btn,
            {
              h,
              kind: "ghost",
              disabled: !text,
              title: T.clear,
              onClick: function() {
                setText("");
              }
            },
            T.clear
          )
        ),
        h("textarea", {
          className: "wbdt-textarea wbdt-hash-input",
          value: text,
          placeholder: T.hashInputPlaceholder,
          spellCheck: false,
          "aria-label": T.hashInput,
          onChange: function(event) {
            setText(event.target.value);
          }
        }),
        mode === "hmac" ? h(
          "div",
          { className: "wbdt-hash-key" },
          h("label", { htmlFor: "wbdt-hmac-key" }, T.hashKey),
          h("input", {
            id: "wbdt-hmac-key",
            type: "text",
            value: key,
            placeholder: T.hashKeyPlaceholder,
            spellCheck: false,
            autoComplete: "off",
            onChange: function(event) {
              setKey(event.target.value);
            }
          })
        ) : null,
        text ? h(
          "div",
          { className: "wbdt-hash-list", role: "list" },
          rows.map(function(row) {
            return h(
              "div",
              { className: "wbdt-hash-row", key: row.id, role: "listitem" },
              h("span", { className: "wbdt-hash-name" }, row.label),
              h("code", { className: "wbdt-hash-value", title: row.text }, row.text),
              h(
                "button",
                {
                  type: "button",
                  className: "wbdt-hash-copy",
                  title: T.copy + " " + row.label,
                  "aria-label": T.copy + " " + row.label,
                  onClick: function() {
                    copyRow(row);
                  }
                },
                h(Icon2, { name: "copy", size: 13 })
              )
            );
          })
        ) : h("div", { className: "wbdt-empty" }, T.hashEmpty),
        h("div", { className: "wbdt-hash-note" }, T.hashNote)
      );
    };
  }
});

// packages/addons/devtools/client/units/aes/des.cjs
var require_des = __commonJS({
  "packages/addons/devtools/client/units/aes/des.cjs"(exports2, module2) {
    "use strict";
    var IP = [
      58,
      50,
      42,
      34,
      26,
      18,
      10,
      2,
      60,
      52,
      44,
      36,
      28,
      20,
      12,
      4,
      62,
      54,
      46,
      38,
      30,
      22,
      14,
      6,
      64,
      56,
      48,
      40,
      32,
      24,
      16,
      8,
      57,
      49,
      41,
      33,
      25,
      17,
      9,
      1,
      59,
      51,
      43,
      35,
      27,
      19,
      11,
      3,
      61,
      53,
      45,
      37,
      29,
      21,
      13,
      5,
      63,
      55,
      47,
      39,
      31,
      23,
      15,
      7
    ];
    var FP = [
      40,
      8,
      48,
      16,
      56,
      24,
      64,
      32,
      39,
      7,
      47,
      15,
      55,
      23,
      63,
      31,
      38,
      6,
      46,
      14,
      54,
      22,
      62,
      30,
      37,
      5,
      45,
      13,
      53,
      21,
      61,
      29,
      36,
      4,
      44,
      12,
      52,
      20,
      60,
      28,
      35,
      3,
      43,
      11,
      51,
      19,
      59,
      27,
      34,
      2,
      42,
      10,
      50,
      18,
      58,
      26,
      33,
      1,
      41,
      9,
      49,
      17,
      57,
      25
    ];
    var E = [
      32,
      1,
      2,
      3,
      4,
      5,
      4,
      5,
      6,
      7,
      8,
      9,
      8,
      9,
      10,
      11,
      12,
      13,
      12,
      13,
      14,
      15,
      16,
      17,
      16,
      17,
      18,
      19,
      20,
      21,
      20,
      21,
      22,
      23,
      24,
      25,
      24,
      25,
      26,
      27,
      28,
      29,
      28,
      29,
      30,
      31,
      32,
      1
    ];
    var P = [
      16,
      7,
      20,
      21,
      29,
      12,
      28,
      17,
      1,
      15,
      23,
      26,
      5,
      18,
      31,
      10,
      2,
      8,
      24,
      14,
      32,
      27,
      3,
      9,
      19,
      13,
      30,
      6,
      22,
      11,
      4,
      25
    ];
    var PC1 = [
      57,
      49,
      41,
      33,
      25,
      17,
      9,
      1,
      58,
      50,
      42,
      34,
      26,
      18,
      10,
      2,
      59,
      51,
      43,
      35,
      27,
      19,
      11,
      3,
      60,
      52,
      44,
      36,
      63,
      55,
      47,
      39,
      31,
      23,
      15,
      7,
      62,
      54,
      46,
      38,
      30,
      22,
      14,
      6,
      61,
      53,
      45,
      37,
      29,
      21,
      13,
      5,
      28,
      20,
      12,
      4
    ];
    var PC2 = [
      14,
      17,
      11,
      24,
      1,
      5,
      3,
      28,
      15,
      6,
      21,
      10,
      23,
      19,
      12,
      4,
      26,
      8,
      16,
      7,
      27,
      20,
      13,
      2,
      41,
      52,
      31,
      37,
      47,
      55,
      30,
      40,
      51,
      45,
      33,
      48,
      44,
      49,
      39,
      56,
      34,
      53,
      46,
      42,
      50,
      36,
      29,
      32
    ];
    var SHIFTS = [1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1];
    var SBOX = [
      [
        14,
        4,
        13,
        1,
        2,
        15,
        11,
        8,
        3,
        10,
        6,
        12,
        5,
        9,
        0,
        7,
        0,
        15,
        7,
        4,
        14,
        2,
        13,
        1,
        10,
        6,
        12,
        11,
        9,
        5,
        3,
        8,
        4,
        1,
        14,
        8,
        13,
        6,
        2,
        11,
        15,
        12,
        9,
        7,
        3,
        10,
        5,
        0,
        15,
        12,
        8,
        2,
        4,
        9,
        1,
        7,
        5,
        11,
        3,
        14,
        10,
        0,
        6,
        13
      ],
      [
        15,
        1,
        8,
        14,
        6,
        11,
        3,
        4,
        9,
        7,
        2,
        13,
        12,
        0,
        5,
        10,
        3,
        13,
        4,
        7,
        15,
        2,
        8,
        14,
        12,
        0,
        1,
        10,
        6,
        9,
        11,
        5,
        0,
        14,
        7,
        11,
        10,
        4,
        13,
        1,
        5,
        8,
        12,
        6,
        9,
        3,
        2,
        15,
        13,
        8,
        10,
        1,
        3,
        15,
        4,
        2,
        11,
        6,
        7,
        12,
        0,
        5,
        14,
        9
      ],
      [
        10,
        0,
        9,
        14,
        6,
        3,
        15,
        5,
        1,
        13,
        12,
        7,
        11,
        4,
        2,
        8,
        13,
        7,
        0,
        9,
        3,
        4,
        6,
        10,
        2,
        8,
        5,
        14,
        12,
        11,
        15,
        1,
        13,
        6,
        4,
        9,
        8,
        15,
        3,
        0,
        11,
        1,
        2,
        12,
        5,
        10,
        14,
        7,
        1,
        10,
        13,
        0,
        6,
        9,
        8,
        7,
        4,
        15,
        14,
        3,
        11,
        5,
        2,
        12
      ],
      [
        7,
        13,
        14,
        3,
        0,
        6,
        9,
        10,
        1,
        2,
        8,
        5,
        11,
        12,
        4,
        15,
        13,
        8,
        11,
        5,
        6,
        15,
        0,
        3,
        4,
        7,
        2,
        12,
        1,
        10,
        14,
        9,
        10,
        6,
        9,
        0,
        12,
        11,
        7,
        13,
        15,
        1,
        3,
        14,
        5,
        2,
        8,
        4,
        3,
        15,
        0,
        6,
        10,
        1,
        13,
        8,
        9,
        4,
        5,
        11,
        12,
        7,
        2,
        14
      ],
      [
        2,
        12,
        4,
        1,
        7,
        10,
        11,
        6,
        8,
        5,
        3,
        15,
        13,
        0,
        14,
        9,
        14,
        11,
        2,
        12,
        4,
        7,
        13,
        1,
        5,
        0,
        15,
        10,
        3,
        9,
        8,
        6,
        4,
        2,
        1,
        11,
        10,
        13,
        7,
        8,
        15,
        9,
        12,
        5,
        6,
        3,
        0,
        14,
        11,
        8,
        12,
        7,
        1,
        14,
        2,
        13,
        6,
        15,
        0,
        9,
        10,
        4,
        5,
        3
      ],
      [
        12,
        1,
        10,
        15,
        9,
        2,
        6,
        8,
        0,
        13,
        3,
        4,
        14,
        7,
        5,
        11,
        10,
        15,
        4,
        2,
        7,
        12,
        9,
        5,
        6,
        1,
        13,
        14,
        0,
        11,
        3,
        8,
        9,
        14,
        15,
        5,
        2,
        8,
        12,
        3,
        7,
        0,
        4,
        10,
        1,
        13,
        11,
        6,
        4,
        3,
        2,
        12,
        9,
        5,
        15,
        10,
        11,
        14,
        1,
        7,
        6,
        0,
        8,
        13
      ],
      [
        4,
        11,
        2,
        14,
        15,
        0,
        8,
        13,
        3,
        12,
        9,
        7,
        5,
        10,
        6,
        1,
        13,
        0,
        11,
        7,
        4,
        9,
        1,
        10,
        14,
        3,
        5,
        12,
        2,
        15,
        8,
        6,
        1,
        4,
        11,
        13,
        12,
        3,
        7,
        14,
        10,
        15,
        6,
        8,
        0,
        5,
        9,
        2,
        6,
        11,
        13,
        8,
        1,
        4,
        10,
        7,
        9,
        5,
        0,
        15,
        14,
        2,
        3,
        12
      ],
      [
        13,
        2,
        8,
        4,
        6,
        15,
        11,
        1,
        10,
        9,
        3,
        14,
        5,
        0,
        12,
        7,
        1,
        15,
        13,
        8,
        10,
        3,
        7,
        4,
        12,
        5,
        6,
        11,
        0,
        14,
        9,
        2,
        7,
        11,
        4,
        1,
        9,
        12,
        14,
        2,
        0,
        6,
        10,
        13,
        15,
        3,
        5,
        8,
        2,
        1,
        14,
        7,
        4,
        10,
        8,
        13,
        15,
        12,
        9,
        0,
        3,
        5,
        6,
        11
      ]
    ];
    var MASK28 = 0xfffffffn;
    var MASK32 = 0xffffffffn;
    function permute(input, table, inBits) {
      var out = 0n;
      for (var i = 0; i < table.length; i += 1) {
        var bit = input >> BigInt(inBits - table[i]) & 1n;
        out = out << 1n | bit;
      }
      return out;
    }
    function rotate28(value, by) {
      var v = BigInt(by);
      return (value << v | value >> 28n - v) & MASK28;
    }
    function subkeys(keyBytes) {
      var key = 0n;
      for (var i = 0; i < 8; i += 1) key = key << 8n | BigInt(keyBytes[i]);
      var pc1 = permute(key, PC1, 64);
      var c = pc1 >> 28n & MASK28;
      var d = pc1 & MASK28;
      var out = [];
      for (var round = 0; round < 16; round += 1) {
        c = rotate28(c, SHIFTS[round]);
        d = rotate28(d, SHIFTS[round]);
        out.push(permute(c << 28n | d, PC2, 56));
      }
      return out;
    }
    function feistel(r, k) {
      var x = permute(r, E, 32) ^ k;
      var out = 0n;
      for (var i = 0; i < 8; i += 1) {
        var six = Number(x >> BigInt((7 - i) * 6) & 0x3fn);
        var row = (six >> 5 & 1) * 2 + (six & 1);
        var col = six >> 1 & 15;
        out = out << 4n | BigInt(SBOX[i][row * 16 + col]);
      }
      return permute(out, P, 32);
    }
    function desBlock(block, keys, encrypt) {
      var x = permute(block, IP, 64);
      var l = x >> 32n & MASK32;
      var r = x & MASK32;
      for (var i = 0; i < 16; i += 1) {
        var k = keys[encrypt ? i : 15 - i];
        var next = l ^ feistel(r, k);
        l = r;
        r = next;
      }
      return permute(r << 32n | l, FP, 64);
    }
    function bytesToBlock(bytes, off) {
      var b = 0n;
      for (var i = 0; i < 8; i += 1) b = b << 8n | BigInt(bytes[off + i]);
      return b;
    }
    function blockToBytes(block, out, off) {
      for (var i = 7; i >= 0; i -= 1) {
        out[off + i] = Number(block & 0xffn);
        block >>= 8n;
      }
    }
    function des3Cbc(data, key, iv, encrypt) {
      var k1 = subkeys(key.subarray(0, 8));
      var k2 = subkeys(key.subarray(8, 16));
      var k3 = subkeys(key.subarray(16, 24));
      if (encrypt) {
        var pad = 8 - data.length % 8;
        var buf = new Uint8Array(data.length + pad);
        buf.set(data, 0);
        for (var p = 0; p < pad; p += 1) buf[data.length + p] = pad;
        var out = new Uint8Array(buf.length);
        var prev = bytesToBlock(iv, 0);
        for (var off = 0; off < buf.length; off += 8) {
          var block = bytesToBlock(buf, off) ^ prev;
          block = desBlock(block, k1, true);
          block = desBlock(block, k2, false);
          block = desBlock(block, k3, true);
          blockToBytes(block, out, off);
          prev = block;
        }
        return out;
      }
      if (data.length === 0 || data.length % 8 !== 0) throw new Error("cipher-length");
      var plain = new Uint8Array(data.length);
      var prevC = bytesToBlock(iv, 0);
      for (var o = 0; o < data.length; o += 8) {
        var c = bytesToBlock(data, o);
        var m = desBlock(c, k3, false);
        m = desBlock(m, k2, true);
        m = desBlock(m, k1, false);
        blockToBytes(m ^ prevC, plain, o);
        prevC = c;
      }
      var padding = plain[plain.length - 1];
      if (padding < 1 || padding > 8) throw new Error("bad-padding");
      for (var q = plain.length - padding; q < plain.length; q += 1) {
        if (plain[q] !== padding) throw new Error("bad-padding");
      }
      return plain.subarray(0, plain.length - padding);
    }
    module2.exports = { des3Cbc };
  }
});

// packages/addons/devtools/client/units/aes/openssl.cjs
var require_openssl = __commonJS({
  "packages/addons/devtools/client/units/aes/openssl.cjs"(exports2, module2) {
    "use strict";
    var des3 = require_des();
    var base64 = require_encode().base64;
    var ALGOS = [
      { id: "aes-256-cbc", label: "AES-256-CBC", kind: "aes", keyLen: 32, ivLen: 16 },
      { id: "aes-192-cbc", label: "AES-192-CBC", kind: "aes", keyLen: 24, ivLen: 16 },
      { id: "aes-128-cbc", label: "AES-128-CBC", kind: "aes", keyLen: 16, ivLen: 16 },
      { id: "des-ede3-cbc", label: "3DES-CBC", kind: "des", keyLen: 24, ivLen: 8 }
    ];
    var SALT_HEADER = [83, 97, 108, 116, 101, 100, 95, 95];
    function findAlgo(id) {
      for (var i = 0; i < ALGOS.length; i += 1) if (ALGOS[i].id === id) return ALGOS[i];
      return null;
    }
    function utf8Bytes(text) {
      return new TextEncoder().encode(text);
    }
    function base64Bytes(text) {
      var clean = String(text).replace(/\s+/g, "");
      if (!clean || clean.length % 4 !== 0) {
        if (clean.length % 4 === 2) clean += "==";
        else if (clean.length % 4 === 3) clean += "=";
        else if (clean.length % 4 !== 0) throw new Error("bad-base64");
      }
      var TABLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      var lookup = {};
      for (var i = 0; i < TABLE.length; i += 1) lookup[TABLE[i]] = i;
      var out = [];
      for (var p = 0; p < clean.length; p += 4) {
        var c0 = lookup[clean[p]];
        var c1 = lookup[clean[p + 1]];
        var c2 = clean[p + 2] === "=" ? 0 : lookup[clean[p + 2]];
        var c3 = clean[p + 3] === "=" ? 0 : lookup[clean[p + 3]];
        if (c0 === void 0 || c1 === void 0 || c2 === void 0 || c3 === void 0) {
          throw new Error("bad-base64");
        }
        out.push((c0 << 2 | c1 >> 4) & 255);
        if (clean[p + 2] !== "=") out.push((c1 << 4 | c2 >> 2) & 255);
        if (clean[p + 3] !== "=") out.push((c2 << 6 | c3) & 255);
      }
      return new Uint8Array(out);
    }
    function evpBytesToKey(passwordBytes, saltBytes, keyLen, ivLen) {
      var md5 = require_md5();
      var need = keyLen + ivLen;
      var chunks = [];
      var prev = new Uint8Array(0);
      var total = 0;
      while (total < need) {
        var input = new Uint8Array(prev.length + passwordBytes.length + saltBytes.length);
        input.set(prev, 0);
        input.set(passwordBytes, prev.length);
        input.set(saltBytes, prev.length + passwordBytes.length);
        prev = md5(input);
        chunks.push(prev);
        total += prev.length;
      }
      var all = new Uint8Array(need);
      var at = 0;
      for (var i = 0; i < chunks.length; i += 1) {
        var take = Math.min(chunks[i].length, need - at);
        all.set(chunks[i].subarray(0, take), at);
        at += take;
        if (at >= need) break;
      }
      return { key: all.subarray(0, keyLen), iv: all.subarray(keyLen, keyLen + ivLen) };
    }
    function randomSalt() {
      var salt = new Uint8Array(8);
      var source = globalThis.crypto;
      if (!source || !source.getRandomValues) throw new Error("no-random");
      source.getRandomValues(salt);
      return salt;
    }
    function subtle() {
      var cryptoObj = globalThis.crypto;
      if (!cryptoObj || !cryptoObj.subtle) throw new Error("no-subtle");
      return cryptoObj.subtle;
    }
    async function aesCbc(data, key, iv, encrypt2) {
      var api = subtle();
      var cryptoKey = await api.importKey("raw", key, { name: "AES-CBC" }, false, [encrypt2 ? "encrypt" : "decrypt"]);
      var result = await api[encrypt2 ? "encrypt" : "decrypt"]({ name: "AES-CBC", iv }, cryptoKey, data);
      return new Uint8Array(result);
    }
    async function encrypt(algoId, password, plainText) {
      var algo = findAlgo(algoId);
      if (!algo) return { ok: false, error: "unknown-algo" };
      if (!password) return { ok: false, error: "no-password" };
      try {
        var salt = randomSalt();
        var derived = evpBytesToKey(utf8Bytes(password), salt, algo.keyLen, algo.ivLen);
        var data = utf8Bytes(plainText);
        var body = algo.kind === "aes" ? await aesCbc(data, derived.key, derived.iv, true) : des3.des3Cbc(data, derived.key, derived.iv, true);
        var out = new Uint8Array(16 + body.length);
        out.set(SALT_HEADER, 0);
        out.set(salt, 8);
        out.set(body, 16);
        return { ok: true, text: base64(out) };
      } catch (err) {
        return { ok: false, error: String(err && err.message ? err.message : err) };
      }
    }
    async function decrypt(algoId, password, cipherText) {
      var algo = findAlgo(algoId);
      if (!algo) return { ok: false, error: "unknown-algo" };
      if (!password) return { ok: false, error: "no-password" };
      try {
        var raw = base64Bytes(cipherText);
        var salt = new Uint8Array(0);
        var body = raw;
        if (raw.length >= 16 && SALT_HEADER.every(function(b, i) {
          return raw[i] === b;
        })) {
          salt = raw.subarray(8, 16);
          body = raw.subarray(16);
        }
        if (body.length === 0) return { ok: false, error: "empty-cipher" };
        var derived = evpBytesToKey(utf8Bytes(password), salt, algo.keyLen, algo.ivLen);
        var plain = algo.kind === "aes" ? await aesCbc(body, derived.key, derived.iv, false) : des3.des3Cbc(body, derived.key, derived.iv, false);
        var text = new TextDecoder("utf-8", { fatal: false }).decode(plain);
        return { ok: true, text };
      } catch (err) {
        return { ok: false, error: String(err && err.message ? err.message : err) };
      }
    }
    module2.exports = {
      ALGOS,
      evpBytesToKey,
      encrypt,
      decrypt,
      base64Bytes
    };
  }
});

// packages/addons/devtools/client/units/aes/index.cjs
var require_aes = __commonJS({
  "packages/addons/devtools/client/units/aes/index.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var api = require_openssl();
    var i18n = require_i18n();
    var session = require_session();
    var C = require_common();
    var ui2 = require_icons2();
    var copyText = require_clipboard().copyText;
    var MODES = [
      { id: "encrypt", labelKey: "aesEncrypt" },
      { id: "decrypt", labelKey: "aesDecrypt" }
    ];
    module2.exports = function Aes(props) {
      var h = props.h || React2.createElement;
      var T = i18n.pick(props.lang === "en" ? "en" : "zh");
      var stacked = !!props.stacked;
      var Icon2 = ui2.Icon;
      var algoState = session.useStored(React2, "aes.algoState", "aes-256-cbc");
      var algoId = algoState[0];
      var setAlgo = algoState[1];
      var modeState = session.useStored(React2, "aes.modeState", "encrypt");
      var mode = modeState[0];
      var setMode = modeState[1];
      var pwState = session.useStored(React2, "aes.pwState", "");
      var password = pwState[0];
      var setPassword = pwState[1];
      var inputState = session.useStored(React2, "aes.inputState", "");
      var input = inputState[0];
      var setInput = inputState[1];
      var outState = session.useStored(React2, "aes.outState", "");
      var output = outState[0];
      var setOutput = outState[1];
      var busyState = React2.useState(false);
      var busy = busyState[0];
      var setBusy = busyState[1];
      var errorState = React2.useState("");
      var error = errorState[0];
      var setError = errorState[1];
      var copiedState = React2.useState("");
      var copied = copiedState[0];
      var setCopied = copiedState[1];
      React2.useEffect(
        function() {
          var cancelled = false;
          if (!input || !password) {
            setOutput("");
            setError("");
            return function() {
              cancelled = true;
            };
          }
          setBusy(true);
          if (typeof props.onStatus === "function") props.onStatus({ state: "running" });
          var timer = setTimeout(function() {
            var pending = mode === "encrypt" ? api.encrypt(algoId, password, input) : api.decrypt(algoId, password, input);
            pending.then(function(result) {
              if (cancelled) return;
              setBusy(false);
              if (result.ok) {
                setOutput(result.text);
                setError("");
                if (typeof props.onStatus === "function") props.onStatus(null);
              } else {
                setOutput("");
                setError(result.error === "empty-cipher" || result.error === "bad-padding" || result.error === "OperationError" ? T.aesBad : T.aesBad);
                if (typeof props.onStatus === "function") props.onStatus({ state: "error", title: T.aesBad, description: T.aesNote });
              }
            });
          }, 250);
          return function() {
            cancelled = true;
            clearTimeout(timer);
            setBusy(false);
          };
        },
        [algoId, mode, password, input]
      );
      function copyOutput() {
        if (!output) return;
        copyText(output).then(function(ok) {
          setCopied(ok ? T.copied : T.copyFail);
          setTimeout(function() {
            setCopied("");
          }, 1600);
        });
      }
      var algoSegs = api.ALGOS.map(function(algo) {
        return h(
          "button",
          {
            key: algo.id,
            type: "button",
            className: "wbdt-seg" + (algoId === algo.id ? " is-on" : ""),
            "aria-pressed": algoId === algo.id,
            onClick: function() {
              setAlgo(algo.id);
            }
          },
          algo.label
        );
      });
      var modeSegs = MODES.map(function(item) {
        return h(
          "button",
          {
            key: item.id,
            type: "button",
            className: "wbdt-seg" + (mode === item.id ? " is-on" : ""),
            "aria-pressed": mode === item.id,
            onClick: function() {
              setMode(item.id);
            }
          },
          T[item.labelKey]
        );
      });
      return h(
        "div",
        { className: "wbdt-enc wbdt-aes" },
        h(
          "div",
          { className: "wbdt-toolbar" },
          h("div", { className: "wbdt-seg-group", role: "group", "aria-label": T.unitAes }, algoSegs),
          h("div", { className: "wbdt-seg-group", role: "group", "aria-label": T.aesMode }, modeSegs),
          h("div", { className: "wbdt-toolbar-grow" }),
          copied ? h("span", { className: "wbdt-status-copied" }, copied) : null,
          busy ? h("span", { className: "wbdt-status-hint" }, "\u2026") : null,
          h(
            C.Btn,
            {
              h,
              kind: "ghost",
              disabled: !output,
              title: T.copy,
              onClick: copyOutput
            },
            h(Icon2, { name: "copy", size: 13 })
          ),
          h(
            C.Btn,
            {
              h,
              kind: "ghost",
              disabled: !input,
              title: T.clear,
              onClick: function() {
                setInput("");
                setOutput("");
              }
            },
            T.clear
          )
        ),
        h(
          "div",
          { className: "wbdt-hash-key" },
          h("label", { htmlFor: "wbdt-aes-password" }, T.aesPassword),
          h("input", {
            id: "wbdt-aes-password",
            type: "password",
            value: password,
            placeholder: T.aesPasswordPlaceholder,
            spellCheck: false,
            autoComplete: "off",
            onChange: function(event) {
              setPassword(event.target.value);
            }
          })
        ),
        error ? h(C.Notice, { h, kind: "error", text: error }) : null,
        h(
          "div",
          { className: "wbdt-enc-grid" + (stacked ? " is-stacked" : "") },
          h(
            "section",
            { className: "wbdt-enc-panel" },
            h("header", { className: "wbdt-enc-head" }, h("span", null, mode === "encrypt" ? T.aesInput : T.aesCipher)),
            h("textarea", {
              className: "wbdt-textarea",
              value: input,
              placeholder: mode === "encrypt" ? T.aesPlaceholder : T.aesCipherPlaceholder,
              spellCheck: false,
              "aria-label": mode === "encrypt" ? T.aesInput : T.aesCipher,
              onChange: function(event) {
                setInput(event.target.value);
              }
            })
          ),
          h(
            "section",
            { className: "wbdt-enc-panel" },
            h("header", { className: "wbdt-enc-head" }, h("span", null, mode === "encrypt" ? T.aesCipher : T.aesResult)),
            h("textarea", {
              className: "wbdt-textarea",
              value: output,
              placeholder: T.aesEmpty,
              readOnly: true,
              spellCheck: false,
              "aria-label": mode === "encrypt" ? T.aesCipher : T.aesResult
            })
          )
        ),
        h("div", { className: "wbdt-hash-note" }, T.aesNote)
      );
    };
  }
});

// packages/addons/devtools/client/units/rsa/keys.cjs
var require_keys = __commonJS({
  "packages/addons/devtools/client/units/rsa/keys.cjs"(exports2, module2) {
    "use strict";
    function derTlv(bytes, offset) {
      if (offset + 2 > bytes.length) throw new Error("der-truncated");
      var tag = bytes[offset];
      var first = bytes[offset + 1];
      var len;
      var header;
      if (first & 128) {
        var count = first & 127;
        len = 0;
        for (var i = 0; i < count; i += 1) len = len * 256 + bytes[offset + 2 + i];
        header = offset + 2 + count;
      } else {
        len = first;
        header = offset + 2;
      }
      if (header + len > bytes.length) throw new Error("der-truncated");
      return { tag, start: header, end: header + len };
    }
    function extractPkcs1(pkcs8) {
      var outer = derTlv(pkcs8, 0);
      if (outer.tag !== 48) throw new Error("der-not-sequence");
      var p = outer.start;
      var version = derTlv(pkcs8, p);
      p = version.end;
      var algorithm = derTlv(pkcs8, p);
      p = algorithm.end;
      var inner = derTlv(pkcs8, p);
      if (inner.tag !== 4) throw new Error("der-not-octet-string");
      return pkcs8.subarray(inner.start, inner.end);
    }
    function base64Lines(bytes) {
      var raw = "";
      for (var i = 0; i < bytes.length; i += 1) raw += String.fromCharCode(bytes[i]);
      var b64 = btoa(raw);
      var lines = [];
      for (var p = 0; p < b64.length; p += 64) lines.push(b64.slice(p, p + 64));
      return lines.join("\n");
    }
    function toPem(der, label) {
      return "-----BEGIN " + label + "-----\n" + base64Lines(der) + "\n-----END " + label + "-----";
    }
    function subtle() {
      var cryptoObj = globalThis.crypto;
      if (!cryptoObj || !cryptoObj.subtle) throw new Error("no-subtle");
      return cryptoObj.subtle;
    }
    async function generate(bits) {
      var api = subtle();
      var started = Date.now();
      var pair = await api.generateKey(
        {
          name: "RSA-OAEP",
          modulusLength: bits,
          publicExponent: new Uint8Array([1, 0, 1]),
          hash: "SHA-256"
        },
        true,
        ["encrypt", "decrypt"]
      );
      var spki = new Uint8Array(await api.exportKey("spki", pair.publicKey));
      var pkcs8 = new Uint8Array(await api.exportKey("pkcs8", pair.privateKey));
      return {
        publicKey: toPem(spki, "PUBLIC KEY"),
        privateKey: toPem(extractPkcs1(pkcs8), "RSA PRIVATE KEY"),
        bits,
        ms: Date.now() - started
      };
    }
    module2.exports = { generate, toPem, extractPkcs1, derTlv };
  }
});

// packages/addons/devtools/client/units/rsa/index.cjs
var require_rsa = __commonJS({
  "packages/addons/devtools/client/units/rsa/index.cjs"(exports2, module2) {
    "use strict";
    var DS = require_dropdown_select();
    var React2 = require("react");
    var keys = require_keys();
    var i18n = require_i18n();
    var session = require_session();
    var C = require_common();
    var ui2 = require_icons2();
    var copyText = require_clipboard().copyText;
    var SIZES = [1024, 2048, 3072, 4096];
    module2.exports = function Rsa(props) {
      var h = props.h || React2.createElement;
      var T = i18n.pick(props.lang === "en" ? "en" : "zh");
      var stacked = !!props.stacked;
      var Icon2 = ui2.Icon;
      var bitsState = session.useStored(React2, "rsa.bitsState", 2048);
      var bits = bitsState[0];
      var setBits = bitsState[1];
      var keyState = session.useStored(React2, "rsa.keyState", null);
      var pair = keyState[0];
      var setPair = keyState[1];
      var busyState = React2.useState(false);
      var busy = busyState[0];
      var setBusy = busyState[1];
      var errorState = React2.useState("");
      var error = errorState[0];
      var setError = errorState[1];
      var copiedState = React2.useState("");
      var copied = copiedState[0];
      var setCopied = copiedState[1];
      function report(status) {
        if (typeof props.onStatus === "function") props.onStatus(status);
      }
      function run() {
        setBusy(true);
        setError("");
        report({ state: "running" });
        keys.generate(bits).then(function(result) {
          setPair(result);
          setBusy(false);
          report(null);
        }).catch(function() {
          setBusy(false);
          setError(T.rsaFail);
          report({ state: "error", title: T.rsaFail, description: T.rsaFail });
        });
      }
      function copy(label, text) {
        copyText(text).then(function(ok) {
          setCopied(label + ":" + (ok ? T.copied : T.copyFail));
          setTimeout(function() {
            setCopied("");
          }, 1600);
        });
      }
      function panel(title, value, name) {
        return h(
          "section",
          { className: "wbdt-enc-panel" },
          h(
            "header",
            { className: "wbdt-enc-head" },
            h("span", null, title),
            h(
              "button",
              {
                type: "button",
                className: "wbdt-hash-copy",
                title: T.copy,
                "aria-label": T.copy + " " + title,
                disabled: !value,
                onClick: function() {
                  copy(name, value);
                }
              },
              h(Icon2, { name: "copy", size: 13 })
            )
          ),
          h("textarea", {
            className: "wbdt-textarea",
            value,
            readOnly: true,
            spellCheck: false,
            placeholder: T.rsaEmpty,
            "aria-label": title
          })
        );
      }
      session.setRunner("rsa", run, T.rsaGenerate);
      return h(
        "div",
        { className: "wbdt-rsa" },
        h(
          "div",
          { className: "wbdt-toolbar" },
          h(
            "label",
            { className: "wbdt-inline-field" },
            T.rsaBits,
            h(
              DS.Select,
              {
                className: "wbdt-select",
                value: bits,
                onChange: function(event) {
                  setBits(Number(event.target.value));
                }
              },
              SIZES.map(function(size) {
                return h("option", { key: size, value: size }, size);
              })
            )
          ),
          props.bar ? null : h(C.Btn, { h, kind: "primary", disabled: busy, onClick: run, title: T.rsaGenerate }, busy ? T.rsaBusy : T.rsaGenerate),
          h("div", { className: "wbdt-toolbar-grow" }),
          pair ? h("span", { className: "wbdt-status-hint" }, T.rsaDone.replace("%s", pair.ms)) : null,
          copied ? h("span", { className: "wbdt-status-copied" }, copied.slice(copied.indexOf(":") + 1)) : null
        ),
        error ? h(C.Notice, { h, kind: "error", text: error }) : null,
        h(
          "div",
          { className: "wbdt-rsa-grid" + (stacked ? " is-stacked" : "") },
          panel(T.rsaPublic, pair ? pair.publicKey : "", "public"),
          panel(T.rsaPrivate, pair ? pair.privateKey : "", "private")
        ),
        h("div", { className: "wbdt-hash-note" }, T.rsaNote)
      );
    };
  }
});

// (disabled):crypto
var require_crypto = __commonJS({
  "(disabled):crypto"() {
  }
});

// node_modules/.pnpm/bcryptjs@3.0.3/node_modules/bcryptjs/umd/index.js
var require_umd = __commonJS({
  "node_modules/.pnpm/bcryptjs@3.0.3/node_modules/bcryptjs/umd/index.js"(exports2, module2) {
    (function(global, factory) {
      function preferDefault(exports3) {
        return exports3.default || exports3;
      }
      if (typeof define === "function" && define.amd) {
        define(["crypto"], function(_crypto) {
          var exports3 = {};
          factory(exports3, _crypto);
          return preferDefault(exports3);
        });
      } else if (typeof exports2 === "object") {
        factory(exports2, require_crypto());
        if (typeof module2 === "object") module2.exports = preferDefault(exports2);
      } else {
        (function() {
          var exports3 = {};
          factory(exports3, global.crypto);
          global.bcrypt = preferDefault(exports3);
        })();
      }
    })(
      typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : exports2,
      function(_exports, _crypto) {
        "use strict";
        Object.defineProperty(_exports, "__esModule", {
          value: true
        });
        _exports.compare = compare;
        _exports.compareSync = compareSync;
        _exports.decodeBase64 = decodeBase64;
        _exports.default = void 0;
        _exports.encodeBase64 = encodeBase64;
        _exports.genSalt = genSalt;
        _exports.genSaltSync = genSaltSync;
        _exports.getRounds = getRounds;
        _exports.getSalt = getSalt;
        _exports.hash = hash;
        _exports.hashSync = hashSync;
        _exports.setRandomFallback = setRandomFallback;
        _exports.truncates = truncates;
        _crypto = _interopRequireDefault(_crypto);
        function _interopRequireDefault(e) {
          return e && e.__esModule ? e : { default: e };
        }
        var randomFallback = null;
        function randomBytes(len) {
          try {
            return crypto.getRandomValues(new Uint8Array(len));
          } catch {
          }
          try {
            return _crypto.default.randomBytes(len);
          } catch {
          }
          if (!randomFallback) {
            throw Error(
              "Neither WebCryptoAPI nor a crypto module is available. Use bcrypt.setRandomFallback to set an alternative"
            );
          }
          return randomFallback(len);
        }
        function setRandomFallback(random) {
          randomFallback = random;
        }
        function genSaltSync(rounds, seed_length) {
          rounds = rounds || GENSALT_DEFAULT_LOG2_ROUNDS;
          if (typeof rounds !== "number")
            throw Error(
              "Illegal arguments: " + typeof rounds + ", " + typeof seed_length
            );
          if (rounds < 4) rounds = 4;
          else if (rounds > 31) rounds = 31;
          var salt = [];
          salt.push("$2b$");
          if (rounds < 10) salt.push("0");
          salt.push(rounds.toString());
          salt.push("$");
          salt.push(base64_encode(randomBytes(BCRYPT_SALT_LEN), BCRYPT_SALT_LEN));
          return salt.join("");
        }
        function genSalt(rounds, seed_length, callback) {
          if (typeof seed_length === "function")
            callback = seed_length, seed_length = void 0;
          if (typeof rounds === "function")
            callback = rounds, rounds = void 0;
          if (typeof rounds === "undefined") rounds = GENSALT_DEFAULT_LOG2_ROUNDS;
          else if (typeof rounds !== "number")
            throw Error("illegal arguments: " + typeof rounds);
          function _async(callback2) {
            nextTick(function() {
              try {
                callback2(null, genSaltSync(rounds));
              } catch (err) {
                callback2(err);
              }
            });
          }
          if (callback) {
            if (typeof callback !== "function")
              throw Error("Illegal callback: " + typeof callback);
            _async(callback);
          } else
            return new Promise(function(resolve, reject) {
              _async(function(err, res) {
                if (err) {
                  reject(err);
                  return;
                }
                resolve(res);
              });
            });
        }
        function hashSync(password, salt) {
          if (typeof salt === "undefined") salt = GENSALT_DEFAULT_LOG2_ROUNDS;
          if (typeof salt === "number") salt = genSaltSync(salt);
          if (typeof password !== "string" || typeof salt !== "string")
            throw Error(
              "Illegal arguments: " + typeof password + ", " + typeof salt
            );
          return _hash(password, salt);
        }
        function hash(password, salt, callback, progressCallback) {
          function _async(callback2) {
            if (typeof password === "string" && typeof salt === "number")
              genSalt(salt, function(err, salt2) {
                _hash(password, salt2, callback2, progressCallback);
              });
            else if (typeof password === "string" && typeof salt === "string")
              _hash(password, salt, callback2, progressCallback);
            else
              nextTick(
                callback2.bind(
                  this,
                  Error(
                    "Illegal arguments: " + typeof password + ", " + typeof salt
                  )
                )
              );
          }
          if (callback) {
            if (typeof callback !== "function")
              throw Error("Illegal callback: " + typeof callback);
            _async(callback);
          } else
            return new Promise(function(resolve, reject) {
              _async(function(err, res) {
                if (err) {
                  reject(err);
                  return;
                }
                resolve(res);
              });
            });
        }
        function safeStringCompare(known, unknown) {
          var diff = known.length ^ unknown.length;
          for (var i = 0; i < known.length; ++i) {
            diff |= known.charCodeAt(i) ^ unknown.charCodeAt(i);
          }
          return diff === 0;
        }
        function compareSync(password, hash2) {
          if (typeof password !== "string" || typeof hash2 !== "string")
            throw Error(
              "Illegal arguments: " + typeof password + ", " + typeof hash2
            );
          if (hash2.length !== 60) return false;
          return safeStringCompare(
            hashSync(password, hash2.substring(0, hash2.length - 31)),
            hash2
          );
        }
        function compare(password, hashValue, callback, progressCallback) {
          function _async(callback2) {
            if (typeof password !== "string" || typeof hashValue !== "string") {
              nextTick(
                callback2.bind(
                  this,
                  Error(
                    "Illegal arguments: " + typeof password + ", " + typeof hashValue
                  )
                )
              );
              return;
            }
            if (hashValue.length !== 60) {
              nextTick(callback2.bind(this, null, false));
              return;
            }
            hash(
              password,
              hashValue.substring(0, 29),
              function(err, comp) {
                if (err) callback2(err);
                else callback2(null, safeStringCompare(comp, hashValue));
              },
              progressCallback
            );
          }
          if (callback) {
            if (typeof callback !== "function")
              throw Error("Illegal callback: " + typeof callback);
            _async(callback);
          } else
            return new Promise(function(resolve, reject) {
              _async(function(err, res) {
                if (err) {
                  reject(err);
                  return;
                }
                resolve(res);
              });
            });
        }
        function getRounds(hash2) {
          if (typeof hash2 !== "string")
            throw Error("Illegal arguments: " + typeof hash2);
          return parseInt(hash2.split("$")[2], 10);
        }
        function getSalt(hash2) {
          if (typeof hash2 !== "string")
            throw Error("Illegal arguments: " + typeof hash2);
          if (hash2.length !== 60)
            throw Error("Illegal hash length: " + hash2.length + " != 60");
          return hash2.substring(0, 29);
        }
        function truncates(password) {
          if (typeof password !== "string")
            throw Error("Illegal arguments: " + typeof password);
          return utf8Length(password) > 72;
        }
        var nextTick = typeof setImmediate === "function" ? setImmediate : typeof scheduler === "object" && typeof scheduler.postTask === "function" ? scheduler.postTask.bind(scheduler) : setTimeout;
        function utf8Length(string) {
          var len = 0, c = 0;
          for (var i = 0; i < string.length; ++i) {
            c = string.charCodeAt(i);
            if (c < 128) len += 1;
            else if (c < 2048) len += 2;
            else if ((c & 64512) === 55296 && (string.charCodeAt(i + 1) & 64512) === 56320) {
              ++i;
              len += 4;
            } else len += 3;
          }
          return len;
        }
        function utf8Array(string) {
          var offset = 0, c1, c2;
          var buffer = new Array(utf8Length(string));
          for (var i = 0, k = string.length; i < k; ++i) {
            c1 = string.charCodeAt(i);
            if (c1 < 128) {
              buffer[offset++] = c1;
            } else if (c1 < 2048) {
              buffer[offset++] = c1 >> 6 | 192;
              buffer[offset++] = c1 & 63 | 128;
            } else if ((c1 & 64512) === 55296 && ((c2 = string.charCodeAt(i + 1)) & 64512) === 56320) {
              c1 = 65536 + ((c1 & 1023) << 10) + (c2 & 1023);
              ++i;
              buffer[offset++] = c1 >> 18 | 240;
              buffer[offset++] = c1 >> 12 & 63 | 128;
              buffer[offset++] = c1 >> 6 & 63 | 128;
              buffer[offset++] = c1 & 63 | 128;
            } else {
              buffer[offset++] = c1 >> 12 | 224;
              buffer[offset++] = c1 >> 6 & 63 | 128;
              buffer[offset++] = c1 & 63 | 128;
            }
          }
          return buffer;
        }
        var BASE64_CODE = "./ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(
          ""
        );
        var BASE64_INDEX = [
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          0,
          1,
          54,
          55,
          56,
          57,
          58,
          59,
          60,
          61,
          62,
          63,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26,
          27,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40,
          41,
          42,
          43,
          44,
          45,
          46,
          47,
          48,
          49,
          50,
          51,
          52,
          53,
          -1,
          -1,
          -1,
          -1,
          -1
        ];
        function base64_encode(b, len) {
          var off = 0, rs = [], c1, c2;
          if (len <= 0 || len > b.length) throw Error("Illegal len: " + len);
          while (off < len) {
            c1 = b[off++] & 255;
            rs.push(BASE64_CODE[c1 >> 2 & 63]);
            c1 = (c1 & 3) << 4;
            if (off >= len) {
              rs.push(BASE64_CODE[c1 & 63]);
              break;
            }
            c2 = b[off++] & 255;
            c1 |= c2 >> 4 & 15;
            rs.push(BASE64_CODE[c1 & 63]);
            c1 = (c2 & 15) << 2;
            if (off >= len) {
              rs.push(BASE64_CODE[c1 & 63]);
              break;
            }
            c2 = b[off++] & 255;
            c1 |= c2 >> 6 & 3;
            rs.push(BASE64_CODE[c1 & 63]);
            rs.push(BASE64_CODE[c2 & 63]);
          }
          return rs.join("");
        }
        function base64_decode(s, len) {
          var off = 0, slen = s.length, olen = 0, rs = [], c1, c2, c3, c4, o, code;
          if (len <= 0) throw Error("Illegal len: " + len);
          while (off < slen - 1 && olen < len) {
            code = s.charCodeAt(off++);
            c1 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            code = s.charCodeAt(off++);
            c2 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            if (c1 == -1 || c2 == -1) break;
            o = c1 << 2 >>> 0;
            o |= (c2 & 48) >> 4;
            rs.push(String.fromCharCode(o));
            if (++olen >= len || off >= slen) break;
            code = s.charCodeAt(off++);
            c3 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            if (c3 == -1) break;
            o = (c2 & 15) << 4 >>> 0;
            o |= (c3 & 60) >> 2;
            rs.push(String.fromCharCode(o));
            if (++olen >= len || off >= slen) break;
            code = s.charCodeAt(off++);
            c4 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            o = (c3 & 3) << 6 >>> 0;
            o |= c4;
            rs.push(String.fromCharCode(o));
            ++olen;
          }
          var res = [];
          for (off = 0; off < olen; off++) res.push(rs[off].charCodeAt(0));
          return res;
        }
        var BCRYPT_SALT_LEN = 16;
        var GENSALT_DEFAULT_LOG2_ROUNDS = 10;
        var BLOWFISH_NUM_ROUNDS = 16;
        var MAX_EXECUTION_TIME = 100;
        var P_ORIG = [
          608135816,
          2242054355,
          320440878,
          57701188,
          2752067618,
          698298832,
          137296536,
          3964562569,
          1160258022,
          953160567,
          3193202383,
          887688300,
          3232508343,
          3380367581,
          1065670069,
          3041331479,
          2450970073,
          2306472731
        ];
        var S_ORIG = [
          3509652390,
          2564797868,
          805139163,
          3491422135,
          3101798381,
          1780907670,
          3128725573,
          4046225305,
          614570311,
          3012652279,
          134345442,
          2240740374,
          1667834072,
          1901547113,
          2757295779,
          4103290238,
          227898511,
          1921955416,
          1904987480,
          2182433518,
          2069144605,
          3260701109,
          2620446009,
          720527379,
          3318853667,
          677414384,
          3393288472,
          3101374703,
          2390351024,
          1614419982,
          1822297739,
          2954791486,
          3608508353,
          3174124327,
          2024746970,
          1432378464,
          3864339955,
          2857741204,
          1464375394,
          1676153920,
          1439316330,
          715854006,
          3033291828,
          289532110,
          2706671279,
          2087905683,
          3018724369,
          1668267050,
          732546397,
          1947742710,
          3462151702,
          2609353502,
          2950085171,
          1814351708,
          2050118529,
          680887927,
          999245976,
          1800124847,
          3300911131,
          1713906067,
          1641548236,
          4213287313,
          1216130144,
          1575780402,
          4018429277,
          3917837745,
          3693486850,
          3949271944,
          596196993,
          3549867205,
          258830323,
          2213823033,
          772490370,
          2760122372,
          1774776394,
          2652871518,
          566650946,
          4142492826,
          1728879713,
          2882767088,
          1783734482,
          3629395816,
          2517608232,
          2874225571,
          1861159788,
          326777828,
          3124490320,
          2130389656,
          2716951837,
          967770486,
          1724537150,
          2185432712,
          2364442137,
          1164943284,
          2105845187,
          998989502,
          3765401048,
          2244026483,
          1075463327,
          1455516326,
          1322494562,
          910128902,
          469688178,
          1117454909,
          936433444,
          3490320968,
          3675253459,
          1240580251,
          122909385,
          2157517691,
          634681816,
          4142456567,
          3825094682,
          3061402683,
          2540495037,
          79693498,
          3249098678,
          1084186820,
          1583128258,
          426386531,
          1761308591,
          1047286709,
          322548459,
          995290223,
          1845252383,
          2603652396,
          3431023940,
          2942221577,
          3202600964,
          3727903485,
          1712269319,
          422464435,
          3234572375,
          1170764815,
          3523960633,
          3117677531,
          1434042557,
          442511882,
          3600875718,
          1076654713,
          1738483198,
          4213154764,
          2393238008,
          3677496056,
          1014306527,
          4251020053,
          793779912,
          2902807211,
          842905082,
          4246964064,
          1395751752,
          1040244610,
          2656851899,
          3396308128,
          445077038,
          3742853595,
          3577915638,
          679411651,
          2892444358,
          2354009459,
          1767581616,
          3150600392,
          3791627101,
          3102740896,
          284835224,
          4246832056,
          1258075500,
          768725851,
          2589189241,
          3069724005,
          3532540348,
          1274779536,
          3789419226,
          2764799539,
          1660621633,
          3471099624,
          4011903706,
          913787905,
          3497959166,
          737222580,
          2514213453,
          2928710040,
          3937242737,
          1804850592,
          3499020752,
          2949064160,
          2386320175,
          2390070455,
          2415321851,
          4061277028,
          2290661394,
          2416832540,
          1336762016,
          1754252060,
          3520065937,
          3014181293,
          791618072,
          3188594551,
          3933548030,
          2332172193,
          3852520463,
          3043980520,
          413987798,
          3465142937,
          3030929376,
          4245938359,
          2093235073,
          3534596313,
          375366246,
          2157278981,
          2479649556,
          555357303,
          3870105701,
          2008414854,
          3344188149,
          4221384143,
          3956125452,
          2067696032,
          3594591187,
          2921233993,
          2428461,
          544322398,
          577241275,
          1471733935,
          610547355,
          4027169054,
          1432588573,
          1507829418,
          2025931657,
          3646575487,
          545086370,
          48609733,
          2200306550,
          1653985193,
          298326376,
          1316178497,
          3007786442,
          2064951626,
          458293330,
          2589141269,
          3591329599,
          3164325604,
          727753846,
          2179363840,
          146436021,
          1461446943,
          4069977195,
          705550613,
          3059967265,
          3887724982,
          4281599278,
          3313849956,
          1404054877,
          2845806497,
          146425753,
          1854211946,
          1266315497,
          3048417604,
          3681880366,
          3289982499,
          290971e4,
          1235738493,
          2632868024,
          2414719590,
          3970600049,
          1771706367,
          1449415276,
          3266420449,
          422970021,
          1963543593,
          2690192192,
          3826793022,
          1062508698,
          1531092325,
          1804592342,
          2583117782,
          2714934279,
          4024971509,
          1294809318,
          4028980673,
          1289560198,
          2221992742,
          1669523910,
          35572830,
          157838143,
          1052438473,
          1016535060,
          1802137761,
          1753167236,
          1386275462,
          3080475397,
          2857371447,
          1040679964,
          2145300060,
          2390574316,
          1461121720,
          2956646967,
          4031777805,
          4028374788,
          33600511,
          2920084762,
          1018524850,
          629373528,
          3691585981,
          3515945977,
          2091462646,
          2486323059,
          586499841,
          988145025,
          935516892,
          3367335476,
          2599673255,
          2839830854,
          265290510,
          3972581182,
          2759138881,
          3795373465,
          1005194799,
          847297441,
          406762289,
          1314163512,
          1332590856,
          1866599683,
          4127851711,
          750260880,
          613907577,
          1450815602,
          3165620655,
          3734664991,
          3650291728,
          3012275730,
          3704569646,
          1427272223,
          778793252,
          1343938022,
          2676280711,
          2052605720,
          1946737175,
          3164576444,
          3914038668,
          3967478842,
          3682934266,
          1661551462,
          3294938066,
          4011595847,
          840292616,
          3712170807,
          616741398,
          312560963,
          711312465,
          1351876610,
          322626781,
          1910503582,
          271666773,
          2175563734,
          1594956187,
          70604529,
          3617834859,
          1007753275,
          1495573769,
          4069517037,
          2549218298,
          2663038764,
          504708206,
          2263041392,
          3941167025,
          2249088522,
          1514023603,
          1998579484,
          1312622330,
          694541497,
          2582060303,
          2151582166,
          1382467621,
          776784248,
          2618340202,
          3323268794,
          2497899128,
          2784771155,
          503983604,
          4076293799,
          907881277,
          423175695,
          432175456,
          1378068232,
          4145222326,
          3954048622,
          3938656102,
          3820766613,
          2793130115,
          2977904593,
          26017576,
          3274890735,
          3194772133,
          1700274565,
          1756076034,
          4006520079,
          3677328699,
          720338349,
          1533947780,
          354530856,
          688349552,
          3973924725,
          1637815568,
          332179504,
          3949051286,
          53804574,
          2852348879,
          3044236432,
          1282449977,
          3583942155,
          3416972820,
          4006381244,
          1617046695,
          2628476075,
          3002303598,
          1686838959,
          431878346,
          2686675385,
          1700445008,
          1080580658,
          1009431731,
          832498133,
          3223435511,
          2605976345,
          2271191193,
          2516031870,
          1648197032,
          4164389018,
          2548247927,
          300782431,
          375919233,
          238389289,
          3353747414,
          2531188641,
          2019080857,
          1475708069,
          455242339,
          2609103871,
          448939670,
          3451063019,
          1395535956,
          2413381860,
          1841049896,
          1491858159,
          885456874,
          4264095073,
          4001119347,
          1565136089,
          3898914787,
          1108368660,
          540939232,
          1173283510,
          2745871338,
          3681308437,
          4207628240,
          3343053890,
          4016749493,
          1699691293,
          1103962373,
          3625875870,
          2256883143,
          3830138730,
          1031889488,
          3479347698,
          1535977030,
          4236805024,
          3251091107,
          2132092099,
          1774941330,
          1199868427,
          1452454533,
          157007616,
          2904115357,
          342012276,
          595725824,
          1480756522,
          206960106,
          497939518,
          591360097,
          863170706,
          2375253569,
          3596610801,
          1814182875,
          2094937945,
          3421402208,
          1082520231,
          3463918190,
          2785509508,
          435703966,
          3908032597,
          1641649973,
          2842273706,
          3305899714,
          1510255612,
          2148256476,
          2655287854,
          3276092548,
          4258621189,
          236887753,
          3681803219,
          274041037,
          1734335097,
          3815195456,
          3317970021,
          1899903192,
          1026095262,
          4050517792,
          356393447,
          2410691914,
          3873677099,
          3682840055,
          3913112168,
          2491498743,
          4132185628,
          2489919796,
          1091903735,
          1979897079,
          3170134830,
          3567386728,
          3557303409,
          857797738,
          1136121015,
          1342202287,
          507115054,
          2535736646,
          337727348,
          3213592640,
          1301675037,
          2528481711,
          1895095763,
          1721773893,
          3216771564,
          62756741,
          2142006736,
          835421444,
          2531993523,
          1442658625,
          3659876326,
          2882144922,
          676362277,
          1392781812,
          170690266,
          3921047035,
          1759253602,
          3611846912,
          1745797284,
          664899054,
          1329594018,
          3901205900,
          3045908486,
          2062866102,
          2865634940,
          3543621612,
          3464012697,
          1080764994,
          553557557,
          3656615353,
          3996768171,
          991055499,
          499776247,
          1265440854,
          648242737,
          3940784050,
          980351604,
          3713745714,
          1749149687,
          3396870395,
          4211799374,
          3640570775,
          1161844396,
          3125318951,
          1431517754,
          545492359,
          4268468663,
          3499529547,
          1437099964,
          2702547544,
          3433638243,
          2581715763,
          2787789398,
          1060185593,
          1593081372,
          2418618748,
          4260947970,
          69676912,
          2159744348,
          86519011,
          2512459080,
          3838209314,
          1220612927,
          3339683548,
          133810670,
          1090789135,
          1078426020,
          1569222167,
          845107691,
          3583754449,
          4072456591,
          1091646820,
          628848692,
          1613405280,
          3757631651,
          526609435,
          236106946,
          48312990,
          2942717905,
          3402727701,
          1797494240,
          859738849,
          992217954,
          4005476642,
          2243076622,
          3870952857,
          3732016268,
          765654824,
          3490871365,
          2511836413,
          1685915746,
          3888969200,
          1414112111,
          2273134842,
          3281911079,
          4080962846,
          172450625,
          2569994100,
          980381355,
          4109958455,
          2819808352,
          2716589560,
          2568741196,
          3681446669,
          3329971472,
          1835478071,
          660984891,
          3704678404,
          4045999559,
          3422617507,
          3040415634,
          1762651403,
          1719377915,
          3470491036,
          2693910283,
          3642056355,
          3138596744,
          1364962596,
          2073328063,
          1983633131,
          926494387,
          3423689081,
          2150032023,
          4096667949,
          1749200295,
          3328846651,
          309677260,
          2016342300,
          1779581495,
          3079819751,
          111262694,
          1274766160,
          443224088,
          298511866,
          1025883608,
          3806446537,
          1145181785,
          168956806,
          3641502830,
          3584813610,
          1689216846,
          3666258015,
          3200248200,
          1692713982,
          2646376535,
          4042768518,
          1618508792,
          1610833997,
          3523052358,
          4130873264,
          2001055236,
          3610705100,
          2202168115,
          4028541809,
          2961195399,
          1006657119,
          2006996926,
          3186142756,
          1430667929,
          3210227297,
          1314452623,
          4074634658,
          4101304120,
          2273951170,
          1399257539,
          3367210612,
          3027628629,
          1190975929,
          2062231137,
          2333990788,
          2221543033,
          2438960610,
          1181637006,
          548689776,
          2362791313,
          3372408396,
          3104550113,
          3145860560,
          296247880,
          1970579870,
          3078560182,
          3769228297,
          1714227617,
          3291629107,
          3898220290,
          166772364,
          1251581989,
          493813264,
          448347421,
          195405023,
          2709975567,
          677966185,
          3703036547,
          1463355134,
          2715995803,
          1338867538,
          1343315457,
          2802222074,
          2684532164,
          233230375,
          2599980071,
          2000651841,
          3277868038,
          1638401717,
          4028070440,
          3237316320,
          6314154,
          819756386,
          300326615,
          590932579,
          1405279636,
          3267499572,
          3150704214,
          2428286686,
          3959192993,
          3461946742,
          1862657033,
          1266418056,
          963775037,
          2089974820,
          2263052895,
          1917689273,
          448879540,
          3550394620,
          3981727096,
          150775221,
          3627908307,
          1303187396,
          508620638,
          2975983352,
          2726630617,
          1817252668,
          1876281319,
          1457606340,
          908771278,
          3720792119,
          3617206836,
          2455994898,
          1729034894,
          1080033504,
          976866871,
          3556439503,
          2881648439,
          1522871579,
          1555064734,
          1336096578,
          3548522304,
          2579274686,
          3574697629,
          3205460757,
          3593280638,
          3338716283,
          3079412587,
          564236357,
          2993598910,
          1781952180,
          1464380207,
          3163844217,
          3332601554,
          1699332808,
          1393555694,
          1183702653,
          3581086237,
          1288719814,
          691649499,
          2847557200,
          2895455976,
          3193889540,
          2717570544,
          1781354906,
          1676643554,
          2592534050,
          3230253752,
          1126444790,
          2770207658,
          2633158820,
          2210423226,
          2615765581,
          2414155088,
          3127139286,
          673620729,
          2805611233,
          1269405062,
          4015350505,
          3341807571,
          4149409754,
          1057255273,
          2012875353,
          2162469141,
          2276492801,
          2601117357,
          993977747,
          3918593370,
          2654263191,
          753973209,
          36408145,
          2530585658,
          25011837,
          3520020182,
          2088578344,
          530523599,
          2918365339,
          1524020338,
          1518925132,
          3760827505,
          3759777254,
          1202760957,
          3985898139,
          3906192525,
          674977740,
          4174734889,
          2031300136,
          2019492241,
          3983892565,
          4153806404,
          3822280332,
          352677332,
          2297720250,
          60907813,
          90501309,
          3286998549,
          1016092578,
          2535922412,
          2839152426,
          457141659,
          509813237,
          4120667899,
          652014361,
          1966332200,
          2975202805,
          55981186,
          2327461051,
          676427537,
          3255491064,
          2882294119,
          3433927263,
          1307055953,
          942726286,
          933058658,
          2468411793,
          3933900994,
          4215176142,
          1361170020,
          2001714738,
          2830558078,
          3274259782,
          1222529897,
          1679025792,
          2729314320,
          3714953764,
          1770335741,
          151462246,
          3013232138,
          1682292957,
          1483529935,
          471910574,
          1539241949,
          458788160,
          3436315007,
          1807016891,
          3718408830,
          978976581,
          1043663428,
          3165965781,
          1927990952,
          4200891579,
          2372276910,
          3208408903,
          3533431907,
          1412390302,
          2931980059,
          4132332400,
          1947078029,
          3881505623,
          4168226417,
          2941484381,
          1077988104,
          1320477388,
          886195818,
          18198404,
          3786409e3,
          2509781533,
          112762804,
          3463356488,
          1866414978,
          891333506,
          18488651,
          661792760,
          1628790961,
          3885187036,
          3141171499,
          876946877,
          2693282273,
          1372485963,
          791857591,
          2686433993,
          3759982718,
          3167212022,
          3472953795,
          2716379847,
          445679433,
          3561995674,
          3504004811,
          3574258232,
          54117162,
          3331405415,
          2381918588,
          3769707343,
          4154350007,
          1140177722,
          4074052095,
          668550556,
          3214352940,
          367459370,
          261225585,
          2610173221,
          4209349473,
          3468074219,
          3265815641,
          314222801,
          3066103646,
          3808782860,
          282218597,
          3406013506,
          3773591054,
          379116347,
          1285071038,
          846784868,
          2669647154,
          3771962079,
          3550491691,
          2305946142,
          453669953,
          1268987020,
          3317592352,
          3279303384,
          3744833421,
          2610507566,
          3859509063,
          266596637,
          3847019092,
          517658769,
          3462560207,
          3443424879,
          370717030,
          4247526661,
          2224018117,
          4143653529,
          4112773975,
          2788324899,
          2477274417,
          1456262402,
          2901442914,
          1517677493,
          1846949527,
          2295493580,
          3734397586,
          2176403920,
          1280348187,
          1908823572,
          3871786941,
          846861322,
          1172426758,
          3287448474,
          3383383037,
          1655181056,
          3139813346,
          901632758,
          1897031941,
          2986607138,
          3066810236,
          3447102507,
          1393639104,
          373351379,
          950779232,
          625454576,
          3124240540,
          4148612726,
          2007998917,
          544563296,
          2244738638,
          2330496472,
          2058025392,
          1291430526,
          424198748,
          50039436,
          29584100,
          3605783033,
          2429876329,
          2791104160,
          1057563949,
          3255363231,
          3075367218,
          3463963227,
          1469046755,
          985887462
        ];
        var C_ORIG = [
          1332899944,
          1700884034,
          1701343084,
          1684370003,
          1668446532,
          1869963892
        ];
        function _encipher(lr, off, P, S) {
          var n, l = lr[off], r = lr[off + 1];
          l ^= P[0];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[1];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[2];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[3];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[4];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[5];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[6];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[7];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[8];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[9];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[10];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[11];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[12];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[13];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[14];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[15];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[16];
          lr[off] = r ^ P[BLOWFISH_NUM_ROUNDS + 1];
          lr[off + 1] = l;
          return lr;
        }
        function _streamtoword(data, offp) {
          for (var i = 0, word = 0; i < 4; ++i)
            word = word << 8 | data[offp] & 255, offp = (offp + 1) % data.length;
          return {
            key: word,
            offp
          };
        }
        function _key(key, P, S) {
          var offset = 0, lr = [0, 0], plen = P.length, slen = S.length, sw;
          for (var i = 0; i < plen; i++)
            sw = _streamtoword(key, offset), offset = sw.offp, P[i] = P[i] ^ sw.key;
          for (i = 0; i < plen; i += 2)
            lr = _encipher(lr, 0, P, S), P[i] = lr[0], P[i + 1] = lr[1];
          for (i = 0; i < slen; i += 2)
            lr = _encipher(lr, 0, P, S), S[i] = lr[0], S[i + 1] = lr[1];
        }
        function _ekskey(data, key, P, S) {
          var offp = 0, lr = [0, 0], plen = P.length, slen = S.length, sw;
          for (var i = 0; i < plen; i++)
            sw = _streamtoword(key, offp), offp = sw.offp, P[i] = P[i] ^ sw.key;
          offp = 0;
          for (i = 0; i < plen; i += 2)
            sw = _streamtoword(data, offp), offp = sw.offp, lr[0] ^= sw.key, sw = _streamtoword(data, offp), offp = sw.offp, lr[1] ^= sw.key, lr = _encipher(lr, 0, P, S), P[i] = lr[0], P[i + 1] = lr[1];
          for (i = 0; i < slen; i += 2)
            sw = _streamtoword(data, offp), offp = sw.offp, lr[0] ^= sw.key, sw = _streamtoword(data, offp), offp = sw.offp, lr[1] ^= sw.key, lr = _encipher(lr, 0, P, S), S[i] = lr[0], S[i + 1] = lr[1];
        }
        function _crypt(b, salt, rounds, callback, progressCallback) {
          var cdata = C_ORIG.slice(), clen = cdata.length, err;
          if (rounds < 4 || rounds > 31) {
            err = Error("Illegal number of rounds (4-31): " + rounds);
            if (callback) {
              nextTick(callback.bind(this, err));
              return;
            } else throw err;
          }
          if (salt.length !== BCRYPT_SALT_LEN) {
            err = Error(
              "Illegal salt length: " + salt.length + " != " + BCRYPT_SALT_LEN
            );
            if (callback) {
              nextTick(callback.bind(this, err));
              return;
            } else throw err;
          }
          rounds = 1 << rounds >>> 0;
          var P, S, i = 0, j;
          if (typeof Int32Array === "function") {
            P = new Int32Array(P_ORIG);
            S = new Int32Array(S_ORIG);
          } else {
            P = P_ORIG.slice();
            S = S_ORIG.slice();
          }
          _ekskey(salt, b, P, S);
          function next() {
            if (progressCallback) progressCallback(i / rounds);
            if (i < rounds) {
              var start = Date.now();
              for (; i < rounds; ) {
                i = i + 1;
                _key(b, P, S);
                _key(salt, P, S);
                if (Date.now() - start > MAX_EXECUTION_TIME) break;
              }
            } else {
              for (i = 0; i < 64; i++)
                for (j = 0; j < clen >> 1; j++) _encipher(cdata, j << 1, P, S);
              var ret = [];
              for (i = 0; i < clen; i++)
                ret.push((cdata[i] >> 24 & 255) >>> 0), ret.push((cdata[i] >> 16 & 255) >>> 0), ret.push((cdata[i] >> 8 & 255) >>> 0), ret.push((cdata[i] & 255) >>> 0);
              if (callback) {
                callback(null, ret);
                return;
              } else return ret;
            }
            if (callback) nextTick(next);
          }
          if (typeof callback !== "undefined") {
            next();
          } else {
            var res;
            while (true)
              if (typeof (res = next()) !== "undefined") return res || [];
          }
        }
        function _hash(password, salt, callback, progressCallback) {
          var err;
          if (typeof password !== "string" || typeof salt !== "string") {
            err = Error("Invalid string / salt: Not a string");
            if (callback) {
              nextTick(callback.bind(this, err));
              return;
            } else throw err;
          }
          var minor, offset;
          if (salt.charAt(0) !== "$" || salt.charAt(1) !== "2") {
            err = Error("Invalid salt version: " + salt.substring(0, 2));
            if (callback) {
              nextTick(callback.bind(this, err));
              return;
            } else throw err;
          }
          if (salt.charAt(2) === "$")
            minor = String.fromCharCode(0), offset = 3;
          else {
            minor = salt.charAt(2);
            if (minor !== "a" && minor !== "b" && minor !== "y" || salt.charAt(3) !== "$") {
              err = Error("Invalid salt revision: " + salt.substring(2, 4));
              if (callback) {
                nextTick(callback.bind(this, err));
                return;
              } else throw err;
            }
            offset = 4;
          }
          if (salt.charAt(offset + 2) > "$") {
            err = Error("Missing salt rounds");
            if (callback) {
              nextTick(callback.bind(this, err));
              return;
            } else throw err;
          }
          var r1 = parseInt(salt.substring(offset, offset + 1), 10) * 10, r2 = parseInt(salt.substring(offset + 1, offset + 2), 10), rounds = r1 + r2, real_salt = salt.substring(offset + 3, offset + 25);
          password += minor >= "a" ? "\0" : "";
          var passwordb = utf8Array(password), saltb = base64_decode(real_salt, BCRYPT_SALT_LEN);
          function finish(bytes) {
            var res = [];
            res.push("$2");
            if (minor >= "a") res.push(minor);
            res.push("$");
            if (rounds < 10) res.push("0");
            res.push(rounds.toString());
            res.push("$");
            res.push(base64_encode(saltb, saltb.length));
            res.push(base64_encode(bytes, C_ORIG.length * 4 - 1));
            return res.join("");
          }
          if (typeof callback == "undefined")
            return finish(_crypt(passwordb, saltb, rounds));
          else {
            _crypt(
              passwordb,
              saltb,
              rounds,
              function(err2, bytes) {
                if (err2) callback(err2, null);
                else callback(null, finish(bytes));
              },
              progressCallback
            );
          }
        }
        function encodeBase64(bytes, length) {
          return base64_encode(bytes, length);
        }
        function decodeBase64(string, length) {
          return base64_decode(string, length);
        }
        var _default = _exports.default = {
          setRandomFallback,
          genSaltSync,
          genSalt,
          hashSync,
          hash,
          compareSync,
          compare,
          getRounds,
          getSalt,
          truncates,
          encodeBase64,
          decodeBase64
        };
      }
    );
  }
});

// packages/addons/devtools/client/units/bcrypt/index.cjs
var require_bcrypt = __commonJS({
  "packages/addons/devtools/client/units/bcrypt/index.cjs"(exports2, module2) {
    "use strict";
    var DS = require_dropdown_select();
    var React2 = require("react");
    var bcrypt = require_umd();
    var i18n = require_i18n();
    var session = require_session();
    var C = require_common();
    var ui2 = require_icons2();
    var copyText = require_clipboard().copyText;
    var COSTS = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    module2.exports = function Bcrypt(props) {
      var h = props.h || React2.createElement;
      var T = i18n.pick(props.lang === "en" ? "en" : "zh");
      var stacked = !!props.stacked;
      var Icon2 = ui2.Icon;
      var textState = session.useStored(React2, "bcrypt.textState", "");
      var text = textState[0];
      var setText = textState[1];
      var costState = session.useStored(React2, "bcrypt.costState", 10);
      var cost = costState[0];
      var setCost = costState[1];
      var hashState = session.useStored(React2, "bcrypt.hashState", "");
      var hash = hashState[0];
      var setHash = hashState[1];
      var busyState = React2.useState(false);
      var busy = busyState[0];
      var setBusy = busyState[1];
      var errorState = React2.useState("");
      var error = errorState[0];
      var setError = errorState[1];
      var checkTextState = session.useStored(React2, "bcrypt.checkTextState", "");
      var checkText = checkTextState[0];
      var setCheckText = checkTextState[1];
      var checkHashState = session.useStored(React2, "bcrypt.checkHashState", "");
      var checkHash = checkHashState[0];
      var setCheckHash = checkHashState[1];
      var verifyState = React2.useState("");
      var verify = verifyState[0];
      var setVerify = verifyState[1];
      var copiedState = React2.useState("");
      var copied = copiedState[0];
      var setCopied = copiedState[1];
      function report(status) {
        if (typeof props.onStatus === "function") props.onStatus(status);
      }
      function run() {
        if (!text) return;
        setBusy(true);
        setError("");
        setVerify("");
        report({ state: "running" });
        setTimeout(function() {
          try {
            setHash(bcrypt.hashSync(text, cost));
            report(null);
          } catch (err) {
            setError(T.bcFail);
            report({ state: "error", title: T.bcFail, description: T.bcBad });
          }
          setBusy(false);
        }, 30);
      }
      function check() {
        if (!checkText || !checkHash) return;
        try {
          setVerify(bcrypt.compareSync(checkText, checkHash) ? "ok" : "bad");
        } catch (err) {
          setVerify("bad");
        }
      }
      function copyHash() {
        if (!hash) return;
        copyText(hash).then(function(ok) {
          setCopied(ok ? T.copied : T.copyFail);
          setTimeout(function() {
            setCopied("");
          }, 1600);
        });
      }
      session.setRunner("bcrypt", run, T.bcGenerate);
      return h(
        "div",
        { className: "wbdt-enc wbdt-bcrypt" },
        h(
          "div",
          { className: "wbdt-toolbar" },
          h(
            "label",
            { className: "wbdt-inline-field" },
            T.bcCost,
            h(
              DS.Select,
              {
                className: "wbdt-select",
                value: cost,
                onChange: function(event) {
                  setCost(Number(event.target.value));
                }
              },
              COSTS.map(function(item) {
                return h("option", { key: item, value: item }, item);
              })
            )
          ),
          props.bar ? null : h(C.Btn, { h, kind: "primary", disabled: busy || !text, onClick: run, title: T.bcGenerate }, busy ? T.bcBusy : T.bcGenerate),
          h("div", { className: "wbdt-toolbar-grow" }),
          copied ? h("span", { className: "wbdt-status-copied" }, copied) : null,
          h(
            C.Btn,
            { h, kind: "ghost", disabled: !hash, title: T.copy, onClick: copyHash },
            h(Icon2, { name: "copy", size: 13 })
          ),
          h(
            C.Btn,
            {
              h,
              kind: "ghost",
              disabled: !text && !hash,
              title: T.clear,
              onClick: function() {
                setText("");
                setHash("");
                setError("");
              }
            },
            T.clear
          )
        ),
        error ? h(C.Notice, { h, kind: "error", text: error }) : null,
        h(
          "div",
          { className: "wbdt-enc-grid" + (stacked ? " is-stacked" : "") },
          h(
            "section",
            { className: "wbdt-enc-panel" },
            h("header", { className: "wbdt-enc-head" }, h("span", null, T.bcInput)),
            h("textarea", {
              className: "wbdt-textarea",
              value: text,
              placeholder: T.bcInputPlaceholder,
              spellCheck: false,
              "aria-label": T.bcInput,
              onChange: function(event) {
                setText(event.target.value);
              }
            })
          ),
          h(
            "section",
            { className: "wbdt-enc-panel" },
            h("header", { className: "wbdt-enc-head" }, h("span", null, T.bcHash)),
            h("textarea", {
              className: "wbdt-textarea",
              value: hash,
              readOnly: true,
              spellCheck: false,
              placeholder: T.bcEmpty,
              "aria-label": T.bcHash
            })
          )
        ),
        h(
          "div",
          { className: "wbdt-bcrypt-check" },
          h("input", {
            className: "wbdt-bcrypt-input",
            type: "text",
            value: checkText,
            placeholder: T.bcCheckText,
            spellCheck: false,
            autoComplete: "off",
            onChange: function(event) {
              setCheckText(event.target.value);
              setVerify("");
            }
          }),
          h("input", {
            className: "wbdt-bcrypt-input",
            type: "text",
            value: checkHash,
            placeholder: T.bcCheckHash,
            spellCheck: false,
            autoComplete: "off",
            onChange: function(event) {
              setCheckHash(event.target.value);
              setVerify("");
            }
          }),
          h(C.Btn, { h, kind: "ghost", disabled: !checkText || !checkHash, onClick: check, title: T.bcCheck }, T.bcCheck),
          verify === "ok" ? h(C.Notice, { h, kind: "ok", text: T.bcMatch }) : null,
          verify === "bad" ? h(C.Notice, { h, kind: "error", text: T.bcNoMatch }) : null
        ),
        h("div", { className: "wbdt-hash-note" }, T.bcNote)
      );
    };
  }
});

// packages/addons/devtools/client/units/pwd/gen.cjs
var require_gen = __commonJS({
  "packages/addons/devtools/client/units/pwd/gen.cjs"(exports2, module2) {
    "use strict";
    var SETS = {
      lower: "abcdefghijklmnopqrstuvwxyz",
      upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      digits: "0123456789",
      symbols: "!@#$%^&*()-_=+[]{};:,.<>?/|~"
    };
    function randomInt(max) {
      var limit = Math.floor(4294967296 / max) * max;
      var buf = new Uint32Array(1);
      var cryptoObj = globalThis.crypto;
      if (!cryptoObj || !cryptoObj.getRandomValues) throw new Error("no-random");
      for (; ; ) {
        cryptoObj.getRandomValues(buf);
        if (buf[0] < limit) return buf[0] % max;
      }
    }
    function pick(pool) {
      return pool[randomInt(pool.length)];
    }
    function generate(length, opts) {
      var active = ["lower", "upper", "digits", "symbols"].filter(function(key) {
        return opts && opts[key];
      });
      if (active.length === 0) return { ok: false, error: "no-charset" };
      var pool = active.map(function(key) {
        return SETS[key];
      }).join("");
      var order = active.slice();
      for (var k = order.length - 1; k > 0; k -= 1) {
        var r = randomInt(k + 1);
        var tmp = order[k];
        order[k] = order[r];
        order[r] = tmp;
      }
      var chars = order.slice(0, Math.min(length, order.length)).map(function(key) {
        return pick(SETS[key]);
      });
      while (chars.length < length) chars.push(pick(pool));
      for (var i = chars.length - 1; i > 0; i -= 1) {
        var j = randomInt(i + 1);
        var t = chars[i];
        chars[i] = chars[j];
        chars[j] = t;
      }
      var entropy = Math.round(length * Math.log2(pool.length) * 10) / 10;
      return { ok: true, text: chars.join(""), entropy, alphabet: pool.length };
    }
    function strength(entropy) {
      if (entropy < 50) return "weak";
      if (entropy < 80) return "medium";
      return "strong";
    }
    module2.exports = { SETS, generate, strength };
  }
});

// packages/addons/devtools/client/units/pwd/index.cjs
var require_pwd = __commonJS({
  "packages/addons/devtools/client/units/pwd/index.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var gen = require_gen();
    var i18n = require_i18n();
    var session = require_session();
    var C = require_common();
    var ui2 = require_icons2();
    var copyText = require_clipboard().copyText;
    var OPTIONS = [
      { key: "lower", labelKey: "pwdLower" },
      { key: "upper", labelKey: "pwdUpper" },
      { key: "digits", labelKey: "pwdDigits" },
      { key: "symbols", labelKey: "pwdSymbols" }
    ];
    module2.exports = function Pwd(props) {
      var h = props.h || React2.createElement;
      var T = i18n.pick(props.lang === "en" ? "en" : "zh");
      var Icon2 = ui2.Icon;
      var lengthState = session.useStored(React2, "pwd.lengthState", 16);
      var length = lengthState[0];
      var setLength = lengthState[1];
      var optsState = session.useStored(React2, "pwd.optsState", { lower: true, upper: true, digits: true, symbols: false });
      var opts = optsState[0];
      var setOpts = optsState[1];
      var resultState = session.useStored(React2, "pwd.resultState", null);
      var result = resultState[0];
      var setResult = resultState[1];
      var copiedState = React2.useState("");
      var copied = copiedState[0];
      var setCopied = copiedState[1];
      var make = React2.useCallback(
        function() {
          setResult(gen.generate(length, opts));
        },
        [length, opts]
      );
      React2.useEffect(
        function() {
          setResult(gen.generate(length, opts));
        },
        [length, opts]
      );
      var entropy = result && result.ok ? result.entropy : 0;
      var level = gen.strength(entropy);
      var levelText = level === "weak" ? T.pwdWeak : level === "medium" ? T.pwdMedium : T.pwdStrong;
      function copyResult() {
        if (!result || !result.ok) return;
        copyText(result.text).then(function(ok) {
          setCopied(ok ? T.copied : T.copyFail);
          setTimeout(function() {
            setCopied("");
          }, 1600);
        });
      }
      var switches = OPTIONS.map(function(item) {
        return h(
          C.Switch,
          {
            key: item.key,
            h,
            checked: !!opts[item.key],
            label: T[item.labelKey],
            onChange: function(next) {
              var copy = Object.assign({}, opts);
              copy[item.key] = next;
              if (!copy.lower && !copy.upper && !copy.digits && !copy.symbols) return;
              setOpts(copy);
            }
          }
        );
      });
      session.setRunner("pwd", make, T.pwdGenerate);
      return h(
        "div",
        { className: "wbdt-pwd" },
        h(
          "div",
          { className: "wbdt-toolbar" },
          h(
            "span",
            { className: "wbdt-inline-field" },
            T.pwdLength,
            h(C.NumberField, {
              h,
              lang: props.lang === "en" ? "en" : "zh",
              value: length,
              min: 1,
              max: 512,
              integer: true,
              ariaLabel: T.pwdLength,
              onCommit: function(next) {
                if (next) setLength(next);
              }
            })
          ),
          h("div", { className: "wbdt-pwd-switches" }, switches),
          h("div", { className: "wbdt-toolbar-grow" }),
          // 底条模式下由壳的底条出一个「执行」，单元不再画第二个主按钮。
          props.bar ? null : h(C.Btn, { h, kind: "primary", onClick: make, title: T.pwdGenerate }, T.pwdGenerate),
          h(
            C.Btn,
            { h, kind: "ghost", disabled: !result || !result.ok, title: T.copy, onClick: copyResult },
            h(Icon2, { name: "copy", size: 13 })
          ),
          copied ? h("span", { className: "wbdt-status-copied" }, copied) : null
        ),
        h(
          "div",
          { className: "wbdt-pwd-panel" },
          h("div", { className: "wbdt-pwd-value", "aria-live": "polite" }, result && result.ok ? result.text : T.pwdEmpty)
        ),
        h(
          "div",
          { className: "wbdt-pwd-meta" },
          h("span", { className: "wbdt-pill wbdt-pill-" + level }, levelText),
          h("span", null, T.pwdEntropy.replace("%s", entropy)),
          h("span", null, T.pwdAlphabet.replace("%s", result && result.ok ? result.alphabet : 0))
        ),
        h("div", { className: "wbdt-hash-note" }, T.pwdNote)
      );
    };
  }
});

// packages/addons/devtools/client/units/timestamp/ts.cjs
var require_ts = __commonJS({
  "packages/addons/devtools/client/units/timestamp/ts.cjs"(exports2, module2) {
    "use strict";
    function pad(n, width) {
      var text = String(Math.abs(n));
      while (text.length < (width || 2)) text = "0" + text;
      return (n < 0 ? "-" : "") + text;
    }
    function parts(date) {
      return {
        y: date.getFullYear(),
        m: date.getMonth() + 1,
        d: date.getDate(),
        hh: date.getHours(),
        mm: date.getMinutes(),
        ss: date.getSeconds()
      };
    }
    function formatLocal(ms) {
      var p = parts(new Date(ms));
      return p.y + "-" + pad(p.m) + "-" + pad(p.d) + " " + pad(p.hh) + ":" + pad(p.mm) + ":" + pad(p.ss);
    }
    function formatUtc(ms) {
      var d = new Date(ms);
      return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()) + " " + pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes()) + ":" + pad(d.getUTCSeconds()) + " UTC";
    }
    function toIso(ms) {
      try {
        return new Date(ms).toISOString();
      } catch (error) {
        return "";
      }
    }
    function parse(text) {
      var raw = String(text == null ? "" : text).trim();
      if (!raw) return { ok: false, empty: true, error: "empty" };
      if (/^[+-]?\d+(?:\.\d+)?$/.test(raw)) {
        var num = Number(raw);
        if (!isFinite(num)) return { ok: false, error: "bad-number" };
        var magnitude = Math.abs(num);
        var isSeconds = magnitude < 1e11;
        var ms = Math.round(isSeconds ? num * 1e3 : num);
        if (!isFinite(new Date(ms).getTime())) return { ok: false, error: "out-of-range" };
        return { ok: true, ms, unit: isSeconds ? "s" : "ms" };
      }
      var local = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?)?$/.exec(raw);
      if (local) {
        var date = new Date(
          Number(local[1]),
          Number(local[2]) - 1,
          Number(local[3]),
          Number(local[4] || 0),
          Number(local[5] || 0),
          Number(local[6] || 0),
          Number((local[7] || "0").padEnd(3, "0"))
        );
        if (isNaN(date.getTime())) return { ok: false, error: "bad-date" };
        if (date.getFullYear() !== Number(local[1]) || date.getMonth() !== Number(local[2]) - 1 || date.getDate() !== Number(local[3]) || date.getHours() !== Number(local[4] || 0) || date.getMinutes() !== Number(local[5] || 0) || date.getSeconds() !== Number(local[6] || 0)) {
          return { ok: false, error: "bad-date" };
        }
        return { ok: true, ms: date.getTime(), unit: "date" };
      }
      var parsed = new Date(raw);
      if (isNaN(parsed.getTime())) return { ok: false, error: "bad-date" };
      return { ok: true, ms: parsed.getTime(), unit: "date" };
    }
    function relative(ms, nowMs) {
      var diff = ms - (typeof nowMs === "number" ? nowMs : Date.now());
      var dir = diff < 0 ? "past" : "future";
      var abs = Math.abs(diff);
      if (abs < 1e3) return { n: 0, unit: "second", dir: "now" };
      if (abs < 60 * 1e3) return { n: Math.round(abs / 1e3), unit: "second", dir };
      if (abs < 60 * 60 * 1e3) return { n: Math.round(abs / 6e4), unit: "minute", dir };
      if (abs < 24 * 60 * 60 * 1e3) return { n: Math.round(abs / 36e5), unit: "hour", dir };
      return { n: Math.round(abs / 864e5), unit: "day", dir };
    }
    module2.exports = {
      pad,
      formatLocal,
      formatUtc,
      toIso,
      parse,
      relative
    };
  }
});

// packages/addons/devtools/client/units/timestamp/index.cjs
var require_timestamp = __commonJS({
  "packages/addons/devtools/client/units/timestamp/index.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var ts = require_ts();
    var C = require_common();
    var i18n = require_i18n();
    var session = require_session();
    var copyText = require_clipboard().copyText;
    var RELATIVE_UNIT = { second: "tsSecond", minute: "tsMinute", hour: "tsHour", day: "tsDay" };
    module2.exports = function TimestampUnit(props) {
      var h = props.h || React2.createElement;
      var lang = props.lang === "en" ? "en" : "zh";
      var T = i18n.pick(lang);
      var [text, setText] = session.useStored(React2, "timestamp.text", "");
      var [copied, setCopied] = React2.useState("");
      var [tick, setTick] = React2.useState(0);
      React2.useEffect(
        function() {
          var timer = setInterval(function() {
            setTick(function(value) {
              return value + 1;
            });
          }, 1e3);
          return function() {
            clearInterval(timer);
          };
        },
        []
      );
      var parsed = React2.useMemo(
        function() {
          return ts.parse(text);
        },
        [text]
      );
      var nowMs = Date.now();
      var now = parsed.ok ? parsed.ms : 0;
      var relative = parsed.ok ? ts.relative(now, nowMs) : null;
      var relativeText = "";
      if (relative) {
        if (relative.dir === "now") relativeText = T.tsJustNow;
        else {
          var unit = T[RELATIVE_UNIT[relative.unit]];
          relativeText = lang === "en" ? relative.n + " " + unit + " " + (relative.dir === "past" ? T.tsAgo : T.tsLater) : relative.n + " " + unit + (relative.dir === "past" ? T.tsAgo : T.tsLater);
        }
      }
      var cards = parsed.ok ? [
        { key: "local", label: T.tsLocal, value: ts.formatLocal(parsed.ms) },
        { key: "utc", label: T.tsUtc, value: ts.formatUtc(parsed.ms) },
        { key: "iso", label: T.tsIso, value: ts.toIso(parsed.ms) },
        { key: "s", label: T.tsSeconds, value: String(Math.floor(parsed.ms / 1e3)) },
        { key: "ms", label: T.tsMillis, value: String(parsed.ms) },
        { key: "rel", label: T.tsRelative, value: relativeText }
      ] : [];
      function copy(value) {
        copyText(value).then(function(ok) {
          setCopied(ok ? T.copied : T.copyFail);
          setTimeout(function() {
            setCopied("");
          }, 1600);
        });
      }
      return h(
        "div",
        { className: "wbdt-ts" },
        h(
          "div",
          { className: "wbdt-toolbar" },
          h(C.Btn, {
            h,
            onClick: function() {
              setText(String(Date.now()));
            }
          }, T.tsNow),
          h(C.Btn, {
            h,
            kind: "ghost",
            onClick: function() {
              setText("");
            },
            disabled: !text
          }, T.clear),
          copied ? h("span", { className: "wbdt-status-copied" }, copied) : null
        ),
        h("input", {
          className: "wbdt-ts-input",
          value: text,
          placeholder: T.tsPlaceholder,
          spellCheck: false,
          "aria-label": T.tsInput,
          onChange: function(event) {
            setText(event.target.value);
          }
        }),
        parsed.ok && parsed.unit === "s" ? h(C.Pill, { h, kind: "warn" }, T.tsSeconds) : null,
        !parsed.ok && !parsed.empty ? h(C.Notice, { h, kind: "error", text: T.tsBad }) : null,
        cards.length ? h(
          "div",
          { className: "wbdt-ts-cards" },
          cards.map(function(card) {
            return h(
              "div",
              { key: card.key, className: "wbdt-ts-card" },
              h(
                "div",
                { className: "wbdt-ts-label" },
                h("span", null, card.label),
                h(
                  C.Btn,
                  {
                    h,
                    kind: "ghost",
                    onClick: function() {
                      copy(card.value);
                    },
                    title: T.copy
                  },
                  T.copy
                )
              ),
              h("div", { className: "wbdt-ts-value" }, card.value)
            );
          })
        ) : null
      );
    };
  }
});

// packages/addons/devtools/client/units/registry.cjs
var require_registry = __commonJS({
  "packages/addons/devtools/client/units/registry.cjs"(exports2, module2) {
    "use strict";
    module2.exports = [
      {
        id: "json",
        group: "json",
        titleKey: "unitJson",
        descKey: "unitJsonDesc",
        icon: "braces",
        component: require_json()
      },
      {
        id: "convert",
        group: "json",
        titleKey: "unitConvert",
        descKey: "unitConvertDesc",
        icon: "arrow-right-left",
        component: require_convert()
      },
      {
        id: "xml",
        group: "json",
        titleKey: "unitXml",
        descKey: "unitXmlDesc",
        icon: "code",
        component: require_xml2()
      },
      {
        id: "encoding",
        group: "enc",
        titleKey: "unitEnc",
        descKey: "unitEncDesc",
        icon: "binary",
        component: require_encoding()
      },
      {
        id: "hash",
        group: "crypto",
        titleKey: "unitHash",
        descKey: "unitHashDesc",
        icon: "hash",
        component: require_hash()
      },
      {
        id: "aes",
        group: "crypto",
        titleKey: "unitAes",
        descKey: "unitAesDesc",
        icon: "lock",
        component: require_aes()
      },
      {
        id: "rsa",
        group: "crypto",
        titleKey: "unitRsa",
        descKey: "unitRsaDesc",
        icon: "key",
        component: require_rsa()
      },
      {
        id: "bcrypt",
        group: "crypto",
        titleKey: "unitBcrypt",
        descKey: "unitBcryptDesc",
        icon: "lock",
        component: require_bcrypt()
      },
      {
        id: "pwd",
        group: "crypto",
        titleKey: "unitPwd",
        descKey: "unitPwdDesc",
        icon: "dice",
        component: require_pwd()
      },
      {
        id: "timestamp",
        group: "time",
        titleKey: "unitTs",
        descKey: "unitTsDesc",
        icon: "clock",
        component: require_timestamp()
      }
    ];
  }
});

// packages/addons/devtools/client/views/tools/index.cjs
var require_tools = __commonJS({
  "packages/addons/devtools/client/views/tools/index.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var i18n = require_i18n();
    var registry = require_registry();
    var session = require_session();
    var GROUPS = [
      { id: "json", labelKey: "groupJson" },
      { id: "enc", labelKey: "groupEnc" },
      { id: "crypto", labelKey: "groupCrypto" },
      { id: "time", labelKey: "groupTime" }
    ];
    var RUN_TOOLS = { bcrypt: true, rsa: true, pwd: true };
    function unitById(id) {
      for (var i = 0; i < registry.length; i += 1) {
        if (registry[i].id === id) return registry[i];
      }
      return null;
    }
    function titleOf(T, unit) {
      return T[unit.titleKey] || unit.id;
    }
    function descOf(T, unit) {
      return T[unit.descKey] || "";
    }
    function matchUnit(T, unit, keyword) {
      if (!keyword) return true;
      var haystack = (titleOf(T, unit) + " " + descOf(T, unit) + " " + unit.id).toLowerCase();
      return haystack.indexOf(keyword) >= 0;
    }
    function buildModel(props) {
      var lang = props.lang || "zh";
      var T = i18n.pick(lang);
      var state = session.snapshot();
      var toolId = unitById(state.toolId) ? state.toolId : registry[0].id;
      var tool = unitById(toolId);
      var keyword = String(state.query || "").trim().toLowerCase();
      var groups = [];
      var total = 0;
      GROUPS.forEach(function(group) {
        var items = registry.filter(function(unit) {
          return unit.group === group.id && matchUnit(T, unit, keyword);
        });
        if (!items.length) return;
        total += items.length;
        groups.push({ key: group.id, title: T[group.labelKey] || group.id, count: items.length, items });
      });
      var runner = session.runnerOf(toolId);
      return {
        lang,
        T,
        toolId,
        tool,
        // 清单型壳（≤759）用 onList 区分「清单页」与「工具页」；双栏型壳一直是工具页。
        onList: !state.toolId,
        query: state.query || "",
        groups,
        total,
        canRun: !!RUN_TOOLS[toolId],
        runLabel: runner && runner.label || T.run,
        status: session.statusOf(toolId),
        visited: state.visited,
        select: session.select,
        back: session.back,
        setQuery: session.setQuery,
        run: function() {
          session.runTool(toolId);
        }
      };
    }
    function useModel(props) {
      session.useSession(React2);
      return buildModel(props);
    }
    module2.exports = {
      GROUPS,
      RUN_TOOLS,
      unitById,
      titleOf,
      descOf,
      buildModel,
      useModel
    };
  }
});

// packages/addons/devtools/client/views/tools/parts.cjs
var require_parts = __commonJS({
  "packages/addons/devtools/client/views/tools/parts.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var CL = require_card_list();
    var SB = require_sticky_bar();
    var SP = require_state_panel();
    var QM = require_quick_menu();
    var ui2 = require_icons2();
    var C = require_common();
    var session = require_session();
    var tools = require_tools();
    var Icon2 = ui2.Icon;
    function IconBtn(props) {
      return h(
        C.Btn,
        {
          h,
          kind: "ghost",
          title: props.label,
          "aria-label": props.label,
          onClick: props.onClick
        },
        h(Icon2, { name: props.icon, size: 16 })
      );
    }
    function Root(props) {
      return h(
        "div",
        {
          className: "wbdt-root wbdt-page wb-fill" + (props.className ? " " + props.className : ""),
          "data-wb-tier": props.tier,
          "data-wb-layout": props.layout
        },
        props.children
      );
    }
    function Topbar(props) {
      var back = props.onBack ? h(IconBtn, { icon: "chevron-left", label: props.T.back, onClick: props.onBack }) : null;
      var title = h(
        "div",
        { className: "wbdt-top-titles" },
        h("div", { className: "wbdt-top-title" }, props.title),
        props.sub ? h("div", { className: "wbdt-top-sub" }, props.sub) : null
      );
      return h("header", { className: "wbdt-top" }, [back, title, h("div", { className: "wbdt-top-grow" })].concat(props.actions || []));
    }
    function ToolList(props) {
      var m = props.m;
      var density = props.density || "D2";
      var groups = m.groups.map(function(group) {
        return { key: group.key, title: group.title, count: group.count, items: group.items };
      });
      return h(CL.CardList, {
        h,
        React: React2,
        density,
        groups,
        className: "wbdt-list" + (props.cols === 2 ? " is-two" : ""),
        countLabel: m.T.listTitle,
        keyOf: function(unit) {
          return unit.id;
        },
        onItemClick: function(unit) {
          session.select(unit.id);
        },
        empty: m.T.noMatch,
        renderItem: function(unit) {
          return h(CL.Card, {
            h,
            density,
            dot: unit.id === m.toolId ? "accent" : "muted",
            className: "wbdt-tcard" + (unit.id === m.toolId ? " is-on" : ""),
            title: h(
              "span",
              { className: "wbdt-tcard-title" },
              h(Icon2, { name: unit.icon, size: 15 }),
              h("span", { className: "wbdt-tcard-name" }, m.T[unit.titleKey] || unit.id)
            ),
            body: h("span", { className: "wbdt-tcard-desc" }, m.T[unit.descKey] || "")
          });
        }
      });
    }
    function ListScreen(props) {
      var m = props.m;
      var search = h("input", {
        type: "search",
        className: "wbdt-list-search",
        value: m.query,
        placeholder: m.T.search,
        "aria-label": m.T.search,
        onChange: function(event) {
          m.setQuery(event.target.value);
        }
      });
      return h(
        "section",
        { className: "wbdt-screen wbdt-screen-list" },
        h(Topbar, {
          T: m.T,
          title: m.T.listTitle,
          sub: m.total ? m.T.listCount.replace("%s", String(m.total)) : m.T.listSub
        }),
        h("div", { className: "wbdt-list-scroll" }, search, h(ToolList, { m, cols: props.cols, density: props.density }))
      );
    }
    function StatusStrip(props) {
      var m = props.m;
      var st = m.status;
      if (!st) return null;
      var failed = st.state === "error";
      return h(
        "div",
        { className: "wbdt-status" },
        h(SP.StatePanel, {
          h,
          React: React2,
          prefix: "wbdt",
          lang: m.lang,
          kind: failed ? "error" : "skeleton",
          label: failed ? m.T.runFail : m.T.running,
          title: failed ? st.title || m.T.runFail : m.T.running,
          description: failed ? st.description || "" : "",
          onRetry: failed && m.canRun ? m.run : void 0,
          retryLabel: m.T.retry
        })
      );
    }
    function UnitHost(props) {
      var m = props.m;
      var Unit = props.unit ? props.unit.component : m.tool.component;
      return h(
        "div",
        { className: "wbdt-tool-holder" },
        h(Unit, {
          h,
          React: React2,
          lang: m.lang,
          active: true,
          stacked: props.stacked !== false,
          bar: !!props.bar,
          toolId: props.toolId || m.toolId,
          onStatus: function(status) {
            session.setStatus(m.toolId, status);
          }
        })
      );
    }
    function RunBar(props) {
      var m = props.m;
      if (!m.canRun) return null;
      if (props.placement === "top") {
        return h(
          "div",
          { className: "wbdt-runbar-top" },
          h("div", { className: "wbdt-runbar-hint" }, m.T.run),
          h(
            C.Btn,
            {
              h,
              kind: "primary",
              onClick: m.run
            },
            m.runLabel
          )
        );
      }
      return h(SB.StickyBar, {
        h,
        React: React2,
        actions: [
          {
            key: "run",
            label: m.runLabel,
            primary: true,
            onClick: m.run
          }
        ]
      });
    }
    function ToolScreen(props) {
      var m = props.m;
      var menuPair = React2.useState(null);
      var aboutPair = React2.useState(false);
      var scrollRef = React2.useRef ? React2.useRef(null) : { current: null };
      var scrollKey = "scroll." + m.toolId;
      function openMenu(event) {
        var node = event && event.currentTarget;
        var rect = node && node.getBoundingClientRect ? node.getBoundingClientRect() : null;
        menuPair[1](rect ? { x: rect.right, y: rect.bottom } : { x: 16, y: 56 });
      }
      var items = [];
      if (props.onBack) {
        items.push({
          key: "list",
          label: m.T.backToList,
          onSelect: function() {
            menuPair[1](null);
            props.onBack();
          }
        });
      }
      items.push({
        key: "about",
        label: m.T.about,
        onSelect: function() {
          menuPair[1](null);
          aboutPair[1](true);
        }
      });
      var actions = props.actions || [
        h(IconBtn, { icon: "more-horizontal", label: m.T.more, onClick: openMenu })
      ];
      return h(
        "section",
        { className: "wbdt-screen wbdt-screen-tool" },
        h(Topbar, {
          T: m.T,
          title: m.T[m.tool.titleKey] || m.tool.id,
          sub: props.showSub === false ? "" : m.T[m.tool.descKey] || "",
          onBack: props.onBack,
          actions
        }),
        aboutPair[0] ? h(
          "div",
          { className: "wbdt-about" },
          h("div", { className: "wbdt-about-text" }, m.T.aboutText),
          h(
            C.Btn,
            {
              h,
              kind: "ghost",
              onClick: function() {
                aboutPair[1](false);
              }
            },
            m.T.back
          )
        ) : null,
        h(StatusStrip, { m }),
        h(
          "div",
          {
            className: "wbdt-tool-scroll",
            ref: function(node) {
              scrollRef.current = node;
              if (node) node.scrollTop = session.read(scrollKey, 0);
            },
            onScroll: function(event) {
              session.write(scrollKey, event.target.scrollTop);
            }
          },
          h(UnitHost, { m, stacked: props.stacked, bar: props.bar })
        ),
        props.bar ? h(RunBar, { m, placement: props.barPlacement }) : null,
        menuPair[0] ? h(QM.QuickMenu, {
          h,
          React: React2,
          x: menuPair[0].x,
          y: menuPair[0].y,
          items,
          onClose: function() {
            menuPair[1](null);
          }
        }) : null
      );
    }
    function Rail(props) {
      var m = props.m;
      var list = m.groups.length ? m.groups.map(function(group) {
        return h(
          "div",
          { className: "wbdt-rail-group-wrap", key: group.key },
          h("div", { className: "wbdt-rail-group" }, group.title),
          group.items.map(function(unit) {
            return h(
              "button",
              {
                key: unit.id,
                type: "button",
                className: "wbdt-rail-item" + (unit.id === m.toolId ? " is-on" : ""),
                "aria-current": unit.id === m.toolId ? "true" : void 0,
                onClick: function() {
                  session.select(unit.id);
                }
              },
              h("span", { className: "wbdt-rail-glyph" }, h(Icon2, { name: unit.icon, size: 15 })),
              h(
                "span",
                { className: "wbdt-rail-body" },
                h("span", { className: "wbdt-rail-name" }, m.T[unit.titleKey] || unit.id),
                h("span", { className: "wbdt-rail-desc" }, m.T[unit.descKey] || "")
              )
            );
          })
        );
      }) : [h("div", { className: "wbdt-rail-empty", key: "empty" }, m.T.noMatch)];
      return h(
        "aside",
        { className: "wbdt-rail" },
        h(
          "div",
          { className: "wbdt-rail-head" },
          h("h2", { className: "wbdt-rail-title" }, m.T.addonTitle),
          h("p", { className: "wbdt-rail-sub" }, m.T.addonSub)
        ),
        h(
          "div",
          { className: "wbdt-rail-search" },
          h("input", {
            type: "search",
            value: m.query,
            placeholder: m.T.search,
            "aria-label": m.T.search,
            onChange: function(event) {
              m.setQuery(event.target.value);
            }
          })
        ),
        h("div", { className: "wbdt-rail-list" }, list)
      );
    }
    function MainArea(props) {
      var m = props.m;
      var ids = Object.keys(m.visited || {});
      if (ids.indexOf(m.toolId) < 0) ids = ids.concat([m.toolId]);
      var panels = ids.map(function(id) {
        var unit = tools.unitById(id);
        if (!unit) return null;
        return h(
          "div",
          {
            key: id,
            className: "wbdt-unit",
            hidden: id !== m.toolId,
            "aria-label": m.T[unit.titleKey] || id
          },
          h(UnitHost, { m, unit, toolId: id, stacked: props.stacked, bar: false })
        );
      });
      return h(
        "main",
        { className: "wbdt-main" },
        h(
          "header",
          { className: "wbdt-main-head" },
          h("h1", { className: "wbdt-main-title" }, m.T[m.tool.titleKey] || m.tool.id),
          h("span", { className: "wbdt-main-desc" }, m.T[m.tool.descKey] || "")
        ),
        h(StatusStrip, { m }),
        h("div", { className: "wbdt-units" }, panels)
      );
    }
    module2.exports = {
      Icon: Icon2,
      IconBtn,
      Root,
      Topbar,
      ToolList,
      ListScreen,
      StatusStrip,
      UnitHost,
      RunBar,
      ToolScreen,
      MainArea,
      QM,
      Rail,
      CL,
      SB,
      SP
    };
  }
});

// packages/addons/devtools/client/views/tools/shell-wide.cjs
var require_shell_wide = __commonJS({
  "packages/addons/devtools/client/views/tools/shell-wide.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var P = require_parts();
    var tools = require_tools();
    function ToolsWide2(props) {
      var m = tools.useModel(props);
      return h(
        P.Root,
        { tier: "wide", layout: "rail", className: "is-wide is-rail" },
        h(P.Rail, { m }),
        h(P.MainArea, { m, stacked: false })
      );
    }
    module2.exports = { ToolsWide: ToolsWide2 };
  }
});

// packages/addons/devtools/client/views/tools/shell-mid.cjs
var require_shell_mid = __commonJS({
  "packages/addons/devtools/client/views/tools/shell-mid.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var P = require_parts();
    var tools = require_tools();
    function ToolsMid2(props) {
      var m = tools.useModel(props);
      return h(
        P.Root,
        { tier: "mid", layout: "rail", className: "is-mid is-rail" },
        h(P.Rail, { m }),
        h(P.MainArea, { m, stacked: true })
      );
    }
    module2.exports = { ToolsMid: ToolsMid2 };
  }
});

// packages/addons/devtools/client/views/tools/shell-compact.cjs
var require_shell_compact = __commonJS({
  "packages/addons/devtools/client/views/tools/shell-compact.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var P = require_parts();
    var tools = require_tools();
    function ToolsCompact2(props) {
      var m = tools.useModel(props);
      function backTo() {
        tools.session.back();
      }
      if (m.onList) {
        return h(
          P.Root,
          { tier: "compact", layout: "list" },
          h(P.ListScreen, { m, cols: 2, density: "D1" })
        );
      }
      return h(
        P.Root,
        { tier: "compact", layout: "tool" },
        h(P.ToolScreen, {
          m,
          showSub: true,
          stacked: true,
          bar: true,
          barPlacement: "top",
          onBack: backTo
        })
      );
    }
    module2.exports = { ToolsCompact: ToolsCompact2 };
  }
});

// packages/addons/devtools/client/views/tools/shell-narrow.cjs
var require_shell_narrow = __commonJS({
  "packages/addons/devtools/client/views/tools/shell-narrow.cjs"(exports2, module2) {
    "use strict";
    var React2 = require("react");
    var h = React2.createElement;
    var P = require_parts();
    var tools = require_tools();
    function ToolsNarrow2(props) {
      var m = tools.useModel(props);
      function backTo() {
        tools.session.back();
      }
      if (m.onList) {
        return h(
          P.Root,
          { tier: "narrow", layout: "list" },
          h(P.ListScreen, { m, cols: 1, density: "D2" })
        );
      }
      return h(
        P.Root,
        { tier: "narrow", layout: "tool" },
        h(P.ToolScreen, {
          m,
          showSub: false,
          stacked: true,
          bar: true,
          onBack: backTo
        })
      );
    }
    module2.exports = { ToolsNarrow: ToolsNarrow2 };
  }
});

// packages/addons/devtools/client/client.src.cjs
var React = require("react");
var ui = require_icons2();
var styles = require_styles();
var injectStyles = require_inject_styles();
injectStyles({ id: "wbdt-styles", css: styles, addon: "wb-addon-devtools" });
var ADDON_ID = "wb-addon-devtools";
var ToolsWide = withHost(require_shell_wide().ToolsWide);
var ToolsMid = withHost(require_shell_mid().ToolsMid);
var ToolsCompact = withHost(require_shell_compact().ToolsCompact);
var ToolsNarrow = withHost(require_shell_narrow().ToolsNarrow);
function withHost(Inner) {
  return function Wrapped(props) {
    return React.createElement(Inner, {
      api: props.api,
      lang: props.lang === "en" ? "en" : "zh",
      t: props.t,
      viewParams: props.viewParams,
      onNavigate: props.onNavigate,
      display: props.display,
      variant: props.variant,
      density: props.density,
      h: React.createElement,
      React
    });
  };
}
function definition() {
  return {
    id: ADDON_ID,
    version: "0.5.1",
    icon: ui.ICONS["braces"],
    views: [
      {
        id: "tools",
        icon: ui.tabIcon("braces"),
        title: { zh: "\u5F00\u53D1\u8005\u5DE5\u5177", en: "Dev Tools" },
        component: ToolsWide,
        keepAlive: true,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: ToolsMid },
          { id: "compact", when: { maxWidth: 759 }, component: ToolsCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: ToolsNarrow }
        ]
      }
    ]
  };
}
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
      var current = window.__WB_HOST__;
      if (current && typeof current.registerAddon === "function" && !hasAddon(current)) {
        current.registerAddon(definition());
      }
    }, delay);
  });
}
boot();
module.exports = { name: "dsh-workbench-devtools", inject: [], apply: function() {
} };
    return module.exports;
  },
});
