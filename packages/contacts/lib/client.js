// 由 scripts/build/build-addon-clients.mjs 生成；请修改对应 client/client.src.cjs 后重新构建。
window.__ModuleLoader__ = window.__ModuleLoader__ || { modules: {}, load: function (m) { this.modules[m.id] = m.factory; } };
window.__ModuleLoader__.load({
  id: "dsh-workbench-contacts",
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs
var database_exports = {};
__export(database_exports, {
  __iconData: () => __iconData,
  default: () => Database
});
var __iconData, Database;
var init_database = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs"() {
    init_createLucideIcon();
    __iconData = {
      name: "database",
      size: 24,
      node: [
        ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
        ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
        ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
      ]
    };
    __iconData.node;
    Database = createLucideIcon(__iconData);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder.mjs
var folder_exports = {};
__export(folder_exports, {
  __iconData: () => __iconData2,
  default: () => Folder
});
var __iconData2, Folder;
var init_folder = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder.mjs"() {
    init_createLucideIcon();
    __iconData2 = {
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
    __iconData2.node;
    Folder = createLucideIcon(__iconData2);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs
var list_exports = {};
__export(list_exports, {
  __iconData: () => __iconData3,
  default: () => List
});
var __iconData3, List;
var init_list = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs"() {
    init_createLucideIcon();
    __iconData3 = {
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
    __iconData3.node;
    List = createLucideIcon(__iconData3);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs
var sliders_horizontal_exports = {};
__export(sliders_horizontal_exports, {
  __iconData: () => __iconData4,
  default: () => SlidersHorizontal
});
var __iconData4, SlidersHorizontal;
var init_sliders_horizontal = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs"() {
    init_createLucideIcon();
    __iconData4 = {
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
    __iconData4.node;
    SlidersHorizontal = createLucideIcon(__iconData4);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/upload.mjs
var upload_exports = {};
__export(upload_exports, {
  __iconData: () => __iconData5,
  default: () => Upload
});
var __iconData5, Upload;
var init_upload = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/upload.mjs"() {
    init_createLucideIcon();
    __iconData5 = {
      name: "upload",
      size: 24,
      node: [
        ["path", { d: "M12 3v12", key: "1x0j5s" }],
        ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
        ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
      ]
    };
    __iconData5.node;
    Upload = createLucideIcon(__iconData5);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
var users_exports = {};
__export(users_exports, {
  __iconData: () => __iconData6,
  default: () => Users
});
var __iconData6, Users;
var init_users = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs"() {
    init_createLucideIcon();
    __iconData6 = {
      name: "users",
      size: 24,
      node: [
        ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
        ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
        ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
        ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
      ]
    };
    __iconData6.node;
    Users = createLucideIcon(__iconData6);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user-plus.mjs
var user_plus_exports = {};
__export(user_plus_exports, {
  __iconData: () => __iconData7,
  default: () => UserPlus
});
var __iconData7, UserPlus;
var init_user_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user-plus.mjs"() {
    init_createLucideIcon();
    __iconData7 = {
      name: "user-plus",
      size: 24,
      node: [
        ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
        ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
        ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
        ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
      ]
    };
    __iconData7.node;
    UserPlus = createLucideIcon(__iconData7);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/phone.mjs
var phone_exports = {};
__export(phone_exports, {
  __iconData: () => __iconData8,
  default: () => Phone
});
var __iconData8, Phone;
var init_phone = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/phone.mjs"() {
    init_createLucideIcon();
    __iconData8 = {
      name: "phone",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
            key: "9njp5v"
          }
        ]
      ]
    };
    __iconData8.node;
    Phone = createLucideIcon(__iconData8);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mail.mjs
var mail_exports = {};
__export(mail_exports, {
  __iconData: () => __iconData9,
  default: () => Mail
});
var __iconData9, Mail;
var init_mail = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mail.mjs"() {
    init_createLucideIcon();
    __iconData9 = {
      name: "mail",
      size: 24,
      node: [
        ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
        ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
      ]
    };
    __iconData9.node;
    Mail = createLucideIcon(__iconData9);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs
var copy_exports = {};
__export(copy_exports, {
  __iconData: () => __iconData10,
  default: () => Copy
});
var __iconData10, Copy;
var init_copy = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs"() {
    init_createLucideIcon();
    __iconData10 = {
      name: "copy",
      size: 24,
      node: [
        ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
        ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
      ]
    };
    __iconData10.node;
    Copy = createLucideIcon(__iconData10);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs
var ellipsis_exports = {};
__export(ellipsis_exports, {
  __iconData: () => __iconData12,
  default: () => Ellipsis
});
var __iconData12, Ellipsis;
var init_ellipsis = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs"() {
    init_createLucideIcon();
    __iconData12 = {
      name: "ellipsis",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
        ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
        ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
      ],
      aliases: ["more-horizontal"]
    };
    __iconData12.node;
    Ellipsis = createLucideIcon(__iconData12);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs
var pencil_exports = {};
__export(pencil_exports, {
  __iconData: () => __iconData13,
  default: () => Pencil
});
var __iconData13, Pencil;
var init_pencil = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pencil.mjs"() {
    init_createLucideIcon();
    __iconData13 = {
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
    __iconData13.node;
    Pencil = createLucideIcon(__iconData13);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData14, Trash;
var init_trash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs"() {
    init_createLucideIcon();
    __iconData14 = {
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
    __iconData14.node;
    Trash = createLucideIcon(__iconData14);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
var check_exports = {};
__export(check_exports, {
  __iconData: () => __iconData15,
  default: () => Check
});
var __iconData15, Check;
var init_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs"() {
    init_createLucideIcon();
    __iconData15 = {
      name: "check",
      size: 24,
      node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
    };
    __iconData15.node;
    Check = createLucideIcon(__iconData15);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
var x_exports = {};
__export(x_exports, {
  __iconData: () => __iconData16,
  default: () => X
});
var __iconData16, X;
var init_x = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs"() {
    init_createLucideIcon();
    __iconData16 = {
      name: "x",
      size: 24,
      node: [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
      ]
    };
    __iconData16.node;
    X = createLucideIcon(__iconData16);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs
var plus_exports = {};
__export(plus_exports, {
  __iconData: () => __iconData17,
  default: () => Plus
});
var __iconData17, Plus;
var init_plus = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plus.mjs"() {
    init_createLucideIcon();
    __iconData17 = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }]
      ]
    };
    __iconData17.node;
    Plus = createLucideIcon(__iconData17);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var arrow_left_exports = {};
__export(arrow_left_exports, {
  __iconData: () => __iconData18,
  default: () => ArrowLeft
});
var __iconData18, ArrowLeft;
var init_arrow_left = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs"() {
    init_createLucideIcon();
    __iconData18 = {
      name: "arrow-left",
      size: 24,
      node: [
        ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
        ["path", { d: "M19 12H5", key: "x3x0zl" }]
      ]
    };
    __iconData18.node;
    ArrowLeft = createLucideIcon(__iconData18);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
var chevron_right_exports = {};
__export(chevron_right_exports, {
  __iconData: () => __iconData19,
  default: () => ChevronRight
});
var __iconData19, ChevronRight;
var init_chevron_right = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs"() {
    init_createLucideIcon();
    __iconData19 = {
      name: "chevron-right",
      size: 24,
      node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
    };
    __iconData19.node;
    ChevronRight = createLucideIcon(__iconData19);
  }
});

// packages/addons/contacts/client/ui/icons.cjs
var require_icons2 = __commonJS({
  "packages/addons/contacts/client/ui/icons.cjs"(exports2, module2) {
    "use strict";
    var icons = require_icons();
    var set = icons.create("wbct", {
      "database": (init_database(), __toCommonJS(database_exports)).default,
      "folder": (init_folder(), __toCommonJS(folder_exports)).default,
      "list": (init_list(), __toCommonJS(list_exports)).default,
      "sliders-horizontal": (init_sliders_horizontal(), __toCommonJS(sliders_horizontal_exports)).default,
      "upload": (init_upload(), __toCommonJS(upload_exports)).default,
      "users": (init_users(), __toCommonJS(users_exports)).default,
      "user-plus": (init_user_plus(), __toCommonJS(user_plus_exports)).default,
      "phone": (init_phone(), __toCommonJS(phone_exports)).default,
      "mail": (init_mail(), __toCommonJS(mail_exports)).default,
      "copy": (init_copy(), __toCommonJS(copy_exports)).default,
      "search": (init_search(), __toCommonJS(search_exports)).default,
      "more-horizontal": (init_more_horizontal(), __toCommonJS(more_horizontal_exports)).default,
      "pencil": (init_pencil(), __toCommonJS(pencil_exports)).default,
      "trash-2": (init_trash_2(), __toCommonJS(trash_2_exports)).default,
      "check": (init_check(), __toCommonJS(check_exports)).default,
      "x": (init_x(), __toCommonJS(x_exports)).default,
      "plus": (init_plus(), __toCommonJS(plus_exports)).default,
      "arrow-left": (init_arrow_left(), __toCommonJS(arrow_left_exports)).default,
      "chevron-right": (init_chevron_right(), __toCommonJS(chevron_right_exports)).default,
      "ellipsis": (init_ellipsis(), __toCommonJS(ellipsis_exports)).default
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

// packages/addons/lib/card-density.cjs
var require_card_density = __commonJS({
  "packages/addons/lib/card-density.cjs"(exports2, module2) {
    "use strict";
    var LEVELS = {
      D1: { lines: 2, fields: 2, metaMax: 1, actions: 2 },
      D2: { lines: 3, fields: 4, metaMax: 3, actions: 2 },
      D3: { lines: 4, fields: 6, metaMax: 5, actions: 1 }
    };
    var CARD_DENSITIES = ["D1", "D2", "D3"];
    var CSS = [
      ":root{--wb-card-gap:8px;--wb-card-pad-y:11px;--wb-card-pad-x:12px;--wb-card-thumb:56px;--wb-card-title:14px;--wb-card-meta:13px;--wb-card-body:12px;--wb-card-lines:2}",
      '[data-wb-card-density="D1"]{--wb-card-title:15px;--wb-card-meta:13px;--wb-card-body:12px;--wb-card-lines:1}',
      '[data-wb-card-density="D2"]{--wb-card-title:14px;--wb-card-meta:13px;--wb-card-body:12px;--wb-card-lines:2}',
      '[data-wb-card-density="D3"]{--wb-card-title:13px;--wb-card-meta:13px;--wb-card-body:12px;--wb-card-lines:3}',
      // 字号只认变量：只要挂了密度属性，三类文字全部跟 token 走，模块不许再写 px。
      "[data-wb-card-density] .wbcard-title{font-size:var(--wb-card-title)}",
      "[data-wb-card-density] .wbcard-meta,[data-wb-card-density] .wbcard-badge,[data-wb-card-density] .wbcard-group-count{font-size:var(--wb-card-meta)}",
      "[data-wb-card-density] .wbcard-body{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--wb-card-lines);overflow:hidden}"
    ].join("\n");
    function levelOf(density) {
      if (density === void 0 || density === null || density === "") return null;
      var text = String(density).trim().toUpperCase();
      if (text === "1" || text === "2" || text === "3") text = "D" + text;
      return LEVELS[text] ? text : null;
    }
    function caps(density) {
      var name = levelOf(density);
      if (!name) return null;
      var level = LEVELS[name];
      return {
        name,
        fields: level.fields,
        metaMax: level.metaMax,
        // 整卡行预算 = 标题 1 行 + 正文，正文 clamp 取剩余行数。
        bodyLines: Math.max(1, level.lines - 1),
        actions: level.actions
      };
    }
    module2.exports = {
      CSS,
      LEVELS,
      CARD_DENSITIES,
      levelOf,
      caps
    };
  }
});

// packages/addons/contacts/client/ui/styles.cjs
var require_styles = __commonJS({
  "packages/addons/contacts/client/ui/styles.cjs"(exports2, module2) {
    "use strict";
    var BASE = require_client_base_styles()("wbct");
    var panelHost = require_panel_host();
    var stickyBar = require_sticky_bar();
    var scrollStrip = require_scroll_strip();
    var statePanel = require_state_panel();
    var cardList = require_card_list();
    var cardDensity = require_card_density();
    var OWN = `
/* \u2500\u2500 \u5C4F\u9AA8\u67B6 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.wbct-shell{display:flex;flex-direction:column;height:100%;min-height:0;padding:0;gap:0;overflow:hidden}
.wbct-bar{display:flex;align-items:center;gap:8px;flex:none;min-height:52px;padding:8px 12px;border-bottom:1px solid var(--wb-line);background:var(--wb-card)}
.wbct-bar h2{margin:0;font-size:16px;font-weight:650;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbct-grow{flex:1 1 auto;min-width:0}
.wbct-ico{display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:40px;height:40px;padding:0;border:1px solid transparent;border-radius:9px;background:transparent;color:var(--wb-text);cursor:pointer}
.wbct-ico:hover,.wbct-ico:focus-visible{border-color:var(--wb-line);background:var(--wb-surface);outline:0}
.wbct-ico[aria-pressed=true]{border-color:var(--wb-accent);color:var(--wb-accent)}
.wbct-body{display:flex;flex:1 1 auto;min-height:0;flex-direction:column;overflow:hidden}
.wbct-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:10px 12px 20px;overscroll-behavior:contain}
.wbct-scroll[data-selecting=true]{padding-bottom:20px}
.wbct-note{flex:none;padding:6px 12px;font-size:12px;color:var(--wb-muted)}
.wbct-notice{margin:8px 12px 0}

/* \u2500\u2500 \u5217\u8868\u91CC\u7684\u5361\u7247 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.wbct-list{padding-bottom:4px}
/* \u7D27\u51D1\u6863\uFF08520\u2013759\uFF09\u5217\u8868\u4E24\u5217\uFF1A\u5BBD\u5EA6\u591F\u653E\u4E0B\u4E24\u5F20\u4EBA\u5361\uFF0C\u4E00\u5C4F\u770B\u5230\u66F4\u591A\u4EBA */
.wbct-grid-two .wbcard-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:start}
.wbct-contact-card .wbcard-title{font-weight:650}
.wbct-contact-line{color:var(--wb-muted);overflow-wrap:anywhere}
.wbct-card-picked{outline:2px solid var(--wb-accent);outline-offset:-2px}
.wbct-card-picked .wbcard-title:before{content:"\u2713 ";color:var(--wb-accent)}
.wbct-shell[data-bar=true] .wbct-scroll{padding-bottom:calc(76px + var(--wb-safe-bottom,0px))}
.wbct-rowact{display:inline-flex;align-items:center;justify-content:center;min-width:38px;height:38px;padding:0;border:1px solid var(--wb-line);border-radius:8px;background:var(--wb-surface);color:var(--wb-text);cursor:pointer;text-decoration:none}
.wbct-rowact:hover,.wbct-rowact:focus-visible{border-color:var(--wb-accent);color:var(--wb-accent);outline:0}
.wbct-rowact.danger{color:var(--wb-danger);border-color:color-mix(in oklab,var(--wb-danger) 35%,var(--wb-line))}
.wbct-picked{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;border:1px solid var(--wb-line);color:transparent;flex:none}
.wbct-picked[data-on=true]{background:var(--wb-accent);border-color:var(--wb-accent);color:var(--wb-card)}
.wbct-sel-head{display:flex;align-items:center;gap:8px;flex:none;padding:8px 12px;border-bottom:1px solid var(--wb-line);background:color-mix(in oklab,var(--wb-accent) 8%,var(--wb-card));font-size:13px}

/* \u2500\u2500 \u8BE6\u60C5\uFF1A\u9996\u5C4F\u52A8\u4F5C\u533A \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.wbct-detail{display:flex;flex-direction:column;min-height:0;flex:1 1 auto}
.wbct-detail-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:14px 16px 20px}
.wbct-hero{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.wbct-avatar{display:inline-flex;align-items:center;justify-content:center;flex:none;width:48px;height:48px;border-radius:50%;background:color-mix(in oklab,var(--wb-accent) 16%,var(--wb-surface));color:var(--wb-accent);font-size:18px;font-weight:650}
.wbct-hero-main{min-width:0}
.wbct-hero-name{margin:0;font-size:20px;line-height:1.25;font-weight:700;overflow-wrap:anywhere}
.wbct-hero-sub{margin:2px 0 0;font-size:12px;color:var(--wb-muted);overflow-wrap:anywhere}
.wbct-acts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0 14px}
.wbct-actbtn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 12px;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface);color:var(--wb-text);font:inherit;font-size:14px;text-decoration:none;cursor:pointer}
.wbct-actbtn:hover,.wbct-actbtn:focus-visible{border-color:var(--wb-accent);outline:0}
.wbct-actbtn[data-primary=true]{background:var(--wb-accent);border-color:var(--wb-accent);color:var(--wb-card)}
.wbct-actbtn[data-tone=danger]{color:var(--wb-danger);border-color:color-mix(in oklab,var(--wb-danger) 40%,var(--wb-line))}
.wbct-fields-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 16px}
.wbct-section{margin-top:14px}
.wbct-section h3{margin:0 0 6px;font-size:12px;font-weight:650;color:var(--wb-muted);letter-spacing:.02em}
.wbct-fieldrow{display:grid;grid-template-columns:22px minmax(0,1fr) 40px;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--wb-line)}
.wbct-fieldmain{display:flex;flex-direction:column;gap:1px;min-width:0;padding:0;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.wbct-fieldmain:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px;border-radius:6px}
.wbct-fieldkind{font-size:11px;color:var(--wb-muted)}
.wbct-fieldvalue{font-size:14px;overflow-wrap:anywhere}
.wbct-fieldvalue.mono{font-variant-numeric:tabular-nums}
.wbct-info{display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13px}
.wbct-info span{color:var(--wb-muted);flex:none;min-width:56px}
.wbct-info p{margin:0;overflow-wrap:anywhere;white-space:pre-wrap}
.wbct-confirm{margin:12px 0 0;padding:10px 12px;border:1px solid color-mix(in oklab,var(--wb-danger) 45%,var(--wb-line));border-radius:10px;background:color-mix(in oklab,var(--wb-danger) 7%,var(--wb-surface))}
.wbct-confirm p{margin:0 0 8px;font-size:12px;line-height:1.5}
.wbct-detail-foot{flex:none;display:flex;gap:8px;padding:8px 16px calc(8px + var(--wb-safe-bottom,0px));border-top:1px solid var(--wb-line);background:var(--wb-card)}
.wbct-detail-foot .wbct-btn{min-height:40px;flex:1 1 0}

/* \u2500\u2500 \u7F16\u8F91\uFF1A\u4E00\u5C4F\u4E00\u8868\u5355 + \u5E95\u90E8\u4FDD\u5B58 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.wbct-editor{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}
.wbct-editor-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:14px 16px 20px;display:flex;flex-direction:column;gap:12px}
.wbct-editor .wbct-field input,.wbct-editor .wbct-field select,.wbct-editor .wbct-field textarea{min-height:40px;font-size:14px}
.wbct-editfields{display:flex;flex-direction:column;gap:8px}
.wbct-editrow{display:grid;grid-template-columns:88px minmax(0,1fr) 40px;gap:6px;align-items:center}
.wbct-editrow select,.wbct-editrow input{min-height:40px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:inherit;font:inherit;font-size:13px;padding:0 8px;min-width:0}
.wbct-editrow .wbct-ico{height:40px;min-width:40px}
.wbct-checkrow{display:flex;flex-wrap:wrap;gap:6px}
.wbct-check{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 10px;border:1px solid var(--wb-line);border-radius:999px;background:var(--wb-surface);font-size:13px;cursor:pointer}
.wbct-check[data-on=true]{border-color:var(--wb-accent);color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 12%,var(--wb-surface))}
.wbct-err{color:var(--wb-danger);font-size:12px}

/* \u2500\u2500 \u641C\u7D22\u9875 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.wbct-search-form{flex:none;display:flex;gap:8px;padding:10px 12px;border-bottom:1px solid var(--wb-line)}
.wbct-search-form input{flex:1 1 auto;min-width:0;min-height:40px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:inherit;font:inherit;font-size:14px;padding:0 10px}
.wbct-hit{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:8px 4px;border:0;border-bottom:1px solid var(--wb-line);background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.wbct-hit:hover,.wbct-hit:focus-visible{background:var(--wb-surface);outline:0}
.wbct-hit-main{min-width:0;flex:1 1 auto}
.wbct-hit-name{font-size:14px;font-weight:600}
.wbct-hit-sub{font-size:12px;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* \u2500\u2500 \u4E2D\u6863/\u5BBD\u6863\u5E76\u5B58\u5E03\u5C40 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.wbct-mid{display:grid;grid-template-columns:minmax(260px,340px) minmax(0,1fr);flex:1 1 auto;min-height:0}
.wbct-wide{display:grid;grid-template-columns:180px minmax(280px,380px) minmax(0,1fr);flex:1 1 auto;min-height:0}
.wbct-pane{display:flex;flex-direction:column;min-height:0;min-width:0;border-right:1px solid var(--wb-line);background:var(--wb-card)}
.wbct-pane:last-child{border-right:0}
.wbct-rail{display:flex;flex-direction:column;min-height:0;overflow:auto;padding:8px;border-right:1px solid var(--wb-line);background:var(--wb-card)}
.wbct-rail-title{padding:6px 8px;font-size:11px;font-weight:650;color:var(--wb-muted)}
.wbct-railbtn{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:38px;padding:0 8px;border:1px solid transparent;border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:13px;text-align:left;cursor:pointer}
.wbct-railbtn:hover,.wbct-railbtn:focus-visible{background:var(--wb-surface);outline:0}
.wbct-railbtn[data-active=true]{border-color:var(--wb-accent);color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 10%,var(--wb-surface))}
.wbct-railcount{font-size:11px;color:var(--wb-muted);font-variant-numeric:tabular-nums}
.wbct-toolbar{display:flex;align-items:center;gap:8px;flex:none;padding:8px 10px;border-bottom:1px solid var(--wb-line)}
.wbct-toolbar select{min-height:34px;max-width:150px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:inherit;font:inherit;font-size:12px;padding:0 6px}
.wbct-tablewrap{flex:1 1 auto;min-height:0;overflow:auto}
.wbct-table{width:100%;border-collapse:collapse}
.wbct-table tr{cursor:pointer}
.wbct-table tr:hover{background:var(--wb-surface)}
.wbct-table .wbct-row{cursor:pointer}
.wbct-table tr[data-active=true]{background:color-mix(in oklab,var(--wb-accent) 9%,transparent)}
.wbct-table th{position:sticky;top:0;z-index:1;background:var(--wb-card)}
.wbct-table td{font-size:12px}
.wbct-namecell{display:flex;align-items:center;gap:8px;min-width:0}
.wbct-namecell b{overflow-wrap:anywhere}
.wbct-paneempty{padding:24px 18px}

/* \u2500\u2500 \u5206\u7EC4\u89C6\u56FE \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.wbct-groupcard{display:flex;align-items:center;gap:10px}
.wbct-swatch{display:inline-block;flex:none;width:12px;height:12px;border-radius:50%;border:1px solid var(--wb-line);background:var(--wb-surface)}
.wbct-groupname{font-weight:600;font-size:14px;min-width:0;overflow-wrap:anywhere}
.wbct-groupcount{font-size:12px;color:var(--wb-muted);font-variant-numeric:tabular-nums}
.wbct-grouptools{display:flex;align-items:center;gap:6px;flex:none}

/* \u2500\u2500 \u5BFC\u5165\u5BFC\u51FA\uFF1A\u4E00\u5C4F\u4E00\u6B65 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.wbct-steps{display:flex;gap:6px;padding:4px 0 10px}
.wbct-step{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 10px;border:1px solid var(--wb-line);border-radius:999px;font-size:12px;color:var(--wb-muted);background:var(--wb-surface)}
.wbct-step[data-on=true]{border-color:var(--wb-accent);color:var(--wb-accent)}
.wbct-wizard{display:flex;flex-direction:column;gap:12px;padding:14px 16px}
.wbct-choice{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;padding:12px 14px;margin-bottom:10px;border:1px solid var(--wb-line);border-radius:12px;background:var(--wb-surface);color:inherit;font:inherit;font-size:14px;text-align:left;cursor:pointer}
.wbct-choice:hover,.wbct-choice:focus-visible{border-color:var(--wb-accent);outline:0}
.wbct-choice-main{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}
.wbct-choice-main strong{font-size:14px}
.wbct-choice-main span{font-size:12px;color:var(--wb-muted)}
.wbct-code{width:100%;min-height:180px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-surface);color:inherit;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:1.5;padding:10px;box-sizing:border-box}
.wbct-wide-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}
.wbct-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.wbct-kpi{padding:12px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-surface)}

/* \u2500\u2500 \u5206\u7EC4 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.wbct-overlays{position:relative;display:flex;flex-direction:column;height:100%;min-height:0}
.wbct-bar-title{font-size:16px;font-weight:650;flex:1;min-width:0}
.wbct-bartitle{flex:1;min-width:0;font-size:16px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbct-group-form{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--wb-line);background:var(--wb-card)}
.wbct-group-form .wbct-input{flex:1 1 160px;min-width:0;min-height:40px}
.wbct-color{flex:0 0 48px;width:48px;padding:2px}
.wbct-form-error{flex:1 1 100%;font-size:12px;color:var(--wb-danger)}
.wbct-confirm-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.wbct-grouplist{display:flex;flex-direction:column;gap:2px;padding:8px}
.wbct-grouprow{display:flex;align-items:center;gap:6px;padding:2px 4px;border-radius:10px}
.wbct-grouprow:hover{background:var(--wb-surface)}
.wbct-grouprow-active{background:var(--wb-surface);outline:1px solid var(--wb-accent);outline-offset:-1px}
.wbct-grouplink{display:flex;align-items:center;gap:8px;flex:1;min-width:0;min-height:44px;padding:0 8px;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.wbct-grouplink .wbct-groupname{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbct-swatch{display:inline-block;flex:none;width:10px;height:10px;border-radius:50%;background:var(--wb-accent);box-shadow:inset 0 0 0 1px var(--wb-line)}
.wbct-groupname{display:inline-flex;align-items:center;gap:6px;min-width:0}
.wbct-groupcount{font-size:12px;color:var(--wb-muted)}
.wbct-tr-active{background:var(--wb-surface)}
.wbct-member-pane{padding:0 12px 12px}
.wbct-groups-wide{display:grid;grid-template-columns:minmax(240px,0.9fr) minmax(0,1.1fr);gap:0;flex:1;min-height:0}
.wbct-groups-wide>.wbct-pane+.wbct-pane{border-left:1px solid var(--wb-line)}

/* \u2500\u2500 \u8F7B\u63D0\u793A \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.wbct-toast{position:fixed;left:50%;bottom:calc(72px + var(--wb-safe-bottom,0px));z-index:1200;transform:translateX(-50%);max-width:calc(100% - 32px);padding:8px 14px;border:1px solid var(--wb-border);border-radius:999px;background:var(--wb-card);color:var(--wb-text);font-size:13px;box-shadow:0 6px 24px color-mix(in oklab,var(--wb-text) 18%,transparent)}
`;
    module2.exports = [].concat(
      BASE,
      [OWN],
      [panelHost.styles],
      [stickyBar.styles],
      [scrollStrip.styles],
      [statePanel.styles],
      [cardList.styles],
      [cardDensity.CSS]
    ).join("\n");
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

// packages/addons/contacts/client/ui/common.cjs
var require_common = __commonJS({
  "packages/addons/contacts/client/ui/common.cjs"(exports2, module2) {
    "use strict";
    module2.exports = require_client_common()("wbct");
  }
});

// packages/addons/contacts/client/views/contacts/state.cjs
var require_state = __commonJS({
  "packages/addons/contacts/client/views/contacts/state.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var panelHost = require_panel_host();
    var CACHE = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    var FALLBACK = { store: null };
    function emptyState(api) {
      return {
        api,
        rows: [],
        groups: [],
        loaded: false,
        loading: true,
        ensured: false,
        error: "",
        errorKind: "error",
        toast: "",
        q: "",
        groupId: "",
        activeId: "",
        selecting: false,
        picked: {},
        menu: null,
        search: { q: "", rows: [], loading: false, error: "", done: false },
        scrollTop: 0
      };
    }
    function groupCount(group) {
      var n = group && (group.count !== void 0 ? group.count : group.contactCount);
      return Number(n) || 0;
    }
    function normalizeRow(row) {
      var c = Object.assign({}, row || {});
      c.fields = (Array.isArray(c.fields) ? c.fields : []).map(function(f, i) {
        return {
          id: f && f.id || "f" + i,
          kind: f && f.kind || "other",
          label: f && f.label || "",
          value: f && f.value || "",
          primary: Boolean(f && f.primary)
        };
      }).filter(function(f) {
        return f.value;
      });
      c.groups = (Array.isArray(c.groups) ? c.groups : []).map(function(g) {
        return typeof g === "string" ? { id: g, name: g, color: "" } : { id: g.id, name: g.name, color: g.color || "" };
      }).filter(function(g) {
        return g.id;
      });
      return c;
    }
    function createStore(api) {
      var state = emptyState(api);
      var listeners = [];
      var panels = panelHost.createStore([], { strict: true });
      var unsubPanels = null;
      function emit() {
        listeners.slice().forEach(function(fn) {
          fn();
        });
      }
      function set(patch) {
        Object.assign(state, patch);
        emit();
      }
      function call(action, args) {
        return C.call(api, action, args || {});
      }
      function toast(text) {
        set({ toast: text || "" });
      }
      function errorKind(message) {
        return /锁定|权限|403|forbidden/i.test(String(message || "")) ? "locked" : "error";
      }
      function load() {
        state.loading = true;
        state.error = "";
        emit();
        return Promise.all([
          call("contacts.list", { limit: 200 }),
          call("contacts.groupList", {})
        ]).then(function(out) {
          var list = out[0] || {};
          var grouped = out[1] || {};
          var groups = (Array.isArray(grouped.items) ? grouped.items : []).map(function(g) {
            return Object.assign({}, g, { count: groupCount(g) });
          });
          var rows = (Array.isArray(list.items) ? list.items : []).map(normalizeRow);
          var byId = {};
          groups.forEach(function(g) {
            byId[g.id] = g;
          });
          rows.forEach(function(row) {
            row.groups = row.groups.map(function(g) {
              return Object.assign({}, byId[g.id] || {}, g, { name: (byId[g.id] || g).name || g.name || g.id });
            });
          });
          set({ rows, groups, loading: false, loaded: true, ensured: true, error: "" });
          if (state.activeId) {
            var still = rows.filter(function(r) {
              return r.id === state.activeId;
            })[0];
            if (!still) {
              state.activeId = "";
              emit();
            }
          }
          return state;
        }).catch(function(e) {
          var text = C.errText(e);
          set({ loading: false, loaded: true, ensured: true, error: text, errorKind: errorKind(text) });
          return state;
        });
      }
      function ensure() {
        if (state.ensured) return Promise.resolve(state);
        state.ensured = true;
        return load();
      }
      function rowById(id) {
        for (var i = 0; i < state.rows.length; i += 1) {
          if (state.rows[i].id === id) return state.rows[i];
        }
        return null;
      }
      function rowsFor(rows, groupId) {
        if (!groupId) return rows;
        return rows.filter(function(row) {
          return row.groups.some(function(g) {
            return g.id === groupId;
          });
        });
      }
      function visibleRows() {
        return rowsFor(state.rows, state.groupId);
      }
      function pickedIds() {
        return Object.keys(state.picked).filter(function(id) {
          return state.picked[id];
        });
      }
      function beginSelect(row) {
        var picked = {};
        if (row && row.id) picked[row.id] = true;
        set({ selecting: true, picked, menu: null });
      }
      function togglePick(id) {
        var picked = Object.assign({}, state.picked);
        if (picked[id]) delete picked[id];
        else picked[id] = true;
        if (!Object.keys(picked).length) set({ selecting: false, picked });
        else set({ picked });
      }
      function selectAll() {
        var rows = visibleRows();
        var picked = {};
        rows.forEach(function(row) {
          picked[row.id] = true;
        });
        set({ selecting: rows.length > 0, picked });
      }
      function cancelSelect() {
        set({ selecting: false, picked: {} });
      }
      function setFilter(groupId) {
        set({ groupId: groupId || "" });
      }
      function setQuery(q) {
        set({ q: String(q || "") });
      }
      function openContact(row) {
        set({ activeId: row && row.id ? row.id : "", menu: null });
      }
      function closeDetail() {
        set({ activeId: "" });
      }
      function setMenu(menu) {
        set({ menu: menu || null });
      }
      function closeMenu() {
        set({ menu: null });
      }
      function search(text) {
        var q = String(text || "").trim();
        var box = { q, rows: [], loading: Boolean(q), error: "", done: false };
        set({ search: box });
        if (!q) return Promise.resolve([]);
        return call("contacts.search", { q, limit: 30 }).then(function(out) {
          var rows = (Array.isArray(out) ? out : out && out.items || []).map(function(hit) {
            return { id: hit.id, name: hit.title || hit.name || "", snippet: hit.snippet || "" };
          });
          set({ search: { q, rows, loading: false, error: "", done: true } });
          return rows;
        }).catch(function(e) {
          var text2 = C.errText(e);
          set({ search: { q, rows: [], loading: false, error: text2, done: true } });
          return [];
        });
      }
      function saveContact(payload) {
        var action = payload && payload.id ? "contacts.update" : "contacts.create";
        return call(action, payload).then(function(saved) {
          return load().then(function() {
            toast("\u5DF2\u4FDD\u5B58");
            return saved;
          });
        });
      }
      function removeContact(id) {
        return call("contacts.delete", { id }).then(function() {
          if (state.activeId === id) state.activeId = "";
          return load().then(function() {
            toast("\u5DF2\u5220\u9664");
          });
        });
      }
      function removePicked() {
        var ids = pickedIds();
        if (!ids.length) return Promise.resolve();
        return Promise.all(ids.map(function(id) {
          return call("contacts.delete", { id });
        })).then(function() {
          state.picked = {};
          state.selecting = false;
          state.activeId = "";
          return load().then(function() {
            toast("\u5DF2\u5220\u9664 " + ids.length + " \u4F4D\u8054\u7CFB\u4EBA");
          });
        });
      }
      function addGroupToPicked(groupId) {
        var ids = pickedIds();
        if (!ids.length || !groupId) return Promise.resolve();
        var jobs = ids.map(function(id) {
          var row = rowById(id);
          var groups = (row ? row.groups : []).map(function(g) {
            return g.id;
          });
          if (groups.indexOf(groupId) < 0) groups.push(groupId);
          return call("contacts.update", { id, groups });
        });
        return Promise.all(jobs).then(function() {
          state.picked = {};
          state.selecting = false;
          return load().then(function() {
            var g = state.groups.filter(function(x) {
              return x.id === groupId;
            })[0];
            toast("\u5DF2\u52A0\u5165\u300C" + (g && g.name || "\u5206\u7EC4") + "\u300D");
          });
        });
      }
      var store = {
        get state() {
          return state;
        },
        get panels() {
          return panels;
        },
        subscribe: function(fn) {
          listeners.push(fn);
          if (!unsubPanels) unsubPanels = panels.subscribe(function() {
            emit();
          });
          return function() {
            var i = listeners.indexOf(fn);
            if (i >= 0) listeners.splice(i, 1);
          };
        },
        ensure,
        refresh: load,
        rowById,
        visibleRows,
        pickedIds,
        pickedCount: function() {
          return pickedIds().length;
        },
        beginSelect,
        togglePick,
        selectAll,
        cancelSelect,
        setFilter,
        setQuery,
        openContact,
        closeDetail,
        setMenu,
        closeMenu,
        search,
        saveContact,
        removeContact,
        removePicked,
        addGroupToPicked,
        toast,
        clearToast: function() {
          state.toast = "";
          emit();
        },
        setScrollTop: function(top) {
          state.scrollTop = Number(top) || 0;
        }
      };
      return store;
    }
    function storeFor(api) {
      if (CACHE && api && (typeof api === "object" || typeof api === "function")) {
        if (!CACHE.has(api)) CACHE.set(api, createStore(api));
        return CACHE.get(api);
      }
      if (!FALLBACK.store) FALLBACK.store = createStore(api);
      return FALLBACK.store;
    }
    function useContactsStore(React, props) {
      var ref = React.useRef(null);
      var tick = React.useState(0);
      if (!ref.current) ref.current = storeFor(props.api);
      var store = ref.current;
      React.useEffect(function() {
        store.ensure();
      }, [store]);
      React.useEffect(function() {
        return store.subscribe(function() {
          tick[1](function(n) {
            return n + 1;
          });
        });
      }, [store]);
      return store;
    }
    module2.exports = {
      createStore,
      storeFor,
      useContactsStore,
      normalizeRow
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

// packages/addons/contacts/client/views/contacts/parts.cjs
var require_parts = __commonJS({
  "packages/addons/contacts/client/views/contacts/parts.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var icons = require_icons2();
    var cardList = require_card_list();
    var statePanel = require_state_panel();
    var stickyBar = require_sticky_bar();
    var clipboard = require_clipboard();
    var Icon2 = icons.Icon;
    var Card = cardList.Card;
    var TEXT = {
      zh: {
        search: "\u641C\u7D22",
        more: "\u66F4\u591A",
        back: "\u8FD4\u56DE",
        title: "\u8054\u7CFB\u4EBA",
        contactsTitle: "\u8054\u7CFB\u4EBA",
        all: "\u5168\u90E8",
        groups: "\u5206\u7EC4",
        select: "\u591A\u9009",
        done: "\u5B8C\u6210",
        add: "\u65B0\u5EFA",
        addContact: "\u65B0\u5EFA\u8054\u7CFB\u4EBA",
        noName: "\u672A\u547D\u540D",
        noPhone: "\u6682\u65E0\u7535\u8BDD",
        noEmail: "\u6682\u65E0\u90AE\u7BB1",
        call: "\u62E8\u53F7",
        copy: "\u590D\u5236",
        copyPhone: "\u590D\u5236\u53F7\u7801",
        copyEmail: "\u590D\u5236\u90AE\u7BB1",
        mail: "\u53D1\u90AE\u4EF6",
        copied: "\u5DF2\u590D\u5236",
        copyFail: "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9",
        fields: "\u8054\u7CFB\u65B9\u5F0F",
        info: "\u8D44\u6599",
        note: "\u5907\u6CE8",
        groupsLabel: "\u6240\u5728\u5206\u7EC4",
        organization: "\u7EC4\u7EC7",
        jobTitle: "\u804C\u4F4D",
        birthday: "\u751F\u65E5",
        edit: "\u7F16\u8F91",
        remove: "\u5220\u9664",
        deleteConfirm: "\u5220\u9664\u540E\u8BE5\u8054\u7CFB\u4EBA\u53CA\u5176\u8054\u7CFB\u65B9\u5F0F\u4F1A\u4ECE\u5217\u8868\u79FB\u9664\uFF0C\u4E14\u4E0D\u53EF\u5728\u672C\u673A\u6062\u590D\u3002",
        deletePicked: "\u5220\u9664\u6240\u9009\u8054\u7CFB\u4EBA",
        deletePickedConfirm: "\u5C06\u5220\u9664\u6240\u9009\u7684 {n} \u4F4D\u8054\u7CFB\u4EBA\uFF0C\u5220\u9664\u540E\u4E0D\u53EF\u5728\u672C\u673A\u6062\u590D\u3002",
        cancel: "\u53D6\u6D88",
        confirm: "\u786E\u8BA4\u5220\u9664",
        empty: "\u8FD8\u6CA1\u6709\u8054\u7CFB\u4EBA",
        emptyHint: "\u65B0\u5EFA\u4E00\u4F4D\uFF0C\u6216\u7528\u5BFC\u5165\u628A\u901A\u8BAF\u5F55\u5E26\u8FDB\u6765\u3002",
        emptySearch: "\u6CA1\u6709\u5339\u914D\u7684\u8054\u7CFB\u4EBA",
        emptyGroup: "\u8FD9\u4E2A\u5206\u7EC4\u8FD8\u6CA1\u6709\u4EBA",
        error: "\u52A0\u8F7D\u5931\u8D25",
        retry: "\u91CD\u65B0\u52A0\u8F7D",
        offline: "\u5F53\u524D\u79BB\u7EBF",
        locked: "\u901A\u8BAF\u5F55\u5DF2\u9501\u5B9A",
        lockedHint: "\u9700\u8981\u5728\u8BBE\u7F6E\u4E2D\u89E3\u9501\u540E\u518D\u67E5\u770B\u8054\u7CFB\u4EBA\u3002",
        searchPlaceholder: "\u641C\u59D3\u540D\u3001\u7EC4\u7EC7\u3001\u7535\u8BDD\u6216\u90AE\u7BB1",
        searchEmpty: "\u8F93\u5165\u5173\u952E\u8BCD\u5F00\u59CB\u641C\u7D22",
        searchNo: "\u6CA1\u6709\u627E\u5230\u7ED3\u679C",
        searchError: "\u641C\u7D22\u5931\u8D25",
        selected: "\u5DF2\u9009 {n} \u4EBA",
        selectAll: "\u5168\u9009",
        clear: "\u53D6\u6D88\u9009\u62E9",
        addToGroup: "\u52A0\u5165\u5206\u7EC4",
        pickGroup: "\u9009\u62E9\u5206\u7EC4",
        newGroup: "\u65B0\u5EFA\u5206\u7EC4",
        groupName: "\u5206\u7EC4\u540D\u79F0",
        create: "\u521B\u5EFA",
        noGroups: "\u8FD8\u6CA1\u6709\u5206\u7EC4",
        filterAll: "\u5168\u90E8\u8054\u7CFB\u4EBA",
        unnamedGroup: "\u672A\u547D\u540D\u5206\u7EC4",
        loading: "\u52A0\u8F7D\u4E2D",
        pickHint: "\u70B9\u4E00\u884C\u9009\u4E2D\uFF0C\u957F\u6309\u4E5F\u53EF\u8FDB\u5165\u591A\u9009\u3002",
        detailTitle: "\u8054\u7CFB\u4EBA\u8BE6\u60C5",
        editTitle: "\u7F16\u8F91\u8054\u7CFB\u4EBA",
        newTitle: "\u65B0\u5EFA\u8054\u7CFB\u4EBA",
        save: "\u4FDD\u5B58",
        saving: "\u4FDD\u5B58\u4E2D\u2026",
        name: "\u59D3\u540D",
        phone: "\u7535\u8BDD",
        email: "\u90AE\u7BB1",
        other: "\u5176\u4ED6",
        required: "\u8BF7\u586B\u5199\u59D3\u540D",
        open: "\u6253\u5F00",
        selectedOne: "\u5DF2\u9009\u62E9 1 \u4EBA"
      },
      en: {
        search: "Search",
        more: "More",
        back: "Back",
        title: "Contacts",
        contactsTitle: "Contacts",
        all: "All",
        groups: "Groups",
        select: "Select",
        done: "Done",
        add: "New",
        addContact: "New contact",
        noName: "Unnamed",
        noPhone: "No phone",
        noEmail: "No email",
        call: "Call",
        copy: "Copy",
        copyPhone: "Copy number",
        copyEmail: "Copy email",
        mail: "Email",
        copied: "Copied",
        copyFail: "Copy failed, select it manually",
        fields: "Contact details",
        info: "Profile",
        note: "Note",
        groupsLabel: "Groups",
        organization: "Organization",
        jobTitle: "Job title",
        birthday: "Birthday",
        edit: "Edit",
        remove: "Delete",
        deleteConfirm: "This removes the contact and its details from this device; it cannot be restored here.",
        deletePicked: "Delete selected",
        deletePickedConfirm: "This deletes {n} selected contacts and cannot be undone on this device.",
        cancel: "Cancel",
        confirm: "Delete",
        empty: "No contacts yet",
        emptyHint: "Create one, or import your address book.",
        emptySearch: "No matching contacts",
        emptyGroup: "Nobody in this group yet",
        error: "Could not load",
        retry: "Reload",
        offline: "Offline",
        locked: "Contacts are locked",
        lockedHint: "Unlock the address book in Settings first.",
        searchPlaceholder: "Name, organization, phone or email",
        searchEmpty: "Type a keyword to search",
        searchNo: "No results",
        searchError: "Search failed",
        selected: "{n} selected",
        selectAll: "Select all",
        clear: "Clear",
        addToGroup: "Add to group",
        pickGroup: "Choose a group",
        newGroup: "New group",
        groupName: "Group name",
        create: "Create",
        noGroups: "No groups yet",
        filterAll: "All contacts",
        unnamedGroup: "Unnamed group",
        loading: "Loading",
        pickHint: "Tap a row to pick it; long press also starts selecting.",
        detailTitle: "Contact",
        editTitle: "Edit contact",
        newTitle: "New contact",
        save: "Save",
        saving: "Saving\u2026",
        name: "Name",
        phone: "Phone",
        email: "Email",
        other: "Other",
        required: "Name is required",
        open: "Open",
        selectedOne: "1 selected"
      }
    };
    function L(lang, key, vars) {
      var pack = TEXT[lang === "en" ? "en" : "zh"] || TEXT.zh;
      var text = pack[key] || TEXT.zh[key] || key;
      if (vars) {
        Object.keys(vars).forEach(function(k) {
          text = text.replace("{" + k + "}", String(vars[k]));
        });
      }
      return text;
    }
    function fieldOf(row, kind) {
      var fields = row && row.fields || [];
      var primary = fields.filter(function(f) {
        return f.kind === kind && f.primary;
      })[0];
      return primary || fields.filter(function(f) {
        return f.kind === kind;
      })[0] || null;
    }
    function primaryPhone(row) {
      return fieldOf(row, "phone");
    }
    function primaryEmail(row) {
      return fieldOf(row, "email");
    }
    function contactLine(row, lang) {
      var phone = primaryPhone(row);
      var email = primaryEmail(row);
      if (phone) return phone.value;
      if (email) return email.value;
      return L(lang, "noPhone");
    }
    function initials(name) {
      var text = String(name || "").trim();
      if (!text) return "?";
      return /[\u4e00-\u9fff]/.test(text) ? text.slice(-1) : text.slice(0, 1).toUpperCase();
    }
    function groupNames(row) {
      return (row && row.groups || []).map(function(g) {
        return g.name || g.id;
      }).filter(Boolean);
    }
    function telHref(value) {
      return "tel:" + String(value || "").replace(/[^\d+]/g, "");
    }
    function mailHref(value) {
      return "mailto:" + String(value || "");
    }
    function copyTo(store, text, lang) {
      Promise.resolve(clipboard.copyText(String(text || ""))).then(function(ok) {
        store.toast(ok ? L(lang, "copied") : L(lang, "copyFail"));
      }).catch(function() {
        store.toast(L(lang, "copyFail"));
      });
    }
    function ContactCard(props) {
      var row = props.row;
      var lang = props.lang;
      var selecting = props.selecting;
      var picked = props.picked;
      var phone = primaryPhone(row);
      var email = primaryEmail(row);
      var line = phone ? phone.value : email ? email.value : L(lang, "noPhone");
      var actions = [];
      if (!selecting) {
        if (phone) {
          actions.push(h("a", {
            key: "call",
            className: "wbct-rowact",
            href: telHref(phone.value),
            "aria-label": L(lang, "call") + " " + row.name,
            title: L(lang, "call"),
            onClick: function(e) {
              if (e && e.stopPropagation) e.stopPropagation();
            }
          }, h(Icon2, { name: "phone", size: 16 })));
        }
        if (phone || email) {
          actions.push(h("button", {
            key: "copy",
            type: "button",
            className: "wbct-rowact",
            "aria-label": L(lang, "copy") + " " + (phone || email).value,
            title: L(lang, "copy"),
            onClick: function(e) {
              if (e && e.stopPropagation) e.stopPropagation();
              copyTo(props.store, (phone || email).value, lang);
            }
          }, h(Icon2, { name: "copy", size: 16 })));
        }
      }
      var badges = groupNames(row).slice(0, props.maxGroups || 2).map(function(name, i) {
        return { text: name, tone: "muted", key: "g" + i };
      });
      return h(Card, {
        h,
        density: props.density || "D2",
        title: row.name || L(lang, "noName"),
        meta: [row.org || row.title ? [row.org, row.title].filter(Boolean).join(" \xB7 ") : ""].filter(Boolean),
        badges,
        body: h("div", { className: "wbct-contact-line" }, line),
        actions,
        active: selecting ? Boolean(picked) : props.active,
        className: "wbct-contact-card" + (selecting && picked ? " wbct-card-picked" : "")
      });
    }
    function ActionArea(props) {
      var row = props.row;
      var lang = props.lang;
      var store = props.store;
      var phone = primaryPhone(row);
      var email = primaryEmail(row);
      var acts = [];
      if (phone) {
        acts.push(h("a", {
          key: "call",
          className: "wbct-actbtn",
          "data-primary": "true",
          href: telHref(phone.value)
        }, h(Icon2, { name: "phone", size: 16 }), L(lang, "call")));
        acts.push(h("button", {
          key: "copyPhone",
          type: "button",
          className: "wbct-actbtn",
          onClick: function() {
            copyTo(store, phone.value, lang);
          }
        }, h(Icon2, { name: "copy", size: 16 }), L(lang, "copyPhone")));
      }
      if (email) {
        acts.push(h("a", {
          key: "mail",
          className: "wbct-actbtn",
          "data-primary": phone ? "false" : "true",
          href: mailHref(email.value)
        }, h(Icon2, { name: "mail", size: 16 }), L(lang, "mail")));
        acts.push(h("button", {
          key: "copyEmail",
          type: "button",
          className: "wbct-actbtn",
          onClick: function() {
            copyTo(store, email.value, lang);
          }
        }, h(Icon2, { name: "copy", size: 16 }), L(lang, "copyEmail")));
      }
      if (!acts.length) {
        return h("p", { className: "wbct-note" }, L(lang, "noPhone"));
      }
      return h("div", { className: "wbct-acts", role: "group", "aria-label": L(lang, "fields") }, acts);
    }
    function FieldRow(props) {
      var f = props.field;
      var lang = props.lang;
      var store = props.store;
      var isPhone = f.kind === "phone";
      var isEmail = f.kind === "email";
      var kindLabel = isPhone ? L(lang, "phone") : isEmail ? L(lang, "email") : f.kind === "url" ? "URL" : f.label || L(lang, "other");
      var main;
      if (isPhone || isEmail) {
        main = h(
          "a",
          {
            className: "wbct-fieldmain",
            href: isPhone ? telHref(f.value) : mailHref(f.value)
          },
          h("span", { className: "wbct-fieldkind" }, kindLabel),
          h("span", { className: "wbct-fieldvalue" + (isPhone ? " mono" : "") }, f.value)
        );
      } else {
        main = h(
          "button",
          {
            type: "button",
            className: "wbct-fieldmain",
            onClick: function() {
              copyTo(store, f.value, lang);
            }
          },
          h("span", { className: "wbct-fieldkind" }, kindLabel),
          h("span", { className: "wbct-fieldvalue" }, f.value)
        );
      }
      return h("div", { className: "wbct-fieldrow" }, h(Icon2, { name: isPhone ? "phone" : isEmail ? "mail" : "copy", size: 15 }), main, h("button", {
        type: "button",
        className: "wbct-rowact",
        "aria-label": L(lang, "copy") + " " + kindLabel,
        title: L(lang, "copy"),
        onClick: function() {
          copyTo(store, f.value, lang);
        }
      }, h(Icon2, { name: "copy", size: 15 })));
    }
    function InfoRow(props) {
      if (!props.value) return null;
      return h("div", { className: "wbct-info" }, h("span", null, props.label), h("p", null, props.value));
    }
    function DetailBody(props) {
      var store = props.store;
      var lang = props.lang;
      var row = props.row;
      var confirm = React.useState(false);
      var busy = React.useState(false);
      var err = React.useState("");
      if (!row) {
        return h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: L(lang, "empty"), description: L(lang, "emptyHint") });
      }
      var groups = groupNames(row);
      function doRemove() {
        busy[1](true);
        err[1]("");
        store.removeContact(row.id).then(function() {
          busy[1](false);
          if (props.onDeleted) props.onDeleted();
          if (props.close) props.close();
        }).catch(function(e) {
          busy[1](false);
          err[1](C.errText(e));
        });
      }
      return h(
        "div",
        { className: "wbct-detail" },
        h(
          "div",
          { className: "wbct-detail-scroll" },
          h(
            "div",
            { className: "wbct-hero" },
            h("span", { className: "wbct-avatar", "aria-hidden": "true" }, initials(row.name)),
            h(
              "div",
              { className: "wbct-hero-main" },
              h("h2", { className: "wbct-hero-name" }, row.name || L(lang, "noName")),
              h("p", { className: "wbct-hero-sub" }, [row.org, row.title].filter(Boolean).join(" \xB7 ") || L(lang, "noPhone"))
            )
          ),
          h(ActionArea, { row, lang, store }),
          h(
            "section",
            { className: "wbct-section", "aria-label": L(lang, "fields") },
            h("h3", null, L(lang, "fields")),
            (row.fields || []).length ? h("div", { className: props.twoCol ? "wbct-fields-two" : null }, row.fields.map(function(f) {
              return h(FieldRow, { key: f.id, field: f, lang, store });
            })) : h("p", { className: "wbct-note" }, L(lang, "noPhone"))
          ),
          h(
            "section",
            { className: "wbct-section", "aria-label": L(lang, "info") },
            h("h3", null, L(lang, "info")),
            h(InfoRow, { label: L(lang, "organization"), value: row.org }),
            h(InfoRow, { label: L(lang, "jobTitle"), value: row.title }),
            h(InfoRow, { label: L(lang, "birthday"), value: row.birthday }),
            groups.length ? h(InfoRow, { label: L(lang, "groupsLabel"), value: groups.join("\u3001") }) : null,
            h(InfoRow, { label: L(lang, "note"), value: row.note })
          ),
          confirm[0] ? h(
            "div",
            { className: "wbct-confirm", role: "alertdialog", "aria-label": L(lang, "remove") },
            h("p", null, L(lang, "deleteConfirm")),
            err[0] ? h("p", { className: "wbct-err" }, err[0]) : null,
            h(
              "div",
              { className: "wbct-detail-foot" },
              h(C.Btn, { h, onClick: function() {
                confirm[1](false);
              } }, L(lang, "cancel")),
              h(C.Btn, { h, kind: "danger", disabled: busy[0], onClick: doRemove }, busy[0] ? L(lang, "saving") : L(lang, "confirm"))
            )
          ) : null
        ),
        h(
          "div",
          { className: "wbct-detail-foot" },
          h(C.Btn, { h, kind: "primary", onClick: function() {
            props.onEdit(row, props.close);
          } }, L(lang, "edit")),
          h(C.Btn, { h, kind: "danger", onClick: function() {
            confirm[1](true);
          } }, L(lang, "remove"))
        )
      );
    }
    function SearchBody(props) {
      var store = props.store;
      var lang = props.lang;
      var value = React.useState(props.initial || "");
      var box = store.state.search;
      function submit(e) {
        if (e && e.preventDefault) e.preventDefault();
        store.search(value[0]);
      }
      var rows = box.rows || [];
      var body;
      if (box.loading) body = h(statePanel.StatePanel, { h, kind: "skeleton", prefix: "wbct", label: L(lang, "loading") });
      else if (box.error) body = h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: L(lang, "searchError"), description: box.error, onRetry: submit, actionLabel: L(lang, "retry") });
      else if (!box.q) body = h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: L(lang, "search"), description: L(lang, "searchEmpty") });
      else if (!rows.length) body = h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: L(lang, "searchNo"), description: L(lang, "searchPlaceholder") });
      else {
        body = h("div", null, rows.map(function(hit) {
          return h(
            "button",
            {
              key: hit.id,
              type: "button",
              className: "wbct-hit",
              onClick: function() {
                var row = store.rowById(hit.id);
                if (row && props.onOpen) props.onOpen(row);
              }
            },
            h(
              "span",
              { className: "wbct-hit-main" },
              h("span", { className: "wbct-hit-name" }, hit.name || L(lang, "noName")),
              hit.snippet ? h("span", { className: "wbct-hit-sub" }, hit.snippet) : null
            ),
            h(Icon2, { name: "chevron-right", size: 16 })
          );
        }));
      }
      return h(
        "div",
        { className: "wbct-body" },
        h(
          "form",
          { className: "wbct-search-form", onSubmit: submit },
          h("input", {
            type: "search",
            value: value[0],
            placeholder: L(lang, "searchPlaceholder"),
            "aria-label": L(lang, "searchPlaceholder"),
            autoFocus: true,
            onChange: function(e) {
              value[1](e.target.value);
            }
          }),
          h(C.Btn, { h, kind: "primary", type: "submit", onClick: submit }, L(lang, "search"))
        ),
        h("div", { className: "wbct-scroll" }, body)
      );
    }
    function GroupPickerBody(props) {
      var store = props.store;
      var lang = props.lang;
      var name = React.useState("");
      var busy = React.useState(false);
      var err = React.useState("");
      var groups = store.state.groups || [];
      function create() {
        var text = String(name[0] || "").trim();
        if (!text) return;
        busy[1](true);
        C.call(store.state.api, "contacts.groupCreate", { name: text }).then(function() {
          return store.refresh();
        }).then(function() {
          busy[1](false);
          name[1]("");
          store.toast(L(lang, "create"));
        }).catch(function(e) {
          busy[1](false);
          err[1](C.errText(e));
        });
      }
      return h(
        "div",
        { className: "wbct-body" },
        h(
          "div",
          { className: "wbct-scroll" },
          h("div", { className: "wbct-choice" }, [
            h(
              "button",
              {
                key: "__all",
                type: "button",
                onClick: function() {
                  store.setFilter("");
                  if (props.close) props.close();
                }
              },
              h("span", { className: "wbct-swatch", style: { background: "var(--wb-muted)" } }),
              h("span", { className: "wbct-grow" }, h("b", null, L(lang, "all"))),
              !store.state.groupId ? h(Icon2, { name: "check", size: 16 }) : null
            )
          ].concat(groups.map(function(g) {
            return h(
              "button",
              {
                key: g.id,
                type: "button",
                onClick: function() {
                  store.setFilter(g.id);
                  if (props.close) props.close();
                }
              },
              h("span", { className: "wbct-swatch", style: { background: g.color || "var(--wb-muted)" } }),
              h("span", { className: "wbct-grow" }, h("b", null, g.name || L(lang, "unnamedGroup")), h("span", null, String(g.count || 0) + " \u4EBA")),
              g.id === store.state.groupId ? h(Icon2, { name: "check", size: 16 }) : null
            );
          }))),
          groups.length ? null : h("p", { className: "wbct-note" }, L(lang, "noGroups")),
          h(
            "div",
            { className: "wbct-section" },
            h("h3", null, L(lang, "newGroup")),
            h(
              "div",
              { className: "wbct-editrow" },
              h("input", { value: name[0], placeholder: L(lang, "groupName"), "aria-label": L(lang, "groupName"), onChange: function(e) {
                name[1](e.target.value);
              } }),
              h(C.Btn, { h, kind: "primary", disabled: busy[0] || !String(name[0]).trim(), onClick: create }, L(lang, "create"))
            ),
            err[0] ? h("p", { className: "wbct-err" }, err[0]) : null
          )
        )
      );
    }
    function BatchBody(props) {
      var store = props.store;
      var lang = props.lang;
      var confirm = React.useState(Boolean(props.startConfirm));
      var busy = React.useState(false);
      var err = React.useState("");
      var groups = store.state.groups || [];
      var count = store.pickedCount();
      function add(groupId) {
        busy[1](true);
        store.addGroupToPicked(groupId).then(function() {
          busy[1](false);
          if (props.close) props.close();
        }).catch(function(e) {
          busy[1](false);
          err[1](C.errText(e));
        });
      }
      function remove() {
        busy[1](true);
        store.removePicked().then(function() {
          busy[1](false);
          if (props.close) props.close();
        }).catch(function(e) {
          busy[1](false);
          err[1](C.errText(e));
        });
      }
      var content;
      if (confirm[0]) {
        content = h(
          "div",
          { className: "wbct-scroll" },
          h("p", null, L(lang, "deletePickedConfirm", { n: count })),
          err[0] ? h("p", { className: "wbct-err" }, err[0]) : null
        );
      } else {
        content = h(
          "div",
          { className: "wbct-scroll" },
          h("h3", { className: "wbct-rail-title" }, L(lang, "addToGroup")),
          h("div", { className: "wbct-choice" }, groups.map(function(g) {
            return h(
              "button",
              { key: g.id, type: "button", disabled: busy[0], onClick: function() {
                add(g.id);
              } },
              h("span", { className: "wbct-swatch", style: { background: g.color || "var(--wb-muted)" } }),
              h("span", { className: "wbct-grow" }, g.name || L(lang, "unnamedGroup"))
            );
          })),
          groups.length ? null : h("p", { className: "wbct-note" }, L(lang, "noGroups")),
          err[0] ? h("p", { className: "wbct-err" }, err[0]) : null
        );
      }
      var actions = confirm[0] ? [
        { key: "cancel", label: L(lang, "cancel"), onClick: function() {
          confirm[1](false);
        } },
        { key: "delete", label: L(lang, "confirm"), tone: "danger", disabled: busy[0], onClick: remove }
      ] : [{ key: "delete", label: L(lang, "deletePicked"), tone: "danger", disabled: busy[0], onClick: function() {
        confirm[1](true);
      } }];
      return h("div", { className: "wbct-body" }, content, h(stickyBar.StickyBar, {
        h,
        React,
        flow: "inline",
        label: L(lang, "selected", { n: count }),
        actions
      }));
    }
    module2.exports = {
      TEXT,
      L,
      Icon: Icon2,
      ContactCard,
      ActionArea,
      FieldRow,
      InfoRow,
      DetailBody,
      SearchBody,
      GroupPickerBody,
      BatchBody,
      primaryPhone,
      primaryEmail,
      contactLine,
      initials,
      groupNames,
      telHref,
      mailHref,
      copyTo
    };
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

// packages/addons/contacts/client/views/contacts/editor.cjs
var require_editor = __commonJS({
  "packages/addons/contacts/client/views/contacts/editor.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var icons = require_icons2();
    var stickyBar = require_sticky_bar();
    var DS = require_dropdown_select();
    var parts = require_parts();
    var Icon2 = icons.Icon;
    function blank(contact) {
      var c = contact || {};
      return {
        id: c.id || "",
        name: c.name || "",
        org: c.org || "",
        title: c.title || "",
        birthday: c.birthday || "",
        note: c.note || "",
        fields: (c.fields || []).map(function(f) {
          return { kind: f.kind || "email", label: f.label || "", value: f.value || "", primary: Boolean(f.primary) };
        }),
        groups: (c.groups || []).map(function(g) {
          return g.id;
        })
      };
    }
    function EditorBody(props) {
      var store = props.store;
      var lang = props.lang;
      var row = props.row || null;
      var form = React.useState(blank(row));
      var saving = React.useState(false);
      var err = React.useState("");
      var f = form[0];
      var groups = store.state.groups || [];
      function set(key, value) {
        form[1](Object.assign({}, f, (function() {
          var n = {};
          n[key] = value;
          return n;
        })()));
      }
      function setField(index, key, value) {
        var fields = f.fields.slice();
        fields[index] = Object.assign({}, fields[index], (function() {
          var n = {};
          n[key] = value;
          return n;
        })());
        form[1](Object.assign({}, f, { fields }));
      }
      function addField() {
        form[1](Object.assign({}, f, { fields: f.fields.concat([{ kind: "phone", label: "", value: "", primary: false }]) }));
      }
      function removeField(index) {
        var fields = f.fields.slice();
        fields.splice(index, 1);
        form[1](Object.assign({}, f, { fields }));
      }
      function toggleGroup(id) {
        var list = f.groups.slice();
        var at = list.indexOf(id);
        if (at >= 0) list.splice(at, 1);
        else list.push(id);
        set("groups", list);
      }
      function save() {
        if (!String(f.name || "").trim()) {
          err[1](parts.L(lang, "required"));
          return;
        }
        saving[1](true);
        err[1]("");
        var fields = f.fields.filter(function(x) {
          return String(x.value || "").trim();
        }).map(function(x) {
          return { kind: x.kind, label: x.label || void 0, value: String(x.value).trim(), primary: Boolean(x.primary) };
        });
        var payload = {
          id: f.id || void 0,
          name: String(f.name).trim(),
          org: f.org,
          title: f.title,
          birthday: f.birthday,
          note: f.note,
          fields,
          groups: f.groups
        };
        store.saveContact(payload).then(function() {
          saving[1](false);
          if (props.close) props.close();
        }).catch(function(e) {
          saving[1](false);
          err[1](C.errText(e));
        });
      }
      return h(
        "div",
        { className: "wbct-editor" },
        h(
          "div",
          { className: "wbct-editor-scroll" },
          h(
            C.Field,
            { h, label: parts.L(lang, "name") },
            h("input", { className: "wbct-input", value: f.name, onChange: function(e) {
              set("name", e.target.value);
            }, "aria-label": parts.L(lang, "name") })
          ),
          h(
            C.Field,
            { h, label: parts.L(lang, "organization") },
            h("input", { className: "wbct-input", value: f.org, onChange: function(e) {
              set("org", e.target.value);
            } })
          ),
          h(
            C.Field,
            { h, label: parts.L(lang, "jobTitle") },
            h("input", { className: "wbct-input", value: f.title, onChange: function(e) {
              set("title", e.target.value);
            } })
          ),
          h(
            "div",
            { className: "wbct-section" },
            h("h3", null, parts.L(lang, "fields")),
            h("div", { className: "wbct-editfields" }, f.fields.map(function(field, index) {
              return h(
                "div",
                { className: "wbct-editrow", key: "f" + index },
                h(DS.Select, {
                  value: field.kind,
                  "aria-label": "kind " + (index + 1),
                  onChange: function(e) {
                    setField(index, "kind", e.target.value);
                  }
                }, ["phone", "email", "im", "url", "other"].map(function(k) {
                  return h("option", { key: k, value: k }, k === "phone" ? parts.L(lang, "phone") : k === "email" ? parts.L(lang, "email") : k === "other" ? parts.L(lang, "other") : k.toUpperCase());
                })),
                h("input", {
                  value: field.value,
                  "aria-label": "value " + (index + 1),
                  placeholder: field.kind === "phone" ? "138\u2026" : field.kind === "email" ? "name@example.com" : "",
                  onChange: function(e) {
                    setField(index, "value", e.target.value);
                  }
                }),
                h("button", {
                  type: "button",
                  className: "wbct-ico",
                  "aria-label": parts.L(lang, "remove") + " " + (index + 1),
                  onClick: function() {
                    removeField(index);
                  }
                }, h(Icon2, { name: "trash-2", size: 15 }))
              );
            })),
            h("div", { className: "wbct-section" }, h(C.Btn, { h, onClick: addField }, parts.L(lang, "add")))
          ),
          h(
            "div",
            { className: "wbct-section" },
            h("h3", null, parts.L(lang, "groupsLabel")),
            h("div", { className: "wbct-checkrow" }, groups.map(function(g) {
              var on = f.groups.indexOf(g.id) >= 0;
              return h("button", {
                key: g.id,
                type: "button",
                className: "wbct-check",
                "data-on": on ? "true" : "false",
                "aria-pressed": on ? "true" : "false",
                onClick: function() {
                  toggleGroup(g.id);
                }
              }, on ? h(Icon2, { name: "check", size: 13 }) : null, g.name || parts.L(lang, "unnamedGroup"));
            })),
            groups.length ? null : h("p", { className: "wbct-note" }, parts.L(lang, "noGroups"))
          ),
          h(
            C.Field,
            { h, label: parts.L(lang, "birthday") },
            h("input", { className: "wbct-input", type: "date", value: f.birthday, onChange: function(e) {
              set("birthday", e.target.value);
            } })
          ),
          h(
            C.Field,
            { h, label: parts.L(lang, "note") },
            h("textarea", { className: "wbct-input", rows: 3, value: f.note, onChange: function(e) {
              set("note", e.target.value);
            } })
          ),
          err[0] ? h("p", { className: "wbct-err", role: "alert" }, err[0]) : null
        ),
        h(stickyBar.StickyBar, {
          h,
          React,
          flow: "inline",
          actions: [
            { key: "save", label: saving[0] ? parts.L(lang, "saving") : parts.L(lang, "save"), primary: true, disabled: saving[0], onClick: save },
            { key: "cancel", label: parts.L(lang, "cancel"), disabled: saving[0], onClick: function() {
              if (props.close) props.close();
            } }
          ]
        })
      );
    }
    module2.exports = { EditorBody, blank };
  }
});

// packages/addons/contacts/client/views/contacts/panels.cjs
var require_panels = __commonJS({
  "packages/addons/contacts/client/views/contacts/panels.cjs"(exports2, module2) {
    "use strict";
    var parts = require_parts();
    var editor = require_editor();
    var seq = 0;
    function nextId(kind) {
      seq += 1;
      return "wbct-" + kind + "-" + seq;
    }
    function closeOf(store, id) {
      return function() {
        store.panels.pop(id);
      };
    }
    function openDetail(store, row, lang, opts) {
      if (!row) return null;
      store.openContact(row);
      var id = nextId("detail");
      return store.panels.push({
        id,
        kind: "full",
        hideBase: true,
        title: row.name || parts.L(lang, "noName"),
        subtitle: [row.org, row.title].filter(Boolean).join(" \xB7 "),
        back: { label: parts.L(lang, "back"), onClick: closeOf(store, id) },
        render: function(ctx) {
          var live = store.rowById(row.id) || row;
          return require("react").createElement(parts.DetailBody, {
            store,
            lang,
            row: live,
            twoCol: Boolean(opts && opts.twoCol),
            close: ctx.close,
            onEdit: function(current) {
              openEditor(store, current || live, lang);
            }
          });
        }
      });
    }
    function openEditor(store, row, lang) {
      var id = nextId("edit");
      var isNew = !row;
      return store.panels.push({
        id,
        kind: "full",
        hideBase: true,
        title: parts.L(lang, isNew ? "newTitle" : "editTitle"),
        back: { label: parts.L(lang, "cancel"), onClick: closeOf(store, id) },
        render: function(ctx) {
          return require("react").createElement(editor.EditorBody, { store, lang, row, close: ctx.close });
        }
      });
    }
    function openSearch(store, lang) {
      var id = nextId("search");
      return store.panels.push({
        id,
        kind: "full",
        hideBase: true,
        title: parts.L(lang, "search"),
        back: { label: parts.L(lang, "back"), onClick: closeOf(store, id) },
        render: function(ctx) {
          return require("react").createElement(parts.SearchBody, {
            store,
            lang,
            initial: store.state.q,
            onOpen: function(row) {
              store.setQuery(store.state.search.q);
              openDetail(store, row, lang);
            }
          });
        }
      });
    }
    function openGroups(store, lang) {
      var id = nextId("groups");
      return store.panels.push({
        id,
        kind: "bottom",
        height: "58%",
        title: parts.L(lang, "groups"),
        render: function(ctx) {
          return require("react").createElement(parts.GroupPickerBody, { store, lang, close: ctx.close });
        }
      });
    }
    function openBatch(store, lang, mode) {
      var id = nextId("batch");
      return store.panels.push({
        id,
        kind: "bottom",
        height: "52%",
        title: parts.L(lang, "select"),
        render: function(ctx) {
          return require("react").createElement(parts.BatchBody, { store, lang, close: ctx.close, startConfirm: mode === "delete" });
        }
      });
    }
    module2.exports = {
      openDetail,
      openEditor,
      openSearch,
      openGroups,
      openBatch
    };
  }
});

// packages/addons/contacts/client/views/contacts/shell-common.cjs
var require_shell_common = __commonJS({
  "packages/addons/contacts/client/views/contacts/shell-common.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var icons = require_icons2();
    var cardList = require_card_list();
    var panelHost = require_panel_host();
    var statePanel = require_state_panel();
    var quickMenu = require_quick_menu();
    var parts = require_parts();
    var panels = require_panels();
    var Icon2 = icons.Icon;
    var L = parts.L;
    function topActions(store, lang, event) {
      var rect = event && event.currentTarget && event.currentTarget.getBoundingClientRect ? event.currentTarget.getBoundingClientRect() : null;
      return [
        { key: "search", icon: "search", label: L(lang, "search"), onClick: function() {
          panels.openSearch(store, lang);
        } },
        { key: "groups", icon: "folder", label: L(lang, "groups"), pressed: Boolean(store.state.groupId), onClick: function() {
          panels.openGroups(store, lang);
        } },
        { key: "add", icon: "user-plus", label: L(lang, "addContact"), onClick: function() {
          panels.openEditor(store, null, lang);
        } },
        { key: "select", icon: "check", label: L(lang, "select"), onClick: function() {
          store.beginSelect(null);
        } },
        { key: "more", icon: "more-horizontal", label: L(lang, "more"), onClick: function(e) {
          var box = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : rect;
          store.setMenu({
            x: box ? box.left : 0,
            y: box ? box.bottom : 0,
            anchorRect: box || null,
            items: [
              { key: "search", label: L(lang, "search"), onSelect: function() {
                store.closeMenu();
                panels.openSearch(store, lang);
              } },
              { key: "groups", label: L(lang, "groups"), onSelect: function() {
                store.closeMenu();
                panels.openGroups(store, lang);
              } },
              { key: "add", label: L(lang, "addContact"), onSelect: function() {
                store.closeMenu();
                panels.openEditor(store, null, lang);
              } },
              { key: "select", label: L(lang, "select"), onSelect: function() {
                store.closeMenu();
                store.beginSelect(null);
              } },
              { key: "refresh", label: L(lang, "retry"), onSelect: function() {
                store.closeMenu();
                store.refresh();
              } }
            ]
          });
        } }
      ];
    }
    function barTitle(store, lang) {
      var st = store.state;
      if (!st.groupId) return parts.L(lang, "contactsTitle");
      var g = (st.groups || []).filter(function(x) {
        return x.id === st.groupId;
      })[0];
      return g && g.name ? parts.L(lang, "contactsTitle") + " \xB7 " + g.name : parts.L(lang, "contactsTitle");
    }
    function TopBar(props) {
      var lang = props.lang;
      var actions = props.actions || [];
      return h(
        "header",
        { className: "wbct-bar" },
        props.onBack ? h("button", { type: "button", className: "wbct-ico", "aria-label": L(lang, "back"), onClick: props.onBack }, h(Icon2, { name: "arrow-left", size: 18 })) : null,
        props.title ? h("h2", null, props.title) : null,
        h("span", { className: "wbct-grow" }),
        actions.map(function(action) {
          return h("button", {
            key: action.key,
            type: "button",
            className: "wbct-ico",
            "aria-label": action.label,
            title: action.label,
            "aria-pressed": action.pressed ? "true" : void 0,
            onClick: action.onClick
          }, h(Icon2, { name: action.icon, size: 18 }));
        })
      );
    }
    function SelectHead(props) {
      var store = props.store;
      var lang = props.lang;
      var count = store.pickedCount();
      return h(
        "div",
        { className: "wbct-sel-head" },
        h("b", null, count ? L(lang, "selected", { n: count }) : L(lang, "select")),
        h("span", { className: "wbct-grow" }),
        h(C.Btn, { h, onClick: store.selectAll }, L(lang, "selectAll")),
        h(C.Btn, { h, onClick: store.cancelSelect }, L(lang, "clear"))
      );
    }
    function ListBody(props) {
      var store = props.store;
      var lang = props.lang;
      var st = store.state;
      var scrollRef = React.useRef(null);
      React.useEffect(function() {
        var node = scrollRef.current;
        if (node && st.scrollTop) node.scrollTop = st.scrollTop;
      }, []);
      var rows = store.visibleRows();
      var offline = typeof navigator !== "undefined" && navigator.onLine === false;
      var body;
      if (st.loading && !st.rows.length) {
        body = h(statePanel.StatePanel, { h, kind: "skeleton", prefix: "wbct", label: L(lang, "loading") });
      } else if (st.errorKind === "locked") {
        body = h(statePanel.StatePanel, { h, kind: "locked", prefix: "wbct", title: L(lang, "locked"), description: st.error || L(lang, "lockedHint"), onAction: props.onSettings, actionLabel: L(lang, "open") });
      } else if (st.error) {
        body = h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: L(lang, "error"), description: st.error, onRetry: store.refresh, actionLabel: L(lang, "retry") });
      } else if (offline) {
        body = h(statePanel.StatePanel, { h, kind: "offline", prefix: "wbct", title: L(lang, "offline"), description: L(lang, "emptyHint"), onRetry: store.refresh, actionLabel: L(lang, "retry") });
      } else if (!rows.length && st.groupId) {
        body = h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: L(lang, "emptyGroup"), description: L(lang, "emptyHint") });
      } else if (!rows.length) {
        body = h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: L(lang, "empty"), description: L(lang, "emptyHint"), onAction: function() {
          panels.openEditor(store, null, lang);
        }, actionLabel: L(lang, "addContact") });
      } else {
        body = h(cardList.CardList, {
          h,
          React,
          items: rows,
          density: props.density || "D2",
          skeletonCount: 4,
          onItemClick: function(item, event) {
            if (st.selecting) store.togglePick(item.id);
            else props.onOpen(item, event);
          },
          onItemLongPress: function(item, point) {
            if (st.selecting) return;
            store.beginSelect(item);
            props.onLongPress && props.onLongPress(item, point);
          },
          renderItem: function(item) {
            return parts.ContactCard({
              row: item,
              lang,
              store,
              density: props.density || "D2",
              selection: st.selecting,
              selecting: st.selecting,
              picked: Boolean(st.picked[item.id]),
              active: st.activeId === item.id,
              maxGroups: props.maxGroups || 2
            });
          }
        });
      }
      return h("div", {
        className: "wbct-scroll" + (props.className ? " " + props.className : ""),
        ref: scrollRef,
        "data-selecting": st.selecting ? "true" : "false",
        onScroll: function(event) {
          store.setScrollTop(event.currentTarget.scrollTop);
        }
      }, body);
    }
    function DetailPane(props) {
      var store = props.store;
      var lang = props.lang;
      var row = store.state.activeId ? store.rowById(store.state.activeId) : null;
      if (!row) {
        return h("div", { className: "wbct-paneempty" }, h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: L(lang, "contactsTitle"), description: L(lang, "pickHint") }));
      }
      return h(parts.DetailBody, {
        store,
        lang,
        row,
        onEdit: function(current) {
          panels.openEditor(store, current || row, lang);
        },
        onDeleted: function() {
        }
      });
    }
    function Overlays(props) {
      var store = props.store;
      var lang = props.lang;
      var st = store.state;
      var menu = st.menu;
      return h(
        "div",
        { className: "wbct-shell-root", style: { display: "contents" } },
        h(panelHost.PanelHost, { h, React, store: store.panels }, props.children),
        menu ? h(quickMenu.QuickMenu, {
          h,
          React,
          x: menu.x,
          y: menu.y,
          anchorRect: menu.anchorRect,
          onClose: store.closeMenu,
          items: menu.items || []
        }) : null,
        st.toast ? h("div", { className: "wbct-toast", role: "status" }, st.toast) : null
      );
    }
    module2.exports = {
      topActions,
      barTitle,
      TopBar,
      SelectHead,
      ListBody,
      DetailPane,
      Overlays,
      Icon: Icon2
    };
  }
});

// packages/addons/contacts/client/views/contacts/wide.cjs
var require_wide = __commonJS({
  "packages/addons/contacts/client/views/contacts/wide.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var icons = require_icons2();
    var stickyBar = require_sticky_bar();
    var state = require_state();
    var shell = require_shell_common();
    var parts = require_parts();
    var panels = require_panels();
    var Icon2 = icons.Icon;
    function Table(props) {
      var store = props.store;
      var lang = props.lang;
      var st = store.state;
      var rows = store.visibleRows();
      if (st.loading && !st.rows.length) {
        return h(shell.ListBody, { store, lang, density: "D3", maxGroups: 1, onOpen: function() {
        } });
      }
      if (!rows.length) {
        return h(shell.ListBody, {
          store,
          lang,
          density: "D3",
          maxGroups: 1,
          onOpen: function(row) {
            store.openContact(row);
          }
        });
      }
      return h(
        "div",
        { className: "wbct-tablewrap" },
        h(
          "table",
          { className: "wbct-table" },
          h("thead", null, h(
            "tr",
            null,
            st.selecting ? h("th", { scope: "col" }, "") : null,
            h("th", { scope: "col" }, parts.L(lang, "name")),
            h("th", { scope: "col" }, parts.L(lang, "fields")),
            h("th", { scope: "col" }, parts.L(lang, "groupsLabel")),
            h("th", { scope: "col" }, parts.L(lang, "info")),
            h("th", { scope: "col" }, "")
          )),
          h("tbody", null, rows.map(function(row) {
            var phone = parts.primaryPhone(row);
            var email = parts.primaryEmail(row);
            return h(
              "tr",
              {
                key: row.id,
                "data-active": st.activeId === row.id ? "true" : "false",
                onClick: function() {
                  if (st.selecting) store.togglePick(row.id);
                  else store.openContact(row);
                }
              },
              st.selecting ? h("td", null, h("button", {
                type: "button",
                className: "wbct-picked",
                "data-on": st.picked[row.id] ? "true" : "false",
                "aria-label": parts.L(lang, "select") + " " + (row.name || ""),
                onClick: function(e) {
                  if (e && e.stopPropagation) e.stopPropagation();
                  store.togglePick(row.id);
                }
              }, h(Icon2, { name: "check", size: 12 }))) : null,
              h("td", null, h("div", { className: "wbct-namecell" }, h("b", null, row.name || parts.L(lang, "noName")))),
              h("td", null, phone ? phone.value : email ? email.value : "\u2014"),
              h("td", null, parts.groupNames(row).join("\u3001") || "\u2014"),
              h("td", null, [row.org, row.title].filter(Boolean).join(" \xB7 ") || "\u2014"),
              h("td", null, h(
                "div",
                { className: "wbct-grouptools" },
                phone ? h("a", {
                  className: "wbct-rowact",
                  href: parts.telHref(phone.value),
                  "aria-label": parts.L(lang, "call") + " " + row.name,
                  title: parts.L(lang, "call"),
                  onClick: function(e) {
                    if (e && e.stopPropagation) e.stopPropagation();
                  }
                }, h(Icon2, { name: "phone", size: 15 })) : null,
                phone || email ? h("button", {
                  type: "button",
                  className: "wbct-rowact",
                  "aria-label": parts.L(lang, "copy"),
                  title: parts.L(lang, "copy"),
                  onClick: function(e) {
                    if (e && e.stopPropagation) e.stopPropagation();
                    parts.copyTo(store, (phone || email).value, lang);
                  }
                }, h(Icon2, { name: "copy", size: 15 })) : null
              ))
            );
          }))
        )
      );
    }
    function Rail(props) {
      var store = props.store;
      var lang = props.lang;
      var st = store.state;
      var all = st.rows.length;
      return h(
        "nav",
        { className: "wbct-rail", "aria-label": parts.L(lang, "groups") },
        h("div", { className: "wbct-rail-title" }, parts.L(lang, "groups")),
        h("button", {
          type: "button",
          className: "wbct-railbtn",
          "data-active": st.groupId ? "false" : "true",
          onClick: function() {
            store.setFilter("");
          }
        }, h("span", null, parts.L(lang, "filterAll")), h("span", { className: "wbct-railcount" }, String(all))),
        (st.groups || []).map(function(g) {
          return h("button", {
            key: g.id,
            type: "button",
            className: "wbct-railbtn",
            "data-active": st.groupId === g.id ? "true" : "false",
            onClick: function() {
              store.setFilter(g.id);
            }
          }, h("span", null, g.name || parts.L(lang, "unnamedGroup")), h("span", { className: "wbct-railcount" }, String(g.count || 0)));
        }),
        h("button", {
          type: "button",
          className: "wbct-railbtn",
          onClick: function() {
            panels.openGroups(store, lang);
          }
        }, h("span", null, parts.L(lang, "newGroup")), h(Icon2, { name: "plus", size: 14 }))
      );
    }
    module2.exports = function ContactsWide(props) {
      var store = state.useContactsStore(React, props);
      var lang = props.lang === "en" ? "en" : "zh";
      var st = store.state;
      React.useEffect(function() {
        store.panels.closeAll();
      }, []);
      return h(
        shell.Overlays,
        { store, lang },
        h(
          "div",
          { className: "wbct-shell wbct-wide-shell", "data-variant": "wide", "data-bar": st.selecting ? "true" : "false" },
          st.selecting ? h(shell.SelectHead, { store, lang }) : h(shell.TopBar, { lang, title: parts.L(lang, "contactsTitle"), actions: shell.topActions(store, lang) }),
          h(
            "div",
            { className: "wbct-wide" },
            h(Rail, { store, lang }),
            h(
              "div",
              { className: "wbct-pane" },
              h(
                "div",
                { className: "wbct-toolbar" },
                h("b", null, parts.L(lang, "contactsTitle")),
                h("span", { className: "wbct-grow" }),
                h("span", { className: "wbct-railcount" }, String(store.visibleRows().length)),
                h(C.Btn, { h, kind: "primary", onClick: function() {
                  panels.openEditor(store, null, lang);
                } }, parts.L(lang, "add"))
              ),
              h(Table, { store, lang })
            ),
            h(
              "div",
              { className: "wbct-pane" },
              h(shell.DetailPane, { store, lang })
            )
          ),
          st.selecting ? h(stickyBar.StickyBar, {
            h,
            React,
            label: parts.L(lang, "selected", { n: store.pickedCount() }),
            actions: [
              { key: "group", label: parts.L(lang, "addToGroup"), onClick: function() {
                panels.openBatch(store, lang);
              } },
              { key: "delete", label: parts.L(lang, "deletePicked"), tone: "danger", onClick: function() {
                panels.openBatch(store, lang, "delete");
              } }
            ]
          }) : null
        )
      );
    };
  }
});

// packages/addons/contacts/client/views/contacts/mid.cjs
var require_mid = __commonJS({
  "packages/addons/contacts/client/views/contacts/mid.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var stickyBar = require_sticky_bar();
    var state = require_state();
    var shell = require_shell_common();
    var parts = require_parts();
    var panels = require_panels();
    module2.exports = function ContactsMid(props) {
      var store = state.useContactsStore(React, props);
      var lang = props.lang === "en" ? "en" : "zh";
      var st = store.state;
      React.useEffect(function() {
        store.panels.closeAll();
      }, []);
      return h(
        shell.Overlays,
        { store, lang },
        h(
          "div",
          { className: "wbct-shell wbct-mid-shell", "data-variant": "mid", "data-bar": st.selecting ? "true" : "false" },
          st.selecting ? h(shell.SelectHead, { store, lang }) : h(shell.TopBar, { lang, title: parts.L(lang, "contactsTitle"), actions: shell.topActions(store, lang) }),
          h(
            "div",
            { className: "wbct-mid" },
            h(
              "div",
              { className: "wbct-pane" },
              h(shell.ListBody, {
                store,
                lang,
                density: "D3",
                maxGroups: 1,
                onOpen: function(row) {
                  store.openContact(row);
                }
              })
            ),
            h(
              "div",
              { className: "wbct-pane" },
              h(shell.DetailPane, { store, lang })
            )
          ),
          st.selecting ? h(stickyBar.StickyBar, {
            h,
            React,
            label: parts.L(lang, "selected", { n: store.pickedCount() }),
            actions: [
              { key: "group", label: parts.L(lang, "addToGroup"), onClick: function() {
                panels.openBatch(store, lang);
              } },
              { key: "delete", label: parts.L(lang, "deletePicked"), tone: "danger", onClick: function() {
                panels.openBatch(store, lang, "delete");
              } }
            ]
          }) : null
        )
      );
    };
  }
});

// packages/addons/contacts/client/views/contacts/compact.cjs
var require_compact = __commonJS({
  "packages/addons/contacts/client/views/contacts/compact.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var stickyBar = require_sticky_bar();
    var state = require_state();
    var shell = require_shell_common();
    var parts = require_parts();
    var panels = require_panels();
    module2.exports = function ContactsCompact(props) {
      var store = state.useContactsStore(React, props);
      var lang = props.lang === "en" ? "en" : "zh";
      var st = store.state;
      return h(
        shell.Overlays,
        { store, lang },
        h(
          "div",
          { className: "wbct-shell wbct-compact", "data-variant": "compact", "data-bar": st.selecting ? "true" : "false" },
          st.selecting ? h(shell.SelectHead, { store, lang }) : h(shell.TopBar, { lang, title: shell.barTitle(store, lang), actions: shell.topActions(store, lang) }),
          h(shell.ListBody, {
            store,
            lang,
            density: "D3",
            maxGroups: 2,
            className: "wbct-grid-two",
            onOpen: function(row) {
              panels.openDetail(store, row, lang, { twoCol: true });
            }
          }),
          st.selecting ? h(stickyBar.StickyBar, {
            h,
            React,
            label: parts.L(lang, "selected", { n: store.pickedCount() }),
            actions: [
              { key: "group", label: parts.L(lang, "addToGroup"), onClick: function() {
                panels.openBatch(store, lang);
              } },
              { key: "delete", label: parts.L(lang, "deletePicked"), tone: "danger", onClick: function() {
                panels.openBatch(store, lang, "delete");
              } }
            ]
          }) : null
        )
      );
    };
  }
});

// packages/addons/contacts/client/views/contacts/narrow.cjs
var require_narrow = __commonJS({
  "packages/addons/contacts/client/views/contacts/narrow.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var stickyBar = require_sticky_bar();
    var state = require_state();
    var shell = require_shell_common();
    var parts = require_parts();
    var panels = require_panels();
    module2.exports = function ContactsNarrow(props) {
      var store = state.useContactsStore(React, props);
      var lang = props.lang === "en" ? "en" : "zh";
      var st = store.state;
      var actions = shell.topActions(store, lang);
      return h(
        shell.Overlays,
        { store, lang },
        h(
          "div",
          { className: "wbct-shell wbct-narrow", "data-variant": "narrow", "data-bar": st.selecting ? "true" : "false" },
          st.selecting ? h(shell.SelectHead, { store, lang }) : h(shell.TopBar, { lang, title: shell.barTitle(store, lang), actions }),
          h(shell.ListBody, {
            store,
            lang,
            density: "D2",
            maxGroups: 2,
            onOpen: function(row) {
              panels.openDetail(store, row, lang);
            }
          }),
          st.selecting ? h(stickyBar.StickyBar, {
            h,
            React,
            label: parts.L(lang, "selected", { n: store.pickedCount() }),
            actions: [
              { key: "group", label: parts.L(lang, "addToGroup"), onClick: function() {
                panels.openBatch(store, lang);
              } },
              { key: "delete", label: parts.L(lang, "deletePicked"), tone: "danger", onClick: function() {
                panels.openBatch(store, lang, "delete");
              } }
            ]
          }) : null
        )
      );
    };
  }
});

// packages/addons/contacts/client/views/groups/parts.cjs
var require_parts2 = __commonJS({
  "packages/addons/contacts/client/views/groups/parts.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var icons = require_icons2();
    var cardList = require_card_list();
    var panelHost = require_panel_host();
    var statePanel = require_state_panel();
    var clipboard = require_clipboard();
    var Icon2 = icons.Icon;
    var Card = cardList.Card;
    function memberLine(m) {
      return m.phone || "\u6682\u65E0\u7535\u8BDD";
    }
    function GroupCard(props) {
      var group = props.group;
      var confirming = props.confirmId === group.id;
      var actions = [];
      if (!confirming) {
        actions.push(h("button", {
          key: "del",
          type: "button",
          className: "wbct-rowact",
          "aria-label": "\u5220\u9664\u5206\u7EC4 " + group.name,
          title: "\u5220\u9664\u5206\u7EC4",
          onClick: function(e) {
            if (e && e.stopPropagation) e.stopPropagation();
            props.onAskDelete(group.id);
          }
        }, h(Icon2, { name: "trash-2", size: 16 })));
      }
      var body = confirming ? h(
        "div",
        { className: "wbct-confirm" },
        h("p", null, "\u5220\u9664\u5206\u7EC4\u300C" + group.name + "\u300D\u4E0D\u4F1A\u5220\u9664\u8054\u7CFB\u4EBA\uFF0C\u53EA\u79FB\u9664\u5206\u7EC4\u672C\u8EAB\u3002"),
        h(
          "div",
          { className: "wbct-confirm-acts" },
          h(C.Btn, { h, onClick: function(e) {
            if (e && e.stopPropagation) e.stopPropagation();
            props.onAskDelete("");
          } }, "\u53D6\u6D88"),
          h(C.Btn, { h, kind: "danger", onClick: function(e) {
            if (e && e.stopPropagation) e.stopPropagation();
            props.onDelete(group);
          } }, "\u786E\u8BA4\u5220\u9664")
        )
      ) : h("div", { className: "wbct-groupcount" }, String(group.count) + " \u4EBA");
      return h(Card, {
        h,
        density: props.density || "D2",
        title: h(
          "span",
          { className: "wbct-groupname" },
          h("span", { className: "wbct-swatch", style: group.color ? { background: group.color } : null, "aria-hidden": "true" }),
          group.name || "\u672A\u547D\u540D\u5206\u7EC4"
        ),
        body,
        actions,
        active: props.active
      });
    }
    function MemberCard(props) {
      var member = props.member;
      var actions = [];
      if (member.phone) {
        actions.push(h("a", {
          key: "call",
          className: "wbct-rowact",
          href: "tel:" + String(member.phone).replace(/[^\d+]/g, ""),
          "aria-label": "\u62E8\u53F7 " + member.name,
          title: "\u62E8\u53F7",
          onClick: function(e) {
            if (e && e.stopPropagation) e.stopPropagation();
          }
        }, h(Icon2, { name: "phone", size: 16 })));
        actions.push(h("button", {
          key: "copy",
          type: "button",
          className: "wbct-rowact",
          "aria-label": "\u590D\u5236 " + member.phone,
          title: "\u590D\u5236",
          onClick: function(e) {
            if (e && e.stopPropagation) e.stopPropagation();
            Promise.resolve(clipboard.copyText(member.phone)).then(function(ok) {
              props.onToast(ok ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9");
            });
          }
        }, h(Icon2, { name: "copy", size: 16 })));
      }
      return h(Card, { h, density: "D2", title: member.name || "\u672A\u547D\u540D", meta: [memberLine(member)], actions });
    }
    function MemberPane(props) {
      var store = props.store;
      var box = store.membersFor(props.group.id);
      var rows = box.rows || [];
      var body;
      if (box.loading) body = h(statePanel.StatePanel, { h, kind: "skeleton", prefix: "wbct", label: "\u52A0\u8F7D\u4E2D" });
      else if (box.error) body = h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: "\u52A0\u8F7D\u5931\u8D25", description: box.error, onRetry: function() {
        store.loadMembers(props.group.id);
      } });
      else if (!rows.length) body = h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: "\u8FD9\u4E2A\u5206\u7EC4\u8FD8\u6CA1\u6709\u4EBA", description: "\u5728\u8054\u7CFB\u4EBA\u8BE6\u60C5\u91CC\u628A TA \u52A0\u5165\u5206\u7EC4\u3002" });
      else body = h(cardList.CardList, {
        h,
        React,
        items: rows,
        density: "D2",
        loading: false,
        error: "",
        renderItem: function(item) {
          return h(MemberCard, { member: item, onToast: store.toast });
        }
      });
      return h("div", { className: "wbct-body wbct-member-pane" }, body);
    }
    function CreateForm(props) {
      var store = props.store;
      var st = store.state;
      return h(
        "form",
        {
          className: "wbct-group-form",
          onSubmit: function(e) {
            if (e && e.preventDefault) e.preventDefault();
            Promise.resolve(store.create()).then(function(ok) {
              if (ok && props.onDone) props.onDone();
            });
          }
        },
        h("input", {
          className: "wbct-input",
          placeholder: "\u65B0\u5206\u7EC4\u540D\u79F0",
          value: st.name,
          "aria-label": "\u65B0\u5206\u7EC4\u540D\u79F0",
          onChange: function(e) {
            store.setName(e.target.value);
          }
        }),
        h("input", {
          className: "wbct-input wbct-color",
          type: "color",
          value: st.color,
          "aria-label": "\u5206\u7EC4\u989C\u8272",
          onChange: function(e) {
            store.setColor(e.target.value);
          }
        }),
        h(C.Btn, { h, kind: "primary", type: "submit", disabled: st.busy }, st.busy ? "\u521B\u5EFA\u4E2D\u2026" : "\u65B0\u5EFA"),
        st.formError ? h("span", { className: "wbct-form-error" }, st.formError) : null
      );
    }
    function MemberTable(props) {
      var rows = props.rows || [];
      if (!rows.length) return h("div", { className: "wbct-paneempty" }, "\u8FD9\u4E2A\u5206\u7EC4\u8FD8\u6CA1\u6709\u4EBA");
      return h(
        "div",
        { className: "wbct-tablewrap" },
        h(
          "table",
          { className: "wbct-table" },
          h("thead", null, h("tr", null, ["\u59D3\u540D", "\u7535\u8BDD", "\u64CD\u4F5C"].map(function(x) {
            return h("th", { key: x }, x);
          }))),
          h("tbody", null, rows.map(function(m) {
            return h(
              "tr",
              { key: m.id },
              h("td", null, m.name || "\u672A\u547D\u540D"),
              h("td", null, m.phone || "\u2014"),
              h("td", null, m.phone ? h("a", { className: "wbct-rowact", href: "tel:" + String(m.phone).replace(/[^\d+]/g, ""), "aria-label": "\u62E8\u53F7 " + m.name, title: "\u62E8\u53F7" }, h(Icon2, { name: "phone", size: 16 })) : null)
            );
          }))
        )
      );
    }
    function Overlays(props) {
      var store = props.store;
      return h(
        "div",
        { className: "wbct-overlays" },
        h(panelHost.PanelHost, { h, React, store: store.panels }, props.children),
        store.state.toast ? h("div", { className: "wbct-toast", role: "status" }, store.state.toast) : null
      );
    }
    module2.exports = {
      Overlays,
      GroupCard,
      MemberCard,
      MemberPane,
      CreateForm,
      MemberTable,
      memberLine
    };
  }
});

// packages/addons/contacts/client/views/groups/state.cjs
var require_state2 = __commonJS({
  "packages/addons/contacts/client/views/groups/state.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var panelHost = require_panel_host();
    var CACHE = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function empty(api) {
      return {
        api,
        groups: [],
        loading: true,
        loaded: false,
        error: "",
        activeId: "",
        members: {},
        name: "",
        color: "#11a89b",
        busy: false,
        formError: "",
        confirmId: "",
        toast: "",
        createOpen: false,
        panels: null
      };
    }
    function normalize(g) {
      return {
        id: g.id,
        name: g.name || "",
        color: g.color || "",
        count: Number(g.count !== void 0 ? g.count : g.contactCount) || 0
      };
    }
    function createStore(api) {
      var state = empty(api);
      var listeners = [];
      var panels = panelHost.createStore([], { strict: true });
      state.panels = panels;
      function emit() {
        listeners.slice().forEach(function(fn) {
          fn();
        });
      }
      function set(patch) {
        Object.assign(state, patch);
        emit();
      }
      function call(action, args) {
        return C.call(api, action, args || {});
      }
      function load() {
        return Promise.all([
          call("contacts.groupList", {}),
          call("contacts.status", {}).catch(function() {
            return {};
          })
        ]).then(function(out) {
          set({
            groups: (out[0] && out[0].items || []).map(normalize),
            loading: false,
            loaded: true,
            error: ""
          });
        }).catch(function(e) {
          set({ loading: false, loaded: true, error: C.errText(e) });
        });
      }
      function ensure() {
        if (state.ensured) return Promise.resolve();
        set({ ensured: true, loading: true });
        return load();
      }
      function create() {
        var name = String(state.name || "").trim();
        if (!name) {
          set({ formError: "\u8BF7\u586B\u5199\u5206\u7EC4\u540D\u79F0" });
          return Promise.resolve(null);
        }
        set({ busy: true, formError: "" });
        return call("contacts.groupCreate", { name, color: state.color }).then(function() {
          set({ busy: false, name: "" });
          return load().then(function() {
            set({ createOpen: false, toast: "\u5206\u7EC4\u5DF2\u521B\u5EFA" });
            return true;
          });
        }).catch(function(e) {
          set({ busy: false, formError: C.errText(e) });
          return null;
        });
      }
      function remove(group) {
        if (!group) return Promise.resolve(null);
        set({ busy: true, confirmId: "" });
        return call("contacts.groupDelete", { id: group.id }).then(function() {
          var members = Object.assign({}, state.members);
          delete members[group.id];
          set({ busy: false, members, toast: "\u5206\u7EC4\u5DF2\u5220\u9664\uFF0C\u8054\u7CFB\u4EBA\u672C\u8EAB\u4FDD\u7559" });
          (panels.list() || []).forEach(function(p) {
            if (p.kind === "group-members" && p.groupId === group.id) panels.pop(p.id);
          });
          return load();
        }).catch(function(e) {
          set({ busy: false, toast: C.errText(e) });
          return null;
        });
      }
      function openMembers(group) {
        if (!group) return;
        set({ activeId: group.id });
        var id = "grp-members-" + group.id;
        panels.push({
          id,
          kind: "group-members",
          groupId: group.id,
          hideBase: true,
          title: group.name,
          subtitle: group.count ? group.count + " \u4EBA" : "",
          back: { label: "\u8FD4\u56DE", onClick: function() {
            panels.pop(id);
          } },
          render: function(ctx) {
            return require("react").createElement(require_parts2().MemberPane, {
              store,
              group,
              close: ctx.close
            });
          }
        });
        loadMembers(group.id);
      }
      function loadMembers(groupId) {
        if (!groupId) return Promise.resolve([]);
        set({ activeId: groupId });
        var next = Object.assign({}, state.members);
        next[groupId] = { rows: [], loading: true, error: "" };
        set({ members: next });
        return call("contacts.list", { groupId, limit: 200 }).then(function(out) {
          var patch = Object.assign({}, state.members);
          patch[groupId] = { rows: (out && out.items || []).map(normalizeMember), loading: false, error: "" };
          set({ members: patch });
          return patch[groupId].rows;
        }).catch(function(e) {
          var patch = Object.assign({}, state.members);
          patch[groupId] = { rows: [], loading: false, error: C.errText(e) };
          set({ members: patch });
          return [];
        });
      }
      function normalizeMember(row) {
        var fields = row && row.fields || [];
        var phone = fields.filter(function(f) {
          return f.kind === "phone" && f.value;
        })[0];
        return { id: row.id, name: row.name || "", phone: phone ? phone.value : "" };
      }
      function membersFor(groupId) {
        return state.members[groupId] || { rows: [], loading: false, error: "" };
      }
      function setName(value) {
        set({ name: value, formError: "" });
      }
      function setColor(value) {
        set({ color: value });
      }
      function openCreate(open) {
        set({ createOpen: Boolean(open), formError: "" });
      }
      function askDelete(id) {
        set({ confirmId: state.confirmId === id ? "" : id });
      }
      function toast(text) {
        set({ toast: text || "" });
      }
      function useGroupsStore(React, props) {
        var ref = React.useRef(null);
        if (!ref.current) ref.current = store;
        React.useEffect(function() {
          var fn = function() {
            ref.current = store;
          };
          listeners.push(fn);
          ensure();
          return function() {
            var i = listeners.indexOf(fn);
            if (i >= 0) listeners.splice(i, 1);
          };
        }, []);
        var tick = React.useState(0);
        React.useEffect(function() {
          var fn = function() {
            tick[1](tick[0] + 1);
          };
          listeners.push(fn);
          return function() {
            var i = listeners.indexOf(fn);
            if (i >= 0) listeners.splice(i, 1);
          };
        }, []);
        return store;
      }
      var store = {
        state,
        useGroupsStore,
        panels,
        ensure,
        load,
        create,
        remove,
        openMembers,
        loadMembers,
        membersFor,
        setName,
        setColor,
        openCreate,
        askDelete,
        toast
      };
      return store;
    }
    function storeFor(api) {
      if (!CACHE) return createStore(api);
      var s = CACHE.get(api);
      if (!s) {
        s = createStore(api);
        CACHE.set(api, s);
      }
      return s;
    }
    module2.exports = {
      createStore,
      storeFor,
      useGroupsStore: function(React, props) {
        return storeFor(props.api).useGroupsStore(React, props);
      }
    };
  }
});

// packages/addons/contacts/client/views/groups/wide.cjs
var require_wide2 = __commonJS({
  "packages/addons/contacts/client/views/groups/wide.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var statePanel = require_state_panel();
    var state = require_state2();
    var parts = require_parts2();
    module2.exports = function GroupsWide(props) {
      var store = state.useGroupsStore(React, props);
      var st = store.state;
      var active = st.groups.filter(function(g) {
        return g.id === st.activeId;
      })[0];
      var box = active ? store.membersFor(active.id) : null;
      return h(
        parts.Overlays,
        { store },
        h(
          "div",
          { className: "wbct-shell wbct-wide-shell", "data-variant": "wide" },
          h(
            "div",
            { className: "wbct-bar" },
            h("div", { className: "wbct-bartitle" }, "\u5206\u7EC4"),
            h("div", { className: "wbct-toolbar" }, h(parts.CreateForm, { store }))
          ),
          h(
            "div",
            { className: "wbct-wide wbct-groups-wide" },
            h(
              "div",
              { className: "wbct-pane" },
              st.loading ? h(statePanel.StatePanel, { h, kind: "skeleton", prefix: "wbct", label: "\u52A0\u8F7D\u4E2D" }) : null,
              st.error ? h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: "\u52A0\u8F7D\u5931\u8D25", description: st.error, onRetry: function() {
                store.load();
              } }) : null,
              !st.loading && !st.error && !st.groups.length ? h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: "\u8FD8\u6CA1\u6709\u5206\u7EC4" }) : null,
              !st.loading && !st.error && st.groups.length ? h(
                "div",
                { className: "wbct-tablewrap" },
                h(
                  "table",
                  { className: "wbct-table" },
                  h("thead", null, h("tr", null, ["\u540D\u79F0", "\u4EBA\u6570", "\u64CD\u4F5C"].map(function(x) {
                    return h("th", { key: x }, x);
                  }))),
                  h("tbody", null, st.groups.map(function(g) {
                    var confirming = st.confirmId === g.id;
                    return h(
                      "tr",
                      { key: g.id, className: g.id === st.activeId ? "wbct-tr-active" : "", onClick: function() {
                        store.loadMembers(g.id);
                      } },
                      h("td", null, h("span", { className: "wbct-swatch", style: g.color ? { background: g.color } : null, "aria-hidden": "true" }), g.name || "\u672A\u547D\u540D\u5206\u7EC4"),
                      h("td", null, String(g.count)),
                      h("td", null, confirming ? h(
                        "span",
                        { className: "wbct-confirm-acts" },
                        h(C.Btn, { h, onClick: function(e) {
                          if (e) e.stopPropagation();
                          store.askDelete("");
                        } }, "\u53D6\u6D88"),
                        h(C.Btn, { h, kind: "danger", onClick: function(e) {
                          if (e) e.stopPropagation();
                          store.remove(g);
                        } }, "\u786E\u8BA4\u5220\u9664")
                      ) : h(C.Btn, { h, onClick: function(e) {
                        if (e) e.stopPropagation();
                        store.askDelete(g.id);
                      } }, "\u5220\u9664"))
                    );
                  }))
                )
              ) : null
            ),
            h(
              "div",
              { className: "wbct-pane" },
              !active ? h("div", { className: "wbct-paneempty" }, "\u9009\u4E00\u4E2A\u5206\u7EC4\u67E5\u770B\u6210\u5458") : null,
              active && box.loading ? h(statePanel.StatePanel, { h, kind: "skeleton", prefix: "wbct", label: "\u52A0\u8F7D\u4E2D" }) : null,
              active && box.error ? h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: "\u52A0\u8F7D\u5931\u8D25", description: box.error, onRetry: function() {
                store.loadMembers(active.id);
              } }) : null,
              active && !box.loading && !box.error ? h(parts.MemberTable, { rows: box.rows }) : null
            )
          )
        )
      );
    };
  }
});

// packages/addons/contacts/client/views/groups/mid.cjs
var require_mid2 = __commonJS({
  "packages/addons/contacts/client/views/groups/mid.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var statePanel = require_state_panel();
    var icons = require_icons2();
    var state = require_state2();
    var parts = require_parts2();
    module2.exports = function GroupsMid(props) {
      var store = state.useGroupsStore(React, props);
      var st = store.state;
      var active = st.groups.filter(function(g) {
        return g.id === st.activeId;
      })[0];
      var box = active ? store.membersFor(active.id) : null;
      return h(
        parts.Overlays,
        { store },
        h(
          "div",
          { className: "wbct-shell wbct-mid-shell", "data-variant": "mid" },
          h("div", { className: "wbct-bar" }, h("div", { className: "wbct-bartitle" }, "\u5206\u7EC4")),
          h(
            "div",
            { className: "wbct-mid" },
            h(
              "div",
              { className: "wbct-pane" },
              h(parts.CreateForm, { store }),
              st.error ? h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: "\u52A0\u8F7D\u5931\u8D25", description: st.error, onRetry: function() {
                store.load();
              } }) : null,
              !st.loading && !st.error && !st.groups.length ? h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: "\u8FD8\u6CA1\u6709\u5206\u7EC4" }) : null,
              h("div", { className: "wbct-grouplist" }, st.groups.map(function(g) {
                var confirming = st.confirmId === g.id;
                return h(
                  "div",
                  { key: g.id, className: "wbct-grouprow" + (g.id === st.activeId ? " wbct-grouprow-active" : "") },
                  h(
                    "button",
                    { type: "button", className: "wbct-grouplink", onClick: function() {
                      store.loadMembers(g.id);
                    } },
                    h("span", { className: "wbct-swatch", style: g.color ? { background: g.color } : null, "aria-hidden": "true" }),
                    h("span", { className: "wbct-groupname" }, g.name || "\u672A\u547D\u540D\u5206\u7EC4"),
                    h("span", { className: "wbct-groupcount" }, String(g.count) + " \u4EBA")
                  ),
                  confirming ? h(
                    "span",
                    { className: "wbct-confirm-acts" },
                    h(C.Btn, { h, onClick: function() {
                      store.askDelete("");
                    } }, "\u53D6\u6D88"),
                    h(C.Btn, { h, kind: "danger", onClick: function() {
                      store.remove(g);
                    } }, "\u786E\u8BA4\u5220\u9664")
                  ) : h("button", { type: "button", className: "wbct-ico", "aria-label": "\u5220\u9664\u5206\u7EC4 " + g.name, onClick: function() {
                    store.askDelete(g.id);
                  } }, h(icons.Icon, { name: "trash-2", size: 16 }))
                );
              }))
            ),
            h(
              "div",
              { className: "wbct-pane" },
              !active ? h("div", { className: "wbct-paneempty" }, "\u9009\u4E00\u4E2A\u5206\u7EC4\u67E5\u770B\u6210\u5458") : null,
              active && box.loading ? h(statePanel.StatePanel, { h, kind: "skeleton", prefix: "wbct", label: "\u52A0\u8F7D\u4E2D" }) : null,
              active && box.error ? h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: "\u52A0\u8F7D\u5931\u8D25", description: box.error, onRetry: function() {
                store.loadMembers(active.id);
              } }) : null,
              active && !box.loading && !box.error ? h(parts.MemberTable, { rows: box.rows }) : null
            )
          )
        )
      );
    };
  }
});

// packages/addons/contacts/client/views/groups/compact.cjs
var require_compact2 = __commonJS({
  "packages/addons/contacts/client/views/groups/compact.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var cardList = require_card_list();
    var statePanel = require_state_panel();
    var icons = require_icons2();
    var state = require_state2();
    var parts = require_parts2();
    module2.exports = function GroupsCompact(props) {
      var store = state.useGroupsStore(React, props);
      var st = store.state;
      var rows = st.groups;
      var body;
      if (st.loading) body = h(statePanel.StatePanel, { h, kind: "skeleton", prefix: "wbct", label: "\u52A0\u8F7D\u4E2D" });
      else if (st.error) body = h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: "\u52A0\u8F7D\u5931\u8D25", description: st.error, onRetry: function() {
        store.load();
      } });
      else if (!rows.length) body = h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: "\u8FD8\u6CA1\u6709\u5206\u7EC4", description: "\u5148\u5728\u4E0A\u9762\u5EFA\u4E00\u4E2A\u5206\u7EC4\u3002" });
      else {
        body = h(cardList.CardList, {
          h,
          React,
          items: rows,
          density: "D3",
          loading: false,
          error: "",
          onItemClick: function(group) {
            if (!st.confirmId) store.openMembers(group);
          },
          renderItem: function(group) {
            return h(parts.GroupCard, {
              group,
              density: "D3",
              confirmId: st.confirmId,
              onAskDelete: function(id) {
                store.askDelete(id);
              },
              onDelete: function(g) {
                store.remove(g);
              },
              onOpen: function(g) {
                store.openMembers(g);
              }
            });
          }
        });
      }
      return h(
        parts.Overlays,
        { store },
        h(
          "div",
          { className: "wbct-shell wbct-compact", "data-variant": "compact" },
          h("div", { className: "wbct-bar" }, h("div", { className: "wbct-bartitle" }, "\u5206\u7EC4")),
          h(
            "div",
            { className: "wbct-scroll" },
            h(parts.CreateForm, { store }),
            body
          )
        )
      );
    };
  }
});

// packages/addons/contacts/client/views/groups/narrow.cjs
var require_narrow2 = __commonJS({
  "packages/addons/contacts/client/views/groups/narrow.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var cardList = require_card_list();
    var statePanel = require_state_panel();
    var state = require_state2();
    var parts = require_parts2();
    module2.exports = function GroupsNarrow(props) {
      var store = state.useGroupsStore(React, props);
      var st = store.state;
      var rows = st.groups;
      var body;
      if (st.loading) body = h(statePanel.StatePanel, { h, kind: "skeleton", prefix: "wbct", label: "\u52A0\u8F7D\u4E2D" });
      else if (st.error) body = h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: "\u52A0\u8F7D\u5931\u8D25", description: st.error, onRetry: function() {
        store.load();
      } });
      else if (!rows.length) body = h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: "\u8FD8\u6CA1\u6709\u5206\u7EC4", description: "\u5EFA\u4E00\u4E2A\u5206\u7EC4\uFF0C\u628A\u5E38\u8054\u7CFB\u7684\u4EBA\u653E\u8FDB\u53BB\u3002", onAction: function() {
        openCreate(store);
      }, actionLabel: "\u65B0\u5EFA\u5206\u7EC4" });
      else {
        body = h(cardList.CardList, {
          h,
          React,
          items: rows,
          density: "D2",
          loading: false,
          error: "",
          onItemClick: function(group) {
            if (!st.confirmId) store.openMembers(group);
          },
          renderItem: function(group) {
            return h(parts.GroupCard, {
              group,
              density: "D2",
              confirmId: st.confirmId,
              onAskDelete: function(id) {
                store.askDelete(id);
              },
              onDelete: function(g) {
                store.remove(g);
              },
              onOpen: function(g) {
                store.openMembers(g);
              }
            });
          }
        });
      }
      return h(
        parts.Overlays,
        { store },
        h(
          "div",
          { className: "wbct-shell wbct-narrow", "data-variant": "narrow" },
          h(
            "div",
            { className: "wbct-bar" },
            h("div", { className: "wbct-bartitle" }, "\u5206\u7EC4"),
            h("button", { type: "button", className: "wbct-ico", "aria-label": "\u65B0\u5EFA\u5206\u7EC4", onClick: function() {
              openCreate(store);
            } }, h(require_icons2().Icon, { name: "plus", size: 18 }))
          ),
          h("div", { className: "wbct-scroll" }, body)
        )
      );
    };
    function openCreate(store) {
      if (store.panels.list().some(function(p) {
        return p.kind === "group-create";
      })) return;
      var id = "grp-create";
      store.panels.push({
        id,
        kind: "group-create",
        title: "\u65B0\u5EFA\u5206\u7EC4",
        height: "42%",
        back: { label: "\u53D6\u6D88", onClick: function() {
          store.panels.pop(id);
        } },
        render: function(ctx) {
          return React.createElement(
            "div",
            { className: "wbct-body" },
            React.createElement(parts.CreateForm, { store, onDone: ctx.close }),
            React.createElement(C.Btn, { h, onClick: ctx.close }, "\u53D6\u6D88")
          );
        }
      });
    }
  }
});

// packages/addons/contacts/client/views/importExport/state.cjs
var require_state3 = __commonJS({
  "packages/addons/contacts/client/views/importExport/state.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var CACHE = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function createStore(api) {
      var state = { step: "pick", text: "", out: "", msg: "", error: "", busy: false };
      var listeners = [];
      function emit() {
        listeners.slice().forEach(function(fn) {
          fn();
        });
      }
      function set(patch) {
        Object.assign(state, patch);
        emit();
      }
      function go(step) {
        set({ step, msg: "", error: "" });
      }
      function importText() {
        set({ busy: true, error: "", msg: "" });
        return C.call(api, "contacts.importVcf", { text: state.text }).then(function(r) {
          set({ busy: false, step: "done", msg: "\u5BFC\u5165 " + r.imported + " \u6761\uFF0C\u8DF3\u8FC7 " + r.skipped + " \u6761" });
        }).catch(function(e) {
          set({ busy: false, error: C.errText(e) });
        });
      }
      function exportAll() {
        set({ busy: true, error: "", msg: "" });
        return C.call(api, "contacts.exportVcf", {}).then(function(r) {
          set({ busy: false, out: r.vcf || "", msg: "\u5BFC\u51FA " + r.count + " \u6761" });
        }).catch(function(e) {
          set({ busy: false, error: C.errText(e) });
        });
      }
      function setText(v) {
        set({ text: v });
      }
      function useStore(React) {
        var tick = React.useState(0);
        React.useEffect(function() {
          var fn = function() {
            tick[1](tick[0] + 1);
          };
          listeners.push(fn);
          return function() {
            var i = listeners.indexOf(fn);
            if (i >= 0) listeners.splice(i, 1);
          };
        }, []);
        return store;
      }
      var store = { state, go, importText, exportAll, setText, useStore };
      return store;
    }
    module2.exports = {
      createStore,
      storeFor: function(api) {
        if (!CACHE) return createStore(api);
        var s = CACHE.get(api);
        if (!s) {
          s = createStore(api);
          CACHE.set(api, s);
        }
        return s;
      }
    };
  }
});

// packages/addons/contacts/client/views/importExport/wide.cjs
var require_wide3 = __commonJS({
  "packages/addons/contacts/client/views/importExport/wide.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var state = require_state3();
    module2.exports = function ImportWide(props) {
      var store = state.storeFor(props.api);
      var st = store.state;
      store.useStore(React);
      return h(
        "div",
        { className: "wbct-shell wbct-wide-shell", "data-variant": "wide" },
        h("div", { className: "wbct-bar" }, h("div", { className: "wbct-bartitle" }, "\u5BFC\u5165\u5BFC\u51FA")),
        h(
          "div",
          { className: "wbct-body wbct-wide-two" },
          h(
            "section",
            { className: "wbct-section" },
            h("h3", null, "\u5BFC\u5165 vCard"),
            h("p", { className: "wbct-muted" }, "\u7C98\u8D34 vCard 3.0 \u6587\u672C\uFF1B\u6BCF\u5F20\u5361\u7247\u9700\u6709 FN \u4E0E\u81F3\u5C11\u4E00\u4E2A EMAIL/TEL/URL\u3002\u6700\u591A 500 \u6761\u3002"),
            h("textarea", { className: "wbct-input wbct-code", rows: 8, value: st.text, "aria-label": "vCard \u6587\u672C", placeholder: "BEGIN:VCARD...", onChange: function(e) {
              store.setText(e.target.value);
            } }),
            h(C.Btn, { h, kind: "primary", onClick: function() {
              store.importText();
            }, disabled: st.busy }, st.busy ? "\u5BFC\u5165\u4E2D\u2026" : "\u5BFC\u5165"),
            st.msg ? h("p", { className: "wbct-muted" }, st.msg) : null,
            st.error ? h(C.Notice, { h, kind: "error", text: st.error }) : null
          ),
          h(
            "section",
            { className: "wbct-section" },
            h("h3", null, "\u5BFC\u51FA vCard"),
            h(C.Btn, { h, onClick: function() {
              store.exportAll();
            } }, "\u5BFC\u51FA\u5168\u90E8\uFF08\u6700\u591A 200 \u6761\uFF09"),
            h("textarea", { className: "wbct-input wbct-code", rows: 10, value: st.out, readOnly: true, "aria-label": "\u5BFC\u51FA\u7684 vCard" })
          )
        )
      );
    };
  }
});

// packages/addons/contacts/client/views/importExport/narrow.cjs
var require_narrow3 = __commonJS({
  "packages/addons/contacts/client/views/importExport/narrow.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var icons = require_icons2();
    var statePanel = require_state_panel();
    var state = require_state3();
    module2.exports = function ImportNarrow(props) {
      var store = state.storeFor(props.api);
      var st = store.state;
      store.useStore(React);
      function back() {
        store.go("pick");
      }
      var body;
      if (st.step === "pick") {
        body = h(
          "div",
          { className: "wbct-body" },
          h(
            "button",
            { type: "button", className: "wbct-choice", onClick: function() {
              store.go("import");
            } },
            h(icons.Icon, { name: "upload", size: 20 }),
            h("span", { className: "wbct-choice-main" }, h("strong", null, "\u5BFC\u5165 vCard"), h("span", null, "\u628A\u522B\u5904\u7684\u901A\u8BAF\u5F55\u7C98\u8D34\u8FDB\u6765")),
            h(icons.Icon, { name: "chevron-right", size: 16 })
          ),
          h(
            "button",
            { type: "button", className: "wbct-choice", onClick: function() {
              store.go("export");
              store.exportAll();
            } },
            h(icons.Icon, { name: "download", size: 20 }),
            h("span", { className: "wbct-choice-main" }, h("strong", null, "\u5BFC\u51FA vCard"), h("span", null, "\u751F\u6210\u53EF\u5E26\u8D70\u7684\u5907\u4EFD\u6587\u672C")),
            h(icons.Icon, { name: "chevron-right", size: 16 })
          )
        );
      } else if (st.step === "import") {
        body = h(
          "form",
          {
            className: "wbct-body",
            onSubmit: function(e) {
              if (e && e.preventDefault) e.preventDefault();
              store.importText();
            }
          },
          h("p", { className: "wbct-muted" }, "\u7C98\u8D34 vCard 3.0 \u6587\u672C\uFF1B\u6BCF\u5F20\u5361\u7247\u9700\u6709 FN \u4E0E\u81F3\u5C11\u4E00\u4E2A EMAIL/TEL/URL\uFF0C\u6700\u591A 500 \u6761\u3002"),
          h("textarea", { className: "wbct-input wbct-code", rows: 12, value: st.text, "aria-label": "vCard \u6587\u672C", placeholder: "BEGIN:VCARD...", onChange: function(e) {
            store.setText(e.target.value);
          } }),
          st.error ? h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: "\u5BFC\u5165\u5931\u8D25", description: st.error }) : null,
          h(C.Btn, { h, kind: "primary", type: "submit", disabled: st.busy }, st.busy ? "\u5BFC\u5165\u4E2D\u2026" : "\u5F00\u59CB\u5BFC\u5165"),
          h(C.Btn, { h, onClick: back }, "\u8FD4\u56DE")
        );
      } else if (st.step === "export") {
        body = h(
          "div",
          { className: "wbct-body" },
          h("p", null, st.msg || "\u6B63\u5728\u751F\u6210\u2026"),
          st.error ? h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: "\u5BFC\u51FA\u5931\u8D25", description: st.error }) : null,
          st.out ? h("textarea", { className: "wbct-input wbct-code", rows: 12, value: st.out, readOnly: true, "aria-label": "\u5BFC\u51FA\u7684 vCard" }) : null,
          h(C.Btn, { h, onClick: back }, "\u8FD4\u56DE")
        );
      } else {
        body = h(
          "div",
          { className: "wbct-body" },
          h(statePanel.StatePanel, { h, kind: "empty", prefix: "wbct", title: "\u5BFC\u5165\u5B8C\u6210", description: st.msg }),
          h(C.Btn, { h, kind: "primary", onClick: back }, "\u518D\u5BFC\u4E00\u4EFD")
        );
      }
      return h(
        "div",
        { className: "wbct-shell wbct-narrow", "data-variant": "narrow" },
        h(
          "div",
          { className: "wbct-bar" },
          st.step !== "pick" ? h("button", { type: "button", className: "wbct-ico", "aria-label": "\u8FD4\u56DE", onClick: back }, h(icons.Icon, { name: "arrow-left", size: 18 })) : null,
          h("div", { className: "wbct-bartitle" }, "\u5BFC\u5165\u5BFC\u51FA")
        ),
        h("div", { className: "wbct-scroll" }, body)
      );
    };
  }
});

// packages/addons/contacts/client/views/config/state.cjs
var require_state4 = __commonJS({
  "packages/addons/contacts/client/views/config/state.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var CACHE = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function createStore(api) {
      var state = { data: null, loading: true, error: "" };
      var listeners = [];
      function emit() {
        listeners.slice().forEach(function(fn) {
          fn();
        });
      }
      function load() {
        return C.call(api, "contacts.status", {}).then(function(data) {
          state.data = data || {};
          state.loading = false;
          state.error = "";
          emit();
        }).catch(function(e) {
          state.loading = false;
          state.error = C.errText(e);
          emit();
        });
      }
      function useStore(React) {
        var tick = React.useState(0);
        React.useEffect(function() {
          var fn = function() {
            tick[1](tick[0] + 1);
          };
          listeners.push(fn);
          load();
          return function() {
            var i = listeners.indexOf(fn);
            if (i >= 0) listeners.splice(i, 1);
          };
        }, []);
        return store;
      }
      var store = { state, load, useStore };
      return store;
    }
    module2.exports = {
      createStore,
      storeFor: function(api) {
        if (!CACHE) return createStore(api);
        var s = CACHE.get(api);
        if (!s) {
          s = createStore(api);
          CACHE.set(api, s);
        }
        return s;
      }
    };
  }
});

// packages/addons/contacts/client/views/config/wide.cjs
var require_wide4 = __commonJS({
  "packages/addons/contacts/client/views/config/wide.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var C = require_common();
    var statePanel = require_state_panel();
    var state = require_state4();
    module2.exports = function ConfigWide(props) {
      var store = state.storeFor(props.api);
      var st = store.state;
      store.useStore(React);
      var data = st.data || {};
      return h(
        "div",
        { className: "wbct-shell wbct-wide-shell", "data-variant": "wide" },
        h("div", { className: "wbct-bar" }, h("div", { className: "wbct-bartitle" }, "\u8BBE\u7F6E")),
        h(
          "div",
          { className: "wbct-body" },
          st.loading ? h(statePanel.StatePanel, { h, kind: "skeleton", prefix: "wbct", label: "\u52A0\u8F7D\u4E2D" }) : null,
          st.error ? h(C.Notice, { h, kind: "error", text: st.error }) : null,
          h(
            "div",
            { className: "wbct-kpis" },
            h("div", { className: "wbct-kpi" }, h("strong", null, String(data.contacts || 0)), h("span", null, "\u8054\u7CFB\u4EBA")),
            h("div", { className: "wbct-kpi" }, h("strong", null, String(data.groups || 0)), h("span", null, "\u5206\u7EC4")),
            h("div", { className: "wbct-kpi" }, h("strong", null, String(data.fields || 0)), h("span", null, "\u5B57\u6BB5"))
          ),
          h(
            "div",
            { className: "wbct-wide-two" },
            h(
              "section",
              { className: "wbct-section" },
              h("h3", null, "\u6570\u636E"),
              h("p", null, "\u8054\u7CFB\u4EBA\u53EA\u5728\u672C\u673A\u4FDD\u5B58\uFF0C\u4E0D\u53C2\u4E0E\u4E91\u540C\u6B65\uFF1B\u5907\u4EFD\u5305\u542B\u8054\u7CFB\u4EBA\u4E0E\u5206\u7EC4\u3002")
            ),
            h(
              "section",
              { className: "wbct-section" },
              h("h3", null, "\u5BFC\u5165\u5BFC\u51FA"),
              h("p", null, "vCard 3.0\uFF1B\u5BFC\u5165\u6309 FN \u4E0E EMAIL/TEL/URL \u8BC6\u522B\uFF0C\u7A7A\u59D3\u540D\u6216\u7A7A\u8054\u7CFB\u65B9\u5F0F\u4F1A\u8DF3\u8FC7\u3002"),
              h("p", { className: "wbct-muted" }, "CardDAV \u540C\u6B65\u4E0D\u5728\u672C\u63D2\u4EF6\uFF1B\u7531\u8FDE\u63A5\u5668\u9A71\u52A8\u53E6\u884C\u5904\u7406\u3002")
            )
          )
        )
      );
    };
  }
});

// packages/addons/contacts/client/views/config/narrow.cjs
var require_narrow4 = __commonJS({
  "packages/addons/contacts/client/views/config/narrow.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var statePanel = require_state_panel();
    var state = require_state4();
    module2.exports = function ConfigNarrow(props) {
      var store = state.storeFor(props.api);
      var st = store.state;
      store.useStore(React);
      var data = st.data || {};
      var body;
      if (st.loading) body = h(statePanel.StatePanel, { h, kind: "skeleton", prefix: "wbct", label: "\u52A0\u8F7D\u4E2D" });
      else if (st.error) body = h(statePanel.StatePanel, { h, kind: "error", prefix: "wbct", title: "\u52A0\u8F7D\u5931\u8D25", description: st.error, onRetry: store.load });
      else {
        body = h(
          "div",
          { className: "wbct-body" },
          h(
            "div",
            { className: "wbct-kpis" },
            kpi("\u8054\u7CFB\u4EBA", data.contacts || 0),
            kpi("\u5206\u7EC4", data.groups || 0),
            kpi("\u5B57\u6BB5", data.fields || 0)
          ),
          h(
            "section",
            { className: "wbct-section" },
            h("h3", null, "\u6570\u636E"),
            h("p", null, "\u8054\u7CFB\u4EBA\u53EA\u5728\u672C\u673A\u4FDD\u5B58\uFF0C\u4E0D\u53C2\u4E0E\u4E91\u540C\u6B65\uFF1B\u5907\u4EFD\u5305\u542B\u8054\u7CFB\u4EBA\u4E0E\u5206\u7EC4\u3002")
          ),
          h(
            "section",
            { className: "wbct-section" },
            h("h3", null, "\u5BFC\u5165\u5BFC\u51FA"),
            h("p", null, "vCard 3.0\uFF1B\u5BFC\u5165\u6309 FN \u4E0E EMAIL/TEL/URL \u8BC6\u522B\uFF0C\u7A7A\u59D3\u540D\u6216\u7A7A\u8054\u7CFB\u65B9\u5F0F\u4F1A\u8DF3\u8FC7\u3002"),
            h("p", { className: "wbct-muted" }, "CardDAV \u540C\u6B65\u4E0D\u5728\u672C\u63D2\u4EF6\uFF1B\u7531\u8FDE\u63A5\u5668\u9A71\u52A8\u53E6\u884C\u5904\u7406\u3002")
          )
        );
      }
      return h(
        "div",
        { className: "wbct-shell wbct-narrow", "data-variant": "narrow" },
        h("div", { className: "wbct-bar" }, h("div", { className: "wbct-bartitle" }, "\u8BBE\u7F6E")),
        h("div", { className: "wbct-scroll" }, body)
      );
    };
    function kpi(label, value) {
      return h(
        "div",
        { className: "wbct-kpi", key: label },
        h("strong", null, String(value)),
        h("span", null, label)
      );
    }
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

// packages/addons/contacts/client/client.src.cjs
var GLYPHS = require_icons2().ICONS;
(function() {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    if (typeof console !== "undefined") console.error("[dsh-workbench-contacts] \u5BBF\u4E3B\u524D\u7AEF\u672A\u5C31\u7EEA");
    module.exports = { name: "dsh-workbench-contacts", inject: [], apply: function() {
    } };
    return;
  }
  var React = require("react");
  var h = React.createElement;
  var CSS = require_styles();
  var ICONS = {
    users: GLYPHS["users"],
    folder: GLYPHS["folder"],
    upload: GLYPHS["upload"],
    sliders: GLYPHS["sliders-horizontal"],
    list: GLYPHS["list"]
  };
  function Icon2(props) {
    var C = ICONS[props.name] || ICONS.users;
    return h(C, { size: props.size || 14, strokeWidth: 2, "aria-hidden": "true", className: "wbg-svg" });
  }
  function tabIcon(name) {
    return function() {
      return h(Icon2, { name, size: 14 });
    };
  }
  var ContactsWide = require_wide();
  var ContactsMid = require_mid();
  var ContactsCompact = require_compact();
  var ContactsNarrow = require_narrow();
  var GroupsWide = require_wide2();
  var GroupsMid = require_mid2();
  var GroupsCompact = require_compact2();
  var GroupsNarrow = require_narrow2();
  var ImportWide = require_wide3();
  var ImportNarrow = require_narrow3();
  var ConfigWide = require_wide4();
  var ConfigNarrow = require_narrow4();
  var injectStyles = require_inject_styles();
  function ensureStyles() {
    injectStyles({ id: "wb-contacts-style", css: CSS, addon: "wb-addon-contacts" });
  }
  ensureStyles();
  host.registerAddon({
    id: "wb-addon-contacts",
    version: "0.1.30",
    icon: GLYPHS["users"],
    views: [
      {
        id: "contacts",
        icon: tabIcon("users"),
        title: { zh: "\u8054\u7CFB\u4EBA", en: "Contacts" },
        // 一个尺寸段一个变体；同组谓词从宽到窄，最窄档写最后。
        component: ContactsWide,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: ContactsMid },
          { id: "compact", when: { maxWidth: 759 }, component: ContactsCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: ContactsNarrow }
        ]
      },
      {
        id: "groups",
        icon: tabIcon("folder"),
        title: { zh: "\u5206\u7EC4", en: "Groups" },
        component: GroupsWide,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: GroupsMid },
          { id: "compact", when: { maxWidth: 759 }, component: GroupsCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: GroupsNarrow }
        ]
      },
      {
        id: "importExport",
        icon: tabIcon("upload"),
        title: { zh: "\u5BFC\u5165\u5BFC\u51FA", en: "Import / Export" },
        component: ImportWide,
        display: [{ id: "narrow", when: { maxWidth: 759 }, component: ImportNarrow }]
      },
      {
        id: "config",
        icon: tabIcon("sliders"),
        title: { zh: "\u8BBE\u7F6E", en: "Settings" },
        component: ConfigWide,
        display: [{ id: "narrow", when: { maxWidth: 759 }, component: ConfigNarrow }]
      }
    ]
  });
  module.exports = { name: "dsh-workbench-contacts", inject: [], apply: function() {
  } };
})();
    return module.exports;
  },
});
