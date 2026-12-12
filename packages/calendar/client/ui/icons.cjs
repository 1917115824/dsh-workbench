"use strict";
// 图标表：用哪个引哪个，图标随本插件 client.js 打包（共享层只放渲染工厂）。
var icons = require("../../../lib/icons.cjs");

var set = icons.create("wbca", {
  "calendar": require("lucide-react/icons/calendar").default,
  "calendar-plus": require("lucide-react/icons/calendar-plus").default,
  "calendar-days": require("lucide-react/icons/calendar-days").default,
  "calendar-check": require("lucide-react/icons/calendar-check").default,
  "clock": require("lucide-react/icons/clock").default,
  "map-pin": require("lucide-react/icons/map-pin").default,
  "users": require("lucide-react/icons/users").default,
  "plus": require("lucide-react/icons/plus").default,
  "chevron-left": require("lucide-react/icons/chevron-left").default,
  "chevron-right": require("lucide-react/icons/chevron-right").default,
  "pencil": require("lucide-react/icons/pencil").default,
  "trash-2": require("lucide-react/icons/trash-2").default,
  "refresh-cw": require("lucide-react/icons/refresh-cw").default,
  "alert-triangle": require("lucide-react/icons/alert-triangle").default,
  "database": require("lucide-react/icons/database").default,
  "list": require("lucide-react/icons/list").default,
  "sliders-horizontal": require("lucide-react/icons/sliders-horizontal").default,
});

module.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label };
