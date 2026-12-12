"use strict";
// 图标表：用哪个引哪个，图标随本插件 client.js 打包（共享层只放渲染工厂）。
var icons = require("../../../lib/icons.cjs");

var set = icons.create("wbct", {
  "database": require("lucide-react/icons/database").default,
  "folder": require("lucide-react/icons/folder").default,
  "list": require("lucide-react/icons/list").default,
  "sliders-horizontal": require("lucide-react/icons/sliders-horizontal").default,
  "upload": require("lucide-react/icons/upload").default,
  "users": require("lucide-react/icons/users").default,
  "user-plus": require("lucide-react/icons/user-plus").default,
  "phone": require("lucide-react/icons/phone").default,
  "mail": require("lucide-react/icons/mail").default,
  "copy": require("lucide-react/icons/copy").default,
  "search": require("lucide-react/icons/search").default,
  "more-horizontal": require("lucide-react/icons/more-horizontal").default,
  "pencil": require("lucide-react/icons/pencil").default,
  "trash-2": require("lucide-react/icons/trash-2").default,
  "check": require("lucide-react/icons/check").default,
  "x": require("lucide-react/icons/x").default,
  "plus": require("lucide-react/icons/plus").default,
  "arrow-left": require("lucide-react/icons/arrow-left").default,
  "chevron-right": require("lucide-react/icons/chevron-right").default,
  "ellipsis": require("lucide-react/icons/ellipsis").default,
});

module.exports = { ICONS: set.ICONS, Icon: set.Icon, label: set.label };
