// 由 scripts/build/build-addon-clients.mjs 生成；请修改对应 client/client.src.cjs 后重新构建。
window.__ModuleLoader__ = window.__ModuleLoader__ || { modules: {}, load: function (m) { this.modules[m.id] = m.factory; } };
window.__ModuleLoader__.load({
  id: "dsh-workbench-calendar",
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar.mjs
var calendar_exports = {};
__export(calendar_exports, {
  __iconData: () => __iconData,
  default: () => Calendar
});
var __iconData, Calendar;
var init_calendar = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar.mjs"() {
    init_createLucideIcon();
    __iconData = {
      name: "calendar",
      size: 24,
      node: [
        ["path", { d: "M8 2v3", key: "1ioesn" }],
        ["path", { d: "M16 2v3", key: "otl347" }],
        ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
        ["path", { d: "M3 9h18", key: "1pudct" }]
      ]
    };
    __iconData.node;
    Calendar = createLucideIcon(__iconData);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar-plus.mjs
var calendar_plus_exports = {};
__export(calendar_plus_exports, {
  __iconData: () => __iconData2,
  default: () => CalendarPlus
});
var __iconData2, CalendarPlus;
var init_calendar_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar-plus.mjs"() {
    init_createLucideIcon();
    __iconData2 = {
      name: "calendar-plus",
      size: 24,
      node: [
        ["path", { d: "M16 18h6", key: "987eiv" }],
        ["path", { d: "M16 2v3", key: "otl347" }],
        ["path", { d: "M19 15v6", key: "10aioa" }],
        ["path", { d: "M21 11.5V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h8.3", key: "jgwkxf" }],
        ["path", { d: "M3 9h18", key: "1pudct" }],
        ["path", { d: "M8 2v3", key: "1ioesn" }]
      ]
    };
    __iconData2.node;
    CalendarPlus = createLucideIcon(__iconData2);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs
var calendar_days_exports = {};
__export(calendar_days_exports, {
  __iconData: () => __iconData3,
  default: () => CalendarDays
});
var __iconData3, CalendarDays;
var init_calendar_days = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs"() {
    init_createLucideIcon();
    __iconData3 = {
      name: "calendar-days",
      size: 24,
      node: [
        ["path", { d: "M8 2v3", key: "1ioesn" }],
        ["path", { d: "M16 2v3", key: "otl347" }],
        ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
        ["path", { d: "M3 9h18", key: "1pudct" }],
        ["path", { d: "M8 13h.01", key: "1sbv64" }],
        ["path", { d: "M12 13h.01", key: "y0uutt" }],
        ["path", { d: "M16 13h.01", key: "wip0gl" }],
        ["path", { d: "M8 17h.01", key: "p3bg7i" }],
        ["path", { d: "M12 17h.01", key: "p32p05" }],
        ["path", { d: "M16 17h.01", key: "ql8jdd" }]
      ]
    };
    __iconData3.node;
    CalendarDays = createLucideIcon(__iconData3);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar-check.mjs
var calendar_check_exports = {};
__export(calendar_check_exports, {
  __iconData: () => __iconData4,
  default: () => CalendarCheck
});
var __iconData4, CalendarCheck;
var init_calendar_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar-check.mjs"() {
    init_createLucideIcon();
    __iconData4 = {
      name: "calendar-check",
      size: 24,
      node: [
        ["path", { d: "M8 2v3", key: "1ioesn" }],
        ["path", { d: "M16 2v3", key: "otl347" }],
        ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
        ["path", { d: "M3 9h18", key: "1pudct" }],
        ["path", { d: "m9 15 2 2 4-4", key: "1grp1n" }]
      ]
    };
    __iconData4.node;
    CalendarCheck = createLucideIcon(__iconData4);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
var clock_exports = {};
__export(clock_exports, {
  __iconData: () => __iconData5,
  default: () => Clock
});
var __iconData5, Clock;
var init_clock = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs"() {
    init_createLucideIcon();
    __iconData5 = {
      name: "clock",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
      ]
    };
    __iconData5.node;
    Clock = createLucideIcon(__iconData5);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
var map_pin_exports = {};
__export(map_pin_exports, {
  __iconData: () => __iconData6,
  default: () => MapPin
});
var __iconData6, MapPin;
var init_map_pin = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs"() {
    init_createLucideIcon();
    __iconData6 = {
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
    __iconData6.node;
    MapPin = createLucideIcon(__iconData6);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
var users_exports = {};
__export(users_exports, {
  __iconData: () => __iconData7,
  default: () => Users
});
var __iconData7, Users;
var init_users = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs"() {
    init_createLucideIcon();
    __iconData7 = {
      name: "users",
      size: 24,
      node: [
        ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
        ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
        ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
        ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
      ]
    };
    __iconData7.node;
    Users = createLucideIcon(__iconData7);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs
var plus_exports = {};
__export(plus_exports, {
  __iconData: () => __iconData8,
  default: () => Plus
});
var __iconData8, Plus;
var init_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs"() {
    init_createLucideIcon();
    __iconData8 = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }]
      ]
    };
    __iconData8.node;
    Plus = createLucideIcon(__iconData8);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
var chevron_left_exports = {};
__export(chevron_left_exports, {
  __iconData: () => __iconData9,
  default: () => ChevronLeft
});
var __iconData9, ChevronLeft;
var init_chevron_left = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs"() {
    init_createLucideIcon();
    __iconData9 = {
      name: "chevron-left",
      size: 24,
      node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
    };
    __iconData9.node;
    ChevronLeft = createLucideIcon(__iconData9);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
var chevron_right_exports = {};
__export(chevron_right_exports, {
  __iconData: () => __iconData10,
  default: () => ChevronRight
});
var __iconData10, ChevronRight;
var init_chevron_right = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs"() {
    init_createLucideIcon();
    __iconData10 = {
      name: "chevron-right",
      size: 24,
      node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
    };
    __iconData10.node;
    ChevronRight = createLucideIcon(__iconData10);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs
var pencil_exports = {};
__export(pencil_exports, {
  __iconData: () => __iconData11,
  default: () => Pencil
});
var __iconData11, Pencil;
var init_pencil = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs"() {
    init_createLucideIcon();
    __iconData11 = {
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
    __iconData11.node;
    Pencil = createLucideIcon(__iconData11);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData12, Trash;
var init_trash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs"() {
    init_createLucideIcon();
    __iconData12 = {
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
    __iconData12.node;
    Trash = createLucideIcon(__iconData12);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
var __iconData14, TriangleExclamationPoint;
var init_triangle_exclamation_point = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs"() {
    init_createLucideIcon();
    __iconData14 = {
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
    __iconData14.node;
    TriangleExclamationPoint = createLucideIcon(__iconData14);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/alert-triangle.mjs
var alert_triangle_exports = {};
__export(alert_triangle_exports, {
  default: () => TriangleExclamationPoint
});
var init_alert_triangle = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/alert-triangle.mjs"() {
    init_triangle_exclamation_point();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs
var database_exports = {};
__export(database_exports, {
  __iconData: () => __iconData15,
  default: () => Database
});
var __iconData15, Database;
var init_database = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs"() {
    init_createLucideIcon();
    __iconData15 = {
      name: "database",
      size: 24,
      node: [
        ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
        ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
        ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
      ]
    };
    __iconData15.node;
    Database = createLucideIcon(__iconData15);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs
var list_exports = {};
__export(list_exports, {
  __iconData: () => __iconData16,
  default: () => List
});
var __iconData16, List;
var init_list = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs"() {
    init_createLucideIcon();
    __iconData16 = {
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
    __iconData16.node;
    List = createLucideIcon(__iconData16);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs
var sliders_horizontal_exports = {};
__export(sliders_horizontal_exports, {
  __iconData: () => __iconData17,
  default: () => SlidersHorizontal
});
var __iconData17, SlidersHorizontal;
var init_sliders_horizontal = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs"() {
    init_createLucideIcon();
    __iconData17 = {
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
    __iconData17.node;
    SlidersHorizontal = createLucideIcon(__iconData17);
  }
});

// packages/addons/calendar/client/ui/icons.cjs
var require_icons2 = __commonJS({
  "packages/addons/calendar/client/ui/icons.cjs"(exports2, module2) {
    "use strict";
    var icons = require_icons();
    var set = icons.create("wbca", {
      "calendar": (init_calendar(), __toCommonJS(calendar_exports)).default,
      "calendar-plus": (init_calendar_plus(), __toCommonJS(calendar_plus_exports)).default,
      "calendar-days": (init_calendar_days(), __toCommonJS(calendar_days_exports)).default,
      "calendar-check": (init_calendar_check(), __toCommonJS(calendar_check_exports)).default,
      "clock": (init_clock(), __toCommonJS(clock_exports)).default,
      "map-pin": (init_map_pin(), __toCommonJS(map_pin_exports)).default,
      "users": (init_users(), __toCommonJS(users_exports)).default,
      "plus": (init_plus(), __toCommonJS(plus_exports)).default,
      "chevron-left": (init_chevron_left(), __toCommonJS(chevron_left_exports)).default,
      "chevron-right": (init_chevron_right(), __toCommonJS(chevron_right_exports)).default,
      "pencil": (init_pencil(), __toCommonJS(pencil_exports)).default,
      "trash-2": (init_trash_2(), __toCommonJS(trash_2_exports)).default,
      "refresh-cw": (init_refresh_cw(), __toCommonJS(refresh_cw_exports)).default,
      "alert-triangle": (init_alert_triangle(), __toCommonJS(alert_triangle_exports)).default,
      "database": (init_database(), __toCommonJS(database_exports)).default,
      "list": (init_list(), __toCommonJS(list_exports)).default,
      "sliders-horizontal": (init_sliders_horizontal(), __toCommonJS(sliders_horizontal_exports)).default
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
    var React = require("react");
    var h = React.createElement;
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

// packages/addons/calendar/client/ui/styles.cjs
var require_styles = __commonJS({
  "packages/addons/calendar/client/ui/styles.cjs"(exports2, module2) {
    "use strict";
    var base = require_client_base_styles()("wbca");
    var SHELL = [
      // 壳根：唯一的高度与容器查询上下文；内部只有「顶栏 / 日期区 / 滚动页」三段。
      ".wbca-shell{container-type:inline-size;container-name:wbca;display:flex;flex-direction:column;width:100%;height:100%;min-height:0;overflow:hidden;background:var(--wb-surface);color:var(--wb-text)}",
      ".wbca-top{flex:none;display:flex;align-items:center;gap:6px;padding:10px 12px;min-height:48px;border-bottom:1px solid var(--wb-line);background:var(--wb-card)}",
      ".wbca-top-title{flex:1;min-width:0;font-size:16px;font-weight:600;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".wbca-top-sub{font-size:12px;color:var(--wb-muted);white-space:nowrap}",
      ".wbca-iconbtn{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:40px;min-height:40px;padding:0 8px;border:0;border-radius:8px;background:transparent;color:var(--wb-text);font:inherit;font-size:13px;cursor:pointer}",
      ".wbca-iconbtn:hover,.wbca-iconbtn:focus-visible{background:var(--wb-surface);outline:0;box-shadow:inset 0 0 0 1px var(--wb-border)}",
      '.wbca-iconbtn[data-primary="1"]{background:var(--wb-accent);color:var(--wb-card)}',
      ".wbca-iconbtn[disabled]{opacity:.5;cursor:default}",
      ".wbca-page{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:10px 10px 16px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}",
      // 分段切换：日/周/月。只有分段项允许横滑，不挂常驻筛选 chip。
      ".wbca-seg{flex:none;display:flex;gap:2px;padding:2px;border-radius:8px;background:var(--wb-surface);border:1px solid var(--wb-line)}",
      ".wbca-seg-btn{min-height:32px;min-width:44px;padding:0 12px;border:0;border-radius:6px;background:transparent;color:var(--wb-muted);font:inherit;font-size:13px;cursor:pointer}",
      '.wbca-seg-btn[data-active="1"]{background:var(--wb-card);color:var(--wb-text);font-weight:600;box-shadow:0 1px 2px color-mix(in oklab,var(--wb-line) 40%,transparent)}',
      ".wbca-seg-btn:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbca-datebar{flex:none;border-bottom:1px solid var(--wb-line);background:var(--wb-card);padding:2px 0}",
      // 窄档第二行：分段切换在上、日期条在下，同属换主平面结构的一行。
      ".wbca-dateside{flex:none;display:flex;flex-direction:column;gap:4px;border-bottom:1px solid var(--wb-line);background:var(--wb-card);padding:6px 8px 2px}"
    ];
    var AGENDA = [
      ".wbca-agenda{display:flex;flex-direction:column;gap:8px}",
      ".wbca-dayhead{display:flex;align-items:baseline;gap:8px;font-size:13px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
      ".wbca-dayhead b{font-size:15px;color:var(--wb-text);font-weight:600}",
      // 全天事件：横条置顶，不参与时间轴定位。
      ".wbca-allday{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;background:color-mix(in oklab,var(--wb-accent) 10%,var(--wb-card));border:1px solid color-mix(in oklab,var(--wb-accent) 28%,var(--wb-line));font-size:13px}",
      ".wbca-allday-tag{flex:none;font-size:11px;padding:1px 6px;border-radius:999px;background:color-mix(in oklab,var(--wb-accent) 18%,transparent);color:var(--wb-accent)}",
      // 事件卡：左侧时间刻度 + 色条 + 标题/地点。min-height 44 保证触控命中。
      ".wbca-ev{position:relative;display:flex;gap:10px;width:100%;min-height:44px;padding:8px 10px 8px 12px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-card);color:inherit;font:inherit;text-align:left;cursor:pointer}",
      ".wbca-ev:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      '.wbca-ev[data-active="1"]{border-color:color-mix(in oklab,var(--wb-accent) 55%,var(--wb-line))}',
      '.wbca-ev[data-muted="1"]{opacity:.72}',
      ".wbca-ev-bar{position:absolute;left:0;top:8px;bottom:8px;width:2px;border-radius:2px;background:var(--wb-accent)}",
      ".wbca-ev-time{flex:none;width:46px;padding-top:1px;font-size:12px;line-height:1.4;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
      ".wbca-ev-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}",
      ".wbca-ev-title{font-size:14px;font-weight:600;line-height:1.35;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
      ".wbca-ev-meta{display:flex;flex-wrap:wrap;gap:6px 10px;font-size:12px;color:var(--wb-muted);line-height:1.4}",
      ".wbca-ev-meta span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}",
      ".wbca-ev-dot{flex:none;width:8px;height:8px;margin-top:6px;border-radius:50%}",
      ".wbca-ev-extra{display:flex;flex-direction:column;gap:4px;margin-top:4px;padding-top:6px;border-top:1px dashed var(--wb-line);font-size:12px;color:var(--wb-muted);overflow-wrap:anywhere}",
      ".wbca-ev-actions{display:flex;gap:8px;margin-top:6px}",
      // 重叠事件：同一行最多两列；第三件起进「+N」，点开就地铺开。
      ".wbca-cluster{display:flex;flex-direction:column;gap:6px}",
      ".wbca-cluster[data-cols='2']{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}",
      ".wbca-cluster[data-cols='2'] .wbca-ev-time{width:38px}",
      ".wbca-more{align-self:flex-start;min-height:40px;padding:0 12px;border:1px dashed var(--wb-line);border-radius:8px;background:transparent;color:var(--wb-muted);font:inherit;font-size:12px;cursor:pointer}",
      ".wbca-more:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}"
    ];
    var WEEK = [
      // 七段周议程：段头一行（星期 + 日期 + 计数），段体是当天 agenda。
      ".wbca-week{display:flex;flex-direction:column;gap:8px}",
      ".wbca-week-seg{border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-card);overflow:hidden}",
      '.wbca-week-seg[data-today="1"]{border-color:color-mix(in oklab,var(--wb-accent) 45%,var(--wb-line))}',
      ".wbca-week-head{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;padding:8px 10px;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}",
      ".wbca-week-head:focus-visible{outline:2px solid var(--wb-accent);outline-offset:-2px}",
      ".wbca-week-day{flex:none;width:44px;font-size:12px;color:var(--wb-muted)}",
      ".wbca-week-num{font-size:15px;font-weight:600;color:var(--wb-text);font-variant-numeric:tabular-nums}",
      ".wbca-week-sum{flex:1;min-width:0;font-size:12px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".wbca-week-body{padding:2px 8px 10px}",
      // 760–899 的七列周视图：每天一列，事件块按时间排。
      ".wbca-cols{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:start}",
      ".wbca-col{display:flex;flex-direction:column;gap:6px;min-width:0}",
      ".wbca-col-head{display:flex;flex-direction:column;gap:1px;padding:6px 4px;border-radius:8px;text-align:center;font-size:12px;color:var(--wb-muted)}",
      '.wbca-col[data-today="1"] .wbca-col-head{background:color-mix(in oklab,var(--wb-accent) 12%,transparent);color:var(--wb-accent)}',
      ".wbca-col-num{font-size:15px;font-weight:600;color:var(--wb-text);font-variant-numeric:tabular-nums}",
      '.wbca-col[data-today="1"] .wbca-col-num{color:var(--wb-accent)}',
      ".wbca-col-body{display:flex;flex-direction:column;gap:4px}",
      ".wbca-block{display:flex;flex-direction:column;gap:2px;width:100%;min-height:36px;padding:5px 6px;border:1px solid var(--wb-line);border-left-width:3px;border-radius:6px;background:var(--wb-card);color:inherit;font:inherit;text-align:left;cursor:pointer}",
      ".wbca-block:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbca-block-time{font-size:11px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
      ".wbca-block-title{font-size:12px;line-height:1.3;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}"
    ];
    var MONTH = [
      // 月跨度 = 「有事件的日期」清单 + 当日议程；不做 7×6 格子。
      ".wbca-month{display:flex;flex-direction:column;gap:6px}",
      ".wbca-month-row{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:8px 10px;border:1px solid var(--wb-line);border-radius:8px;background:var(--wb-card);color:inherit;font:inherit;text-align:left;cursor:pointer}",
      '.wbca-month-row[data-active="1"]{border-color:color-mix(in oklab,var(--wb-accent) 55%,var(--wb-line));background:color-mix(in oklab,var(--wb-accent) 8%,var(--wb-card))}',
      ".wbca-month-row:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbca-month-date{flex:none;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}",
      ".wbca-month-week{flex:none;font-size:12px;color:var(--wb-muted)}",
      ".wbca-month-title{flex:1;min-width:0;font-size:12px;color:var(--wb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".wbca-month-count{flex:none;font-size:11px;padding:1px 7px;border-radius:999px;background:var(--wb-surface);color:var(--wb-muted)}"
    ];
    var CALENDARS = [
      ".wbca-cal-card{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;padding:10px 12px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-card);color:inherit;font:inherit;text-align:left}",
      ".wbca-cal-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}",
      ".wbca-cal-name{font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbca-cal-meta{font-size:12px;color:var(--wb-muted)}",
      ".wbca-cal-acts{display:flex;gap:4px;flex:none}",
      ".wbca-cal-swatch{flex:none;width:10px;height:10px;border-radius:50%}"
    ];
    var DATEBAR = [
      ".wbca-datetools{display:flex;align-items:center;gap:6px;padding:0 2px}",
      ".wbca-datetools-label{flex:1;min-width:0;font-size:12px;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbca-day{display:flex;flex-direction:column;align-items:center;gap:1px;min-width:34px;padding:2px 0}",
      ".wbca-day-w{font-size:10px;line-height:1.2;color:var(--wb-muted);font-weight:400}",
      ".wbca-day-n{font-size:15px;line-height:1.15;font-variant-numeric:tabular-nums}",
      ".wbca-day-dot{width:5px;height:5px;border-radius:50%;background:var(--wb-accent)}",
      ".wbca-day-dot[data-n='0']{visibility:hidden}",
      ".wbca-day-mark{display:block;width:16px;height:2px;border-radius:1px;background:var(--wb-accent)}",
      ".wbstrip-chip[data-active='1'] .wbca-day-w{color:var(--wb-accent)}"
    ];
    var CONFIG = [
      ".wbca-config{display:flex;flex-direction:column;gap:12px}",
      ".wbca-config-sec{display:flex;flex-direction:column;gap:6px}",
      ".wbca-config-sec h3{margin:0;font-size:13px}",
      ".wbca-kv-row{display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:2px 0}",
      ".wbca-kv-key{color:var(--wb-muted)}",
      ".wbca-kv-val{font-variant-numeric:tabular-nums}",
      ".wbca-kv{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;font-size:13px}",
      ".wbca-kv dt{color:var(--wb-muted)}",
      ".wbca-kv dd{margin:0;font-variant-numeric:tabular-nums}",
      ".wbca-ul{margin:0;padding-left:18px;font-size:12px;line-height:1.6;color:var(--wb-muted)}"
    ];
    var FORM = [
      ".wbca-form{display:flex;flex-direction:column;gap:12px}",
      ".wbca-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}",
      ".wbca-form .wbca-field{margin:0}",
      ".wbca-input,.wbca-textarea{box-sizing:border-box;width:100%;min-height:40px;padding:8px 10px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:var(--wb-text);font:inherit;font-size:16px}",
      ".wbca-textarea{min-height:72px;resize:vertical;font-size:14px}",
      ".wbca-input:focus-visible,.wbca-textarea:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbca-form-hint{font-size:12px;color:var(--wb-muted)}",
      ".wbca-form-error{font-size:12px;color:var(--wb-danger)}",
      ".wbca-check{display:flex;align-items:center;gap:8px;min-height:40px;font-size:13px}",
      ".wbca-check input{width:20px;height:20px;accent-color:var(--wb-accent)}"
    ];
    var PANELS = [
      ".wbca-detail{display:flex;flex-direction:column;gap:10px;font-size:13px}",
      ".wbca-detail-title{font-size:16px;font-weight:600;line-height:1.35;overflow-wrap:anywhere}",
      ".wbca-detail-row{display:flex;gap:8px;align-items:flex-start;color:var(--wb-muted)}",
      ".wbca-detail-row b{flex:none;width:40px;font-weight:400;color:var(--wb-muted)}",
      ".wbca-detail-row span{flex:1;min-width:0;color:var(--wb-text);overflow-wrap:anywhere}",
      ".wbca-detail-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}",
      ".wbca-pick{display:flex;flex-direction:column;gap:4px}",
      ".wbca-pick-row{display:flex;align-items:center;gap:10px;min-height:44px;padding:4px 2px;font-size:13px}",
      ".wbca-pick-row input{width:20px;height:20px;accent-color:var(--wb-accent)}",
      ".wbca-pick-dot{width:10px;height:10px;border-radius:50%}"
    ];
    var NARROW_PIXELS = [
      "@container wbca (max-width:519px){.wbca-page{padding:8px 8px 12px;gap:10px}.wbca-ev-time{width:42px}.wbca-ev{padding:8px 8px 8px 10px}.wbca-ev-title{font-size:13px}.wbca-top{padding:10px 10px;min-height:46px}.wbca-top-title{font-size:15px}.wbca-allday{font-size:12px}.wbca-week-day{width:40px}}",
      "@container wbca (min-width:520px) and (max-width:759px){.wbca-page{padding:10px 12px 16px}.wbca-ev-title{font-size:14px}}",
      "@container wbca (min-width:760px){.wbca-page{padding:12px 14px 18px}.wbca-ev-time{width:52px}}"
    ];
    module2.exports = [].concat(
      base,
      SHELL,
      AGENDA,
      WEEK,
      MONTH,
      DATEBAR,
      CALENDARS,
      CONFIG,
      FORM,
      PANELS,
      NARROW_PIXELS,
      require_scroll_strip().styles,
      require_sticky_bar().styles,
      require_panel_host().styles,
      require_state_panel().styles,
      require_section_fold().css,
      require_number_field().styles,
      require_card_list().styles
    ).join("\n");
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

// packages/addons/calendar/client/ui/store.cjs
var require_store = __commonJS({
  "packages/addons/calendar/client/ui/store.cjs"(exports2, module2) {
    "use strict";
    function create(initial) {
      var state = initial;
      var listeners = [];
      function get() {
        return state;
      }
      function set(patch) {
        var next = typeof patch === "function" ? Object.assign({}, state, patch(state)) : Object.assign({}, state, patch);
        if (next === state) return;
        state = next;
        var list = listeners.slice();
        for (var i = 0; i < list.length; i += 1) {
          try {
            list[i]();
          } catch (error) {
            if (typeof console !== "undefined") console.error("[calendar-store] \u8BA2\u9605\u8005\u629B\u9519", error);
          }
        }
      }
      function subscribe(fn) {
        listeners.push(fn);
        return function() {
          var index = listeners.indexOf(fn);
          if (index >= 0) listeners.splice(index, 1);
        };
      }
      return { get, set, subscribe };
    }
    function useSnapshot(React, store) {
      var pair = React.useState(0);
      var bump = pair[1];
      React.useEffect(function() {
        return store.subscribe(function() {
          bump(function(n) {
            return n + 1;
          });
        });
      }, []);
      return store.get();
    }
    module2.exports = { create, useSnapshot };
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

// packages/addons/calendar/client/ui/common.cjs
var require_common = __commonJS({
  "packages/addons/calendar/client/ui/common.cjs"(exports2, module2) {
    "use strict";
    module2.exports = require_client_common()("wbca");
  }
});

// packages/addons/calendar/client/ui/format.cjs
var require_format = __commonJS({
  "packages/addons/calendar/client/ui/format.cjs"(exports2, module2) {
    "use strict";
    function pad(n) {
      return String(n).length < 2 ? "0" + n : String(n);
    }
    function keyOf(ts) {
      var d = new Date(Number(ts) || 0);
      return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    }
    function startOfDay(key) {
      var parts = String(key || "").split("-");
      return new Date(Number(parts[0]) || 1970, Number(parts[1]) - 1 || 0, Number(parts[2]) || 1).getTime();
    }
    function addDays(key, n) {
      var d = new Date(startOfDay(key));
      d.setDate(d.getDate() + n);
      return keyOf(d.getTime());
    }
    function weekStart(key) {
      var d = new Date(startOfDay(key));
      var offset = (d.getDay() + 6) % 7;
      d.setDate(d.getDate() - offset);
      return keyOf(d.getTime());
    }
    function weekDays(key) {
      var out = [];
      var start = weekStart(key);
      for (var i = 0; i < 7; i += 1) out.push(addDays(start, i));
      return out;
    }
    function monthStart(key) {
      return String(key).slice(0, 7) + "-01";
    }
    function monthNext(key) {
      var parts = String(key).split("-");
      var year = Number(parts[0]);
      var month = Number(parts[1]);
      if (month === 12) return year + 1 + "-01-01";
      return year + "-" + pad(month + 1) + "-01";
    }
    function shiftMonth(key, n) {
      var parts = String(key).split("-");
      var d = new Date(Number(parts[0]), Number(parts[1]) - 1 + n, 1);
      return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-01";
    }
    function daysInMonth(key) {
      var parts = String(key).split("-");
      return new Date(Number(parts[0]), Number(parts[1]), 0).getDate();
    }
    function todayKey() {
      return keyOf(Date.now());
    }
    function isToday(key) {
      return key === todayKey();
    }
    function fmtTime(ts, lang) {
      if (!ts) return "\u2014";
      var d = new Date(Number(ts));
      if (lang === "en") return pad(d.getHours()) + ":" + pad(d.getMinutes());
      return pad(d.getHours()) + ":" + pad(d.getMinutes());
    }
    function weekdayLabel(key, lang) {
      var names = lang === "en" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u65E5"];
      var d = new Date(startOfDay(key));
      return names[(d.getDay() + 6) % 7];
    }
    function fmtDay(key, lang) {
      var d = new Date(startOfDay(key));
      if (lang === "en") return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " " + weekdayLabel(key, lang);
      return d.getMonth() + 1 + "\u6708" + d.getDate() + "\u65E5 \u5468" + weekdayLabel(key, lang);
    }
    function fmtMonth(key, lang) {
      var parts = String(key).split("-");
      if (lang === "en") return new Date(Number(parts[0]), Number(parts[1]) - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
      return parts[0] + "\u5E74" + Number(parts[1]) + "\u6708";
    }
    function fmtWeekRange(key, lang) {
      var days = weekDays(key);
      var from = days[0];
      var to = days[6];
      if (lang === "en") {
        return new Date(startOfDay(from)).toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " \u2013 " + new Date(startOfDay(to)).toLocaleDateString("en-US", { month: "short", day: "numeric" });
      }
      var a = String(from).split("-");
      var b = String(to).split("-");
      var head = a[1] === b[1] ? a[1] + "\u6708" + Number(a[2]) : a[1] + "\u6708" + Number(a[2]);
      return head + "\u65E5 \u2013 " + (a[1] === b[1] ? "" : b[1] + "\u6708") + Number(b[2]) + "\u65E5";
    }
    function toLocalInput(ts) {
      var d = new Date(Number(ts) || Date.now());
      return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes());
    }
    function fromLocalInput(value) {
      if (!value) return NaN;
      var m = String(value).match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
      if (!m) return NaN;
      return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), 0, 0).getTime();
    }
    function atTime(key, hour) {
      var d = new Date(startOfDay(key));
      d.setHours(hour || 10, 0, 0, 0);
      return d.getTime();
    }
    module2.exports = {
      pad,
      keyOf,
      startOfDay,
      addDays,
      weekStart,
      weekDays,
      monthStart,
      monthNext,
      shiftMonth,
      daysInMonth,
      todayKey,
      isToday,
      fmtTime,
      weekdayLabel,
      fmtDay,
      fmtMonth,
      fmtWeekRange,
      toLocalInput,
      fromLocalInput,
      atTime
    };
  }
});

// packages/addons/calendar/client/views/events/store.cjs
var require_store2 = __commonJS({
  "packages/addons/calendar/client/views/events/store.cjs"(exports2, module2) {
    "use strict";
    var panelHost = require_panel_host();
    var storeLib = require_store();
    var common = require_common();
    var F = require_format();
    var DAY = 864e5;
    var bus = storeLib.create({
      anchor: F.todayKey(),
      span: "day",
      // 用户手动切过跨度之后，跨壳一路沿用他的选择；没切过时各档给自己的默认（日/周）。
      spanPicked: false,
      calendars: [],
      calendarsLoaded: false,
      list: { loading: false, error: "", items: [] },
      fetched: null,
      hiddenCal: {},
      expanded: {},
      clusterOpen: {},
      weekOpen: {},
      detail: {},
      msg: null,
      saving: false,
      scroll: 0
    });
    var panels = panelHost.createStore();
    var apiRef = null;
    var seq = 0;
    var calendarSeq = 0;
    function get() {
      return bus.get();
    }
    function set(patch) {
      bus.set(patch);
    }
    function clearMsg() {
      bus.set({ msg: null });
    }
    function note(kind, text) {
      bus.set({ msg: { kind, text } });
    }
    function windowFor(anchor, span) {
      var dayStart = F.startOfDay(anchor);
      if (span === "week") {
        var weekFrom = F.startOfDay(F.weekStart(anchor));
        return { from: weekFrom - 7 * DAY, to: weekFrom + 21 * DAY };
      }
      if (span === "month") {
        var monthFrom = F.startOfDay(F.monthStart(anchor));
        return { from: monthFrom - 7 * DAY, to: monthFrom + 37 * DAY };
      }
      return { from: dayStart - 7 * DAY, to: dayStart + 14 * DAY };
    }
    var PREFETCH_DAYS = 14;
    function fetchRange(want) {
      return { from: want.from - PREFETCH_DAYS * DAY, to: want.to + PREFETCH_DAYS * DAY };
    }
    function covers(fetched, want) {
      return !!(fetched && fetched.from <= want.from && fetched.to >= want.to);
    }
    function loadCalendars(api) {
      if (get().calendarsLoaded || !api) return;
      var my = ++calendarSeq;
      common.call(api, "calendar.calendarList", {}).then(function(res) {
        if (my !== calendarSeq) return;
        bus.set({ calendars: res && res.items || [], calendarsLoaded: true });
      }).catch(function(e) {
        if (my !== calendarSeq) return;
        bus.set({ calendarsLoaded: true });
        note("error", common.errText(e));
      });
    }
    function loadWindow(api, force) {
      if (!api) return;
      var st = get();
      var want = windowFor(st.anchor, st.span);
      if (!force && covers(st.fetched, want)) return;
      var range = fetchRange(want);
      var my = ++seq;
      bus.set({ list: { loading: true, error: st.list.error, items: st.list.items } });
      common.call(api, "calendar.eventsBetween", { from: range.from, to: range.to, limit: 500 }).then(function(res) {
        if (my !== seq) return;
        bus.set({
          list: { loading: false, error: "", items: res && res.items || [] },
          fetched: { from: Number(res && res.from) || range.from, to: Number(res && res.to) || range.to }
        });
      }).catch(function(e) {
        if (my !== seq) return;
        bus.set({ list: { loading: false, error: common.errText(e), items: st.list.items } });
      });
    }
    function ensure(api) {
      if (!api) return;
      if (apiRef !== api) {
        apiRef = api;
        panels.closeAll();
        bus.set({
          fetched: null,
          calendarsLoaded: false,
          calendars: [],
          list: { loading: false, error: "", items: [] },
          detail: {}
        });
      }
      loadCalendars(api);
      loadWindow(api, false);
    }
    function selectDate(key) {
      if (!key || key === get().anchor) return;
      bus.set({ anchor: key });
    }
    function setSpan(span) {
      if (["day", "week", "month"].indexOf(span) < 0) return;
      if (span === get().span) return;
      bus.set({ span, spanPicked: true });
    }
    function applyDefaultSpan(span) {
      var st = get();
      if (st.spanPicked || !span || st.span === span) return;
      bus.set({ span });
    }
    function stepPeriod(dir) {
      var st = get();
      var delta = Number(dir) < 0 ? -1 : 1;
      if (st.span === "month") bus.set({ anchor: F.shiftMonth(st.anchor, delta) });
      else bus.set({ anchor: F.addDays(st.anchor, st.span === "week" ? 7 * delta : delta) });
    }
    function goToday() {
      bus.set({ anchor: F.todayKey() });
    }
    function toggleCalendar(id) {
      var next = Object.assign({}, get().hiddenCal);
      if (next[id]) delete next[id];
      else next[id] = true;
      bus.set({ hiddenCal: next });
    }
    function toggleExpanded(id) {
      var next = Object.assign({}, get().expanded);
      if (next[id]) delete next[id];
      else next[id] = true;
      bus.set({ expanded: next });
    }
    function toggleCluster(key) {
      var next = Object.assign({}, get().clusterOpen);
      if (next[key]) delete next[key];
      else next[key] = true;
      bus.set({ clusterOpen: next });
    }
    function toggleWeek(key) {
      var st = get();
      var next = Object.assign({}, st.weekOpen);
      var open = next[key] !== void 0 ? next[key] : key === st.anchor;
      next[key] = !open;
      bus.set({ weekOpen: next });
    }
    function setScroll(top) {
      bus.set({ scroll: Number(top) || 0 });
    }
    function getScroll() {
      return get().scroll;
    }
    function loadDetail(api, id, force) {
      if (!api || !id) return;
      var cache = get().detail || {};
      var current = cache[id];
      if (!force && current && (current.loading || current.data)) return;
      var next = Object.assign({}, cache);
      next[id] = { loading: true, error: "", data: current ? current.data : null };
      bus.set({ detail: next });
      common.call(api, "calendar.eventGet", { id }).then(function(res) {
        var out = Object.assign({}, get().detail || {});
        out[id] = { loading: false, error: "", data: res };
        bus.set({ detail: out });
      }).catch(function(e) {
        var out = Object.assign({}, get().detail || {});
        out[id] = { loading: false, error: common.errText(e), data: current ? current.data : null };
        bus.set({ detail: out });
      });
    }
    function refreshWindow(api) {
      loadWindow(api, true);
    }
    function createEvent(api, input) {
      if (!api) return Promise.reject(new Error("\u5BBF\u4E3B\u672A\u5C31\u7EEA"));
      bus.set({ saving: true });
      return common.call(api, "calendar.eventCreate", input).then(function(res) {
        bus.set({ saving: false });
        if (res && res.startAt !== void 0) bus.set({ anchor: F.keyOf(res.startAt) });
        loadWindow(api, true);
        note("ok", "\u5DF2\u521B\u5EFA");
        return res;
      }).catch(function(e) {
        bus.set({ saving: false });
        throw e;
      });
    }
    function updateEvent(api, id, patch) {
      if (!api) return Promise.reject(new Error("\u5BBF\u4E3B\u672A\u5C31\u7EEA"));
      bus.set({ saving: true });
      return common.call(api, "calendar.eventUpdate", Object.assign({ id }, patch)).then(function(res) {
        bus.set({ saving: false });
        if (res && res.startAt !== void 0) bus.set({ anchor: F.keyOf(res.startAt) });
        if (res && res.id) loadDetail(api, res.id, true);
        loadWindow(api, true);
        return res;
      }).catch(function(e) {
        bus.set({ saving: false });
        throw e;
      });
    }
    function removeEvent(api, id) {
      if (!api) return Promise.reject(new Error("\u5BBF\u4E3B\u672A\u5C31\u7EEA"));
      return common.call(api, "calendar.eventDelete", { id }).then(function() {
        panels.closeAll();
        loadWindow(api, true);
        note("ok", "\u5DF2\u5220\u9664");
      }).catch(function(e) {
        throw e;
      });
    }
    module2.exports = {
      bus,
      panels,
      get,
      set,
      note,
      clearMsg,
      windowFor,
      covers,
      ensure,
      loadWindow,
      loadCalendars,
      selectDate,
      setSpan,
      applyDefaultSpan,
      stepPeriod,
      goToday,
      toggleCalendar,
      toggleExpanded,
      toggleCluster,
      toggleWeek,
      setScroll,
      getScroll,
      loadDetail,
      refreshWindow,
      createEvent,
      updateEvent,
      removeEvent
    };
  }
});

// packages/addons/calendar/client/views/events/controller.cjs
var require_controller = __commonJS({
  "packages/addons/calendar/client/views/events/controller.cjs"(exports2, module2) {
    "use strict";
    var storeLib = require_store();
    var store = require_store2();
    var F = require_format();
    var DAY = 864e5;
    function visibleEvents(state) {
      var hidden = state.hiddenCal || {};
      return (state.list && state.list.items || []).filter(function(ev) {
        return !hidden[ev.calendarId];
      });
    }
    function eventsOn(items, key) {
      var from = F.startOfDay(key);
      var to = from + DAY;
      return items.filter(function(ev) {
        var start = Number(ev.startAt) || 0;
        var end = Math.max(Number(ev.endAt) || 0, start);
        return start < to && end >= from;
      }).sort(function(a, b) {
        if (!!a.allDay !== !!b.allDay) return a.allDay ? -1 : 1;
        return (Number(a.startAt) || 0) - (Number(b.startAt) || 0) || String(a.title || "").localeCompare(String(b.title || ""));
      });
    }
    function countByDay(items) {
      var out = {};
      items.forEach(function(ev) {
        var start = Number(ev.startAt) || 0;
        var end = Math.max(Number(ev.endAt) || 0, start);
        var key = F.keyOf(start);
        var last = F.keyOf(Math.max(end - 1, start));
        var guard = 0;
        while (key <= last && guard < 62) {
          out[key] = (out[key] || 0) + 1;
          key = F.addDays(key, 1);
          guard += 1;
        }
      });
      return out;
    }
    function useEvents(React, props) {
      var state = storeLib.useSnapshot(React, store.bus);
      React.useEffect(
        function() {
          store.ensure(props.api);
        },
        [props.api, state.anchor, state.span]
      );
      var items = visibleEvents(state);
      var counts = countByDay(items);
      var calendars = state.calendars || [];
      var calendarMap = {};
      calendars.forEach(function(item) {
        calendarMap[item.id] = item;
      });
      function monthDays() {
        var start = F.monthStart(state.anchor);
        var total = F.daysInMonth(state.anchor);
        var out = [];
        for (var i = 1; i <= total; i += 1) {
          var key = start.slice(0, 7) + "-" + F.pad(i);
          var list = eventsOn(items, key);
          if (list.length) out.push({ key, count: list.length, first: list[0] });
        }
        return out;
      }
      var actions = {
        ensure: function() {
          store.ensure(props.api);
        },
        selectDate: store.selectDate,
        setSpan: store.setSpan,
        applyDefaultSpan: store.applyDefaultSpan,
        stepPeriod: store.stepPeriod,
        goToday: store.goToday,
        toggleCalendar: store.toggleCalendar,
        toggleExpanded: store.toggleExpanded,
        toggleCluster: store.toggleCluster,
        toggleWeek: store.toggleWeek,
        setScroll: store.setScroll,
        getScroll: store.getScroll,
        loadDetail: function(id, force) {
          store.loadDetail(props.api, id, force);
        },
        refresh: function() {
          store.refreshWindow(props.api);
        },
        closeAll: function() {
          store.panels.closeAll();
        },
        clearMsg: store.clearMsg,
        createEvent: function(input) {
          return store.createEvent(props.api, input);
        },
        updateEvent: function(id, patch) {
          return store.updateEvent(props.api, id, patch);
        },
        removeEvent: function(id) {
          return store.removeEvent(props.api, id);
        }
      };
      return {
        state,
        actions,
        panels: store.panels,
        items,
        counts,
        calendars,
        calendarOf: function(id) {
          return calendarMap[id] || null;
        },
        eventsOn: function(key) {
          return eventsOn(items, key);
        },
        monthDays,
        weekDays: F.weekDays(state.anchor),
        hasCalendars: calendars.length > 0
      };
    }
    module2.exports = { useEvents, eventsOn, countByDay, visibleEvents };
  }
});

// packages/addons/calendar/client/views/events/frame.cjs
var require_frame = __commonJS({
  "packages/addons/calendar/client/views/events/frame.cjs"(exports2, module2) {
    "use strict";
    var PS = require_panel_host();
    var SB = require_sticky_bar();
    var common = require_common();
    function Frame(props) {
      var h = props.h;
      var React = props.React;
      var ctrl = props.ctrl;
      var actions = ctrl.actions;
      var pageRef = React.useRef(null);
      var saved = actions.getScroll();
      var msgKey = ctrl.state.msg ? ctrl.state.msg.text : "";
      React.useEffect(function() {
        var node = pageRef.current;
        if (node && saved) node.scrollTop = saved;
      }, []);
      React.useEffect(
        function() {
          if (!msgKey) return void 0;
          var timer = setTimeout(function() {
            actions.clearMsg();
          }, 2600);
          return function() {
            clearTimeout(timer);
          };
        },
        [msgKey]
      );
      function onScroll(event) {
        actions.setScroll(event.currentTarget.scrollTop);
      }
      var page = h(
        "div",
        {
          className: "wbca-page " + (props.pageClass || ""),
          ref: pageRef,
          onScroll,
          style: props.bottom ? SB.spacerStyle(props.extraPad) : null
        },
        [
          ctrl.state.msg ? h(common.Notice, { key: "msg", h, kind: ctrl.state.msg.kind, text: ctrl.state.msg.text }) : null,
          props.body
        ]
      );
      return h(PS.PanelHost, { h, React, store: ctrl.panels }, [
        h(
          "div",
          { key: "shell", className: "wbca-shell " + (props.className || ""), "data-shell": props.variant },
          [props.top, props.datebar || null, page, props.bottom || null]
        )
      ]);
    }
    function TopBar(props) {
      var h = props.h;
      return h("div", { className: "wbca-top" }, [
        props.title !== void 0 ? h("div", { key: "title", className: "wbca-top-title" }, props.title) : null,
        props.sub ? h("span", { key: "sub", className: "wbca-top-sub" }, props.sub) : null,
        props.children
      ]);
    }
    function Segmented(props) {
      var h = props.h;
      var items = [
        { key: "day", label: "\u65E5" },
        { key: "week", label: "\u5468" },
        { key: "month", label: "\u6708" }
      ];
      if (props.lang === "en") {
        items = [
          { key: "day", label: "Day" },
          { key: "week", label: "Week" },
          { key: "month", label: "Month" }
        ];
      }
      return h(
        "div",
        { className: "wbca-seg", role: "tablist", "aria-label": props.lang === "en" ? "Range" : "\u8DE8\u5EA6" },
        items.map(function(item) {
          return h(
            "button",
            {
              key: item.key,
              type: "button",
              role: "tab",
              className: "wbca-seg-btn",
              "data-active": props.span === item.key ? "1" : void 0,
              "aria-selected": props.span === item.key ? "true" : "false",
              onClick: function() {
                props.onPick(item.key);
              }
            },
            item.label
          );
        })
      );
    }
    module2.exports = { Frame, TopBar, Segmented };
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

// packages/addons/calendar/client/views/events/panels.cjs
var require_panels = __commonJS({
  "packages/addons/calendar/client/views/events/panels.cjs"(exports2, module2) {
    "use strict";
    var F = require_format();
    var I = require_icons2();
    var SP = require_state_panel();
    var DS = require_dropdown_select();
    function calendarOptions(calendars, lang) {
      return (calendars || []).map(function(cal) {
        return { value: cal.id, label: cal.name || cal.id };
      });
    }
    function firstCalendarId(calendars) {
      return calendars && calendars.length ? calendars[0].id : "";
    }
    function detailRows(h, detail, event, calendar, lang) {
      var rows = [];
      rows.push(["\u65F6\u95F4", h("span", { key: "t" }, F.fmtDay(F.keyOf(event.startAt), lang) + " " + (event.allDay ? lang === "en" ? "All day" : "\u5168\u5929" : F.fmtTime(event.startAt, lang) + (event.endAt > event.startAt ? " \u2013 " + F.fmtTime(event.endAt, lang) : "")))]);
      if (event.location) rows.push([lang === "en" ? "Where" : "\u5730\u70B9", event.location]);
      if (calendar) rows.push([lang === "en" ? "Calendar" : "\u65E5\u5386", calendar.name]);
      if (event.description) rows.push([lang === "en" ? "Notes" : "\u8BF4\u660E", event.description]);
      var attendees = detail && detail.attendees || [];
      if (attendees.length) {
        rows.push([
          lang === "en" ? "People" : "\u53C2\u4E0E\u4EBA",
          attendees.map(function(person) {
            return (person.name || person.email || "?") + (person.status && person.status !== "accepted" ? lang === "en" ? " (" + person.status + ")" : "\uFF08" + person.status + "\uFF09" : "");
          }).join("\u3001")
        ]);
      }
      var reminders = detail && detail.reminders || [];
      if (reminders.length) {
        rows.push([
          lang === "en" ? "Remind" : "\u63D0\u9192",
          reminders.map(function(item) {
            return item.minutesBefore + (lang === "en" ? " min" : " \u5206\u949F");
          }).join("\u3001")
        ]);
      }
      return rows.map(function(row) {
        return h("div", { key: row[0], className: "wbca-detail-row" }, [
          h("b", { key: "k" }, row[0]),
          typeof row[1] === "string" ? h("span", { key: "v" }, row[1]) : row[1]
        ]);
      });
    }
    function DetailPanel(props) {
      var ctx = props.ctx;
      var h = ctx.h;
      var lang = ctx.lang;
      var event = props.event;
      var cached = (ctx.ctrl.state.detail || {})[event.id] || {};
      var detail = cached.data;
      var calendar = ctx.ctrl.calendarOf(event.calendarId);
      return h("div", { className: "wbca-detail" }, [
        h("div", { key: "title", className: "wbca-detail-title" }, event.title || "\uFF08\u672A\u547D\u540D\uFF09"),
        cached.loading && !detail ? h(SP.StatePanel, { key: "load", h, React: ctx.React, kind: "skeleton", prefix: "wbca", label: lang === "en" ? "Loading" : "\u52A0\u8F7D\u8BE6\u60C5" }) : null,
        cached.error ? h("div", { key: "err", className: "wbca-form-error" }, cached.error) : null,
        h("div", { key: "rows", className: "wbca-detail" }, detailRows(h, detail, event, calendar, lang)),
        h("div", { key: "acts", className: "wbca-detail-actions" }, [
          h("button", { key: "edit", type: "button", className: "wbca-btn", onClick: function() {
            openEdit(ctx, event, detail);
          } }, lang === "en" ? "Edit" : "\u7F16\u8F91"),
          h("button", { key: "del", type: "button", className: "wbca-btn", onClick: function() {
            openDelete(ctx, event);
          } }, lang === "en" ? "Delete" : "\u5220\u9664"),
          h("button", { key: "close", type: "button", className: "wbca-btn", onClick: function() {
            props.close();
          } }, lang === "en" ? "Close" : "\u5173\u95ED")
        ])
      ]);
    }
    function QuickCreatePanel(props) {
      var ctx = props.ctx;
      var h = ctx.h;
      var React = ctx.React;
      var lang = ctx.lang;
      var anchor = ctx.ctrl.state.anchor;
      var calendars = ctx.ctrl.calendars;
      var titleS = React.useState("");
      var title = titleS[0];
      var setTitle = titleS[1];
      var startS = React.useState(F.toLocalInput(F.atTime(anchor, 10)));
      var start = startS[0];
      var setStart = startS[1];
      var minutesS = React.useState(60);
      var minutes = minutesS[0];
      var setMinutes = minutesS[1];
      var calS = React.useState(firstCalendarId(calendars));
      var calId = calS[0];
      var setCalId = calS[1];
      var errS = React.useState("");
      var err = errS[0];
      var setErr = errS[1];
      function submit() {
        if (!String(title).trim()) {
          setErr(lang === "en" ? "Title is required" : "\u8BF7\u586B\u5199\u6807\u9898");
          return;
        }
        var startTs = F.fromLocalInput(start);
        if (!isFinite(startTs)) {
          setErr(lang === "en" ? "Pick a valid time" : "\u5F00\u59CB\u65F6\u95F4\u4E0D\u5408\u6CD5");
          return;
        }
        var span = Number(minutes);
        if (!(span >= 5 && span <= 1440)) {
          setErr(lang === "en" ? "Duration 5\u20131440 min" : "\u65F6\u957F\u9700\u5728 5\u20131440 \u5206\u949F");
          return;
        }
        setErr("");
        ctx.ctrl.actions.createEvent({
          title: String(title).trim(),
          startAt: startTs,
          endAt: startTs + span * 6e4,
          calendarId: calId || void 0
        }).then(function() {
          props.close();
        }).catch(function(e) {
          setErr(String(e && e.message || e));
        });
      }
      return h("div", { className: "wbca-form" }, [
        h("label", { key: "title", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Title" : "\u6807\u9898"),
          h("input", {
            key: "i",
            className: "wbca-input",
            value: title,
            autoFocus: true,
            placeholder: lang === "en" ? "What is it?" : "\u8981\u505A\u4EC0\u4E48",
            onChange: function(e) {
              setTitle(e.target.value);
            }
          })
        ]),
        h("label", { key: "start", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Starts" : "\u5F00\u59CB"),
          h("input", {
            key: "i",
            className: "wbca-input",
            type: "datetime-local",
            value: start,
            onChange: function(e) {
              setStart(e.target.value);
            }
          })
        ]),
        h("label", { key: "dur", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Minutes" : "\u65F6\u957F"),
          h(ctx.C.NumberField, {
            key: "i",
            h,
            React,
            lang,
            value: minutes,
            min: 5,
            max: 1440,
            step: 5,
            unit: lang === "en" ? "min" : "\u5206\u949F",
            ariaLabel: lang === "en" ? "Duration in minutes" : "\u65F6\u957F\uFF08\u5206\u949F\uFF09",
            onCommit: function(next) {
              setMinutes(next === null ? "" : next);
            }
          })
        ]),
        calendars.length > 1 ? h("label", { key: "cal", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Calendar" : "\u65E5\u5386"),
          h(DS.Select, { key: "s", value: calId, options: calendarOptions(calendars, lang), onChange: function(e) {
            setCalId(e.target.value);
          } })
        ]) : null,
        err ? h("div", { key: "err", className: "wbca-form-error", role: "alert" }, err) : null,
        h("div", { key: "acts", className: "wbca-detail-actions" }, [
          h("button", { key: "save", type: "button", className: "wbca-btn", onClick: submit }, lang === "en" ? "Add" : "\u6DFB\u52A0"),
          h("button", { key: "cancel", type: "button", className: "wbca-btn", onClick: function() {
            props.close();
          } }, lang === "en" ? "Cancel" : "\u53D6\u6D88")
        ])
      ]);
    }
    function EditPanel(props) {
      var ctx = props.ctx;
      var h = ctx.h;
      var React = ctx.React;
      var lang = ctx.lang;
      var event = props.event;
      var titleS = React.useState(event.title || "");
      var title = titleS[0];
      var setTitle = titleS[1];
      var startS = React.useState(F.toLocalInput(event.startAt));
      var start = startS[0];
      var setStart = startS[1];
      var endS = React.useState(F.toLocalInput(event.endAt || event.startAt));
      var end = endS[0];
      var setEnd = endS[1];
      var allDayS = React.useState(!!event.allDay);
      var allDay = allDayS[0];
      var setAllDay = allDayS[1];
      var locS = React.useState(event.location || "");
      var loc = locS[0];
      var setLoc = locS[1];
      var descS = React.useState(event.description || "");
      var desc = descS[0];
      var setDesc = descS[1];
      var errS = React.useState("");
      var err = errS[0];
      var setErr = errS[1];
      var cal = ctx.ctrl.calendarOf(event.calendarId);
      function submit() {
        var startTs = F.fromLocalInput(start);
        var endTs = F.fromLocalInput(end);
        if (!String(title).trim()) {
          setErr(lang === "en" ? "Title is required" : "\u8BF7\u586B\u5199\u6807\u9898");
          return;
        }
        if (!isFinite(startTs) || !isFinite(endTs) || endTs < startTs) {
          setErr(lang === "en" ? "End must be after start" : "\u7ED3\u675F\u65F6\u95F4\u5FC5\u987B\u4E0D\u65E9\u4E8E\u5F00\u59CB\u65F6\u95F4");
          return;
        }
        setErr("");
        ctx.ctrl.actions.updateEvent(event.id, {
          title: String(title).trim(),
          startAt: startTs,
          endAt: endTs,
          allDay: !!allDay,
          location: loc,
          description: desc
        }).then(function() {
          props.close();
        }).catch(function(e) {
          setErr(String(e && e.message || e));
        });
      }
      return h("div", { className: "wbca-form" }, [
        h("label", { key: "title", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Title" : "\u6807\u9898"),
          h("input", { key: "i", className: "wbca-input", value: title, onChange: function(e) {
            setTitle(e.target.value);
          } })
        ]),
        h("div", { key: "time", className: "wbca-form-grid" }, [
          h("label", { key: "s", className: "wbca-field" }, [
            h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Starts" : "\u5F00\u59CB"),
            h("input", { key: "i", className: "wbca-input", type: "datetime-local", value: start, onChange: function(e) {
              setStart(e.target.value);
            } })
          ]),
          h("label", { key: "e", className: "wbca-field" }, [
            h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Ends" : "\u7ED3\u675F"),
            h("input", { key: "i", className: "wbca-input", type: "datetime-local", value: end, onChange: function(e) {
              setEnd(e.target.value);
            } })
          ])
        ]),
        h("label", { key: "all", className: "wbca-check" }, [
          h("input", { key: "i", type: "checkbox", checked: allDay, onChange: function(e) {
            setAllDay(e.target.checked);
          } }),
          h("span", { key: "t" }, lang === "en" ? "All day" : "\u5168\u5929")
        ]),
        h("label", { key: "loc", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Location" : "\u5730\u70B9"),
          h("input", { key: "i", className: "wbca-input", value: loc, onChange: function(e) {
            setLoc(e.target.value);
          } })
        ]),
        cal ? h("div", { key: "cal", className: "wbca-form-hint" }, (lang === "en" ? "Calendar: " : "\u65E5\u5386\uFF1A") + cal.name) : null,
        h("label", { key: "desc", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Notes" : "\u8BF4\u660E"),
          h("textarea", { key: "i", className: "wbca-textarea", value: desc, onChange: function(e) {
            setDesc(e.target.value);
          } })
        ]),
        err ? h("div", { key: "err", className: "wbca-form-error", role: "alert" }, err) : null,
        h("div", { key: "acts", className: "wbca-detail-actions" }, [
          h("button", { key: "save", type: "button", className: "wbca-btn", onClick: submit }, lang === "en" ? "Save" : "\u4FDD\u5B58"),
          h("button", { key: "del", type: "button", className: "wbca-btn", onClick: function() {
            openDelete(ctx, event);
          } }, lang === "en" ? "Delete" : "\u5220\u9664")
        ])
      ]);
    }
    function openDelete(ctx, event) {
      var h = ctx.h;
      var lang = ctx.lang;
      ctx.ctrl.panels.push({
        id: "confirm-delete-" + event.id,
        kind: "dialog",
        title: lang === "en" ? "Delete event" : "\u5220\u9664\u4E8B\u4EF6",
        render: function(api) {
          return h("div", { className: "wbca-detail" }, [
            h("div", { key: "q" }, lang === "en" ? "Delete \u201C" + (event.title || "") + "\u201D? This cannot be undone." : "\u5220\u9664\u300C" + (event.title || "") + "\u300D\uFF1F\u5220\u9664\u540E\u65E0\u6CD5\u6062\u590D\u3002"),
            h("div", { key: "acts", className: "wbca-detail-actions" }, [
              h("button", { key: "ok", type: "button", className: "wbca-btn", onClick: function() {
                ctx.ctrl.actions.removeEvent(event.id).then(function() {
                  api.close();
                }).catch(function() {
                  api.close();
                });
              } }, lang === "en" ? "Delete" : "\u5220\u9664"),
              h("button", { key: "no", type: "button", className: "wbca-btn", onClick: function() {
                api.close();
              } }, lang === "en" ? "Cancel" : "\u53D6\u6D88")
            ])
          ]);
        }
      });
    }
    function CalendarPickPanel(props) {
      var ctx = props.ctx;
      var h = ctx.h;
      var React = ctx.React;
      var lang = ctx.lang;
      var state = ctx.ctrl.state;
      var calendars = ctx.ctrl.calendars;
      if (!calendars.length) {
        return h(SP.StatePanel, { h, React, kind: "empty", title: lang === "en" ? "No calendars" : "\u8FD8\u6CA1\u6709\u65E5\u5386", description: lang === "en" ? "Create one on the Calendars page." : "\u53BB\u300C\u65E5\u5386\u300D\u9875\u65B0\u5EFA\u4E00\u4E2A", actionLabel: lang === "en" ? "Close" : "\u5173\u95ED", onAction: props.close });
      }
      return h(
        "div",
        { className: "wbca-pick" },
        calendars.map(function(cal) {
          var hidden = !!(state.hiddenCal || {})[cal.id];
          return h("label", { key: cal.id, className: "wbca-pick-row" }, [
            h("input", { key: "i", type: "checkbox", checked: !hidden, onChange: function() {
              ctx.ctrl.actions.toggleCalendar(cal.id);
            } }),
            cal.color ? h("span", { key: "d", className: "wbca-pick-dot", style: { background: cal.color } }) : null,
            h("span", { key: "n" }, cal.name || cal.id)
          ]);
        })
      );
    }
    function openDetail(ctx, event) {
      var h = ctx.h;
      ctx.ctrl.actions.loadDetail(event.id);
      ctx.ctrl.panels.push({
        id: "detail-" + event.id,
        kind: "bottom",
        height: "half",
        title: ctx.lang === "en" ? "Event" : "\u4E8B\u4EF6\u8BE6\u60C5",
        render: function(api) {
          return h(DetailPanel, { ctx, event, close: api.close });
        }
      });
    }
    function openQuickCreate(ctx) {
      var h = ctx.h;
      ctx.ctrl.panels.push({
        id: "quick-create",
        kind: "bottom",
        height: "half",
        title: ctx.lang === "en" ? "New event" : "\u5FEB\u901F\u65B0\u5EFA",
        render: function(api) {
          return h(QuickCreatePanel, { ctx, close: api.close });
        }
      });
    }
    function openEdit(ctx, event, detail) {
      var h = ctx.h;
      ctx.ctrl.panels.replace({
        id: "edit-" + event.id,
        kind: "full",
        mask: "strong",
        title: ctx.lang === "en" ? "Edit event" : "\u7F16\u8F91\u4E8B\u4EF6",
        render: function(api) {
          return h(EditPanel, { ctx, event, detail, close: api.close });
        }
      });
    }
    function openCalendarPick(ctx) {
      var h = ctx.h;
      ctx.ctrl.panels.push({
        id: "calendar-pick",
        kind: "bottom",
        height: "half",
        title: ctx.lang === "en" ? "Calendars" : "\u663E\u793A\u54EA\u4E9B\u65E5\u5386",
        render: function(api) {
          return h(CalendarPickPanel, { ctx, close: api.close });
        }
      });
    }
    module2.exports = {
      openDetail,
      openQuickCreate,
      openEdit,
      openDelete,
      openCalendarPick,
      QuickCreatePanel,
      EditPanel,
      DetailPanel,
      CalendarPickPanel
    };
  }
});

// packages/addons/calendar/client/views/events/agenda.cjs
var require_agenda = __commonJS({
  "packages/addons/calendar/client/views/events/agenda.cjs"(exports2, module2) {
    "use strict";
    var F = require_format();
    var SP = require_state_panel();
    var SF = require_section_fold();
    function timeText(event, lang) {
      if (event.allDay) return lang === "en" ? "All day" : "\u5168\u5929";
      return F.fmtTime(event.startAt, lang);
    }
    function rangeText(event, lang) {
      if (event.allDay) return lang === "en" ? "All day" : "\u5168\u5929";
      if (!event.endAt || event.endAt <= event.startAt) return F.fmtTime(event.startAt, lang);
      return F.fmtTime(event.startAt, lang) + " \u2013 " + F.fmtTime(event.endAt, lang);
    }
    function EventCard(props) {
      var h = props.h;
      var lang = props.lang;
      var event = props.event;
      var cal = props.calendar;
      var density = props.density || "D2";
      var expanded = !!props.expanded;
      var meta = [];
      if (density !== "D1") {
        if (event.location) {
          meta.push(h("span", { key: "loc", className: "wbca-ev-loc" }, event.location));
        }
        if (cal && cal.name) meta.push(h("span", { key: "cal" }, cal.name));
      }
      var extra = expanded ? h("div", { key: "extra", className: "wbca-ev-extra" }, [
        h("span", { key: "range" }, rangeText(event, lang)),
        event.location ? h("span", { key: "loc" }, event.location) : null,
        cal && cal.name ? h("span", { key: "cal" }, cal.name) : null,
        event.description ? h("span", { key: "desc" }, event.description) : null
      ]) : null;
      return h(
        "div",
        {
          className: "wbca-ev",
          "data-active": props.active ? "1" : void 0,
          "data-muted": event.status && event.status !== "confirmed" ? "1" : void 0,
          role: "button",
          tabIndex: 0,
          onClick: function() {
            props.onOpen(event);
          },
          onKeyDown: function(e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              props.onOpen(event);
            }
          }
        },
        [
          cal && cal.color ? h("span", { key: "bar", className: "wbca-ev-bar", style: { background: cal.color } }) : null,
          h("span", { key: "time", className: "wbca-ev-time" }, timeText(event, lang)),
          h("div", { key: "main", className: "wbca-ev-main" }, [
            h("span", { key: "title", className: "wbca-ev-title" }, event.title || (lang === "en" ? "(untitled)" : "\uFF08\u672A\u547D\u540D\uFF09")),
            meta.length ? h("div", { key: "meta", className: "wbca-ev-meta" }, meta) : null,
            extra,
            props.onToggle ? h(
              "button",
              {
                key: "toggle",
                type: "button",
                className: "wbca-more",
                onClick: function(e) {
                  if (e && e.stopPropagation) e.stopPropagation();
                  props.onToggle(event);
                }
              },
              expanded ? lang === "en" ? "Less" : "\u6536\u8D77" : lang === "en" ? "More" : "\u5C55\u5F00"
            ) : null
          ])
        ]
      );
    }
    function clusterize(events) {
      var out = [];
      var current = null;
      var end = 0;
      (events || []).forEach(function(event, index) {
        var start = Number(event.startAt) || 0;
        var finish = Math.max(Number(event.endAt) || start, start + 1);
        if (!current || start >= end) {
          current = { key: "c" + index + "-" + start, items: [event] };
          end = finish;
          out.push(current);
          return;
        }
        current.items.push(event);
        if (finish > end) end = finish;
      });
      return out;
    }
    function countText(n, lang) {
      if (!n) return lang === "en" ? "No events" : "\u6CA1\u6709\u5B89\u6392";
      return lang === "en" ? n + (n === 1 ? " event" : " events") : n + " \u4EF6\u5B89\u6392";
    }
    function DayAgenda(props) {
      var h = props.h;
      var lang = props.lang;
      var items = props.events || [];
      var allDay = items.filter(function(event) {
        return !!event.allDay;
      });
      var timed = items.filter(function(event) {
        return !event.allDay;
      });
      var nodes = [];
      if (props.showHead) {
        nodes.push(
          h("div", { key: "head", className: "wbca-dayhead" }, [
            h("b", { key: "day" }, F.fmtDay(props.dayKey, lang)),
            h("span", { key: "count" }, countText(items.length, lang))
          ])
        );
      }
      if (!items.length) {
        nodes.push(
          h(SP.StatePanel, {
            key: "empty",
            h,
            React: props.React,
            kind: "empty",
            title: props.emptyTitle || (lang === "en" ? "No plans today" : "\u4ECA\u5929\u6CA1\u6709\u5B89\u6392"),
            description: lang === "en" ? "Pick another day above, or add one now." : "\u70B9\u65E5\u671F\u6761\u6362\u4E00\u5929\uFF0C\u6216\u73B0\u5728\u52A0\u4E00\u4EF6",
            actionLabel: lang === "en" ? "New" : "\u65B0\u5EFA",
            onAction: props.onCreate
          })
        );
        if (!props.showHead) return h("div", { className: "wbca-agenda" }, nodes);
        return h("div", { className: "wbca-agenda" }, nodes);
      }
      allDay.forEach(function(event) {
        nodes.push(
          h(
            "div",
            {
              key: "ad-" + event.id,
              className: "wbca-allday",
              role: "button",
              tabIndex: 0,
              onClick: function() {
                props.onOpen(event);
              },
              onKeyDown: function(e) {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  props.onOpen(event);
                }
              }
            },
            [
              h("span", { key: "tag", className: "wbca-allday-tag" }, lang === "en" ? "All day" : "\u5168\u5929"),
              h("span", { key: "title", className: "wbca-ev-title" }, event.title || "\uFF08\u672A\u547D\u540D\uFF09")
            ]
          )
        );
      });
      clusterize(timed).forEach(function(cluster) {
        var open = !!(props.clusterOpen && props.clusterOpen[cluster.key]);
        var many = cluster.items.length > 2;
        var shown = many && !open ? cluster.items.slice(0, 2) : cluster.items;
        var hidden = cluster.items.length - shown.length;
        var cells = shown.map(function(event) {
          return h(EventCard, {
            key: event.id,
            h,
            lang,
            C: props.C,
            density: props.density,
            event,
            calendar: props.calendarOf(event.calendarId),
            active: props.activeId === event.id,
            expanded: !!(props.expanded && props.expanded[event.id]),
            onOpen: props.onOpen,
            onToggle: props.onToggle
          });
        });
        if (hidden > 0) {
          cells.push(
            h(
              "button",
              {
                key: "more",
                type: "button",
                className: "wbca-more",
                onClick: function() {
                  props.onToggleCluster(cluster.key);
                }
              },
              "+" + hidden
            )
          );
        } else if (many && open) {
          cells.push(
            h(
              "button",
              {
                key: "less",
                type: "button",
                className: "wbca-more",
                onClick: function() {
                  props.onToggleCluster(cluster.key);
                }
              },
              lang === "en" ? "Less" : "\u6536\u8D77"
            )
          );
        }
        nodes.push(
          h(
            "div",
            { key: cluster.key, className: "wbca-cluster", "data-cols": shown.length > 1 ? "2" : "1" },
            cells
          )
        );
      });
      if (items.length > 20) {
        nodes.push(
          h("div", { key: "foot", className: "wbca-form-hint" }, lang === "en" ? "Only the first 20 shown; pick another day." : "\u8FD8\u6709\u66F4\u591A\u5B89\u6392\uFF0C\u70B9\u65E5\u671F\u6761\u770B\u5176\u4ED6\u5929")
        );
      }
      return h("div", { className: "wbca-agenda" }, nodes);
    }
    function WeekAgenda(props) {
      var h = props.h;
      var React = props.React;
      var Folds = SF.createSectionFold(React);
      var lang = props.lang;
      var days = props.days || [];
      return h(
        "div",
        { className: "wbca-week" },
        days.map(function(day) {
          var items = props.eventsOn(day);
          var open = props.openOf(day);
          return h(
            "div",
            { key: day, className: "wbca-week-seg", "data-today": F.isToday(day) ? "1" : void 0 },
            h(
              Folds.SectionFold,
              {
                h,
                id: "week-" + day,
                title: F.fmtDay(day, lang),
                count: items.length,
                strategy: "never",
                open,
                onToggle: function() {
                  props.onToggle(day);
                }
              },
              h(DayAgenda, {
                h,
                React,
                lang,
                C: props.C,
                dayKey: day,
                events: items,
                density: props.density,
                showHead: false,
                emptyTitle: lang === "en" ? "Nothing planned" : "\u8FD9\u5929\u6CA1\u6709\u5B89\u6392",
                expanded: props.expanded,
                clusterOpen: props.clusterOpen,
                calendarOf: props.calendarOf,
                onOpen: props.onOpen,
                onToggle: props.onToggleEvent,
                onToggleCluster: props.onToggleCluster,
                onCreate: props.onCreate
              })
            )
          );
        })
      );
    }
    function MonthList(props) {
      var h = props.h;
      var lang = props.lang;
      var days = props.days || [];
      if (!days.length) {
        return h(SP.StatePanel, {
          h,
          React: props.React,
          kind: "empty",
          title: lang === "en" ? "Nothing this month" : "\u672C\u6708\u8FD8\u6CA1\u6709\u5B89\u6392",
          description: lang === "en" ? "Switch month, or add one now." : "\u6362\u4E2A\u6708\u770B\u770B\uFF0C\u6216\u73B0\u5728\u52A0\u4E00\u4EF6",
          actionLabel: lang === "en" ? "New" : "\u65B0\u5EFA",
          onAction: props.onCreate
        });
      }
      return h(
        "div",
        { className: "wbca-month" },
        [
          h("div", { key: "cap", className: "wbca-form-hint" }, lang === "en" ? "Days with events" : "\u6709\u5B89\u6392\u7684\u65E5\u5B50")
        ].concat(
          days.map(function(day) {
            return h(
              "button",
              {
                key: day.key,
                type: "button",
                className: "wbca-month-row",
                "data-active": day.key === props.anchor ? "1" : void 0,
                onClick: function() {
                  props.onPick(day.key);
                }
              },
              [
                h("span", { key: "date", className: "wbca-month-date" }, Number(day.key.slice(8))),
                h("span", { key: "week", className: "wbca-month-week" }, F.weekdayLabel(day.key, lang)),
                h("span", { key: "title", className: "wbca-month-title" }, day.first ? day.first.title : ""),
                h("span", { key: "count", className: "wbca-month-count" }, String(day.count))
              ]
            );
          })
        )
      );
    }
    function WideColumns(props) {
      var h = props.h;
      var lang = props.lang;
      var days = props.days || [];
      return h(
        "div",
        { className: "wbca-cols" },
        days.map(function(day) {
          var items = props.eventsOn(day);
          var head = h("button", {
            key: "head",
            type: "button",
            className: "wbca-col-head",
            "aria-label": F.fmtDay(day, lang),
            onClick: function() {
              props.onPick(day);
            }
          }, [
            h("span", { key: "w" }, F.weekdayLabel(day, lang)),
            h("span", { key: "n", className: "wbca-col-num" }, String(Number(day.slice(8))))
          ]);
          var blocks = items.map(function(event) {
            var cal = props.calendarOf(event.calendarId);
            return h(
              "button",
              {
                key: event.id,
                type: "button",
                className: "wbca-block",
                style: cal && cal.color ? { borderLeftColor: cal.color } : null,
                onClick: function() {
                  props.onOpen(event);
                }
              },
              [
                h("span", { key: "t", className: "wbca-block-time" }, timeText(event, lang)),
                h("span", { key: "n", className: "wbca-block-title" }, event.title || "\uFF08\u672A\u547D\u540D\uFF09")
              ]
            );
          });
          if (!blocks.length) {
            blocks.push(h("span", { key: "none", className: "wbca-form-hint" }, "\u2014"));
          }
          return h(
            "div",
            { key: day, className: "wbca-col", "data-today": F.isToday(day) ? "1" : void 0 },
            [head, h("div", { key: "body", className: "wbca-col-body" }, blocks)]
          );
        })
      );
    }
    function bind(ctx, extra) {
      return Object.assign(
        {
          h: ctx.h,
          React: ctx.React,
          C: ctx.C,
          lang: ctx.lang,
          calendarOf: ctx.ctrl.calendarOf,
          expanded: ctx.ctrl.state.expanded,
          clusterOpen: ctx.ctrl.state.clusterOpen,
          onOpen: function(event) {
            require_panels().openDetail(ctx, event);
          },
          onToggle: function(event) {
            ctx.ctrl.actions.toggleExpanded(event.id);
          },
          onToggleEvent: function(event) {
            ctx.ctrl.actions.toggleExpanded(event.id);
          },
          onToggleCluster: function(key) {
            ctx.ctrl.actions.toggleCluster(key);
          },
          onCreate: function() {
            require_panels().openQuickCreate(ctx);
          }
        },
        extra || {}
      );
    }
    module2.exports = {
      bind,
      EventCard,
      clusterize,
      DayAgenda,
      WeekAgenda,
      MonthList,
      WideColumns,
      timeText,
      rangeText
    };
  }
});

// packages/addons/calendar/client/views/events.cjs
var require_events = __commonJS({
  "packages/addons/calendar/client/views/events.cjs"(exports2, module2) {
    "use strict";
    var controller = require_controller();
    var frame = require_frame();
    var agenda = require_agenda();
    var panels = require_panels();
    var C = require_common();
    var I = require_icons2();
    var F = require_format();
    module2.exports = function DesktopEvents(props) {
      var h = props.h;
      var React = props.React;
      var lang = props.lang;
      var ctrl = controller.useEvents(React, props);
      var st = ctrl.state;
      var ctx = { h, React, C, api: props.api, lang, ctrl };
      var openS = React.useState(false);
      var open = openS[0];
      var setOpen = openS[1];
      var titleS = React.useState("");
      var title = titleS[0];
      var setTitle = titleS[1];
      var startS = React.useState("");
      var start = startS[0];
      var setStart = startS[1];
      var locS = React.useState("");
      var loc = locS[0];
      var setLoc = locS[1];
      var errS = React.useState("");
      var err = errS[0];
      var setErr = errS[1];
      function begin() {
        setOpen(true);
        setStart(F.toLocalInput(F.atTime(st.anchor, 10)));
        setErr("");
      }
      function submit() {
        var startTs = F.fromLocalInput(start);
        if (!String(title).trim() || !isFinite(startTs)) {
          setErr(lang === "en" ? "Title and a valid time are required" : "\u8BF7\u586B\u5199\u6807\u9898\u4E0E\u5408\u6CD5\u65F6\u95F4");
          return;
        }
        ctrl.actions.createEvent({ title: String(title).trim(), startAt: startTs, endAt: startTs + 36e5, location: loc }).then(function() {
          setOpen(false);
          setTitle("");
          setLoc("");
          setErr("");
        }).catch(function(e) {
          setErr(String(e && e.message || e));
        });
      }
      var form = open ? h("div", { className: "wbca-form", key: "form" }, [
        h("label", { key: "t", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Title" : "\u6807\u9898"),
          h("input", { key: "i", className: "wbca-input", value: title, autoFocus: true, onChange: function(e) {
            setTitle(e.target.value);
          } })
        ]),
        h("div", { key: "row", className: "wbca-form-grid" }, [
          h("label", { key: "s", className: "wbca-field" }, [
            h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Starts" : "\u5F00\u59CB"),
            h("input", { key: "i", className: "wbca-input", type: "datetime-local", value: start, onChange: function(e) {
              setStart(e.target.value);
            } })
          ]),
          h("label", { key: "l", className: "wbca-field" }, [
            h("span", { key: "l2", className: "wbca-label" }, lang === "en" ? "Location" : "\u5730\u70B9"),
            h("input", { key: "i", className: "wbca-input", value: loc, onChange: function(e) {
              setLoc(e.target.value);
            } })
          ])
        ]),
        err ? h("div", { key: "e", className: "wbca-form-error" }, err) : null,
        h("div", { key: "acts", className: "wbca-detail-actions" }, [
          h("button", { key: "ok", type: "button", className: "wbca-btn", onClick: submit }, lang === "en" ? "Add" : "\u6DFB\u52A0"),
          h("button", { key: "no", type: "button", className: "wbca-btn", onClick: function() {
            setOpen(false);
          } }, lang === "en" ? "Cancel" : "\u53D6\u6D88")
        ])
      ]) : null;
      var days = [];
      for (var i = -1; i <= 13; i += 1) days.push(F.addDays(F.todayKey(), i));
      var blocks = days.map(function(day) {
        var items = ctrl.eventsOn(day);
        if (!items.length && i < 0) return null;
        return h(
          "div",
          { key: day, className: "wbca-dayblock" },
          h(agenda.DayAgenda, agenda.bind(ctx, {
            dayKey: day,
            events: items,
            showHead: true,
            density: "D2"
          }))
        );
      }).filter(Boolean);
      var top = frame.TopBar({
        h,
        title: lang === "en" ? "Calendar" : "\u65E5\u7A0B",
        sub: F.fmtWeekRange(st.anchor, lang),
        children: [
          h("button", { key: "cal", type: "button", className: "wbca-iconbtn", onClick: function() {
            panels.openCalendarPick(ctx);
          } }, h(I.Icon, { h, name: "calendar", size: 16 }), h("span", null, lang === "en" ? "Calendars" : "\u65E5\u5386")),
          h("button", { key: "add", type: "button", className: "wbca-iconbtn", "data-primary": "1", onClick: open ? function() {
            setOpen(false);
          } : begin }, h(I.Icon, { h, name: open ? "chevron-left" : "plus", size: 16 }), h("span", null, open ? lang === "en" ? "Back" : "\u6536\u8D77" : lang === "en" ? "New" : "\u65B0\u5EFA"))
        ]
      });
      return h(frame.Frame, {
        h,
        React,
        ctrl,
        variant: "desktop",
        top,
        body: h("div", { className: "wbca-agenda" }, [form].concat(blocks))
      });
    };
  }
});

// packages/addons/calendar/client/views/events/datebar.cjs
var require_datebar = __commonJS({
  "packages/addons/calendar/client/views/events/datebar.cjs"(exports2, module2) {
    "use strict";
    var SS = require_scroll_strip();
    var F = require_format();
    var I = require_icons2();
    function dayChip(h, day, count, active, lang) {
      var dot = null;
      if (count) {
        dot = h("span", {
          key: "dot",
          className: "wbca-day-dot",
          "data-n": count > 9 ? "9+" : String(count),
          "aria-label": lang === "en" ? count + " events" : count + " \u4EF6"
        });
      }
      return h("span", { className: "wbca-day", key: day }, [
        h("span", { key: "w", className: "wbca-day-w" }, F.weekdayLabel(day, lang)),
        h("span", { key: "n", className: "wbca-day-n" }, String(Number(day.slice(8)))),
        active ? h("span", { key: "today", className: "wbca-day-mark", "aria-hidden": "true" }) : null,
        dot
      ]);
    }
    function DateBar(props) {
      var h = props.h;
      var React = props.React;
      var lang = props.lang;
      var anchor = props.anchor;
      var counts = props.counts || {};
      var weeks = props.weeks || 1;
      var first = F.weekStart(anchor);
      var stripChildren = [];
      for (var i = 0; i < weeks; i += 1) {
        var start = F.addDays(first, i * 7);
        var days = F.weekDays(start);
        stripChildren.push(
          h("div", { key: start, className: "wbstrip-group", "data-group": start }, [
            i === 0 ? h("span", { key: "label", className: "wbstrip-group-label" }, F.fmtWeekRange(start, lang)) : null
          ].concat(days.map(function(day) {
            return h(SS.Chip, {
              key: day,
              h,
              active: day === anchor,
              onClick: function() {
                props.onPick(day);
              }
            }, dayChip(h, day, counts[day] || 0, day === anchor, lang));
          })))
        );
      }
      var from = F.addDays(first, 0);
      var to = F.addDays(first, weeks * 7 - 1);
      function rangeLabel() {
        var a = String(from).split("-");
        var b = String(to).split("-");
        if (lang === "en") {
          return new Date(F.startOfDay(from)).toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " \u2013 " + new Date(F.startOfDay(to)).toLocaleDateString("en-US", { month: "short", day: "numeric" });
        }
        if (a[1] === b[1]) return Number(a[1]) + "\u6708" + Number(a[2]) + "\u65E5 \u2013 " + Number(b[2]) + "\u65E5";
        return Number(a[1]) + "\u6708" + Number(a[2]) + "\u65E5 \u2013 " + Number(b[1]) + "\u6708" + Number(b[2]) + "\u65E5";
      }
      return h("div", { className: "wbca-datebar" }, [
        h("div", { key: "tools", className: "wbca-datetools" }, [
          h(
            "button",
            {
              key: "prev",
              type: "button",
              className: "wbca-iconbtn",
              "aria-label": lang === "en" ? "Previous week" : "\u4E0A\u4E00\u5468",
              onClick: function() {
                props.onStep(-1);
              }
            },
            h(I.Icon, { h, name: "chevron-left", size: 16 })
          ),
          h(
            "span",
            { key: "label", className: "wbca-datetools-label" },
            rangeLabel()
          ),
          h(
            "button",
            {
              key: "next",
              type: "button",
              className: "wbca-iconbtn",
              "aria-label": lang === "en" ? "Next week" : "\u4E0B\u4E00\u5468",
              onClick: function() {
                props.onStep(1);
              }
            },
            h(I.Icon, { h, name: "chevron-right", size: 16 })
          )
        ]),
        h(SS.ScrollStrip, {
          key: "strip",
          h,
          React,
          snap: true,
          label: lang === "en" ? "Dates" : "\u65E5\u671F",
          activeKey: anchor
        }, stripChildren)
      ]);
    }
    function MonthBar(props) {
      var h = props.h;
      var lang = props.lang;
      return h("div", { className: "wbca-datebar" }, [
        h("div", { key: "tools", className: "wbca-datetools" }, [
          h(
            "button",
            {
              key: "prev",
              type: "button",
              className: "wbca-iconbtn",
              "aria-label": lang === "en" ? "Previous month" : "\u4E0A\u4E00\u6708",
              onClick: function() {
                props.onStep(-1);
              }
            },
            h(I.Icon, { h, name: "chevron-left", size: 16 })
          ),
          h("span", { key: "label", className: "wbca-datetools-label" }, F.fmtMonth(props.anchor, lang)),
          h(
            "button",
            {
              key: "next",
              type: "button",
              className: "wbca-iconbtn",
              "aria-label": lang === "en" ? "Next month" : "\u4E0B\u4E00\u6708",
              onClick: function() {
                props.onStep(1);
              }
            },
            h(I.Icon, { h, name: "chevron-right", size: 16 })
          )
        ])
      ]);
    }
    module2.exports = { DateBar, MonthBar };
  }
});

// packages/addons/calendar/client/views/events/wide.cjs
var require_wide = __commonJS({
  "packages/addons/calendar/client/views/events/wide.cjs"(exports2, module2) {
    "use strict";
    var controller = require_controller();
    var frame = require_frame();
    var datebars = require_datebar();
    var agenda = require_agenda();
    var panels = require_panels();
    var C = require_common();
    var I = require_icons2();
    var F = require_format();
    module2.exports = function WideEvents(props) {
      var h = props.h;
      var React = props.React;
      var lang = props.lang;
      var ctrl = controller.useEvents(React, props);
      var st = ctrl.state;
      var ctx = { h, React, C, api: props.api, lang, ctrl };
      React.useEffect(function() {
        ctrl.actions.applyDefaultSpan("week");
      }, []);
      function openCreate() {
        panels.openQuickCreate(ctx);
      }
      var top = frame.TopBar({
        h,
        title: lang === "en" ? "Calendar" : "\u65E5\u7A0B",
        sub: st.span === "week" ? F.fmtWeekRange(st.anchor, lang) : F.fmtDay(st.anchor, lang),
        children: [
          h(frame.Segmented, { key: "seg", h, lang, span: st.span, onPick: ctrl.actions.setSpan }),
          h(
            "button",
            {
              key: "today",
              type: "button",
              className: "wbca-iconbtn",
              disabled: F.isToday(st.anchor) && st.span === "day",
              onClick: ctrl.actions.goToday
            },
            lang === "en" ? "Today" : "\u4ECA\u5929"
          ),
          h(
            "button",
            {
              key: "cal",
              type: "button",
              className: "wbca-iconbtn",
              "aria-label": lang === "en" ? "Visible calendars" : "\u663E\u793A\u54EA\u4E9B\u65E5\u5386",
              onClick: function() {
                panels.openCalendarPick(ctx);
              }
            },
            h(I.Icon, { h, name: "calendar", size: 18 })
          ),
          h(
            "button",
            {
              key: "add",
              type: "button",
              className: "wbca-iconbtn",
              "data-primary": "1",
              "aria-label": lang === "en" ? "New event" : "\u65B0\u5EFA\u4E8B\u4EF6",
              onClick: openCreate
            },
            h(I.Icon, { h, name: "plus", size: 18 })
          )
        ]
      });
      var datebar = st.span === "month" ? h(datebars.MonthBar, { h, lang, anchor: st.anchor, onStep: ctrl.actions.stepPeriod }) : h(datebars.DateBar, {
        h,
        React,
        lang,
        anchor: st.anchor,
        counts: ctrl.counts,
        weeks: 1,
        onPick: ctrl.actions.selectDate,
        onStep: ctrl.actions.stepPeriod
      });
      var body;
      if (st.span === "week") {
        body = h(agenda.WideColumns, agenda.bind(ctx, {
          days: ctrl.weekDays,
          eventsOn: ctrl.eventsOn,
          onPick: ctrl.actions.selectDate
        }));
      } else if (st.span === "month") {
        body = h("div", { className: "wbca-config" }, [
          h(agenda.MonthList, {
            key: "list",
            h,
            React,
            lang,
            days: ctrl.monthDays(),
            anchor: st.anchor,
            onPick: ctrl.actions.selectDate,
            onCreate: openCreate
          }),
          h(agenda.DayAgenda, agenda.bind(ctx, {
            key: "day",
            dayKey: st.anchor,
            events: ctrl.eventsOn(st.anchor),
            showHead: true,
            density: "D3"
          }))
        ]);
      } else {
        body = h(agenda.DayAgenda, agenda.bind(ctx, {
          dayKey: st.anchor,
          events: ctrl.eventsOn(st.anchor),
          showHead: true,
          density: "D3"
        }));
      }
      return h(frame.Frame, {
        h,
        React,
        ctrl,
        variant: "wide",
        top,
        datebar,
        body
      });
    };
  }
});

// packages/addons/calendar/client/views/events/compact.cjs
var require_compact = __commonJS({
  "packages/addons/calendar/client/views/events/compact.cjs"(exports2, module2) {
    "use strict";
    var controller = require_controller();
    var frame = require_frame();
    var datebars = require_datebar();
    var agenda = require_agenda();
    var panels = require_panels();
    var C = require_common();
    var I = require_icons2();
    var F = require_format();
    module2.exports = function CompactEvents(props) {
      var h = props.h;
      var React = props.React;
      var lang = props.lang;
      var ctrl = controller.useEvents(React, props);
      var st = ctrl.state;
      var ctx = { h, React, C, api: props.api, lang, ctrl };
      React.useEffect(function() {
        ctrl.actions.applyDefaultSpan("week");
      }, []);
      function openCreate() {
        panels.openQuickCreate(ctx);
      }
      var top = frame.TopBar({
        h,
        title: lang === "en" ? "Calendar" : "\u65E5\u7A0B",
        sub: st.span === "week" ? F.fmtWeekRange(st.anchor, lang) : F.fmtDay(st.anchor, lang),
        children: [
          h(frame.Segmented, {
            key: "seg",
            h,
            lang,
            span: st.span,
            onPick: ctrl.actions.setSpan
          }),
          h(
            "button",
            {
              key: "today",
              type: "button",
              className: "wbca-iconbtn",
              disabled: F.isToday(st.anchor) && st.span === "day",
              onClick: ctrl.actions.goToday
            },
            lang === "en" ? "Today" : "\u4ECA\u5929"
          ),
          h(
            "button",
            {
              key: "cal",
              type: "button",
              className: "wbca-iconbtn",
              "aria-label": lang === "en" ? "Visible calendars" : "\u663E\u793A\u54EA\u4E9B\u65E5\u5386",
              onClick: function() {
                panels.openCalendarPick(ctx);
              }
            },
            h(I.Icon, { h, name: "calendar", size: 18 })
          ),
          h(
            "button",
            {
              key: "add",
              type: "button",
              className: "wbca-iconbtn",
              "data-primary": "1",
              "aria-label": lang === "en" ? "New event" : "\u65B0\u5EFA\u4E8B\u4EF6",
              onClick: openCreate
            },
            h(I.Icon, { h, name: "plus", size: 18 })
          )
        ]
      });
      var datebar = st.span === "month" ? h(datebars.MonthBar, { h, lang, anchor: st.anchor, onStep: ctrl.actions.stepPeriod }) : h(datebars.DateBar, {
        h,
        React,
        lang,
        anchor: st.anchor,
        counts: ctrl.counts,
        weeks: 2,
        onPick: ctrl.actions.selectDate,
        onStep: ctrl.actions.stepPeriod
      });
      var body;
      if (st.span === "week") {
        body = h(agenda.WeekAgenda, agenda.bind(ctx, {
          days: ctrl.weekDays,
          density: "D2",
          eventsOn: ctrl.eventsOn,
          openOf: function(day) {
            return st.weekOpen[day] !== void 0 ? st.weekOpen[day] : day === st.anchor;
          },
          onToggle: ctrl.actions.toggleWeek
        }));
      } else if (st.span === "month") {
        body = h("div", { className: "wbca-config" }, [
          h(agenda.MonthList, {
            key: "list",
            h,
            React,
            lang,
            days: ctrl.monthDays(),
            anchor: st.anchor,
            onPick: ctrl.actions.selectDate,
            onCreate: openCreate
          }),
          h(agenda.DayAgenda, agenda.bind(ctx, {
            key: "day",
            dayKey: st.anchor,
            events: ctrl.eventsOn(st.anchor),
            showHead: true,
            density: "D2"
          }))
        ]);
      } else {
        body = h(agenda.DayAgenda, agenda.bind(ctx, {
          dayKey: st.anchor,
          events: ctrl.eventsOn(st.anchor),
          showHead: true,
          density: "D2"
        }));
      }
      return h(frame.Frame, {
        h,
        React,
        ctrl,
        variant: "compact",
        top,
        datebar,
        body
      });
    };
  }
});

// packages/addons/calendar/client/views/events/narrow.cjs
var require_narrow = __commonJS({
  "packages/addons/calendar/client/views/events/narrow.cjs"(exports2, module2) {
    "use strict";
    var controller = require_controller();
    var frame = require_frame();
    var datebars = require_datebar();
    var agenda = require_agenda();
    var panels = require_panels();
    var C = require_common();
    var I = require_icons2();
    var F = require_format();
    var SB = require_sticky_bar();
    module2.exports = function NarrowEvents(props) {
      var h = props.h;
      var React = props.React;
      var lang = props.lang;
      var ctrl = controller.useEvents(React, props);
      var st = ctrl.state;
      var ctx = { h, React, C, api: props.api, lang, ctrl };
      React.useEffect(function() {
        ctrl.actions.applyDefaultSpan("day");
      }, []);
      function openCreate() {
        panels.openQuickCreate(ctx);
      }
      var top = frame.TopBar({
        h,
        title: lang === "en" ? "Calendar" : "\u65E5\u7A0B",
        sub: F.fmtDay(st.anchor, lang),
        children: [
          h(
            "button",
            {
              key: "cal",
              type: "button",
              className: "wbca-iconbtn",
              "aria-label": lang === "en" ? "Visible calendars" : "\u663E\u793A\u54EA\u4E9B\u65E5\u5386",
              onClick: function() {
                panels.openCalendarPick(ctx);
              }
            },
            h(I.Icon, { h, name: "calendar", size: 18 })
          ),
          h(
            "button",
            {
              key: "add",
              type: "button",
              className: "wbca-iconbtn",
              "data-primary": "1",
              "aria-label": lang === "en" ? "New event" : "\u65B0\u5EFA\u4E8B\u4EF6",
              onClick: openCreate
            },
            h(I.Icon, { h, name: "plus", size: 18 })
          )
        ]
      });
      var strip = st.span === "month" ? h(datebars.MonthBar, {
        h,
        lang,
        anchor: st.anchor,
        onStep: ctrl.actions.stepPeriod
      }) : h(datebars.DateBar, {
        h,
        React,
        lang,
        anchor: st.anchor,
        counts: ctrl.counts,
        weeks: 1,
        onPick: ctrl.actions.selectDate,
        onStep: ctrl.actions.stepPeriod
      });
      var datebar = h(
        "div",
        { className: "wbca-dateside" },
        [
          h(frame.Segmented, { key: "seg", h, lang, span: st.span, onPick: ctrl.actions.setSpan }),
          strip
        ]
      );
      var body;
      if (st.span === "week") {
        body = h(agenda.WeekAgenda, agenda.bind(ctx, {
          days: ctrl.weekDays,
          density: "D1",
          eventsOn: ctrl.eventsOn,
          openOf: function(day) {
            return st.weekOpen[day] !== void 0 ? st.weekOpen[day] : day === st.anchor;
          },
          onToggle: ctrl.actions.toggleWeek
        }));
      } else if (st.span === "month") {
        body = h("div", { className: "wbca-config" }, [
          h(agenda.MonthList, {
            key: "list",
            h,
            React,
            lang,
            days: ctrl.monthDays(),
            anchor: st.anchor,
            onPick: ctrl.actions.selectDate,
            onCreate: openCreate
          }),
          h(agenda.DayAgenda, agenda.bind(ctx, {
            key: "day",
            dayKey: st.anchor,
            events: ctrl.eventsOn(st.anchor),
            showHead: true,
            density: "D1"
          }))
        ]);
      } else {
        body = h(agenda.DayAgenda, agenda.bind(ctx, {
          dayKey: st.anchor,
          events: ctrl.eventsOn(st.anchor),
          showHead: true,
          density: "D1"
        }));
      }
      return h(frame.Frame, {
        h,
        React,
        ctrl,
        variant: "narrow",
        top,
        datebar,
        body,
        extraPad: 0,
        bottom: h(SB.StickyBar, {
          h,
          React,
          actions: [
            {
              key: "today",
              label: lang === "en" ? "Today" : "\u4ECA\u5929",
              disabled: F.isToday(st.anchor) && st.span === "day",
              onClick: ctrl.actions.goToday
            },
            {
              key: "create",
              label: lang === "en" ? "New" : "\u65B0\u5EFA",
              primary: true,
              onClick: openCreate
            }
          ]
        })
      });
    };
  }
});

// packages/addons/calendar/client/views/calendars.cjs
var require_calendars = __commonJS({
  "packages/addons/calendar/client/views/calendars.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var I = require_icons2();
    module2.exports = function DesktopCalendars(props) {
      var h = props.h;
      var React = props.React;
      var lang = props.lang;
      var api = props.api;
      var load = C.useLoad(React, api, "calendar.calendarList", {}, []);
      var stats = C.useLoad(React, api, "calendar.stats", {}, []);
      var items = load.data && load.data.items || [];
      var nameS = React.useState("");
      var name = nameS[0];
      var setName = nameS[1];
      var colorS = React.useState("");
      var color = colorS[0];
      var setColor = colorS[1];
      var errS = React.useState("");
      var err = errS[0];
      var setErr = errS[1];
      function refresh() {
        load.refresh();
        stats.refresh();
      }
      function add() {
        if (!String(name).trim()) {
          setErr(lang === "en" ? "Name is required" : "\u8BF7\u586B\u5199\u540D\u79F0");
          return;
        }
        C.call(api, "calendar.calendarCreate", { name: String(name).trim(), color }).then(function() {
          setName("");
          setColor("");
          setErr("");
          refresh();
        }).catch(function(e) {
          setErr(String(e && e.message || e));
        });
      }
      function remove(cal) {
        C.call(api, "calendar.calendarDelete", { id: cal.id }).then(refresh).catch(function(e) {
          setErr(String(e && e.message || e));
        });
      }
      return h("div", { className: "wbca-shell", "data-shell": "calendars-desktop" }, [
        h("div", { key: "top", className: "wbca-top" }, [
          h("div", { key: "t", className: "wbca-top-title" }, lang === "en" ? "Calendars" : "\u65E5\u5386"),
          h("span", { key: "s", className: "wbca-top-sub" }, (stats.data && stats.data.events !== void 0 ? stats.data.events : items.length) + (lang === "en" ? " events" : " \u4E2A\u4E8B\u4EF6")),
          h("button", { key: "r", type: "button", className: "wbca-iconbtn", onClick: refresh, "aria-label": lang === "en" ? "Refresh" : "\u5237\u65B0" }, h(I.Icon, { h, name: "refresh-cw", size: 16 }))
        ]),
        h("div", { key: "page", className: "wbca-page" }, [
          h("div", { key: "form", className: "wbca-form-grid" }, [
            h("input", { key: "n", className: "wbca-input", value: name, placeholder: lang === "en" ? "Calendar name" : "\u65E5\u5386\u540D\u79F0", onChange: function(e) {
              setName(e.target.value);
            } }),
            h("input", { key: "c", className: "wbca-input", value: color, placeholder: "#11a89b", onChange: function(e) {
              setColor(e.target.value);
            } })
          ]),
          err ? h("div", { key: "err", className: "wbca-form-error" }, err) : null,
          h("div", { key: "acts", className: "wbca-detail-actions" }, [
            h("button", { key: "add", type: "button", className: "wbca-btn", onClick: add }, lang === "en" ? "Add calendar" : "\u6DFB\u52A0\u65E5\u5386")
          ]),
          load.error ? h(C.Notice, { key: "err2", h, kind: "error", text: String(load.error) }) : null,
          h("div", { key: "list", className: "wbca-agenda" }, items.length ? items.map(function(cal) {
            return h("div", { key: cal.id, className: "wbca-cal-card" }, [
              cal.color ? h("span", { key: "s", className: "wbca-cal-swatch", style: { background: cal.color } }) : null,
              h("div", { key: "m", className: "wbca-cal-main" }, [
                h("div", { key: "n", className: "wbca-cal-name" }, cal.name || cal.id),
                h("div", { key: "t", className: "wbca-cal-meta" }, (cal.tz || "Asia/Shanghai") + " \xB7 " + cal.id)
              ]),
              h("div", { key: "a", className: "wbca-cal-acts" }, [
                h("button", { key: "del", type: "button", className: "wbca-btn", onClick: function() {
                  remove(cal);
                } }, lang === "en" ? "Delete" : "\u5220\u9664")
              ])
            ]);
          }) : h(C.Empty, { key: "none", h, text: lang === "en" ? "No calendars yet" : "\u8FD8\u6CA1\u6709\u65E5\u5386" }))
        ])
      ]);
    };
  }
});

// packages/addons/calendar/client/views/calendars/narrow.cjs
var require_narrow2 = __commonJS({
  "packages/addons/calendar/client/views/calendars/narrow.cjs"(exports2, module2) {
    "use strict";
    var panelHost = require_panel_host();
    var PS = require_panel_host();
    var CL = require_card_list();
    var SP = require_state_panel();
    var C = require_common();
    var I = require_icons2();
    var panels = panelHost.createStore();
    function CalFormPanel(props) {
      var ctx = props.ctx;
      var h = ctx.h;
      var React = ctx.React;
      var lang = ctx.lang;
      var cal = props.calendar || {};
      var nameS = React.useState(cal.name || "");
      var name = nameS[0];
      var setName = nameS[1];
      var colorS = React.useState(cal.color || "");
      var color = colorS[0];
      var setColor = colorS[1];
      var tzS = React.useState(cal.tz || "Asia/Shanghai");
      var tz = tzS[0];
      var setTz = tzS[1];
      var errS = React.useState("");
      var err = errS[0];
      var setErr = errS[1];
      function submit() {
        if (!String(name).trim()) {
          setErr(lang === "en" ? "Name is required" : "\u8BF7\u586B\u5199\u540D\u79F0");
          return;
        }
        var payload = { name: String(name).trim(), color, tz };
        var job = cal.id ? C.call(ctx.api, "calendar.calendarUpdate", Object.assign({ id: cal.id }, payload)) : C.call(ctx.api, "calendar.calendarCreate", payload);
        job.then(function() {
          props.onDone();
          props.close();
        }).catch(function(e) {
          setErr(String(e && e.message || e));
        });
      }
      return h("div", { className: "wbca-form" }, [
        h("label", { key: "name", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Name" : "\u540D\u79F0"),
          h("input", { key: "i", className: "wbca-input", value: name, autoFocus: true, onChange: function(e) {
            setName(e.target.value);
          } })
        ]),
        h("label", { key: "color", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Color" : "\u989C\u8272\uFF08\u5982 #11a89b\uFF09"),
          h("input", { key: "i", className: "wbca-input", value: color, placeholder: "#11a89b", onChange: function(e) {
            setColor(e.target.value);
          } })
        ]),
        h("label", { key: "tz", className: "wbca-field" }, [
          h("span", { key: "l", className: "wbca-label" }, lang === "en" ? "Time zone" : "\u65F6\u533A"),
          h("input", { key: "i", className: "wbca-input", value: tz, onChange: function(e) {
            setTz(e.target.value);
          } })
        ]),
        err ? h("div", { key: "err", className: "wbca-form-error", role: "alert" }, err) : null,
        h("div", { key: "acts", className: "wbca-detail-actions" }, [
          h("button", { key: "ok", type: "button", className: "wbca-btn", onClick: submit }, cal.id ? lang === "en" ? "Save" : "\u4FDD\u5B58" : lang === "en" ? "Create" : "\u521B\u5EFA"),
          h("button", { key: "no", type: "button", className: "wbca-btn", onClick: function() {
            props.close();
          } }, lang === "en" ? "Cancel" : "\u53D6\u6D88")
        ])
      ]);
    }
    function openForm(ctx, calendar, onDone) {
      var h = ctx.h;
      panels.push({
        id: calendar && calendar.id ? "cal-edit-" + calendar.id : "cal-create",
        kind: "bottom",
        height: "half",
        title: calendar && calendar.id ? ctx.lang === "en" ? "Rename calendar" : "\u7F16\u8F91\u65E5\u5386" : ctx.lang === "en" ? "New calendar" : "\u65B0\u5EFA\u65E5\u5386",
        render: function(api) {
          return h(CalFormPanel, { ctx, calendar, onDone, close: api.close });
        }
      });
    }
    function openDelete(ctx, calendar, onDone) {
      var h = ctx.h;
      var lang = ctx.lang;
      panels.push({
        id: "cal-del-" + calendar.id,
        kind: "dialog",
        title: lang === "en" ? "Delete calendar" : "\u5220\u9664\u65E5\u5386",
        render: function(api) {
          return h("div", { className: "wbca-detail" }, [
            h("div", { key: "q" }, lang === "en" ? "Delete \u201C" + (calendar.name || "") + "\u201D? Its events stay but are hidden." : "\u5220\u9664\u300C" + (calendar.name || "") + "\u300D\uFF1F\u5176\u4E2D\u4E8B\u4EF6\u4F1A\u4FDD\u7559\u4F46\u4E0D\u518D\u663E\u793A\u3002"),
            h("div", { key: "a", className: "wbca-detail-actions" }, [
              h("button", { key: "ok", type: "button", className: "wbca-btn", onClick: function() {
                C.call(ctx.api, "calendar.calendarDelete", { id: calendar.id }).then(function() {
                  onDone();
                  api.close();
                }).catch(function() {
                  api.close();
                });
              } }, lang === "en" ? "Delete" : "\u5220\u9664"),
              h("button", { key: "no", type: "button", className: "wbca-btn", onClick: function() {
                api.close();
              } }, lang === "en" ? "Cancel" : "\u53D6\u6D88")
            ])
          ]);
        }
      });
    }
    module2.exports = function NarrowCalendars(props) {
      var h = props.h;
      var React = props.React;
      var lang = props.lang;
      var api = props.api;
      var load = C.useLoad(React, api, "calendar.calendarList", {}, []);
      var stats = C.useLoad(React, api, "calendar.stats", {}, []);
      var items = load.data && load.data.items || [];
      var ctx = { h, React, C, api, lang };
      function refresh() {
        load.refresh();
        stats.refresh();
      }
      var top = h("div", { className: "wbca-top" }, [
        h("div", { key: "t", className: "wbca-top-title" }, lang === "en" ? "Calendars" : "\u65E5\u5386"),
        h("button", { key: "r", type: "button", className: "wbca-iconbtn", "aria-label": lang === "en" ? "Refresh" : "\u5237\u65B0", onClick: refresh }, h(I.Icon, { h, name: "refresh-cw", size: 16 })),
        h("button", { key: "add", type: "button", className: "wbca-iconbtn", "data-primary": "1", onClick: function() {
          openForm(ctx, null, refresh);
        } }, h(I.Icon, { h, name: "plus", size: 18 }), h("span", null, lang === "en" ? "New" : "\u65B0\u5EFA"))
      ]);
      var body;
      if (load.loading && !items.length) {
        body = h(SP.StatePanel, { h, React, kind: "skeleton", prefix: "wbca", label: lang === "en" ? "Loading calendars" : "\u52A0\u8F7D\u65E5\u5386" });
      } else if (load.error && !items.length) {
        body = h(SP.StatePanel, { h, React, kind: "error", title: lang === "en" ? "Load failed" : "\u52A0\u8F7D\u5931\u8D25", description: String(load.error).slice(0, 40), onRetry: refresh });
      } else if (!items.length) {
        body = h(SP.StatePanel, {
          h,
          React,
          kind: "empty",
          title: lang === "en" ? "No calendars" : "\u8FD8\u6CA1\u6709\u65E5\u5386",
          description: lang === "en" ? "Create one to start adding events." : "\u5EFA\u4E00\u4E2A\u65E5\u5386\uFF0C\u5C31\u80FD\u5F00\u59CB\u52A0\u4E8B\u4EF6\u4E86",
          actionLabel: lang === "en" ? "New" : "\u65B0\u5EFA",
          onAction: function() {
            openForm(ctx, null, refresh);
          }
        });
      } else {
        var overall = stats.data && stats.data.calendars || items.length;
        body = h(CL.CardList, {
          h,
          React,
          items,
          density: "D2",
          keyOf: function(cal) {
            return cal.id;
          },
          footnote: (lang === "en" ? "Calendars: " : "\u5171 ") + overall + (lang === "en" ? "" : " \u4E2A\u65E5\u5386"),
          onItemClick: function(cal) {
            openForm(ctx, cal, refresh);
          },
          renderItem: function(cal) {
            return h(CL.Card, {
              h,
              title: cal.name || cal.id,
              meta: [cal.tz || "Asia/Shanghai", (lang === "en" ? "ID " : "\u7F16\u53F7 ") + cal.id],
              body: cal.color ? h("span", { className: "wbca-cal-swatch", style: { background: cal.color } }) : null,
              actions: [
                h("button", { key: "edit", type: "button", className: "wbca-btn", onClick: function(e) {
                  if (e && e.stopPropagation) e.stopPropagation();
                  openForm(ctx, cal, refresh);
                } }, lang === "en" ? "Edit" : "\u7F16\u8F91"),
                h("button", { key: "del", type: "button", className: "wbca-btn", onClick: function(e) {
                  if (e && e.stopPropagation) e.stopPropagation();
                  openDelete(ctx, cal, refresh);
                } }, lang === "en" ? "Delete" : "\u5220\u9664")
              ]
            });
          }
        });
      }
      return h(PS.PanelHost, { h, React, store: panels }, [
        h("div", { key: "shell", className: "wbca-shell", "data-shell": "calendars-narrow" }, [
          top,
          h("div", { key: "page", className: "wbca-page" }, [load.error && items.length ? h(C.Notice, { key: "err", h, kind: "error", text: String(load.error) }) : null, body])
        ])
      ]);
    };
  }
});

// packages/addons/calendar/client/views/config.cjs
var require_config = __commonJS({
  "packages/addons/calendar/client/views/config.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var I = require_icons2();
    var BOUNDARY = [
      "\u4E8B\u4EF6\u65F6\u95F4\u4EE5 UTC \u6BEB\u79D2\u5B58\u50A8\uFF0C\u754C\u9762\u6309\u672C\u673A\u65F6\u533A\u663E\u793A\u4E0E\u5207\u5929\u3002",
      "\u91CD\u590D\u89C4\u5219\uFF08RRULE\uFF09\u53EA\u5B58\u539F\u6587\uFF0C\u4E0D\u5728\u5BA2\u6237\u7AEF\u5C55\u5F00\u3002",
      "\u65E5\u5386\u5220\u9664\u662F\u8F6F\u5220\uFF1A\u4E8B\u4EF6\u4FDD\u7559\uFF0C\u4F46\u4E0D\u518D\u51FA\u73B0\u5728\u4EFB\u4F55\u89C6\u56FE\u3002",
      "\u5355\u6B21\u67E5\u8BE2\u4E0A\u9650 500 \u6761\uFF0C\u65E5\u7A0B\u6309\u300C\u5F53\u524D\u8DE8\u5EA6\u524D\u540E\u5404\u4E00\u5468\u300D\u53D6\u7A97\u53E3\u3002"
    ];
    function kv(h, label, value) {
      return h("div", { key: label, className: "wbca-kv-row" }, [
        h("span", { key: "k", className: "wbca-kv-key" }, label),
        h("strong", { key: "v", className: "wbca-kv-val" }, value === void 0 || value === null ? "\u2014" : String(value))
      ]);
    }
    module2.exports = function DesktopConfig(props) {
      var h = props.h;
      var React = props.React;
      var lang = props.lang;
      var api = props.api;
      var load = C.useLoad(React, api, "calendar.stats", {}, []);
      var stats = load.data || {};
      return h("div", { className: "wbca-shell", "data-shell": "config-desktop" }, [
        h("div", { key: "top", className: "wbca-top" }, [
          h("div", { key: "t", className: "wbca-top-title" }, lang === "en" ? "Settings" : "\u8BBE\u7F6E"),
          h("button", { key: "r", type: "button", className: "wbca-iconbtn", "aria-label": lang === "en" ? "Refresh" : "\u5237\u65B0", onClick: load.refresh }, h(I.Icon, { h, name: "refresh-cw", size: 16 }))
        ]),
        h("div", { key: "page", className: "wbca-page" }, [
          load.error ? h(C.Notice, { key: "e", h, kind: "error", text: String(load.error) }) : null,
          h("div", { key: "s", className: "wbca-config" }, [
            h("section", { key: "overview", className: "wbca-config-sec" }, [
              h("h3", { key: "h" }, lang === "en" ? "Overview" : "\u6982\u51B5"),
              kv(h, lang === "en" ? "Version" : "\u6570\u636E\u7248\u672C", stats.version),
              kv(h, lang === "en" ? "Calendars" : "\u65E5\u5386\u6570", stats.calendars),
              kv(h, lang === "en" ? "Events" : "\u4E8B\u4EF6\u6570", stats.events),
              kv(h, lang === "en" ? "Upcoming" : "\u5F85\u5F00\u59CB", stats.upcoming),
              kv(h, lang === "en" ? "Next 7 days" : "\u672A\u6765 7 \u5929", stats.next7d)
            ]),
            h("section", { key: "sync", className: "wbca-config-sec" }, [
              h("h3", { key: "h" }, lang === "en" ? "Data & sync" : "\u6570\u636E\u4E0E\u540C\u6B65"),
              h("ul", { key: "u", className: "wbca-ul" }, BOUNDARY.map(function(line, index) {
                return h("li", { key: index }, line);
              }))
            ]),
            h("section", { key: "raw", className: "wbca-config-sec" }, [
              h("h3", { key: "h" }, lang === "en" ? "Raw" : "\u5F53\u524D\u6570\u636E"),
              h(C.Json, { key: "j", h, value: stats })
            ])
          ])
        ])
      ]);
    };
  }
});

// packages/addons/calendar/client/views/config/narrow.cjs
var require_narrow3 = __commonJS({
  "packages/addons/calendar/client/views/config/narrow.cjs"(exports2, module2) {
    "use strict";
    var SP = require_state_panel();
    var SF = require_section_fold();
    var C = require_common();
    var I = require_icons2();
    function kvRows(h, stats, lang) {
      var rows = [
        [lang === "en" ? "Version" : "\u6570\u636E\u7248\u672C", stats.version || "\u2014"],
        [lang === "en" ? "Calendars" : "\u65E5\u5386\u6570", stats.calendars],
        [lang === "en" ? "Events" : "\u4E8B\u4EF6\u6570", stats.events],
        [lang === "en" ? "Upcoming" : "\u5F85\u5F00\u59CB", stats.upcoming],
        [lang === "en" ? "Next 7 days" : "\u672A\u6765 7 \u5929", stats.next7d]
      ];
      return h("dl", { className: "wbca-kv" }, rows.map(function(row) {
        return h("div", { key: row[0], style: { display: "contents" } }, [
          h("dt", { key: "k" }, row[0]),
          h("dd", { key: "v" }, row[1] === void 0 || row[1] === null ? "\u2014" : String(row[1]))
        ]);
      }));
    }
    var BOUNDARY = [
      "\u4E8B\u4EF6\u65F6\u95F4\u4EE5 UTC \u6BEB\u79D2\u5B58\u50A8\uFF0C\u754C\u9762\u6309\u672C\u673A\u65F6\u533A\u663E\u793A\u4E0E\u5207\u5929\u3002",
      "\u91CD\u590D\u89C4\u5219\uFF08RRULE\uFF09\u53EA\u5B58\u539F\u6587\uFF0C\u4E0D\u5728\u5BA2\u6237\u7AEF\u5C55\u5F00\u3002",
      "\u65E5\u5386\u5220\u9664\u662F\u8F6F\u5220\uFF1A\u4E8B\u4EF6\u4FDD\u7559\uFF0C\u4F46\u4E0D\u518D\u51FA\u73B0\u5728\u4EFB\u4F55\u89C6\u56FE\u3002",
      "\u5355\u6B21\u67E5\u8BE2\u4E0A\u9650 500 \u6761\uFF0C\u65E5\u7A0B\u6309\u300C\u5F53\u524D\u8DE8\u5EA6\u524D\u540E\u5404\u4E00\u5468\u300D\u53D6\u7A97\u53E3\u3002"
    ];
    module2.exports = function NarrowConfig(props) {
      var h = props.h;
      var React = props.React;
      var lang = props.lang;
      var api = props.api;
      var load = C.useLoad(React, api, "calendar.stats", {}, []);
      var Folds = SF.createSectionFold(React);
      var stats = load.data || {};
      var top = h("div", { className: "wbca-top" }, [
        h("div", { key: "t", className: "wbca-top-title" }, lang === "en" ? "Settings" : "\u8BBE\u7F6E"),
        h("button", { key: "r", type: "button", className: "wbca-iconbtn", "aria-label": lang === "en" ? "Refresh" : "\u5237\u65B0", onClick: load.refresh }, h(I.Icon, { h, name: "refresh-cw", size: 16 }))
      ]);
      var body;
      if (load.loading && !load.data) {
        body = h(SP.StatePanel, { h, React, kind: "skeleton", prefix: "wbca", label: lang === "en" ? "Loading" : "\u52A0\u8F7D\u8BBE\u7F6E" });
      } else if (load.error && !load.data) {
        body = h(SP.StatePanel, { h, React, kind: "error", title: lang === "en" ? "Load failed" : "\u52A0\u8F7D\u5931\u8D25", description: String(load.error).slice(0, 40), onRetry: load.refresh });
      } else {
        body = h("div", { className: "wbca-config" }, [
          h(Folds.SectionFold, {
            key: "overview",
            h,
            id: "overview",
            title: lang === "en" ? "Overview" : "\u6982\u51B5",
            strategy: "always",
            storageKey: "wbca-config"
          }, kvRows(h, stats, lang)),
          h(Folds.SectionFold, {
            key: "sync",
            h,
            id: "sync",
            title: lang === "en" ? "Data & sync" : "\u6570\u636E\u4E0E\u540C\u6B65",
            strategy: "never",
            storageKey: "wbca-config"
          }, h("ul", { className: "wbca-ul" }, BOUNDARY.map(function(line, index) {
            return h("li", { key: index }, line);
          }))),
          h(Folds.SectionFold, {
            key: "raw",
            h,
            id: "raw",
            title: lang === "en" ? "Raw" : "\u5F53\u524D\u6570\u636E",
            strategy: "never",
            storageKey: "wbca-config"
          }, h(C.Json, { h, value: stats }))
        ]);
      }
      return h("div", { className: "wbca-shell", "data-shell": "config-narrow" }, [
        top,
        h("div", { key: "page", className: "wbca-page" }, [
          load.error && load.data ? h(C.Notice, { key: "e", h, kind: "error", text: String(load.error) }) : null,
          body
        ])
      ]);
    };
  }
});

// packages/addons/calendar/client/client.src.cjs
var GLYPHS = require_icons2().ICONS;
(function() {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    if (typeof console !== "undefined") console.error("[dsh-workbench-calendar] \u5BBF\u4E3B\u524D\u7AEF\u672A\u5C31\u7EEA");
    module.exports = { name: "dsh-workbench-calendar", inject: [], apply: function() {
    } };
    return;
  }
  var React = require("react");
  var h = React.createElement;
  var CSS = require_styles();
  var ICONS = {
    calendar: GLYPHS["calendar-days"],
    grid: GLYPHS["calendar"],
    sliders: GLYPHS["sliders-horizontal"],
    list: GLYPHS["list"]
  };
  function Icon2(props) {
    var C = ICONS[props.name] || ICONS.calendar;
    return h(C, { size: props.size || 14, strokeWidth: 2, "aria-hidden": "true", className: "wbg-svg" });
  }
  function tabIcon(name) {
    return function() {
      return h(Icon2, { name, size: 14 });
    };
  }
  var withProps = require_view_props()(h, React, host.Slot);
  var injectStyles = require_inject_styles();
  function ensureStyles() {
    injectStyles({ id: "wb-calendar-style", css: CSS, addon: "wb-addon-calendar" });
  }
  ensureStyles();
  var EventsDesktop = withProps(require_events(), "\u65E5\u7A0B");
  var EventsWide = withProps(require_wide(), "\u65E5\u7A0B");
  var EventsCompact = withProps(require_compact(), "\u65E5\u7A0B");
  var EventsNarrow = withProps(require_narrow(), "\u65E5\u7A0B");
  var CalendarsDesktop = withProps(require_calendars(), "\u65E5\u5386");
  var CalendarsNarrow = withProps(require_narrow2(), "\u65E5\u5386");
  var ConfigDesktop = withProps(require_config(), "\u8BBE\u7F6E");
  var ConfigNarrow = withProps(require_narrow3(), "\u8BBE\u7F6E");
  host.registerAddon({
    id: "wb-addon-calendar",
    version: "0.1.30",
    icon: GLYPHS["calendar-days"],
    views: [
      {
        id: "events",
        icon: tabIcon("calendar"),
        title: { zh: "\u65E5\u7A0B", en: "Agenda" },
        component: EventsDesktop,
        display: [
          { id: "wide", when: { maxWidth: 899 }, component: EventsWide },
          { id: "compact", when: { maxWidth: 759 }, component: EventsCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: EventsNarrow }
        ]
      },
      {
        id: "calendars",
        icon: tabIcon("grid"),
        title: { zh: "\u65E5\u5386", en: "Calendars" },
        component: CalendarsDesktop,
        display: [{ id: "narrow", when: { maxWidth: 759 }, component: CalendarsNarrow }]
      },
      {
        id: "config",
        icon: tabIcon("sliders"),
        title: { zh: "\u8BBE\u7F6E", en: "Settings" },
        component: ConfigDesktop,
        display: [{ id: "narrow", when: { maxWidth: 759 }, component: ConfigNarrow }]
      }
    ]
  });
  module.exports = { name: "dsh-workbench-calendar", inject: [], apply: function() {
  } };
})();
    return module.exports;
  },
});
