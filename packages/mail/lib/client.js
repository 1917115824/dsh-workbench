// 由 scripts/build/build-addon-clients.mjs 生成；请修改对应 client/client.src.cjs 后重新构建。
window.__ModuleLoader__ = window.__ModuleLoader__ || { modules: {}, load: function (m) { this.modules[m.id] = m.factory; } };
window.__ModuleLoader__.load({
  id: "dsh-workbench-mail",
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/download.mjs
var download_exports = {};
__export(download_exports, {
  __iconData: () => __iconData2,
  default: () => Download
});
var __iconData2, Download;
var init_download = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/download.mjs"() {
    init_createLucideIcon();
    __iconData2 = {
      name: "download",
      size: 24,
      node: [
        ["path", { d: "M12 15V3", key: "m9g1x1" }],
        ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
        ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
      ]
    };
    __iconData2.node;
    Download = createLucideIcon(__iconData2);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder.mjs
var folder_exports = {};
__export(folder_exports, {
  __iconData: () => __iconData3,
  default: () => Folder
});
var __iconData3, Folder;
var init_folder = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder.mjs"() {
    init_createLucideIcon();
    __iconData3 = {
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
    __iconData3.node;
    Folder = createLucideIcon(__iconData3);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder-input.mjs
var folder_input_exports = {};
__export(folder_input_exports, {
  __iconData: () => __iconData4,
  default: () => FolderInput
});
var __iconData4, FolderInput;
var init_folder_input = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/folder-input.mjs"() {
    init_createLucideIcon();
    __iconData4 = {
      name: "folder-input",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1",
            key: "fm4g5t"
          }
        ],
        ["path", { d: "M2 13h10", key: "pgb2dq" }],
        ["path", { d: "m9 16 3-3-3-3", key: "6m91ic" }]
      ]
    };
    __iconData4.node;
    FolderInput = createLucideIcon(__iconData4);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/forward.mjs
var forward_exports = {};
__export(forward_exports, {
  __iconData: () => __iconData5,
  default: () => Forward
});
var __iconData5, Forward;
var init_forward = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/forward.mjs"() {
    init_createLucideIcon();
    __iconData5 = {
      name: "forward",
      size: 24,
      node: [
        ["path", { d: "m15 17 5-5-5-5", key: "nf172w" }],
        ["path", { d: "M4 18v-2a4 4 0 0 1 4-4h12", key: "jmiej9" }]
      ]
    };
    __iconData5.node;
    Forward = createLucideIcon(__iconData5);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/inbox.mjs
var inbox_exports = {};
__export(inbox_exports, {
  __iconData: () => __iconData6,
  default: () => Inbox
});
var __iconData6, Inbox;
var init_inbox = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/inbox.mjs"() {
    init_createLucideIcon();
    __iconData6 = {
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
    __iconData6.node;
    Inbox = createLucideIcon(__iconData6);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs
var list_exports = {};
__export(list_exports, {
  __iconData: () => __iconData7,
  default: () => List
});
var __iconData7, List;
var init_list = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs"() {
    init_createLucideIcon();
    __iconData7 = {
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
    __iconData7.node;
    List = createLucideIcon(__iconData7);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs
var lock_exports = {};
__export(lock_exports, {
  __iconData: () => __iconData8,
  default: () => Lock
});
var __iconData8, Lock;
var init_lock = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs"() {
    init_createLucideIcon();
    __iconData8 = {
      name: "lock",
      size: 24,
      node: [
        ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
        ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
      ]
    };
    __iconData8.node;
    Lock = createLucideIcon(__iconData8);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mail-open.mjs
var mail_open_exports = {};
__export(mail_open_exports, {
  __iconData: () => __iconData10,
  default: () => MailOpen
});
var __iconData10, MailOpen;
var init_mail_open = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mail-open.mjs"() {
    init_createLucideIcon();
    __iconData10 = {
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
    __iconData10.node;
    MailOpen = createLucideIcon(__iconData10);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/paperclip.mjs
var paperclip_exports = {};
__export(paperclip_exports, {
  __iconData: () => __iconData11,
  default: () => Paperclip
});
var __iconData11, Paperclip;
var init_paperclip = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/paperclip.mjs"() {
    init_createLucideIcon();
    __iconData11 = {
      name: "paperclip",
      size: 24,
      node: [
        [
          "path",
          {
            d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
            key: "1miecu"
          }
        ]
      ]
    };
    __iconData11.node;
    Paperclip = createLucideIcon(__iconData11);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
var refresh_cw_exports = {};
__export(refresh_cw_exports, {
  __iconData: () => __iconData12,
  default: () => RefreshCw
});
var __iconData12, RefreshCw;
var init_refresh_cw = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs"() {
    init_createLucideIcon();
    __iconData12 = {
      name: "refresh-cw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }]
      ]
    };
    __iconData12.node;
    RefreshCw = createLucideIcon(__iconData12);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/reply.mjs
var reply_exports = {};
__export(reply_exports, {
  __iconData: () => __iconData13,
  default: () => Reply
});
var __iconData13, Reply;
var init_reply = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/reply.mjs"() {
    init_createLucideIcon();
    __iconData13 = {
      name: "reply",
      size: 24,
      node: [
        ["path", { d: "M20 18v-2a4 4 0 0 0-4-4H4", key: "5vmcpk" }],
        ["path", { d: "m9 17-5-5 5-5", key: "nvlc11" }]
      ]
    };
    __iconData13.node;
    Reply = createLucideIcon(__iconData13);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/reply-all.mjs
var reply_all_exports = {};
__export(reply_all_exports, {
  __iconData: () => __iconData14,
  default: () => ReplyAll
});
var __iconData14, ReplyAll;
var init_reply_all = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/reply-all.mjs"() {
    init_createLucideIcon();
    __iconData14 = {
      name: "reply-all",
      size: 24,
      node: [
        ["path", { d: "m12 17-5-5 5-5", key: "1s3y5u" }],
        ["path", { d: "M22 18v-2a4 4 0 0 0-4-4H7", key: "1fcyog" }],
        ["path", { d: "m7 17-5-5 5-5", key: "1ed8i2" }]
      ]
    };
    __iconData14.node;
    ReplyAll = createLucideIcon(__iconData14);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-check.mjs
var square_check_exports = {};
__export(square_check_exports, {
  __iconData: () => __iconData16,
  default: () => SquareCheck
});
var __iconData16, SquareCheck;
var init_square_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-check.mjs"() {
    init_createLucideIcon();
    __iconData16 = {
      name: "square-check",
      size: 24,
      node: [
        ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
        ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
      ],
      aliases: ["check-square-2"]
    };
    __iconData16.node;
    SquareCheck = createLucideIcon(__iconData16);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
var star_exports = {};
__export(star_exports, {
  __iconData: () => __iconData17,
  default: () => Star
});
var __iconData17, Star;
var init_star = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs"() {
    init_createLucideIcon();
    __iconData17 = {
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
    __iconData17.node;
    Star = createLucideIcon(__iconData17);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/server.mjs
var server_exports = {};
__export(server_exports, {
  __iconData: () => __iconData18,
  default: () => Server
});
var __iconData18, Server;
var init_server = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/server.mjs"() {
    init_createLucideIcon();
    __iconData18 = {
      name: "server",
      size: 24,
      node: [
        ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
        ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
        ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
        ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
      ]
    };
    __iconData18.node;
    Server = createLucideIcon(__iconData18);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var arrow_left_exports = {};
__export(arrow_left_exports, {
  __iconData: () => __iconData19,
  default: () => ArrowLeft
});
var __iconData19, ArrowLeft;
var init_arrow_left = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs"() {
    init_createLucideIcon();
    __iconData19 = {
      name: "arrow-left",
      size: 24,
      node: [
        ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
        ["path", { d: "M19 12H5", key: "x3x0zl" }]
      ]
    };
    __iconData19.node;
    ArrowLeft = createLucideIcon(__iconData19);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check-check.mjs
var check_check_exports = {};
__export(check_check_exports, {
  __iconData: () => __iconData20,
  default: () => CheckCheck
});
var __iconData20, CheckCheck;
var init_check_check = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check-check.mjs"() {
    init_createLucideIcon();
    __iconData20 = {
      name: "check-check",
      size: 24,
      node: [
        ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
        ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
      ]
    };
    __iconData20.node;
    CheckCheck = createLucideIcon(__iconData20);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders-vertical.mjs
var __iconData21, SlidersVertical;
var init_sliders_vertical = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders-vertical.mjs"() {
    init_createLucideIcon();
    __iconData21 = {
      name: "sliders-vertical",
      size: 24,
      node: [
        ["path", { d: "M10 8h4", key: "1sr2af" }],
        ["path", { d: "M12 21v-9", key: "17s77i" }],
        ["path", { d: "M12 8V3", key: "13r4qs" }],
        ["path", { d: "M17 16h4", key: "h1uq16" }],
        ["path", { d: "M19 12V3", key: "o1uvq1" }],
        ["path", { d: "M19 21v-5", key: "qua636" }],
        ["path", { d: "M3 14h4", key: "bcjad9" }],
        ["path", { d: "M5 10V3", key: "cb8scm" }],
        ["path", { d: "M5 21v-7", key: "1w1uti" }]
      ],
      aliases: ["sliders"]
    };
    __iconData21.node;
    SlidersVertical = createLucideIcon(__iconData21);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders.mjs
var sliders_exports = {};
__export(sliders_exports, {
  default: () => SlidersVertical
});
var init_sliders = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sliders.mjs"() {
    init_sliders_vertical();
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
var send_exports = {};
__export(send_exports, {
  __iconData: () => __iconData22,
  default: () => Send
});
var __iconData22, Send;
var init_send = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs"() {
    init_createLucideIcon();
    __iconData22 = {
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
    __iconData22.node;
    Send = createLucideIcon(__iconData22);
  }
});

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData23, Trash;
var init_trash = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs"() {
    init_createLucideIcon();
    __iconData23 = {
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
    __iconData23.node;
    Trash = createLucideIcon(__iconData23);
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

// node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
var users_exports = {};
__export(users_exports, {
  __iconData: () => __iconData24,
  default: () => Users
});
var __iconData24, Users;
var init_users = __esm({
  "node_modules/.pnpm/lucide-react@1.70.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs"() {
    init_createLucideIcon();
    __iconData24 = {
      name: "users",
      size: 24,
      node: [
        ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
        ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
        ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
        ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
      ]
    };
    __iconData24.node;
    Users = createLucideIcon(__iconData24);
  }
});

// packages/addons/mail/client/ui/icons.cjs
var require_icons2 = __commonJS({
  "packages/addons/mail/client/ui/icons.cjs"(exports2, module2) {
    "use strict";
    var icons = require_icons();
    var set = icons.create("wbml", {
      "database": (init_database(), __toCommonJS(database_exports)).default,
      "download": (init_download(), __toCommonJS(download_exports)).default,
      "folder": (init_folder(), __toCommonJS(folder_exports)).default,
      "folder-input": (init_folder_input(), __toCommonJS(folder_input_exports)).default,
      "forward": (init_forward(), __toCommonJS(forward_exports)).default,
      "inbox": (init_inbox(), __toCommonJS(inbox_exports)).default,
      "list": (init_list(), __toCommonJS(list_exports)).default,
      "lock": (init_lock(), __toCommonJS(lock_exports)).default,
      "mail": (init_mail(), __toCommonJS(mail_exports)).default,
      "mail-open": (init_mail_open(), __toCommonJS(mail_open_exports)).default,
      "paperclip": (init_paperclip(), __toCommonJS(paperclip_exports)).default,
      "refresh-cw": (init_refresh_cw(), __toCommonJS(refresh_cw_exports)).default,
      "reply": (init_reply(), __toCommonJS(reply_exports)).default,
      "reply-all": (init_reply_all(), __toCommonJS(reply_all_exports)).default,
      "search": (init_search(), __toCommonJS(search_exports)).default,
      "square-check": (init_square_check(), __toCommonJS(square_check_exports)).default,
      "star": (init_star(), __toCommonJS(star_exports)).default,
      "server": (init_server(), __toCommonJS(server_exports)).default,
      "arrow-left": (init_arrow_left(), __toCommonJS(arrow_left_exports)).default,
      "check-check": (init_check_check(), __toCommonJS(check_check_exports)).default,
      "sliders": (init_sliders(), __toCommonJS(sliders_exports)).default,
      "send": (init_send(), __toCommonJS(send_exports)).default,
      "trash-2": (init_trash_2(), __toCommonJS(trash_2_exports)).default,
      "users": (init_users(), __toCommonJS(users_exports)).default
    });
    module2.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label };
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

// packages/addons/mail/client/ui/styles.cjs
var require_styles = __commonJS({
  "packages/addons/mail/client/ui/styles.cjs"(exports2, module2) {
    "use strict";
    var SW = require_switch();
    var NF = require_number_field();
    module2.exports = require_client_base_styles()("wbml").concat(require_vault_lock().create({ prefix: "wbml" }).styles()).concat([
      // 各形态壳的外层容器：只负责撑满与纵向排布，结构差异由子类名决定。
      ".wbml-shell{display:flex;flex-direction:column;flex:1;min-height:0}",
      ".wbml-page{display:flex;flex-direction:column;gap:12px;padding:16px;overflow:auto;height:100%;box-sizing:border-box}",
      ".wbml-input{border:1px solid var(--wb-border);border-radius:7px;padding:6px 8px;font:inherit;background:var(--wb-surface);color:inherit;min-width:120px}",
      ".wbml-addr{display:flex;align-items:stretch;min-width:0}",
      ".wbml-addr .wbml-input{border-top-right-radius:0;border-bottom-right-radius:0;min-width:0;flex:1}",
      ".wbml-addr-at{display:flex;align-items:center;padding:0 4px;color:var(--wb-muted);border:1px solid var(--wb-border);border-left:0;border-right:0;background:var(--wb-surface)}",
      ".wbml-addr-dom{border-top-left-radius:0;border-bottom-left-radius:0;border-left:0;min-width:96px}",
      ".wbml-addr>span.wbml-addr-dom{display:flex;align-items:center;padding:0 8px;border:1px solid var(--wb-border);border-top-right-radius:7px;border-bottom-right-radius:7px;background:var(--wb-surface);color:var(--wb-muted)}",
      ".wbml-actions{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:8px}",
      ".wbml-btn:disabled{opacity:1;background:color-mix(in srgb,var(--wb-muted) 14%,transparent);color:var(--wb-muted);border:1px solid var(--wb-border);cursor:not-allowed}",
      /* 列表与详情的两栏基线：左栏宽度随可用宽度收缩，但不小于 232px。
         三栏、详情顶替主列、屏式切换都是各形态壳自己的结构，规则写在下面的 .wbml-shell-* 段里。 */
      ".wbml-page.is-split{height:100%;overflow:hidden;min-height:0}",
      ".wbml-layout{display:grid;grid-template-columns:clamp(232px,22%,300px) minmax(0,1fr);gap:12px;flex:1;min-height:0;align-items:stretch}",
      ".wbml-rail{display:flex;flex-direction:column;gap:10px;min-height:0;overflow:auto}",
      ".wbml-rail-card{display:flex;flex-direction:column;gap:10px}",
      ".wbml-rail-title{font-size:12px;font-weight:600;color:var(--wb-muted)}",
      ".wbml-rail-stats{display:flex;gap:16px;font-size:12px;color:var(--wb-muted)}",
      ".wbml-rail-stats b{font-size:15px;font-weight:650;color:inherit;margin-right:2px}",
      ".wbml-rail-tip{font-size:12px;line-height:1.6;color:var(--wb-muted);padding:0 2px}",
      ".wbml-pane{display:flex;flex-direction:column;min-width:0;min-height:0;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-surface);overflow:hidden}",
      // 列表头：标题/计数一行，刷新与批量操作靠右同一行。
      ".wbml-pane-head{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 10px;padding:10px 12px;border-bottom:1px solid var(--wb-border);background:var(--wb-surface)}",
      ".wbml-pane-title{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap}",
      ".wbml-pane-tools{display:flex;align-items:center;justify-content:flex-end;gap:6px;margin-left:auto;flex-wrap:wrap}",
      ".wbml-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}",
      ".wbml-pane-head strong{font-size:13px}",
      ".wbml-state-box{display:flex;flex-direction:column;min-height:0;overflow:auto}",
      ".wbml-state{padding:32px 16px;text-align:center;font-size:13px;color:var(--wb-muted)}",
      ".wbml-state-error{color:var(--wb-danger)}",
      ".wbml-list{display:flex;flex-direction:column;overflow:auto;min-height:0}",
      /* 行只有一份定义：两行（状态点/发件人/时间 + 正文行），附件列由 .wbml-rows-wide 打开。
         以前这里被第二条规则覆盖成四列，宽档再靠 @container 改五列——现在改成按形态壳切类。 */
      '.wbml-list-row{--wbml-date-width:8rem;position:relative;flex:none;display:grid;grid-template-columns:18px minmax(0,1fr) auto;grid-template-areas:"st who time" "st line line";gap:1px 10px;padding:8px 12px;align-items:center;border:0;border-bottom:1px solid var(--wb-line);background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;min-height:56px;box-sizing:border-box}',
      ".wbml-list-row:hover{background:var(--wb-surface)}",
      ".wbml-list-row.on{background:color-mix(in srgb,var(--wb-accent) 12%,transparent)}",
      ".wbml-st{grid-area:st;justify-self:center;align-self:center;display:inline-flex;color:var(--wb-accent)}",
      ".wbml-st svg{display:block}",
      ".wbml-list-row.unread .wbml-sender,.wbml-list-row.unread .wbml-subject{font-weight:650;color:inherit}",
      ".wbml-list-row.read .wbml-st{color:var(--wb-muted);opacity:.7}",
      ".wbml-list-row.read .wbml-sender,.wbml-list-row.read .wbml-subject{font-weight:400;color:color-mix(in srgb,currentColor 72%,transparent)}",
      ".wbml-who{grid-area:who;display:flex;align-items:center;gap:5px;min-width:0;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbml-sender,.wbml-source{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}",
      ".wbml-source{max-width:45%;font-size:11px;font-weight:400;color:var(--wb-muted)}",
      ".wbml-line{grid-area:line;display:flex;align-items:baseline;gap:8px;min-width:0}",
      ".wbml-subject{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:0 1 auto;min-width:0}",
      ".wbml-snippet{font-size:12px;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 0;min-width:0}",
      ".wbml-attachment{grid-area:attachment;justify-self:center;display:inline-flex;color:var(--wb-muted)}",
      ".wbml-attachment svg{flex:none}",
      ".wbml-attachment-name{display:none;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbml-time{grid-area:time;text-align:right;font-variant-numeric:tabular-nums;font-weight:400;font-size:11px;color:var(--wb-muted);white-space:nowrap}",
      ".wbml-listpane{min-height:0}",
      ".wbml-date-group{flex:none;margin:0;padding:6px 12px;font-size:11px;font-weight:650;color:var(--wb-muted);background:var(--wb-card);border-bottom:1px solid var(--wb-line)}",
      /* 宽档行：一行放下发件人、主题、附件与日期；这是宽档壳自己的类，不再用容器查询改列数。 */
      ".wbml-rows-wide .wbml-list-row{grid-template-columns:18px clamp(132px,20%,240px) minmax(0,1fr) clamp(72px,16%,180px) var(--wbml-date-width);grid-template-areas:'st who line attachment time';min-height:42px}",
      ".wbml-rows-wide .wbml-attachment{justify-self:start;max-width:100%;min-width:0;align-items:center;gap:4px}",
      ".wbml-rows-wide .wbml-attachment-name{display:block;font-size:11px}",
      ".wbml-detailpane{min-height:0}",
      ".wbml-detail-head{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:10px;padding:10px 12px;border-bottom:1px solid var(--wb-border);background:var(--wb-surface)}",
      ".wbml-reader-nav{display:flex;gap:6px;flex-wrap:wrap}",
      ".wbml-detail-meta{display:flex;flex-wrap:wrap;gap:14px;padding:8px 12px;border-bottom:1px solid var(--wb-line);font-size:12px;color:var(--wb-muted);overflow-wrap:anywhere}",
      ".wbml-detail-title{display:flex;flex-direction:column;gap:4px;min-width:0}",
      ".wbml-detail-title strong{font-size:14px;line-height:1.45;overflow-wrap:anywhere}",
      ".wbml-muted{font-size:12px;color:var(--wb-muted);overflow-wrap:anywhere}",
      ".wbml-body{flex:1;overflow:auto;min-height:0;white-space:pre-wrap;font:inherit;font-size:13px;line-height:1.7;margin:0;padding:12px}",
      /* 正文按需下载：加载/失败/附件与重拉入口 */
      ".wbml-detail-body{flex:1;display:flex;flex-direction:column;min-height:0;overflow:hidden}",
      ".wbml-body-wrap{flex:1;display:flex;flex-direction:column;gap:8px;min-height:0;overflow:auto;padding:12px}",
      ".wbml-body-wrap .wbml-body{flex:0 1 auto;overflow:visible;padding:0}",
      ".wbml-body-fail{display:flex;flex-direction:column;gap:8px;padding:8px 0}",
      ".wbml-body-fail-text{margin:0;font-size:13px;line-height:1.6;color:var(--wb-danger)}",
      ".wbml-body-note{margin:0;font-size:12px;line-height:1.6;color:var(--wb-muted)}",
      ".wbml-attach{display:flex;flex-direction:column;gap:4px;border:1px dashed var(--wb-border);border-radius:8px;padding:8px 10px}",
      ".wbml-attach-title{font-size:12px;color:var(--wb-muted)}",
      ".wbml-attach-list{display:flex;flex-wrap:wrap;gap:6px}",
      ".wbml-attach-item{font-size:12px;line-height:1.5;padding:2px 8px;border-radius:999px;background:var(--wb-surface);border:1px solid var(--wb-border);color:inherit;overflow-wrap:anywhere}",
      ".wbml-icon-btn{border:0;background:transparent;color:var(--wb-muted);font-size:16px;cursor:pointer;padding:2px 6px}",
      /* 插槽贡献：渲染在任务详情里，不能假设外层有 .wbml-tools 的间距 */
      ".wbml-slot-back{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}",
      ".wbml-sync-status{margin:0 0 12px;padding:8px 10px;border:1px solid var(--wb-line);border-radius:8px;background:var(--wb-surface);color:var(--wb-muted);font-size:12px}",
      ".wbml-paging,.wbml-tools,.wbml-search{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
      ".wbml-paging,.wbml-tools{padding:8px 12px;color:var(--wb-muted);border-top:1px solid var(--wb-line)}",
      ".wbml-search .wbml-field{flex:1;min-width:0}.wbml-input{max-width:100%;box-sizing:border-box}",
      ".wbml-detail-content{min-height:0;overflow:auto}.wbml-tools>.wbml-input{flex:1;min-width:100px}",
      ".wbml-rail input[type=checkbox]{accent-color:var(--wb-accent)}",
      ".wbml-page.is-split :is(button,input,select):focus-visible{outline:2px solid var(--wb-accent);outline-offset:-2px}",
      ".wbml-list-row:hover:not(.on){background:color-mix(in srgb,var(--wb-accent) 7%,var(--wb-surface))}",
      ".wbml-bulk{flex:none;display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 12px;color:inherit;background:var(--wb-card);border-bottom:1px solid var(--wb-line);font-size:12px}",
      ".wbml-bulk-report{flex-basis:100%;display:flex;align-items:center;flex-wrap:wrap;gap:8px;overflow-wrap:anywhere}.wbml-bulk-report details{max-width:100%;max-height:8rem;overflow:auto}",
      ".wbml-bulk-row{display:grid;flex:none;grid-template-columns:30px minmax(0,1fr);align-items:stretch}.wbml-bulk-row>input{justify-self:center;align-self:center;accent-color:var(--wb-accent)}",
      ".wbml-bulk-row:has(>input:checked){background:color-mix(in srgb,var(--wb-accent) 9%,var(--wb-card))}",
      /* 服务商选择器 */
      ".wbml-chips{display:flex;flex-wrap:wrap;gap:6px}",
      ".wbml-chip{border:1px solid var(--wb-border);background:var(--wb-surface);color:inherit;border-radius:999px;padding:4px 12px;font-size:12px;cursor:pointer}",
      ".wbml-chip:hover{border-color:var(--wb-accent)}",
      ".wbml-chip:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbml-chip.on{background:var(--wb-accent);border-color:var(--wb-accent);color:var(--wb-on-accent)}",
      /* 账户表单 */
      ".wbml-acct-form{display:flex;flex-direction:column;gap:10px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-surface);padding:12px}",
      ".wbml-acct-head{display:flex;align-items:center;justify-content:space-between;gap:8px}",
      ".wbml-acct-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}",
      ".wbml-acct-foot{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}",
      ".wbml-hint-line{margin:0;font-size:11px;line-height:1.6;color:var(--wb-muted)}",
      /* 保险箱门禁 */
      ".wbml-gate-wrap{display:flex;flex-direction:column;gap:8px}",
      ".wbml-gate{border:1px solid var(--wb-warn);border-radius:9px;padding:10px;display:flex;flex-direction:column;gap:8px;background:color-mix(in srgb, var(--wb-warn) 8%, transparent)}",
      ".wbml-gate-title{font-size:13px;font-weight:650}",
      ".wbml-gate-text{margin:0;font-size:12px;line-height:1.6;color:var(--wb-muted)}",
      ".wbml-gate-row{max-width:320px}",
      ".wbml-gate > .wbml-btn{align-self:flex-start;padding:0 14px}",
      /* 账户卡片：卡片本身就是竖排块（窄屏不再单独改方向），按钮行允许换行。 */
      ".wbml-cards{display:flex;flex-direction:column;gap:8px}",
      ".wbml-cards .wbml-card{display:flex;flex-direction:column;align-items:stretch;gap:8px}",
      ".wbml-card-main{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}",
      ".wbml-card-title{font-size:13px;font-weight:650}",
      ".wbml-card-sub{font-size:12px}",
      ".wbml-card-meta{font-size:11px;color:var(--wb-muted)}",
      ".wbml-card-actions{display:flex;gap:6px;flex-wrap:wrap}",
      ".wbml-card-actions .wbml-btn{flex:1 1 auto;justify-content:center}",
      ".wbml-card-result{display:flex;align-items:center;gap:6px;flex:1 0 100%;font-size:12px;line-height:1.6}",
      ".wbml-acct-form > .wbml-btn{align-self:flex-start}",
      /* 基础 pill / danger 按钮用固定浅色，深色主题下自己按主题 token 重算一次 */
      ".wbml-card-result .wbml-pill.ok{background:color-mix(in srgb,var(--wb-ok) 16%,transparent);color:var(--wb-ok)}",
      ".wbml-card-result .wbml-pill.error{background:color-mix(in srgb,var(--wb-danger) 16%,transparent);color:var(--wb-danger)}",
      ".wbml-card-actions .wbml-btn.danger{color:var(--wb-danger);border-color:color-mix(in srgb,var(--wb-danger) 45%,transparent)}",
      /* 凭据选择器：触发器 + 下拉面板（面板里的列表复用共享 .wbck* 样式） */
      ".wbml-picker{position:relative;display:flex;flex-direction:column;gap:6px}",
      ".wbml-picker-trigger{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;font:inherit;font-size:13px;padding:7px 10px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface);color:inherit;cursor:pointer;text-align:left}",
      ".wbml-picker-trigger:hover:enabled{border-color:var(--wb-accent)}",
      ".wbml-picker-trigger:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
      ".wbml-picker-trigger.is-set{font-weight:560}",
      ".wbml-picker-trigger.is-missing{border-color:var(--wb-warn)}",
      ".wbml-picker-trigger:disabled{opacity:.6;cursor:not-allowed}",
      ".wbml-picker-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbml-picker-caret{flex:none;font-size:11px;color:var(--wb-muted)}",
      ".wbml-picker-panel{margin-top:2px;padding:8px;max-height:320px;overflow:auto;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-card)}",
      ".wbml-picker-foot{font-size:11px;color:var(--wb-muted);text-align:right;padding:4px 2px 0}",
      ".wbml-picker-empty{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--wb-muted);padding:6px 2px 0}",
      ".wbml-picker-warn{margin:0;font-size:12px;color:var(--wb-warn)}",
      ".wbml-picker-note{margin:0;font-size:12px;line-height:1.6;color:var(--wb-muted);border:1px dashed var(--wb-border);border-radius:8px;padding:8px 10px}",
      /* ---------- 形态壳：一个尺寸段一个壳，结构只在壳自己的类名里表达 ---------- */
      // 宽档三栏：左栏 + 列表 + 详情。展开阅读时详情独占第二列，列表让位。
      ".wbml-shell-wide .wbml-layout.has-detail{grid-template-columns:clamp(232px,22%,300px) minmax(0,1fr) clamp(320px,34%,520px)}",
      ".wbml-shell-wide .wbml-layout.is-expanded{grid-template-columns:minmax(180px,232px) minmax(0,1fr)}",
      ".wbml-shell-wide .wbml-layout.is-expanded>.wbml-listpane{display:none}",
      // 中档：左栏 + 主列。主列一次只放列表或详情，详情整列接管并自己滚。
      ".wbml-shell-mid .wbml-layout-mid{grid-template-columns:clamp(200px,26%,300px) minmax(0,1fr)}",
      ".wbml-shell-mid .wbml-detail-solo{display:flex;flex-direction:column;min-height:0;overflow:hidden}",
      ".wbml-shell-mid .wbml-detail-solo .wbml-detail-content{flex:1;min-height:0}",
      ".wbml-shell-mid .wbml-read-bar{position:sticky;top:0;z-index:1;background:var(--wb-surface)}",
      // 屏式壳（紧凑/窄档）：正文自己滚，详情不再套第二层滚动容器。
      ".wbml-shell-compact .wbml-read-scroll,.wbml-shell-narrow .wbml-read-scroll{overflow:visible}",
      ".wbml-shell-compact .wbml-detailpane,.wbml-shell-narrow .wbml-detailpane{max-height:none}",
      // 窄档顶栏把安全边距收到 8px、图标用工具条尺寸：都是像素差异，跟着壳走而不是跟视口走。
      ".wbml-shell-narrow .wbmlc-bar{padding:8px}",
      ".wbml-shell-narrow .wbmlc-folder{padding:0 6px;font-size:13px}",
      ".wbml-shell-narrow .wbmlc-icon{width:var(--wb-btn-toolbar,32px);height:var(--wb-btn-toolbar,32px)}",
      // 窄档附件：文件名与按钮各占一行，长文件名不再撑出横向滚动。
      ".wbml-shell-narrow .wbml-attach-list{flex-direction:column;align-items:stretch}",
      ".wbml-shell-narrow .wbml-attach-list .wbml-row{display:flex;flex-direction:column;align-items:stretch;gap:6px}",
      ".wbml-shell-narrow .wbml-attach-list .wbml-btn{flex:1 1 100%;justify-content:center}",
      // 抽屉里的筛选表单是一列：抽屉本身已经是窄列，两列并排只会把输入框压成半截。
      ".wbmlc-sheet .wbml-search{display:grid;grid-template-columns:1fr;gap:8px;align-items:end}",
      ".wbmlc-sheet .wbml-search .wbml-field{min-width:0}",
      ".wbmlc-sheet .wbml-search .wbml-input{width:100%}",
      ".wbmlc-sheet .wbml-search>.wbml-btn{width:100%;justify-content:center}",
      // 写信壳：宽档两列（编辑器 + 投递记录），其余档单列堆叠。
      ".wbml-compose-layout{display:grid;grid-template-columns:minmax(0,1fr) clamp(240px,26%,320px);gap:12px;align-items:start}",
      ".wbml-compose-side,.wbml-compose-main{display:flex;flex-direction:column;gap:10px;min-width:0}",
      ".wbml-compose-stack{display:flex;flex-direction:column;gap:12px;min-width:0}",
      ".wbmlc-compose .wbmlc-body{display:flex;flex-direction:column;gap:10px;padding:12px}",
      ".wbmlc-foot-actions{flex:1 1 100%;justify-content:flex-end;margin-top:0}",
      ".wbmlc-foot-actions .wbml-btn{flex:0 1 auto;min-width:84px}",
      // 窄档（屏 + 面板栈）：一屏只放一件事，列表与详情靠返回键切换。
      ".wbmlc-screen{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden}",
      // 顶栏永远一行：左侧一个入口（当前文件夹名），右侧两个图标。不折行、不横滑，
      // 放不下的筛选与批量动作一律进面板抽屉，主平面不靠缩小字号硬挤。
      ".wbmlc-folder{flex:1;min-width:0;display:flex;align-items:center;gap:6px;border:0;background:transparent;color:inherit;font:inherit;font-size:13px;padding:0 4px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;cursor:pointer}",
      ".wbmlc-folder svg{flex:none}",
      ".wbmlc-bar{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid var(--wb-line);flex:none;flex-wrap:nowrap;background:var(--wb-surface)}",
      ".wbmlc-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}",
      // 文件夹入口长得像标题而不是 chip：它是本屏的主入口，右侧只挂图标按钮。
      ".wbmlc-folder{flex:1;min-width:0;display:inline-flex;align-items:center;gap:6px;min-height:var(--wb-btn-toolbar,32px);padding:0 8px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--wb-text);font:inherit;font-size:14px;font-weight:600;cursor:pointer;text-align:left}",
      ".wbmlc-folder:hover,.wbmlc-folder:focus-visible{background:var(--wb-surface);border-color:var(--wb-line);outline:0}",
      ".wbmlc-folder .wb-icon-label-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbmlc-icon{flex:none;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;width:var(--wb-btn-icon,32px);height:var(--wb-btn-icon,32px);border:0;border-radius:8px;background:transparent;color:var(--wb-text);cursor:pointer}",
      ".wbmlc-icon:hover,.wbmlc-icon:focus-visible{background:var(--wb-surface)}",
      ".wbmlc-body{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain}",
      ".wbmlc-sheet{padding:10px 12px calc(12px + var(--wb-safe-bottom,0px))}",
      // 左栏在 sheet 里不再占固定宽度，也不再自带边框。
      ".wbmlc-sheet .wbml-rail{display:block;width:auto;flex:none;border:0;padding:0;background:transparent}",
      // 「⋯」抽屉：单列铺满，批量动作与确认/失败报告都在这里，不占主平面。
      ".wbmlc-menu{display:flex;flex-direction:column;gap:10px}",
      ".wbmlc-menu-list{display:flex;flex-direction:column;gap:8px}",
      ".wbmlc-menu .wbml-btn{width:100%;justify-content:flex-start}",
      ".wbmlc-menu-block>.wbml-bulk{border:0;padding:0;background:transparent}",
      // 窄档列表行：一行一封，只有发件人、主题、时间与状态图标；标签、附件、摘要不进行内。
      ".wbml-list-row.wbml-row-slim{display:flex;grid-template-columns:none;grid-template-areas:none;gap:8px;align-items:center;min-height:44px;padding:8px 12px}",
      ".wbml-row-slim .wbml-st{flex:none;justify-self:auto}",
      ".wbml-row-slim .wbml-who{flex:0 1 34%;max-width:34%;min-width:0;font-size:13px}",
      ".wbml-row-slim .wbml-subject{flex:1 1 auto;min-width:0;font-size:13px}",
      ".wbml-row-slim .wbml-time{flex:none}",
      // 屏底动作条：分页与上一封/下一封挂在这里（批量确认已移进 ⋯ 抽屉）；安全区留白只加一次。
      ".wbmlc-foot{flex:none;display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 12px calc(8px + var(--wb-safe-bottom,0px));border-top:1px solid var(--wb-line);background:var(--wb-card)}",
      ".wbmlc-foot .wbml-paging{border-top:0;padding:0;flex:1 1 100%}",
      ".wbmlc-foot .wbml-btn{flex:1 1 84px;justify-content:center}",
      ".wbmlc-foot .wbml-bulk{flex:1 1 100%;border:0;padding:0;background:transparent}",
      // 整屏写信面板：卡片壳在整屏里多余（面板自己就是一张纸），字段拉满高度。
      ".wbml-compose.is-panel{border:0;background:transparent;padding:0;border-radius:0;gap:10px}",
      ".wbml-compose.is-panel .wbml-compose-body{flex:1 1 auto;min-height:8rem}",
      // 收件人/抄送最多铺三行，再多就在框内滚，别把正文挤出屏幕。
      ".wbml-compose-to,.wbml-compose-cc{max-height:7.5rem;overflow:auto}",
      // 屏内只保留 .wbmlc-body 这一层滚动：列表、状态框、pane 都不再自己滚，
      // 否则手机上会出现两层滚动条，滚到尽头还要再滚外层才能翻页。
      ".wbmlc-screen .wbml-state-box{overflow:visible}",
      ".wbmlc-screen .wbml-list{overflow:visible}",
      ".wbmlc-screen .wbml-listpane{max-height:none;border:0;border-radius:0;background:transparent}",
      ".wbmlc-screen .wbml-pane-head{position:static}",
      // 详情屏：正文自己滚（.wbml-read-scroll），屏体不再套第二层滚动容器。
      ".wbmlc-screen.is-detail .wbmlc-body{overflow:hidden;display:flex}",
      ".wbmlc-screen.is-detail .wbml-state-box{flex:1;min-height:0;overflow:hidden}",
      ".wbml-detailpane.is-compact{border:0;border-radius:0;padding:0;height:100%;min-height:0;overflow:hidden;display:flex;flex-direction:column}",
      ".wbml-detailpane.is-compact .wbml-read-scroll{flex:1;min-height:0;overflow:auto}",
      ".wbml-detailpane.is-compact .wbml-read-header{padding:12px}",
      ".wbml-detailpane.is-compact .wbml-tools{position:sticky;top:0;z-index:1;background:var(--wb-card);padding-top:6px;padding-bottom:8px}",
      // 详情动作条横滑：一行放不下时左右滑，不折行把正文挤走；末位的插槽按钮同样在行内。
      ".wbmlc-screen .wbml-tools{flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain}",
      ".wbmlc-screen .wbml-tools>*{flex:none}",
      // 锁定卡是保险箱共享组件生成的，窄档只把外边距收一收，不改它的其它形状。
      ":where([data-wb-lt760]) .wbml-lock-card{margin:12px auto;padding:20px 16px;max-width:100%}",
      // ── 会话列表（窄/紧凑/中三档共用）──
      ".wbml-conv-list{display:flex;flex-direction:column;gap:2px;padding:4px 8px 12px}",
      ".wbml-conv-group{display:flex;flex-direction:column;gap:2px}",
      ".wbml-conv{position:relative;display:flex;align-items:stretch;border-radius:10px;min-height:64px}",
      ".wbml-conv:hover,.wbml-conv:focus-within{background:color-mix(in srgb,var(--wb-fg) 5%,transparent)}",
      ".wbml-conv-main{flex:1;min-width:0;display:flex;align-items:flex-start;gap:10px;padding:10px 36px 10px 10px;background:transparent;border:0;text-align:left;color:inherit;font:inherit;cursor:pointer}",
      ".wbml-avatar{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--wb-accent) 16%,transparent);color:var(--wb-accent);font-weight:650;font-size:14px}",
      ".wbml-conv-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}",
      ".wbml-conv-top{display:flex;align-items:baseline;gap:8px;min-width:0}",
      ".wbml-conv-who{flex:1;min-width:0;font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbml-conv-time{flex:none;font-size:11px;color:var(--wb-muted)}",
      ".wbml-conv .wbml-subject{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal;font-size:13px;line-height:1.35}",
      ".wbml-conv.is-unread .wbml-conv-who,.wbml-conv.is-unread .wbml-subject{font-weight:650}",
      ".wbml-conv-preview{display:none;font-size:12px;color:var(--wb-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbml-conv-source{align-self:flex-start;font-size:10px;color:var(--wb-muted);border:1px solid var(--wb-border);border-radius:999px;padding:0 6px}",
      ".wbml-unread-dot{flex:none;align-self:center;width:8px;height:8px;border-radius:50%;background:var(--wb-accent)}",
      ".wbml-star{flex:none;position:absolute;right:2px;top:50%;transform:translateY(-50%);width:34px;height:34px;display:grid;place-items:center;background:transparent;border:0;color:var(--wb-muted);cursor:pointer;border-radius:8px}",
      ".wbml-star:hover{background:color-mix(in srgb,var(--wb-fg) 8%,transparent)}",
      ".wbml-star.is-on{color:var(--wb-warn)}",
      ".wbml-date-group{position:sticky;top:0;z-index:1;margin:8px 0 2px;padding:4px 6px;font-size:11px;font-weight:600;color:var(--wb-muted);background:var(--wb-surface)}",
      // ── 两列 / 三列壳 ──
      ".wbmlc-split,.wbmlc-split-body{flex:1;min-height:0;display:flex;flex-direction:column}",
      ".wbmlc-split-body{display:grid;grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);gap:0;overflow:hidden}",
      ".wbmlc-listcol{display:flex;flex-direction:column;min-width:0;min-height:0;border-right:1px solid var(--wb-line)}",
      ".wbmlc-detailcol{display:flex;flex-direction:column;min-width:0;min-height:0}",
      ".wbmlc-count{font-size:12px;color:var(--wb-muted);margin-left:auto}",
      ".wbmlc-detail-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:24px;text-align:center;color:var(--wb-muted)}",
      ".wbmlc-detail-empty strong{font-size:15px;color:var(--wb-fg)}",
      ".wbml-layout-mid{display:grid;grid-template-columns:minmax(0,0.8fr) minmax(0,1fr) minmax(0,1.4fr);gap:0;flex:1;min-height:0;border:1px solid var(--wb-border);border-radius:12px;overflow:hidden;background:var(--wb-card)}",
      ".wbml-layout-mid>.wbml-rail{border:0;border-right:1px solid var(--wb-line);border-radius:0;min-height:0;overflow:auto}",
      ".wbml-mid-list,.wbml-mid-detail{min-width:0;min-height:0;display:flex;flex-direction:column}",
      ".wbml-mid-list{border-right:1px solid var(--wb-line)}",
      ".wbml-mid-list .wbml-listpane,.wbml-mid-detail .wbml-detailpane{border:0;border-radius:0;min-height:0;flex:1}",
      // ── 详情屏 ──
      ".wbmlc-detail-scroll{flex:1;min-height:0;overflow:auto;background:var(--wb-card)}",
      ".wbmlc-detail-scroll>.wbml-state-box,.wbmlc-detail-scroll .wbml-detailpane{min-height:100%}",
      ".wbmlc-detail-scroll .wbml-detailpane.is-compact{height:auto;overflow:visible}",
      ".wbmlc-detail-scroll .wbml-detailpane.is-compact .wbml-read-scroll{overflow:visible}",
      ".wbmlc-detail-actions{flex:none;display:flex;gap:8px;padding:8px 12px calc(8px + var(--wb-safe-bottom,0px));border-top:1px solid var(--wb-line);background:var(--wb-card)}",
      ".wbmlc-reply{flex:1;min-height:44px;border-radius:10px;border:1px solid transparent;background:var(--wb-accent);color:var(--wb-accent-fg,var(--wb-card));font:inherit;font-weight:600;cursor:pointer}",
      ".wbmlc-reply.is-quiet{background:transparent;color:var(--wb-fg);border-color:var(--wb-border)}",
      ".wbmlc-detail-sender{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbmlc-bulk-actions{display:flex;gap:4px;margin-left:auto}",
      ".wbmlc-textbtn{min-height:40px;padding:0 8px;border:0;border-radius:8px;background:transparent;color:var(--wb-accent);font:inherit;font-weight:600;cursor:pointer}",
      ".wbmlc-textbtn:hover{background:color-mix(in srgb,var(--wb-accent) 10%,transparent)}",
      ".wbmlc-textbtn.is-danger{color:var(--wb-danger)}",
      ".wbmlc-textbtn[disabled]{color:var(--wb-muted);cursor:not-allowed}",
      // ── 账户窄档 ──
      ".wbmlc-accounts-body{padding:12px;display:flex;flex-direction:column;gap:10px}",
      ".wbml-accounts-list{display:flex;flex-direction:column;gap:10px}",
      ".wbml-card-compact .wbml-card-main{padding:12px}",
      ".wbml-card-default{align-self:flex-start;margin-left:8px;font-size:10px;font-weight:600;color:var(--wb-accent);border:1px solid color-mix(in srgb,var(--wb-accent) 40%,transparent);border-radius:999px;padding:1px 6px;vertical-align:middle}",
      ".wbml-card-compact .wbml-card-actions{flex-wrap:wrap}",
      ".wbml-card-compact .wbml-btn{flex:1 1 84px;justify-content:center}",
      ".wbml-card-disc{margin-top:6px}",
      // ── 写信：收件人 chips、附件折叠、固定发送条 ──
      ".wbmlc-compose-body{display:flex;flex-direction:column;gap:8px;min-height:0}",
      ".wbmlc-compose-body .wbml-compose{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px}",
      ".wbmlc-compose-body .wbml-compose-body{flex:1;min-height:160px;resize:none}",
      ".wbmlc-compose-body .wbml-card.wbml-compose{overflow:auto}",
      ".wbml-chips-field{display:flex;flex-direction:column;gap:4px}",
      ".wbml-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-height:40px;padding:6px 8px;border:1px solid var(--wb-border);border-radius:8px;background:var(--wb-surface)}",
      ".wbml-chips:focus-within{border-color:var(--wb-accent)}",
      ".wbml-chip{display:inline-flex;align-items:center;gap:4px;max-width:100%;padding:3px 6px 3px 8px;border-radius:999px;background:color-mix(in srgb,var(--wb-accent) 14%,transparent);font-size:13px}",
      ".wbml-chip>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbml-chip-x{border:0;background:transparent;color:var(--wb-muted);cursor:pointer;padding:0 2px;font-size:14px;line-height:1}",
      ".wbml-chip-input{flex:1;min-width:8rem;border:0;outline:0;background:transparent;color:var(--wb-fg);font:inherit;font-size:16px;min-height:28px}",
      ".wbml-chip-add{flex:none;width:32px;height:32px;border-radius:8px;border:1px solid var(--wb-border);background:transparent;color:var(--wb-muted);cursor:pointer;font-size:16px}",
      ".wbml-chip-panel{display:flex;flex-direction:column;gap:4px;padding:8px;border:1px solid var(--wb-border);border-radius:10px;background:var(--wb-card);box-shadow:var(--wb-shadow)}",
      ".wbml-chip-option{min-height:40px;text-align:left;border:0;background:transparent;color:var(--wb-fg);font:inherit;padding:6px 8px;border-radius:8px;cursor:pointer}",
      ".wbml-chip-option:hover{background:color-mix(in srgb,var(--wb-fg) 8%,transparent)}",
      ".wbml-attach-fold{margin-top:2px}",
      ".wbmlc-sendbar{position:sticky;bottom:0;z-index:3;background:var(--wb-card);border-top:1px solid var(--wb-border);box-shadow:0 -6px 18px color-mix(in srgb,var(--wb-fg) 8%,transparent)}",
      ".wbml-compose-midgrid{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:16px;align-items:start;min-height:0}",
      ".wbml-compose-midmain{min-width:0;display:flex;flex-direction:column;gap:12px}",
      ".wbml-compose-midlog{min-width:0;display:flex;flex-direction:column;gap:8px;position:sticky;top:0}",
      ".wbmlc-sendbar .wbml-actions{flex-wrap:nowrap;border:0;padding:0;background:transparent;min-width:0}",
      ".wbmlc-sendbar .wbml-actions .wbml-btn{flex:1;min-width:0}",
      ".wbmlc-sendbar .wbml-actions .wbml-muted{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".wbmlc-sendbar .wbml-actions .wbml-btn[data-primary],.wbmlc-sendbar .wbml-actions .wbml-btn.primary{flex:1}"
    ]).concat(SW.styles).concat(NF.styles).concat(require_icon_label2().styles).concat(require_disclosure_styles()).concat(require_panel_host().styles).join("\n");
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

// packages/addons/mail/client/ui/common.cjs
var require_common = __commonJS({
  "packages/addons/mail/client/ui/common.cjs"(exports2, module2) {
    "use strict";
    module2.exports = require_client_common()("wbml");
  }
});

// packages/addons/mail/client/ui/lock-gate.cjs
var require_lock_gate = __commonJS({
  "packages/addons/mail/client/ui/lock-gate.cjs"(exports2, module2) {
    "use strict";
    var Lock2 = require_vault_lock().create({
      prefix: "wbml",
      wrapClass: "wbml-page",
      Icon: require_icons2().ICONS.lock,
      title: { zh: "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\uFF0C\u90AE\u4EF6\u6682\u4E0D\u53EF\u67E5\u770B", en: "The vault is locked" },
      hint: {
        zh: "\u9501\u5B9A\u671F\u95F4\u4E0D\u663E\u793A\u53D1\u4EF6\u4EBA\u3001\u4E3B\u9898\u3001\u6B63\u6587\u4E0E\u9644\u4EF6\u3002\u8BF7\u5148\u5728\u300C\u4FDD\u9669\u7BB1\u300D\u9875\u89E3\u9501\uFF1B\u89E3\u9501\u540E\u672C\u9875\u4F1A\u81EA\u52A8\u6062\u590D\u3002",
        en: "Sender, subject, body and attachments stay hidden while the vault is locked. Unlock it on the Vault page and this page recovers automatically."
      }
    });
    function gate(Inner, h, React, C) {
      return function Guarded(props) {
        var guard = Lock2.use({ React, api: props.api, C });
        if (guard.locked) return h(Lock2.Panel, { h, C, lang: props.lang, error: guard.error });
        return h(Inner, props);
      };
    }
    module2.exports = { lock: Lock2, gate };
  }
});

// packages/addons/mail/client/ui/attachments.cjs
var require_attachments = __commonJS({
  "packages/addons/mail/client/ui/attachments.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    function size(n) {
      return n >= 1048576 ? (n / 1048576).toFixed(1) + " MiB" : n >= 1024 ? Math.ceil(n / 1024) + " KiB" : n + " B";
    }
    function save(file) {
      var binary = atob(file.base64), bytes = Uint8Array.from(binary, function(c) {
        return c.charCodeAt(0);
      });
      if (bytes.length !== file.size) throw new Error("\u9644\u4EF6\u4F20\u8F93\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u8BD5");
      var url = URL.createObjectURL(new Blob([bytes], { type: "application/octet-stream" }));
      var a = document.createElement("a");
      try {
        a.href = url;
        a.download = String(file.filename || "\u9644\u4EF6").split(/[\\/]/).pop().replace(/[\u0000-\u001f\u007f<>:"|?*\u202a-\u202e\u2066-\u2069]/g, "_").replace(/^[. ]+|[. ]+$/g, "") || "\u9644\u4EF6";
        document.body.appendChild(a);
        a.click();
      } finally {
        a.remove();
        setTimeout(function() {
          URL.revokeObjectURL(url);
        }, 3e4);
      }
    }
    module2.exports = function Attachments(props) {
      var h = props.h, items = props.items || [];
      var busy = props.React.useState(""), error = props.React.useState("");
      if (!items.length) return null;
      async function download(item) {
        busy[1](item.id);
        error[1]("");
        try {
          save(await C.call(props.api, "mail.attachmentDownload", { id: item.id }));
        } catch (e) {
          error[1](C.errText(e));
        } finally {
          busy[1]("");
        }
      }
      return h(
        "div",
        { className: "wbml-attach" },
        h("strong", { className: "wbml-attach-title" }, "\u9644\u4EF6\uFF08" + items.length + "\uFF09"),
        h("div", { className: "wbml-attach-list" }, items.map(function(item) {
          return h(
            "div",
            { className: "wbml-row", key: item.id },
            h("span", { title: item.mime }, item.filename + " \xB7 " + (item.section ? "\u4F20\u8F93 " : "") + size(item.size)),
            h(C.Btn, { h, disabled: !!busy[0] || props.localOnly || !item.section, onClick: function() {
              download(item);
            } }, props.localOnly ? "\u4EC5\u9644\u4EF6\u4FE1\u606F" : !item.section ? "\u8BF7\u91CD\u65B0\u4E0B\u8F7D\u6B63\u6587" : busy[0] === item.id ? "\u4E0B\u8F7D\u4E2D\u2026" : "\u4FDD\u5B58\u9644\u4EF6")
          );
        })),
        h(C.Notice, { h, kind: "error", text: error[0] })
      );
    };
  }
});

// packages/addons/mail/client/ui/compose-model.cjs
var require_compose_model = __commonJS({
  "packages/addons/mail/client/ui/compose-model.cjs"(exports2, module2) {
    "use strict";
    var labels = { new: "\u5199\u4FE1", reply: "\u56DE\u590D", replyAll: "\u5168\u90E8\u56DE\u590D", forward: "\u8F6C\u53D1" };
    function addresses(value, strict) {
      const out = [];
      let token = "", quoted = false, angle = false, escaped = false;
      function add() {
        const s = token.trim();
        token = "";
        if (!s) return;
        const hit = /<([^<>]+)>$/.exec(s);
        const addr = (hit ? hit[1] : s).trim();
        if (!/^[^\s<>,;@\x00-\x1f]+@[^\s<>,;@\x00-\x1f]+$/.test(addr)) {
          if (strict) throw new Error("\u90AE\u7BB1\u5730\u5740\u683C\u5F0F\u65E0\u6548\uFF1A" + s);
          return;
        }
        out.push(addr);
      }
      for (const c of String(value || "")) {
        if (!quoted && !angle && /[,，;；\n]/.test(c)) {
          add();
          continue;
        }
        token += c;
        if (escaped) {
          escaped = false;
          continue;
        }
        if (quoted && c === "\\") escaped = true;
        else if (c === '"') quoted = !quoted;
        else if (!quoted && c === "<") angle = true;
        else if (!quoted && c === ">") angle = false;
      }
      add();
      return out;
    }
    function unique(list, seen) {
      return list.filter((a) => {
        const key = a.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
    function initial(mode, m, body, accounts) {
      if (!m) return { key: "new", mode: "new", originId: "", accountId: "", to: "", cc: "", subject: "", text: "" };
      const self = new Set(accounts.map((a) => a.email.toLowerCase()));
      const seen = new Set(self);
      const senders = addresses(m.from);
      const fromSelf = senders.length && senders.every((a) => self.has(a.toLowerCase()));
      const forward = mode === "forward";
      const replyTo = addresses(m.replyTo);
      const primary = fromSelf ? addresses(m.to) : replyTo.length ? replyTo : senders;
      const to = forward ? [] : unique(mode === "replyAll" ? primary.concat(addresses(m.to)) : primary, seen);
      const cc = mode === "replyAll" ? unique(addresses(m.cc), seen) : [];
      const prefix = forward ? "Fwd:" : "Re:";
      const subject = m.subject || "";
      return {
        key: mode + ":" + m.id,
        accountId: m.accountId,
        originId: m.id,
        mode,
        to: to.join(", "),
        cc: cc.join(", "),
        subject: (forward ? /^(fwd?|转发):/i : /^(re|回复):/i).test(subject) ? subject : prefix + " " + subject,
        text: forward ? "\n\n---------- \u8F6C\u53D1\u90AE\u4EF6 ----------\n\u53D1\u4EF6\u4EBA\uFF1A" + m.from + "\n\u6536\u4EF6\u4EBA\uFF1A" + m.to + "\n\u4E3B\u9898\uFF1A" + subject + "\n\n" + body : ""
      };
    }
    module2.exports = { labels, addresses, unique, initial };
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

// packages/addons/mail/client/ui/send-attachments.cjs
var require_send_attachments = __commonJS({
  "packages/addons/mail/client/ui/send-attachments.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var maxBytes = 8 * 1024 * 1024;
    function fits(local, selected) {
      return local.length + selected.length <= 10 && local.concat(selected).reduce((n, file) => n + (Number(file.size) || 0), 0) <= maxBytes;
    }
    function readFile(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reader.onabort = () => reject(new Error("\u65E0\u6CD5\u8BFB\u53D6\u9644\u4EF6\uFF1A" + file.name));
        reader.onload = () => {
          const result = String(reader.result || "");
          const marker = result.indexOf(",");
          if (marker < 0) return reject(new Error("\u65E0\u6CD5\u8BFB\u53D6\u9644\u4EF6\uFF1A" + file.name));
          resolve({ filename: file.name, mime: file.type, secretBase64: result.slice(marker + 1) });
        };
        reader.readAsDataURL(file);
      });
    }
    function useAttachments(R, api, value, original) {
      const [files, setFiles] = R.useState([]), [ids, setIds] = R.useState([]), [error, setError] = R.useState("");
      const origin = value?.mode === "forward" ? value.originId : "";
      const [remote, setRemote] = R.useState({});
      R.useEffect(() => {
        if (!origin || original) return;
        let active = true;
        C.call(api, "mail.messageGet", { id: origin }).then((data) => {
          if (active) setRemote({ data });
        }, (e) => {
          if (active) setRemote({ error: C.errText(e) });
        });
        return () => {
          active = false;
        };
      }, [origin, original, api]);
      const available = origin ? (original || remote.data?.attachments || []).filter((f) => f.section) : [];
      const chosen = available.filter((f) => ids.includes(f.id));
      const limit = "\u9644\u4EF6\u5408\u8BA1\u6700\u591A 10 \u4E2A\u30018 MiB";
      return {
        async read() {
          if (chosen.length !== ids.length) throw new Error("\u9009\u4E2D\u7684\u539F\u9644\u4EF6\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");
          if (!fits(files, chosen)) throw new Error(limit);
          return { uploads: await Promise.all(files.map(readFile)), originalAttachmentIds: ids };
        },
        render(h, busy) {
          return h(
            "section",
            null,
            h(C.Field, { h, label: "\u6DFB\u52A0\u672C\u673A\u9644\u4EF6", hint: limit }, h("input", { type: "file", multiple: true, disabled: busy, onChange: (e) => {
              const next = files.concat(Array.from(e.target.files || []));
              e.target.value = "";
              if (fits(next, chosen)) {
                setFiles(next);
                setError("");
              } else setError(limit);
            } })),
            files.map((file, i) => h("div", { key: i, className: "wbml-actions" }, h("span", null, file.name), h(C.Btn, { h, disabled: busy, "aria-label": "\u79FB\u9664 " + file.name, onClick: () => {
              setFiles(files.filter((_, j) => j !== i));
              setError("");
            } }, "\u79FB\u9664"))),
            origin && available.length ? h("fieldset", { disabled: busy }, h("legend", null, "\u968F\u4FE1\u8F6C\u53D1\u7684\u539F\u9644\u4EF6"), available.map((f) => h("div", { key: f.id }, h("label", null, h("input", { type: "checkbox", checked: ids.includes(f.id), onChange: (e) => {
              if (!e.target.checked) {
                setIds(ids.filter((id) => id !== f.id));
                setError("");
              } else if (fits(files, chosen.concat(f))) {
                setIds(ids.concat(f.id));
                setError("");
              } else setError(limit);
            } }), " " + f.filename)))) : null,
            h(C.Notice, { h, kind: "error", text: error || (origin && remote.error ? "\u65E0\u6CD5\u8BFB\u53D6\u539F\u4FE1\u9644\u4EF6\uFF1A" + remote.error : "") })
          );
        }
      };
    }
    module2.exports = useAttachments;
  }
});

// packages/addons/mail/client/ui/delivery-log.cjs
var require_delivery_log = __commonJS({
  "packages/addons/mail/client/ui/delivery-log.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var labels = { sending: "\u6B63\u5728\u53D1\u9001", accepted: "\u670D\u52A1\u5668\u5DF2\u63A5\u6536\uFF0C\u5C1A\u672A\u7559\u6863", archived: "\u5DF2\u53D1\u9001\u5E76\u7559\u6863", rejected: "\u670D\u52A1\u5668\u660E\u786E\u62D2\u6536", not_sent: "\u672A\u63D0\u4EA4\u5230\u670D\u52A1\u5668", unknown: "\u6295\u9012\u7ED3\u679C\u672A\u77E5\uFF0C\u8BF7\u6838\u5BF9\u90AE\u7BB1\uFF0C\u52FF\u91CD\u53D1" };
    function DeliveryLog({ h, React: R, api, refreshKey, open }) {
      const rows = C.useLoad(R, api, "mail.deliveryList", {}, [refreshKey]);
      const [busy, setBusy] = R.useState(""), [error, setError] = R.useState("");
      async function archive(id) {
        setBusy(id);
        setError("");
        try {
          await C.call(api, "mail.deliveryArchive", { id });
          rows.refresh();
        } catch (e) {
          setError(C.errText(e));
        } finally {
          setBusy("");
        }
      }
      return h(
        "details",
        { className: "wbml-card", open: open || void 0 },
        h("summary", null, "\u6295\u9012\u8BB0\u5F55"),
        h(C.Notice, { h, kind: "error", text: error || rows.error }),
        rows.loading ? h("p", { role: "status" }, "\u8BFB\u53D6\u4E2D\u2026") : rows.data?.items.length === 0 ? h("p", null, "\u6CA1\u6709\u5F85\u5904\u7406\u7684\u6295\u9012\u8BB0\u5F55") : null,
        (rows.data?.items || []).map((r) => h(
          "div",
          { key: r.id, className: "wbml-actions" },
          h("span", null, (r.subject || "(\u65E0\u4E3B\u9898)") + " \xB7 " + (labels[r.status] || r.status)),
          h("small", null, r.messageId),
          r.status === "accepted" ? h(C.Btn, { h, disabled: !!busy, onClick: () => archive(r.id) }, "\u8865\u8BB0\u672C\u5730\u5DF2\u53D1\u9001") : null
        ))
      );
    }
    module2.exports = { DeliveryLog, labels };
  }
});

// packages/addons/mail/client/views/shell/compose-parts.cjs
var require_compose_parts = __commonJS({
  "packages/addons/mail/client/views/shell/compose-parts.cjs"(exports2, module2) {
    "use strict";
    var DS = require_dropdown_select();
    var Disclosure = require_disclosure().createDisclosure(require("react")).Disclosure;
    var C = require_common();
    var M = require_compose_model();
    var useAttachments = require_send_attachments();
    var DL = require_delivery_log();
    var DeliveryLog = DL.DeliveryLog;
    var labels = DL.labels;
    function createFooterStore() {
      return require_reply_tools().createFooterStore();
    }
    var writes = /* @__PURE__ */ new Map();
    function queued(key, operation) {
      var prev = writes.get(key) || Promise.resolve();
      var next = prev.catch(function() {
      }).then(operation);
      writes.set(key, next);
      next.finally(function() {
        if (writes.get(key) === next) writes.delete(key);
      }).catch(function() {
      });
      return next;
    }
    function AddressChips(p) {
      var h = p.h;
      var R = p.React;
      var value = String(p.value || "");
      var list = M.addresses(value, false);
      var openS = R.useState(false), open = openS[0], setOpen = openS[1];
      var qS = R.useState(""), q = qS[0], setQ = qS[1];
      var draftS = R.useState(""), draft = draftS[0], setDraft = draftS[1];
      function commit(text) {
        var add = M.addresses(text, false).filter(function(x) {
          return list.indexOf(x) < 0;
        });
        if (!add.length) {
          setDraft("");
          return;
        }
        p.onChange(list.concat(add).join(", "));
        setDraft("");
      }
      function drop(index) {
        p.onChange(list.filter(function(_, i) {
          return i !== index;
        }).join(", "));
      }
      var options = (p.accounts || []).filter(function(a) {
        var text = (a.name || "") + " " + (a.email || "");
        return !q || text.toLowerCase().indexOf(q.toLowerCase()) >= 0;
      });
      return h(
        "div",
        { className: "wbml-chips-field" },
        h("span", { className: "wbml-label" }, p.label),
        h(
          "div",
          { className: "wbml-chips" + (list.length ? "" : " is-empty") },
          list.map(function(addr, i) {
            return h(
              "span",
              { className: "wbml-chip", key: addr + i },
              h("span", null, addr),
              h("button", {
                type: "button",
                className: "wbml-chip-x",
                "aria-label": "\u79FB\u9664 " + addr,
                disabled: p.disabled,
                onClick: function() {
                  drop(i);
                }
              }, "\xD7")
            );
          }),
          h("input", {
            className: "wbml-chip-input",
            value: draft,
            placeholder: list.length ? "" : "\u59D3\u540D\u6216\u90AE\u7BB1\uFF0C\u56DE\u8F66\u6DFB\u52A0",
            disabled: p.disabled,
            onChange: function(e) {
              var v = e.target.value;
              if (/[,;]$/.test(v)) commit(v);
              else setDraft(v);
            },
            onKeyDown: function(e) {
              if (e.key === "Enter" && draft.trim()) {
                e.preventDefault();
                commit(draft);
              } else if (e.key === "Backspace" && !draft && list.length) drop(list.length - 1);
              else if (e.key === "Escape") setOpen(false);
            },
            onBlur: function() {
              if (draft.trim()) commit(draft);
            }
          }),
          h("button", {
            type: "button",
            className: "wbml-chip-add",
            "aria-label": "\u4ECE\u8D26\u6237\u5730\u5740\u9009\u62E9",
            disabled: p.disabled,
            onClick: function() {
              setOpen(!open);
            }
          }, "\uFF0B")
        ),
        open ? h(
          "div",
          { className: "wbml-chip-panel", role: "group", "aria-label": "\u9009\u62E9\u6536\u4EF6\u4EBA" },
          h("input", {
            className: "wbml-input",
            placeholder: "\u641C\u7D22\u8D26\u6237\u6216\u90AE\u7BB1",
            value: q,
            onChange: function(e) {
              setQ(e.target.value);
            },
            autoFocus: true
          }),
          options.length ? options.map(function(a) {
            return h("button", {
              type: "button",
              key: a.id,
              className: "wbml-chip-option",
              onClick: function() {
                commit(a.email);
                setOpen(false);
                setQ("");
              }
            }, (a.name || a.email) + " <" + a.email + ">");
          }) : h("span", { className: "wbml-muted" }, "\u6CA1\u6709\u5339\u914D\u7684\u8D26\u6237\u5730\u5740")
        ) : null
      );
    }
    function Editor(p) {
      var h = p.h;
      var R = p.React;
      var api = p.api;
      var key = p.draftKey;
      var accounts = p.accounts;
      var footerStore = p.footerStore || null;
      var valuePair = R.useState(p.initial || null), value = valuePair[0], setValue = valuePair[1];
      var noticePair = R.useState(""), notice = noticePair[0], setNotice = noticePair[1];
      var busyPair = R.useState(false), busy = busyPair[0], setBusy = busyPair[1];
      var statusPair = R.useState(""), status = statusPair[0], setStatus = statusPair[1];
      var attachments = useAttachments(R, api, value, p.originalAttachments);
      var latest = R.useRef(null), pending = R.useRef(null), timer = R.useRef(null);
      var revision = R.useRef(0), locked = R.useRef(false), alive = R.useRef(false);
      function flush() {
        clearTimeout(timer.current);
        var draft = pending.current;
        if (!draft) return writes.get(key) || Promise.resolve();
        pending.current = null;
        var rev = revision.current;
        return queued(key, function() {
          return C.call(api, "mail.draftSave", draft);
        }).then(function() {
          if (alive.current && revision.current === rev) setStatus("\u8349\u7A3F\u5DF2\u4FDD\u5B58");
        }, function(e) {
          if (revision.current === rev) {
            pending.current = draft;
            if (alive.current) setStatus("\u8349\u7A3F\u672A\u4FDD\u5B58\uFF1A" + C.errText(e));
          }
          throw e;
        });
      }
      R.useEffect(function() {
        var current = true;
        alive.current = true;
        (writes.get(key) || Promise.resolve()).catch(function() {
        }).then(function() {
          return C.call(api, "mail.draftGet", { key });
        }).then(function(r) {
          if (!current) return;
          latest.current = r.draft || p.initial;
          setValue(latest.current);
          if (!latest.current) setNotice("\u8349\u7A3F\u5DF2\u4E0D\u5B58\u5728");
        }).catch(function(e) {
          if (current) setNotice("\u8349\u7A3F\u8BFB\u53D6\u5931\u8D25\uFF1A" + C.errText(e));
        });
        var onHide = function() {
          flush().catch(function() {
          });
        };
        if (typeof window !== "undefined") window.addEventListener("pagehide", onHide);
        return function() {
          current = false;
          alive.current = false;
          if (typeof window !== "undefined") window.removeEventListener("pagehide", onHide);
          onHide();
        };
      }, [key]);
      function change(field2, v) {
        if (locked.current) return;
        var next = Object.assign({}, latest.current);
        next[field2] = v;
        latest.current = next;
        pending.current = next;
        revision.current++;
        setValue(next);
        setStatus("\u6B63\u5728\u4FDD\u5B58\u8349\u7A3F\u2026");
        clearTimeout(timer.current);
        timer.current = setTimeout(function() {
          flush().catch(function() {
          });
        }, 350);
      }
      function send() {
        if (locked.current) return Promise.resolve();
        var terminal = false;
        locked.current = true;
        setBusy(true);
        setNotice("");
        return (async function() {
          var d = latest.current;
          var seen = /* @__PURE__ */ new Set();
          var to = M.unique(M.addresses(d.to, true), seen), cc = M.unique(M.addresses(d.cc, true), seen);
          if (!d.accountId || !to.length) throw new Error("\u8BF7\u9009\u62E9\u8D26\u6237\u5E76\u586B\u5199\u6536\u4EF6\u4EBA");
          await flush();
          var files = await attachments.read();
          var r;
          try {
            r = await C.call(api, "mail.composeSend", {
              accountId: d.accountId,
              to,
              cc,
              subject: d.subject,
              text: d.text,
              mode: d.mode,
              originId: d.originId,
              ...files
            });
          } catch (e) {
            throw new Error(C.errText(e) + "\uFF1B\u672A\u53D6\u5F97\u6295\u9012\u7ED3\u679C\u65F6\u8BF7\u5148\u6838\u5BF9\u6295\u9012\u8BB0\u5F55");
          }
          p.onDelivery?.();
          if (!r.sent && r.status !== "unknown") throw new Error((labels[r.status] || "\u53D1\u9001\u5931\u8D25") + "\uFF1A" + (r.reason || ""));
          terminal = true;
          await queued(key, function() {
            return C.call(api, "mail.draftDelete", { key });
          });
          p.onSent(labels[r.status]);
        })().catch(function(e) {
          if (alive.current) setNotice((terminal ? "\u672C\u6B21\u6295\u9012\u8BF7\u52FF\u91CD\u53D1\uFF0C\u4F46\u672A\u80FD\u6E05\u7406\u8349\u7A3F\uFF1A" : "") + C.errText(e));
        }).finally(function() {
          if (!terminal) {
            locked.current = false;
            if (alive.current) setBusy(false);
          }
        });
      }
      R.useEffect(function() {
        if (!footerStore) return;
        footerStore.publish({
          busy,
          status,
          send: function() {
            send();
          },
          save: function() {
            flush().catch(function() {
            });
          }
        });
      }, [busy, status, footerStore]);
      var fieldName = function(name) {
        return name === "to" ? " wbml-compose-to" : name === "cc" ? " wbml-compose-cc" : name === "text" ? " wbml-compose-body" : "";
      };
      var field = function(name, label, area) {
        return h(C.Field, { h, label }, h(area ? "textarea" : "input", {
          className: "wbml-input" + fieldName(name),
          value: value[name],
          rows: area ? 8 : void 0,
          disabled: busy,
          onChange: function(e) {
            change(name, e.target.value);
          }
        }));
      };
      if (!value) return h("p", { role: "status" }, notice || "\u6B63\u5728\u8BFB\u53D6\u8349\u7A3F\u2026");
      return h(
        "div",
        { className: "wbml-card wbml-compose" + (p.hideActions ? " is-panel" : "") },
        // 屏式壳的顶栏已经有模式标题，卡片里不再重复一遍。
        p.hideActions ? null : h("strong", null, M.labels[value.mode]),
        h(C.Field, { h, label: "\u53D1\u4EF6\u8D26\u6237" }, h(DS.Select, {
          className: "wbml-input",
          value: value.accountId,
          disabled: busy || value.mode !== "new",
          onChange: function(e) {
            change("accountId", e.target.value);
          }
        }, h("option", { value: "" }, "\u8BF7\u9009\u62E9"), accounts.map(function(a) {
          return h("option", { key: a.id, value: a.id }, a.name + " <" + a.email + ">");
        }))),
        h(AddressChips, {
          h,
          React: R,
          label: "\u6536\u4EF6\u4EBA",
          value: value.to,
          accounts,
          disabled: busy,
          onChange: function(v) {
            change("to", v);
          }
        }),
        field("cc", "\u6284\u9001"),
        field("subject", "\u4E3B\u9898"),
        field("text", "\u6B63\u6587", true),
        h(
          Disclosure,
          { className: "wbml-attach-fold", title: "\u9644\u4EF6" },
          attachments.render(h, busy)
        ),
        h(C.Notice, { h, kind: "error", text: notice }),
        p.hideActions ? null : h(
          "div",
          { className: "wbml-actions" },
          h(C.Btn, { h, kind: "primary", disabled: busy, onClick: function() {
            send();
          } }, busy ? "\u5904\u7406\u4E2D\u2026" : "\u53D1\u9001"),
          h(C.Btn, { h, disabled: busy || !pending.current, onClick: function() {
            flush().catch(function() {
            });
          } }, "\u4FDD\u5B58\u8349\u7A3F"),
          h("span", { role: "status" }, status)
        )
      );
    }
    function useCompose(p) {
      var h = p.h;
      var R = p.React;
      var api = p.api;
      var accounts = C.useLoad(R, api, "mail.accountList", {}, []);
      var drafts = C.useLoad(R, api, "mail.draftList", {}, []);
      var revPair = R.useState(0), deliveryRev = revPair[0], refreshDelivery = revPair[1];
      var keyPair = R.useState("new"), key = keyPair[0], setKey = keyPair[1];
      var resetPair = R.useState(0), reset = resetPair[0], setReset = resetPair[1];
      var msgPair = R.useState(""), message = msgPair[0], setMessage = msgPair[1];
      var rows = accounts.data && accounts.data.items || [];
      var draftItems = drafts.data && drafts.data.items || [];
      return {
        h,
        React: R,
        api,
        p,
        accounts,
        drafts,
        rows,
        draftItems,
        deliveryRev,
        refreshDelivery,
        key,
        setKey,
        reset,
        setReset,
        message,
        setMessage,
        // 发送成功后回到「新邮件草稿」并让编辑器重挂一次（key 里带 reset 计数）。
        onSent: function(outcome) {
          setMessage(outcome);
          setKey("new");
          setReset(reset + 1);
          drafts.refresh();
        }
      };
    }
    function draftPicker(c) {
      var h = c.h;
      var drafts = c.drafts;
      return h(C.Field, { h, label: "\u672C\u5730\u8349\u7A3F" }, h(DS.Select, {
        className: "wbml-input",
        value: c.key,
        onChange: function(e) {
          c.setKey(e.target.value);
          c.setMessage("");
        }
      }, h("option", { value: "new" }, "\u65B0\u90AE\u4EF6\u8349\u7A3F"), c.draftItems.filter(function(d) {
        return d.key !== "new";
      }).map(function(d) {
        return h(
          "option",
          { key: d.key, value: d.key },
          M.labels[d.mode] + " \xB7 " + (d.subject || "(\u65E0\u4E3B\u9898)")
        );
      })));
    }
    function editorNode(c, extra) {
      return c.h(Editor, Object.assign({
        h: c.h,
        React: c.React,
        api: c.api,
        key: c.key + ":" + c.reset,
        draftKey: c.key,
        initial: c.key === "new" ? M.initial() : null,
        accounts: c.rows,
        onDelivery: function() {
          c.refreshDelivery(function(n) {
            return n + 1;
          });
        },
        onSent: c.onSent
      }, extra));
    }
    function logNode(c, refreshKey, extra) {
      return c.h(DeliveryLog, Object.assign({ h: c.h, React: c.React, api: c.api, refreshKey: refreshKey === void 0 ? c.deliveryRev : refreshKey }, extra || {}));
    }
    function errorNotice(c) {
      return c.h(C.Notice, { h: c.h, kind: "error", text: c.accounts.error || c.drafts.error });
    }
    function statusNotice(c) {
      return c.h(C.Notice, { h: c.h, kind: "ok", text: c.message });
    }
    function FooterBar(p) {
      var h = p.h;
      var state = p.React.useSyncExternalStore(p.store.subscribe, p.store.get);
      return h(
        "div",
        { className: "wbml-actions wbmlc-foot-actions" },
        h("span", { className: "wbml-muted", role: "status" }, state.status || ""),
        h(C.Btn, { h, disabled: state.busy, onClick: state.save }, "\u4FDD\u5B58\u8349\u7A3F"),
        h(C.Btn, { h, kind: "primary", disabled: state.busy, onClick: state.send }, state.busy ? "\u5904\u7406\u4E2D\u2026" : "\u53D1\u9001")
      );
    }
    function composeFooter(c, store) {
      return c.h(FooterBar, { h: c.h, React: c.React, store });
    }
    module2.exports = {
      Editor,
      useCompose,
      draftPicker,
      editorNode,
      logNode,
      errorNotice,
      statusNotice,
      composeFooter,
      createFooterStore
    };
  }
});

// packages/addons/mail/client/views/compose.cjs
var require_compose = __commonJS({
  "packages/addons/mail/client/views/compose.cjs"(exports2, module2) {
    "use strict";
    var CP = require_compose_parts();
    module2.exports = function ComposeWide(props) {
      var c = CP.useCompose(props);
      var h = c.h;
      return h(
        "div",
        { className: "wbml-shell wbml-shell-compose wbml-shell-compose-wide wbml-page", "data-wb-layout": "wide" },
        h("h2", null, "\u5199\u4FE1"),
        CP.statusNotice(c),
        CP.errorNotice(c),
        h(
          "div",
          { className: "wbml-compose-layout" },
          h("div", { className: "wbml-compose-main" }, CP.draftPicker(c), CP.editorNode(c)),
          h("div", { className: "wbml-compose-side" }, CP.logNode(c))
        )
      );
    };
    module2.exports.Editor = CP.Editor;
  }
});

// packages/addons/mail/client/ui/reply-tools.cjs
var require_reply_tools = __commonJS({
  "packages/addons/mail/client/ui/reply-tools.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var M = require_compose_model();
    var Editor = require_compose().Editor;
    var iconLabel = require_icon_label2();
    var GLYPHS2 = require_icons2().ICONS;
    var icons = { reply: GLYPHS2.reply, replyAll: GLYPHS2["reply-all"], forward: GLYPHS2.forward };
    function createFooterStore() {
      let value = { busy: false, status: "", send: () => {
      }, save: () => {
      } };
      const listeners = /* @__PURE__ */ new Set();
      return {
        get: () => value,
        subscribe: (fn) => {
          listeners.add(fn);
          return () => {
            listeners.delete(fn);
          };
        },
        publish: (next) => {
          value = Object.assign({}, value, next);
          listeners.forEach((fn) => fn());
        }
      };
    }
    function ComposeFooter(p) {
      const { h, React: R, store } = p;
      const state = R.useSyncExternalStore(store.subscribe, store.get);
      return h(
        "div",
        { className: "wbml-compose-foot" },
        h("span", { className: "wbml-muted", role: "status" }, state.status || ""),
        h(C.Btn, { h, disabled: state.busy, onClick: state.save }, "\u4FDD\u5B58\u8349\u7A3F"),
        h(C.Btn, { h, kind: "primary", disabled: state.busy, onClick: state.send }, state.busy ? "\u5904\u7406\u4E2D\u2026" : "\u53D1\u9001")
      );
    }
    module2.exports = function ReplyTools(p) {
      const { React: R, h, api, message: m, panels } = p;
      const accounts = C.useLoad(R, api, "mail.accountList", {}, []);
      const [mode, setMode] = R.useState(""), [sent, setSent] = R.useState("");
      const rows = accounts.data && accounts.data.items || [];
      const owner = rows.some((a) => a.id === m.accountId);
      const initial = mode && M.initial(mode, m, p.body || "", rows);
      function start(v) {
        setSent("");
        if (!panels) {
          setMode(v);
          return;
        }
        const draft = M.initial(v, m, p.body || "", rows);
        const store = createFooterStore();
        panels.push({
          id: "mail-compose-" + v,
          kind: "full",
          title: M.labels[v],
          render: () => h(Editor, Object.assign({}, p, {
            key: draft.key,
            draftKey: draft.key,
            initial: draft,
            accounts: rows,
            footerStore: store,
            hideActions: true,
            onSent: (outcome) => {
              setSent(outcome);
              panels.pop();
            }
          })),
          footer: () => h(ComposeFooter, { h, React: R, store })
        });
      }
      return h(
        "section",
        null,
        h(
          "div",
          { className: "wbml-actions" },
          Object.keys(icons).map((v) => h(
            C.Btn,
            { key: v, h, disabled: !owner || v === "forward" && !p.bodyReady, onClick: () => start(v) },
            iconLabel(h, icons[v], M.labels[v])
          )),
          mode ? h(C.Btn, { h, onClick: () => setMode("") }, "\u6536\u8D77\u8349\u7A3F") : null
        ),
        h(C.Notice, { h, kind: "error", text: accounts.error }),
        h(C.Notice, { h, kind: "ok", text: sent }),
        initial ? h(Editor, Object.assign({}, p, {
          key: initial.key,
          draftKey: initial.key,
          initial,
          accounts: rows,
          onSent: (outcome) => {
            setMode("");
            setSent(outcome);
          }
        })) : null
      );
    };
    module2.exports.createFooterStore = createFooterStore;
    module2.exports.ComposeFooter = ComposeFooter;
  }
});

// packages/addons/mail/client/ui/mail-html.cjs
var require_mail_html = __commonJS({
  "packages/addons/mail/client/ui/mail-html.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var SKIP_CONTENT = ["script", "iframe", "object", "applet", "svg", "math", "template", "noscript", "canvas", "audio", "video", "form", "select", "textarea", "button"];
    var SKIP_VOID = ["input", "embed", "keygen"];
    var VOID_DROP = ["link", "meta", "base", "frame", "frameset", "area", "source", "track", "col", "colgroup"];
    var VOID_KEEP = ["br", "hr", "img", "wbr"];
    var PLACEHOLDER = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    var MAX_INLINE_BYTES = 8 * 1024 * 1024;
    var TOKEN = /<!--[\s\S]*?-->|<![^>]*>|<\?[^>]*\?>|<\/?([a-zA-Z][a-zA-Z0-9]*)((?:[^>"']|"[^"]*"|'[^']*')*?)\/?>/g;
    var ATTR = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
    function attrValue(m) {
      return m[3] != null ? m[3] : m[4] != null ? m[4] : m[5] != null ? m[5] : "";
    }
    function isHttp(url) {
      return /^\s*(?:https?|\/\/)/i.test(url);
    }
    function safeUrl(url, kind) {
      var v = String(url || "").replace(/[\u0000-\u001f\u007f]/g, "").trim();
      if (!v) return "";
      if (/^javascript:/i.test(v) || /^data:/i.test(v) && !/^data:image\//i.test(v) && kind !== "href") return "";
      if (/^(?:https?:|mailto:)/i.test(v)) return v;
      if (/^cid:/i.test(v)) return v;
      if (/^data:image\//i.test(v)) return v;
      if (/^\.{0,2}\//.test(v) || /^#/.test(v)) return "";
      return "";
    }
    function cssSafe(css, allowRemote) {
      var out = String(css || "").replace(/expression\s*\(/gi, "").replace(/behavior\s*:/gi, "").replace(/url\s*\(\s*['"]?\s*(?:javascript|vbscript|data:text\/html)[^)]*\)/gi, "none");
      if (!allowRemote) out = out.replace(/url\s*\(\s*['"]?(?:https?:)?\/\/[^)]*\)/gi, "none");
      return out;
    }
    function matchBrace(css, open) {
      var depth = 0, quote = "", i;
      for (i = open; i < css.length; i += 1) {
        var ch = css[i];
        if (quote) {
          if (ch === "\\") i += 1;
          else if (ch === quote) quote = "";
          continue;
        }
        if (ch === "/" && css[i + 1] === "*") {
          var end = css.indexOf("*/", i + 2);
          i = end < 0 ? css.length : end + 1;
          continue;
        }
        if (ch === '"' || ch === "'") {
          quote = ch;
          continue;
        }
        if (ch === "{") depth += 1;
        else if (ch === "}") {
          depth -= 1;
          if (!depth) return i;
        }
      }
      return -1;
    }
    function rewriteScheme(css, scheme) {
      var out = "", rest = String(css || ""), re = /@media\s*([^{]*prefers-color-scheme[^{]*)\{/gi, m;
      re.lastIndex = 0;
      while (m = re.exec(rest)) {
        var open = re.lastIndex - 1, close = matchBrace(rest, open);
        if (close < 0) break;
        var query = m[1].toLowerCase(), body = rest.slice(open + 1, close);
        var wants = query.indexOf("dark") >= 0 && query.indexOf("light") < 0 ? "dark" : query.indexOf("light") >= 0 && query.indexOf("dark") < 0 ? "light" : "";
        var keep = wants ? wants === scheme : true;
        out += rest.slice(0, m.index) + (keep ? rewriteScheme(body, scheme) : "");
        rest = rest.slice(close + 1);
        re.lastIndex = 0;
      }
      return out + rest;
    }
    function cleanStyleBlocks(html, allowRemote, scheme) {
      return String(html).replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, function(all, open, body, close) {
        var css = body.replace(/@import[^;]*;?/gi, "");
        if (scheme) css = rewriteScheme(css, scheme);
        return open + cssSafe(css, allowRemote) + close;
      });
    }
    function sanitize(html, opts) {
      var allowRemote = !!(opts && opts.allowRemote);
      var src = cleanStyleBlocks(String(html == null ? "" : html), allowRemote, opts && opts.scheme);
      var out = [], remoteCount = 0, cidIds = [], last = 0, m, skipUntil = null;
      TOKEN.lastIndex = 0;
      while (m = TOKEN.exec(src)) {
        if (!skipUntil) out.push(src.slice(last, m.index));
        last = m.index + m[0].length;
        if (m[0].slice(0, 4) === "<!--" || m[0].slice(0, 2) === "<!") continue;
        var name = String(m[1] || "").toLowerCase(), closing = m[0].charAt(1) === "/", attrs = m[2] || "";
        if (!name) continue;
        if (skipUntil) {
          if (closing && name === skipUntil) skipUntil = null;
          continue;
        }
        if (!closing && SKIP_VOID.indexOf(name) >= 0) continue;
        if (!closing && SKIP_CONTENT.indexOf(name) >= 0) {
          skipUntil = /\/>$/.test(m[0]) ? null : name;
          continue;
        }
        if (VOID_DROP.indexOf(name) >= 0) continue;
        if (closing) {
          out.push("</" + name + ">");
          continue;
        }
        var keep = [];
        ATTR.lastIndex = 0;
        var a;
        while (a = ATTR.exec(attrs)) {
          var attr = a[1].toLowerCase(), value = attrValue(a);
          if (!attr || attr.slice(0, 2) === "on") continue;
          if (attr === "srcset") continue;
          if (attr === "style") {
            value = cssSafe(value, allowRemote);
            if (value) keep.push('style="' + escapeAttr(value) + '"');
            continue;
          }
          if (attr === "href") {
            value = safeUrl(value, "href");
            if (!value) continue;
            keep.push('href="' + escapeAttr(value) + '"');
            continue;
          }
          if (attr === "src") {
            if (/^cid:/i.test(value)) {
              var cid = value.slice(4).replace(/^<|>$/g, "").toLowerCase();
              if (cid && cidIds.indexOf(cid) < 0) cidIds.push(cid);
              keep.push('src="cid:' + escapeAttr(cid) + '"');
              continue;
            }
            value = safeUrl(value, "src");
            if (!value) continue;
            if (isHttp(value)) {
              remoteCount++;
              if (!allowRemote) value = PLACEHOLDER;
            }
            keep.push('src="' + escapeAttr(value) + '"');
            continue;
          }
          if (attr === "background" || attr === "poster" || attr === "data") continue;
          if (attr === "class" || attr === "id" || attr === "width" || attr === "height" || attr === "alt" || attr === "title" || attr === "colspan" || attr === "rowspan" || attr === "align" || attr === "valign" || attr === "dir" || attr === "lang" || attr === "border" || attr === "cellpadding" || attr === "cellspacing" || attr === "bgcolor") {
            keep.push(attr + '="' + escapeAttr(value) + '"');
          }
        }
        var tagName = name === "a" ? 'a target="_blank" rel="noopener noreferrer nofollow"' : name;
        var tail = VOID_KEEP.indexOf(name) >= 0 ? " />" : ">";
        out.push("<" + tagName + (keep.length ? " " + keep.join(" ") : "") + tail);
      }
      out.push(src.slice(last));
      return { html: out.join(""), remoteCount, cidIds };
    }
    function escapeAttr(v) {
      return String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    function replaceCid(html, cidMap) {
      return String(html || "").replace(/(src\s*=\s*["'])cid:([^"']*)(["'])/gi, function(all, open, cid, close) {
        var key = String(cid).toLowerCase(), url = cidMap && cidMap[key];
        return open + (url || PLACEHOLDER) + close;
      });
    }
    function parseColor(value) {
      var v = String(value || "").trim().toLowerCase();
      var m = /^#([0-9a-f]{3})$/.exec(v);
      if (m) return [0, 1, 2].map(function(i) {
        return parseInt(m[1][i] + m[1][i], 16);
      });
      m = /^#([0-9a-f]{6})$/.exec(v);
      if (m) return [0, 1, 2].map(function(i) {
        return parseInt(m[1].slice(i * 2, i * 2 + 2), 16);
      });
      m = /^rgba?\(([^)]*)\)$/.exec(v);
      if (m) {
        var parts = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
        if (parts.length >= 3 && parts.every(function(n) {
          return isFinite(n);
        })) return parts.slice(0, 3).map(function(n) {
          return Math.max(0, Math.min(255, Math.round(n)));
        });
      }
      return null;
    }
    function luminance(rgb) {
      if (!rgb) return 0.5;
      var channel = function(n) {
        var c = n / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
    }
    function luminanceOf(color) {
      return luminance(parseColor(color));
    }
    var PAPER = { light: { paper: "white", ink: "#1f2328" }, dark: { paper: "#16181d", ink: "#e6e8ec" } };
    function inkFor(color) {
      return luminanceOf(color) < 0.5 ? PAPER.dark.ink : PAPER.light.ink;
    }
    function detectPaper(html, theme) {
      var source = String(html == null ? "" : html), re = /<(html|body|table|div)\b([^>]*)>/gi, m;
      while (m = re.exec(source)) {
        var attrs = m[2] || "";
        var raw = (/bgcolor\s*=\s*["']?([^"'\s>]+)/i.exec(attrs) || []).pop() || (/background-color\s*:\s*([^;"'}]+)/i.exec(attrs) || []).pop() || (/(?:^|[;"'\s])background\s*:\s*([^;"'}]+)/i.exec(attrs) || []).pop();
        var rgb = raw ? parseColor(raw) : null;
        if (!rgb) continue;
        var l = luminance(rgb);
        if (l >= 0.55) return { kind: "light", paper: PAPER.light.paper, ink: PAPER.light.ink };
        if (l <= 0.28) return { kind: "dark", paper: PAPER.dark.paper, ink: PAPER.dark.ink };
      }
      return { kind: "unknown", paper: theme && theme.paper || PAPER.light.paper, ink: theme && theme.ink || PAPER.light.ink };
    }
    function themeVars() {
      if (typeof document === "undefined" || !document.documentElement) return {};
      var cs = typeof getComputedStyle === "function" ? getComputedStyle(document.documentElement) : null;
      var root = document.querySelector ? document.querySelector(".wb-root") : null;
      var rs = root && typeof getComputedStyle === "function" ? getComputedStyle(root) : null;
      var pick = function(name, fallback) {
        var v = cs && cs.getPropertyValue(name) || rs && rs.getPropertyValue(name) || "";
        return String(v).trim() || fallback;
      };
      return {
        paper: pick("--wb-surface", "white"),
        line: pick("--wb-line", "#e5e7eb"),
        link: pick("--wb-accent", "#0a66c2"),
        ink: rs && String(rs.color || "").trim() || cs && String(cs.color || "").trim() || "#1f2328"
      };
    }
    function buildDoc(html, opts) {
      var allowRemote = !!(opts && opts.allowRemote), theme = opts && opts.theme || {};
      var csp = "default-src 'none'; img-src data:" + (allowRemote ? " https: http:" : "") + "; style-src 'unsafe-inline'; font-src data:; media-src 'none'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'";
      var source = String(html || "");
      var scheme = opts && opts.scheme || (luminanceOf(theme.paper) < 0.5 ? "dark" : "light");
      var mode = (opts && opts.mode) === "app" ? "app" : "original";
      var detected = detectPaper(source, theme);
      var follow = mode === "app" || detected.kind === "unknown";
      var paper = follow ? theme.paper || PAPER.light.paper : detected.paper;
      var ink = follow ? inkFor(paper) : detected.ink;
      var link = theme.link || "#0a66c2", line = follow ? theme.line || "#e5e7eb" : "rgba(0,0,0,.12)";
      var tone = luminanceOf(paper) < 0.5 ? "dark" : "light";
      return '<!doctype html><html class="wbml-' + scheme + '"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + csp + '"><style>html{color-scheme:' + tone + '}html,body{margin:0;padding:0}body{padding:2px;font:13px/1.65 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;color:' + ink + ";background:" + paper + ";overflow-x:hidden;word-break:break-word;overflow-wrap:anywhere}img{max-width:100%;height:auto}a{color:" + link + "}table{max-width:100%;border-collapse:collapse}td,th{vertical-align:top}pre{white-space:pre-wrap;overflow-wrap:anywhere}blockquote{margin:0 0 0 12px;padding-left:10px;border-left:2px solid " + line + ";color:inherit}</style></head><body>" + source + "</body></html>";
    }
    var modeByMail = {};
    function initialMode(props) {
      var key = String(props.mailId || "");
      if (modeByMail[key]) return modeByMail[key];
      return props.mailTheme === "app" ? "app" : "original";
    }
    module2.exports = function MailHtml(props) {
      var h = props.h, React = props.React, api = props.api;
      var allowDefault = props.remoteDefault !== false;
      var expanded = React.useState(allowDefault);
      var images = React.useState({});
      var frame = React.useRef(null);
      var theme = React.useMemo(themeVars, []);
      var scheme = luminanceOf(theme.paper) < 0.5 ? "dark" : "light";
      var mode = React.useState(function() {
        return initialMode(props);
      });
      var wide = React.useState(false);
      var meta = React.useMemo(function() {
        return sanitize(props.html, { allowRemote: expanded[0], scheme });
      }, [props.html, expanded[0], scheme]);
      var byCid = React.useMemo(function() {
        var map = {};
        (props.attachments || []).forEach(function(a) {
          if (a && a.contentId) map[String(a.contentId).toLowerCase()] = a;
          else if (a && a.content_id) map[String(a.content_id).toLowerCase()] = a;
        });
        return map;
      }, [props.attachments]);
      var hasRemote = React.useMemo(function() {
        return sanitize(props.html, { allowRemote: true, scheme }).remoteCount;
      }, [props.html, scheme]);
      React.useEffect(function() {
        if (!api) return;
        var alive = true, want = [];
        meta.cidIds.forEach(function(cid) {
          var item = byCid[cid];
          if (!item || images[0][cid] || want.some(function(w) {
            return w.cid === cid;
          })) return;
          if (item.size > MAX_INLINE_BYTES) return;
          want.push({ cid, item });
        });
        if (!want.length) return;
        want.forEach(function(w) {
          C.call(api, "mail.attachmentDownload", { id: w.item.id }).then(function(file) {
            if (!alive || !file || !file.base64) return;
            var url = "data:" + String(file.mime || w.item.mime || "image/png") + ";base64," + file.base64;
            images[1](function(prev) {
              var next = Object.assign({}, prev);
              next[w.cid] = url;
              return next;
            });
          }).catch(function() {
          });
        });
        return function() {
          alive = false;
        };
      }, [meta.cidIds, byCid, api]);
      var doc = React.useMemo(function() {
        return buildDoc(replaceCid(meta.html, images[0]), { allowRemote: expanded[0], theme, scheme, mode: mode[0] });
      }, [meta.html, images[0], expanded[0], theme, scheme, mode[0]]);
      function toggleMode() {
        var next = mode[0] === "app" ? "original" : "app";
        modeByMail[String(props.mailId || "")] = next;
        mode[1](next);
      }
      function measure() {
        var f = frame.current;
        if (!f) return;
        try {
          var d = f.contentDocument;
          if (!d) return;
          var height = Math.max(d.documentElement ? d.documentElement.scrollHeight : 0, d.body ? d.body.scrollHeight : 0);
          f.style.height = Math.max(height + 2, 72) + "px";
        } catch (e) {
        }
      }
      React.useEffect(measure, [doc]);
      return h(
        "div",
        { className: "wbml-htmwrap" },
        h(
          "div",
          { className: "wbml-htmlbar" },
          h("span", { className: "wbml-muted" }, expanded[0] ? hasRemote ? "\u5DF2\u52A0\u8F7D\u8FDC\u7A0B\u56FE\u7247\uFF0C\u5185\u5BB9\u7531\u53D1\u4EF6\u65B9\u670D\u52A1\u5668\u63D0\u4F9B\u3002" : "\u5DF2\u6309\u539F\u4FE1\u6392\u7248\u663E\u793A\uFF0C\u56FE\u7247\u6765\u81EA\u672C\u5730\u9644\u4EF6\u3002" : "\u6B64\u90AE\u4EF6\u542B " + hasRemote + " \u4E2A\u8FDC\u7A0B\u56FE\u7247\uFF0C\u5DF2\u6309\u8BBE\u7F6E\u62E6\u622A\u3002"),
          h(C.Btn, { h, onClick: toggleMode }, mode[0] === "app" ? "\u6309\u539F\u4FE1\u914D\u8272" : "\u8DDF\u968F\u754C\u9762\u4E3B\u9898"),
          h(C.Btn, { h, onClick: function() {
            wide[1](!wide[0]);
          }, "aria-pressed": wide[0] ? "true" : "false" }, wide[0] ? "\u9002\u5E94\u5BBD\u5EA6" : "\u539F\u4FE1\u5BBD\u5EA6"),
          hasRemote ? h(C.Btn, { h, onClick: function() {
            expanded[1](!expanded[0]);
          } }, expanded[0] ? "\u672C\u6B21\u4E0D\u52A0\u8F7D" : "\u663E\u793A\u56FE\u7247") : null
        ),
        // 纸面与界面主题不同色时，外面这层 --wb-card 内边距把白块/暗块与边框隔开，避免贴边。
        h(
          "div",
          { className: "wbml-htmlpad" + (wide[0] ? " is-wide" : "") },
          h("iframe", {
            ref: frame,
            className: "wbml-htmlframe",
            title: props.title || "\u90AE\u4EF6\u6B63\u6587",
            sandbox: "allow-same-origin allow-popups allow-popups-to-escape-sandbox",
            referrerPolicy: "no-referrer",
            srcDoc: doc,
            onLoad: measure
          })
        )
      );
    };
    module2.exports.sanitize = sanitize;
    module2.exports.detectPaper = detectPaper;
    module2.exports.rewriteScheme = rewriteScheme;
    module2.exports.buildDoc = buildDoc;
    module2.exports.replaceCid = replaceCid;
    module2.exports.PLACEHOLDER = PLACEHOLDER;
  }
});

// packages/addons/mail/client/views/message-rows.cjs
var require_message_rows = __commonJS({
  "packages/addons/mail/client/views/message-rows.cjs"(exports2, module2) {
    "use strict";
    var GLYPHS2 = require_icons2().ICONS;
    var Paperclip2 = GLYPHS2["paperclip"];
    var MailNew = GLYPHS2["mail"];
    var MailSeen = GLYPHS2["mail-open"];
    module2.exports = function messageRows(h, items, options) {
      const { current, showSource, lang, attachmentUpdates, open, sender, senderDetail, isUnread } = options;
      const locale = lang === "en" ? "en-GB" : "zh-CN";
      const dayFormat = new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric" });
      const timeFormat = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
      const today = options.now ?? /* @__PURE__ */ new Date(), yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      const todayKey = dayFormat.format(today), yesterdayKey = dayFormat.format(yesterday);
      const rows = [];
      let lastDay;
      for (const m of items) {
        const date = new Date(m.dateAt);
        const valid = !!m.dateAt && Number.isFinite(date.getTime());
        const day = valid ? dayFormat.format(date) : "\u672A\u77E5\u65E5\u671F";
        const isToday = day === todayKey, isYesterday = day === yesterdayKey;
        const yesterdayLabel = lang === "en" ? "Yesterday" : "\u6628\u5929";
        if (day !== lastDay) {
          const label = isToday ? lang === "en" ? "Today" : "\u4ECA\u5929" : isYesterday ? yesterdayLabel : day;
          rows.push(h("h3", { key: "day:" + m.id, className: "wbml-date-group", title: day }, label));
          lastDay = day;
        }
        let shortDate = "\u2014";
        if (isToday || isYesterday) shortDate = (isYesterday ? yesterdayLabel + " " : "") + timeFormat.format(date);
        else if (valid) {
          const prefix = date.getFullYear() === today.getFullYear() ? "" : date.getFullYear() + "/";
          shortDate = prefix + (date.getMonth() + 1) + "/" + date.getDate();
        }
        const active = current?.id === m.id;
        const unread = isUnread(m);
        const statusText = unread ? lang === "en" ? "Unread" : "\u672A\u8BFB" : lang === "en" ? "Read" : "\u5DF2\u8BFB";
        const { hasAttachment, attachmentName } = attachmentUpdates.get(m.id) ?? m;
        const statusNode = h(
          "span",
          { className: "wbml-st", role: "img", "aria-label": statusText, title: statusText },
          h(unread ? MailNew : MailSeen, { size: 14, "aria-hidden": true })
        );
        const timeNode = h("time", { className: "wbml-time", title: valid ? date.toLocaleString(locale) : day, dateTime: valid ? date.toISOString() : void 0 }, shortDate);
        const row = options.narrow ? h(
          "button",
          {
            type: "button",
            key: m.id,
            "data-mail-id": m.id,
            "aria-current": active || void 0,
            title: senderDetail(m) + " \xB7 " + (m.subject || "(\u65E0\u4E3B\u9898)"),
            className: "wbml-list-row wbml-row-slim" + (active ? " on" : "") + (unread ? " unread" : " read"),
            onClick: () => open(m)
          },
          statusNode,
          h("span", { className: "wbml-who" }, h("span", { className: "wbml-sender", title: senderDetail(m) }, sender(m))),
          h("span", { className: "wbml-subject" }, m.subject || "(\u65E0\u4E3B\u9898)"),
          timeNode
        ) : h(
          "button",
          {
            type: "button",
            key: m.id,
            "data-mail-id": m.id,
            "aria-current": active || void 0,
            title: senderDetail(m) + " \xB7 " + (m.subject || "(\u65E0\u4E3B\u9898)"),
            className: "wbml-list-row" + (active ? " on" : "") + (unread ? " unread" : " read"),
            onClick: () => open(m)
          },
          statusNode,
          h("span", { className: "wbml-who" }, h("span", { className: "wbml-sender", title: senderDetail(m) }, sender(m)), showSource && m.accountName ? h("span", { className: "wbml-source", title: m.accountName }, m.accountName) : null),
          h("span", { className: "wbml-line" }, h("span", { className: "wbml-subject" }, m.subject || "(\u65E0\u4E3B\u9898)"), h("span", { className: "wbml-snippet" }, m.preview)),
          hasAttachment === true ? h(
            "span",
            { className: "wbml-attachment", title: attachmentName || "\u6709\u9644\u4EF6", role: "img", "aria-label": attachmentName ? "\u9644\u4EF6\uFF1A" + attachmentName : "\u6709\u9644\u4EF6" },
            h(Paperclip2, { size: 14, "aria-hidden": true }),
            attachmentName ? h("span", { className: "wbml-attachment-name" }, attachmentName) : null
          ) : null,
          timeNode
        );
        rows.push(options.wrapRow ? options.wrapRow(m, row) : row);
      }
      return rows;
    };
  }
});

// packages/addons/mail/client/ui/reader-styles.cjs
var require_reader_styles = __commonJS({
  "packages/addons/mail/client/ui/reader-styles.cjs"(exports2, module2) {
    "use strict";
    module2.exports = `
.wbml-htmwrap{display:grid;gap:8px;margin:10px 0}
.wbml-htmlbar{display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:12px}
.wbml-htmlbar .wbml-muted{flex:1 1 220px;min-width:0}
.wbml-htmlpad{padding:12px;border:1px solid var(--wb-line);border-radius:12px;background:var(--wb-card)}
.wbml-htmlframe{display:block;width:100%;min-height:120px;border:0;border-radius:8px;background:var(--wb-card)}
.wbml-htmlpad.is-wide{overflow-x:auto;overscroll-behavior-x:contain}
.wbml-htmlpad.is-wide .wbml-htmlframe{min-width:720px}
.wbml-shell-narrow .wbml-htmlpad{padding:8px;border-radius:8px}
.wbml-shell-narrow .wbml-htmlframe{border-radius:6px}
.wbml-read-bar{display:flex;flex:none;align-items:center;flex-wrap:wrap;gap:6px;padding:8px 12px;border-bottom:1px solid var(--wb-line)}
.wbml-read-bar .wbml-reader-nav{margin-inline-start:auto}
.wbml-read-scroll{min-height:0;overflow:auto;overscroll-behavior:contain}
.wbml-read-header{padding:14px;display:grid;gap:6px;overflow-wrap:anywhere;font-size:13px}
.wbml-read-header h3{font-size:1.2rem;line-height:1.45;margin:0 0 4px}
.wbml-read-sender{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px}
.wbml-read-sender span,.wbml-read-stamp{color:var(--wb-muted)}
.wbml-read-header summary{cursor:pointer;color:var(--wb-accent);width:fit-content}
.wbml-read-header summary:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px}
.wbml-read-header details>div{padding-block:3px}
`;
  }
});

// packages/addons/mail/client/views/detail-pane.cjs
var require_detail_pane = __commonJS({
  "packages/addons/mail/client/views/detail-pane.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var C = require_common();
    var Disclosure = require_disclosure().createDisclosure(React).Disclosure;
    var styles = require_reader_styles();
    module2.exports = function detailPane(h, options, tools, content) {
      const { current, compact, back, toggle, previous, next, expanded, accountLabel, time, expandable } = options;
      const subject = current.subject || "(\u65E0\u4E3B\u9898)";
      const sender = current.fromName || current.from || "\u672A\u77E5\u53D1\u4EF6\u4EBA";
      const action = (label, onClick) => h(C.Btn, { h, onClick, disabled: !onClick }, label);
      return h(
        "section",
        {
          className: "wbml-pane wbml-detailpane" + (expanded ? " is-expanded" : "") + (compact ? " is-compact" : ""),
          "aria-label": "\u90AE\u4EF6\u8BE6\u60C5"
        },
        h("style", null, styles),
        // 窄档不渲染这条阅读导航：返回在屏顶栏、上一封/下一封在屏底动作条，
        // 这里再放一份只会把正文往下压一行，还多出两个重复的可聚焦按钮。
        compact ? null : h(
          "nav",
          { className: "wbml-read-bar", "aria-label": "\u9605\u8BFB\u5BFC\u822A" },
          action("\u8FD4\u56DE\u5217\u8868", back),
          // 只有「列表与详情同屏」的壳才需要展开阅读；屏式壳与详情独占主列的壳传 expandable:false。
          expandable === false ? null : h("button", { className: "wbml-btn wbml-expand", type: "button", onClick: toggle, "aria-pressed": expanded }, expanded ? "\u6536\u8D77\u9605\u8BFB" : "\u5C55\u5F00\u9605\u8BFB"),
          h("div", { className: "wbml-reader-nav" }, action("\u4E0A\u4E00\u5C01", previous), action("\u4E0B\u4E00\u5C01", next))
        ),
        h(
          "div",
          { className: "wbml-read-scroll", key: current.id },
          h(
            "header",
            { className: "wbml-read-header" },
            h("h3", null, subject),
            h(
              "div",
              { className: "wbml-read-sender" },
              h("strong", null, sender),
              current.from && current.from !== sender ? h("span", null, "<" + current.from + ">") : null
            ),
            h("div", null, "\u6536\u4EF6\u8D26\u6237\uFF1A" + accountLabel),
            h("div", { className: "wbml-read-stamp" }, time, current.mailbox ? " \xB7 " + current.mailbox : ""),
            current.to && !current.cc && current.to.length <= 64 && !/[,;\n]/.test(current.to.replace(/"(?:\\.|[^"\\])*"/g, "")) ? h("div", null, "\u6536\u4EF6\u4EBA\uFF1A" + current.to) : current.to || current.cc ? h(
              Disclosure,
              { title: current.cc ? "\u6536\u4EF6\u4EBA\u548C\u6284\u9001" : "\u6536\u4EF6\u4EBA" },
              current.to ? h("div", null, "\u6536\u4EF6\u4EBA\uFF1A" + current.to) : null,
              current.cc ? h("div", null, "\u6284\u9001\uFF1A" + current.cc) : null
            ) : null
          ),
          tools,
          content
        )
      );
    };
  }
});

// packages/addons/mail/client/views/detail-tools.cjs
var require_detail_tools = __commonJS({
  "packages/addons/mail/client/views/detail-tools.cjs"(exports2, module2) {
    "use strict";
    var DS = require_dropdown_select();
    module2.exports = function detailTools(o) {
      var h = o.h;
      var button = o.button;
      var current = o.current;
      var unread = o.unread;
      return h(
        "div",
        { className: "wbml-tools" },
        button(
          unread ? "\u6807\u4E3A\u5DF2\u8BFB" : "\u6807\u4E3A\u672A\u8BFB",
          function() {
            o.mutate("mail.messageMarkRead", { id: current.id, read: unread }, false, o.selected);
          },
          o.busy,
          void 0,
          unread ? o.MailOpen : o.Mail
        ),
        h(
          DS.Select,
          {
            "aria-label": "\u76EE\u6807\u6587\u4EF6\u5939",
            className: "wbml-input",
            value: o.target,
            onChange: function(e) {
              o.setTarget(e.target.value);
            }
          },
          h("option", { value: "" }, "\u9009\u62E9\u76EE\u6807\u6587\u4EF6\u5939"),
          o.folders.filter(function(f) {
            return !f.localOnly && f.account_id === current.accountId && f.name !== current.mailbox;
          }).map(function(f) {
            return h("option", { key: f.id, value: f.name }, f.name);
          })
        ),
        button(
          "\u79FB\u52A8",
          function() {
            o.mutate("mail.messageMove", { id: current.id, mailbox: o.target }, true, o.selected);
          },
          o.busy || !o.target,
          void 0,
          o.Move
        ),
        button(
          "\u79FB\u5165\u5E9F\u7EB8\u7BD3",
          function() {
            o.mutate("mail.messageDelete", { id: current.id }, true, o.selected);
          },
          o.busy,
          void 0,
          o.Trash
        ),
        // 跨插件插槽：别的插件（目前是任务）把按钮挂到邮件详情动作条上。
        // 没装贡献方时落点自己渲染 null，不占位。
        h(o.Slot, {
          slot: "item.actions",
          ownerId: "wb-addon-mail",
          lang: o.lang,
          item: {
            kind: "mail.message",
            id: String(current.id),
            title: String(current.subject || ""),
            subtitle: o.senderDetail(current)
          }
        })
      );
    };
  }
});

// packages/addons/mail/client/views/reader-context.cjs
var require_reader_context = __commonJS({
  "packages/addons/mail/client/views/reader-context.cjs"(exports2, module2) {
    "use strict";
    function neighbor(order, live, id, step) {
      const start = order.indexOf(id);
      if (start < 0) return null;
      const byId = new Map(live.map((m) => [m.id, m]));
      for (let i = start + step; i >= 0 && i < order.length; i += step) {
        if (byId.has(order[i])) return byId.get(order[i]);
      }
      return null;
    }
    function capture(pane, items, id) {
      const box = pane?.querySelector(".wbml-state-box"), list = pane?.querySelector(".wbml-list");
      const host = pane?.closest(".wb-immersive-main");
      return { order: items.map((m) => m.id), id, box: box?.scrollTop || 0, list: list?.scrollTop || 0, host: host?.scrollTop || 0 };
    }
    function restore(pane, saved) {
      if (!pane) return;
      const row = Array.from(pane.querySelectorAll("[data-mail-id]")).find((el) => el.dataset.mailId === String(saved.id));
      (row || pane).focus({ preventScroll: true });
      for (const [node, top] of [[pane.querySelector(".wbml-state-box"), saved.box], [pane.querySelector(".wbml-list"), saved.list], [pane.closest(".wb-immersive-main"), saved.host]]) {
        if (node) node.scrollTop = top;
      }
    }
    function accountLabel(accounts, m) {
      const a = accounts.find((it) => it.id === m.accountId);
      if (!a) return m.accountName || "\u672A\u77E5\u8D26\u6237";
      return a.name && a.email && a.name !== a.email ? a.name + " <" + a.email + ">" : a.email || a.name || "\u672A\u77E5\u8D26\u6237";
    }
    module2.exports = { neighbor, capture, restore, accountLabel };
  }
});

// packages/addons/mail/client/views/folder-shortcuts.cjs
var require_folder_shortcuts = __commonJS({
  "packages/addons/mail/client/views/folder-shortcuts.cjs"(exports2, module2) {
    "use strict";
    var roleLabels = { inbox: "\u6536\u4EF6\u7BB1", drafts: "\u8349\u7A3F\u7BB1", sent: "\u5DF2\u53D1\u9001", trash: "\u5E9F\u7EB8\u7BD3" };
    module2.exports = function FolderShortcuts({ h, folders, accountId, selected, onChange }) {
      const entries = [];
      for (const role of Object.keys(roleLabels)) {
        const boxes = folders.filter((box) => box.account_id === accountId && box.name && (box.role === role || role === "sent" && box.localOnly && box.name === "Sent"));
        for (const box of boxes) {
          let label = roleLabels[role];
          if (boxes.length > 1) label += " \xB7 " + box.name;
          if (box.localOnly) label += "\uFF08\u4EC5\u672C\u5730\uFF09";
          const active = box.name === selected;
          entries.push(h("button", {
            type: "button",
            key: box.name,
            title: box.name,
            className: "wbml-btn" + (active ? " primary" : ""),
            "aria-current": active ? "page" : void 0,
            onClick: () => {
              if (!active) onChange(box.name);
            }
          }, label));
        }
      }
      return entries.length ? h("nav", { className: "wbml-body-tools", "aria-label": "\u5E38\u7528\u6587\u4EF6\u5939" }, entries) : null;
    };
  }
});

// packages/addons/mail/client/views/mail-rail.cjs
var require_mail_rail = __commonJS({
  "packages/addons/mail/client/views/mail-rail.cjs"(exports2, module2) {
    "use strict";
    var DS = require_dropdown_select();
    module2.exports = function MailRail(c) {
      var h = c.h;
      var C = c.C;
      var ML = c.ML;
      var iconLabel = c.iconLabel;
      var SW = c.SW;
      var button = c.button;
      var accountId = c.accountId;
      var accs = c.accs;
      var canSync = c.canSync;
      var unified = c.unified;
      var reset = c.reset;
      var folders = c.folders;
      var folder = c.folder;
      var changeFolder = c.changeFolder;
      var names = c.names;
      var busy = c.busy;
      var sync = c.sync;
      var canRemote = c.canRemote;
      var remote = c.remote;
      var localOnly = c.localOnly;
      var search = c.search;
      var q = c.q;
      var unseen = c.unseen;
      var clearServer = c.clearServer;
      var close = c.close;
      var searchServer = c.searchServer;
      var server = c.server;
      var Folder2 = c.Folder;
      var Download2 = c.Download;
      var Search2 = c.Search;
      var onApplied = c.onApplied;
      var focusSearch = !!c.focusSearch;
      function applied() {
        if (onApplied) onApplied();
      }
      function pickFolder(value) {
        changeFolder(value);
        applied();
      }
      return h(
        "aside",
        { className: "wbml-rail" },
        h(
          "div",
          { className: "wbml-rail-card" },
          h(
            C.Field,
            { h, label: "\u6536\u4EF6\u8D26\u6237" },
            h(
              DS.Select,
              {
                className: "wbml-input",
                value: accountId[0],
                onChange: function(e) {
                  accountId[1](e.target.value);
                  applied();
                }
              },
              h("option", { value: "" }, "\u5168\u90E8\u8D26\u6237"),
              accs.map(function(a) {
                return h("option", { key: a.id, value: a.id }, a.name);
              })
            )
          ),
          !canSync && h(C.Field, { h, label: "\u90AE\u4EF6\u8303\u56F4" }, h(DS.Select, {
            className: "wbml-input",
            value: unified[0] ? "inbox" : "all",
            onChange: function(e) {
              unified[1](e.target.value === "inbox");
              reset();
              applied();
            }
          }, h("option", { value: "inbox" }, "\u7EDF\u4E00\u6536\u4EF6\u7BB1"), h("option", { value: "all" }, "\u5168\u90E8\u90AE\u4EF6"))),
          canSync && h(require_folder_shortcuts(), {
            h,
            folders,
            accountId: accountId[0],
            selected: folder[0],
            onChange: pickFolder
          }),
          canSync && h(
            C.Field,
            { h, label: iconLabel(h, Folder2, "\u6587\u4EF6\u5939") },
            h(
              DS.Select,
              {
                className: "wbml-input",
                value: folder[0],
                disabled: !canSync,
                onChange: function(e) {
                  pickFolder(e.target.value);
                }
              },
              !canSync ? h("option", { value: "" }, "\u5168\u90E8\u6587\u4EF6\u5939") : null,
              names.map(function(n) {
                return h("option", { key: n, value: n }, n);
              })
            )
          ),
          h(
            "div",
            { className: "wbml-body-tools" },
            button(
              "\u66F4\u65B0\u6587\u4EF6\u5939",
              function() {
                sync(false, true);
              },
              !canSync || busy[0],
              void 0,
              Folder2
            ),
            button(
              "\u540C\u6B65\u6700\u65B0\u90AE\u4EF6",
              function() {
                sync(false, false);
              },
              !canRemote || busy[0],
              "primary",
              Download2
            )
          ),
          canRemote && remote[0] ? button(
            remote[0].nextBeforeUid ? "\u4ECE\u670D\u52A1\u5668\u52A0\u8F7D\u66F4\u65E9\u90AE\u4EF6" : "\u5DF2\u5230\u670D\u52A1\u5668\u6700\u65E9\u90AE\u4EF6",
            function() {
              sync(true, false);
            },
            !remote[0].nextBeforeUid || busy[0]
          ) : null,
          localOnly ? h("small", { className: "wbml-muted" }, "\u6B64\u6587\u4EF6\u5939\u4EC5\u4FDD\u7559\u672C\u5730\u526F\u672C") : !canSync ? h("small", { className: "wbml-muted" }, "\u9009\u62E9\u5177\u4F53\u8D26\u6237\u540E\u53EF\u540C\u6B65") : null,
          h(
            "form",
            {
              className: "wbml-search",
              onSubmit: function(e) {
                e.preventDefault();
                q[1](search[0].trim());
                reset();
                applied();
              }
            },
            h(
              C.Field,
              { h, label: "\u641C\u7D22\u672C\u5730\u526F\u672C", hint: "\u4EC5\u5339\u914D\u5DF2\u4E0B\u8F7D\u4FE1\u5934\u7684\u4E3B\u9898\u548C\u53D1\u4EF6\u5730\u5740" },
              h("input", {
                className: "wbml-input",
                type: "search",
                "data-autofocus": focusSearch ? "" : void 0,
                value: search[0],
                onChange: function(e) {
                  clearServer();
                  close();
                  search[1](e.target.value);
                }
              })
            ),
            h(C.Btn, { h, type: "submit" }, iconLabel(h, Search2, "\u641C\u7D22", { short: true })),
            h(C.Btn, { h, title: "\u5728\u670D\u52A1\u5668\u641C\u7D22", "aria-label": "\u5728\u670D\u52A1\u5668\u641C\u7D22", disabled: !canRemote || !folder[0] || !search[0].trim() || !!server[0]?.loading, onClick: searchServer }, ML.label("server", "\u5728\u670D\u52A1\u5668\u641C\u7D22")),
            server[0] && h(C.Btn, { h, title: "\u8FD4\u56DE\u672C\u5730\u5217\u8868", "aria-label": "\u8FD4\u56DE\u672C\u5730\u5217\u8868", onClick: function() {
              clearServer();
              close();
            } }, ML.label("arrow-left", "\u8FD4\u56DE", { short: true }))
          ),
          h(SW.Switch, {
            h,
            checked: unseen[0],
            label: "\u672A\u8BFB",
            onChange: function(next) {
              unseen[1](next);
              reset();
              applied();
            }
          })
        )
      );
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

// packages/addons/mail/client/views/prefs.cjs
var require_prefs = __commonJS({
  "packages/addons/mail/client/views/prefs.cjs"(exports2, module2) {
    "use strict";
    var configClient = require_config_client();
    var PREFS = { "images.remote": true, "display.html": true, "read.autoSeen": true, "list.pageSize": 20, "display.mailTheme": "original" };
    function clampPageSize(value) {
      var n = Math.round(Number(value));
      if (!Number.isFinite(n)) n = PREFS["list.pageSize"];
      return Math.min(Math.max(n, 10), 50);
    }
    function usePrefs(React, api) {
      var cfg = configClient.useConfig(api, "wb-addon-mail", PREFS, React);
      var prefs = Object.assign({}, PREFS, cfg.values || {});
      prefs.pageSize = clampPageSize(prefs["list.pageSize"]);
      return prefs;
    }
    function readBody(prefs, data, current) {
      var html = prefs["display.html"] === false ? "" : data.html || current.html || "";
      var all = data.attachments || current.attachments || [];
      return { html, files: all.filter(function(a) {
        return !a.inline;
      }), hasText: !!(data.body || current.body) };
    }
    module2.exports = { PREFS, clampPageSize, usePrefs, readBody };
  }
});

// packages/addons/mail/client/views/shell/state.cjs
var require_state = __commonJS({
  "packages/addons/mail/client/views/shell/state.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var PS = require_panel_host();
    var Reader = require_reader_context();
    var prefsApi = require_prefs();
    var POSITION_KEY = "wbml.pos";
    var POSITION_MAX_AGE = 3600 * 1e3;
    function positionStorage() {
      if (typeof window === "undefined") return null;
      try {
        return window.sessionStorage || null;
      } catch (e) {
        return null;
      }
    }
    function readPosition() {
      var store = positionStorage();
      if (!store) return null;
      try {
        var value = JSON.parse(store.getItem(POSITION_KEY) || "null");
        if (!value || typeof value !== "object") return null;
        if (!value.at || Date.now() - Number(value.at) > POSITION_MAX_AGE) return null;
        return value;
      } catch (e) {
        return null;
      }
    }
    function writePosition(value) {
      var store = positionStorage();
      if (!store) return;
      try {
        store.setItem(POSITION_KEY, JSON.stringify(Object.assign({}, value, { at: Date.now() })));
      } catch (e) {
      }
    }
    function isUnread(m) {
      return !/\\Seen/.test(String(m.flags || ""));
    }
    function sender(m) {
      return m.fromName || m.from || "\u672A\u77E5\u53D1\u4EF6\u4EBA";
    }
    function senderDetail(m) {
      return m.from && m.fromName && m.from !== m.fromName ? m.fromName + " <" + m.from + ">" : sender(m);
    }
    function emit(st) {
      var listeners = st.listeners.slice();
      for (var i = 0; i < listeners.length; i++) {
        try {
          listeners[i](st);
        } catch (e) {
        }
      }
    }
    function subscribe(st, fn) {
      st.listeners.push(fn);
      return function() {
        var i = st.listeners.indexOf(fn);
        if (i >= 0) st.listeners.splice(i, 1);
      };
    }
    function accountsOf(st) {
      return st.accountsQ && st.accountsQ.data && st.accountsQ.data.items || [];
    }
    function foldersOf(st) {
      return st.boxesQ && st.boxesQ.data && st.boxesQ.data.items || [];
    }
    function resultOf(st) {
      return st.server || st.listQ || { loading: true, data: null, error: "" };
    }
    function itemsOf(st) {
      var result = resultOf(st);
      var raw = result.data && result.data.items || [];
      return raw.filter(function(m) {
        return !st.hidden[m.id];
      });
    }
    function currentOf(st) {
      return st.message;
    }
    function createStore(api) {
      var saved = readPosition() || {};
      var st = {
        api,
        // —— 渲染上下文（每次渲染由 useMessages 写回）——
        lang: "zh",
        Slot: null,
        viewParams: {},
        prefs: prefsApi.PREFS,
        pageSize: 20,
        accountsQ: null,
        boxesQ: null,
        listQ: null,
        // —— 筛选与位置 ——
        accountId: saved.accountId || "",
        folder: saved.folder || (saved.accountId ? "INBOX" : ""),
        unified: true,
        search: saved.q || "",
        q: saved.q || "",
        unseen: !!saved.unseen,
        tokens: [],
        server: null,
        // —— 阅读 ——
        selId: "",
        message: null,
        bodyState: {},
        target: "",
        expanded: false,
        busy: false,
        remote: null,
        notice: null,
        hidden: {},
        selecting: false,
        attachmentUpdates: /* @__PURE__ */ new Map(),
        upgraded: /* @__PURE__ */ new Set(),
        // —— 换壳时要接着用的东西 ——
        listScroll: Number(saved.listScroll) || 0,
        restoreSelId: saved.selId || "",
        restoredSel: false,
        deepDone: "",
        pane: null,
        listBody: null,
        reading: null,
        returning: null,
        panels: PS.createStore(),
        // —— 竞态守卫 ——
        generation: 0,
        selected: 0,
        busyRef: false,
        listeners: [],
        actions: null
      };
      function report(e) {
        st.notice = { kind: "error", text: C.errText(e) };
      }
      function refreshList() {
        if (st.listQ) st.listQ.refetch();
      }
      function refreshBoxes() {
        if (st.boxesQ) st.boxesQ.refetch();
      }
      function closeReader() {
        st.expanded = false;
        st.reading = null;
        st.returning = null;
        st.selected++;
        st.selId = "";
        st.message = null;
        st.target = "";
        st.bodyState = {};
      }
      function back() {
        var savedReading = st.reading;
        closeReader();
        st.returning = savedReading;
        emit(st);
      }
      function reset() {
        st.server = null;
        closeReader();
        st.tokens = [];
        st.message = null;
        emit(st);
      }
      function changeFolder(value) {
        st.generation++;
        st.busyRef = false;
        st.busy = false;
        st.remote = null;
        st.folder = value;
        reset();
      }
      function setAccount(value) {
        st.accountId = value;
        st.folder = value ? "INBOX" : "";
        st.remote = null;
        reset();
      }
      function open(m, continuing) {
        if (st.selecting || st.busy) return;
        if (!continuing || !st.reading) st.reading = Reader.capture(st.pane, itemsOf(st), m.id);
        st.returning = null;
        st.target = "";
        var rev = ++st.selected;
        st.selId = m.id;
        st.message = m;
        st.bodyState = { loading: true };
        if (!continuing) st.expanded = false;
        emit(st);
        C.call(st.api, "mail.messageGet", { id: m.id }).then(function(d) {
          if (rev !== st.selected) return;
          st.message = Object.assign({}, m, d);
          emit(st);
          loadBody(st.message, false, rev);
          if (st.prefs["read.autoSeen"] !== false && isUnread(d) && d.uid > 0) {
            mutate("mail.messageMarkRead", { id: d.id, read: true }, false, rev);
          }
        }).catch(function(e) {
          if (rev !== st.selected) return;
          st.bodyState = { error: C.errText(e) };
          emit(st);
        });
      }
      function loadBody(m, force, rev) {
        st.bodyState = { loading: true };
        emit(st);
        C.call(st.api, "mail.messageBody", { id: m.id, force: !!force }).then(function(r) {
          if (rev !== st.selected) return;
          if (!r || r.ok === false) throw new Error(r && r.message || "\u6B63\u6587\u4E0B\u8F7D\u5931\u8D25");
          if (Array.isArray(r.attachments)) {
            st.attachmentUpdates.set(m.id, {
              hasAttachment: r.attachments.length > 0,
              attachmentName: r.attachments[0] ? r.attachments[0].filename || "" : ""
            });
          }
          st.bodyState = { data: r };
          emit(st);
          if (!force && r && r.htmlStale && !st.upgraded.has(m.id)) {
            st.upgraded.add(m.id);
            loadBody(m, true, rev);
          }
        }).catch(function(e) {
          if (rev !== st.selected) return;
          st.bodyState = { error: C.errText(e) };
          emit(st);
        });
      }
      function mutate(action, args, leave, rev) {
        if (st.busyRef) return;
        var epoch = st.generation;
        st.busyRef = true;
        st.busy = true;
        emit(st);
        C.call(st.api, action, args).then(function() {
          if (epoch !== st.generation) return;
          refreshList();
          if (rev !== st.selected) return;
          if (leave) {
            back();
            return;
          }
          if (!st.message) return;
          var flags = String(st.message.flags || "").replace(/\\Seen\b/gi, "").replace(/\\Flagged\b/gi, "").trim();
          if (action === "mail.messageMarkRead" && args.read) flags = (flags + " \\Seen").trim();
          if (action === "mail.messageStar" && args.star) flags = (flags + " \\Flagged").trim();
          st.message = Object.assign({}, st.message, { flags });
          emit(st);
        }).catch(function(e) {
          if (epoch === st.generation) {
            report(e);
            emit(st);
          }
        }).finally(function() {
          if (epoch !== st.generation) return;
          st.busyRef = false;
          st.busy = false;
          emit(st);
        });
      }
      function star(m, on) {
        if (!m || !m.id) return;
        return mutate("mail.messageStar", { id: m.id, star: !!on }, false, st.selected);
      }
      function archiveBox() {
        var hit = foldersOf(st).filter(function(f) {
          return /^(archive|all mail|归档|存档)$/i.test(String(f.name || "").trim());
        })[0];
        return hit ? hit.name : "";
      }
      function markRead(m, read) {
        if (!m || !m.id) return;
        return mutate("mail.messageMarkRead", { id: m.id, read: read !== false }, false, st.selected);
      }
      function archive(m) {
        if (!m || !m.id) return;
        var box = archiveBox();
        if (!box) {
          st.notice = { kind: "warn", text: "\u5F53\u524D\u8D26\u6237\u6CA1\u6709\u53EF\u8BC6\u522B\u7684\u5F52\u6863\u6587\u4EF6\u5939\uFF0C\u8BF7\u5148\u540C\u6B65\u6587\u4EF6\u5939" };
          emit(st);
          return;
        }
        return mutate("mail.messageMove", { id: m.id, mailbox: box }, false, st.selected);
      }
      function sync(older, onlyFolders) {
        if (!st.accountId || st.busyRef) return;
        var localOnly = foldersOf(st).some(function(f) {
          return f.name === st.folder && f.localOnly;
        });
        var canRemote = !localOnly;
        if (!onlyFolders && !canRemote) return;
        var epoch = st.generation;
        var args = { id: st.accountId };
        if (!onlyFolders) {
          args.mailbox = st.folder;
          args.limit = st.pageSize;
          if (older) {
            if (!st.remote || !st.remote.nextBeforeUid) return;
            args.beforeUid = st.remote.nextBeforeUid;
            args.uidValidity = st.remote.uidValidity;
          }
        }
        st.busyRef = true;
        st.busy = true;
        st.notice = null;
        emit(st);
        C.call(st.api, onlyFolders ? "mail.mailboxSync" : "mail.sync", args).then(function(r) {
          if (epoch !== st.generation) return;
          if (onlyFolders) {
            refreshBoxes();
            return;
          }
          st.remote = r;
          refreshList();
          st.notice = { kind: "ok", text: "\u6293\u53D6 " + r.fetched + " \u5C01\uFF0C\u65B0\u589E " + r.inserted + " \u5C01" };
          emit(st);
        }).catch(function(e) {
          if (epoch !== st.generation) return;
          report(e);
          emit(st);
        }).finally(function() {
          if (epoch !== st.generation) return;
          st.busyRef = false;
          st.busy = false;
          emit(st);
        });
      }
      function changePage(stack) {
        closeReader();
        st.tokens = stack;
        emit(st);
      }
      function searchServer() {
        closeReader();
        if (!st.search.trim()) return;
        st.server = { loading: true };
        emit(st);
        C.call(st.api, "mail.serverSearch", {
          accountId: st.accountId,
          mailbox: st.folder,
          q: st.search.trim(),
          unread: st.unseen
        }).then(function(r) {
          st.server = { data: r };
          emit(st);
          refreshList();
        }).catch(function(e) {
          st.server = { error: "\u670D\u52A1\u5668\u641C\u7D22\u5931\u8D25\uFF1A" + C.errText(e) };
          emit(st);
        });
      }
      function clearServer() {
        if (!st.server) return;
        st.server = null;
        emit(st);
      }
      function rememberScroll(e) {
        st.listScroll = e.target.scrollTop;
      }
      function hide(ids) {
        var next = Object.assign({}, st.hidden);
        ids.forEach(function(id) {
          next[id] = true;
        });
        st.hidden = next;
        emit(st);
      }
      function unhide(id) {
        if (!st.hidden[id]) return;
        var next = Object.assign({}, st.hidden);
        delete next[id];
        st.hidden = next;
        emit(st);
      }
      var setters = {
        accountId: setAccount,
        folder: changeFolder,
        unified: function(v) {
          st.unified = v;
          reset();
        },
        search: function(v) {
          st.search = v;
          emit(st);
        },
        q: function(v) {
          st.q = v;
          reset();
        },
        unseen: function(v) {
          st.unseen = v;
          reset();
        },
        target: function(v) {
          st.target = v;
          emit(st);
        }
      };
      st.actions = {
        emit: function() {
          emit(st);
        },
        set: function(field, value) {
          if (!setters[field]) return;
          setters[field](value);
        },
        setRemote: function(value) {
          st.remote = value;
          emit(st);
        },
        open,
        loadBody,
        mutate,
        sync,
        changePage,
        searchServer,
        clearServer,
        close: function() {
          closeReader();
          emit(st);
        },
        back,
        reset: function() {
          reset();
          refreshList();
        },
        refreshList,
        refreshBoxes,
        rememberScroll,
        hide,
        unhide,
        toggleExpanded: function() {
          st.expanded = !st.expanded;
          emit(st);
        },
        star,
        markRead,
        archive,
        archiveBox,
        setSelecting: function(value) {
          st.selecting = !!value;
        },
        // 跨插件跳转（任务里的「原邮件」）：带 messageId 进来就直接打开那封信。
        // 不要求它在当前列表里——messageGet 按 id 取，跨账户、跨文件夹都能读到。
        openDeep: function(id) {
          if (!id || st.deepDone === id) return;
          st.deepDone = id;
          var rev = ++st.selected;
          st.bodyState = { loading: true };
          emit(st);
          C.call(st.api, "mail.messageGet", { id }).then(function(d) {
            if (rev !== st.selected) return;
            st.selId = d.id;
            st.message = d;
            emit(st);
            loadBody(d, false, rev);
          }).catch(function(e) {
            if (rev !== st.selected) return;
            st.bodyState = { error: "\u6253\u5F00\u6765\u6E90\u90AE\u4EF6\u5931\u8D25\uFF1A" + C.errText(e) };
            emit(st);
          });
        },
        // 每次挂载写一次位置快照；滚动位置由列表自己的 onScroll 记进 st.listScroll，
        // 免得滚动每移动一像素就写一次 sessionStorage。
        savePosition: function() {
          writePosition({
            accountId: st.accountId || "",
            folder: st.folder || "",
            unified: !!st.unified,
            q: st.q || "",
            unseen: !!st.unseen,
            page: st.tokens.length,
            selId: st.message && st.message.id ? st.message.id : "",
            listScroll: st.listScroll
          });
        }
      };
      return st;
    }
    module2.exports = {
      createStore,
      // 只读取值器：壳与 session 用它们读同一份 store，不各自摸字段。
      subscribe,
      accountsOf,
      foldersOf,
      resultOf,
      itemsOf,
      currentOf,
      isUnread,
      sender,
      senderDetail,
      POSITION_KEY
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

// packages/addons/mail/client/views/bulk.cjs
var require_bulk = __commonJS({
  "packages/addons/mail/client/views/bulk.cjs"(exports2, module2) {
    "use strict";
    var React = require("react");
    var C = require_common();
    var Disclosure = require_disclosure().createDisclosure(React).Disclosure;
    var icons = require_icons2();
    var labels = { trash: "\u79FB\u5165\u5E9F\u7EB8\u7BD3", read: "\u6807\u4E3A\u5DF2\u8BFB", archive: "\u5F52\u6863" };
    var SELECT_ALL_CAP = 2e3;
    var remote = (m) => Boolean(m?.id && m.accountId && m.mailbox && m.uid > 0 && m.uidValidity > 0);
    var unread = (m) => !/\\Seen\b/i.test(String(m.flags || ""));
    var snap = (m) => Object.freeze({
      id: m.id,
      accountId: m.accountId,
      accountName: m.accountName || m.accountId,
      subject: m.subject || "(\u65E0\u4E3B\u9898)",
      mailbox: m.mailbox,
      uid: m.uid,
      uidValidity: m.uidValidity,
      flags: String(m.flags || "")
    });
    function snapshot(items, kind, checked) {
      const result = /* @__PURE__ */ new Map();
      for (const m of items) {
        if (!remote(m) || (kind === "trash" ? !checked.has(m.id) : !unread(m))) continue;
        result.set(m.id, snap(m));
      }
      return [...result.values()];
    }
    async function executeBatch(api, kind, targets, active, hooks = {}) {
      const done = [], failed = [];
      let finished = 0;
      for (const item of targets) {
        if (!active()) break;
        try {
          const m = await C.call(api, "mail.messageGet", { id: item.id });
          if (!active()) break;
          if (!remote(m) || ["id", "accountId", "mailbox", "uid", "uidValidity"].some((k) => m[k] !== item[k])) {
            throw new Error("\u90AE\u4EF6\u4F4D\u7F6E\u6216\u8FDC\u7AEF\u8EAB\u4EFD\u5DF2\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u5217\u8868");
          }
          if (kind === "read" && unread(m)) {
            const ack = await C.call(api, "mail.messageMarkRead", { id: item.id, read: true });
            if (ack?.updated !== 1) throw new Error("\u672A\u6536\u5230\u5DF2\u8BFB\u56DE\u6267");
          } else if (kind === "trash") {
            const ack = await C.call(api, "mail.messageDelete", { id: item.id });
            if (ack?.trashed !== true) throw new Error("\u672A\u6536\u5230\u79FB\u5165\u5E9F\u7EB8\u7BD3\u56DE\u6267");
          } else if (kind === "archive") {
            const box = hooks.archiveBox;
            if (!box) throw new Error("\u6CA1\u6709\u53EF\u8BC6\u522B\u7684\u5F52\u6863\u6587\u4EF6\u5939");
            const ack = await C.call(api, "mail.messageMove", { id: item.id, mailbox: box });
            if (!ack || ack.mailbox !== box) throw new Error("\u672A\u6536\u5230\u5F52\u6863\u56DE\u6267");
          }
          done.push(item.id);
        } catch (error) {
          failed.push({ item, error: C.errText(error) });
          if (kind === "trash" && hooks.restore) hooks.restore(item.id);
        }
        finished += 1;
        if (hooks.progress) hooks.progress(finished, targets.length);
      }
      return { done, failed };
    }
    function accountCounts(targets, accounts) {
      const counts = /* @__PURE__ */ new Map();
      for (const m of targets) {
        const name = accounts.find((a) => a.id === m.accountId)?.email || m.accountName;
        const entry = counts.get(m.accountId) || { name, count: 0 };
        counts.set(m.accountId, { name, count: entry.count + 1 });
      }
      return [...counts.values()].map(({ name, count }) => `${name} ${count} \u5C01`).join("\u3001");
    }
    function createBulkScope(opts) {
      const filterArgs = {
        accountId: opts.accountId || void 0,
        mailbox: opts.folder || void 0,
        unifiedInbox: !!opts.unified,
        q: opts.q,
        unread: opts.unread
      };
      const serverActive = !!opts.serverActive;
      return {
        filterArgs,
        scope: JSON.stringify([opts.accountId || "", opts.folder || "", !!opts.unified, opts.q || "", !!opts.unread, serverActive ? 1 : 0]),
        fetchAll: serverActive || typeof opts.call !== "function" ? null : (cursor) => opts.call("mail.messageList", Object.assign({}, filterArgs, { limit: 200, cursor })),
        canSelectAll: !serverActive,
        selectAllReason: "\u670D\u52A1\u5668\u641C\u7D22\u7ED3\u679C\u53EF\u80FD\u88AB\u622A\u65AD\uFF0C\u8BF7\u5148\u6E05\u9664\u670D\u52A1\u5668\u641C\u7D22\u518D\u7528\u672C\u5730\u7B5B\u9009\u5168\u9009"
      };
    }
    function useBulk(opts) {
      const { React: React2, h, api, items, scope, accounts, blocked, refresh } = opts;
      const filterArgs = opts.filterArgs || null;
      const fetchAll = typeof opts.fetchAll === "function" ? opts.fetchAll : null;
      const canFetchAll = opts.canSelectAll !== false;
      const fetchAllReason = opts.selectAllReason || "\u5F53\u524D\u7B5B\u9009\u4E0D\u652F\u6301\u4E00\u6B21\u9009\u5168";
      const archiveBox = String(opts.archiveBox || "");
      const [, setRev] = React2.useState(0);
      const ref = React2.useRef(null), mounted = React2.useRef(true);
      React2.useEffect(() => {
        mounted.current = true;
        return () => {
          mounted.current = false;
        };
      }, []);
      if (!ref.current || ref.current.scope !== scope) {
        const stale = ref.current && ref.current.checked.size > 0;
        const notice = stale ? "\u7B5B\u9009\u6761\u4EF6\u5DF2\u53D8\u5316\uFF0C\u5DF2\u6E05\u7A7A\u4E4B\u524D\u7684\u52FE\u9009" : "";
        ref.current = { scope, checked: /* @__PURE__ */ new Map(), selecting: false, notice };
      }
      const state = ref.current;
      const active = () => mounted.current && ref.current === state;
      const redraw = () => setRev((v) => v + 1);
      const available = items.filter(remote);
      const selected = [...state.checked.values()].filter(remote);
      const pageIds = new Set(available.map((m) => m.id));
      const offPage = selected.filter((m) => !pageIds.has(m.id)).length;
      const pageAll = available.length > 0 && available.every((m) => state.checked.has(m.id));
      const button = (text, onClick, disabled) => h(C.Btn, { h, onClick, disabled }, text);
      function prepare(kind, targets) {
        if (blocked || state.running || ref.current !== state) return;
        const picked = (targets || []).filter(Boolean);
        if (!picked.length) return;
        state.plan = { kind, targets: picked, done: 0 };
        redraw();
      }
      function toggle(m, on) {
        if (on) state.checked.set(m.id, snap(m));
        else state.checked.delete(m.id);
        redraw();
      }
      function togglePage() {
        if (pageAll) for (const id of pageIds) state.checked.delete(id);
        else for (const m of available) state.checked.set(m.id, snap(m));
        redraw();
      }
      async function selectAllFiltered() {
        if (!fetchAll || blocked || state.running || state.filling || ref.current !== state) return;
        state.filling = true;
        state.notice = "";
        redraw();
        let cursor = void 0, capped = false;
        try {
          for (; ; ) {
            const r = await fetchAll(cursor);
            if (!active()) return;
            for (const m of r && r.items || []) if (remote(m)) state.checked.set(m.id, snap(m));
            if (state.checked.size >= SELECT_ALL_CAP) {
              capped = true;
              break;
            }
            if (!r || !r.hasMore || !r.nextCursor) break;
            cursor = r.nextCursor;
          }
          state.notice = capped ? `\u5DF2\u9009\u4E2D\u524D ${SELECT_ALL_CAP} \u5C01\uFF08\u547D\u4E2D\u66F4\u591A\uFF0C\u8BF7\u7F29\u5C0F\u7B5B\u9009\u8303\u56F4\uFF09` : "";
        } catch (error) {
          if (active()) state.notice = "\u9009\u4E2D\u5168\u90E8\u5931\u8D25\uFF1A" + C.errText(error);
        } finally {
          if (active()) {
            state.filling = false;
            redraw();
          }
        }
      }
      async function run() {
        const plan2 = state.plan;
        if (!plan2 || blocked || state.running || ref.current !== state) return;
        state.running = true;
        state.progress = { done: 0, total: plan2.targets.length };
        redraw();
        if (plan2.kind === "trash" && opts.onHide) opts.onHide(plan2.targets.map((item) => item.id));
        const result = await executeBatch(api, plan2.kind, plan2.targets, active, {
          restore: (id) => {
            if (opts.onRestore) opts.onRestore(id);
          },
          progress: (done, total) => {
            if (!active() || state.plan !== plan2) return;
            state.progress = { done, total };
            redraw();
          }
        });
        if (!active()) return;
        state.running = false;
        state.progress = null;
        state.checked.clear();
        state.selecting = false;
        state.plan = null;
        state.report = { kind: plan2.kind, done: plan2.done + result.done.length, failed: result.failed };
        if (result.done.length) refresh(plan2.kind, result.done);
        redraw();
      }
      const plan = state.plan, report = state.report;
      const confirm = plan ? [
        h("strong", { key: "ask" }, `\u786E\u8BA4\u5C06 ${plan.targets.length} \u5C01\u90AE\u4EF6${labels[plan.kind]}\uFF1F`),
        h("span", { key: "who" }, accountCounts(plan.targets, accounts)),
        h(
          C.Btn,
          { key: "go", h, onClick: run, disabled: blocked || state.running },
          state.running ? state.progress ? `\u6B63\u5728\u5904\u7406 ${state.progress.done}/${state.progress.total}\u2026` : "\u6B63\u5728\u5904\u7406\u2026" : "\u786E\u8BA4" + labels[plan.kind]
        ),
        h(C.Btn, { key: "cancel", h, onClick: () => {
          state.plan = null;
          redraw();
        }, disabled: state.running }, "\u53D6\u6D88")
      ] : null;
      const summary = state.selecting && selected.length > 0 ? h("span", { key: "sum", className: "wbml-muted" }, `\u5DF2\u9009 ${selected.length} \u5C01` + (offPage ? `\uFF08\u5176\u4E2D ${offPage} \u5C01\u5728\u5176\u4ED6\u9875\uFF09` : "")) : null;
      const noticeNode = state.notice ? h("span", { key: "notice", className: "wbml-muted", role: "status" }, state.notice) : null;
      const checkedUnread = selected.filter(unread).length;
      const readTargets = state.selecting ? selected.filter(unread) : snapshot(items, "read", state.checked);
      function toggleSelect() {
        if (blocked) return;
        state.selecting = !state.selecting;
        state.checked.clear();
        state.notice = "";
        redraw();
      }
      const tools = plan ? null : [
        h(
          C.Btn,
          { key: "pick", h, disabled: blocked || !available.length, onClick: toggleSelect },
          icons.label("square-check", state.selecting ? "\u9000\u51FA\u9009\u62E9" : "\u9009\u62E9\u90AE\u4EF6")
        ),
        state.selecting && button(pageAll ? "\u6E05\u9664\u9009\u62E9" : "\u672C\u9875\u5168\u9009", togglePage, blocked || !available.length),
        state.selecting && fetchAll && h(
          C.Btn,
          { key: "all", h, disabled: blocked || !canFetchAll || state.filling, onClick: selectAllFiltered },
          state.filling ? "\u6B63\u5728\u9009\u4E2D\u2026" : "\u9009\u4E2D\u5168\u90E8\u7B5B\u9009\u7ED3\u679C"
        ),
        state.selecting && !canFetchAll ? h("span", { key: "nofetch", className: "wbml-muted" }, fetchAllReason) : null,
        state.selecting && summary,
        noticeNode,
        state.selecting && archiveBox ? h(
          C.Btn,
          { key: "archive", h, disabled: blocked || !selected.length, onClick: () => prepare("archive", selected) },
          icons.label("folder-input", `\u5F52\u6863\uFF08${selected.length}\uFF09`)
        ) : null,
        state.selecting && h(
          C.Btn,
          { key: "trash", h, disabled: blocked || !selected.length, onClick: () => prepare("trash", selected) },
          icons.label("trash-2", `\u79FB\u5165\u5E9F\u7EB8\u7BD3\uFF08${selected.length}\uFF09`)
        ),
        h(
          C.Btn,
          { key: "read", h, disabled: blocked || !readTargets.length, onClick: () => prepare("read", readTargets) },
          icons.label("check-check", state.selecting ? `\u6807\u4E3A\u5DF2\u8BFB\uFF08${checkedUnread}\uFF09` : "\u5168\u90E8\u6807\u4E3A\u5DF2\u8BFB")
        ),
        state.selecting && items.length > available.length ? h("span", { key: "hint", className: "wbml-muted" }, "\u672C\u5730\u526F\u672C\u6216\u8FDC\u7AEF\u8EAB\u4EFD\u672A\u786E\u8BA4\u7684\u90AE\u4EF6\u4E0D\u53EF\u9009\u62E9") : null
      ];
      const reportNode = report ? h(
        "div",
        { className: "wbml-bulk-report", role: "status" },
        `${labels[report.kind]}\uFF1A\u6210\u529F ${report.done} \u5C01\uFF0C\u5931\u8D25 ${report.failed.length} \u5C01`,
        report.failed.length > 0 && h(
          Disclosure,
          { title: "\u67E5\u770B\u5931\u8D25\u539F\u56E0" },
          report.failed.map(({ item, error }) => h("div", { key: item.id }, `${item.accountName} \xB7 ${item.subject}\uFF1A${error}`))
        ),
        report.failed.length > 0 && button("\u4EC5\u91CD\u8BD5\u5931\u8D25\u9879", () => {
          state.plan = { kind: report.kind, targets: report.failed.map((f) => f.item), done: report.done };
          redraw();
        }, blocked),
        button("\u6536\u8D77\u7ED3\u679C", () => {
          state.report = null;
          redraw();
        })
      ) : null;
      const toolbar = confirm || reportNode ? h("div", { className: "wbml-bulk" }, ...confirm || [], reportNode) : null;
      function wrapRow(m, row) {
        if (!state.selecting) return row;
        return h(
          "div",
          { className: "wbml-bulk-row", key: m.id },
          h("input", {
            type: "checkbox",
            "aria-label": "\u9009\u62E9\u90AE\u4EF6\uFF1A" + (m.subject || "(\u65E0\u4E3B\u9898)"),
            checked: state.checked.has(m.id),
            disabled: blocked || !remote(m) || !!plan,
            onChange: (e) => toggle(m, e.target.checked)
          }),
          row
        );
      }
      return {
        wrapRow,
        locked: () => !!state.plan,
        tools,
        toolbar,
        selecting: !!state.selecting,
        count: selected.length,
        offPage,
        toggleSelect,
        togglePage,
        archiveSelected: () => prepare("archive", selected),
        trashSelected: () => prepare("trash", selected),
        selectedIds: selected.map((m) => m.id),
        archiveBox: opts.archiveBox || ""
      };
    }
    function updateSearch(server, kind, ids, unreadOnly) {
      const done = new Set(ids);
      const items = server.data.items.flatMap((m) => {
        if (!done.has(m.id)) return [m];
        if (kind === "trash" || unreadOnly) return [];
        return [{ ...m, flags: unread(m) ? `${m.flags || ""} \\Seen`.trim() : m.flags }];
      });
      return { ...server, data: { ...server.data, items } };
    }
    module2.exports = { snapshot, executeBatch, useBulk, updateSearch, createBulkScope, SELECT_ALL_CAP };
  }
});

// packages/addons/mail/client/views/shell/session.cjs
var require_session = __commonJS({
  "packages/addons/mail/client/views/shell/session.cjs"(exports2, module2) {
    "use strict";
    var Created = require_state();
    var createStore = Created.createStore;
    var subscribe = Created.subscribe;
    var accountsOf = Created.accountsOf;
    var foldersOf = Created.foldersOf;
    var resultOf = Created.resultOf;
    var itemsOf = Created.itemsOf;
    var currentOf = Created.currentOf;
    var C = require_common();
    var Query = require_query();
    var Reader = require_reader_context();
    var prefsApi = require_prefs();
    var bulkMod = require_bulk();
    var byApi = /* @__PURE__ */ new WeakMap();
    var detached = null;
    function sessionFor(api) {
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
    function useSession(React, st) {
      var setTick = React.useState(0)[1];
      React.useEffect(function() {
        return subscribe(st, function() {
          setTick(function(n) {
            return n + 1;
          });
        });
      }, []);
    }
    function buildModel(props, st) {
      var result = resultOf(st);
      var items = itemsOf(st);
      var current = currentOf(st);
      var state = st.bodyState || {};
      var accs = accountsOf(st);
      var folders = foldersOf(st);
      var order = st.reading && st.reading.order || [];
      var localOnly = folders.some(function(f) {
        return f.name === st.folder && f.localOnly;
      });
      var canSync = !!st.accountId;
      function pair(value, field, setter) {
        return [value, setter || function(v) {
          st.actions.set(field, v);
        }];
      }
      return {
        props,
        h: props.h,
        React: props.React,
        api: props.api,
        lang: props.lang || "zh",
        title: props.title,
        Slot: props.Slot,
        prefs: st.prefs,
        st,
        panels: st.panels,
        actions: st.actions,
        pairs: {
          accountId: pair(st.accountId, "accountId"),
          folder: pair(st.folder, "folder"),
          unified: pair(st.unified, "unified"),
          search: pair(st.search, "search"),
          q: pair(st.q, "q"),
          unseen: pair(st.unseen, "unseen"),
          target: pair(st.target, "target"),
          remote: pair(st.remote, "remote", st.actions.setRemote),
          // 同步中不可再改：共享左栏会用 busy[0] 禁用同步按钮，setter 不存在时它不会写值。
          busy: [st.busy, null]
        },
        // 数据
        result,
        items,
        current,
        bodyState: state,
        bodyData: state.data || {},
        accounts: accs,
        folders,
        // 筛选
        accountId: st.accountId,
        folder: st.folder,
        unified: st.unified,
        search: st.search,
        q: st.q,
        unseen: st.unseen,
        tokens: st.tokens,
        page: st.tokens.length + 1,
        server: st.server,
        remote: st.remote,
        // 能力判断
        canSync,
        localOnly,
        canRemote: canSync && !localOnly,
        names: Array.from(
          new Set(
            ["INBOX"].concat(
              folders.map(function(f) {
                return f.name;
              })
            )
          )
        ),
        // 阅读
        busy: st.busy,
        target: st.target,
        notice: st.notice,
        hidden: st.hidden,
        selecting: st.selecting,
        attachmentUpdates: st.attachmentUpdates,
        expanded: st.expanded,
        archiveBox: st.actions.archiveBox(),
        previous: current ? Reader.neighbor(order, items, current.id, -1) : null,
        next: current ? Reader.neighbor(order, items, current.id, 1) : null,
        errors: [st.accountsQ && st.accountsQ.error, st.boxesQ && st.boxesQ.error].filter(Boolean).join("\uFF1B")
      };
    }
    function useMessages(props) {
      var React = props.React;
      var api = props.api;
      var st = sessionFor(api);
      st.lang = props.lang || "zh";
      st.Slot = props.Slot || null;
      st.viewParams = props.viewParams || {};
      var prefs = prefsApi.usePrefs(React, api);
      st.prefs = prefs;
      st.pageSize = prefs.pageSize || 20;
      useSession(React, st);
      var accounts = Query.useQuery(React, api, {
        action: "mail.accountList",
        args: {},
        // 重挂不重取：账户与文件夹是低频变化的数据，取一次够几屏用。
        staleTime: 60 * 1e3
      });
      var boxes = Query.useQuery(React, api, {
        action: "mail.mailboxList",
        args: { accountId: st.accountId || void 0 },
        staleTime: 60 * 1e3
      });
      st.accountsQ = accounts;
      st.boxesQ = boxes;
      var list = Query.useQuery(React, api, {
        action: "mail.messageList",
        args: {
          accountId: st.accountId || void 0,
          mailbox: st.folder || void 0,
          unifiedInbox: !st.accountId && st.unified,
          q: st.q,
          unread: st.unseen,
          limit: st.pageSize,
          cursor: st.tokens[st.tokens.length - 1]
        },
        // 后台同步抓到新信只失效「当前账户 + 当前文件夹」这一条，不整页重取。
        invalidateOn: [
          {
            event: "mail.synced",
            match: function(data, args) {
              var evt = data || {};
              if (evt.accountId && args.accountId && evt.accountId !== args.accountId) return false;
              var box = String(args.mailbox || "INBOX").toUpperCase();
              if (!args.unifiedInbox && evt.mailbox && String(evt.mailbox).toUpperCase() !== box) return false;
              return true;
            }
          }
        ],
        // 换壳时列表数据直接从缓存出；刷新/翻页/筛选变化本来就会换键或显式 refetch。
        staleTime: 15 * 1e3
      });
      st.listQ = list;
      var model = buildModel(props, st);
      var bulkScope = bulkMod.createBulkScope({
        call: function(action, args) {
          return C.call(api, action, args);
        },
        accountId: st.accountId,
        folder: st.folder,
        unified: !st.accountId && st.unified,
        q: st.q,
        unread: st.unseen,
        serverActive: !!st.server
      });
      var bulk = bulkMod.useBulk({
        React,
        h: props.h,
        api,
        accounts: model.accounts,
        items: model.items,
        scope: bulkScope.scope,
        filterArgs: bulkScope.filterArgs,
        fetchAll: bulkScope.fetchAll,
        canSelectAll: bulkScope.canSelectAll,
        selectAllReason: bulkScope.selectAllReason,
        archiveBox: st.actions.archiveBox(),
        blocked: !!(st.busy || model.result.loading || model.result.error || model.current),
        onHide: st.actions.hide,
        onRestore: st.actions.unhide,
        refresh: function(kind, ids) {
          st.actions.refreshList();
          if (st.server && st.server.data) st.server = bulkMod.updateSearch(st.server, kind, ids, st.unseen);
        }
      });
      st.selecting = !!bulk.selecting;
      model.bulk = bulk;
      React.useEffect(function() {
        if (st.restoredSel) return;
        if (model.result.loading || !model.items.length) return;
        st.restoredSel = true;
        if (!st.restoreSelId) return;
        var hit = model.items.filter(function(m) {
          return m.id === st.restoreSelId;
        })[0];
        if (hit) st.actions.open(hit, false);
      }, [model.result.loading, model.items.length]);
      var deepId = props.viewParams && props.viewParams.messageId ? String(props.viewParams.messageId) : "";
      React.useEffect(
        function() {
          if (deepId) st.actions.openDeep(deepId);
        },
        [deepId]
      );
      (React.useLayoutEffect || React.useEffect)(function() {
        if (!st.returning || model.current || model.result.loading) return;
        Reader.restore(st.pane, st.returning);
        if (!st.busy) st.returning = null;
      }, [model.current, model.result.loading, st.busy]);
      var scrollDone = React.useRef(false);
      React.useEffect(
        function() {
          if (scrollDone.current || !model.items.length || !st.listBody) return;
          scrollDone.current = true;
          if (st.listScroll > 0) st.listBody.scrollTop = st.listScroll;
        },
        [model.items.length]
      );
      (React.useLayoutEffect || React.useEffect)(function() {
        var ids = new Set((model.result.data && model.result.data.items || []).map(function(m) {
          return m.id;
        }));
        var changed = false;
        var next = {};
        Object.keys(st.hidden).forEach(function(id) {
          if (ids.has(id)) next[id] = true;
          else changed = true;
        });
        if (changed) st.hidden = next;
      }, [model.result.data]);
      React.useEffect(function() {
        st.actions.savePosition();
      }, [st.accountId, st.folder, st.unified, st.q, st.unseen, st.tokens.length, model.current && model.current.id]);
      return model;
    }
    module2.exports = {
      useMessages,
      sessionFor,
      isUnread: Created.isUnread,
      sender: Created.sender,
      senderDetail: Created.senderDetail,
      POSITION_KEY: Created.POSITION_KEY
    };
  }
});

// packages/addons/mail/client/views/shell/conversation.cjs
var require_conversation = __commonJS({
  "packages/addons/mail/client/views/shell/conversation.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var I = require_icons2();
    var G = require_gestures();
    var QM = require_quick_menu();
    var CM = require_compose_model();
    var RT = require_reply_tools();
    var Session = require_session();
    function letter(name, from) {
      var text = String(name || from || "?").replace(/^[\s"']+/, "").trim();
      return text ? text.slice(0, 1).toUpperCase() : "?";
    }
    function unreadOf(m) {
      return !/\\Seen/i.test(String(m.flags || ""));
    }
    function flaggedOf(m) {
      return /\bFlagged\b/i.test(String(m.flags || ""));
    }
    function timeOf(h, m, lang) {
      return h("time", { className: "wbml-conv-time" }, C.fmtTime(m.dateAt || m.date, lang));
    }
    function rowMenuItems(m, row, close) {
      var items = [];
      var unread = unreadOf(row);
      items.push({
        key: "read",
        label: unread ? "\u6807\u4E3A\u5DF2\u8BFB" : "\u6807\u4E3A\u672A\u8BFB",
        icon: function() {
          return I.Icon({ name: "mail", size: 16 });
        },
        onSelect: function() {
          close();
          m.actions.markRead(row, unread);
        }
      });
      items.push({
        key: "star",
        label: flaggedOf(row) ? "\u53D6\u6D88\u661F\u6807" : "\u661F\u6807",
        icon: function() {
          return I.Icon({ name: "star", size: 16 });
        },
        onSelect: function() {
          close();
          m.actions.star(row, !flaggedOf(row));
        }
      });
      if (m.archiveBox) {
        items.push({
          key: "archive",
          label: "\u5F52\u6863",
          icon: function() {
            return I.Icon({ name: "folder-input", size: 16 });
          },
          onSelect: function() {
            close();
            m.actions.archive(row);
          }
        });
      }
      items.push({
        key: "select",
        label: "\u9009\u62E9\u90AE\u4EF6",
        icon: function() {
          return I.Icon({ name: "square-check", size: 16 });
        },
        onSelect: function() {
          close();
          m.bulk.toggleSelect(row);
        }
      });
      return items;
    }
    function ConversationRow(props) {
      var m = props.m;
      var row = props.row;
      var h = props.h;
      var React = props.React;
      var hit = G.useLongPress(React, {
        onLongPress: function(point) {
          props.onMenu(row, point);
        }
      });
      var unread = unreadOf(row);
      var flagged = flaggedOf(row);
      return h(
        "div",
        Object.assign({
          className: "wbml-conv" + (unread ? " is-unread" : ""),
          "data-mail-id": row.id
        }, hit.handlers),
        h(
          "button",
          {
            type: "button",
            className: "wbml-conv-main",
            "aria-current": props.current === row.id ? "true" : void 0,
            onClick: function() {
              if (hit.consume()) return;
              m.actions.open(row);
            }
          },
          h("span", { className: "wbml-avatar", "aria-hidden": "true" }, letter(row.fromName, row.from)),
          h(
            "span",
            { className: "wbml-conv-text" },
            h(
              "span",
              { className: "wbml-conv-top" },
              h("span", { className: "wbml-conv-who" }, Session.sender(row)),
              timeOf(h, row, m.lang)
            ),
            h("span", { className: "wbml-subject" }, row.subject || "(\u65E0\u4E3B\u9898)"),
            props.preview && row.preview ? h("span", { className: "wbml-snippet wbml-conv-preview" }, row.preview) : null,
            m.showSource && row.accountName ? h("span", { className: "wbml-conv-source" }, row.accountName) : null
          ),
          unread ? h("span", { className: "wbml-unread-dot", "aria-hidden": "true" }) : null
        ),
        h("button", {
          type: "button",
          className: "wbml-star" + (flagged ? " is-on" : ""),
          "aria-label": flagged ? "\u53D6\u6D88\u661F\u6807" : "\u661F\u6807",
          "aria-pressed": flagged ? "true" : "false",
          onClick: function(event) {
            event.stopPropagation();
            m.actions.star(row, !flagged);
          }
        }, I.Icon({ name: "star", size: 16 }))
      );
    }
    function ConversationList(props) {
      var m = props.m;
      var h = props.h;
      var React = props.React;
      var menuState = React.useState(null);
      var menu = menuState[0], setMenu = menuState[1];
      var groups = [];
      var index = {};
      (m.items || []).forEach(function(row) {
        var d = new Date(row.dateAt || row.date || 0);
        var key = isNaN(d.getTime()) ? "" : d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
        if (!index[key]) {
          index[key] = {
            key,
            label: isNaN(d.getTime()) ? "" : d.getMonth() + 1 + "\u6708" + d.getDate() + "\u65E5",
            rows: []
          };
          groups.push(index[key]);
        }
        index[key].rows.push(row);
      });
      var body = groups.map(function(g) {
        return h(
          "section",
          { className: "wbml-conv-group", key: g.key },
          h("h3", { className: "wbml-date-group" }, g.label),
          g.rows.map(function(row) {
            var node = h(ConversationRow, {
              key: row.id,
              h,
              React,
              m,
              row,
              current: m.selId,
              preview: props.preview,
              onMenu: function(target, point) {
                setMenu({ row: target, point });
              }
            });
            return m.bulk && m.bulk.selecting ? m.bulk.wrapRow(row, node) : node;
          })
        );
      });
      return h(
        "div",
        { className: "wbml-conv-list" },
        body,
        menu ? h(QM.QuickMenu, {
          h,
          React,
          x: menu.point.clientX,
          y: menu.point.clientY,
          anchorRect: menu.point.target ? menu.point.target.getBoundingClientRect() : void 0,
          width: 200,
          label: "\u90AE\u4EF6\u64CD\u4F5C",
          items: rowMenuItems(m, menu.row, function() {
            setMenu(null);
          }),
          onClose: function() {
            setMenu(null);
          }
        }) : null
      );
    }
    module2.exports = {
      ConversationList,
      ConversationRow,
      rowMenuItems,
      letter,
      unreadOf,
      flaggedOf
    };
  }
});

// packages/addons/mail/client/views/shell/parts.cjs
var require_parts = __commonJS({
  "packages/addons/mail/client/views/shell/parts.cjs"(exports2, module2) {
    "use strict";
    var C = require_common();
    var Attachments = require_attachments();
    var ReplyTools = require_reply_tools();
    var MailHtml = require_mail_html();
    var iconLabel = require_icon_label2();
    var SW = require_switch();
    var messageRows = require_message_rows();
    var detailPane = require_detail_pane();
    var detailTools = require_detail_tools();
    var Reader = require_reader_context();
    var Rail = require_mail_rail();
    var Conv = require_conversation();
    var QM = require_quick_menu();
    var Session = require_session();
    var PS = require_panel_host();
    var prefsApi = require_prefs();
    var ML = require_icons2();
    var GLYPHS2 = ML.ICONS;
    var Folder2 = GLYPHS2["folder"];
    var InboxIcon = GLYPHS2["inbox"];
    var Refresh = GLYPHS2["refresh-cw"];
    var Download2 = GLYPHS2["download"];
    var Search2 = GLYPHS2["search"];
    var Mail2 = GLYPHS2["mail"];
    var MailOpen2 = GLYPHS2["mail-open"];
    var Move = GLYPHS2["folder-input"];
    var Trash2 = GLYPHS2["trash-2"];
    function button(m, text, click, disabled, kind, Icon2) {
      return m.h(C.Btn, { h: m.h, onClick: click, disabled, kind }, Icon2 ? iconLabel(m.h, Icon2, text) : text);
    }
    function notices(m) {
      var h = m.h;
      return [
        h(C.Notice, { h, key: "e1", kind: "error", text: m.errors }),
        h(C.Notice, { h, key: "e2", kind: m.notice && m.notice.kind, text: m.notice && m.notice.text })
      ];
    }
    function attachScroll(m) {
      return function(node) {
        m.st.listBody = node;
      };
    }
    function headIcon(m) {
      return m.server ? Search2 : m.folder && m.folder !== "INBOX" ? Folder2 : m.folder || m.unified ? InboxIcon : Mail2;
    }
    function headTitle(m) {
      return m.server ? "\u670D\u52A1\u5668\u641C\u7D22 \xB7 " + m.folder : m.folder || (m.unified ? "\u7EDF\u4E00\u6536\u4EF6\u7BB1" : "\u5168\u90E8\u90AE\u4EF6");
    }
    function countText(m) {
      if (m.result.error || m.result.loading) return null;
      var unread = m.items.filter(Session.isUnread).length;
      var truncated = m.server && m.server.data && m.server.data.truncated ? " \xB7 \u4EC5\u663E\u793A\u6700\u8FD1 50 \u5C01" : "";
      return (m.server ? "\u663E\u793A " : "\u672C\u9875 ") + m.items.length + " \u5C01 \xB7 " + unread + " \u672A\u8BFB" + truncated;
    }
    function paneHead(m, opts) {
      var h = m.h;
      opts = opts || {};
      return h(
        "div",
        { className: "wbml-pane-head" },
        h(
          "div",
          { className: "wbml-pane-title" },
          h("strong", null, iconLabel(h, headIcon(m), headTitle(m))),
          h("span", { className: "wbml-muted" }, countText(m))
        ),
        opts.tools ? h(
          "div",
          { className: "wbml-pane-tools" },
          !m.current ? m.bulk.tools : null,
          button(m, "\u5237\u65B0\u672C\u5730\u5217\u8868", function() {
            m.actions.reset();
          }, void 0, void 0, Refresh)
        ) : null
      );
    }
    function emptyText(m) {
      if (m.server) return "\u670D\u52A1\u5668\u6CA1\u6709\u5339\u914D\u7684\u90AE\u4EF6";
      if (!m.accounts.length) return "\u8FD8\u6CA1\u6709\u8D26\u6237";
      return m.q || m.unseen ? "\u672A\u627E\u5230\u7B26\u5408\u6761\u4EF6\u7684\u672C\u5730\u90AE\u4EF6" : "\u6CA1\u6709\u672C\u5730\u90AE\u4EF6";
    }
    function listRows(m, opts) {
      var h = m.h;
      var result = m.result;
      if (result.loading) return h("div", { className: "wbml-state" }, "\u52A0\u8F7D\u4E2D\u2026");
      if (result.error) return h(C.Notice, { h, kind: "error", text: result.error });
      if (opts.rowLayout === "conv" || opts.rowLayout === "conv-compact") {
        return h(
          "div",
          {
            className: "wbml-conv-scroll",
            ref: attachScroll(m),
            onScroll: m.actions.rememberScroll
          },
          !m.items.length ? h(C.Empty, { h, text: emptyText(m) }) : null,
          h(Conv.ConversationList, { m, h, React: m.React, preview: opts.rowLayout === "conv-compact" })
        );
      }
      return h(
        m.React.Fragment,
        null,
        !m.items.length ? h(C.Empty, { h, text: emptyText(m) }) : null,
        h(
          "div",
          {
            className: "wbml-list" + (opts.rowLayout === "wide" ? " wbml-rows-wide" : ""),
            ref: attachScroll(m),
            onScroll: m.actions.rememberScroll
          },
          messageRows(h, m.items, {
            current: m.current,
            wrapRow: m.bulk.wrapRow,
            showSource: !m.accountId,
            lang: m.lang,
            narrow: opts.rowLayout === "slim",
            attachmentUpdates: m.attachmentUpdates,
            open: m.actions.open,
            sender: Session.sender,
            senderDetail: Session.senderDetail,
            isUnread: Session.isUnread
          })
        )
      );
    }
    function paging(m) {
      if (m.server) return null;
      var h = m.h;
      var data = m.result.data || {};
      return h(
        "div",
        { className: "wbml-paging" },
        button(m, "\u4E0A\u4E00\u9875", function() {
          m.actions.changePage(m.tokens.slice(0, -1));
        }, !m.tokens.length),
        h("span", null, "\u7B2C " + m.page + " \u9875"),
        button(m, "\u4E0B\u4E00\u9875", function() {
          m.actions.changePage(m.tokens.concat(data.nextCursor));
        }, !data.hasMore)
      );
    }
    function listSection(m, opts) {
      var h = m.h;
      opts = opts || {};
      var head = opts.head === "none" ? null : paneHead(m, { tools: opts.head === "full" });
      return h(
        "section",
        { className: "wbml-pane wbml-listpane", ref: opts.paneRef, tabIndex: -1 },
        head,
        opts.toolbar && !m.current ? m.bulk.toolbar : null,
        h(
          "div",
          { className: "wbml-state-box" },
          listRows(m, opts),
          opts.paging ? paging(m) : null
        )
      );
    }
    function bodyNode(m) {
      var h = m.h;
      var current = m.current;
      var state = m.bodyState;
      var data = m.bodyData;
      var picked = prefsApi.readBody(m.prefs, data, current);
      var html = picked.html;
      var files = picked.files;
      var hasText = picked.hasText;
      if (state.loading && !html && !hasText) return h("div", { className: "wbml-state" }, "\u6B63\u6587\u4E0B\u8F7D\u4E2D\u2026");
      if (state.error && !html && !hasText) {
        return h(
          "div",
          { className: "wbml-body-fail" },
          "\u6B63\u6587\u4E0B\u8F7D\u5931\u8D25\uFF1A" + state.error,
          // 失败多半是服务器声明的分段尺寸与真实字节不一致，重新同步会整段重抓并重新解析结构。
          button(m, "\u91CD\u65B0\u540C\u6B65", function() {
            m.actions.loadBody(current, true, m.st.selected);
          })
        );
      }
      return h(
        "div",
        { className: "wbml-body-wrap" },
        html ? h(MailHtml, {
          h,
          React: m.React,
          api: m.api,
          html,
          attachments: data.attachments || current.attachments || [],
          title: current.subject,
          mailId: current.id,
          remoteDefault: m.prefs["images.remote"] !== false,
          mailTheme: m.prefs["display.mailTheme"]
        }) : h("pre", { className: "wbml-body" }, data.body || current.body || "\u6B64\u90AE\u4EF6\u65E0\u6587\u5B57\u6B63\u6587"),
        h(Attachments, {
          h,
          React: m.React,
          api: m.api,
          localOnly: current.uid <= 0 || !current.uidValidity,
          items: files
        }),
        data.truncated || current.bodyTruncated ? h("p", { className: "wbml-body-note" }, "\u6B63\u6587\u8F83\u957F\uFF0C\u5DF2\u622A\u65AD\u663E\u793A\u3002") : null,
        current.uid > 0 ? button(m, "\u91CD\u65B0\u4E0B\u8F7D\u6B63\u6587", function() {
          m.actions.loadBody(current, true, ++m.st.selected);
        }) : null
      );
    }
    function detailNode(m, opts) {
      var h = m.h;
      var current = m.current;
      if (!current) return null;
      opts = opts || {};
      var compact = !!opts.compact;
      return detailPane(
        h,
        {
          current,
          compact,
          // 中档的详情顶替列表列，阅读栏里「展开阅读」没有可展开的第三栏，壳显式关掉它。
          expandable: opts.expandable !== false,
          accountLabel: Reader.accountLabel(m.accounts, current),
          time: C.fmtTime(current.dateAt, m.lang),
          back: m.actions.back,
          expanded: m.expanded,
          toggle: m.actions.toggleExpanded,
          previous: m.previous && !m.busy ? function() {
            m.actions.open(m.previous, true);
          } : null,
          next: m.next && !m.busy ? function() {
            m.actions.open(m.next, true);
          } : null
        },
        current.uid > 0 ? detailTools({
          h,
          button: function(text, click, disabled, kind, Icon2) {
            return button(m, text, click, disabled, kind, Icon2);
          },
          current,
          unread: Session.isUnread(current),
          busy: m.busy,
          target: m.target,
          setTarget: function(v) {
            m.actions.set("target", v);
          },
          folders: m.folders,
          mutate: m.actions.mutate,
          selected: m.st.selected,
          lang: m.lang,
          senderDetail: Session.senderDetail,
          Slot: m.Slot,
          Mail: Mail2,
          MailOpen: MailOpen2,
          Move,
          Trash: Trash2
        }) : null,
        h(
          "div",
          { className: "wbml-detail-content", key: current.id },
          bodyNode(m),
          h(
            ReplyTools,
            Object.assign({}, m.props, {
              key: current.id,
              // 面板栈只给屏式壳：点「回复」把写信当成一层整屏面板推上去，返回时回到原文。
              panels: compact ? m.panels : null,
              message: current,
              body: m.bodyData.body || current.body || "",
              bodyReady: !!m.bodyState.data,
              originalAttachments: m.bodyData.attachments || current.attachments || []
            })
          )
        )
      );
    }
    function railNode(m, extra) {
      var h = m.h;
      extra = extra || {};
      var pairs = m.pairs;
      return Rail({
        h,
        C,
        ML,
        iconLabel,
        SW,
        button: function(text, click, disabled, kind, Icon2) {
          return button(m, text, click, disabled, kind, Icon2);
        },
        accountId: pairs.accountId,
        accs: m.accounts,
        canSync: m.canSync,
        unified: pairs.unified,
        reset: m.actions.reset,
        folders: m.folders,
        folder: pairs.folder,
        changeFolder: function(v) {
          m.actions.set("folder", v);
        },
        names: m.names,
        busy: pairs.busy,
        sync: m.actions.sync,
        canRemote: m.canRemote,
        remote: pairs.remote,
        localOnly: m.localOnly,
        search: pairs.search,
        q: pairs.q,
        unseen: pairs.unseen,
        clearServer: m.actions.clearServer,
        close: m.actions.close,
        searchServer: m.actions.searchServer,
        // 共享左栏里 server 也是成对形状（[值, setter]）：读 server[0] 决定要不要给「返回本地列表」。
        server: [m.server, null],
        Folder: Folder2,
        Search: Search2,
        Download: Download2,
        onApplied: extra.onApplied,
        focusSearch: !!extra.focusSearch
      });
    }
    function openFolders(m, focusSearch) {
      m.panels.push({
        id: "mail-folders",
        kind: "bottom",
        title: "\u6587\u4EF6\u5939\u4E0E\u7B5B\u9009",
        render: function(ctx) {
          return m.h("div", { className: "wbmlc-sheet" }, railNode(m, {
            onApplied: function() {
              if (ctx && ctx.close) ctx.close();
            },
            focusSearch
          }));
        }
      });
    }
    function menuSheet(m) {
      var h = m.h;
      var bulk = m.bulk;
      var rows = [];
      if (bulk.toolbar) rows.push(h("div", { className: "wbmlc-menu-block", key: "bulk" }, bulk.toolbar));
      if (bulk.selecting) {
        if (bulk.tools) rows.push(h("div", { className: "wbmlc-menu-list", key: "tools" }, bulk.tools));
      } else {
        rows.push(h("div", { className: "wbmlc-menu-list", key: "more" }, [
          h(C.Btn, {
            key: "pick",
            h,
            onClick: function() {
              m.panels.pop("mail-menu");
              bulk.toggleSelect();
            }
          }, iconLabel(h, GLYPHS2["square-check"], "\u9009\u62E9\u90AE\u4EF6")),
          h(C.Btn, {
            key: "refresh",
            h,
            onClick: function() {
              m.panels.pop("mail-menu");
              m.actions.reset();
            }
          }, iconLabel(h, Refresh, "\u5237\u65B0\u672C\u5730\u5217\u8868"))
        ]));
      }
      return h("div", { className: "wbmlc-sheet wbmlc-menu" }, rows);
    }
    function openMenu(m) {
      m.panels.push({
        id: "mail-menu",
        kind: "bottom",
        title: m.bulk.selecting ? "\u6279\u91CF\u64CD\u4F5C" : "\u66F4\u591A",
        render: function() {
          return menuSheet(m);
        }
      });
    }
    function bar(m, opts) {
      var h = m.h;
      opts = opts || {};
      if (m.bulk.selecting) {
        return h("div", { className: "wbmlc-bar is-selecting" }, [
          h("button", {
            key: "exit",
            className: "wbmlc-icon",
            "aria-label": "\u9000\u51FA\u9009\u62E9",
            onClick: m.bulk.toggleSelect
          }, "\xD7"),
          h(
            "strong",
            { className: "wbmlc-title", key: "count" },
            "\u5DF2\u9009 " + m.bulk.count + " \u5C01" + (m.bulk.offPage ? "\uFF08" + m.bulk.offPage + " \u5C01\u5728\u5176\u4ED6\u9875\uFF09" : "")
          ),
          h("button", {
            key: "more",
            className: "wbmlc-icon",
            "aria-label": "\u6279\u91CF\u64CD\u4F5C",
            onClick: function() {
              openMenu(m);
            }
          }, "\u22EF")
        ]);
      }
      var label = m.server ? "\u670D\u52A1\u5668\u641C\u7D22" : m.folder || (m.unified ? "\u7EDF\u4E00\u6536\u4EF6\u7BB1" : "\u5168\u90E8\u90AE\u4EF6");
      if (opts.count && !m.result.loading && !m.result.error) label += " \xB7 " + m.items.length + " \u5C01";
      return h("div", { className: "wbmlc-bar" }, [
        h("button", {
          key: "folders",
          className: "wbmlc-folder",
          title: "\u6587\u4EF6\u5939\u4E0E\u7B5B\u9009",
          "aria-label": "\u6587\u4EF6\u5939\u4E0E\u7B5B\u9009",
          onClick: function() {
            openFolders(m, false);
          }
        }, iconLabel(h, m.folder && m.folder !== "INBOX" ? Folder2 : InboxIcon, label, { short: true })),
        h("button", {
          key: "search",
          className: "wbmlc-icon",
          "aria-label": "\u641C\u7D22\u90AE\u4EF6",
          title: "\u641C\u7D22\u90AE\u4EF6",
          onClick: function() {
            openFolders(m, true);
          }
        }, h(Search2, { size: 18, "aria-hidden": true })),
        h("button", {
          key: "more",
          className: "wbmlc-icon",
          "aria-label": "\u66F4\u591A\u64CD\u4F5C",
          title: "\u66F4\u591A",
          onClick: function() {
            openMenu(m);
          }
        }, "\u22EF")
      ]);
    }
    function listScreen(m, opts) {
      var h = m.h;
      opts = opts || {};
      var pager = paging(m);
      return h("div", { className: "wbmlc-screen", key: "list", "data-wb-layout": opts.layout }, [
        notices(m),
        bar(m, { count: opts.countInBar }),
        h("div", {
          className: "wbmlc-body",
          key: "body",
          ref: function(node) {
            m.st.listBody = node;
            m.st.pane = node;
          },
          onScroll: m.actions.rememberScroll
        }, listSection(m, { head: opts.head, rowLayout: opts.rowLayout })),
        pager ? h("div", { className: "wbmlc-foot", key: "foot" }, pager) : null
      ]);
    }
    function detailScreen(m, opts) {
      var h = m.h;
      opts = opts || {};
      var current = m.current;
      if (!current) return null;
      var prev = m.previous && !m.busy ? function() {
        m.actions.open(m.previous, true);
      } : null;
      var next = m.next && !m.busy ? function() {
        m.actions.open(m.next, true);
      } : null;
      return h("div", { className: "wbmlc-screen is-detail", key: "detail", "data-wb-layout": opts.layout }, [
        h("div", { className: "wbmlc-bar", key: "bar" }, [
          opts.back === false ? null : h("button", {
            key: "back",
            className: "wbmlc-icon",
            "aria-label": "\u8FD4\u56DE\u5217\u8868",
            onClick: m.actions.back
          }, h(GLYPHS2["arrow-left"], { size: 18, "aria-hidden": true })),
          h("strong", { className: "wbmlc-title", key: "t" }, current.subject || "\u65E0\u4E3B\u9898")
        ]),
        h("div", { className: "wbmlc-body", key: "body" }, h("div", { className: "wbml-state-box" }, detailNode(m, { compact: true }))),
        prev || next ? h("div", { className: "wbmlc-foot", key: "foot" }, [
          button(m, "\u4E0A\u4E00\u5C01", prev),
          button(m, "\u4E0B\u4E00\u5C01", next)
        ]) : null
      ]);
    }
    function narrowBar(m) {
      var h = m.h;
      if (m.bulk.selecting) {
        return h("div", { className: "wbmlc-bar is-selecting" }, [
          h("button", {
            key: "exit",
            className: "wbmlc-icon",
            "aria-label": "\u9000\u51FA\u9009\u62E9",
            onClick: m.bulk.toggleSelect
          }, "\xD7"),
          h("strong", { className: "wbmlc-title", key: "count" }, "\u5DF2\u9009 " + m.bulk.count + " \u5C01"),
          h("div", { className: "wbmlc-bulk-actions", key: "acts" }, [
            h("button", { key: "all", className: "wbmlc-textbtn", onClick: m.bulk.togglePage }, "\u5168\u9009"),
            h("button", {
              key: "archive",
              className: "wbmlc-textbtn",
              disabled: !m.bulk.archiveBox,
              title: m.bulk.archiveBox ? "\u79FB\u5230 " + m.bulk.archiveBox : "\u6CA1\u6709\u53EF\u8BC6\u522B\u7684\u5F52\u6863\u6587\u4EF6\u5939",
              onClick: m.bulk.archiveSelected
            }, "\u5F52\u6863"),
            h("button", { key: "trash", className: "wbmlc-textbtn is-danger", onClick: m.bulk.trashSelected }, "\u5220\u9664")
          ])
        ]);
      }
      var label = m.server ? "\u670D\u52A1\u5668\u641C\u7D22" : m.folder || (m.unified ? "\u7EDF\u4E00\u6536\u4EF6\u7BB1" : "\u5168\u90E8\u90AE\u4EF6");
      return h("div", { className: "wbmlc-bar" }, [
        h("button", {
          key: "folders",
          className: "wbmlc-folder",
          title: "\u6587\u4EF6\u5939\u4E0E\u7B5B\u9009",
          "aria-label": "\u6587\u4EF6\u5939\u4E0E\u7B5B\u9009",
          onClick: function() {
            openFolders(m, false);
          }
        }, iconLabel(h, m.folder && m.folder !== "INBOX" ? Folder2 : InboxIcon, label, { short: true })),
        h("button", {
          key: "search",
          className: "wbmlc-icon",
          "aria-label": "\u641C\u7D22\u90AE\u4EF6",
          title: "\u641C\u7D22\u90AE\u4EF6",
          onClick: function() {
            openFolders(m, true);
          }
        }, h(Search2, { size: 18, "aria-hidden": true })),
        h("button", {
          key: "more",
          className: "wbmlc-icon",
          "aria-label": "\u66F4\u591A\u64CD\u4F5C",
          title: "\u66F4\u591A",
          onClick: function() {
            openMenu(m);
          }
        }, "\u22EF")
      ]);
    }
    function detailMenuItems(m) {
      var current = m.current;
      var h = m.h;
      var items = [];
      items.push({
        key: "read",
        label: Session.isUnread(current) ? "\u6807\u4E3A\u5DF2\u8BFB" : "\u6807\u4E3A\u672A\u8BFB",
        icon: function() {
          return h(GLYPHS2.mail, { size: 16 });
        },
        onSelect: function() {
          m.actions.markRead(current, Session.isUnread(current));
        }
      });
      items.push({
        key: "star",
        label: Conv.flaggedOf(current) ? "\u53D6\u6D88\u661F\u6807" : "\u661F\u6807",
        icon: function() {
          return h(GLYPHS2.star, { size: 16 });
        },
        onSelect: function() {
          m.actions.star(current, !Conv.flaggedOf(current));
        }
      });
      if (m.archiveBox) {
        items.push({
          key: "archive",
          label: "\u5F52\u6863",
          icon: function() {
            return h(GLYPHS2["folder-input"], { size: 16 });
          },
          onSelect: function() {
            m.actions.archive(current);
          }
        });
      }
      items.push({
        key: "move",
        label: "\u79FB\u52A8\u5230\u6587\u4EF6\u5939\u2026",
        icon: function() {
          return h(GLYPHS2.folder, { size: 16 });
        },
        onSelect: function() {
          openFolders(m, false);
        }
      });
      return items;
    }
    function detailBody(m) {
      var h = m.h;
      var current = m.current;
      if (!current) return null;
      return detailPane(
        h,
        {
          current,
          compact: true,
          expandable: false,
          accountLabel: Reader.accountLabel(m.accounts, current),
          time: C.fmtTime(current.dateAt, m.lang),
          back: m.actions.back,
          expanded: m.expanded,
          toggle: m.actions.toggleExpanded,
          previous: null,
          next: null
        },
        null,
        h("div", { className: "wbml-detail-content", key: current.id }, bodyNode(m))
      );
    }
    function DetailScreen(props) {
      var m = props.m;
      var opts = props.opts || {};
      var h = m.h;
      var React = m.React;
      var menuState = React.useState(null);
      var menu = menuState[0], setMenu = menuState[1];
      var current = m.current;
      if (!current) return null;
      var layout = opts.layout || "narrow";
      var closeMenu = function() {
        setMenu(null);
      };
      return h("div", { className: "wbmlc-screen is-detail wbmlc-detail-" + layout, "data-wb-layout": layout }, [
        h("div", { className: "wbmlc-bar", key: "bar" }, [
          h("button", {
            key: "back",
            className: "wbmlc-icon",
            "aria-label": "\u8FD4\u56DE\u5217\u8868",
            onClick: m.actions.back
          }, h(GLYPHS2["arrow-left"], { size: 18, "aria-hidden": true })),
          h("strong", { className: "wbmlc-title wbmlc-detail-sender", key: "t" }, Session.sender(current)),
          h("button", {
            key: "star",
            className: "wbmlc-icon" + (Conv.flaggedOf(current) ? " is-on" : ""),
            "aria-label": Conv.flaggedOf(current) ? "\u53D6\u6D88\u661F\u6807" : "\u661F\u6807",
            "aria-pressed": Conv.flaggedOf(current) ? "true" : "false",
            onClick: function() {
              m.actions.star(current, !Conv.flaggedOf(current));
            }
          }, GLYPHS2.star ? h(GLYPHS2.star, { size: 18 }) : "\u2605"),
          h("button", {
            key: "more",
            className: "wbmlc-icon",
            "aria-label": "\u66F4\u591A\u64CD\u4F5C",
            onClick: function(event) {
              var r = event.currentTarget.getBoundingClientRect();
              setMenu({ x: r.right - 8, y: r.bottom + 8 });
            }
          }, "\u22EF")
        ]),
        h(
          "div",
          { className: "wbmlc-detail-scroll", key: "body" },
          h("div", { className: "wbml-state-box" }, detailBody(m))
        ),
        h("div", { className: "wbmlc-detail-actions", key: "foot" }, [
          h("button", { key: "reply", className: "wbmlc-reply", onClick: function() {
            openCompose(m, "reply");
          } }, "\u56DE\u590D"),
          h("button", { key: "forward", className: "wbmlc-reply is-quiet", onClick: function() {
            openCompose(m, "forward");
          } }, "\u8F6C\u53D1")
        ]),
        menu ? h(QM.QuickMenu, {
          h,
          React,
          x: menu.x,
          y: menu.y,
          width: 190,
          label: "\u90AE\u4EF6\u64CD\u4F5C",
          items: detailMenuItems(m).map(function(item) {
            return Object.assign({}, item, {
              onSelect: function() {
                closeMenu();
                item.onSelect();
              }
            });
          }),
          onClose: closeMenu
        }) : null
      ]);
    }
    function detailScreen(m, opts) {
      return m.h(DetailScreen, { m, opts: opts || {} });
    }
    function openCompose(m, mode) {
      var CM = require_compose_model();
      var d = CM.initial(mode, m.current, m.bodyData, m.accounts);
      var store = ReplyTools.createFooterStore();
      var id = "mail-compose-" + mode;
      m.panels.push({
        id,
        kind: "full",
        title: CM.labels[mode] || "\u5199\u4FE1",
        render: function() {
          return m.h(
            "div",
            { className: "wbmlc-compose-screen" },
            ReplyTools.Editor({
              h: m.h,
              React: m.React,
              api: m.api,
              draftKey: d.key,
              key: d.key,
              initial: d,
              accounts: m.accounts,
              footerStore: store,
              hideActions: true,
              onSent: function() {
                m.panels.pop(id);
                m.st.notice = { kind: "ok", text: "\u5DF2\u53D1\u9001" };
                m.actions.refreshList();
              }
            })
          );
        },
        footer: function() {
          return ReplyTools.ComposeFooter({ h: m.h, React: m.React, store });
        }
      });
    }
    function screenShell(m, screen) {
      return m.h(PS.PanelHost, { h: m.h, React: m.React, store: m.panels }, screen);
    }
    module2.exports = {
      screenShell,
      button,
      notices,
      paneHead,
      listRows,
      listSection,
      paging,
      bodyNode,
      detailNode,
      detailBody,
      railNode,
      openFolders,
      openMenu,
      menuSheet,
      bar,
      narrowBar,
      openCompose,
      detailMenuItems,
      listScreen,
      detailScreen
    };
  }
});

// packages/addons/mail/client/views/messages.cjs
var require_messages = __commonJS({
  "packages/addons/mail/client/views/messages.cjs"(exports2, module2) {
    "use strict";
    var P = require_parts();
    var Session = require_session();
    module2.exports = function MessagesWide(props) {
      var m = Session.useMessages(props);
      var h = m.h;
      var layout = "wbml-layout" + (m.current ? " has-detail" : "") + (m.current && m.expanded ? " is-expanded" : "");
      return h(
        "div",
        { className: "wbml-shell wbml-shell-wide wbml-page is-split wb-fill", "data-wb-layout": "wide" },
        // 页内不再重复渲染「邮件」大标题：宿主顶栏已有视图名，这里只保留一个可访问名。
        h("h2", { className: "wbml-sr-only" }, "\u90AE\u4EF6"),
        P.notices(m),
        h(
          "div",
          { className: layout },
          P.railNode(m),
          P.listSection(m, {
            head: "full",
            toolbar: true,
            paging: true,
            rowLayout: "wide",
            paneRef: function(node) {
              m.st.pane = node;
            }
          }),
          P.detailNode(m)
        )
      );
    };
  }
});

// packages/addons/mail/client/views/shell/mid.cjs
var require_mid = __commonJS({
  "packages/addons/mail/client/views/shell/mid.cjs"(exports2, module2) {
    "use strict";
    var P = require_parts();
    var Session = require_session();
    module2.exports = function MessagesMid(props) {
      var m = Session.useMessages(props);
      var h = m.h;
      return P.screenShell(m, h(
        "div",
        {
          className: "wbml-shell wbml-shell-mid wbml-page is-split wb-fill",
          "data-wb-layout": "mid"
        },
        h("h2", { className: "sr-only" }, "\u90AE\u4EF6"),
        P.notices(m),
        h(
          "div",
          { className: "wbml-layout wbml-layout-mid" + (m.current ? " has-detail" : "") },
          P.railNode(m),
          h(
            "div",
            { className: "wbml-mid-list" },
            P.listSection(m, {
              head: "full",
              toolbar: true,
              paging: true,
              rowLayout: "conv-compact",
              paneRef: function(node) {
                m.st.pane = node;
              }
            })
          ),
          h(
            "div",
            { className: "wbml-mid-detail" },
            m.current ? P.detailScreen(m, { layout: "mid", back: false }) : h("div", { className: "wbmlc-detail-empty" }, [
              h("strong", { key: "t" }, "\u9009\u4E00\u5C01\u90AE\u4EF6"),
              h("span", { key: "s" }, "\u9605\u8BFB\u4E0E\u672C\u5C01\u64CD\u4F5C\u90FD\u5728\u8FD9\u91CC")
            ])
          )
        )
      ));
    };
  }
});

// packages/addons/mail/client/views/shell/compact.cjs
var require_compact = __commonJS({
  "packages/addons/mail/client/views/shell/compact.cjs"(exports2, module2) {
    "use strict";
    var P = require_parts();
    var Session = require_session();
    module2.exports = function MessagesCompact(props) {
      var m = Session.useMessages(props);
      var h = m.h;
      return P.screenShell(m, h(
        "div",
        { className: "wbml-shell wbml-shell-compact", "data-wb-layout": "compact" },
        h(
          "div",
          { className: "wbmlc-screen wbmlc-split", "data-wb-layout": "compact" },
          P.notices(m),
          h(
            "div",
            { className: "wbmlc-split-body" },
            h(
              "section",
              { className: "wbmlc-listcol", "aria-label": "\u90AE\u4EF6\u5217\u8868" },
              P.narrowBar(m),
              h(
                "div",
                {
                  className: "wbmlc-body",
                  key: "body",
                  ref: function(node) {
                    m.st.listBody = node;
                    m.st.pane = node;
                  },
                  onScroll: m.actions.rememberScroll
                },
                m.bulk.selecting ? m.bulk.toolbar : null,
                P.listSection(m, { head: "none", rowLayout: "conv-compact" }),
                P.paging(m)
              )
            ),
            h(
              "section",
              { className: "wbmlc-detailcol", "aria-label": "\u90AE\u4EF6\u8BE6\u60C5" },
              m.current ? P.detailScreen(m, { layout: "compact", back: false }) : h("div", { className: "wbmlc-detail-empty" }, [
                h("strong", { key: "t" }, "\u9009\u4E00\u5C01\u90AE\u4EF6"),
                h("span", { key: "s" }, "\u5DE6\u4FA7\u5217\u8868\u70B9\u9009\u540E\u5728\u8FD9\u91CC\u9605\u8BFB")
              ])
            )
          )
        )
      ));
    };
  }
});

// packages/addons/mail/client/views/shell/narrow.cjs
var require_narrow = __commonJS({
  "packages/addons/mail/client/views/shell/narrow.cjs"(exports2, module2) {
    "use strict";
    var P = require_parts();
    var Session = require_session();
    module2.exports = function MessagesNarrow(props) {
      var m = Session.useMessages(props);
      var h = m.h;
      if (m.current) return P.screenShell(m, P.detailScreen(m, { layout: "narrow" }));
      return P.screenShell(m, h(
        "div",
        { className: "wbml-shell wbml-shell-narrow", "data-wb-layout": "narrow" },
        h(
          "div",
          { className: "wbmlc-screen", "data-wb-layout": "narrow" },
          P.notices(m),
          P.narrowBar(m),
          h(
            "div",
            {
              className: "wbmlc-body",
              key: "body",
              ref: function(node) {
                m.st.listBody = node;
                m.st.pane = node;
              },
              onScroll: m.actions.rememberScroll
            },
            m.bulk.selecting ? m.bulk.toolbar : null,
            P.listSection(m, { head: "none", rowLayout: "conv" }),
            P.paging(m)
          )
        )
      ));
    };
  }
});

// packages/addons/mail/client/views/shell/compose-mid.cjs
var require_compose_mid = __commonJS({
  "packages/addons/mail/client/views/shell/compose-mid.cjs"(exports2, module2) {
    "use strict";
    var CP = require_compose_parts();
    module2.exports = function ComposeMid(props) {
      var c = CP.useCompose(props);
      var h = c.h;
      var R = c.React;
      var storeRef = R.useRef(null);
      if (!storeRef.current) storeRef.current = CP.createFooterStore();
      var store = storeRef.current;
      return h(
        "div",
        { className: "wbml-shell wbml-shell-compose wbml-shell-compose-mid", "data-wb-layout": "mid" },
        h(
          "div",
          { className: "wbmlc-screen wbmlc-compose", "data-wb-layout": "mid" },
          h(
            "div",
            { className: "wbmlc-bar", key: "bar" },
            h("strong", { className: "wbmlc-title" }, "\u5199\u4FE1")
          ),
          h(
            "div",
            { className: "wbmlc-body wbmlc-compose-body", key: "body" },
            CP.statusNotice(c),
            CP.errorNotice(c),
            h(
              "div",
              { className: "wbml-compose-midgrid" },
              h(
                "div",
                { className: "wbml-compose-midmain" },
                CP.draftPicker(c),
                CP.editorNode(c, { footerStore: store, hideActions: true })
              ),
              h("aside", { className: "wbml-compose-midlog", "aria-label": "\u6295\u9012\u8BB0\u5F55" }, CP.logNode(c, void 0, { open: true }))
            )
          ),
          h(
            "div",
            { className: "wbmlc-foot wbmlc-sendbar", key: "foot" },
            CP.composeFooter(c, store)
          )
        )
      );
    };
  }
});

// packages/addons/mail/client/views/shell/compose-compact.cjs
var require_compose_compact = __commonJS({
  "packages/addons/mail/client/views/shell/compose-compact.cjs"(exports2, module2) {
    "use strict";
    var CP = require_compose_parts();
    module2.exports = function ComposeCompact(props) {
      var c = CP.useCompose(props);
      var h = c.h;
      var R = c.React;
      var storeRef = R.useRef(null);
      if (!storeRef.current) storeRef.current = CP.createFooterStore();
      var store = storeRef.current;
      return h(
        "div",
        { className: "wbml-shell wbml-shell-compose wbml-shell-compose-compact", "data-wb-layout": "compact" },
        h(
          "div",
          { className: "wbmlc-screen wbmlc-compose", "data-wb-layout": "compact" },
          h(
            "div",
            { className: "wbmlc-body wbmlc-compose-body", key: "body" },
            CP.statusNotice(c),
            CP.errorNotice(c),
            h(
              "div",
              { className: "wbml-compose-stack" },
              CP.draftPicker(c),
              CP.editorNode(c, { footerStore: store, hideActions: true }),
              CP.logNode(c)
            )
          ),
          h(
            "div",
            { className: "wbmlc-foot wbmlc-sendbar", key: "foot" },
            CP.composeFooter(c, store)
          )
        )
      );
    };
  }
});

// packages/addons/mail/client/views/shell/compose-narrow.cjs
var require_compose_narrow = __commonJS({
  "packages/addons/mail/client/views/shell/compose-narrow.cjs"(exports2, module2) {
    "use strict";
    var CP = require_compose_parts();
    module2.exports = function ComposeNarrow(props) {
      var c = CP.useCompose(props);
      var h = c.h;
      var R = c.React;
      var storeRef = R.useRef(null);
      if (!storeRef.current) storeRef.current = CP.createFooterStore();
      var store = storeRef.current;
      return h(
        "div",
        { className: "wbml-shell wbml-shell-compose wbml-shell-compose-narrow", "data-wb-layout": "narrow" },
        h(
          "div",
          { className: "wbmlc-screen wbmlc-compose", "data-wb-layout": "narrow" },
          h(
            "div",
            { className: "wbmlc-bar", key: "bar" },
            h("strong", { className: "wbmlc-title" }, "\u5199\u4FE1")
          ),
          h(
            "div",
            { className: "wbmlc-body wbmlc-compose-body", key: "body" },
            CP.errorNotice(c),
            CP.statusNotice(c),
            CP.draftPicker(c),
            CP.editorNode(c, { footerStore: store, hideActions: true })
          ),
          h(
            "div",
            { className: "wbmlc-foot wbmlc-sendbar", key: "foot" },
            CP.composeFooter(c, store)
          )
        )
      );
    };
  }
});

// packages/addons/mail/client/ui/provider-util.cjs
var require_provider_util = __commonJS({
  "packages/addons/mail/client/ui/provider-util.cjs"(exports2, module2) {
    "use strict";
    function domainOf(email) {
      var raw = String(email || "").trim().toLowerCase();
      var at = raw.lastIndexOf("@");
      if (at < 0) return "";
      return raw.slice(at + 1).replace(/\.+$/, "");
    }
    function localOf(email) {
      var raw = String(email || "").trim();
      var at = raw.lastIndexOf("@");
      return at < 0 ? raw : raw.slice(0, at);
    }
    function list(table) {
      return table && table.providers || [];
    }
    function providerById(table, id) {
      var arr = list(table);
      for (var i = 0; i < arr.length; i += 1) if (arr[i].id === id) return arr[i];
      return null;
    }
    function detect(table, email) {
      var domain = domainOf(email);
      if (!domain) return null;
      var best = null;
      var arr = list(table);
      for (var i = 0; i < arr.length; i += 1) {
        var domains = arr[i].domains || [];
        for (var j = 0; j < domains.length; j += 1) {
          var d = domains[j];
          if (domain !== d && domain.slice(-(d.length + 1)) !== "." + d) continue;
          if (!best || d.length > best.domain.length) best = { id: arr[i].id, domain: d };
        }
      }
      return best;
    }
    function hostOf(tpl, domain) {
      return String(tpl || "").replace("{domain}", domain);
    }
    function presetFor(table, id, email) {
      var p = providerById(table, id);
      if (!p) return null;
      var domain = domainOf(email) || p.domains && p.domains[0] || "";
      return {
        provider: p.id,
        imapHost: hostOf(p.imapHost, domain),
        imapPort: p.imapPort,
        imapTls: p.imapTls,
        smtpHost: hostOf(p.smtpHost, domain),
        smtpPort: p.smtpPort,
        smtpTls: p.smtpTls,
        username: p.usernameMode === "local" ? localOf(email) : String(email || "").trim()
      };
    }
    function labelOf(provider, lang) {
      if (!provider) return "";
      var l = provider.label || {};
      return lang === "en" ? l.en || l.zh || provider.id : l.zh || l.en || provider.id;
    }
    function hintOf(provider, lang) {
      if (!provider) return "";
      var h = provider.hint || {};
      return lang === "en" ? h.en || h.zh || "" : h.zh || h.en || "";
    }
    module2.exports = {
      domainOf,
      localOf,
      providerById,
      detect,
      presetFor,
      labelOf,
      hintOf
    };
  }
});

// packages/addons/mail/client/ui/vault-gate.cjs
var require_vault_gate = __commonJS({
  "packages/addons/mail/client/ui/vault-gate.cjs"(exports2, module2) {
    "use strict";
    function t(lang, zh, en) {
      return lang === "en" ? en : zh;
    }
    module2.exports = function VaultGate(props) {
      var h = props.h;
      var C = props.C;
      var lang = props.lang;
      var vault = props.vault || "loading";
      if (vault === "ready" || vault === "loading") return null;
      var SecretField = props.SecretField;
      var busy = !!props.busy;
      function secret(value, onChange, show, onToggle, id, autoComplete) {
        return h(SecretField, {
          h,
          value,
          onChange,
          show,
          onToggle,
          id,
          autoComplete,
          disabled: busy,
          showLabel: t(lang, "\u663E\u793A\u660E\u6587", "Show plain text"),
          hideLabel: t(lang, "\u9690\u85CF\u660E\u6587", "Hide plain text")
        });
      }
      var body;
      if (vault === "missing") {
        body = h(
          "div",
          { className: "wbml-gate" },
          h("div", { className: "wbml-gate-title" }, t(lang, "\u4FDD\u9669\u7BB1\u63D2\u4EF6\u672A\u5B89\u88C5", "Vault plugin is not installed")),
          h(
            "p",
            { className: "wbml-gate-text" },
            t(
              lang,
              "\u90AE\u4EF6\u6388\u6743\u7801\u53EA\u80FD\u4FDD\u5B58\u5728\u4FDD\u9669\u7BB1\u91CC\u3002\u5148\u5B89\u88C5\u5E76\u521D\u59CB\u5316\u300C\u51ED\u636E\u4FDD\u9669\u7BB1\u300D\u63D2\u4EF6\uFF0C\u518D\u56DE\u5230\u672C\u9875\u9009\u62E9\u51ED\u636E\u3002",
              "Mail credentials can only live in the vault. Install and initialise the Vault plugin, then come back and pick one."
            )
          ),
          h(
            "button",
            { type: "button", className: "wbml-btn", onClick: props.onRetry },
            t(lang, "\u91CD\u65B0\u68C0\u6D4B", "Check again")
          )
        );
      } else if (vault === "init") {
        body = h(
          "div",
          { className: "wbml-gate" },
          h("div", { className: "wbml-gate-title" }, t(lang, "\u4FDD\u9669\u7BB1\u8FD8\u6CA1\u6709\u4E3B\u53E3\u4EE4", "The vault has no master password yet")),
          h(
            "p",
            { className: "wbml-gate-text" },
            t(
              lang,
              "\u8BBE\u7F6E\u4E00\u4E2A\u4E3B\u53E3\u4EE4\uFF08\u81F3\u5C11 12 \u4F4D\uFF09\uFF0C\u7528\u4E8E\u52A0\u5BC6\u8FD9\u53F0\u673A\u5668\u4E0A\u7684\u6240\u6709\u51ED\u636E\u3002\u8BBE\u7F6E\u540E\u4E0D\u80FD\u627E\u56DE\uFF0C\u8BF7\u8BB0\u7262\u3002",
              "Set a master password (12+ characters) that encrypts every credential on this machine. It cannot be recovered, so keep it safe."
            )
          ),
          h("div", { className: "wbml-gate-row" }, secret(props.pass, props.onPass, props.showPass, props.onTogglePass, "wbml-vault-pass", "new-password")),
          h("div", { className: "wbml-gate-row" }, secret(props.pass2, props.onPass2, props.showPass2, props.onTogglePass2, "wbml-vault-pass2", "new-password")),
          h(
            "button",
            { type: "button", className: "wbml-btn primary", disabled: busy, onClick: props.onSubmit },
            busy ? t(lang, "\u5904\u7406\u4E2D\u2026", "Working\u2026") : t(lang, "\u521D\u59CB\u5316\u4FDD\u9669\u7BB1\u5E76\u7EE7\u7EED", "Initialize vault and continue")
          )
        );
      } else {
        body = h(
          "div",
          { className: "wbml-gate" },
          h("div", { className: "wbml-gate-title" }, t(lang, "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A", "The vault is locked")),
          h("p", { className: "wbml-gate-text" }, t(lang, "\u8F93\u5165\u4E3B\u53E3\u4EE4\u89E3\u9501\u540E\u5373\u53EF\u4FDD\u5B58\u8D26\u6237\u3002", "Unlock with your master password to save the account.")),
          h("div", { className: "wbml-gate-row" }, secret(props.pass, props.onPass, props.showPass, props.onTogglePass, "wbml-vault-pass", "current-password")),
          h(
            "button",
            { type: "button", className: "wbml-btn primary", disabled: busy, onClick: props.onSubmit },
            busy ? t(lang, "\u89E3\u9501\u4E2D\u2026", "Unlocking\u2026") : t(lang, "\u89E3\u9501\u5E76\u7EE7\u7EED", "Unlock and continue")
          )
        );
      }
      return h("div", { className: "wbml-gate-wrap" }, body, props.error ? h(C.Notice, { h, text: props.error, kind: "warn" }) : null);
    };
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

// packages/addons/mail/client/ui/set-picker.cjs
var require_set_picker = __commonJS({
  "packages/addons/mail/client/ui/set-picker.cjs"(exports2, module2) {
    "use strict";
    var FilterChecklist = require_filter_checklist();
    function t(lang, zh, en) {
      return lang === "en" ? en : zh;
    }
    module2.exports = function SetPicker(props) {
      var h = props.h;
      var C = props.C;
      var api = props.api;
      var lang = props.lang || "zh";
      var React = props.React || require("react");
      var vault = props.vault || "ready";
      var disabled = props.disabled === true;
      var S = React.useState;
      var openS = S(false);
      var qS = S("");
      var rowsS = S([]);
      var loadS = S(false);
      var errS = S("");
      var knownS = S({});
      var boxRef = React.useRef ? React.useRef(null) : { current: null };
      var open = openS[0];
      var rows = rowsS[0];
      var value = String(props.value || "");
      function call(query) {
        return C.call(api, "vault.setList", { type: "account", q: query || "" }).then(function(r) {
          var items = (r && Array.isArray(r.items) ? r.items : []).map(function(x) {
            return { id: x.id, name: x.name, secretCount: x.secretCount || 0 };
          });
          return items;
        });
      }
      function remember(items) {
        knownS[1](function(prev) {
          var next = Object.assign({}, prev);
          items.forEach(function(x) {
            next[x.id] = x;
          });
          return next;
        });
      }
      var canRead = vault !== "loading" && vault !== "missing";
      React.useEffect(function() {
        if (!canRead) return;
        var alive = true;
        loadS[1](true);
        call("").then(function(items) {
          if (!alive) return;
          rowsS[1](items);
          remember(items);
          loadS[1](false);
        }).catch(function(e) {
          if (!alive) return;
          loadS[1](false);
          errS[1](C.errText(e));
        });
        return function() {
          alive = false;
        };
      }, [vault, canRead]);
      React.useEffect(function() {
        if (!open) return;
        var alive = true;
        loadS[1](true);
        errS[1]("");
        var timer = setTimeout(function() {
          call(qS[0]).then(function(items) {
            if (!alive) return;
            rowsS[1](items);
            remember(items);
            loadS[1](false);
          }).catch(function(e) {
            if (!alive) return;
            rowsS[1]([]);
            loadS[1](false);
            errS[1](C.errText(e));
          });
        }, 180);
        return function() {
          alive = false;
          clearTimeout(timer);
        };
      }, [open, qS[0]]);
      React.useEffect(function() {
        if (!open) return;
        function onDown(e) {
          var box = boxRef.current;
          if (box && !box.contains(e.target)) openS[1](false);
        }
        function onKey(e) {
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            openS[1](false);
          }
        }
        document.addEventListener("mousedown", onDown);
        document.addEventListener("keydown", onKey);
        return function() {
          document.removeEventListener("mousedown", onDown);
          document.removeEventListener("keydown", onKey);
        };
      }, [open]);
      var picked = knownS[0][value] || null;
      var missing = !!value && !picked && !loadS[0];
      var label = !value ? t(lang, "\u9009\u62E9\u96C6\u5408\uFF08\u542B\u8D26\u53F7\u51ED\u636E\uFF09", "Choose a set with an account") : picked ? picked.name + (picked.secretCount ? " \xB7 " + picked.secretCount + " \u6761\u51ED\u636E" : "") : t(lang, "\u96C6\u5408 " + value.slice(0, 8), "Set " + value.slice(0, 8));
      if (vault === "missing") {
        return h(
          "div",
          { className: "wbml-picker" },
          h(
            "div",
            { className: "wbml-picker-note", role: "status" },
            t(
              lang,
              "\u6CA1\u6709\u68C0\u6D4B\u5230\u51ED\u636E\u4FDD\u9669\u7BB1\uFF0C\u65E0\u6CD5\u9009\u62E9\u96C6\u5408\u3002\u5B89\u88C5\u5E76\u521D\u59CB\u5316\u4FDD\u9669\u7BB1\u540E\u5237\u65B0\u672C\u9875\u3002",
              "No vault plugin detected. Install and initialise the vault, then reload."
            )
          )
        );
      }
      if (vault === "loading") {
        return h(
          "div",
          { className: "wbml-picker" },
          h("div", { className: "wbml-picker-note", role: "status" }, t(lang, "\u6B63\u5728\u68C0\u67E5\u4FDD\u9669\u7BB1\u72B6\u6001\u2026", "Checking the vault\u2026"))
        );
      }
      function pick(id) {
        var item = knownS[0][id] || rows.filter(function(x) {
          return x.id === id;
        })[0] || null;
        openS[1](false);
        if (props.onChange) props.onChange(id, item);
      }
      function goVault() {
        openS[1](false);
        var host = typeof window !== "undefined" ? window.__WB_HOST__ : null;
        if (host && typeof host.navigateAddon === "function") host.navigateAddon("wb-addon-vault");
      }
      var emptyText = qS[0] ? t(lang, "\u6CA1\u6709\u5339\u914D\u7684\u8D26\u53F7\u96C6\u5408", "No matching account set") : t(lang, "\u8FD8\u6CA1\u6709\u8D26\u53F7\u96C6\u5408", "No account sets yet");
      return h(
        "div",
        { className: "wbml-picker", ref: boxRef },
        h(
          "button",
          {
            type: "button",
            className: "wbml-picker-trigger" + (value && !missing ? " is-set" : "") + (missing ? " is-missing" : ""),
            disabled,
            "aria-haspopup": "listbox",
            "aria-expanded": open ? "true" : "false",
            onClick: function() {
              openS[1](!open);
            }
          },
          h("span", { className: "wbml-picker-label" }, label),
          h("span", { className: "wbml-picker-caret", "aria-hidden": "true" }, "\u25BE")
        ),
        missing ? h(
          "p",
          { className: "wbml-picker-warn" },
          t(lang, "\u539F\u8D26\u53F7\u96C6\u5408\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9", "The bound account set is gone \u2014 pick another one")
        ) : null,
        open ? h(
          "div",
          { className: "wbml-picker-panel", role: "listbox", "aria-label": t(lang, "\u9009\u62E9\u96C6\u5408\uFF08\u542B\u8D26\u53F7\u51ED\u636E\uFF09", "Choose a set with an account") },
          h(FilterChecklist, {
            mode: "single",
            items: rows.map(function(x) {
              return { id: x.id, name: x.name, meta: t(lang, x.secretCount + " \u6761\u51ED\u636E", x.secretCount + " credentials") };
            }),
            selected: value ? [value] : [],
            onPick: pick,
            query: qS[0],
            onQuery: function(v) {
              qS[1](v);
            },
            title: t(lang, "\u51ED\u636E\u96C6\u5408", "Credential sets"),
            total: rows.length,
            searchPlaceholder: t(lang, "\u641C\u7D22\u96C6\u5408\u540D", "Search set name"),
            groupLabel: t(lang, "\u51ED\u636E\u96C6\u5408", "Credential sets"),
            loading: loadS[0],
            emptyText,
            noMatchText: t(lang, "\u6CA1\u6709\u5339\u914D\u7684\u96C6\u5408", "No matching set"),
            loadingText: t(lang, "\u52A0\u8F7D\u4E2D\u2026", "Loading\u2026"),
            disabled
          }),
          errS[0] ? h(C.Notice, { h, kind: "error", text: errS[0] }) : null,
          !rows.length && !loadS[0] ? h(
            "div",
            { className: "wbml-picker-empty" },
            h("span", null, t(lang, "\u8FD8\u6CA1\u6709\u96C6\u5408\uFF0C\u53BB\u4FDD\u9669\u7BB1\u65B0\u5EFA\u4E00\u4E2A\u5E76\u653E\u5165\u4E00\u6761\u300C\u8D26\u53F7\u300D\u7C7B\u578B\u7684\u51ED\u636E", "No sets yet \u2014 create one in the vault and add an account credential")),
            h(
              "button",
              { type: "button", className: "wbml-btn", onClick: goVault },
              t(lang, "\u53BB\u4FDD\u9669\u7BB1", "Open vault")
            )
          ) : null
        ) : null
      );
    };
  }
});

// packages/addons/mail/client/ui/secret-picker.cjs
var require_secret_picker = __commonJS({
  "packages/addons/mail/client/ui/secret-picker.cjs"(exports2, module2) {
    "use strict";
    var FilterChecklist = require_filter_checklist();
    var PAGE = 20;
    var KIND_LABEL = {
      password: "\u5BC6\u7801",
      phone: "\u624B\u673A\u53F7",
      id_card: "\u8EAB\u4EFD\u8BC1\u53F7",
      token: "Token | Key",
      app_password: "\u6388\u6743\u7801",
      text: "\u6587\u672C",
      other: "\u5176\u5B83"
    };
    var KIND_LABEL_EN = {
      password: "Password",
      phone: "Phone",
      id_card: "ID card",
      token: "Token | Key",
      app_password: "App password",
      text: "Text",
      other: "Other"
    };
    function t(lang, zh, en) {
      return lang === "en" ? en : zh;
    }
    function kindText(lang, kind) {
      var map = lang === "en" ? KIND_LABEL_EN : KIND_LABEL;
      return map[kind] || kind || t(lang, "\u51ED\u636E", "Credential");
    }
    function metaOf(item) {
      var m = item && item.meta;
      if (!m || typeof m !== "object") return "";
      var u = m.username || m.user || m.login || "";
      return typeof u === "string" ? u : "";
    }
    module2.exports = function SecretPicker(props) {
      var h = props.h;
      var C = props.C;
      var api = props.api;
      var lang = props.lang || "zh";
      var React = props.React || require("react");
      var vault = props.vault || "ready";
      var disabled = props.disabled === true;
      var accountSetId = String(props.accountSetId || "").trim();
      var S = React.useState;
      var openS = S(false);
      var qS = S("");
      var rowsS = S([]);
      var allS = S([]);
      var pageS = S(1);
      var loadS = S(false);
      var errS = S("");
      var knownS = S({});
      var boxRef = React.useRef ? React.useRef(null) : { current: null };
      var open = openS[0];
      var rows = rowsS[0];
      var all = allS[0];
      var value = String(props.value || "");
      function call(query) {
        if (accountSetId) {
          return C.call(api, "vault.setGet", { id: accountSetId }).then(function(r) {
            var set = r && r.result !== void 0 ? r.result : r;
            var secrets = set && Array.isArray(set.secrets) ? set.secrets : [];
            var q = String(query || "").trim().toLowerCase();
            return secrets.filter(function(x) {
              if (!q) return true;
              return (String(x.name || "") + " " + String(x.kind || "")).toLowerCase().indexOf(q) >= 0;
            }).map(function(x) {
              return { id: x.id, name: x.name, kind: x.kind, meta: x.meta };
            });
          });
        }
        return C.call(api, "vault.secretList", { q: query || "" }).then(function(r) {
          var items = (r && Array.isArray(r.items) ? r.items : []).map(function(x) {
            return { id: x.id, name: x.name, kind: x.kind, meta: x.meta };
          });
          return items;
        });
      }
      function remember(items) {
        knownS[1](function(prev) {
          var next = Object.assign({}, prev);
          items.forEach(function(x) {
            next[x.id] = x;
          });
          return next;
        });
      }
      React.useEffect(function() {
        if (vault !== "ready") return;
        var alive = true;
        loadS[1](true);
        call("").then(function(items) {
          if (!alive) return;
          allS[1](items);
          remember(items);
          loadS[1](false);
        }).catch(function(e) {
          if (!alive) return;
          loadS[1](false);
          errS[1](C.errText(e));
        });
        return function() {
          alive = false;
        };
      }, [vault, accountSetId]);
      React.useEffect(function() {
        if (!open) return;
        var alive = true;
        loadS[1](true);
        errS[1]("");
        var timer = setTimeout(function() {
          call(qS[0]).then(function(items) {
            if (!alive) return;
            rowsS[1](items);
            pageS[1](1);
            remember(items);
            loadS[1](false);
          }).catch(function(e) {
            if (!alive) return;
            rowsS[1]([]);
            loadS[1](false);
            errS[1](C.errText(e));
          });
        }, 180);
        return function() {
          alive = false;
          clearTimeout(timer);
        };
      }, [open, qS[0], accountSetId]);
      React.useEffect(function() {
        if (!open) return;
        function onDown(e) {
          var box = boxRef.current;
          if (box && !box.contains(e.target)) openS[1](false);
        }
        function onKey(e) {
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            openS[1](false);
          }
        }
        document.addEventListener("mousedown", onDown);
        document.addEventListener("keydown", onKey);
        return function() {
          document.removeEventListener("mousedown", onDown);
          document.removeEventListener("keydown", onKey);
        };
      }, [open]);
      var known = knownS[0];
      var picked = known[value] || null;
      var missing = !!value && !picked && !loadS[0];
      var label = !value ? accountSetId ? t(lang, "\u9009\u62E9\u96C6\u5408\u91CC\u7684\u6388\u6743\u7801", "Choose a credential in this set") : t(lang, "\u9009\u62E9\u4FDD\u9669\u7BB1\u51ED\u636E", "Choose a vault credential") : picked ? picked.name + " \xB7 " + kindText(lang, picked.kind) : t(lang, "\u51ED\u636E " + value.slice(0, 8), "Credential " + value.slice(0, 8));
      if (vault === "missing") {
        return h(
          "div",
          { className: "wbml-picker" },
          h(
            "div",
            { className: "wbml-picker-note", role: "status" },
            t(
              lang,
              "\u6CA1\u6709\u68C0\u6D4B\u5230\u51ED\u636E\u4FDD\u9669\u7BB1\uFF0C\u65E0\u6CD5\u9009\u62E9\u51ED\u636E\u3002\u5B89\u88C5\u5E76\u521D\u59CB\u5316\u4FDD\u9669\u7BB1\u540E\u5237\u65B0\u672C\u9875\u3002",
              "No vault plugin detected. Install and initialise the vault, then reload."
            )
          )
        );
      }
      if (vault === "locked" || vault === "init" || vault === "loading") {
        return h(
          "div",
          { className: "wbml-picker" },
          h(
            "div",
            { className: "wbml-picker-note", role: "status" },
            vault === "loading" ? t(lang, "\u6B63\u5728\u68C0\u67E5\u4FDD\u9669\u7BB1\u72B6\u6001\u2026", "Checking the vault\u2026") : t(
              lang,
              "\u4FDD\u9669\u7BB1\u5DF2\u9501\u5B9A\u6216\u672A\u521D\u59CB\u5316\uFF0C\u5148\u5728\u90A3\u91CC\u5EFA\u597D\u51ED\u636E\uFF1B\u89E3\u9501\u540E\u5373\u53EF\u5728\u8FD9\u91CC\u9009\u62E9\u3002",
              "The vault is locked or uninitialised \u2014 create the credential there first, then unlock to pick it."
            )
          )
        );
      }
      var shown = rows.slice(0, pageS[0] * PAGE);
      var hasMore = pageS[0] * PAGE < rows.length;
      var noRows = !loadS[0] && !rows.length;
      function pick(id) {
        var item = known[id] || null;
        openS[1](false);
        if (props.onChange) props.onChange(id, item);
      }
      function goVault() {
        openS[1](false);
        var host = typeof window !== "undefined" ? window.__WB_HOST__ : null;
        if (host && typeof host.navigateAddon === "function") host.navigateAddon("wb-addon-vault");
      }
      return h(
        "div",
        { className: "wbml-picker", ref: boxRef },
        h(
          "button",
          {
            type: "button",
            className: "wbml-picker-trigger" + (value && !missing ? " is-set" : "") + (missing ? " is-missing" : ""),
            disabled,
            "aria-haspopup": "listbox",
            "aria-expanded": open ? "true" : "false",
            onClick: function() {
              openS[1](!open);
            }
          },
          h("span", { className: "wbml-picker-label" }, label),
          h("span", { className: "wbml-picker-caret", "aria-hidden": "true" }, "\u25BE")
        ),
        missing ? h(
          "p",
          { className: "wbml-picker-warn" },
          t(lang, "\u539F\u51ED\u636E\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9", "The bound credential is gone \u2014 pick another one")
        ) : null,
        open ? h(
          "div",
          { className: "wbml-picker-panel", role: "dialog", "aria-label": t(lang, "\u9009\u62E9\u51ED\u636E", "Choose a credential") },
          h(FilterChecklist, {
            mode: "single",
            items: shown.map(function(x) {
              var sub = metaOf(x);
              return { id: x.id, name: x.name, meta: kindText(lang, x.kind) + (sub ? " \xB7 " + sub : "") };
            }),
            selected: value ? [value] : [],
            onPick: pick,
            query: qS[0],
            onQuery: function(v) {
              qS[1](v);
            },
            title: t(lang, "\u4FDD\u9669\u7BB1\u51ED\u636E", "Vault credentials"),
            total: rows.length,
            searchPlaceholder: t(lang, "\u641C\u7D22\u51ED\u636E\u540D\u79F0\u6216\u5907\u6CE8", "Search by name or note"),
            groupLabel: t(lang, "\u4FDD\u9669\u7BB1\u51ED\u636E", "Vault credentials"),
            loading: loadS[0],
            hasMore,
            onLoadMore: function() {
              pageS[1](pageS[0] + 1);
            },
            emptyText: accountSetId ? t(lang, "\u8FD9\u4E2A\u8D26\u53F7\u96C6\u5408\u91CC\u8FD8\u6CA1\u6709\u51ED\u636E", "This account set has no credentials yet") : t(lang, "\u8FD8\u6CA1\u6709\u51ED\u636E", "No credentials yet"),
            noMatchText: t(lang, "\u6CA1\u6709\u5339\u914D\u7684\u51ED\u636E", "No matching credential"),
            noMoreText: rows.length > PAGE ? t(lang, "\u6CA1\u6709\u66F4\u591A", "No more") : "",
            loadingText: t(lang, "\u52A0\u8F7D\u4E2D\u2026", "Loading\u2026"),
            disabled
          }),
          errS[0] ? h(C.Notice, { h, kind: "error", text: errS[0] }) : null,
          rows.length ? h(
            "div",
            { className: "wbml-picker-foot" },
            t(
              lang,
              "\u5DF2\u52A0\u8F7D " + shown.length + " / \u5171 " + rows.length,
              "Loaded " + shown.length + " of " + rows.length
            )
          ) : null,
          noRows && !qS[0] && !accountSetId ? h(
            "div",
            { className: "wbml-picker-empty" },
            h("span", null, t(lang, "\u8FD8\u6CA1\u6709\u51ED\u636E\uFF0C\u53BB\u4FDD\u9669\u7BB1\u65B0\u5EFA", "No credentials yet \u2014 create one in the vault")),
            h(
              "button",
              { type: "button", className: "wbml-btn", onClick: goVault },
              t(lang, "\u53BB\u4FDD\u9669\u7BB1", "Open vault")
            )
          ) : null
        ) : null
      );
    };
    module2.exports.PAGE = PAGE;
    module2.exports.KIND_LABEL = KIND_LABEL;
  }
});

// packages/addons/mail/lib/domain/probe-error.js
var probe_error_exports = {};
__export(probe_error_exports, {
  ERROR_CLASSES: () => ERROR_CLASSES,
  ERROR_TEXT: () => ERROR_TEXT,
  classifyProbeError: () => classifyProbeError
});
function classifyProbeError(e) {
  const code = String(e && e.code || "");
  const msg = String(e && (e.message || e) || "");
  const s = code + " " + msg;
  if (/不支持\s*starttls/i.test(msg)) return "starttls";
  if (TLS_CODE.has(code) || /certificate|证书|self[- ]signed|wrong version number|ssl/i.test(s)) return "tls";
  if (DNS_CODE.has(code) || /getaddrinfo|enotfound|域名解析/i.test(s)) return "dns";
  if (REFUSED_CODE.has(code) || /econnrefused|连接被拒绝|connection refused/i.test(s)) return "refused";
  if (code === "ETIMEDOUT" || /超时|timed?\s?out/i.test(s)) return "timeout";
  if (AUTH_RE.test(s)) return "auth";
  if (code === "EFRAME" || /分段长度与服务器声明不符|尺寸与声明|分段不存在|邮件结构(?:已改变|不完整)|无法解析 IMAP 分段/.test(msg)) return "eframe";
  return "unknown";
}
var ERROR_CLASSES, AUTH_RE, TLS_CODE, REFUSED_CODE, DNS_CODE, ERROR_TEXT;
var init_probe_error = __esm({
  "packages/addons/mail/lib/domain/probe-error.js"() {
    ERROR_CLASSES = ["auth", "dns", "refused", "timeout", "tls", "starttls", "eframe", "unknown"];
    AUTH_RE = /authenticationfailed|invalid credentials|login failed|imap 登录失败|smtp (用户名|密码) 失败|\b535\b|\b5\.7\.8\b|\bauth(?:entication)? failed\b/i;
    TLS_CODE = /* @__PURE__ */ new Set([
      "ERR_TLS_CERT_ALTNAME_INVALID",
      "DEPTH_ZERO_SELF_SIGNED_CERT",
      "SELF_SIGNED_CERT_IN_CHAIN",
      "CERT_HAS_EXPIRED",
      "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
      "ERR_SSL_WRONG_VERSION_NUMBER",
      "EPROTO",
      "ERR_SSL_WRONG_SSL_VERSION"
    ]);
    REFUSED_CODE = /* @__PURE__ */ new Set(["ECONNREFUSED", "ECONNRESET", "EHOSTUNREACH", "ENETUNREACH", "EADDRNOTAVAIL"]);
    DNS_CODE = /* @__PURE__ */ new Set(["ENOTFOUND", "EAI_AGAIN", "EAI_FAIL"]);
    ERROR_TEXT = {
      auth: {
        zh: "\u8D26\u53F7\u6216\u6388\u6743\u7801\u4E0D\u5BF9\u3002QQ/\u7F51\u6613/Gmail/iCloud \u9700\u8981\u300C\u6388\u6743\u7801\u300D\uFF0C\u4E0D\u662F\u7F51\u9875\u767B\u5F55\u5BC6\u7801\u3002",
        en: "Wrong account or password. QQ/NetEase/Gmail/iCloud need an app password, not your web login password."
      },
      dns: {
        zh: "\u670D\u52A1\u5668\u5730\u5740\u89E3\u6790\u5931\u8D25\uFF0C\u68C0\u67E5\u4E3B\u673A\u540D\u662F\u5426\u5199\u9519\uFF08\u4F8B\u5982 imap.qq.com\uFF09\u3002",
        en: "Host name could not be resolved; check the server address (for example imap.qq.com)."
      },
      refused: {
        zh: "\u7AEF\u53E3\u6CA1\u6709\u54CD\u5E94\uFF0C\u68C0\u67E5\u7AEF\u53E3\u53F7\u4E0E\u670D\u52A1\u5668\u662F\u5426\u7981\u7528\u4E86\u8BE5\u534F\u8BAE\u3002",
        en: "The port did not answer; check the port number and whether the server disables that protocol."
      },
      timeout: {
        zh: "\u8FDE\u63A5\u8D85\u65F6\uFF0C\u53EF\u80FD\u662F\u7F51\u7EDC\u6216\u9632\u706B\u5899\u62E6\u622A\u4E86 993/465/587 \u7AEF\u53E3\u3002",
        en: "Connection timed out; the network or firewall may block ports 993/465/587."
      },
      tls: {
        zh: "TLS \u63E1\u624B\u5931\u8D25\uFF0C\u68C0\u67E5\u7AEF\u53E3\u4E0E\u52A0\u5BC6\u65B9\u5F0F\u662F\u5426\u5339\u914D\uFF08993 \u7528 SSL/TLS\uFF0C587 \u7528 STARTTLS\uFF09\u3002",
        en: "TLS handshake failed; check that port and encryption match (993 uses SSL/TLS, 587 uses STARTTLS)."
      },
      starttls: {
        zh: "\u670D\u52A1\u5668\u4E0D\u652F\u6301 STARTTLS\uFF0C\u8BF7\u6539\u7528 993/465 \u7684\u9690\u5F0F TLS \u7AEF\u53E3\u3002",
        en: "The server does not support STARTTLS; use an implicit-TLS port such as 993 or 465."
      },
      eframe: {
        zh: "\u670D\u52A1\u5668\u8FD4\u56DE\u7684\u6B63\u6587\u5C3A\u5BF8\u4E0E\u5B83\u58F0\u660E\u7684\u7ED3\u6784\u4E0D\u4E00\u81F4\uFF0C\u8FD9\u5C01\u90AE\u4EF6\u9700\u8981\u91CD\u65B0\u540C\u6B65\u4E00\u6B21\u3002",
        en: "The server returned body bytes that do not match the declared structure; re-sync this mail."
      },
      unknown: {
        zh: "\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u5668\u5730\u5740\u3001\u7AEF\u53E3\u4E0E\u6388\u6743\u7801\u3002",
        en: "Connection failed; check the server address, port and app password."
      }
    };
  }
});

// packages/addons/mail/client/ui/provider-chips.cjs
var require_provider_chips = __commonJS({
  "packages/addons/mail/client/ui/provider-chips.cjs"(exports2, module2) {
    "use strict";
    var util = require_provider_util();
    module2.exports = function ProviderChips(props) {
      var h = props.h;
      var lang = props.lang;
      var arr = props.providers && props.providers.providers || [];
      return h(
        "div",
        { className: "wbml-chips", role: "radiogroup", "aria-label": lang === "en" ? "Mail provider" : "\u90AE\u7BB1\u670D\u52A1\u5546" },
        arr.map(function(p) {
          var on = p.id === props.value;
          return h(
            "button",
            {
              key: p.id,
              type: "button",
              role: "radio",
              "aria-checked": on ? "true" : "false",
              className: "wbml-chip" + (on ? " on" : ""),
              onClick: function() {
                props.onPick(p.id);
              }
            },
            util.labelOf(p, lang)
          );
        })
      );
    };
  }
});

// packages/addons/mail/client/ui/account-form.cjs
var require_account_form = __commonJS({
  "packages/addons/mail/client/ui/account-form.cjs"(exports2, module2) {
    "use strict";
    var util = require_provider_util();
    var VaultGate = require_vault_gate();
    var SetPicker = require_set_picker();
    var SecretPicker = require_secret_picker();
    var probe = (init_probe_error(), __toCommonJS(probe_error_exports));
    var SW = require_switch();
    var NF = require_number_field();
    var PORT = { min: 1, max: 65535, integer: true };
    function t(lang, zh, en) {
      return lang === "en" ? en : zh;
    }
    module2.exports = function AccountForm(props) {
      var h = props.h;
      var React = props.React;
      var C = props.C;
      var api = props.api;
      var lang = props.lang;
      var SecretField = props.SecretField;
      var providers = props.providers || { providers: [] };
      var editing = props.account || null;
      var S = React.useState;
      function domainsOf(id) {
        var p = util.providerById(providers, id);
        return p && p.domains || [];
      }
      function compose(local, domain) {
        var l = String(local || "").trim();
        return l ? l + "@" + domain : "";
      }
      function initial() {
        var base = util.presetFor(providers, "qq", "") || {
          provider: "qq",
          imapHost: "",
          imapPort: 993,
          imapTls: true,
          smtpHost: "",
          smtpPort: 465,
          smtpTls: true
        };
        base.email = "";
        base.name = "";
        base.accountSetId = "";
        base.secretId = "";
        base.advanced = false;
        var baseDoms = domainsOf("qq");
        base.domain = baseDoms.length ? baseDoms[0] : "";
        if (!editing) return base;
        var hitProvider = util.detect(providers, editing.email);
        return Object.assign(base, {
          provider: hitProvider ? hitProvider.id : "other",
          domain: util.domainOf(editing.email) || base.domain,
          email: editing.email || "",
          name: editing.name || "",
          accountSetId: editing.accountSetId || "",
          imapHost: editing.imapHost || "",
          imapPort: editing.imapPort || 993,
          imapTls: editing.imapTls !== false,
          smtpHost: editing.smtpHost || "",
          smtpPort: editing.smtpPort || 465,
          smtpTls: editing.smtpTls !== false,
          secretId: editing.secretId || "",
          advanced: true
        });
      }
      var fs = S(initial);
      var f = fs[0];
      var setF = fs[1];
      var touchedS = S(!!editing);
      var vaultS = S("loading");
      var passS = S("");
      var pass2S = S("");
      var showS = S({ pass: false, pass2: false });
      var vaultErrS = S("");
      var afterS = S("");
      var probeS = S(null);
      var busyS = S({ save: false, probe: false, vault: false });
      var errS = S("");
      var noticeS = S("");
      var portS = S({ imap: true, smtp: true });
      var vault = vaultS[0];
      var busy = busyS[0];
      function upd(patch) {
        setF(function(prev) {
          return Object.assign({}, prev, patch);
        });
      }
      function setBusy(key, on) {
        setBusyState(function(prev) {
          var next = Object.assign({}, prev);
          next[key] = on;
          return next;
        });
      }
      var setBusyState = busyS[1];
      function setProbe(value) {
        probeS[1](value);
      }
      function setErr(value) {
        errS[1](value);
      }
      function setNotice(value) {
        noticeS[1](value);
      }
      function setPortOk(key, ok) {
        var field2 = key === "imapPort" ? "imap" : "smtp";
        if (portS[0][field2] === ok) return;
        var next = Object.assign({}, portS[0]);
        next[field2] = ok;
        portS[1](next);
      }
      function portOk() {
        return portS[0].imap !== false && portS[0].smtp !== false;
      }
      function checkVault() {
        return C.call(api, "vault.status").then(function(r2) {
          var state = !r2 || !r2.initialized ? "init" : r2.locked ? "locked" : "ready";
          vaultS[1](state);
          return state;
        }).catch(function() {
          vaultS[1]("missing");
          return "missing";
        });
      }
      React.useEffect(function() {
        checkVault();
      }, []);
      function applyPreset(id, email) {
        var doms = domainsOf(id);
        var local = util.localOf(email);
        var dom = util.domainOf(email);
        if (id !== "other" && doms.length && doms.indexOf(dom) < 0) dom = doms[0];
        var next = id === "other" ? String(email || "") : compose(local, dom);
        var p = util.presetFor(providers, id, next);
        if (!p) return;
        upd({ provider: id, email: next, domain: id === "other" ? "" : dom, imapHost: p.imapHost, imapPort: p.imapPort, imapTls: p.imapTls, smtpHost: p.smtpHost, smtpPort: p.smtpPort, smtpTls: p.smtpTls, advanced: id === "other" });
        portS[1]({ imap: true, smtp: true });
      }
      function onPick(id) {
        touchedS[1](true);
        setProbe(null);
        applyPreset(id, f.email);
      }
      function onPickSet(id) {
        touchedS[1](true);
        setProbe(null);
        setErr("");
        upd({ accountSetId: id, secretId: "", secretName: "", email: "", provider: "other", advanced: true });
        C.call(api, "mail.accountSetPreview", { accountSetId: id }).then(function(r2) {
          var address = String(r2 && r2.email || "").trim();
          if (!address) return;
          var hit = util.detect(providers, address);
          var p = hit ? util.presetFor(providers, hit.id, address) : null;
          var patch = { email: address };
          if (p) {
            setProbe(null);
            patch.provider = hit.id;
            patch.imapHost = p.imapHost;
            patch.imapPort = p.imapPort;
            patch.imapTls = p.imapTls;
            patch.smtpHost = p.smtpHost;
            patch.smtpPort = p.smtpPort;
            patch.smtpTls = p.smtpTls;
            patch.advanced = false;
            portS[1]({ imap: true, smtp: true });
          } else {
            patch.provider = "other";
            patch.advanced = true;
          }
          upd(patch);
        }).catch(function(e) {
          setErr(C.errText(e));
        });
      }
      function validate() {
        if (!String(f.accountSetId || "").trim()) return t(lang, "\u8BF7\u5148\u9009\u62E9\u4FDD\u9669\u7BB1\u91CC\u7684\u96C6\u5408\uFF08\u91CC\u9762\u8981\u6709\u300C\u8D26\u53F7\u300D\u7C7B\u578B\u7684\u51ED\u636E\uFF09", "Pick a vault set that holds an account credential first");
        if (!/^\S+@\S+\.\S+$/.test(String(f.email || "").trim())) return t(lang, "\u6240\u9009\u96C6\u5408\u6CA1\u6709\u53EF\u7528\u7684\u90AE\u7BB1\u8D26\u53F7\uFF0C\u8BF7\u786E\u8BA4\u96C6\u5408\u91CC\u6709\u7C7B\u578B\u4E3A\u300C\u8D26\u53F7\u300D\u7684\u51ED\u636E\u4E14\u5185\u5BB9\u50CF\u90AE\u7BB1", "The selected set has no usable email account");
        if (!String(f.name || "").trim()) return t(lang, "\u8BF7\u586B\u5199\u8D26\u6237\u540D\u79F0", "Enter an account name");
        if (!String(f.imapHost || "").trim()) return t(lang, "\u8BF7\u586B\u5199 IMAP \u670D\u52A1\u5668", "Enter the IMAP server");
        if (!String(f.secretId || "").trim()) {
          return t(lang, "\u8BF7\u5148\u5728\u4FDD\u9669\u7BB1\u65B0\u5EFA\u5E76\u9009\u62E9\u51ED\u636E", "Create a credential in the vault and pick it here");
        }
        var ports = [f.imapPort, f.smtpPort];
        for (var i = 0; i < ports.length; i += 1) {
          var n = Number(ports[i]);
          if (!(n >= 1 && n <= 65535)) return t(lang, "\u7AEF\u53E3\u9700\u5728 1\u201365535 \u4E4B\u95F4", "Port must be between 1 and 65535");
        }
        return "";
      }
      function persist() {
        setErr("");
        setBusy("save", true);
        var payload = {
          name: String(f.name || "").trim(),
          email: String(f.email || "").trim(),
          accountSetId: String(f.accountSetId || "").trim(),
          imapHost: String(f.imapHost || "").trim(),
          imapPort: Number(f.imapPort),
          imapTls: !!f.imapTls,
          smtpHost: String(f.smtpHost || "").trim(),
          smtpPort: Number(f.smtpPort),
          smtpTls: !!f.smtpTls,
          username: String(f.email || "").trim(),
          secretId: String(f.secretId || "").trim()
        };
        var step = editing ? C.call(api, "mail.accountUpdate", Object.assign({ id: editing.id }, payload)) : C.call(api, "mail.accountCreate", payload);
        step.then(function() {
          setBusy("save", false);
          setNotice(t(lang, "\u5DF2\u4FDD\u5B58", "Saved"));
          if (props.onSaved) props.onSaved();
        }).catch(function(e) {
          setBusy("save", false);
          setErr(C.errText(e));
        });
      }
      function submit() {
        if (!portOk()) {
          setErr(t(lang, "\u7AEF\u53E3\u9700\u5728 1\u201365535 \u4E4B\u95F4", "Port must be between 1 and 65535"));
          return;
        }
        var msg = validate();
        if (msg) {
          setErr(msg);
          return;
        }
        setErr("");
        if (vault !== "ready") {
          afterS[1]("save");
          setNotice("");
          if (vault === "loading") checkVault();
          return;
        }
        persist();
      }
      function onVaultSubmit() {
        var p = passS[0];
        if (!p) {
          vaultErrS[1](t(lang, "\u8BF7\u8F93\u5165\u4E3B\u53E3\u4EE4", "Enter the master password"));
          return;
        }
        if (vault === "init" && p !== pass2S[0]) {
          vaultErrS[1](t(lang, "\u4E24\u6B21\u8F93\u5165\u7684\u4E3B\u53E3\u4EE4\u4E0D\u4E00\u81F4", "The two passwords do not match"));
          return;
        }
        vaultErrS[1]("");
        setBusy("vault", true);
        var call = vault === "init" ? C.call(api, "vault.setup", { passphrase: p, mode: "A" }) : C.call(api, "vault.unlock", { passphrase: p });
        call.then(function() {
          setBusy("vault", false);
          passS[1]("");
          pass2S[1]("");
          vaultS[1]("ready");
          if (afterS[0] === "save") {
            afterS[1]("");
            persist();
          }
        }).catch(function(e) {
          setBusy("vault", false);
          vaultErrS[1](C.errText(e));
        });
      }
      function runProbe() {
        if (!portOk()) {
          setErr(t(lang, "\u7AEF\u53E3\u9700\u5728 1\u201365535 \u4E4B\u95F4", "Port must be between 1 and 65535"));
          return;
        }
        var msg = validate();
        if (msg) {
          setErr(msg);
          return;
        }
        setErr("");
        setBusy("probe", true);
        C.call(api, "mail.accountProbe", {
          email: f.email,
          username: f.email,
          imapHost: f.imapHost,
          imapPort: Number(f.imapPort),
          imapTls: !!f.imapTls,
          smtpHost: f.smtpHost,
          smtpPort: Number(f.smtpPort),
          smtpTls: !!f.smtpTls,
          secretId: f.secretId
        }).then(function(r2) {
          setBusy("probe", false);
          setProbe(r2);
        }).catch(function(e) {
          setBusy("probe", false);
          setErr(C.errText(e));
        });
      }
      function field(label, input, hint) {
        return h(C.Field, { h, label, hint }, input);
      }
      function textInput(key, opts) {
        var o = opts || {};
        return h("input", {
          className: "wbml-input",
          type: o.type || "text",
          value: f[key],
          placeholder: o.placeholder || "",
          autoComplete: o.autoComplete || "off",
          onChange: function(e) {
            upd({ [key]: e.target.value });
          }
        });
      }
      function portField(key, label) {
        return h(NF.NumberField, {
          h,
          lang,
          value: f[key],
          min: PORT.min,
          max: PORT.max,
          integer: PORT.integer,
          wide: true,
          ariaLabel: label,
          hint: t(lang, "1\u201365535", "1\u201365535"),
          onCommit: function(next) {
            upd({ [key]: next });
          },
          // 键入过程中就判断草稿合法性，非法时立刻禁用保存/自检。
          onDraft: function(raw) {
            setPortOk(key, NF.validateNumber(raw, { min: PORT.min, max: PORT.max, integer: PORT.integer, lang }).ok);
          },
          onValidChange: function(ok) {
            setPortOk(key, ok);
          }
        });
      }
      function tlsRow(key, label) {
        return h(SW.Switch, {
          h,
          checked: !!f[key],
          label,
          onChange: function(next) {
            upd({ [key]: next });
          }
        });
      }
      var provider = util.providerById(providers, f.provider);
      var probeText = "";
      if (probeS[0]) {
        var r = probeS[0];
        if (r.ok) probeText = t(lang, "\u81EA\u68C0\u901A\u8FC7\uFF1AIMAP \u767B\u5F55\u6210\u529F" + (r.imap ? "\uFF0C\u5217\u51FA " + r.imap.mailboxes + " \u4E2A\u6587\u4EF6\u5939" : "") + (r.smtp ? "\uFF1BSMTP \u8BA4\u8BC1\u6210\u529F" : ""), "Check passed: IMAP login succeeded" + (r.smtp ? " and SMTP authenticated" : ""));
        else {
          var cls = r.errorClass || "unknown";
          var tx = probe.ERROR_TEXT[cls] || probe.ERROR_TEXT.unknown;
          probeText = (lang === "en" ? tx.en : tx.zh) + " " + t(lang, "\uFF08" + cls + "\uFF09", "(" + cls + ")");
        }
      }
      return h(
        "div",
        { className: "wbml-acct-form" },
        h(
          "div",
          { className: "wbml-acct-head" },
          h("strong", null, editing ? t(lang, "\u7F16\u8F91\u8D26\u6237", "Edit account") : t(lang, "\u65B0\u589E\u8D26\u6237", "New account")),
          h("button", { type: "button", className: "wbml-icon-btn", onClick: props.onCancel, title: t(lang, "\u5173\u95ED", "Close") }, "\xD7")
        ),
        h(require_provider_chips(), { h, lang, providers, value: f.provider, onPick }),
        !f.accountSetId && editing ? h("p", { className: "wbml-hint-line" }, t(lang, "\u8FD9\u4E2A\u8D26\u6237\u662F\u65E7\u7248\u8D26\u6237\uFF0C\u8FD8\u6CA1\u6709\u7ED1\u5B9A\u4FDD\u9669\u7BB1\u96C6\u5408\uFF1B\u4FDD\u5B58\u524D\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u3002", "This legacy account has no account set yet \u2014 pick one before saving.")) : null,
        h(
          "div",
          { className: "wbml-acct-grid" },
          field(t(lang, "\u4FDD\u9669\u7BB1\u96C6\u5408", "Vault set"), h(SetPicker, {
            h,
            C,
            api,
            React,
            lang,
            vault,
            value: f.accountSetId,
            disabled: busy.save,
            onChange: onPickSet
          }), t(lang, "\u5148\u9009\u4E00\u4E2A\u96C6\u5408\uFF1B\u90AE\u7BB1\u5730\u5740\u7531\u96C6\u5408\u91CC\u7C7B\u578B\u4E3A\u300C\u8D26\u53F7\u300D\u7684\u51ED\u636E\u81EA\u52A8\u5E26\u51FA\u3002", "Pick an account set; the email address comes from its account.")),
          field(t(lang, "\u8D26\u6237\u540D\u79F0", "Account name"), textInput("name", { placeholder: t(lang, "\u4F8B\u5982 \u5DE5\u4F5C\u90AE\u7BB1", "e.g. Work mail") }))
        ),
        field(
          t(lang, "\u90AE\u7BB1\u8D26\u53F7\uFF08\u81EA\u52A8\u5E26\u51FA\uFF09", "Email account (auto)"),
          h("input", {
            className: "wbml-input",
            type: "text",
            value: f.email,
            readOnly: true,
            placeholder: t(lang, "\u9009\u62E9\u96C6\u5408\u540E\u81EA\u52A8\u586B\u5165", "Filled after picking a set")
          }),
          f.accountSetId ? t(lang, "\u5730\u5740\u6765\u81EA\u6240\u9009\u96C6\u5408\u91CC\u7C7B\u578B\u4E3A\u300C\u8D26\u53F7\u300D\u7684\u51ED\u636E\uFF0C\u8981\u6539\u8BF7\u53BB\u4FDD\u9669\u7BB1\u6539\u90A3\u6761\u51ED\u636E\u3002", "The address comes from the account credential in the selected set \u2014 edit that credential in the vault.") : null
        ),
        f.accountSetId ? field(
          t(lang, "\u6388\u6743\u7801\uFF08\u96C6\u5408\u5185\u51ED\u636E\uFF09", "App password (in this set)"),
          h(SecretPicker, {
            h,
            React,
            C,
            api,
            lang,
            vault,
            accountSetId: f.accountSetId,
            value: f.secretId,
            disabled: busy.save || !f.accountSetId,
            onChange: function(id, item) {
              upd({ secretId: id, secretName: item ? item.name : "" });
              setProbe(null);
            }
          }),
          t(
            lang,
            "\u53EA\u5217\u8FD9\u4E2A\u96C6\u5408\u91CC\u7684\u51ED\u636E\uFF1B\u5148\u628A\u6388\u6743\u7801\u653E\u8FDB\u8FD9\u4E2A\u96C6\u5408\u3002",
            "Only credentials in this set are listed here."
          )
        ) : field(
          t(lang, "\u6388\u6743\u7801\uFF08\u96C6\u5408\u5185\u51ED\u636E\uFF09", "App password (in this set)"),
          h("p", { className: "wbml-hint-line" }, t(lang, "\u8BF7\u5148\u9009\u62E9\u8D26\u53F7\u96C6\u5408\uFF0C\u518D\u4ECE\u96C6\u5408\u91CC\u9009\u6388\u6743\u7801\u3002", "Pick an account set first, then choose a credential."))
        ),
        provider && util.hintOf(provider, lang) ? h("p", { className: "wbml-hint-line" }, util.hintOf(provider, lang)) : null,
        !f.advanced && f.imapHost ? h("p", { className: "wbml-hint-line" }, "IMAP " + f.imapHost + ":" + f.imapPort + (f.imapTls ? " TLS" : "") + " \xB7 SMTP " + (f.smtpHost || "\u2014") + ":" + f.smtpPort + (f.smtpTls ? " TLS" : " STARTTLS")) : null,
        !f.advanced ? h("button", { type: "button", className: "wbml-btn", onClick: function() {
          upd({ advanced: true });
        } }, t(lang, "\u5176\u4ED6\u8BBE\u7F6E\uFF08\u4E3B\u673A / \u7AEF\u53E3\uFF09", "Advanced (hosts / ports)")) : h(
          "div",
          { className: "wbml-acct-grid" },
          field(t(lang, "IMAP \u670D\u52A1\u5668", "IMAP server"), textInput("imapHost")),
          field(t(lang, "IMAP \u7AEF\u53E3", "IMAP port"), portField("imapPort", t(lang, "IMAP \u7AEF\u53E3", "IMAP port"))),
          field("", tlsRow("imapTls", t(lang, "IMAP \u9690\u5F0F TLS", "IMAP implicit TLS"))),
          field(t(lang, "SMTP \u670D\u52A1\u5668", "SMTP server"), textInput("smtpHost")),
          field(t(lang, "SMTP \u7AEF\u53E3", "SMTP port"), portField("smtpPort", t(lang, "SMTP \u7AEF\u53E3", "SMTP port"))),
          field("", tlsRow("smtpTls", t(lang, "SMTP \u9690\u5F0F TLS\uFF08\u5173\u6389\u8D70 STARTTLS\uFF09", "SMTP implicit TLS (off = STARTTLS)")))
        ),
        h(VaultGate, {
          h,
          C,
          lang,
          SecretField,
          vault,
          pass: passS[0],
          pass2: pass2S[0],
          showPass: showS[0].pass,
          showPass2: showS[0].pass2,
          onPass: function(v) {
            passS[1](v);
          },
          onPass2: function(v) {
            pass2S[1](v);
          },
          onTogglePass: function() {
            showS[1](Object.assign({}, showS[0], { pass: !showS[0].pass }));
          },
          onTogglePass2: function() {
            showS[1](Object.assign({}, showS[0], { pass2: !showS[0].pass2 }));
          },
          onSubmit: onVaultSubmit,
          busy: busy.vault,
          error: vaultErrS[0],
          onRetry: function() {
            checkVault();
          }
        }),
        probeS[0] ? h(C.Notice, { h, text: probeText, kind: probeS[0].ok ? "ok" : "warn" }) : null,
        errS[0] ? h(C.Notice, { h, text: errS[0], kind: "warn" }) : null,
        noticeS[0] ? h(C.Notice, { h, text: noticeS[0], kind: "ok" }) : null,
        !f.accountSetId ? h("p", { className: "wbml-hint-line" }, t(lang, "\u8BF7\u5148\u9009\u62E9\u96C6\u5408\uFF0C\u672A\u9009\u65F6\u4E0D\u80FD\u4FDD\u5B58\u3002", "Pick an account set before saving.")) : !f.secretId ? h("p", { className: "wbml-hint-line" }, t(lang, "\u8BF7\u4ECE\u6240\u9009\u96C6\u5408\u91CC\u9009\u4E00\u6761\u6388\u6743\u7801\uFF0C\u672A\u9009\u65F6\u4E0D\u80FD\u4FDD\u5B58\u3002", "Pick a credential from the selected set before saving.")) : null,
        h(
          "div",
          { className: "wbml-acct-foot" },
          h(C.Btn, { h, onClick: runProbe, disabled: busy.probe || busy.save || !f.accountSetId || !f.secretId || !portOk() }, busy.probe ? t(lang, "\u81EA\u68C0\u4E2D\u2026", "Checking\u2026") : t(lang, "\u4FDD\u5B58\u524D\u81EA\u68C0", "Check connection")),
          h(C.Btn, { h, kind: "primary", onClick: submit, disabled: busy.save || !f.accountSetId || !f.secretId || !portOk() }, busy.save ? t(lang, "\u4FDD\u5B58\u4E2D\u2026", "Saving\u2026") : t(lang, "\u4FDD\u5B58", "Save")),
          h(C.Btn, { h, onClick: props.onCancel }, t(lang, "\u53D6\u6D88", "Cancel"))
        )
      );
    };
  }
});

// packages/addons/mail/client/ui/account-card.cjs
var require_account_card = __commonJS({
  "packages/addons/mail/client/ui/account-card.cjs"(exports2, module2) {
    "use strict";
    var probe = (init_probe_error(), __toCommonJS(probe_error_exports));
    function t(lang, zh, en) {
      return lang === "en" ? en : zh;
    }
    function resultText(res, lang) {
      if (!res) return "";
      if (res.ok) return t(lang, "\u8FDE\u63A5\u6B63\u5E38\uFF0C\u5DF2\u5217\u51FA\u6587\u4EF6\u5939", "Connected; folders listed");
      var cls = res.errorClass || "unknown";
      var text = probe.ERROR_TEXT[cls] || probe.ERROR_TEXT.unknown;
      return (lang === "en" ? text.en : text.zh) + (res.message ? "\uFF08" + res.message + "\uFF09" : "");
    }
    module2.exports = function AccountCard(props) {
      var h = props.h;
      var C = props.C;
      var React = props.React || require("react");
      var lang = props.lang;
      var a = props.account || {};
      var res = props.test || null;
      var busy = !!props.busy;
      var compact = !!props.compact;
      var setName = props.accountSetName || a.accountSetName || "";
      var D = require_disclosure().createDisclosure(React);
      var last = a.lastMessageAt ? C.fmtTime(a.lastMessageAt, lang) : t(lang, "\u8FD8\u6CA1\u6709\u672C\u5730\u6765\u4FE1", "No local mail yet");
      var params = h(
        "div",
        { className: "wbml-card-params" },
        h("div", { className: "wbml-card-meta" }, "IMAP " + (a.imapHost || "\u2014") + ":" + a.imapPort + " \xB7 TLS " + (a.imapTls ? "\u5F00" : "\u5173")),
        h("div", { className: "wbml-card-meta" }, "SMTP " + (a.smtpHost || "\u2014") + ":" + a.smtpPort + " \xB7 TLS " + (a.smtpTls ? "\u5F00" : "\u5173")),
        h("div", { className: "wbml-card-meta" }, t(lang, "\u6700\u8FD1\u6765\u4FE1\uFF1A", "Last mail: ") + last)
      );
      return h(
        "div",
        { className: "wbml-card" + (compact ? " wbml-card-compact" : "") },
        h(
          "div",
          { className: "wbml-card-main" },
          h(
            "div",
            { className: "wbml-card-title" },
            a.name || a.email,
            props.isDefault ? h("span", { className: "wbml-card-default" }, t(lang, "\u9ED8\u8BA4", "Default")) : null
          ),
          compact ? h("div", { className: "wbml-card-meta" }, (a.email || "") + (a.username && a.username !== a.email ? " \xB7 " + a.username : "")) : null,
          h("div", { className: "wbml-card-sub" }, a.email, a.username && a.username !== a.email ? " \xB7 " + a.username : ""),
          h(
            "div",
            { className: "wbml-card-meta" },
            setName ? t(lang, "\u8D26\u53F7\u96C6\u5408\uFF1A", "Account set: ") + setName : a.accountSetId ? t(lang, "\u8D26\u53F7\u96C6\u5408\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u9009", "The account set is gone \u2014 pick another one") : t(lang, "\u672A\u7ED1\u5B9A\u8D26\u53F7\u96C6\u5408", "No account set bound")
          ),
          compact ? h(D.Disclosure, { className: "wbml-card-disc", title: t(lang, "\u8FDE\u63A5\u53C2\u6570", "Connection"), meta: t(lang, "IMAP / SMTP", "IMAP / SMTP") }, params) : h(
            "div",
            null,
            h("div", { className: "wbml-card-meta" }, (a.imapHost || "\u2014") + ":" + a.imapPort + " \xB7 " + (a.smtpHost || "\u2014") + ":" + a.smtpPort),
            h("div", { className: "wbml-card-meta" }, t(lang, "\u6700\u8FD1\u6765\u4FE1\uFF1A", "Last mail: ") + last)
          )
        ),
        h(
          "div",
          { className: "wbml-card-actions" },
          h(C.Btn, { h, onClick: props.onEdit, disabled: busy }, t(lang, "\u7F16\u8F91", "Edit")),
          h(C.Btn, { h, onClick: props.onTest, disabled: busy }, busy ? t(lang, "\u6D4B\u8BD5\u4E2D\u2026", "Testing\u2026") : t(lang, "\u6D4B\u8BD5", "Test")),
          h(C.Btn, { h, kind: "danger", onClick: props.onDelete, disabled: busy }, t(lang, "\u5220\u9664", "Delete"))
        ),
        res ? h(
          "div",
          { className: "wbml-card-result " + (res.ok ? "ok" : "fail"), role: "status" },
          h(C.Pill, { h, kind: res.ok ? "ok" : "error" }, res.ok ? t(lang, "\u901A\u8FC7", "OK") : t(lang, "\u5931\u8D25", "Failed")),
          h("span", null, resultText(res, lang))
        ) : null
      );
    };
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

// packages/addons/mail/client/views/accounts.cjs
var require_accounts = __commonJS({
  "packages/addons/mail/client/views/accounts.cjs"(exports2, module2) {
    "use strict";
    var AccountForm = require_account_form();
    var AccountCard = require_account_card();
    var SecretField = require_secret_field();
    var providerCache = null;
    function useAccounts(props) {
      var h = props.h;
      var React = props.React;
      var api = props.api;
      var lang = props.lang || "zh";
      var C = require_common();
      var load = C.useLoad(React, api, "mail.accountList", {}, []);
      var tableS = React.useState(providerCache);
      var openS = React.useState(null);
      var testS = React.useState({});
      var busyS = React.useState("");
      var msgS = React.useState(null);
      var setNameS = React.useState({});
      React.useEffect(function() {
        C.call(api, "vault.setList", { type: "account", q: "" }).then(function(r) {
          var map = {};
          (r && r.items || []).forEach(function(x) {
            map[x.id] = x.name;
          });
          setNameS[1](map);
        }).catch(function() {
          setNameS[1]({});
        });
      }, []);
      React.useEffect(function() {
        if (tableS[0]) return;
        C.call(api, "mail.providerList", {}).then(function(r) {
          providerCache = r;
          tableS[1](r);
        }).catch(function(e) {
          msgS[1]({ kind: "warn", text: C.errText(e) });
        });
      }, []);
      function refresh() {
        load.refresh();
      }
      function close() {
        openS[1](null);
      }
      function test(a) {
        busyS[1](a.id);
        C.call(api, "mail.accountTest", { id: a.id }).then(function(r) {
          busyS[1]("");
          testS[1](Object.assign({}, testS[0], { [a.id]: r }));
        }).catch(function(e) {
          busyS[1]("");
          msgS[1]({ kind: "warn", text: C.errText(e) });
        });
      }
      function remove(a) {
        var text = lang === "en" ? "Delete account \u201C" + (a.name || a.email) + "\u201D? The vault credential is kept." : "\u5220\u9664\u8D26\u6237\u300C" + (a.name || a.email) + "\u300D\uFF1F\u4FDD\u9669\u7BB1\u91CC\u7684\u51ED\u636E\u4F1A\u4FDD\u7559\u3002";
        if (typeof window !== "undefined" && window.confirm && !window.confirm(text)) return;
        C.call(api, "mail.accountDelete", { id: a.id }).then(function() {
          refresh();
        }).catch(function(e) {
          msgS[1]({ kind: "warn", text: C.errText(e) });
        });
      }
      var items = load.data && load.data.items || [];
      var editing = openS[0];
      var providers = tableS[0] || { providers: [] };
      var loading = load.loading || !tableS[0];
      return {
        h,
        React,
        api,
        lang,
        C,
        load,
        items,
        editing,
        providers,
        loading,
        setName: setNameS[0],
        test: testS[0],
        busy: busyS[0],
        msg: msgS[0],
        setOpen: openS[1],
        close,
        refresh,
        setMsg: msgS[1],
        setTest: testS[1],
        setBusy: busyS[1],
        setEditing: openS[1],
        testAccount: test,
        removeAccount: remove
      };
    }
    function Accounts(props) {
      var a = useAccounts(props);
      var h = a.h, C = a.C, lang = a.lang, React = a.React, api = a.api;
      var openS = [a.editing, a.setOpen];
      var testS = [a.test, a.setTest];
      var busyS = [a.busy, a.setBusy];
      var msgS = [a.msg, a.setMsg];
      var setNameS = [a.setName, null];
      var load = a.load, items = a.items, editing = a.editing, providers = a.providers, loading = a.loading;
      var close = a.close, refresh = a.refresh, test = a.testAccount, remove = a.removeAccount;
      return h(
        "div",
        { className: "wbml-page" },
        h(
          "div",
          { className: "wbml-head" },
          h("div", null, h("h2", null, lang === "en" ? "Mail accounts" : "\u90AE\u7BB1\u8D26\u6237"), h("p", { className: "wbml-sub" }, lang === "en" ? "Pick a provider, then choose an app-password credential from the vault; this page only stores its id." : "\u5148\u9009\u4FDD\u9669\u7BB1\u91CC\u7684\u8D26\u53F7\u96C6\u5408\uFF0C\u8D26\u53F7\u81EA\u52A8\u5E26\u51FA\uFF0C\u518D\u4ECE\u96C6\u5408\u91CC\u6311\u4E00\u6761\u6388\u6743\u7801\uFF1B\u90AE\u4EF6\u9875\u53EA\u4FDD\u5B58\u51ED\u636E id\u3002")),
          h(C.Btn, { h, kind: "primary", onClick: function() {
            openS[1]({});
          } }, lang === "en" ? "Add account" : "\u6DFB\u52A0\u8D26\u6237")
        ),
        msgS[0] ? h(C.Notice, { h, text: msgS[0].text, kind: msgS[0].kind }) : null,
        editing ? h(AccountForm, {
          h,
          React,
          api,
          C,
          lang,
          SecretField,
          providers,
          account: editing.id ? editing : null,
          onCancel: close,
          onSaved: function() {
            close();
            refresh();
          }
        }) : null,
        loading ? h(C.Empty, { h, text: lang === "en" ? "Loading\u2026" : "\u52A0\u8F7D\u4E2D\u2026" }) : items.length === 0 ? h(C.Empty, { h, text: lang === "en" ? "No accounts yet" : "\u8FD8\u6CA1\u6709\u8D26\u6237\uFF0C\u70B9\u53F3\u4E0A\u89D2\u6DFB\u52A0\u3002" }) : h(
          "div",
          { className: "wbml-cards" },
          items.map(function(a2) {
            return h(AccountCard, {
              key: a2.id,
              h,
              C,
              lang,
              account: a2,
              accountSetName: setNameS[0][a2.accountSetId] || "",
              isDefault: items[0] && items[0].id === a2.id,
              test: testS[0][a2.id] || null,
              busy: busyS[0] === a2.id,
              onEdit: function() {
                openS[1](a2);
              },
              onTest: function() {
                test(a2);
              },
              onDelete: function() {
                remove(a2);
              }
            });
          })
        )
      );
    }
    module2.exports = Accounts;
    module2.exports.useAccounts = useAccounts;
  }
});

// packages/addons/mail/client/views/shell/accounts-narrow.cjs
var require_accounts_narrow = __commonJS({
  "packages/addons/mail/client/views/shell/accounts-narrow.cjs"(exports2, module2) {
    "use strict";
    var Accounts = require_accounts();
    var AccountCard = require_account_card();
    module2.exports = function AccountsNarrow(props) {
      var a = Accounts.useAccounts(props);
      var h = a.h;
      var C = a.C;
      var lang = a.lang;
      return h(
        "div",
        { className: "wbml-shell wbml-shell-accounts-narrow", "data-wb-layout": "narrow" },
        h(
          "div",
          { className: "wbmlc-screen wbmlc-accounts" },
          a.editing ? h("div", { className: "wbmlc-bar" }, [
            h("button", {
              key: "back",
              className: "wbmlc-icon",
              "aria-label": "\u8FD4\u56DE\u8D26\u6237\u5217\u8868",
              onClick: a.close
            }, "\u2039"),
            h("strong", { className: "wbmlc-title", key: "t" }, a.editing.id ? "\u7F16\u8F91\u8D26\u6237" : "\u6DFB\u52A0\u8D26\u6237")
          ]) : h("div", { className: "wbmlc-bar" }, [
            h("strong", { className: "wbmlc-title", key: "t" }, "\u90AE\u7BB1\u8D26\u6237"),
            h("button", {
              key: "add",
              className: "wbmlc-textbtn",
              onClick: function() {
                a.setOpen({});
              }
            }, "\u6DFB\u52A0")
          ]),
          h(
            "div",
            { className: "wbmlc-body wbmlc-accounts-body" },
            a.msg ? h(C.Notice, { h, text: a.msg.text, kind: a.msg.kind }) : null,
            a.editing ? h(require_account_form(), {
              h,
              React: a.React,
              api: a.api,
              C,
              lang,
              SecretField: require_secret_field(),
              providers: a.providers,
              account: a.editing.id ? a.editing : null,
              onCancel: a.close,
              onSaved: function() {
                a.close();
                a.refresh();
              }
            }) : a.loading ? h(C.Empty, { h, text: "\u52A0\u8F7D\u4E2D\u2026" }) : a.items.length === 0 ? h(C.Empty, { h, text: "\u8FD8\u6CA1\u6709\u8D26\u6237\uFF0C\u70B9\u53F3\u4E0A\u89D2\u300C\u6DFB\u52A0\u300D\u3002" }) : h(
              "div",
              { className: "wbml-accounts-list" },
              a.items.map(function(account, index) {
                return h(AccountCard, {
                  key: account.id,
                  h,
                  C,
                  React: a.React,
                  lang,
                  compact: true,
                  isDefault: index === 0,
                  account,
                  accountSetName: a.setName[account.accountSetId] || "",
                  test: a.test[account.id] || null,
                  busy: a.busy === account.id,
                  onEdit: function() {
                    a.setOpen(account);
                  },
                  onTest: function() {
                    a.testAccount(account);
                  },
                  onDelete: function() {
                    a.removeAccount(account);
                  }
                });
              })
            )
          )
        )
      );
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

// packages/addons/mail/client/views/slot-back-to-message.cjs
var require_slot_back_to_message = __commonJS({
  "packages/addons/mail/client/views/slot-back-to-message.cjs"(exports2, module2) {
    "use strict";
    module2.exports = function(deps) {
      var React = deps.React;
      var h = deps.h || React.createElement;
      var C = deps.C;
      var Icon2 = deps.Icon;
      var REF = /wb-mail:([A-Za-z0-9_.:-]+)/;
      return function MailBackToMessage(props) {
        var item = props.item;
        if (!item || item.kind !== "task") return null;
        var m = REF.exec(String(item.description || ""));
        if (!m) return null;
        var messageId = m[1];
        var en = props.lang === "en";
        return h(
          C.Btn,
          {
            h,
            kind: "ghost",
            onClick: function(e) {
              if (e && e.stopPropagation) e.stopPropagation();
              props.onNavigate("messages", { messageId });
            }
          },
          h(
            "span",
            { className: "wbml-slot-back", title: en ? "Back to the message this task came from" : "\u56DE\u5230\u521B\u5EFA\u8FD9\u6761\u4EFB\u52A1\u7684\u90AE\u4EF6" },
            h(Icon2, { name: "mail" }),
            en ? "Original mail" : "\u539F\u90AE\u4EF6"
          )
        );
      };
    };
  }
});

// packages/addons/mail/client/client.src.cjs
var GLYPHS = require_icons2().ICONS;
(function() {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    module.exports = { name: "dsh-workbench-mail", inject: [], apply: function() {
    } };
    return;
  }
  var React = require("react");
  var h = React.createElement;
  var CSS = require_styles();
  var I = { mail: GLYPHS["mail"], send: GLYPHS["send"], users: GLYPHS["users"], list: GLYPHS["list"], sliders: GLYPHS["sliders"] };
  function Icon2(p) {
    var C2 = I[p.name] || I.mail;
    return h(C2, { size: 14, strokeWidth: 2, className: "wbg-svg" });
  }
  function tab(n) {
    return function() {
      return h(Icon2, { name: n });
    };
  }
  var withProps = require_view_props()(h, React, host.Slot);
  var C = require_common();
  var Gate = require_lock_gate();
  function gated(Inner, title) {
    return Gate.gate(withProps(Inner, title), h, React, C);
  }
  var MessagesView = gated(require_messages(), "\u90AE\u4EF6");
  var MessagesMid = gated(require_mid(), "\u90AE\u4EF6");
  var MessagesCompact = gated(require_compact(), "\u90AE\u4EF6");
  var MessagesNarrow = gated(require_narrow(), "\u90AE\u4EF6");
  var ComposeView = gated(require_compose(), "\u5199\u4FE1");
  var ComposeMid = gated(require_compose_mid(), "\u5199\u4FE1");
  var ComposeCompact = gated(require_compose_compact(), "\u5199\u4FE1");
  var ComposeNarrow = gated(require_compose_narrow(), "\u5199\u4FE1");
  var AccountsNarrow = gated(require_accounts_narrow(), "\u8D26\u6237");
  require_inject_styles()({ id: "wb-mail-style", css: CSS, addon: "wb-addon-mail" });
  var slotBackToMessage = require_slot_back_to_message()({ React, h, C, Icon: Icon2 });
  host.registerAddon({
    id: "wb-addon-mail",
    version: "0.16.3",
    icon: GLYPHS["mail"],
    slots: [{ slot: "item.actions", id: "mail.back-to-message", order: 100, component: slotBackToMessage }],
    views: [
      // 形态声明：四条阶梯只声明真有结构差异的三档，宽档不声明、命中不到就回落 component。
      // 阈值从宽到窄排列——同分时 resolveVariant 取声明靠后的一条（见 lib/display-variants.cjs），
      // 逆序会让 390 命中 mid。这里的数字是全仓唯一一份：样式侧不再出现 [data-wb-ltN] 的结构规则。
      {
        id: "messages",
        icon: tab("mail"),
        title: { zh: "\u90AE\u4EF6", en: "Messages" },
        component: MessagesView,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: MessagesMid },
          { id: "compact", when: { maxWidth: 759 }, component: MessagesCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: MessagesNarrow }
        ]
      },
      // 写信：中档两栏变一栏，紧凑/窄档把编辑器推成整屏面板、主操作进屏底。
      {
        id: "compose",
        icon: tab("send"),
        title: { zh: "\u5199\u4FE1", en: "Compose" },
        component: ComposeView,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: ComposeMid },
          { id: "compact", when: { maxWidth: 759 }, component: ComposeCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: ComposeNarrow }
        ]
      },
      {
        id: "accounts",
        icon: tab("users"),
        title: { zh: "\u8D26\u6237", en: "Accounts" },
        display: [
          { id: "narrow", when: { maxWidth: 519 }, component: AccountsNarrow }
        ],
        component: gated(require_accounts(), "\u8D26\u6237")
      }
    ]
  });
  module.exports = { name: "dsh-workbench-mail", inject: [], apply: function() {
  } };
})();
    return module.exports;
  },
});
