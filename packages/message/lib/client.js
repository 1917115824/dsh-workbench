// 由 scripts/build/build-addon-clients.mjs 生成；请修改对应 client/client.src.cjs 后重新构建。
window.__ModuleLoader__ = window.__ModuleLoader__ || { modules: {}, load: function (m) { this.modules[m.id] = m.factory; } };
window.__ModuleLoader__.load({
  id: "dsh-workbench-message",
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bell.mjs
var bell_exports = {};
__export(bell_exports, {
  __iconData: () => __iconData,
  default: () => Bell
});
var __iconData, Bell;
var init_bell = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bell.mjs"() {
    init_createLucideIcon();
    __iconData = {
      name: "bell",
      size: 24,
      node: [
        ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
        [
          "path",
          {
            d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
            key: "11g9vi"
          }
        ]
      ]
    };
    __iconData.node;
    Bell = createLucideIcon(__iconData);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bell-off.mjs
var bell_off_exports = {};
__export(bell_off_exports, {
  __iconData: () => __iconData2,
  default: () => BellOff
});
var __iconData2, BellOff;
var init_bell_off = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bell-off.mjs"() {
    init_createLucideIcon();
    __iconData2 = {
      name: "bell-off",
      size: 24,
      node: [
        ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
        [
          "path",
          {
            d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
            key: "178tsu"
          }
        ],
        ["path", { d: "m2 2 20 20", key: "1ooewy" }],
        ["path", { d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05", key: "1hqiys" }]
      ]
    };
    __iconData2.node;
    BellOff = createLucideIcon(__iconData2);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/inbox.mjs
var inbox_exports = {};
__export(inbox_exports, {
  __iconData: () => __iconData3,
  default: () => Inbox
});
var __iconData3, Inbox;
var init_inbox = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/inbox.mjs"() {
    init_createLucideIcon();
    __iconData3 = {
      name: "inbox",
      size: 24,
      node: [
        ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
        [
          "path",
          {
            d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
            key: "oot6mr"
          }
        ]
      ]
    };
    __iconData3.node;
    Inbox = createLucideIcon(__iconData3);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mail.mjs
var mail_exports = {};
__export(mail_exports, {
  __iconData: () => __iconData4,
  default: () => Mail
});
var __iconData4, Mail;
var init_mail = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mail.mjs"() {
    init_createLucideIcon();
    __iconData4 = {
      name: "mail",
      size: 24,
      node: [
        ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
        ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
      ]
    };
    __iconData4.node;
    Mail = createLucideIcon(__iconData4);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mail-open.mjs
var mail_open_exports = {};
__export(mail_open_exports, {
  __iconData: () => __iconData5,
  default: () => MailOpen
});
var __iconData5, MailOpen;
var init_mail_open = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mail-open.mjs"() {
    init_createLucideIcon();
    __iconData5 = {
      name: "mail-open",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z",
            key: "1jhwl8"
          }
        ],
        ["path", { d: "m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10", key: "1qfld7" }]
      ]
    };
    __iconData5.node;
    MailOpen = createLucideIcon(__iconData5);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chart-column.mjs
var chart_column_exports = {};
__export(chart_column_exports, {
  __iconData: () => __iconData6,
  default: () => ChartColumn
});
var __iconData6, ChartColumn;
var init_chart_column = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chart-column.mjs"() {
    init_createLucideIcon();
    __iconData6 = {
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
    __iconData6.node;
    ChartColumn = createLucideIcon(__iconData6);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs
var settings_exports = {};
__export(settings_exports, {
  __iconData: () => __iconData7,
  default: () => Settings
});
var __iconData7, Settings;
var init_settings = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs"() {
    init_createLucideIcon();
    __iconData7 = {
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
    __iconData7.node;
    Settings = createLucideIcon(__iconData7);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs
var list_exports = {};
__export(list_exports, {
  __iconData: () => __iconData9,
  default: () => List
});
var __iconData9, List;
var init_list = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs"() {
    init_createLucideIcon();
    __iconData9 = {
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
    __iconData9.node;
    List = createLucideIcon(__iconData9);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
var check_exports = {};
__export(check_exports, {
  __iconData: () => __iconData10,
  default: () => Check
});
var __iconData10, Check;
var init_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs"() {
    init_createLucideIcon();
    __iconData10 = {
      name: "check",
      size: 24,
      node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
    };
    __iconData10.node;
    Check = createLucideIcon(__iconData10);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check-check.mjs
var check_check_exports = {};
__export(check_check_exports, {
  __iconData: () => __iconData11,
  default: () => CheckCheck
});
var __iconData11, CheckCheck;
var init_check_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check-check.mjs"() {
    init_createLucideIcon();
    __iconData11 = {
      name: "check-check",
      size: 24,
      node: [
        ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
        ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
      ]
    };
    __iconData11.node;
    CheckCheck = createLucideIcon(__iconData11);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
var search_exports = {};
__export(search_exports, {
  __iconData: () => __iconData12,
  default: () => Search
});
var __iconData12, Search;
var init_search = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs"() {
    init_createLucideIcon();
    __iconData12 = {
      name: "search",
      size: 24,
      node: [
        ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
        ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
      ]
    };
    __iconData12.node;
    Search = createLucideIcon(__iconData12);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
var refresh_cw_exports = {};
__export(refresh_cw_exports, {
  __iconData: () => __iconData13,
  default: () => RefreshCw
});
var __iconData13, RefreshCw;
var init_refresh_cw = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs"() {
    init_createLucideIcon();
    __iconData13 = {
      name: "refresh-cw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }]
      ]
    };
    __iconData13.node;
    RefreshCw = createLucideIcon(__iconData13);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs
var plus_exports = {};
__export(plus_exports, {
  __iconData: () => __iconData14,
  default: () => Plus
});
var __iconData14, Plus;
var init_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs"() {
    init_createLucideIcon();
    __iconData14 = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }]
      ]
    };
    __iconData14.node;
    Plus = createLucideIcon(__iconData14);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
var volume_2_exports = {};
__export(volume_2_exports, {
  __iconData: () => __iconData15,
  default: () => Volume2
});
var __iconData15, Volume2;
var init_volume_2 = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs"() {
    init_createLucideIcon();
    __iconData15 = {
      name: "volume-2",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
            key: "uqj9uw"
          }
        ],
        ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
        ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
      ]
    };
    __iconData15.node;
    Volume2 = createLucideIcon(__iconData15);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-x.mjs
var volume_x_exports = {};
__export(volume_x_exports, {
  __iconData: () => __iconData16,
  default: () => VolumeX
});
var __iconData16, VolumeX;
var init_volume_x = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-x.mjs"() {
    init_createLucideIcon();
    __iconData16 = {
      name: "volume-x",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",
            key: "1p7khw"
          }
        ],
        ["path", { d: "m16.5 14.5 5-5", key: "cul3yw" }],
        ["path", { d: "m16.5 9.5 5 5", key: "1akey5" }]
      ]
    };
    __iconData16.node;
    VolumeX = createLucideIcon(__iconData16);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/moon.mjs
var moon_exports = {};
__export(moon_exports, {
  __iconData: () => __iconData17,
  default: () => Moon
});
var __iconData17, Moon;
var init_moon = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/moon.mjs"() {
    init_createLucideIcon();
    __iconData17 = {
      name: "moon",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
            key: "kfwtm"
          }
        ]
      ]
    };
    __iconData17.node;
    Moon = createLucideIcon(__iconData17);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
var clock_exports = {};
__export(clock_exports, {
  __iconData: () => __iconData18,
  default: () => Clock
});
var __iconData18, Clock;
var init_clock = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs"() {
    init_createLucideIcon();
    __iconData18 = {
      name: "clock",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
      ]
    };
    __iconData18.node;
    Clock = createLucideIcon(__iconData18);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
var circle_check_exports = {};
__export(circle_check_exports, {
  __iconData: () => __iconData20,
  default: () => CircleCheck
});
var __iconData20, CircleCheck;
var init_circle_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs"() {
    init_createLucideIcon();
    __iconData20 = {
      name: "circle-check",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
      ],
      aliases: ["check-circle-2"]
    };
    __iconData20.node;
    CircleCheck = createLucideIcon(__iconData20);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
var __iconData21, TriangleExclamationPoint;
var init_triangle_exclamation_point = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs"() {
    init_createLucideIcon();
    __iconData21 = {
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
    __iconData21.node;
    TriangleExclamationPoint = createLucideIcon(__iconData21);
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
var __iconData22, CircleExclamationPoint;
var init_circle_exclamation_point = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs"() {
    init_createLucideIcon();
    __iconData22 = {
      name: "circle-exclamation-point",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
        ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
      ],
      aliases: ["alert-circle", "circle-alert"]
    };
    __iconData22.node;
    CircleExclamationPoint = createLucideIcon(__iconData22);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
var rotate_ccw_exports = {};
__export(rotate_ccw_exports, {
  __iconData: () => __iconData23,
  default: () => RotateCcw
});
var __iconData23, RotateCcw;
var init_rotate_ccw = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs"() {
    init_createLucideIcon();
    __iconData23 = {
      name: "rotate-ccw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
        ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
      ]
    };
    __iconData23.node;
    RotateCcw = createLucideIcon(__iconData23);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
var play_exports = {};
__export(play_exports, {
  __iconData: () => __iconData24,
  default: () => Play
});
var __iconData24, Play;
var init_play = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs"() {
    init_createLucideIcon();
    __iconData24 = {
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
    __iconData24.node;
    Play = createLucideIcon(__iconData24);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
var message_square_exports = {};
__export(message_square_exports, {
  __iconData: () => __iconData25,
  default: () => MessageSquare
});
var __iconData25, MessageSquare;
var init_message_square = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs"() {
    init_createLucideIcon();
    __iconData25 = {
      name: "message-square",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
            key: "18887p"
          }
        ]
      ]
    };
    __iconData25.node;
    MessageSquare = createLucideIcon(__iconData25);
  }
});

// packages/addons/message/client/ui/icons.cjs
var require_icons2 = __commonJS({
  "packages/addons/message/client/ui/icons.cjs"(exports2, module2) {
    "use strict";
    var icons = require_icons();
    var set = icons.create("wbg", {
      bell: (init_bell(), __toCommonJS(bell_exports)).default,
      "bell-off": (init_bell_off(), __toCommonJS(bell_off_exports)).default,
      inbox: (init_inbox(), __toCommonJS(inbox_exports)).default,
      mail: (init_mail(), __toCommonJS(mail_exports)).default,
      "mail-open": (init_mail_open(), __toCommonJS(mail_open_exports)).default,
      chart: (init_chart_column(), __toCommonJS(chart_column_exports)).default,
      settings: (init_settings(), __toCommonJS(settings_exports)).default,
      database: (init_database(), __toCommonJS(database_exports)).default,
      list: (init_list(), __toCommonJS(list_exports)).default,
      check: (init_check(), __toCommonJS(check_exports)).default,
      "check-check": (init_check_check(), __toCommonJS(check_check_exports)).default,
      search: (init_search(), __toCommonJS(search_exports)).default,
      refresh: (init_refresh_cw(), __toCommonJS(refresh_cw_exports)).default,
      plus: (init_plus(), __toCommonJS(plus_exports)).default,
      volume: (init_volume_2(), __toCommonJS(volume_2_exports)).default,
      mute: (init_volume_x(), __toCommonJS(volume_x_exports)).default,
      moon: (init_moon(), __toCommonJS(moon_exports)).default,
      clock: (init_clock(), __toCommonJS(clock_exports)).default,
      info: (init_info(), __toCommonJS(info_exports)).default,
      success: (init_circle_check(), __toCommonJS(circle_check_exports)).default,
      warning: (init_triangle_alert(), __toCommonJS(triangle_alert_exports)).default,
      error: (init_circle_alert(), __toCommonJS(circle_alert_exports)).default,
      reset: (init_rotate_ccw(), __toCommonJS(rotate_ccw_exports)).default,
      play: (init_play(), __toCommonJS(play_exports)).default,
      "message-square": (init_message_square(), __toCommonJS(message_square_exports)).default
    }, { fallback: "info", tabIcon: true });
    module2.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label, tabIcon: set.tabIcon };
  }
});

// packages/addons/message/client/ui/copy.cjs
var require_copy = __commonJS({
  "packages/addons/message/client/ui/copy.cjs"(exports2, module2) {
    "use strict";
    module2.exports = {
      zh: {
        title: "\u6D88\u606F",
        inboxTitle: "\u6536\u4EF6\u7BB1",
        hint: "\u7EDF\u4E00\u6D88\u606F\u5165\u53E3 \xB7 \u4EC5\u672C\u673A\u4FDD\u5B58",
        tabs: { stats: "\u7EDF\u8BA1", inbox: "\u6536\u4EF6\u7BB1", config: "\u914D\u7F6E", data: "\u6570\u636E", actions: "Action" },
        loading: "\u6B63\u5728\u8BFB\u53D6\u6D88\u606F\u2026",
        loadFail: "\u6D88\u606F\u52A0\u8F7D\u5931\u8D25",
        retry: "\u91CD\u8BD5",
        empty: "\u8FD8\u6CA1\u6709\u6D88\u606F\u3002\u5B50\u63D2\u4EF6\u6216 agent \u8C03\u7528 message.send \u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",
        unreadOnly: "\u672A\u8BFB",
        searchPlaceholder: "\u641C\u7D22\u6807\u9898\u6216\u6B63\u6587",
        noMatch: "\u6CA1\u6709\u5339\u914D\u7684\u6D88\u606F",
        markAll: "\u5168\u90E8\u5DF2\u8BFB",
        markRead: "\u6807\u8BB0\u5DF2\u8BFB",
        marked: "\u5DF2\u6807\u8BB0 {n} \u6761\u4E3A\u5DF2\u8BFB",
        allRead: "\u6CA1\u6709\u672A\u8BFB\u6D88\u606F\u4E86",
        unread: "\u672A\u8BFB",
        unreadCount: "\u672A\u8BFB {n} \u6761",
        total: "\u5171 {n} \u6761",
        pageInfo: "\u7B2C {page} / {pages} \u9875",
        prev: "\u4E0A\u4E00\u9875",
        next: "\u4E0B\u4E00\u9875",
        levelAll: "\u5168\u90E8\u7EA7\u522B",
        sourceAll: "\u5168\u90E8\u6765\u6E90",
        level: { info: "\u63D0\u793A", success: "\u6210\u529F", warning: "\u8B66\u544A", error: "\u9519\u8BEF" },
        audience: { user: "\u7528\u6237", agent: "Agent", all: "\u5168\u90E8" },
        from: "\u6765\u6E90",
        at: "\u65F6\u95F4",
        read: "\u5DF2\u8BFB",
        bodyEmpty: "\uFF08\u65E0\u6B63\u6587\uFF09",
        soundOn: "\u63D0\u793A\u97F3\u5DF2\u5F00\u542F",
        soundOff: "\u63D0\u793A\u97F3\u5DF2\u5173\u95ED",
        statsTitle: "\u6D88\u606F\u7EDF\u8BA1",
        statsHint: "\u53EA\u7EDF\u8BA1\u672C\u673A\u6D88\u606F\uFF1B\u672A\u8BFB\u4E0D\u6309\u65F6\u95F4\u6E05\u7406",
        statTotal: "\u603B\u6D88\u606F",
        statUnread: "\u672A\u8BFB",
        statRead: "\u5DF2\u8BFB",
        statOldest: "\u6700\u65E9\u672A\u8BFB",
        byLevel: "\u6309\u7EA7\u522B",
        bySource: "\u6309\u6765\u6E90",
        trend: "\u6700\u8FD1 {days} \u5929",
        noSource: "\uFF08\u672A\u6807\u6CE8\uFF09",
        noData: "\u6682\u65E0\u6570\u636E",
        configTitle: "\u6D88\u606F\u914D\u7F6E",
        configHint: "\u914D\u7F6E\u5B58\u672C\u5730 meta \u8868\uFF1B\u63D0\u793A\u97F3\u4E0E\u672C\u673A\u504F\u597D\u4E0D\u4F1A\u540C\u6B65\u5230\u5176\u4ED6\u8BBE\u5907",
        save: "\u4FDD\u5B58",
        saved: "\u5DF2\u4FDD\u5B58",
        resetAll: "\u5168\u90E8\u6062\u590D\u9ED8\u8BA4",
        resetOne: "\u6062\u590D\u9ED8\u8BA4",
        resetPos: "\u6062\u590D\u9ED8\u8BA4\u4F4D\u7F6E",
        resetPosHint: "\u6E05\u7A7A\u81EA\u5B9A\u4E49\u4F4D\u7F6E\uFF0C\u56DE\u5230\u300C\u60AC\u6D6E\u5165\u53E3\u4F4D\u7F6E\u300D\u9009\u5B9A\u7684\u89D2\uFF1B\u672A\u62D6\u62FD\u8FC7\u65F6\u4E0D\u53EF\u7528",
        preview: "\u8BD5\u542C",
        quietNote: "\u514D\u6253\u6270\u65F6\u95F4\u6BB5\u5185\u4E0D\u53D1\u58F0\uFF0C\u6D88\u606F\u7167\u5E38\u5165\u5E93\uFF1B\u300C\u514D\u6253\u6270\u4ECD\u54CD\u7684\u7EA7\u522B\u300D\u53EF\u4EE5\u653E\u884C\u91CD\u8981\u6D88\u606F",
        readDaysNote: "\u5DF2\u8BFB\u6D88\u606F\u8D85\u8FC7\u4FDD\u7559\u5929\u6570\u4F1A\u88AB\u6E05\u7406\uFF1B\u672A\u8BFB\u6D88\u606F\u6C38\u4E0D\u6309\u65F6\u95F4\u6E05\u7406",
        volumeLabel: "\u97F3\u91CF {n}%",
        dataTitle: "\u6570\u636E",
        actionsTitle: "Action",
        openInbox: "\u6253\u5F00\u6536\u4EF6\u7BB1",
        // —— 窄屏 v2：展开式收件箱、选择模式、面板与全屏阅读 ——
        expand: "\u5C55\u5F00",
        collapse: "\u6536\u8D77",
        expandHint: "\u70B9\u6807\u9898\u6216\u300C\u5C55\u5F00\u300D\u770B\u6B63\u6587\uFF0C\u5C55\u5F00\u5373\u6807\u8BB0\u5DF2\u8BFB",
        groupTitle: "\u540C\u6765\u6E90 {n} \u6761",
        groupAll: "\u5168\u90E8 {n} \u6761",
        search: "\u641C\u7D22",
        searchTitle: "\u641C\u7D22\u6D88\u606F",
        searchHint: "\u641C\u6807\u9898\u4E0E\u6B63\u6587\uFF1B\u505C\u987F\u540E\u81EA\u52A8\u67E5\uFF0C\u56DE\u8F66\u7ACB\u5373\u67E5",
        filters: "\u7B5B\u9009",
        filterTitle: "\u7B5B\u9009\u6D88\u606F",
        filterHint: "\u53EA\u5F71\u54CD\u5217\u8868\u4E0E\u5206\u7EC4\uFF0C\u4E0D\u6539\u52A8\u672A\u8BFB\u8BA1\u6570",
        filterUnread: "\u53EA\u770B\u672A\u8BFB",
        filterLevel: "\u7EA7\u522B",
        filterSource: "\u6765\u6E90",
        apply: "\u5E94\u7528",
        reset: "\u91CD\u7F6E",
        close: "\u5173\u95ED",
        select: "\u9009\u62E9",
        selectedCount: "\u5DF2\u9009 {n} \u6761",
        selectAll: "\u5168\u9009",
        selectNone: "\u53D6\u6D88\u9009\u62E9",
        delete: "\u5220\u9664",
        deleteTitle: "\u5220\u9664\u6D88\u606F",
        deleteConfirm: "\u5C06\u5220\u9664 {n} \u6761\u6D88\u606F\uFF0C\u5220\u9664\u540E\u4E0D\u518D\u51FA\u73B0\u5728\u6536\u4EF6\u7BB1\u3002",
        deleteNote: "\u5220\u9664\u662F\u8F6F\u5220\uFF1A\u884C\u4ECD\u5728\u5E93\u91CC\uFF0C\u6309\u53BB\u91CD\u952E\u7684\u5E42\u7B49\u4E0D\u53D7\u5F71\u54CD\u3002",
        cancel: "\u53D6\u6D88",
        confirmDelete: "\u786E\u8BA4\u5220\u9664",
        deleted: "\u5DF2\u5220\u9664 {n} \u6761",
        unreadMarked: "\u5DF2\u628A {n} \u6761\u6539\u56DE\u672A\u8BFB",
        readerTitle: "\u9605\u8BFB",
        readFull: "\u8BFB\u5168\u6587",
        readerBack: "\u8FD4\u56DE",
        readerUnread: "\u6539\u56DE\u672A\u8BFB",
        groupDetail: "\u6765\u6E90\u6D88\u606F",
        noMore: "\u6CA1\u6709\u66F4\u591A\u4E86",
        more: "\u52A0\u8F7D\u66F4\u591A",
        moreCount: "\u8FD8\u6709 {n} \u6761",
        lockTitle: "\u65E0\u6CD5\u67E5\u770B\u6D88\u606F",
        lockBody: "\u5F53\u524D\u8EAB\u4EFD\u6CA1\u6709\u8BFB\u53D6\u6D88\u606F\u7684\u6743\u9650\uFF0C\u8BF7\u8BA9\u7BA1\u7406\u5458\u5F00\u901A\u540E\u518D\u8BD5\u3002",
        offline: "\u79BB\u7EBF\uFF0C\u663E\u793A\u7684\u662F\u4E0A\u6B21\u52A0\u8F7D\u7684\u5185\u5BB9",
        partial: "\u90E8\u5206\u6D88\u606F\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u663E\u793A\u80FD\u8BFB\u5230\u7684\u90E8\u5206",
        statRange: "\u7EDF\u8BA1\u53E3\u5F84",
        rangeHint: "\u4EE5\u672C\u673A\u6D88\u606F\u4E3A\u51C6\uFF0C\u6309\u81EA\u7136\u65E5\u805A\u5408\uFF1B\u5DF2\u5220\u9664\u6D88\u606F\u4E0D\u8BA1\u5165\u3002",
        days: "{n} \u5929",
        rangeSet: "\u7EDF\u8BA1\u8303\u56F4",
        kpiTotalHint: "\u542B\u5DF2\u8BFB\u4E0E\u672A\u8BFB",
        kpiUnreadHint: "\u672A\u8BFB\u4E0D\u6309\u65F6\u95F4\u6E05\u7406",
        kpiReadHint: "\u5DF2\u8BFB\u8D85\u8FC7\u4FDD\u7559\u671F\u4F1A\u88AB\u6E05\u7406",
        kpiOldestHint: "\u6700\u65E9\u4E00\u6761\u672A\u8BFB\u7684\u65F6\u95F4",
        byLevelHint: "\u6309\u7EA7\u522B\u5206\u5E03",
        bySourceHint: "\u6309\u6765\u6E90\u5206\u5E03",
        trendHint: "\u67F1\u4E3A\u6536\u5230\u6570\uFF0C\u6309\u81EA\u7136\u65E5\u805A\u5408",
        emptyHint: "\u5B50\u63D2\u4EF6\u6216 agent \u8C03\u7528 message.send \u540E\u4F1A\u51FA\u73B0",
        reload: "\u91CD\u65B0\u52A0\u8F7D"
      },
      en: {
        title: "Messages",
        inboxTitle: "Inbox",
        hint: "Single entry point \xB7 stored locally",
        tabs: { stats: "Stats", inbox: "Inbox", config: "Config", data: "Data", actions: "Actions" },
        loading: "Loading messages\u2026",
        loadFail: "Failed to load messages",
        retry: "Retry",
        empty: "No messages yet. Plugins or agents calling message.send will show up here.",
        unreadOnly: "Unread",
        searchPlaceholder: "Search title or body",
        noMatch: "No matching messages",
        markAll: "Mark all read",
        markRead: "Mark read",
        marked: "Marked {n} as read",
        allRead: "Nothing unread",
        unread: "Unread",
        unreadCount: "{n} unread",
        total: "{n} total",
        pageInfo: "Page {page} / {pages}",
        prev: "Previous",
        next: "Next",
        levelAll: "All levels",
        sourceAll: "All sources",
        level: { info: "Info", success: "Success", warning: "Warning", error: "Error" },
        audience: { user: "User", agent: "Agent", all: "All" },
        from: "Source",
        at: "Time",
        read: "Read",
        bodyEmpty: "(no body)",
        soundOn: "Sound on",
        soundOff: "Sound off",
        statsTitle: "Message stats",
        statsHint: "Local messages only; unread never expires by time",
        statTotal: "Messages",
        statUnread: "Unread",
        statRead: "Read",
        statOldest: "Oldest unread",
        byLevel: "By level",
        bySource: "By source",
        trend: "Last {days} days",
        noSource: "(unlabelled)",
        noData: "No data",
        configTitle: "Message settings",
        configHint: "Stored in the local meta table; sound and list preferences are not synced",
        save: "Save",
        saved: "Saved",
        resetAll: "Reset all",
        resetOne: "Reset",
        resetPos: "Reset position",
        resetPosHint: "Clears the custom position and returns to the corner chosen above; unavailable until dragged",
        preview: "Preview",
        quietNote: "Inside quiet hours nothing plays, but messages are still stored. Levels above can pass through.",
        readDaysNote: "Read messages older than the retention window are pruned; unread ones never expire by time.",
        volumeLabel: "Volume {n}%",
        dataTitle: "Data",
        actionsTitle: "Actions",
        openInbox: "Open inbox",
        // —— Narrow v2: expandable inbox, selection, panels, full-screen reader ——
        expand: "Expand",
        collapse: "Collapse",
        expandHint: "Tap the title or Expand to read inline; expanding marks it read",
        groupTitle: "{n} from the same source",
        groupAll: "All {n}",
        search: "Search",
        searchTitle: "Search messages",
        searchHint: "Searches title and body; runs after a pause or on Enter",
        filters: "Filters",
        filterTitle: "Filter messages",
        filterHint: "Affects the list and grouping only, not the unread count",
        filterUnread: "Unread only",
        filterLevel: "Level",
        filterSource: "Source",
        apply: "Apply",
        reset: "Reset",
        close: "Close",
        select: "Select",
        selectedCount: "{n} selected",
        selectAll: "Select all",
        selectNone: "Clear selection",
        delete: "Delete",
        deleteTitle: "Delete messages",
        deleteConfirm: "{n} messages will be deleted and leave the inbox.",
        deleteNote: "Soft delete: rows stay in the database, dedupe keys keep working.",
        cancel: "Cancel",
        confirmDelete: "Delete",
        deleted: "{n} deleted",
        unreadMarked: "{n} marked unread",
        readerTitle: "Read",
        readFull: "Read full",
        readerBack: "Back",
        readerUnread: "Mark unread",
        groupDetail: "Source messages",
        noMore: "No more",
        more: "Load more",
        moreCount: "{n} more",
        lockTitle: "Messages unavailable",
        lockBody: "This identity cannot read messages. Ask an administrator for access.",
        offline: "Offline, showing the last loaded content",
        partial: "Some messages failed to load; the rest is shown",
        statRange: "Stats scope",
        rangeHint: "Based on local messages, aggregated by day; deleted messages are excluded.",
        days: "{n} days",
        rangeSet: "Range",
        kpiTotalHint: "Read and unread",
        kpiUnreadHint: "Unread never expires by time",
        kpiReadHint: "Read beyond retention is pruned",
        kpiOldestHint: "Timestamp of the oldest unread",
        byLevelHint: "Distribution by level",
        bySourceHint: "Distribution by source",
        trendHint: "Bars are messages received per day",
        emptyHint: "They appear once a plugin or agent calls message.send",
        reload: "Reload"
      }
    };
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

// packages/addons/message/client/ui/styles.cjs
var require_styles = __commonJS({
  "packages/addons/message/client/ui/styles.cjs"(exports2, module2) {
    "use strict";
    var SW = require_switch();
    var NF = require_number_field();
    var CL = require_card_list();
    var SB = require_sticky_bar();
    var PS = require_panel_host();
    var CH = require_stats_charts();
    module2.exports = [
      ".wbm-root{--wbm-line:var(--dsw-alias-border-l2,color-mix(in oklab,currentColor 16%,transparent));--wbm-surface:var(--dsw-alias-bg-layer-1,color-mix(in oklab,currentColor 4%,transparent));--wbm-accent:var(--dsw-alias-brand-primary);display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:auto;color:inherit;font-size:13px}",
      ".wbm-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px}",
      ".wbm-grow{flex:1;min-width:0}",
      ".wbm-input{flex:1;min-width:140px;max-width:280px;border:1px solid var(--wbm-line);border-radius:8px;background:transparent;color:inherit;padding:6px 9px;font-size:12.5px}",
      ".wbm-select{border:1px solid var(--wbm-line);border-radius:8px;background:transparent;color:inherit;padding:5px 8px;font-size:12.5px}",
      ".wbm-btn .wb-icon-label-text{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.wbm-btn .wb-icon-label.wb-icon-label-short .wb-icon-label-text{position:static;width:auto;height:auto;margin:0;overflow:visible;clip-path:none;white-space:normal}",
      ".wbm-btn-label{white-space:nowrap}",
      ".wbm-btn{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--wbm-line);background:transparent;color:inherit;border-radius:8px;padding:5px 10px;font-size:12.5px;cursor:pointer}",
      ".wbm-btn:hover{border-color:color-mix(in oklab,var(--wbm-accent) 45%,var(--wbm-line))}",
      ".wbm-btn.primary{background:var(--wbm-accent);border-color:var(--wbm-accent);color:var(--dsw-alias-label-primary-inverted);font-weight:600}",
      ".wbm-btn:disabled{opacity:.5;cursor:default}",
      ".wbm-check{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;cursor:pointer}",
      ".wbm-sumbox{display:flex;gap:10px;flex-wrap:wrap;font-size:11.5px;opacity:.7}",
      ".wbm-list{display:flex;flex-direction:column;gap:8px;min-height:0;overflow:auto;overscroll-behavior:contain;padding:2px}",
      ".wbm-card{border:1px solid var(--wbm-line);border-left-width:3px;border-radius:10px;padding:9px 11px;background:var(--wbm-surface);display:flex;flex-direction:column;gap:4px}",
      ".wbm-card.lv-info{border-left-color:color-mix(in oklab,var(--wbm-accent) 60%,transparent)}",
      ".wbm-card.lv-success{border-left-color:var(--dsw-alias-state-success-primary)}",
      ".wbm-card.lv-warning{border-left-color:var(--dsw-alias-state-warning-primary)}",
      ".wbm-card.lv-error{border-left-color:var(--dsw-alias-state-error-primary)}",
      ".wbm-card.is-unread{box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--wbm-accent) 22%,transparent)}",
      ".wbm-card-top{display:flex;align-items:center;gap:6px;flex-wrap:wrap}",
      ".wbm-title{font-weight:600;font-size:12.8px;min-width:0;overflow-wrap:anywhere}",
      ".wbm-badge{font-size:10.5px;border-radius:999px;padding:1px 7px;border:1px solid var(--wbm-line);opacity:.8}",
      ".wbm-badge.lv-warning{color:var(--dsw-alias-state-warning-primary);border-color:color-mix(in oklab,var(--dsw-alias-state-warning-primary) 45%,transparent)}",
      ".wbm-badge.lv-error{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in oklab,var(--dsw-alias-state-error-primary) 45%,transparent)}",
      ".wbm-badge.lv-success{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in oklab,var(--dsw-alias-state-success-primary) 45%,transparent)}",
      ".wbm-meta{display:flex;gap:8px;flex-wrap:wrap;font-size:11px;opacity:.6}",
      ".wbm-body{font-size:12px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;opacity:.9}",
      ".wbm-ops{display:flex;gap:6px;flex-wrap:wrap}",
      ".wbm-pager{display:flex;align-items:center;gap:8px;justify-content:flex-end;font-size:11.5px}",
      ".wbm-empty{border:1px dashed var(--wbm-line);border-radius:10px;padding:26px 12px;text-align:center;opacity:.6;font-size:12.5px}",
      ".wbm-err{border:1px solid color-mix(in oklab,var(--dsw-alias-state-error-primary) 40%,transparent);border-radius:10px;padding:10px 12px;color:var(--dsw-alias-state-error-primary);font-size:12.5px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}",
      ".wbm-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:820;background:var(--dsw-alias-toast-bg,rgba(20,20,20,.88));color:var(--dsw-alias-toast-label);border-radius:9px;padding:9px 14px;font-size:12.5px;pointer-events:none}",
      ".wbm-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}",
      ".wbm-kpi{border:1px solid var(--wbm-line);border-radius:10px;padding:9px 11px;background:var(--wbm-surface);display:flex;flex-direction:column;gap:2px}",
      ".wbm-kpi b{font-size:19px;font-weight:600}",
      ".wbm-kpi span{font-size:11px;opacity:.65}",
      ".wbm-section{border:1px solid var(--wbm-line);border-radius:10px;padding:10px 12px;background:var(--wbm-surface);display:flex;flex-direction:column;gap:7px}",
      ".wbm-section h3{margin:0;font-size:12.5px;font-weight:600}",
      ".wbm-bars{display:flex;flex-direction:column;gap:5px}",
      ".wbm-bar{display:grid;grid-template-columns:88px 1fr 46px;gap:7px;align-items:center;font-size:11.5px}",
      ".wbm-bar-track{height:7px;border-radius:999px;background:color-mix(in oklab,currentColor 10%,transparent);overflow:hidden}",
      ".wbm-bar-fill{height:100%;border-radius:999px;background:var(--wbm-accent)}",
      ".wbm-bar-fill.lv-warning{background:var(--dsw-alias-state-warning-primary)}",
      ".wbm-bar-fill.lv-error{background:var(--dsw-alias-state-error-primary)}",
      ".wbm-bar-fill.lv-success{background:var(--dsw-alias-state-success-primary)}",
      ".wbm-trend{display:flex;align-items:flex-end;gap:3px;height:64px}",
      ".wbm-trend-col{flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;align-items:center;font-size:9px;opacity:.75}",
      ".wbm-trend-bar{width:100%;min-height:2px;border-radius:3px 3px 0 0;background:color-mix(in oklab,var(--wbm-accent) 65%,transparent)}",
      ".wbm-field{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 0;border-bottom:1px dashed color-mix(in oklab,var(--wbm-line) 70%,transparent)}",
      ".wbm-field:last-child{border-bottom:none}",
      ".wbm-field-main{display:flex;flex-direction:column;gap:2px;min-width:0}",
      ".wbm-field-label{font-size:12.5px;font-weight:500}",
      ".wbm-field-hint{font-size:11px;opacity:.6;line-height:1.45}",
      ".wbm-field-ctl{display:flex;align-items:center;gap:6px}",
      ".wbm-range{width:130px}",
      ".wbm-note{font-size:11.5px;opacity:.62;line-height:1.5}",
      ".wbm-time{width:86px;border:1px solid var(--wbm-line);border-radius:7px;background:transparent;color:inherit;padding:4px 6px;font-size:12px}",
      ".wbm-multis{display:flex;gap:6px;flex-wrap:wrap}",
      // ── 窄屏 v2：结构由 views[].display 变体切换，这里只放像素与排布细节 ──
      ".wbm-shell{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden;gap:0;padding:0}",
      ".wbm-screen{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden}",
      ".wbm-topbar{display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 12px;border-bottom:1px solid var(--wbm-line);background:var(--dsw-alias-bg-layer-1,transparent)}",
      ".wbm-topbar-title{display:flex;align-items:center;gap:8px;min-width:0;font-weight:650;font-size:14px;color:var(--dsw-alias-label-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".wbm-topbar-sub{font-size:11.5px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".wbm-topbar .wbm-btn-quiet{border-color:transparent;padding:5px 7px}",
      ".wbm-btn-quiet{border-color:transparent;color:var(--dsw-alias-label-secondary)}",
      ".wbm-btn-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in oklab,var(--dsw-alias-state-error-primary) 40%,var(--wbm-line))}",
      ".wbm-muted{font-size:11.5px;color:var(--dsw-alias-label-tertiary)}",
      ".wbm-flow{display:flex;flex-direction:column;flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:8px 12px;gap:8px}",
      ".wbm-msg-text{white-space:pre-wrap;overflow-wrap:anywhere;font-size:12.5px;line-height:1.55;color:var(--dsw-alias-label-secondary)}",
      // 展开行数：折叠 2 行，窄档展开 5 行，紧凑档 8 行（只截断视觉，不改结构）。
      ".wbm-msg-text[data-clamp]{display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden}",
      ".wbm-msg-text[data-clamp='2']{-webkit-line-clamp:2}",
      ".wbm-msg-text[data-clamp='5']{-webkit-line-clamp:5}",
      ".wbm-msg-text[data-clamp='8']{-webkit-line-clamp:8}",
      ".wbm-msg-text[data-clamp='99']{-webkit-line-clamp:unset;display:block}",
      ".wbm-notice{font-size:11.5px;color:var(--dsw-alias-label-tertiary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--wbm-line);border-radius:8px;padding:6px 9px}",
      ".wbm-group{border:1px solid var(--wbm-line);border-radius:10px;background:var(--wbm-surface);padding:8px 10px;display:flex;flex-direction:column;gap:6px}",
      ".wbm-group-head{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;cursor:pointer}",
      ".wbm-group-row{display:flex;align-items:baseline;gap:8px;font-size:12px;padding:2px 0;border-top:1px dashed color-mix(in oklab,var(--wbm-line) 70%,transparent);cursor:pointer}",
      ".wbm-group-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbm-group-time{flex:none;font-size:11px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}",
      ".wbm-group-dot{width:5px;height:5px;border-radius:50%;background:transparent;flex:none}",
      ".wbm-group-row.is-unread .wbm-group-dot{background:var(--wbm-accent)}",
      ".wbm-topbar-unread{font-size:11.5px;font-weight:500;color:var(--dsw-alias-label-tertiary);white-space:nowrap}",
      ".wbm-group-row .wbm-msg-title{font-weight:500}",
      ".wbm-msg-title{font-size:12.8px;font-weight:600;min-width:0;overflow-wrap:anywhere;color:var(--dsw-alias-label-primary)}",
      ".wbm-msg-meta{display:flex;gap:8px;flex-wrap:wrap;font-size:11px;color:var(--dsw-alias-label-tertiary)}",
      ".wbm-group-more{font-size:11.5px;color:var(--wbm-accent);cursor:pointer}",
      ".wbm-chip-row{display:flex;gap:6px;flex-wrap:wrap}",
      ".wbm-chip{border:1px solid var(--wbm-line);background:transparent;color:var(--dsw-alias-label-secondary);border-radius:999px;padding:5px 11px;font-size:12px;font-family:inherit;cursor:pointer}",
      ".wbm-chip.is-on{border-color:var(--wbm-accent);color:var(--wbm-accent);background:color-mix(in oklab,var(--wbm-accent) 10%,transparent)}",
      ".wbm-sheet{display:flex;flex-direction:column;gap:12px;padding:2px}",
      ".wbm-sheet-label{font-size:11.5px;color:var(--dsw-alias-label-tertiary)}",
      ".wbm-sheet-foot{display:flex;justify-content:flex-end;gap:8px}",
      ".wbm-reader{display:flex;flex-direction:column;gap:8px;padding:10px 2px 4px}",
      ".wbm-reader-body{white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;line-height:1.65;color:var(--dsw-alias-label-primary)}",
      ".wbm-reader-att{font-size:12px;color:var(--dsw-alias-label-secondary);border-top:1px dashed var(--wbm-line);padding-top:6px}",
      ".wbm-search-pane{display:flex;flex-direction:column;gap:10px;flex:1;min-height:0}",
      ".wbm-search-pane .wbm-input{max-width:none;flex:1}",
      ".wbm-search-hits{display:flex;flex-direction:column;gap:6px;overflow:auto;min-height:0}",
      ".wbm-mid-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:0;flex:1;min-height:0;border-top:1px solid var(--wbm-line)}",
      ".wbm-mid-col{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--wbm-line)}",
      ".wbm-mid-col .wbm-flow{padding:8px 10px}",
      ".wbm-mid-read{display:flex;flex-direction:column;min-height:0;overflow:auto;padding:10px 14px;gap:8px}",
      ".wbm-mid-read-head{display:flex;align-items:center;gap:6px}",
      ".wbm-mid-read-head .wbm-msg-title{flex:1;min-width:0}",
      ".wbm-mid-read-body{min-height:0;overflow:auto}",
      ".wbm-mid-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:0;padding:24px;color:var(--dsw-alias-label-tertiary)}",
      ".wbm-mid-empty-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-secondary)}",
      ".wbm-kpi-grid{display:grid;gap:8px}",
      ".wbm-kpi-2{grid-template-columns:repeat(2,minmax(0,1fr))}",
      ".wbm-kpi-4{grid-template-columns:repeat(4,minmax(0,1fr))}",
      ".wbm-stats{gap:0}",
      ".wbm-stats-flow{display:flex;flex-direction:column;gap:12px;padding:10px 12px 18px;flex:1;min-height:0;overflow:auto}",
      ".wbm-stats .wbmx-sgrid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px}",
      ".wbm-stats .wbmx-scard{min-width:0}",
      ".wbm-stats-head{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--wbm-line);flex-wrap:wrap}",
      ".wbm-stats-head-text{display:flex;flex-direction:column;gap:1px;min-width:0}",
      ".wbm-stats-title{font-weight:650;font-size:14px}",
      ".wbm-seg{display:inline-flex;border:1px solid var(--wbm-line);border-radius:9px;overflow:hidden}",
      ".wbm-seg-btn{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font-family:inherit;font-size:12px;padding:6px 10px;cursor:pointer}",
      ".wbm-seg-btn.is-on{background:var(--wbm-accent);color:var(--dsw-alias-label-primary-inverted)}",
      ".wbm-stats-state{display:flex;flex-direction:column;gap:8px;padding:16px 12px}",
      ".wbm-empty-hint{font-size:11.5px;color:var(--dsw-alias-label-tertiary);line-height:1.5;text-align:center}",
      ".wbm-offline{border:1px dashed var(--dsw-alias-state-warn-primary);border-radius:8px;padding:7px 10px;font-size:11.5px;color:var(--dsw-alias-state-warn-primary)}"
    ].concat(CL.styles).concat(SB.styles).concat(PS.styles).concat([CH.css]).concat(SW.styles).concat(NF.styles).join("");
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

// packages/addons/message/client/views/inbox/store.cjs
var require_store = __commonJS({
  "packages/addons/message/client/views/inbox/store.cjs"(exports2, module2) {
    "use strict";
    var PS = require_panel_host();
    var PAGE_SIZE = 20;
    var byApi = /* @__PURE__ */ new WeakMap();
    var detached = null;
    function unwrap(r) {
      return r && typeof r === "object" && Object.prototype.hasOwnProperty.call(r, "result") ? r.result : r;
    }
    function call(api, name, args) {
      if (!api || typeof api.call !== "function") return Promise.reject(new Error("\u5BBF\u4E3B\u63A5\u53E3\u4E0D\u53EF\u7528"));
      return Promise.resolve(api.call(name, args)).then(function(r) {
        if (r && r.ok === false) throw new Error(r && r.error || "\u8C03\u7528\u5931\u8D25");
        return unwrap(r);
      });
    }
    function emptyData() {
      return { records: [], total: 0, unread: 0, pageNumber: 1, pageSize: PAGE_SIZE };
    }
    function createStore(api) {
      var st = {
        api,
        lang: "zh",
        t: null,
        pageSize: PAGE_SIZE,
        // —— 查询结果 ——
        data: null,
        loading: false,
        loadingMore: false,
        error: "",
        page: 1,
        // —— 筛选 ——
        filters: { unreadOnly: false, level: "", source: "" },
        text: "",
        draft: "",
        // —— 就地展开 / 选择 / 面板 ——
        expanded: {},
        midSel: "",
        selecting: false,
        selected: {},
        notice: null,
        scrollTop: 0,
        panels: PS.createStore(),
        // —— 内部 ——
        seq: 0,
        listeners: [],
        actions: null,
        textTimer: null,
        noticeTimer: null,
        eventTimer: null,
        loadedOnce: false,
        eventOff: null,
        disposed: false
      };
      function emit() {
        st.listeners.slice().forEach(function(fn) {
          try {
            fn(st);
          } catch (e) {
          }
        });
      }
      function fmt(template, vars) {
        return String(template || "").replace(/\{(\w+)\}/g, function(m, key) {
          return vars[key] === void 0 ? m : String(vars[key]);
        });
      }
      function notify(kind, text) {
        st.notice = { kind, text };
        if (st.noticeTimer) clearTimeout(st.noticeTimer);
        st.noticeTimer = setTimeout(function() {
          st.notice = null;
          emit();
        }, 2600);
        emit();
      }
      function records() {
        return st.data && st.data.records || [];
      }
      function patch(ids, next) {
        var map = {};
        ids.forEach(function(id) {
          map[id] = true;
        });
        records().forEach(function(rec) {
          if (!map[rec.id]) return;
          Object.keys(next).forEach(function(key) {
            rec[key] = next[key];
          });
        });
      }
      function setUnread(n) {
        if (typeof n !== "number" || !isFinite(n)) return;
        if (st.data) st.data.unread = n;
      }
      function buildArgs(page) {
        var args = { pageNumber: page, pageSize: st.pageSize };
        if (st.filters.unreadOnly) args.unreadOnly = true;
        if (st.filters.level) args.level = st.filters.level;
        if (st.filters.source) args.source = st.filters.source;
        if (st.text) args.text = st.text;
        return args;
      }
      function load(page, append) {
        var seq = ++st.seq;
        st.loadedOnce = true;
        if (append) st.loadingMore = true;
        else st.loading = true;
        st.error = "";
        emit();
        return call(st.api, "message.list", buildArgs(page)).then(function(body) {
          if (seq !== st.seq || st.disposed) return;
          body = body || {};
          var next = body.records || [];
          var prev = append ? records() : [];
          st.data = {
            records: prev.concat(next),
            total: Number(body.total) || 0,
            unread: Number(body.unread) || 0,
            pageNumber: Number(body.pageNumber) || page,
            pageSize: Number(body.pageSize) || st.pageSize
          };
          st.page = st.data.pageNumber;
          st.loading = false;
          st.loadingMore = false;
          emit();
        }).catch(function(e) {
          if (seq !== st.seq || st.disposed) return;
          st.loading = false;
          st.loadingMore = false;
          st.error = String(e && e.message || e) || (st.t ? st.t.loadFail : "\u52A0\u8F7D\u5931\u8D25");
          emit();
        });
      }
      function mark(ids, read) {
        var list = (ids || []).filter(Boolean);
        if (!list.length) return Promise.resolve(0);
        var action = read ? "message.markRead" : "message.markUnread";
        var t = st.t || {};
        return call(st.api, action, { ids: list }).then(function(body) {
          body = body || {};
          patch(list, read ? { read: true, readAt: body.at || Date.now() } : { read: false, readAt: 0 });
          setUnread(Number(body.unread));
          if (read) notify("ok", fmt(t.marked, { n: Number(body.updated) || list.length }));
          else notify("ok", fmt(t.unreadMarked, { n: Number(body.updated) || list.length }));
          emit();
          return Number(body.updated) || list.length;
        }).catch(function(e) {
          notify("error", String(e && e.message || e) || t.loadFail);
          return 0;
        });
      }
      function remove(ids) {
        var list = (ids || []).filter(Boolean);
        if (!list.length) return Promise.resolve(0);
        var t = st.t || {};
        return call(st.api, "message.delete", { ids: list }).then(function(body) {
          body = body || {};
          var map = {};
          list.forEach(function(id) {
            map[id] = true;
          });
          if (st.data) {
            st.data.records = records().filter(function(rec) {
              return !map[rec.id];
            });
            st.data.total = Math.max(0, (Number(st.data.total) || 0) - list.length);
          }
          list.forEach(function(id) {
            delete st.expanded[id];
            delete st.selected[id];
          });
          setUnread(Number(body.unread));
          notify("ok", fmt(t.deleted, { n: Number(body.deleted) || list.length }));
          if (!records().length && (st.data ? st.data.total : 0) > 0) load(1, false);
          emit();
          return Number(body.deleted) || list.length;
        }).catch(function(e) {
          notify("error", String(e && e.message || e) || t.loadFail);
          return 0;
        });
      }
      function markAll() {
        var t = st.t || {};
        return call(st.api, "message.markRead", { all: true }).then(function(body) {
          body = body || {};
          records().forEach(function(rec) {
            rec.read = true;
            rec.readAt = rec.readAt || body.at || Date.now();
          });
          setUnread(Number(body.unread) || 0);
          notify("ok", fmt(t.marked, { n: Number(body.updated) || 0 }));
          emit();
        }).catch(function(e) {
          notify("error", String(e && e.message || e) || t.loadFail);
        });
      }
      function toggleExpand(rec) {
        if (!rec || !rec.id) return;
        if (st.expanded[rec.id]) {
          delete st.expanded[rec.id];
          emit();
          return;
        }
        st.expanded[rec.id] = true;
        emit();
        if (!rec.read) mark([rec.id], true);
      }
      function selectInline(rec) {
        if (!rec || !rec.id) return;
        st.midSel = rec.id;
        emit();
        if (!rec.read) mark([rec.id], true);
      }
      function setSelecting(on) {
        st.selecting = !!on;
        if (!st.selecting) st.selected = {};
        emit();
      }
      function toggleSelect(id) {
        if (!id) return;
        if (st.selected[id]) delete st.selected[id];
        else st.selected[id] = true;
        if (!Object.keys(st.selected).length) st.selecting = false;
        emit();
      }
      function selectedIds() {
        return Object.keys(st.selected);
      }
      function selectAll() {
        records().forEach(function(rec) {
          st.selected[rec.id] = true;
        });
        if (Object.keys(st.selected).length) st.selecting = true;
        emit();
      }
      function selectRead(unread) {
        var unreadOf = function(rec) {
          return !rec.read;
        };
        records().forEach(function(rec) {
          if (unread ? unreadOf(rec) : !unreadOf(rec)) st.selected[rec.id] = true;
        });
        if (Object.keys(st.selected).length) st.selecting = true;
        emit();
      }
      function setText(next) {
        st.draft = String(next || "");
        if (st.textTimer) clearTimeout(st.textTimer);
        st.textTimer = setTimeout(function() {
          st.textTimer = null;
          var text = st.draft.trim();
          if (text === st.text) return;
          st.text = text;
          load(1, false);
        }, 260);
        emit();
      }
      function setFilter(patchObj) {
        Object.assign(st.filters, patchObj || {});
        st.page = 1;
        load(1, false);
      }
      function refresh() {
        load(1, false);
      }
      function more() {
        var data = st.data || emptyData();
        if (data.records.length >= data.total) return Promise.resolve();
        return load(st.page + 1, true);
      }
      function pushPanel(panel) {
        if (!panel || !panel.id) return;
        st.panels.push(panel);
        emit();
      }
      function rememberScroll(node) {
        if (node && typeof node.scrollTop === "number") st.scrollTop = node.scrollTop;
      }
      function ensure() {
        if (!st.loadedOnce) load(1, false);
      }
      function bindEvents() {
        var api2 = st.api;
        if (!api2 || typeof api2.subscribe !== "function" || st.eventOff) return;
        st.eventOff = api2.subscribe(function(evt) {
          if (!evt || evt.domainId !== "wb-addon-message") return;
          if (evt.action === "message.markRead" || evt.action === "message.markUnread" || evt.action === "message.delete") return;
          if (st.eventTimer) clearTimeout(st.eventTimer);
          st.eventTimer = setTimeout(function() {
            st.eventTimer = null;
            load(1, false);
          }, 400);
        });
      }
      function dispose() {
        st.disposed = true;
        if (st.eventOff) st.eventOff();
        if (st.textTimer) clearTimeout(st.textTimer);
        if (st.noticeTimer) clearTimeout(st.noticeTimer);
        if (st.eventTimer) clearTimeout(st.eventTimer);
      }
      st.actions = {
        load,
        refresh,
        more,
        markRead: function(ids) {
          return mark(ids, true);
        },
        markUnread: function(ids) {
          return mark(ids, false);
        },
        markAll,
        remove,
        toggleExpand,
        selectInline,
        setText,
        setFilter,
        refreshFromEvents: refresh,
        setSelecting,
        toggleSelect,
        selectAll,
        selectRead,
        selectUnread: function() {
          selectRead(true);
        },
        selectedIds,
        pushPanel,
        rememberScroll,
        notify,
        bindEvents,
        dispose,
        ensure
      };
      return st;
    }
    function storeFor(api) {
      if (!api || typeof api !== "object" && typeof api !== "function") {
        if (!detached) detached = createStore(null);
        return detached;
      }
      var st = byApi.get(api);
      if (!st) {
        st = createStore(api);
        byApi.set(api, st);
      }
      return st;
    }
    function subscribe(st, fn) {
      st.listeners.push(fn);
      return function() {
        var i = st.listeners.indexOf(fn);
        if (i >= 0) st.listeners.splice(i, 1);
      };
    }
    function useInbox(props) {
      var React = require("react");
      var h = React.createElement;
      var st = storeFor(props.api);
      var lang = props.lang === "en" ? "en" : "zh";
      st.lang = lang;
      st.t = props.t || st.t || {};
      st.pageSize = Number(props.pageSize) || st.pageSize;
      var tick = React.useState(0)[1];
      React.useEffect(function() {
        return subscribe(st, function() {
          tick(function(n) {
            return n + 1;
          });
        });
      }, [st]);
      React.useEffect(function() {
        st.actions.bindEvents();
        st.actions.ensure();
      }, [st]);
      var data = st.data || emptyData();
      var list = data.records || [];
      return {
        h,
        React,
        api: props.api,
        lang,
        t: st.t,
        Icon: props.Icon || null,
        st,
        panels: st.panels,
        actions: st.actions,
        records: list,
        total: data.total,
        unread: data.unread,
        loading: st.loading && !list.length,
        busy: st.loading,
        loadingMore: st.loadingMore,
        error: st.error,
        hasMore: list.length < data.total,
        expanded: st.expanded,
        midSel: st.midSel,
        selecting: st.selecting,
        selected: st.selected,
        filters: st.filters,
        draft: st.draft,
        notice: st.notice
      };
    }
    module2.exports = {
      createStore,
      storeFor,
      subscribe,
      useInbox,
      unwrap
    };
  }
});

// packages/addons/message/client/views/inbox/format.cjs
var require_format = __commonJS({
  "packages/addons/message/client/views/inbox/format.cjs"(exports2, module2) {
    "use strict";
    var LONG_CHARS = 240;
    var LONG_LINES = 6;
    var LONG_CHARS = 240;
    var LONG_LINES = 6;
    function fmt(template, vars) {
      return String(template || "").replace(/\{(\w+)\}/g, function(m, key) {
        return vars[key] === void 0 ? m : String(vars[key]);
      });
    }
    function timeText(ts, lang) {
      if (!ts) return "";
      try {
        return new Date(ts).toLocaleString(lang === "en" ? "en-US" : "zh-CN", { hour12: false });
      } catch (e) {
        return String(ts);
      }
    }
    function levelOf(rec) {
      return rec && rec.level ? rec.level : "info";
    }
    function levelLabel(t, rec) {
      var level = levelOf(rec);
      return t.level && t.level[level] || level;
    }
    function metaOf(rec) {
      if (!rec || !rec.meta) return null;
      if (typeof rec.meta === "object") return rec.meta;
      try {
        return JSON.parse(rec.meta);
      } catch (e) {
        return null;
      }
    }
    function attachmentsOf(rec) {
      var meta = metaOf(rec);
      return meta && Array.isArray(meta.attachments) ? meta.attachments : [];
    }
    function isLong(rec) {
      var body = String(rec && rec.body || "");
      if (body.length > LONG_CHARS) return true;
      if (body.split("\n").length > LONG_LINES) return true;
      return attachmentsOf(rec).length > 0;
    }
    function sourceLabel(t, rec) {
      return rec && rec.source || t.noSource;
    }
    module2.exports = {
      fmt,
      timeText,
      levelOf,
      levelLabel,
      metaOf,
      attachmentsOf,
      sourceLabel,
      LONG_CHARS,
      LONG_LINES,
      isLong
    };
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

// packages/addons/message/client/views/inbox/panels.cjs
var require_panels = __commonJS({
  "packages/addons/message/client/views/inbox/panels.cjs"(exports2, module2) {
    "use strict";
    var createButton = require_button();
    var SW = require_switch();
    var icons = require_icons2();
    var format = require_format();
    var Btn2 = createButton({ prefix: "wbm", Icon: icons.Icon });
    var fmt = format.fmt;
    var timeText = format.timeText;
    var levelLabel = format.levelLabel;
    var sourceLabel = format.sourceLabel;
    var attachmentsOf = format.attachmentsOf;
    function FilterSheet(props) {
      var React = props.React;
      var m = props.m;
      var t = m.t;
      var h = m.h;
      var draftState = React.useState(Object.assign({}, m.st.filters));
      var draft = draftState[0];
      var setDraft = draftState[1];
      function chip(value, label, active, onPick) {
        return h("button", {
          key: value || "all",
          type: "button",
          className: "wbm-chip",
          "data-on": active ? "1" : "0",
          onClick: onPick
        }, label);
      }
      var levels = [["", t.levelAll]];
      Object.keys(t.level || {}).forEach(function(name) {
        levels.push([name, t.level[name]]);
      });
      var sources = [];
      m.records.forEach(function(rec) {
        if (rec.source && sources.indexOf(rec.source) < 0) sources.push(rec.source);
      });
      return h("div", { className: "wbm-sheet" }, [
        h(SW.Switch, {
          key: "unread",
          h,
          checked: !!draft.unreadOnly,
          label: t.filterUnread,
          onChange: function(next) {
            setDraft(Object.assign({}, draft, { unreadOnly: next }));
          }
        }),
        h("div", { className: "wbm-sheet-label", key: "lv" }, t.filterLevel),
        h("div", { className: "wbm-chips", key: "levels" }, levels.map(function(pair) {
          return chip(pair[0], pair[1], (draft.level || "") === pair[0], function() {
            setDraft(Object.assign({}, draft, { level: pair[0] }));
          });
        })),
        sources.length ? h("div", { className: "wbm-sheet-label", key: "sr" }, t.filterSource) : null,
        sources.length ? h(
          "div",
          { className: "wbm-chips", key: "sources" },
          [chip("", t.sourceAll, !draft.source, function() {
            setDraft(Object.assign({}, draft, { source: "" }));
          })].concat(
            sources.map(function(name) {
              return chip(name, name, draft.source === name, function() {
                setDraft(Object.assign({}, draft, { source: name }));
              });
            })
          )
        ) : null,
        h("div", { className: "wbm-sheet-actions", key: "act" }, [
          h(Btn2, {
            key: "reset",
            className: "wbm-btn-quiet",
            onClick: function() {
              setDraft({ unreadOnly: false, level: "", source: "" });
              m.actions.setFilter({ unreadOnly: false, level: "", source: "" });
            }
          }, t.reset),
          h(Btn2, {
            key: "apply",
            kind: "primary",
            onClick: function() {
              m.actions.setFilter(draft);
              props.close();
            }
          }, t.apply)
        ])
      ]);
    }
    function SearchPane(props) {
      var React = props.React;
      var m = props.m;
      var t = m.t;
      var h = m.h;
      var textState = React.useState("");
      var text = textState[0];
      var setText = textState[1];
      var resultState = React.useState({ loading: false, error: "", records: [] });
      var result = resultState[0];
      var setResult = resultState[1];
      var timer = React.useRef ? React.useRef(null) : { current: null };
      function run(value) {
        var query = String(value || "").trim();
        if (!query) {
          setResult({ loading: false, error: "", records: [] });
          return;
        }
        setResult({ loading: true, error: "", records: result.records });
        Promise.resolve(m.api.call("message.list", { text: query, pageNumber: 1, pageSize: 30 })).then(function(r) {
          var body = r && r.result !== void 0 ? r.result : r;
          setResult({ loading: false, error: "", records: body && body.records || [] });
        }).catch(function(e) {
          setResult({ loading: false, error: String(e && e.message || e) || t.loadFail, records: [] });
        });
      }
      function onInput(event) {
        var value = event.target.value;
        setText(value);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(function() {
          run(value);
        }, 260);
      }
      var rows = result.records.map(function(rec) {
        var expanded = !!m.st.expanded[rec.id];
        return h("div", { className: "wbm-hit", key: rec.id }, [
          h("div", { className: "wbm-hit-top", key: "top" }, [
            h("span", { className: "wbm-group-dot", "aria-hidden": "true" }),
            h("span", { className: "wbm-hit-title" }, rec.title),
            h("span", { className: "wbm-hit-time" }, timeText(rec.createdAt, m.lang))
          ]),
          h("div", { className: "wbm-hit-body", key: "b" }, [
            h("div", {
              className: "wbm-msg-text",
              key: "text",
              "data-expanded": expanded ? "1" : "0",
              "data-clamp": expanded ? "8" : "2"
            }, rec.body || t.bodyEmpty),
            h(Btn2, {
              key: "toggle",
              className: "wbm-btn-quiet",
              onClick: function() {
                m.actions.toggleExpand(rec);
              }
            }, expanded ? t.collapse : t.expand)
          ])
        ]);
      });
      return h("div", { className: "wbm-search" }, [
        h("input", {
          key: "input",
          className: "wbm-input",
          type: "search",
          value: text,
          placeholder: t.searchHint,
          "aria-label": t.searchTitle,
          autoFocus: true,
          onChange: onInput,
          onKeyDown: function(event) {
            if (event.key !== "Enter") return;
            event.preventDefault();
            if (timer.current) clearTimeout(timer.current);
            run(text);
          }
        }),
        h(
          "div",
          { className: "wbm-search-meta", key: "meta" },
          result.loading ? t.loading : text.trim() ? fmt(t.total, { n: result.records.length }) : t.searchHint
        ),
        result.error ? h("div", { className: "wbm-notice", key: "err", "data-kind": "error", role: "alert" }, result.error) : null,
        rows.length ? h("div", { className: "wbm-hits", key: "hits" }, rows) : null,
        text.trim() && !result.loading && !result.error && !rows.length ? h("div", { className: "wbm-empty-hint", key: "none" }, t.noMatch) : null
      ]);
    }
    function ReaderPane(props) {
      var m = props.m;
      var rec = props.rec;
      var h = m.h;
      var t = m.t;
      var attachments = attachmentsOf(rec);
      return h("div", { className: "wbm-reader" }, [
        h("div", { className: "wbm-reader-meta", key: "meta" }, [
          h("span", { key: "src" }, sourceLabel(t, rec)),
          h("span", { key: "time" }, timeText(rec.createdAt, m.lang)),
          h("span", { key: "lv" }, levelLabel(t, rec))
        ]),
        h("div", { className: "wbm-reader-body", key: "body" }, rec.body || t.bodyEmpty),
        attachments.length ? h("div", { className: "wbm-reader-attach", key: "att" }, attachments.map(function(item, index) {
          var label = typeof item === "string" ? item : item && (item.name || item.title || item.url) || String(index + 1);
          return h("div", { className: "wbm-attach-row", key: index }, [
            h(icons.Icon, { name: "inbox", size: 14, key: "i" }),
            h("span", { key: "n" }, label)
          ]);
        })) : null
      ]);
    }
    function ConfirmDelete(props) {
      var m = props.m;
      var h = m.h;
      var t = m.t;
      var ids = props.ids;
      return h("div", { className: "wbm-sheet" }, [
        h("div", { className: "wbm-confirm-text", key: "text" }, fmt(t.deleteConfirm, { n: ids.length })),
        h("div", { className: "wbm-note", key: "note" }, t.deleteNote),
        h("div", { className: "wbm-sheet-actions", key: "act" }, [
          h(Btn2, { key: "cancel", className: "wbm-btn-quiet", onClick: props.close }, t.cancel),
          h(Btn2, {
            key: "ok",
            className: "wbm-btn-danger",
            kind: "primary",
            onClick: function() {
              props.close();
              m.actions.remove(ids).then(function() {
                m.actions.setSelecting(false);
              });
            }
          }, t.confirmDelete)
        ])
      ]);
    }
    function openPanel(m, panel) {
      m.actions.pushPanel(panel);
    }
    function openFilters(m) {
      openPanel(m, {
        id: "wb-message-filters",
        kind: "bottom",
        title: m.t.filterTitle,
        subtitle: m.t.filterHint,
        dismissible: true,
        render: function(p) {
          return m.h(FilterSheet, { m, React: m.React, close: p.close });
        }
      });
    }
    function openSearch(m) {
      openPanel(m, {
        id: "wb-message-search",
        kind: "full",
        title: m.t.searchTitle,
        back: true,
        dismissible: true,
        render: function() {
          return m.h(SearchPane, { m, React: m.React });
        }
      });
    }
    function openReader(m, rec) {
      if (!rec) return;
      if (!rec.read) m.actions.markRead([rec.id]);
      openPanel(m, {
        id: "wb-message-reader-" + rec.id,
        kind: "full",
        title: rec.title,
        subtitle: sourceLabel(m.t, rec) + " \xB7 " + timeText(rec.createdAt, m.lang),
        back: true,
        dismissible: true,
        render: function() {
          return m.h(ReaderPane, { m, rec });
        },
        footer: function(p) {
          return m.h("div", { className: "wbm-reader-foot" }, [
            m.h(Btn2, {
              key: "unread",
              className: "wbm-btn-quiet",
              onClick: function() {
                m.actions.markUnread([rec.id]);
                p.close();
              }
            }, m.t.readerUnread),
            m.h(Btn2, {
              key: "delete",
              className: "wbm-btn-danger",
              onClick: function() {
                openDelete(m, [rec.id]);
              }
            }, m.t.delete)
          ]);
        }
      });
    }
    function openDelete(m, ids) {
      if (!ids.length) return;
      openPanel(m, {
        id: "wb-message-delete",
        kind: "bottom",
        title: m.t.deleteTitle,
        dismissible: true,
        render: function(p) {
          return m.h(ConfirmDelete, { m, ids, close: p.close });
        }
      });
    }
    module2.exports = {
      FilterSheet,
      SearchPane,
      ReaderPane,
      ConfirmDelete,
      openPanel,
      openFilters,
      openSearch,
      openReader,
      openDelete
    };
  }
});

// packages/addons/message/client/views/inbox/cards.cjs
var require_cards = __commonJS({
  "packages/addons/message/client/views/inbox/cards.cjs"(exports2, module2) {
    "use strict";
    var CL = require_card_list();
    var createButton = require_button();
    var icons = require_icons2();
    var format = require_format();
    var panels = require_panels();
    var Btn2 = createButton({ prefix: "wbm", Icon: icons.Icon });
    var fmt = format.fmt;
    var timeText = format.timeText;
    var levelOf = format.levelOf;
    var levelLabel = format.levelLabel;
    var sourceLabel = format.sourceLabel;
    var attachmentsOf = format.attachmentsOf;
    var isLong = format.isLong;
    var openReader = panels.openReader;
    var openDelete = panels.openDelete;
    var openPanel = panels.openPanel;
    function msgCard2(m, rec, opts) {
      var h = m.h;
      var t = m.t;
      var st = m.st;
      var options = opts || {};
      var expanded = !!st.expanded[rec.id];
      var selected = !!st.selected[rec.id];
      var unread = !rec.read;
      var actions = [];
      if (!m.selecting && !options.onRowClick) {
        actions.push(h(Btn2, {
          key: "expand",
          className: "wbm-btn-quiet",
          onClick: function(event) {
            event.stopPropagation();
            m.actions.toggleExpand(rec);
          }
        }, expanded ? t.collapse : t.expand));
        if (isLong(rec)) {
          actions.push(h(Btn2, {
            key: "full",
            icon: "search",
            className: "wbm-btn-quiet",
            onClick: function(event) {
              event.stopPropagation();
              openReader(m, rec);
            }
          }, t.readFull));
        }
        if (!unread) {
          actions.push(h(Btn2, {
            key: "unread",
            className: "wbm-btn-quiet",
            onClick: function(event) {
              event.stopPropagation();
              m.actions.markUnread([rec.id]);
            }
          }, t.readerUnread));
        }
        actions.push(h(Btn2, {
          key: "delete",
          className: "wbm-btn-quiet wbm-btn-danger",
          onClick: function(event) {
            event.stopPropagation();
            openDelete(m, [rec.id]);
          }
        }, t.delete));
      }
      var badges = [{ text: levelLabel(t, rec), tone: levelOf(rec) === "error" ? "danger" : levelOf(rec) === "warning" ? "warn" : levelOf(rec) === "success" ? "ok" : "neutral" }];
      if (m.selecting) badges.push({ text: selected ? "\u2713" : "\u25CB", tone: selected ? "ok" : "neutral" });
      var bodyText = rec.body || t.bodyEmpty;
      var body = h("div", { className: "wbm-msg-body" }, [
        h("div", {
          key: "text",
          className: "wbm-msg-text",
          "data-expanded": expanded ? "1" : "0",
          "data-clamp": expanded ? String(options.clamp || 5) : "2"
        }, bodyText),
        expanded && isLong(rec) ? h("div", { className: "wbm-msg-more", key: "more" }, t.expandHint) : null
      ]);
      return h(CL.Card, {
        key: rec.id,
        h,
        className: "wbm-msg lv-" + levelOf(rec) + (unread ? " is-unread" : "") + (expanded ? " is-expanded" : "") + (selected ? " is-selected" : ""),
        dot: unread ? levelOf(rec) === "error" ? "danger" : levelOf(rec) === "warning" ? "warn" : "accent" : null,
        title: h("span", { className: "wbm-msg-title" }, rec.title),
        meta: [
          sourceLabel(t, rec),
          timeText(rec.createdAt, m.lang),
          attachmentsOf(rec).length ? attachmentsOf(rec).length + " \u4E2A\u9644\u4EF6" : ""
        ].filter(Boolean),
        badges,
        body,
        actions: actions.length ? actions : null,
        active: selected,
        onClick: function(event) {
          if (m.selecting) {
            event.preventDefault();
            m.actions.toggleSelect(rec.id);
            return;
          }
          if (options.onRowClick) options.onRowClick(rec);
          else m.actions.toggleExpand(rec);
        }
      });
    }
    function groupCard(m, group, opts) {
      var h = m.h;
      var t = m.t;
      var cap = opts && opts.cap || 3;
      var items = group.items;
      var shown = items.slice(0, cap);
      var unread = items.filter(function(rec) {
        return !rec.read;
      }).length;
      return h(CL.Card, {
        key: "group:" + group.key,
        h,
        className: "wbm-group-card" + (unread ? " is-unread" : ""),
        dot: unread ? "accent" : null,
        title: h("span", { className: "wbm-msg-title" }, fmt(t.groupTitle, { n: items.length })),
        meta: [group.source || t.noSource, unread ? fmt(t.unreadCount, { n: unread }) : t.allRead],
        body: h("div", { className: "wbm-group" }, shown.map(function(rec) {
          return h("div", { className: "wbm-group-row" + (rec.read ? "" : " is-unread"), key: rec.id }, [
            h("span", { className: "wbm-group-dot", key: "d", "aria-hidden": "true" }),
            h("span", { className: "wbm-group-title", key: "t" }, rec.title),
            h("span", { className: "wbm-group-time", key: "m" }, timeText(rec.createdAt, m.lang))
          ]);
        }).concat(items.length > shown.length ? [h("div", { className: "wbm-group-more", key: "more" }, fmt(t.moreCount, { n: items.length - shown.length }))] : [])),
        actions: [h(Btn2, {
          key: "all",
          className: "wbm-btn-quiet",
          onClick: function(event) {
            event.stopPropagation();
            openGroup(m, group);
          }
        }, fmt(t.groupAll, { n: items.length }))],
        onClick: function() {
          openGroup(m, group);
        }
      });
    }
    function rowsOf(m, opts) {
      var options = opts || {};
      var list = m.records.slice();
      if (!options.group) {
        return list.map(function(rec) {
          return { kind: "msg", key: rec.id, rec };
        });
      }
      var rows = [];
      var i = 0;
      while (i < list.length) {
        var source = list[i].source || "";
        var j = i + 1;
        while (j < list.length && (list[j].source || "") === source) j += 1;
        var run = list.slice(i, j);
        if (source && run.length >= 3) rows.push({ kind: "group", key: "group:" + source, source, items: run });
        else run.forEach(function(rec) {
          rows.push({ kind: "msg", key: rec.id, rec });
        });
        i = j;
      }
      return rows;
    }
    function GroupPane(props) {
      var m = props.m;
      var h = m.h;
      var t = m.t;
      return h("div", { className: "wbm-group-pane" }, props.items.map(function(rec) {
        return msgCard2(m, rec, { clamp: 8 });
      }).concat([h("div", { className: "wbm-note", key: "note" }, t.expandHint)]));
    }
    function openGroup(m, group) {
      openPanel(m, {
        id: "wb-message-group-" + group.key,
        kind: "full",
        title: m.t.groupDetail,
        subtitle: group.source || m.t.noSource,
        back: true,
        dismissible: true,
        render: function() {
          return m.h(GroupPane, { m, items: group.items });
        }
      });
    }
    module2.exports = {
      msgCard: msgCard2,
      groupCard,
      rowsOf,
      GroupPane
    };
  }
});

// packages/addons/message/client/views/inbox/bars.cjs
var require_bars = __commonJS({
  "packages/addons/message/client/views/inbox/bars.cjs"(exports2, module2) {
    "use strict";
    var SB = require_sticky_bar();
    var createButton = require_button();
    var icons = require_icons2();
    var format = require_format();
    var panels = require_panels();
    var Btn2 = createButton({ prefix: "wbm", Icon: icons.Icon });
    var fmt = format.fmt;
    var openFilters = panels.openFilters;
    var openSearch = panels.openSearch;
    var openDelete = panels.openDelete;
    function iconBtn(m, name, label, onClick, extra) {
      return m.h(Btn2, Object.assign({
        icon: name,
        iconOnly: true,
        className: "wbm-icon-btn",
        "aria-label": label,
        title: label,
        onClick
      }, extra || {}));
    }
    function topBar(m, opts) {
      var h = m.h;
      var t = m.t;
      var options = opts || {};
      var unread = h("span", { className: "wbm-topbar-unread", key: "unread" }, fmt(t.unreadCount, { n: m.unread }));
      if (m.selecting) {
        return h("header", { className: "wbm-topbar", key: "top" }, [
          h(
            "div",
            { className: "wbm-topbar-title", key: "title" },
            h("span", { className: "wbm-topbar-name" }, fmt(t.selectedCount, { n: Object.keys(m.selected).length }))
          ),
          h("div", { className: "wbm-topbar-ops", key: "ops" }, [
            h(Btn2, { key: "all", className: "wbm-btn-quiet", onClick: function() {
              m.actions.selectAll();
            } }, t.selectAll),
            h(Btn2, { key: "none", className: "wbm-btn-quiet", onClick: function() {
              m.actions.setSelecting(false);
            } }, t.selectNone)
          ])
        ]);
      }
      var ops = [];
      if (options.sourceButton) {
        ops.push(h(Btn2, {
          key: "source",
          icon: "inbox",
          className: "wbm-source-btn",
          "data-on": m.filters.source ? "1" : "0",
          onClick: function() {
            openFilters(m);
          }
        }, m.filters.source || t.sourceAll));
      }
      ops.push(iconBtn(m, "list", t.select, function() {
        m.actions.setSelecting(true);
      }, { "data-wb-select-toggle": "1" }));
      ops.push(iconBtn(m, "search", t.search, function() {
        openSearch(m);
      }));
      ops.push(iconBtn(m, "bell", t.filters, function() {
        openFilters(m);
      }, { "data-on": m.filters.level || m.filters.unreadOnly ? "1" : "0" }));
      return h("header", { className: "wbm-topbar", key: "top" }, [
        h("div", { className: "wbm-topbar-title", key: "title" }, [
          h("span", { className: "wbm-topbar-name", key: "name" }, t.inboxTitle),
          unread
        ]),
        h("div", { className: "wbm-topbar-ops", key: "ops" }, ops)
      ]);
    }
    function noticeBar(m) {
      var h = m.h;
      if (!m.notice) return null;
      return h("div", {
        className: "wbm-notice",
        key: "notice",
        "data-kind": m.notice.kind || "ok",
        role: m.notice.kind === "error" ? "alert" : "status"
      }, m.notice.text);
    }
    function selectionBar(m, opts) {
      var h = m.h;
      var t = m.t;
      var options = opts || {};
      var ids = Object.keys(m.selected);
      return h(SB.StickyBar, {
        key: "bar",
        h,
        React: m.React,
        flow: options.flow || "fixed",
        tone: "accent",
        label: fmt(t.selectedCount, { n: ids.length }),
        note: fmt(t.selectedCount, { n: ids.length }),
        maxVisible: 4,
        actions: [
          {
            key: "read",
            label: t.read,
            disabled: !ids.length,
            onClick: function() {
              m.actions.markRead(ids.slice()).then(function() {
                m.actions.setSelecting(false);
              });
            }
          },
          {
            key: "unread",
            label: t.unread,
            disabled: !ids.length,
            onClick: function() {
              m.actions.markUnread(ids.slice()).then(function() {
                m.actions.setSelecting(false);
              });
            }
          },
          {
            key: "delete",
            label: t.delete,
            tone: "danger",
            disabled: !ids.length,
            onClick: function() {
              openDelete(m, ids.slice());
            }
          },
          {
            key: "cancel",
            label: t.cancel,
            onClick: function() {
              m.actions.setSelecting(false);
            }
          }
        ]
      });
    }
    function readAllBar(m, opts) {
      var h = m.h;
      var t = m.t;
      var options = opts || {};
      return h(SB.StickyBar, {
        key: "bar",
        h,
        React: m.React,
        flow: options.flow || "fixed",
        tone: "accent",
        note: fmt(t.unreadCount, { n: m.unread }),
        actions: [{
          key: "readAll",
          label: t.markAll,
          primary: true,
          disabled: !m.unread,
          onClick: function() {
            m.actions.markAll();
          }
        }]
      });
    }
    module2.exports = {
      Btn: Btn2,
      iconBtn,
      topBar,
      noticeBar,
      selectionBar,
      readAllBar
    };
  }
});

// packages/addons/message/client/views/inbox/parts.cjs
var require_parts = __commonJS({
  "packages/addons/message/client/views/inbox/parts.cjs"(exports2, module2) {
    "use strict";
    var CL = require_card_list();
    var SB = require_sticky_bar();
    var format = require_format();
    var panels = require_panels();
    var cards = require_cards();
    var bars = require_bars();
    var rowsOf = cards.rowsOf;
    var msgCard2 = cards.msgCard;
    var groupCard = cards.groupCard;
    var noticeBar = bars.noticeBar;
    function listFlow(m, opts) {
      var h = m.h;
      var t = m.t;
      var options = opts || {};
      var rows = rowsOf(m, options);
      var table = {};
      rows.forEach(function(row) {
        table[row.key] = row;
      });
      return h("div", {
        className: "wbm-flow",
        key: "flow",
        // 窄档底条是 fixed 的：给滚动区留出与底条等高的空隙，否则最后一张卡会被压在底条下面。
        style: options.reserveBar ? { paddingBottom: SB.spacerStyle() } : void 0,
        onScroll: function(event) {
          if (options.onScroll) options.onScroll(event);
          else m.actions.rememberScroll(event.currentTarget);
        },
        ref: options.scrollRef
      }, [
        noticeBar(m),
        h(CL.CardList, {
          key: "list",
          h,
          React: m.React,
          items: rows,
          keyOf: function(row) {
            return row.key;
          },
          loading: m.loading,
          error: m.error,
          errorText: m.error,
          onRetry: function() {
            m.actions.refresh();
          },
          retryLabel: t.retry,
          empty: [t.empty, h("div", { className: "wbm-empty-hint", key: "h" }, t.emptyHint)],
          hasMore: m.hasMore,
          onLoadMore: function() {
            m.actions.more();
          },
          moreLabel: m.loadingMore ? t.loading : t.more,
          endLabel: m.records.length ? t.noMore : "",
          skeletonCount: 3,
          renderItem: function(row) {
            if (!table[row.key]) return null;
            return row.kind === "group" ? groupCard(m, row, options) : msgCard2(m, row.rec, options);
          },
          onItemClick: null,
          onItemLongPress: options.selectable === false ? null : function(row) {
            if (!row || row.kind !== "msg") return;
            if (!m.selecting) m.actions.setSelecting(true);
            m.actions.toggleSelect(row.rec.id);
          }
        })
      ]);
    }
    module2.exports = {
      Btn: bars.Btn,
      LONG_CHARS: format.LONG_CHARS,
      isLong: format.isLong,
      fmt: format.fmt,
      timeText: format.timeText,
      sourceLabel: format.sourceLabel,
      attachmentsOf: format.attachmentsOf,
      topBar: bars.topBar,
      msgCard: cards.msgCard,
      groupCard: cards.groupCard,
      rowsOf: cards.rowsOf,
      listFlow,
      noticeBar: bars.noticeBar,
      selectionBar: bars.selectionBar,
      readAllBar: bars.readAllBar,
      openFilters: panels.openFilters,
      openSearch: panels.openSearch,
      openReader: panels.openReader,
      openDelete: panels.openDelete
    };
  }
});

// packages/addons/message/client/views/inbox.cjs
var require_inbox = __commonJS({
  "packages/addons/message/client/views/inbox.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var PS = require_panel_host();
    var SW = require_switch();
    var DS = require_dropdown_select();
    var Store = require_store();
    var P = require_parts();
    module2.exports = function InboxWide(props) {
      var m = Store.useInbox(props);
      var t = m.t;
      var pages = Math.max(1, Math.ceil((m.total || 0) / (m.st.pageSize || 20)));
      var levels = [["", t.levelAll]];
      Object.keys(t.level || {}).forEach(function(name) {
        levels.push([name, t.level[name]]);
      });
      var toolbar = h("div", { className: "wbm-toolbar wbm-toolbar-inbox", key: "toolbar" }, [
        h(SW.Switch, {
          key: "unread",
          h,
          checked: !!m.filters.unreadOnly,
          label: t.unreadOnly,
          onChange: function(next) {
            m.actions.setFilter({ unreadOnly: next });
          }
        }),
        h(DS.Select, {
          key: "level",
          className: "wbm-select",
          value: m.filters.level || "",
          "aria-label": t.filterLevel,
          onChange: function(event) {
            m.actions.setFilter({ level: event.target.value });
          }
        }, levels.map(function(pair) {
          return h("option", { key: pair[0] || "all", value: pair[0] }, pair[1]);
        })),
        h("input", {
          key: "search",
          className: "wbm-input",
          type: "search",
          value: m.st.draft,
          placeholder: t.searchPlaceholder,
          "aria-label": t.search,
          onChange: function(event) {
            m.actions.setText(event.target.value);
          }
        }),
        h("span", { className: "wbm-sumbox", key: "sum" }, t.unreadCount.replace("{n}", String(m.unread)) + " \xB7 " + t.total.replace("{n}", String(m.total))),
        h("span", { className: "wbm-grow", key: "grow" }),
        m.selecting ? h(P.Btn, { key: "selnone", onClick: function() {
          m.actions.setSelecting(false);
        } }, t.selectNone) : h(P.Btn, { key: "sel", onClick: function() {
          m.actions.setSelecting(true);
        } }, t.select),
        h(P.Btn, {
          key: "readall",
          kind: "primary",
          disabled: !m.unread,
          onClick: function() {
            m.actions.markAll();
          }
        }, t.markAll),
        h(P.Btn, { key: "refresh", icon: "refresh", onClick: function() {
          m.actions.refresh();
        } }, t.retry)
      ]);
      var selection = m.selecting ? h("div", { className: "wbm-toolbar wbm-selectbar", key: "selbar" }, [
        h("span", { className: "wbm-sumbox", key: "n" }, P.fmt(t.selectedCount, { n: Object.keys(m.selected).length })),
        h("span", { className: "wbm-grow", key: "g" }),
        h(P.Btn, { key: "all", onClick: function() {
          m.actions.selectAll();
        } }, t.selectAll),
        h(P.Btn, { key: "read", onClick: function() {
          m.actions.markRead(m.actions.selectedIds());
        } }, t.read),
        h(P.Btn, { key: "unread", onClick: function() {
          m.actions.markUnread(m.actions.selectedIds());
        } }, t.unread),
        h(P.Btn, {
          key: "del",
          className: "wbm-btn-danger",
          onClick: function() {
            P.openDelete(m, m.actions.selectedIds());
          }
        }, t.delete)
      ]) : null;
      var pager = h("div", { className: "wbm-pager", key: "pager" }, [
        h(P.Btn, {
          key: "prev",
          disabled: m.st.page <= 1,
          onClick: function() {
            m.actions.load(m.st.page - 1, false);
          }
        }, t.prev),
        h("span", { className: "wbm-pageinfo", key: "info" }, t.pageInfo.replace("{page}", String(m.st.page)).replace("{pages}", String(pages))),
        h(P.Btn, {
          key: "next",
          disabled: m.st.page >= pages,
          onClick: function() {
            m.actions.load(m.st.page + 1, false);
          }
        }, t.next)
      ]);
      return h(
        "div",
        { className: "wbm-root wbm-shell wbm-shell-wide", "data-wb-layout": "wide", "data-wb-view": "inbox" },
        h(
          PS.PanelHost,
          { h, React, store: m.panels },
          h("div", { className: "wbm-screen", key: "screen" }, [
            toolbar,
            selection,
            P.listFlow(m, { group: false, clamp: 99, selectable: false }),
            pager
          ])
        )
      );
    };
  }
});

// packages/addons/message/client/views/inbox/mid.cjs
var require_mid = __commonJS({
  "packages/addons/message/client/views/inbox/mid.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var PS = require_panel_host();
    var Store = require_store();
    var P = require_parts();
    module2.exports = function InboxMid(props) {
      var m = Store.useInbox(props);
      var current = null;
      for (var i = 0; i < m.records.length; i += 1) {
        if (m.records[i].id === m.midSel) current = m.records[i];
      }
      var reader = current ? h("div", { className: "wbm-mid-read", key: "read" }, [
        h("div", { className: "wbm-mid-read-head", key: "head" }, [
          h("span", { className: "wbm-msg-title", key: "t" }, current.title),
          h(P.Btn, {
            key: "unread",
            className: "wbm-btn-quiet",
            onClick: function() {
              m.actions.markUnread([current.id]);
            }
          }, m.t.readerUnread),
          h(P.Btn, {
            key: "del",
            className: "wbm-btn-quiet wbm-btn-danger",
            onClick: function() {
              P.openDelete(m, [current.id]);
            }
          }, m.t.delete)
        ]),
        h(
          "div",
          { className: "wbm-mid-read-body", key: "body" },
          h(P.ReaderPane, { m, rec: current })
        )
      ]) : h("div", { className: "wbm-mid-empty", key: "read" }, [
        h("div", { className: "wbm-mid-empty-title", key: "t" }, m.t.readerTitle),
        h("div", { className: "wbm-empty-hint", key: "h" }, m.t.expandHint)
      ]);
      return h(
        "div",
        { className: "wbm-root wbm-shell wbm-shell-mid", "data-wb-layout": "mid", "data-wb-view": "inbox" },
        h(
          PS.PanelHost,
          { h, React, store: m.panels },
          h("div", { className: "wbm-screen", key: "screen" }, [
            P.topBar(m, { sourceButton: true }),
            h("div", { className: "wbm-mid-grid", key: "grid" }, [
              h("div", { className: "wbm-mid-col", key: "list" }, [
                P.listFlow(m, {
                  group: false,
                  clamp: 2,
                  selectable: true,
                  onRowClick: function(rec) {
                    m.actions.selectInline(rec);
                  }
                }),
                m.selecting ? P.selectionBar(m, { flow: "inline" }) : null
              ]),
              reader
            ])
          ])
        )
      );
    };
  }
});

// packages/addons/message/client/views/inbox/compact.cjs
var require_compact = __commonJS({
  "packages/addons/message/client/views/inbox/compact.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var PS = require_panel_host();
    var Store = require_store();
    var P = require_parts();
    module2.exports = function InboxCompact(props) {
      var m = Store.useInbox(props);
      return h(
        "div",
        { className: "wbm-root wbm-shell wbm-shell-compact", "data-wb-layout": "compact", "data-wb-view": "inbox" },
        h(
          PS.PanelHost,
          { h, React, store: m.panels },
          h("div", { className: "wbm-screen", key: "screen" }, [
            P.topBar(m, { sourceButton: true }),
            P.listFlow(m, { group: true, cap: 4, clamp: 8, selectable: true, reserveBar: m.selecting }),
            m.selecting ? P.selectionBar(m) : null
          ])
        )
      );
    };
  }
});

// packages/addons/message/client/views/inbox/narrow.cjs
var require_narrow = __commonJS({
  "packages/addons/message/client/views/inbox/narrow.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var PS = require_panel_host();
    var Store = require_store();
    var P = require_parts();
    module2.exports = function InboxNarrow(props) {
      var m = Store.useInbox(props);
      return h(
        "div",
        { className: "wbm-root wbm-shell wbm-shell-narrow", "data-wb-layout": "narrow", "data-wb-view": "inbox" },
        h(
          PS.PanelHost,
          { h, React, store: m.panels },
          h("div", { className: "wbm-screen", key: "screen" }, [
            P.topBar(m, { sourceButton: false }),
            P.listFlow(m, { group: true, cap: 3, clamp: 5, selectable: true, reserveBar: true }),
            m.selecting ? P.selectionBar(m) : P.readAllBar(m)
          ])
        )
      );
    };
  }
});

// packages/addons/message/client/views/stats/store.cjs
var require_store2 = __commonJS({
  "packages/addons/message/client/views/stats/store.cjs"(exports2, module2) {
    "use strict";
    var PS = require_panel_host();
    var byApi = /* @__PURE__ */ new WeakMap();
    var detached = null;
    function unwrap(res) {
      return res && res.result !== void 0 ? res.result : res;
    }
    function createStore(api) {
      var st = {
        api,
        days: 14,
        data: null,
        loading: false,
        error: "",
        seq: 0,
        panels: PS.createStore(),
        listeners: []
      };
      function emit() {
        st.listeners.slice().forEach(function(fn) {
          try {
            fn();
          } catch (err) {
          }
        });
      }
      function load(days) {
        var target = Number(days) > 0 ? Number(days) : st.days;
        st.days = target;
        var seq = st.seq += 1;
        st.loading = true;
        st.error = "";
        emit();
        return Promise.resolve().then(function() {
          return api.call("message.stats", { days: target });
        }).then(function(res) {
          if (seq !== st.seq) return null;
          st.data = unwrap(res) || null;
          st.loading = false;
          emit();
          return st.data;
        }).catch(function(err) {
          if (seq !== st.seq) return null;
          st.loading = false;
          st.error = err && err.message || String(err || "stats failed");
          emit();
          return null;
        });
      }
      var actions = {
        load,
        refresh: function() {
          return load(st.days);
        },
        setDays: function(days) {
          return load(days);
        }
      };
      return {
        st,
        actions,
        subscribe: function(fn) {
          st.listeners.push(fn);
          return function() {
            var i = st.listeners.indexOf(fn);
            if (i >= 0) st.listeners.splice(i, 1);
          };
        },
        ensure: function() {
          if (!st.data && !st.loading && !st.error) load(st.days);
        },
        dispose: function() {
          st.listeners.length = 0;
        }
      };
    }
    function storeFor(api) {
      if (!api) {
        if (!detached) detached = createStore({ call: function() {
          return Promise.resolve({});
        } });
        return detached;
      }
      var store = byApi.get(api);
      if (!store) {
        store = createStore(api);
        byApi.set(api, store);
      }
      return store;
    }
    function useStats(props) {
      var React = require("react");
      var api = props.api;
      var store = storeFor(api);
      var st = store.st;
      var setTick = React.useState(0)[1];
      React.useEffect(function() {
        return store.subscribe(function() {
          setTick(function(n) {
            return n + 1;
          });
        });
      }, []);
      React.useEffect(function() {
        store.ensure();
      }, [api]);
      var t = props.t || {};
      return {
        h: React.createElement,
        React,
        api,
        lang: props.lang,
        t,
        Icon: props.Icon,
        st,
        panels: st.panels,
        actions: store.actions,
        data: st.data,
        days: st.days,
        loading: !!st.loading && !st.data,
        busy: !!st.loading,
        error: st.error
      };
    }
    module2.exports = { useStats, storeFor, unwrap };
  }
});

// packages/addons/message/client/views/stats/parts.cjs
var require_parts2 = __commonJS({
  "packages/addons/message/client/views/stats/parts.cjs"(exports2, module2) {
    "use strict";
    var charts = require_stats_charts();
    var createButton = require_button();
    var icons = require_icons2();
    var CH = charts.makeCharts("wbmx");
    var Btn2 = createButton({ prefix: "wbm", Icon: icons.Icon });
    var RANGES = [
      { days: 7, key: "7d" },
      { days: 14, key: "14d" },
      { days: 30, key: "30d" },
      { days: 90, key: "90d" }
    ];
    function fmt(tpl, vars) {
      var out = String(tpl || "");
      Object.keys(vars || {}).forEach(function(key) {
        out = out.split("{" + key + "}").join(String(vars[key]));
      });
      return out;
    }
    function kpis(m, opts) {
      var o = opts || {};
      var d = m.data || {};
      var totals = d.totals || { total: 0, unread: 0, read: 0 };
      var oldest = d.oldestUnread && d.oldestUnread.createdAt ? CH.dateText(d.oldestUnread.createdAt) : "\u2014";
      var items = [
        { key: "total", label: m.t.statTotal, value: totals.total, hint: m.t.kpiTotalHint },
        { key: "unread", label: m.t.statUnread, value: totals.unread, tone: totals.unread > 0 ? "warn" : null, hint: m.t.kpiUnreadHint },
        { key: "read", label: m.t.statRead, value: totals.read, hint: m.t.kpiReadHint },
        { key: "oldest", label: m.t.statOldest, value: oldest, hint: m.t.kpiOldestHint }
      ];
      var h = m.h;
      return items.map(function(item) {
        return h(CH.Kpi, {
          key: item.key,
          label: item.label,
          value: item.value,
          tone: item.tone || null,
          hint: o.hint === false ? null : item.hint,
          lang: m.lang
        });
      });
    }
    function trend(m, props) {
      var p = props || {};
      var data = m.data && m.data.trend || [];
      var h = m.h;
      return h(CH.Card, {
        title: m.t.trend ? fmt(m.t.trend, { days: m.days }) : m.t.statsTitle,
        note: m.t.trendHint,
        span: p.span || 0,
        children: h(CH.Trend, {
          data,
          series: [{ key: "count", label: m.t.statTotal, color: "var(--dsw-alias-state-business-primary)" }],
          lang: m.lang,
          height: p.height || 180,
          emptyText: m.t.noData
        })
      });
    }
    function levelCard(m, props) {
      var p = props || {};
      var rows = (m.data && m.data.byLevel || []).map(function(row) {
        return {
          key: row.level,
          label: m.t.level && m.t.level[row.level] || row.level,
          value: row.total,
          title: row.total + " / " + row.unread
        };
      });
      var h = m.h;
      return h(CH.Card, {
        title: m.t.byLevel,
        span: p.span || 0,
        children: h(CH.BarList, { data: rows, lang: m.lang })
      });
    }
    function sourceCard(m, props) {
      var p = props || {};
      var rows = (m.data && m.data.bySource || []).map(function(row) {
        return { key: row.source, label: row.source, value: row.total };
      });
      var h2 = m.h;
      return h2(CH.Card, {
        title: m.t.bySource,
        span: p.span || 0,
        children: rows.length ? h2(CH.BarList, { data: rows, lang: m.lang }) : h2(CH.Empty, { text: m.t.noSource })
      });
    }
    function stateBlock(m, opts) {
      var h = m.h;
      var o = opts || {};
      if (m.loading && !m.data) {
        return h("div", { className: "wbm-stats-state", key: "state" }, [
          h(CH.Skeleton, {}),
          h("div", { className: "wbm-muted", key: "tx" }, m.t.loading)
        ]);
      }
      if (m.error) {
        return h(
          "div",
          { className: "wbm-stats-state", key: "state" },
          h(CH.ErrorBar, { message: m.t.loadFail + "\uFF1A" + m.error, retryLabel: m.t.retry, onRetry: function() {
            m.actions.refresh();
          } })
        );
      }
      if (!m.data || !(m.data.totals && m.data.totals.total)) {
        return h("div", { className: "wbm-stats-state", key: "state" }, [
          h(CH.Empty, { text: m.t.noData, key: "e" }),
          h("div", { className: "wbm-empty-hint", key: "h" }, o.hint || m.t.emptyHint)
        ]);
      }
      return null;
    }
    function openRange(m) {
      var h = m.h;
      m.panels.push({
        id: "range",
        kind: "bottom",
        title: m.t.statRange,
        subtitle: m.t.rangeHint,
        render: function(ctx) {
          return h("div", { className: "wbm-sheet" }, [
            h("div", { className: "wbm-chip-row", key: "chips" }, RANGES.map(function(range) {
              return h("button", {
                key: range.key,
                type: "button",
                className: "wbm-chip" + (m.days === range.days ? " is-on" : ""),
                "aria-pressed": m.days === range.days ? "true" : "false",
                onClick: function() {
                  m.actions.setDays(range.days);
                  ctx.close();
                }
              }, fmt(m.t.days, { n: range.days }));
            })),
            h(
              "div",
              { className: "wbm-sheet-foot", key: "foot" },
              h(Btn2, {
                key: "close",
                onClick: function() {
                  ctx.close();
                }
              }, m.t.close)
            )
          ]);
        }
      });
    }
    module2.exports = {
      CH,
      Btn: Btn2,
      RANGES,
      fmt,
      kpis,
      trend,
      levelCard,
      sourceCard,
      stateBlock,
      openRange
    };
  }
});

// packages/addons/message/client/views/stats.cjs
var require_stats = __commonJS({
  "packages/addons/message/client/views/stats.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var ps = require_panel_host();
    var Store = require_store2();
    var P = require_parts2();
    module2.exports = function StatsWide(props) {
      var m = Store.useStats(props);
      var state = P.stateBlock(m);
      var head = h("div", { className: "wbm-stats-head", key: "head" }, [
        h("div", { className: "wbm-stats-head-text", key: "txt" }, [
          h("span", { className: "wbm-stats-title", key: "t" }, m.t.statsTitle),
          h("span", { className: "wbm-muted", key: "h" }, m.t.statsHint)
        ]),
        h("span", { className: "wbm-grow", key: "g" }),
        h("div", { className: "wbm-seg", key: "seg" }, P.RANGES.map(function(range) {
          return h("button", {
            key: range.key,
            type: "button",
            className: "wbm-seg-btn" + (m.days === range.days ? " is-on" : ""),
            "aria-pressed": m.days === range.days ? "true" : "false",
            onClick: function() {
              m.actions.setDays(range.days);
            }
          }, P.fmt(m.t.days, { n: range.days }));
        })),
        h(P.Btn, {
          key: "refresh",
          icon: "refresh",
          disabled: m.busy,
          onClick: function() {
            m.actions.refresh();
          }
        }, m.t.retry)
      ]);
      var body = h("div", { className: "wbm-stats-flow", key: "body" }, [
        h("div", { className: "wbm-kpi-grid wbm-kpi-4", key: "kpis" }, P.kpis(m)),
        h("div", { className: "wbmx-sgrid", key: "grid" }, [
          P.trend(m, { span: 8, height: 220 }),
          P.levelCard(m, { span: 4 }),
          P.sourceCard(m, { span: 12 })
        ])
      ]);
      return h(
        "div",
        { className: "wbm-root wbm-shell wbm-shell-wide wbm-stats", "data-wb-layout": "wide", "data-wb-view": "stats" },
        h(
          ps.PanelHost,
          { h, React, store: m.panels },
          h("div", { className: "wbm-screen", key: "screen" }, [
            head,
            state || body,
            state ? null : h("div", { className: "wbm-note", key: "note" }, m.t.statsHint)
          ])
        )
      );
    };
  }
});

// packages/addons/message/client/views/stats/mid.cjs
var require_mid2 = __commonJS({
  "packages/addons/message/client/views/stats/mid.cjs"(exports2, module2) {
    "use strict";
    var PS = require_panel_host();
    var Store = require_store2();
    var P = require_parts2();
    module2.exports = function StatsMid(props) {
      var m = Store.useStats(props);
      var h = m.h;
      var state = P.stateBlock(m);
      var body = h("div", { className: "wbm-stats-flow", key: "body" }, [
        h("div", { className: "wbm-kpi-grid wbm-kpi-4", key: "kpis" }, P.kpis(m)),
        h("div", { className: "wbmx-sgrid", key: "grid" }, [
          P.trend(m, { span: 8, height: 200 }),
          P.levelCard(m, { span: 4 }),
          P.sourceCard(m, { span: 12 })
        ])
      ]);
      return h(
        "div",
        { className: "wbm-root wbm-shell wbm-shell-mid wbm-stats", "data-wb-layout": "mid", "data-wb-view": "stats" },
        h(
          PS.PanelHost,
          { h, React: m.React, store: m.panels },
          h("div", { className: "wbm-screen", key: "screen" }, [
            h("div", { className: "wbm-topbar", key: "top" }, [
              h("span", { className: "wbm-topbar-title", key: "t" }, m.t.statsTitle),
              h("span", { className: "wbm-topbar-sub", key: "s" }, m.t.statsHint),
              h("span", { className: "wbm-grow", key: "g" }),
              h(P.Btn, {
                key: "range",
                icon: "clock",
                className: "wbm-btn-quiet",
                onClick: function() {
                  P.openRange(m);
                }
              }, P.fmt(m.t.days, { n: m.days })),
              h(P.Btn, {
                key: "refresh",
                icon: "refresh",
                className: "wbm-btn-quiet",
                disabled: m.busy,
                onClick: function() {
                  m.actions.refresh();
                }
              }, m.t.retry)
            ]),
            state || body
          ])
        )
      );
    };
  }
});

// packages/addons/message/client/views/stats/compact.cjs
var require_compact2 = __commonJS({
  "packages/addons/message/client/views/stats/compact.cjs"(exports2, module2) {
    "use strict";
    var PS = require_panel_host();
    var Store = require_store2();
    var P = require_parts2();
    module2.exports = function StatsCompact(props) {
      var m = Store.useStats(props);
      var h = m.h;
      var state = P.stateBlock(m);
      var body = h("div", { className: "wbm-stats-flow", key: "body" }, [
        h("div", { className: "wbm-kpi-grid wbm-kpi-4", key: "kpis" }, P.kpis(m, { hint: false })),
        h("div", { className: "wbmx-sgrid", key: "grid" }, [
          P.trend(m, { span: 12, height: 160 }),
          P.levelCard(m, { span: 6 }),
          P.sourceCard(m, { span: 6 })
        ])
      ]);
      return h(
        "div",
        { className: "wbm-root wbm-shell wbm-shell-compact wbm-stats", "data-wb-layout": "compact", "data-wb-view": "stats" },
        h(
          PS.PanelHost,
          { h, React: m.React, store: m.panels },
          h("div", { className: "wbm-screen", key: "screen" }, [
            h("div", { className: "wbm-topbar", key: "top" }, [
              h("span", { className: "wbm-topbar-title", key: "t" }, m.t.statsTitle),
              h(P.Btn, {
                key: "range",
                icon: "clock",
                className: "wbm-btn-quiet",
                onClick: function() {
                  P.openRange(m);
                }
              }, P.fmt(m.t.days, { n: m.days }))
            ]),
            state || body
          ])
        )
      );
    };
  }
});

// packages/addons/message/client/views/stats/narrow.cjs
var require_narrow2 = __commonJS({
  "packages/addons/message/client/views/stats/narrow.cjs"(exports2, module2) {
    "use strict";
    var PS = require_panel_host();
    var Store = require_store2();
    var P = require_parts2();
    module2.exports = function StatsNarrow(props) {
      var m = Store.useStats(props);
      var h = m.h;
      var state = P.stateBlock(m);
      var body = h("div", { className: "wbm-stats-flow", key: "body" }, [
        h("div", { className: "wbm-kpi-grid wbm-kpi-2", key: "kpis" }, P.kpis(m)),
        P.trend(m),
        P.levelCard(m),
        P.sourceCard(m)
      ]);
      return h(
        "div",
        { className: "wbm-root wbm-shell wbm-shell-narrow wbm-stats", "data-wb-layout": "narrow", "data-wb-view": "stats" },
        h(
          PS.PanelHost,
          { h, React: m.React, store: m.panels },
          h("div", { className: "wbm-screen", key: "screen" }, [
            h("div", { className: "wbm-topbar", key: "top" }, [
              h("span", { className: "wbm-topbar-title", key: "t" }, m.t.statsTitle),
              h(P.Btn, {
                key: "range",
                icon: "clock",
                className: "wbm-btn-quiet",
                onClick: function() {
                  P.openRange(m);
                }
              }, P.fmt(m.t.days, { n: m.days }))
            ]),
            state || body,
            state ? null : h("div", { className: "wbm-note", key: "note" }, m.t.statsHint)
          ])
        )
      );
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

// packages/addons/message/client/notify/notifier.cjs
var require_notifier = __commonJS({
  "packages/addons/message/client/notify/notifier.cjs"(exports2, module2) {
    "use strict";
    var DOMAIN = "wb-addon-message";
    var BASE = "/workbench/api";
    var CFG_TTL = 3e4;
    var configClient = require_config_client();
    var SUPPRESS_MS = 5e3;
    var LEVELS = ["info", "success", "warning", "error"];
    var state = {
      running: false,
      source: null,
      listeners: /* @__PURE__ */ new Set(),
      audio: null,
      lastKey: "",
      lastAt: 0
    };
    function loadConfig(force) {
      if (force) configClient.invalidateConfig(DOMAIN);
      return configClient.readConfig(null, DOMAIN, {}, CFG_TTL);
    }
    function ensureAudio() {
      if (state.audio) return state.audio;
      var Ctor = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext) || null;
      if (!Ctor) return null;
      try {
        state.audio = new Ctor();
      } catch (e) {
        state.audio = null;
      }
      return state.audio;
    }
    function unlock() {
      var audio = ensureAudio();
      if (audio && audio.state === "suspended" && typeof audio.resume === "function") audio.resume();
    }
    function installUnlock() {
      if (typeof document === "undefined" || !document.addEventListener) return;
      document.addEventListener("pointerdown", unlock, { once: true, capture: true, passive: true });
    }
    function inWindow(from, to, date) {
      var minutes = date.getHours() * 60 + date.getMinutes();
      var parse = function(text) {
        var parts = String(text || "").split(":");
        var h = Number(parts[0]);
        var m = Number(parts[1]);
        if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
        return h * 60 + m;
      };
      var start2 = parse(from);
      var end = parse(to);
      if (start2 === null || end === null) return false;
      if (start2 === end) return true;
      if (start2 < end) return minutes >= start2 && minutes < end;
      return minutes >= start2 || minutes < end;
    }
    function isQuiet(values, date) {
      if (!values || values["quiet.enabled"] !== true) return false;
      return inWindow(values["quiet.from"], values["quiet.to"], date);
    }
    function passQuiet(values, level) {
      var levels = values && Array.isArray(values["quiet.levels"]) ? values["quiet.levels"] : ["warning", "error"];
      return levels.indexOf(level) >= 0;
    }
    function playTone(level, volume) {
      var audio = ensureAudio();
      if (!audio) return false;
      unlock();
      var pattern;
      var freq;
      if (level === "error") {
        freq = 520;
        pattern = [130, 70, 130, 70, 130];
      } else if (level === "warning") {
        freq = 660;
        pattern = [110, 60, 110, 60, 110];
      } else {
        freq = 880;
        pattern = [90, 60, 90];
      }
      var gain = Math.max(0, Math.min(1, Number(volume === void 0 ? 0.4 : volume))) * 0.22;
      var t = audio.currentTime + 0.01;
      for (var i = 0; i < pattern.length; i += 1) {
        var dur = pattern[i] / 1e3;
        if (i % 2 === 0) {
          var osc = audio.createOscillator();
          var amp = audio.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;
          amp.gain.setValueAtTime(1e-4, t);
          amp.gain.exponentialRampToValueAtTime(Math.max(2e-4, gain), t + 0.012);
          amp.gain.exponentialRampToValueAtTime(1e-4, t + dur);
          osc.connect(amp);
          amp.connect(audio.destination);
          osc.start(t);
          osc.stop(t + dur + 0.02);
        }
        t += dur;
      }
      return true;
    }
    function maybePlay(values, message) {
      if (!values) return false;
      if (values["sound.enabled"] === false) return false;
      if (!message || message.audience === "agent") return false;
      var hidden = typeof document !== "undefined" && document.visibilityState === "hidden";
      if (hidden && values["sound.whileHidden"] !== true) return false;
      var level = LEVELS.indexOf(message.level) >= 0 ? message.level : "info";
      if (isQuiet(values, /* @__PURE__ */ new Date()) && !passQuiet(values, level)) return false;
      return playTone(level, values["sound.volume"]);
    }
    function subscribe(fn) {
      if (typeof fn !== "function") return function() {
      };
      state.listeners.add(fn);
      return function() {
        state.listeners.delete(fn);
      };
    }
    function broadcast(event, data) {
      state.listeners.forEach(function(fn) {
        try {
          fn(event, data);
        } catch (e) {
        }
      });
    }
    function handleEvent(payload) {
      if (!payload || payload.domainId !== DOMAIN) return;
      if (payload.event === "message.created") {
        var created = payload.data && payload.data.message;
        if (created && created.id) broadcast("message.created", { message: created });
      } else if (payload.event === "message.read") {
        broadcast("message.read", payload.data || {});
        return;
      }
      if (payload.event !== "message.created") return;
      var message = payload.data && payload.data.message;
      if (!message || !message.id) return;
      var now = Date.now();
      if (state.lastKey === message.id && now - state.lastAt < SUPPRESS_MS) return;
      state.lastKey = message.id;
      state.lastAt = now;
      loadConfig(false).then(function(values) {
        maybePlay(values, message);
      });
    }
    function start() {
      if (state.running) return;
      state.running = true;
      installUnlock();
      if (typeof window === "undefined" || typeof window.EventSource !== "function") return;
      try {
        state.source = new window.EventSource(BASE + "/events");
        state.source.addEventListener("domain-event", function(event) {
          try {
            handleEvent(JSON.parse(event.data));
          } catch (e) {
          }
        });
      } catch (e) {
        state.source = null;
      }
      loadConfig(true);
    }
    function stop() {
      state.running = false;
      if (state.source && typeof state.source.close === "function") state.source.close();
      state.source = null;
    }
    function preview(level) {
      var lv = LEVELS.indexOf(level) >= 0 ? level : "info";
      return loadConfig(false).then(function(values) {
        return playTone(lv, values["sound.volume"] === void 0 ? 0.4 : values["sound.volume"]);
      });
    }
    module2.exports = {
      start,
      stop,
      subscribe,
      preview,
      refreshConfig: function() {
        return loadConfig(true).then(function(values) {
          broadcast("config", { values: values || {} });
          return values;
        });
      }
    };
  }
});

// packages/addons/message/client/float/style.cjs
var require_style = __commonJS({
  "packages/addons/message/client/float/style.cjs"(exports2, module2) {
    "use strict";
    module2.exports = function floatStyles() {
      return [
        ".wbm-float-root{position:fixed;left:0;top:0;width:0;height:0;z-index:860;pointer-events:none;-webkit-app-region:no-drag}",
        ".wbm-float-root .wbm-float-btn{position:absolute;left:0;top:0;right:auto;bottom:auto;display:inline-flex;align-items:center;justify-content:center;",
        "box-sizing:border-box;width:46px;height:46px;padding:0;flex:0 0 auto;border-radius:50%;",
        "--wbm-float-bg:var(--dsw-alias-button-floating-fill,var(--wb-card));",
        "--wbm-float-ink:var(--dsw-alias-label-primary,var(--wb-muted,currentColor));",
        "--wbm-float-line:var(--dsw-alias-border-l2,var(--wb-border,rgba(255,255,255,.14)));",
        "--wbm-float-danger:var(--dsw-alias-state-error-primary,var(--wb-danger));",
        "border:1px solid var(--wbm-float-line);background:var(--wbm-float-bg);color:var(--wbm-float-ink);",
        "cursor:grab;pointer-events:auto;-webkit-app-region:no-drag;overflow:visible;",
        // 触屏拖动时不要被页面滚动抢走指针，文字也不要被选中。
        "touch-action:none;-webkit-user-select:none;user-select:none;",
        "box-shadow:0 8px 22px color-mix(in oklab,var(--wbm-float-ink) 22%,transparent),0 1px 3px color-mix(in oklab,var(--wbm-float-ink) 16%,transparent);",
        "transition:transform .18s ease,box-shadow .18s ease,background .18s ease,border-color .18s ease}",
        // 首次定位完成后才允许 left/top 过渡（挂载瞬间不要从左上角滑过来）。
        ".wbm-float-root .wbm-float-btn[data-ready]{transition:left .18s ease,top .18s ease,transform .18s ease,",
        "box-shadow .18s ease,background .18s ease,border-color .18s ease}",
        // 拖拽中必须跟手：关掉过渡，hover 的位移也一并取消。
        '.wbm-float-root .wbm-float-btn[data-dragging="1"]{cursor:grabbing;transition:none}',
        '.wbm-float-root .wbm-float-btn[data-dragging="1"]:hover{transform:none;',
        "box-shadow:0 8px 22px color-mix(in oklab,var(--wbm-float-ink) 22%,transparent),0 1px 3px color-mix(in oklab,var(--wbm-float-ink) 16%,transparent)}",
        ".wbm-float-root .wbm-float-btn:hover{transform:translateY(-1px);box-shadow:0 12px 26px color-mix(in oklab,var(--wbm-float-ink) 26%,transparent),0 1px 3px color-mix(in oklab,var(--wbm-float-ink) 18%,transparent);",
        "background:var(--dsw-alias-button-floating-hover,var(--wbm-float-bg))}",
        ".wbm-float-root .wbm-float-btn:active{transform:translateY(0)}",
        ".wbm-float-root .wbm-float-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,var(--wb-accent));outline-offset:2px}",
        ".wbm-float-root .wbm-float-btn svg{display:block;width:21px;height:21px;flex:0 0 auto}",
        ".wbm-float-root .wbm-float-badge{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;padding:0 5px;",
        "box-sizing:border-box;border-radius:999px;display:none;align-items:center;justify-content:center;",
        "background:var(--wbm-float-danger);color:var(--dsw-alias-label-on-color);",
        "font-size:11px;font-weight:650;line-height:1;font-variant-numeric:tabular-nums;",
        "box-shadow:0 0 0 2px var(--wbm-float-bg)}",
        ".wbm-float-root .wbm-float-btn[data-unread] .wbm-float-badge{display:inline-flex}",
        // 半隐藏时角标会有一半在视口外，直接收起角标；来新消息会先临时展开再显示。
        '.wbm-float-root .wbm-float-btn[data-collapsed="1"] .wbm-float-badge{display:none}',
        '.wbm-float-root .wbm-float-btn[data-pulse="1"]{animation:wbm-float-bounce .6s cubic-bezier(.34,1.56,.64,1)}',
        "@keyframes wbm-float-bounce{0%{transform:translateY(0)}35%{transform:translateY(-7px)}70%{transform:translateY(0)}100%{transform:translateY(0)}}",
        ":where([data-wb-lt640]) .wbm-float-root .wbm-float-btn{width:40px;height:40px}",
        ":where([data-wb-lt640]) .wbm-float-root .wbm-float-btn svg{width:18px;height:18px}",
        // 降低动态偏好：不做位移，只让描边闪一次颜色。
        '@media (prefers-reduced-motion: reduce){.wbm-float-root .wbm-float-btn[data-pulse="1"]{animation:none;',
        "border-color:var(--dsw-alias-brand-primary,var(--wb-accent))}",
        ".wbm-float-root .wbm-float-btn{transition:none}}"
      ];
    };
  }
});

// packages/addons/message/client/float/button.cjs
var require_button2 = __commonJS({
  "packages/addons/message/client/float/button.cjs"(exports2, module2) {
    "use strict";
    var ICON_PATH = "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z";
    var PULSE_MS = 600;
    function label(lang, count) {
      var n = count > 0 ? count : 0;
      if (lang === "en") return n > 0 ? "Messages, " + n + " unread" : "Messages, no unread";
      return n > 0 ? "\u6D88\u606F\uFF0C" + n + " \u6761\u672A\u8BFB" : "\u6D88\u606F\uFF0C\u65E0\u672A\u8BFB";
    }
    function text(count) {
      return count > 99 ? "99+" : String(count);
    }
    function createButton(options) {
      var doc = options.doc || document;
      var lang = options.lang === "en" ? "en" : "zh";
      var onActivate = typeof options.onActivate === "function" ? options.onActivate : function() {
      };
      var onClick = typeof options.onClick === "function" ? options.onClick : null;
      var count = 0;
      var pulseTimer = null;
      var btn = doc.createElement("button");
      btn.type = "button";
      btn.className = "wbm-float-btn";
      btn.style.borderRadius = "50%";
      btn.style.pointerEvents = "auto";
      btn.setAttribute("data-pos", "bottom-right");
      btn.setAttribute("aria-label", label(lang, 0));
      btn.setAttribute("title", label(lang, 0));
      var svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "1.7");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      var path = doc.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", ICON_PATH);
      svg.appendChild(path);
      btn.appendChild(svg);
      var badge = doc.createElement("span");
      badge.className = "wbm-float-badge";
      badge.setAttribute("aria-hidden", "true");
      btn.appendChild(badge);
      function announce(next) {
        var text_ = label(lang, next);
        btn.setAttribute("aria-label", text_);
        btn.setAttribute("title", text_);
      }
      function setCount(next) {
        var n = Number(next);
        count = isFinite(n) && n > 0 ? Math.floor(n) : 0;
        badge.textContent = text(count);
        if (count > 0) btn.setAttribute("data-unread", "1");
        else btn.removeAttribute("data-unread");
        announce(count);
        return count;
      }
      function pulse() {
        if (!btn || typeof btn.setAttribute !== "function") return;
        if (btn.getAttribute("data-pulse") === "1") return;
        btn.setAttribute("data-pulse", "1");
        if (typeof setTimeout !== "function") return;
        pulseTimer = setTimeout(function() {
          pulseTimer = null;
          btn.removeAttribute("data-pulse");
        }, PULSE_MS);
      }
      function setPosition(pos) {
        btn.setAttribute("data-pos", pos === "bottom-left" ? "bottom-left" : "bottom-right");
      }
      function setLang(next) {
        lang = next === "en" ? "en" : "zh";
        announce(count);
      }
      function setPoint(x, y) {
        btn.style.left = Math.round(x) + "px";
        btn.style.top = Math.round(y) + "px";
      }
      function setCollapsed(on) {
        if (on) btn.setAttribute("data-collapsed", "1");
        else btn.removeAttribute("data-collapsed");
      }
      function setDragging(on) {
        if (on) btn.setAttribute("data-dragging", "1");
        else btn.removeAttribute("data-dragging");
      }
      function setReady() {
        btn.setAttribute("data-ready", "1");
      }
      btn.addEventListener("click", function(event) {
        if (event && typeof event.preventDefault === "function") event.preventDefault();
        if (onClick) {
          onClick(event);
          return;
        }
        onActivate();
      });
      function destroy() {
        if (pulseTimer && typeof clearTimeout === "function") clearTimeout(pulseTimer);
        pulseTimer = null;
        if (btn.parentNode) btn.parentNode.removeChild(btn);
      }
      return {
        el: btn,
        setCount,
        pulse,
        setPosition,
        setLang,
        setPoint,
        setCollapsed,
        setDragging,
        setReady,
        destroy
      };
    }
    module2.exports = { createButton, ICON_PATH, PULSE_MS };
  }
});

// packages/addons/message/client/float/geometry.cjs
var require_geometry = __commonJS({
  "packages/addons/message/client/float/geometry.cjs"(exports2, module2) {
    "use strict";
    var MIN_VISIBLE = 24;
    var EDGE_ZONE = 48;
    var EDGE_INSET = 20;
    var EDGE_INSET_NARROW = 12;
    var NARROW_WIDTH = 640;
    var SIZE = 46;
    var SIZE_NARROW = 40;
    var FALLBACK_WIDTH = 1280;
    var FALLBACK_HEIGHT = 800;
    function clamp(value, min, max) {
      if (!isFinite(value)) return min;
      if (max < min) return min;
      return Math.min(Math.max(value, min), max);
    }
    function viewport(doc, win) {
      var el = doc && doc.documentElement;
      var width = Number(el && el.clientWidth) || Number(win && win.innerWidth) || FALLBACK_WIDTH;
      var height = Number(el && el.clientHeight) || Number(win && win.innerHeight) || FALLBACK_HEIGHT;
      return { width: width > 0 ? width : FALLBACK_WIDTH, height: height > 0 ? height : FALLBACK_HEIGHT };
    }
    function sizeOf(el, viewportWidth) {
      var rect = null;
      if (el && typeof el.getBoundingClientRect === "function") {
        try {
          rect = el.getBoundingClientRect();
        } catch (e) {
          rect = null;
        }
      }
      var size = rect && Number(rect.width) > 0 ? Number(rect.width) : 0;
      if (!size) size = viewportWidth <= NARROW_WIDTH ? SIZE_NARROW : SIZE;
      return size;
    }
    function marginOf(viewportWidth) {
      return viewportWidth <= NARROW_WIDTH ? EDGE_INSET_NARROW : EDGE_INSET;
    }
    function cornerPoint(corner, viewportWidth, viewportHeight, size, lift, margin) {
      var inset = margin === void 0 ? marginOf(viewportWidth) : margin;
      var x = corner === "bottom-left" ? inset : viewportWidth - inset - size;
      var y = viewportHeight - inset - size - (Number(lift) || 0);
      return { x: clamp(x, 0, Math.max(0, viewportWidth - size)), y: clamp(y, 0, Math.max(0, viewportHeight - size)) };
    }
    function parsePos(text) {
      if (typeof text !== "string") return null;
      var raw = text.trim();
      if (!raw) return null;
      var parts = raw.split(",");
      if (parts.length !== 2) return null;
      var rx = Number(parts[0]);
      var ry = Number(parts[1]);
      if (!isFinite(rx) || !isFinite(ry)) return null;
      if (rx < 0 || rx > 1 || ry < 0 || ry > 1) return null;
      return { rx, ry };
    }
    function formatPos(rx, ry) {
      return Number(rx).toFixed(4) + "," + Number(ry).toFixed(4);
    }
    function pointOf(rx, ry, viewportWidth, viewportHeight, size) {
      return {
        x: clamp(Number(rx) * viewportWidth - size / 2, 0, Math.max(0, viewportWidth - size)),
        y: clamp(Number(ry) * viewportHeight - size / 2, 0, Math.max(0, viewportHeight - size))
      };
    }
    function ratioOf(x, y, viewportWidth, viewportHeight, size) {
      var p = clampPoint(x, y, size, viewportWidth, viewportHeight);
      return {
        rx: clamp((p.x + size / 2) / viewportWidth, 0, 1),
        ry: clamp((p.y + size / 2) / viewportHeight, 0, 1)
      };
    }
    function clampPoint(x, y, size, viewportWidth, viewportHeight) {
      return {
        x: clamp(x, 0, Math.max(0, viewportWidth - size)),
        y: clamp(y, 0, Math.max(0, viewportHeight - size))
      };
    }
    function gaps(left, size, viewportWidth) {
      return { left, right: viewportWidth - left - size };
    }
    function nearEdge(left, size, viewportWidth) {
      var g = gaps(left, size, viewportWidth);
      return g.left <= EDGE_ZONE || g.right <= EDGE_ZONE;
    }
    function sideOf(left, size, viewportWidth) {
      var g = gaps(left, size, viewportWidth);
      return g.left <= g.right ? "left" : "right";
    }
    function collapsedPoint(side, size, viewportWidth, y) {
      return {
        x: side === "left" ? -size / 2 : viewportWidth - size / 2,
        y
      };
    }
    module2.exports = {
      MIN_VISIBLE,
      EDGE_ZONE,
      NARROW_WIDTH,
      SIZE,
      SIZE_NARROW,
      clamp,
      viewport,
      sizeOf,
      marginOf,
      cornerPoint,
      parsePos,
      formatPos,
      pointOf,
      ratioOf,
      clampPoint,
      nearEdge,
      sideOf,
      collapsedPoint
    };
  }
});

// packages/addons/message/client/float/mount.cjs
var require_mount = __commonJS({
  "packages/addons/message/client/float/mount.cjs"(exports2, module2) {
    "use strict";
    var styles = require_style();
    var buttons = require_button2();
    var geo = require_geometry();
    var configClient = require_config_client();
    var DOMAIN = "wb-addon-message";
    var BASE = "/workbench/api";
    var STYLE_ID = "wb-message-float-style";
    var ADDON_ID = "wb-addon-message";
    var INBOX_VIEW = "inbox";
    var HOLD_MS = 2e3;
    var DRAG_THRESHOLD = 5;
    var JUST_DRAGGED_MS = 120;
    var POS_EPSILON = 1e-3;
    function readLang(doc) {
      var attr = doc && doc.documentElement && doc.documentElement.getAttribute("lang");
      return attr && attr.toLowerCase().indexOf("en") === 0 ? "en" : "zh";
    }
    function injectStyles(doc) {
      if (!doc || !doc.head || doc.getElementById(STYLE_ID)) return;
      var style = doc.createElement("style");
      style.id = STYLE_ID;
      style.textContent = styles().join("");
      doc.head.appendChild(style);
    }
    function makeCall(fetchImpl) {
      return function call(action, args) {
        return fetchImpl(BASE + "/domains/" + DOMAIN + "/actions/" + action, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(args || {})
        }).then(function(res) {
          return res.json();
        }).then(function(body) {
          return body && body.result !== void 0 ? body.result : body;
        });
      };
    }
    function makeConfigApi(fetchImpl) {
      return {
        call: function(action, args) {
          return fetchImpl(BASE + "/domains/wb-shell/actions/" + encodeURIComponent(action), {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(args || {})
          }).then(function(res) {
            return res.json();
          });
        }
      };
    }
    function createMount(options) {
      var opts = options || {};
      var doc = opts.doc || (typeof document !== "undefined" ? document : null);
      var win = opts.win || (typeof window !== "undefined" ? window : null);
      var host = opts.host || win && win.__WB_HOST__ || null;
      var notifier = opts.notifier || null;
      var fetchImpl = opts.fetchImpl || (win && win.fetch ? win.fetch.bind(win) : null);
      var call = fetchImpl ? makeCall(fetchImpl) : null;
      var configApi = fetchImpl ? makeConfigApi(fetchImpl) : null;
      var state = {
        mounted: false,
        root: null,
        btn: null,
        unsubscribe: null,
        seen: /* @__PURE__ */ new Set(),
        count: 0,
        enabled: true,
        corner: "bottom-right",
        idleSeconds: 3,
        edgeSnap: true,
        customText: "",
        hasCustom: false,
        rx: 0.5,
        ry: 0.5,
        lift: 0,
        size: geo.SIZE,
        collapsed: false,
        side: "right",
        x: 0,
        y: 0,
        hovered: false,
        focused: false,
        dragging: false,
        pressed: false,
        pressX: 0,
        pressY: 0,
        startX: 0,
        startY: 0,
        expandedByPress: false,
        justDraggedUntil: 0,
        holdUntil: 0,
        idleTimer: null,
        onVisible: null,
        onResize: null,
        onWindowUp: null
      };
      function now() {
        return Date.now ? Date.now() : (/* @__PURE__ */ new Date()).getTime();
      }
      function later(fn, ms) {
        var setter = win && typeof win.setTimeout === "function" ? win.setTimeout.bind(win) : setTimeout;
        var timer = setter(fn, Math.max(0, ms || 0));
        if (timer && typeof timer.unref === "function") timer.unref();
        return timer;
      }
      function cancel(timer) {
        if (timer === null || timer === void 0) return;
        var clearer = win && typeof win.clearTimeout === "function" ? win.clearTimeout.bind(win) : clearTimeout;
        clearer(timer);
      }
      function disarm() {
        cancel(state.idleTimer);
        state.idleTimer = null;
      }
      function hostOverlay() {
        return doc && doc.querySelector ? doc.querySelector("[data-shell-overlay]") : null;
      }
      function metrics() {
        var vp = geo.viewport(doc, win);
        var size = geo.sizeOf(state.btn && state.btn.el, vp.width);
        var origin = { x: 0, y: 0 };
        if (state.root && typeof state.root.getBoundingClientRect === "function") {
          var rect = state.root.getBoundingClientRect();
          origin.x = Number(rect && rect.left) || 0;
          origin.y = Number(rect && rect.top) || 0;
        }
        return { width: vp.width, height: vp.height, size, origin };
      }
      function liftAboveComposer() {
        if (!state.btn) return;
        state.lift = 0;
        if (!doc || typeof doc.querySelector !== "function") {
          state.btn.el.removeAttribute("data-lift");
          return;
        }
        var composer = doc.querySelector("[data-shell-composer], .dsh-composer, [contenteditable=true], .wb-composer");
        if (!composer || typeof composer.getBoundingClientRect !== "function") {
          state.btn.el.removeAttribute("data-lift");
          return;
        }
        var rect = composer.getBoundingClientRect();
        var height = rect && rect.height > 0 ? rect.height : 0;
        if (!height) {
          state.btn.el.removeAttribute("data-lift");
          return;
        }
        var lift = Math.min(Math.max(Math.round(height + 12), 48), 140);
        state.lift = lift;
        state.btn.el.setAttribute("data-lift", "1");
        state.btn.el.style.setProperty("--wbm-float-lift", lift + "px");
      }
      function place() {
        if (!state.root || !doc) return;
        var target = hostOverlay() || doc.body;
        if (target && state.root.parentNode !== target) target.appendChild(state.root);
      }
      function basePoint(m) {
        if (state.hasCustom) return geo.pointOf(state.rx, state.ry, m.width, m.height, m.size);
        return geo.cornerPoint(state.corner, m.width, m.height, m.size, state.lift, geo.marginOf(m.width));
      }
      function paint(point, m) {
        state.x = point.x;
        state.y = point.y;
        state.size = m.size;
        if (!state.btn) return;
        state.btn.setPoint(point.x - m.origin.x, point.y - m.origin.y);
      }
      function render() {
        if (!state.btn) return;
        var m = metrics();
        if (state.collapsed) {
          var base = basePoint(m);
          var top = geo.clamp(base.y, 0, Math.max(0, m.height - m.size));
          paint(geo.collapsedPoint(state.side, m.size, m.width, top), m);
        } else {
          paint(basePoint(m), m);
        }
        state.btn.setCollapsed(state.collapsed);
        if (!state.dragging) state.btn.setReady();
      }
      function expand() {
        if (!state.collapsed) return;
        state.collapsed = false;
        render();
      }
      function collapse() {
        if (!state.enabled || state.collapsed || !state.edgeSnap || state.idleSeconds <= 0) return;
        if (state.hovered || state.focused || state.dragging || state.pressed) return;
        var m = metrics();
        var base = basePoint(m);
        if (!geo.nearEdge(base.x, m.size, m.width)) return;
        state.side = geo.sideOf(base.x, m.size, m.width);
        state.collapsed = true;
        render();
        disarm();
      }
      function arm(ms) {
        disarm();
        if (!state.enabled || !state.edgeSnap || state.idleSeconds <= 0) return;
        var delay = ms === void 0 ? state.idleSeconds * 1e3 : ms;
        state.idleTimer = later(function() {
          state.idleTimer = null;
          tick();
        }, delay);
      }
      function tick() {
        if (!state.mounted) return;
        var wait = state.holdUntil - now();
        if (wait > 0) {
          arm(wait);
          return;
        }
        if (state.hovered || state.focused || state.dragging || state.pressed) return;
        collapse();
      }
      function persist() {
        if (!call) return;
        var last = geo.parsePos(state.customText);
        if (last && Math.abs(last.rx - state.rx) < POS_EPSILON && Math.abs(last.ry - state.ry) < POS_EPSILON) return;
        var text = geo.formatPos(state.rx, state.ry);
        state.customText = text;
        state.hasCustom = true;
        Promise.resolve(configClient.writeConfig(configApi, DOMAIN, { "float.customPos": text })).catch(function() {
        });
      }
      function applyConfig(values) {
        if (!values) return;
        if (values["float.enabled"] !== void 0) state.enabled = values["float.enabled"] !== false;
        if (values["float.position"]) {
          state.corner = values["float.position"];
          if (!state.hasCustom) state.collapsed = false;
        }
        if (values["float.idleSeconds"] !== void 0) {
          state.idleSeconds = geo.clamp(Number(values["float.idleSeconds"]) || 0, 0, 60);
        }
        if (values["float.edgeSnap"] !== void 0) state.edgeSnap = values["float.edgeSnap"] !== false;
        if (values["float.customPos"] !== void 0) {
          var text = values["float.customPos"] === null || values["float.customPos"] === void 0 ? "" : String(values["float.customPos"]);
          var parsed = geo.parsePos(text);
          state.customText = text;
          state.hasCustom = !!parsed;
          if (parsed) {
            state.rx = parsed.rx;
            state.ry = parsed.ry;
          } else {
            state.collapsed = false;
          }
        }
        if (!state.btn) return;
        state.btn.setPosition(state.corner);
        liftAboveComposer();
        state.btn.el.style.display = state.enabled ? "" : "none";
        if (!state.enabled) {
          state.count = 0;
          state.btn.setCount(0);
          state.collapsed = false;
          disarm();
        }
        place();
        render();
        if (state.enabled) arm();
        else disarm();
      }
      function applyCount(next) {
        state.count = next > 0 ? Math.floor(next) : 0;
        if (state.btn) state.btn.setCount(state.count);
        return state.count;
      }
      function activate() {
        if (host && typeof host.navigateAddon === "function") {
          try {
            if (host.navigateAddon(ADDON_ID, INBOX_VIEW) !== false) return;
          } catch (e) {
          }
        }
        if (typeof console !== "undefined" && console.info) {
          console.info("[dsh-workbench-message] \u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u8DF3\u8F6C\u5230\u6D88\u606F\u6536\u4EF6\u7BB1\uFF0C\u8BF7\u5728\u5DE6\u4FA7\u5BFC\u822A\u6253\u5F00\u300C\u6D88\u606F\u300D");
        }
      }
      function detachWindowUp() {
        if (!state.onWindowUp || !win || typeof win.removeEventListener !== "function") return;
        win.removeEventListener("mouseup", state.onWindowUp);
        state.onWindowUp = null;
      }
      function eventPoint(event) {
        return {
          x: event && typeof event.clientX === "number" ? event.clientX : 0,
          y: event && typeof event.clientY === "number" ? event.clientY : 0
        };
      }
      function onDown(event) {
        if (!state.enabled || !state.btn) return;
        if (event && typeof event.button === "number" && event.button !== 0) return;
        var m = metrics();
        var point = eventPoint(event);
        state.pressed = true;
        state.dragging = false;
        state.pressX = point.x;
        state.pressY = point.y;
        state.startX = state.x;
        state.startY = state.y;
        state.size = m.size;
        disarm();
        if (state.collapsed) {
          expand();
          state.expandedByPress = true;
          state.startX = state.x;
          state.startY = state.y;
        }
        if (typeof state.btn.el.setPointerCapture === "function" && event && event.pointerId !== void 0) {
          try {
            state.btn.el.setPointerCapture(event.pointerId);
          } catch (err) {
          }
        }
        if (win && typeof win.addEventListener === "function" && !state.onWindowUp) {
          state.onWindowUp = function() {
            endPress();
          };
          win.addEventListener("mouseup", state.onWindowUp);
        }
      }
      function onMove(event) {
        if (!state.pressed) return;
        var point = eventPoint(event);
        var dx = point.x - state.pressX;
        var dy = point.y - state.pressY;
        if (!state.dragging) {
          if (Math.sqrt(dx * dx + dy * dy) < DRAG_THRESHOLD) return;
          state.dragging = true;
          state.expandedByPress = false;
          state.holdUntil = 0;
          disarm();
          if (state.btn) state.btn.setDragging(true);
        }
        var m = metrics();
        paint(geo.clampPoint(state.startX + dx, state.startY + dy, m.size, m.width, m.height), m);
      }
      function endPress() {
        if (!state.pressed) return;
        state.pressed = false;
        detachWindowUp();
        if (!state.dragging) return;
        state.dragging = false;
        if (state.btn) state.btn.setDragging(false);
        var m = metrics();
        var ratio = geo.ratioOf(state.x, state.y, m.width, m.height, m.size);
        state.rx = ratio.rx;
        state.ry = ratio.ry;
        state.hasCustom = true;
        state.collapsed = false;
        render();
        persist();
        state.justDraggedUntil = now() + JUST_DRAGGED_MS;
        arm();
      }
      function onClick() {
        if (!state.enabled) return;
        if (now() < state.justDraggedUntil) return;
        if (state.expandedByPress) {
          state.expandedByPress = false;
          expand();
          arm();
          return;
        }
        if (state.collapsed) {
          expand();
          arm();
          return;
        }
        activate();
      }
      function onEnter() {
        state.hovered = true;
        expand();
        disarm();
      }
      function onLeave() {
        state.hovered = false;
        var wait = state.holdUntil - now();
        arm(wait > 0 ? wait : state.idleSeconds * 1e3);
      }
      function onFocus() {
        state.focused = true;
        expand();
        disarm();
      }
      function onBlur() {
        state.focused = false;
        arm();
      }
      function onResize() {
        if (!state.mounted) return;
        var m = metrics();
        if (state.hasCustom && !state.collapsed) {
          var ratio = geo.ratioOf(state.x, state.y, m.width, m.height, m.size);
          state.rx = ratio.rx;
          state.ry = ratio.ry;
        }
        if (state.collapsed) state.side = geo.sideOf(basePoint(m).x, m.size, m.width);
        render();
      }
      function onEvent(event, data) {
        if (!state.btn || !state.mounted) return;
        if (event === "config") {
          applyConfig(data && data.values);
          return;
        }
        if (event === "message.read") {
          if (data && typeof data.unread === "number") applyCount(data.unread);
          return;
        }
        if (event !== "message.created") return;
        var message = data && data.message;
        if (!message || !message.id) return;
        if (state.seen.has(message.id)) return;
        state.seen.add(message.id);
        if (state.seen.size > 500) state.seen.clear();
        applyCount(state.count + 1);
        if (state.btn) state.btn.pulse();
        if (state.collapsed) {
          state.collapsed = false;
          render();
        }
        state.holdUntil = now() + HOLD_MS;
        if (!state.hovered && !state.focused && !state.dragging) arm(HOLD_MS);
      }
      function refreshCount() {
        if (!call) return Promise.resolve(state.count);
        return call("message.unreadCount", {}).then(function(body) {
          var unread = body && typeof body.unread === "number" ? body.unread : null;
          return unread === null ? state.count : applyCount(unread);
        }).catch(function() {
          return state.count;
        });
      }
      function loadConfig() {
        if (!call) return Promise.resolve(state.enabled);
        return configClient.readConfig(configApi, DOMAIN, {}, 3e4).then(function(values) {
          applyConfig(values);
          return state.enabled;
        });
      }
      function bind() {
        var el = state.btn.el;
        el.addEventListener("pointerdown", onDown);
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", endPress);
        el.addEventListener("pointercancel", endPress);
        el.addEventListener("pointerenter", onEnter);
        el.addEventListener("pointerleave", onLeave);
        el.addEventListener("focus", onFocus);
        el.addEventListener("blur", onBlur);
        if (win && typeof win.addEventListener === "function") {
          state.onResize = onResize;
          win.addEventListener("resize", state.onResize);
          state.onVisible = function() {
            if (doc.visibilityState === "visible") refreshCount();
          };
          win.addEventListener("visibilitychange", state.onVisible);
        }
      }
      function mount() {
        if (state.mounted || !doc) return state;
        injectStyles(doc);
        var root = doc.createElement("div");
        root.className = "wbm-float-root";
        root.setAttribute("data-message-float", "1");
        root.style.pointerEvents = "none";
        var btn = buttons.createButton({
          doc,
          lang: readLang(doc),
          onClick
        });
        root.appendChild(btn.el);
        state.root = root;
        state.btn = btn;
        state.mounted = true;
        place();
        liftAboveComposer();
        render();
        bind();
        if (notifier && typeof notifier.subscribe === "function") state.unsubscribe = notifier.subscribe(onEvent);
        loadConfig().then(function() {
          if (state.enabled) refreshCount();
        });
        return state;
      }
      function destroy() {
        if (state.unsubscribe) state.unsubscribe();
        state.unsubscribe = null;
        disarm();
        state.holdUntil = 0;
        detachWindowUp();
        if (win && typeof win.removeEventListener === "function") {
          if (state.onResize) win.removeEventListener("resize", state.onResize);
          if (state.onVisible) win.removeEventListener("visibilitychange", state.onVisible);
        }
        state.onResize = null;
        state.onVisible = null;
        if (state.btn) state.btn.destroy();
        if (state.root && state.root.parentNode) state.root.parentNode.removeChild(state.root);
        state.btn = null;
        state.root = null;
        state.mounted = false;
      }
      return {
        mount,
        destroy,
        refreshCount,
        applyConfig,
        readState: function() {
          return {
            mounted: state.mounted,
            count: state.count,
            enabled: state.enabled,
            position: state.corner,
            collapsed: state.collapsed,
            side: state.side,
            custom: state.hasCustom,
            customText: state.customText,
            idleSeconds: state.idleSeconds,
            edgeSnap: state.edgeSnap,
            seen: state.seen.size
          };
        }
      };
    }
    module2.exports = { createMount, STYLE_ID, DOMAIN, HOLD_MS };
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

// packages/addons/message/client/client.src.cjs
(function() {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    if (typeof console !== "undefined") console.error("[dsh-workbench-message] \u5BBF\u4E3B\u524D\u7AEF\u672A\u5C31\u7EEA\uFF0C\u65E0\u6CD5\u6CE8\u518C\u63D2\u4EF6\u754C\u9762");
    module.exports = { name: "dsh-workbench-message", inject: [], apply: function() {
    } };
    return;
  }
  var React = require("react");
  var h = React.createElement;
  var icons = require_icons2(), ICONS = icons.ICONS, Icon2 = icons.Icon, tabIcon = icons.tabIcon;
  var COPY = require_copy();
  var CSS = require_styles();
  var InboxWide = require_inbox();
  var InboxMid = require_mid();
  var InboxCompact = require_compact();
  var InboxNarrow = require_narrow();
  var StatsWide = require_stats();
  var StatsMid = require_mid2();
  var StatsCompact = require_compact2();
  var StatsNarrow = require_narrow2();
  var notifier = require_notifier();
  var floatMount = require_mount();
  function langOf(props) {
    return props.lang === "en" ? "en" : "zh";
  }
  function withCopy(Inner) {
    return function Wrapped(props) {
      var p = props || {};
      var lang = langOf(p);
      return h(Inner, Object.assign({}, p, {
        api: p.api,
        lang,
        t: p.t || COPY[lang] || COPY.zh,
        Icon: p.Icon || Icon2
      }));
    };
  }
  var Inbox2 = withCopy(InboxWide);
  var InboxMidView = withCopy(InboxMid);
  var InboxCompactView = withCopy(InboxCompact);
  var InboxNarrowView = withCopy(InboxNarrow);
  var Stats = withCopy(StatsWide);
  var StatsMidView = withCopy(StatsMid);
  var StatsCompactView = withCopy(StatsCompact);
  var StatsNarrowView = withCopy(StatsNarrow);
  var injectStyles = require_inject_styles();
  function ensureStyles() {
    injectStyles({ id: "wb-message-style", css: CSS, addon: "wb-addon-message" });
  }
  ensureStyles();
  host.registerAddon({
    id: "wb-addon-message",
    version: "0.6.2",
    icon: ICONS["message-square"],
    views: [
      {
        id: "stats",
        icon: tabIcon("chart"),
        title: { zh: "\u7EDF\u8BA1", en: "Stats" },
        component: Stats,
        display: [
          { id: "mid", when: { minWidth: 760, maxWidth: 899 }, component: StatsMidView },
          { id: "compact", when: { minWidth: 520, maxWidth: 759 }, component: StatsCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: StatsNarrowView }
        ]
      },
      {
        id: "inbox",
        icon: tabIcon("inbox"),
        title: { zh: "\u6536\u4EF6\u7BB1", en: "Inbox" },
        component: Inbox2,
        display: [
          { id: "mid", when: { minWidth: 760, maxWidth: 899 }, component: InboxMidView },
          { id: "compact", when: { minWidth: 520, maxWidth: 759 }, component: InboxCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: InboxNarrowView }
        ]
      }
    ]
  });
  try {
    notifier.start();
  } catch (e) {
    if (typeof console !== "undefined") console.warn("[dsh-workbench-message] \u63D0\u793A\u97F3\u542F\u52A8\u5931\u8D25", e);
  }
  try {
    floatMount.createMount({ doc: typeof document !== "undefined" ? document : null, win: root, host, notifier }).mount();
  } catch (e) {
    if (typeof console !== "undefined") console.warn("[dsh-workbench-message] \u60AC\u6D6E\u5165\u53E3\u542F\u52A8\u5931\u8D25", e);
  }
  module.exports = {
    name: "dsh-workbench-message",
    inject: [],
    apply: function() {
    }
  };
})();
    return module.exports;
  },
});
