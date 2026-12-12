"use strict";
var GLYPHS = require("./ui/icons.cjs").ICONS;

(function () {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    if (typeof console !== "undefined") console.error("[dsh-workbench-calendar] 宿主前端未就绪");
    module.exports = { name: "dsh-workbench-calendar", inject: [], apply: function () {} };
    return;
  }
  // React 从宿主共享模块表取：构建 external 掉 react，运行时由 factory(require) 解析。
  var React = require("react");
  var h = React.createElement;
  var CSS = require("./ui/styles.cjs");
  var ICONS = {
    calendar: GLYPHS["calendar-days"],
    grid: GLYPHS["calendar"],
    sliders: GLYPHS["sliders-horizontal"],
    list: GLYPHS["list"],
  };
  function Icon(props) { var C = ICONS[props.name] || ICONS.calendar; return h(C, { size: props.size || 14, strokeWidth: 2, "aria-hidden": "true", className: "wbg-svg" }); }
  function tabIcon(name) { return function () { return h(Icon, { name: name, size: 14 }); }; }
  // 形态字段（display / density / variant / active）必须原样透传，白名单会吃掉 display 让窄档永不生效。
  var withProps = require("../../lib/view-props.cjs")(h, React, host.Slot);
  // 样式模块可能返回数组（基础样式层），交给共享注入器规范化，避免逗号拼接成非法 CSS。
  var injectStyles = require("../../lib/inject-styles.cjs");
  function ensureStyles() {
    injectStyles({ id: "wb-calendar-style", css: CSS, addon: "wb-addon-calendar" });
  }
  ensureStyles();
  // 每个尺寸段一个独立壳，组件互不相同；同组宽度档从宽到窄声明，最窄档最后（同分后写者胜）。
  var EventsDesktop = withProps(require("./views/events.cjs"), "日程");
  var EventsWide = withProps(require("./views/events/wide.cjs"), "日程");
  var EventsCompact = withProps(require("./views/events/compact.cjs"), "日程");
  var EventsNarrow = withProps(require("./views/events/narrow.cjs"), "日程");
  var CalendarsDesktop = withProps(require("./views/calendars.cjs"), "日历");
  var CalendarsNarrow = withProps(require("./views/calendars/narrow.cjs"), "日历");
  var ConfigDesktop = withProps(require("./views/config.cjs"), "设置");
  var ConfigNarrow = withProps(require("./views/config/narrow.cjs"), "设置");
  host.registerAddon({
    id: "wb-addon-calendar",
    version: __ADDON_VERSION__,
    icon: GLYPHS["calendar-days"],
    views: [
      {
        id: "events",
        icon: tabIcon("calendar"),
        title: { zh: "日程", en: "Agenda" },
        component: EventsDesktop,
        display: [
          { id: "wide", when: { maxWidth: 899 }, component: EventsWide },
          { id: "compact", when: { maxWidth: 759 }, component: EventsCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: EventsNarrow },
        ],
      },
      {
        id: "calendars",
        icon: tabIcon("grid"),
        title: { zh: "日历", en: "Calendars" },
        component: CalendarsDesktop,
        display: [{ id: "narrow", when: { maxWidth: 759 }, component: CalendarsNarrow }],
      },
      {
        id: "config",
        icon: tabIcon("sliders"),
        title: { zh: "设置", en: "Settings" },
        component: ConfigDesktop,
        display: [{ id: "narrow", when: { maxWidth: 759 }, component: ConfigNarrow }],
      },
    ],
  });
  module.exports = { name: "dsh-workbench-calendar", inject: [], apply: function () {} };
})();
