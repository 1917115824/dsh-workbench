// 站点记录页入口：只做两件事——注入插件配置、把命中的那个壳挂上去。
// 结构、取数、状态都在 views/layouts 里各自的壳中；这里不判档、不读宽度。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../shared/kit.cjs");
var wide = require("./layouts/shell-wide.cjs");
var mid = require("./layouts/shell-mid.cjs");
var compact = require("./layouts/shell-compact.cjs");
var narrow = require("./layouts/shell-narrow.cjs");

// 配置中心里站点页的默认值；壳拿到的 cfg 是合并后的结果。
var CFG_FALLBACK = {
  "list.pageSize": 16,
  "list.sortColumn": "update_time",
  "list.sortOrder": "desc",
  "ui.confirmDelete": true,
  "ui.toastDuration": 2600,
};

module.exports = {
  SitesView: kit.withConfig(wide.SitesWide, CFG_FALLBACK),
  SitesMid: kit.withConfig(mid.SitesMid, CFG_FALLBACK),
  SitesCompact: kit.withConfig(compact.SitesCompact, CFG_FALLBACK),
  SitesNarrow: kit.withConfig(narrow.SitesNarrow, CFG_FALLBACK),
  CFG_FALLBACK: CFG_FALLBACK,
};
