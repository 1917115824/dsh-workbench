"use strict";
/**
 * 图标表：lucide 图标按需引入，用哪个引哪个——这些图标都会随本插件 client.js 打包。
 * 工厂本身来自共享层 lib/icons.cjs，渲染逻辑只此一份。
 */
var icons = require("../../../lib/icons.cjs");

var set = icons.create(
  "wbdt",
  {
    braces: require("lucide-react/icons/braces").default,
    binary: require("lucide-react/icons/binary").default,
    clock: require("lucide-react/icons/clock").default,
    eraser: require("lucide-react/icons/eraser").default,
    copy: require("lucide-react/icons/copy").default,
    check: require("lucide-react/icons/check").default,
    download: require("lucide-react/icons/download").default,
    upload: require("lucide-react/icons/upload").default,
    "minimize-2": require("lucide-react/icons/minimize-2").default,
    "text-quote": require("lucide-react/icons/text-quote").default,
    quote: require("lucide-react/icons/quote").default,
    layers: require("lucide-react/icons/layers").default,
    "undo-2": require("lucide-react/icons/undo-2").default,
    "redo-2": require("lucide-react/icons/redo-2").default,
    search: require("lucide-react/icons/search").default,
    "rotate-ccw": require("lucide-react/icons/rotate-ccw").default,
    trash: require("lucide-react/icons/trash-2").default,
    alert: require("lucide-react/icons/triangle-alert").default,
    info: require("lucide-react/icons/info").default,
    indent: require("lucide-react/icons/indent-increase").default,
    wand: require("lucide-react/icons/wand-sparkles").default,
    "arrow-right-left": require("lucide-react/icons/arrow-right-left").default,
    file: require("lucide-react/icons/file-json").default,
    "file-down": require("lucide-react/icons/file-down").default,
    code: require("lucide-react/icons/code").default,
    hash: require("lucide-react/icons/hash").default,
    "chevron-left": require("lucide-react/icons/chevron-left").default,
    "more-horizontal": require("lucide-react/icons/ellipsis").default,
    play: require("lucide-react/icons/play").default,
    list: require("lucide-react/icons/list").default,
  dice: require("lucide-react/icons/dice-5").default,
  table: require("lucide-react/icons/table").default,
  "file-text": require("lucide-react/icons/file-text").default,
  "table-2": require("lucide-react/icons/table-2").default,
    lock: require("lucide-react/icons/lock").default,
    key: require("lucide-react/icons/key-round").default,
  },
  { fallback: "braces", classNameAppend: true, tabIcon: true },
);

module.exports = set;
