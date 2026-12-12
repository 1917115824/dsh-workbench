"use strict";
var GLYPHS = require("./ui/icons.cjs").ICONS;

// 联系人客户端：联系人 / 分组 / 导入导出 / 设置 / 数据 / Action 六个视图。
(function () {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    if (typeof console !== "undefined") console.error("[dsh-workbench-contacts] 宿主前端未就绪");
    module.exports = { name: "dsh-workbench-contacts", inject: [], apply: function () {} };
    return;
  }
  // React 从宿主共享模块表取：构建 external 掉 react，运行时由 factory(require) 解析。
  var React = require("react");
  var h = React.createElement;
  var CSS = require("./ui/styles.cjs");
  var ICONS = {
    users: GLYPHS["users"],
    folder: GLYPHS["folder"],
    upload: GLYPHS["upload"],
    sliders: GLYPHS["sliders-horizontal"],
    list: GLYPHS["list"],
  };
  function Icon(props) { var C = ICONS[props.name] || ICONS.users; return h(C, { size: props.size || 14, strokeWidth: 2, "aria-hidden": "true", className: "wbg-svg" }); }
  function tabIcon(name) { return function () { return h(Icon, { name: name, size: 14 }); }; }
  // 每个尺寸段一个独立壳：结构差异全靠变体，壳内不判断宽度。
  var ContactsWide = require("./views/contacts/wide.cjs");
  var ContactsMid = require("./views/contacts/mid.cjs");
  var ContactsCompact = require("./views/contacts/compact.cjs");
  var ContactsNarrow = require("./views/contacts/narrow.cjs");
  var GroupsWide = require("./views/groups/wide.cjs");
  var GroupsMid = require("./views/groups/mid.cjs");
  var GroupsCompact = require("./views/groups/compact.cjs");
  var GroupsNarrow = require("./views/groups/narrow.cjs");
  var ImportWide = require("./views/importExport/wide.cjs");
  var ImportNarrow = require("./views/importExport/narrow.cjs");
  var ConfigWide = require("./views/config/wide.cjs");
  var ConfigNarrow = require("./views/config/narrow.cjs");
  // 样式模块可能返回数组（基础样式层），交给共享注入器规范化，避免逗号拼接成非法 CSS。
  var injectStyles = require("../../lib/inject-styles.cjs");
  function ensureStyles() {
    injectStyles({ id: "wb-contacts-style", css: CSS, addon: "wb-addon-contacts" });
  }
  ensureStyles();
  host.registerAddon({
    id: "wb-addon-contacts",
    version: __ADDON_VERSION__,
    icon: GLYPHS["users"],
    views: [
      {
        id: "contacts",
        icon: tabIcon("users"),
        title: { zh: "联系人", en: "Contacts" },
        // 一个尺寸段一个变体；同组谓词从宽到窄，最窄档写最后。
        component: ContactsWide,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: ContactsMid },
          { id: "compact", when: { maxWidth: 759 }, component: ContactsCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: ContactsNarrow },
        ],
      },
      {
        id: "groups",
        icon: tabIcon("folder"),
        title: { zh: "分组", en: "Groups" },
        component: GroupsWide,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: GroupsMid },
          { id: "compact", when: { maxWidth: 759 }, component: GroupsCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: GroupsNarrow },
        ],
      },
      {
        id: "importExport",
        icon: tabIcon("upload"),
        title: { zh: "导入导出", en: "Import / Export" },
        component: ImportWide,
        display: [{ id: "narrow", when: { maxWidth: 759 }, component: ImportNarrow }],
      },
      {
        id: "config",
        icon: tabIcon("sliders"),
        title: { zh: "设置", en: "Settings" },
        component: ConfigWide,
        display: [{ id: "narrow", when: { maxWidth: 759 }, component: ConfigNarrow }],
      },
    ],
  });
  module.exports = { name: "dsh-workbench-contacts", inject: [], apply: function () {} };
})();
