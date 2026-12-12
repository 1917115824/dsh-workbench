"use strict";
/**
 * 凭据保险箱图标表：用哪个引哪个，图标随本插件 client.js 打包（共享层只放渲染工厂）。
 *
 * 尺寸只有四档（props.size 传档位名，视图里不写数字）：
 *   inline  14  行内文字、按钮、表格操作列、标签胶囊
 *   card    16  卡片标题
 *   section 20  区块标题、弹层标题
 *   empty   28  空态插画位
 *
 * 颜色一律 currentColor 继承外层主题 token，图标本身不写颜色。
 */
var icons = require("../../../lib/icons.cjs");

var SIZES = { inline: 14, card: 16, section: 20, empty: 28 };

// 兼容旧调用点传数字；非档位值一律回落到行内档，避免出现第五种尺寸。
function sizeOf(props) {
  var size = props.size;
  if (typeof size === "number") return size;
  return SIZES[size] || SIZES.inline;
}

var set = icons.create(
  "wbv",
  {
    // 状态与保险箱
    "shield": require("lucide-react/icons/shield").default,
    "shield-check": require("lucide-react/icons/shield-check").default,
    "shield-off": require("lucide-react/icons/shield-off").default,
    "shield-plus": require("lucide-react/icons/shield-plus").default,
    "shield-alert": require("lucide-react/icons/shield-alert").default,
    "lock": require("lucide-react/icons/lock").default,
    "lock-open": require("lucide-react/icons/lock-open").default,
    "lock-keyhole": require("lucide-react/icons/lock-keyhole").default,
    "key-round": require("lucide-react/icons/key-round").default,
    "key-square": require("lucide-react/icons/key-square").default,
    "book-key": require("lucide-react/icons/book-key").default,
    "hash": require("lucide-react/icons/hash").default,
    // 凭据类型（kinds.cjs 的八类一图）
    "user-round": require("lucide-react/icons/user-round").default,
    "smartphone": require("lucide-react/icons/smartphone").default,
    "id-card": require("lucide-react/icons/id-card").default,
    "ticket": require("lucide-react/icons/ticket").default,
    "tag": require("lucide-react/icons/tag").default,
    "align-left": require("lucide-react/icons/align-left").default,
    // 容器与集合
    "database": require("lucide-react/icons/database").default,
    "folder": require("lucide-react/icons/folder").default,
    "folder-tree": require("lucide-react/icons/folder-tree").default,
    "layers": require("lucide-react/icons/layers").default,
    "list": require("lucide-react/icons/list").default,
    "link-2": require("lucide-react/icons/link-2").default,
    // 操作
    "eye": require("lucide-react/icons/eye").default,
    "pencil": require("lucide-react/icons/pencil").default,
    "plus": require("lucide-react/icons/plus").default,
    "refresh-cw": require("lucide-react/icons/refresh-cw").default,
    "trash-2": require("lucide-react/icons/trash-2").default,
    "x": require("lucide-react/icons/x").default,
    "search": require("lucide-react/icons/search").default,
    "sliders-horizontal": require("lucide-react/icons/sliders-horizontal").default,
    // 瞬时状态与提示条四态
    "info": require("lucide-react/icons/info").default,
    "circle-check": require("lucide-react/icons/circle-check").default,
    "triangle-alert": require("lucide-react/icons/triangle-alert").default,
    "circle-alert": require("lucide-react/icons/circle-alert").default,
    "history": require("lucide-react/icons/history").default,
    "arrow-left": require("lucide-react/icons/arrow-left").default,
    "more-horizontal": require("lucide-react/icons/more-horizontal").default,
    "copy": require("lucide-react/icons/copy").default,
    "check": require("lucide-react/icons/check").default,
    "wand-sparkles": require("lucide-react/icons/wand-sparkles").default,
  },
  { fallback: "shield", sizeOf: sizeOf, classNameAppend: true },
);

module.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label, SIZES: SIZES };
