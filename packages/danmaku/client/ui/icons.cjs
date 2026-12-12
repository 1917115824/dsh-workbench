"use strict";
// 图标表：用哪个引哪个，图标随本插件 client.js 打包（共享层只放渲染工厂）。
var icons = require("../../../lib/icons.cjs");

var set = icons.create("wbdm", {
  "arrow-down": require("lucide-react/icons/arrow-down").default,
  "arrow-left": require("lucide-react/icons/arrow-left").default,
  "arrow-up": require("lucide-react/icons/arrow-up").default,
  "check": require("lucide-react/icons/check").default,
  "chevron-down": require("lucide-react/icons/chevron-down").default,
  "chevron-up": require("lucide-react/icons/chevron-up").default,
  "copy": require("lucide-react/icons/copy").default,
  "database": require("lucide-react/icons/database").default,
  "eye": require("lucide-react/icons/eye").default,
  "more-horizontal": require("lucide-react/icons/more-horizontal").default,
  "search": require("lucide-react/icons/search").default,
  "send": require("lucide-react/icons/send").default,
  "sliders-horizontal": require("lucide-react/icons/sliders-horizontal").default,
  "upload": require("lucide-react/icons/upload").default,
  "list": require("lucide-react/icons/list").default,
  "megaphone": require("lucide-react/icons/megaphone").default,
  "monitor": require("lucide-react/icons/monitor").default,
  "pencil": require("lucide-react/icons/pencil").default,
  "play": require("lucide-react/icons/play").default,
  "plus": require("lucide-react/icons/plus").default,
  "power": require("lucide-react/icons/power").default,
  "refresh-cw": require("lucide-react/icons/refresh-cw").default,
  "settings": require("lucide-react/icons/settings").default,
  "trash-2": require("lucide-react/icons/trash-2").default,
  "x": require("lucide-react/icons/x").default,
});

module.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label };
