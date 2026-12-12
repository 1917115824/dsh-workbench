"use strict";
/**
 * 开发者工具客户端入口。
 *
 * 全部单元都是本地纯函数，所以这里只做三件事：注入样式、注册视图、以及在
 * 工作台壳热更新清空注册表后补注册（与其它插件的 boot 策略一致）。
 */
var React = require("react");
var ui = require("./ui/icons.cjs");
var styles = require("./ui/styles.cjs");
var injectStyles = require("../../lib/inject-styles.cjs");

injectStyles({ id: "wbdt-styles", css: styles, addon: "wb-addon-devtools" });

var ADDON_ID = "wb-addon-devtools";

// 四档壳：每档一个独立组件，壳里只读 props.variant 与 display 字段，不做宽度判断。
// 声明顺序 = 从宽到窄，最窄的写最后（同组谓词下后写者胜，500 宽才会落到最窄档）。
var ToolsWide = withHost(require("./views/tools/shell-wide.cjs").ToolsWide);
var ToolsMid = withHost(require("./views/tools/shell-mid.cjs").ToolsMid);
var ToolsCompact = withHost(require("./views/tools/shell-compact.cjs").ToolsCompact);
var ToolsNarrow = withHost(require("./views/tools/shell-narrow.cjs").ToolsNarrow);

/** 视图统一拿 h/React/lang，单元自己按需再取 props。 */
function withHost(Inner) {
  return function Wrapped(props) {
    return React.createElement(Inner, {
      api: props.api,
      lang: props.lang === "en" ? "en" : "zh",
      t: props.t,
      viewParams: props.viewParams,
      onNavigate: props.onNavigate,
      display: props.display,
      variant: props.variant,
      density: props.density,
      h: React.createElement,
      React: React,
    });
  };
}

function definition() {
  return {
    id: ADDON_ID,
    version: __ADDON_VERSION__,
    icon: ui.ICONS["braces"],
    views: [
      {
        id: "tools",
        icon: ui.tabIcon("braces"),
        title: { zh: "开发者工具", en: "Dev Tools" },
        component: ToolsWide,
        keepAlive: true,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: ToolsMid },
          { id: "compact", when: { maxWidth: 759 }, component: ToolsCompact },
          { id: "narrow", when: { maxWidth: 519 }, component: ToolsNarrow },
        ],
      },
    ],
  };
}

function hasAddon(host) {
  try {
    var list = host.addons || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i] && list[i].id === ADDON_ID) return true;
    }
  } catch (error) {
    return false;
  }
  return false;
}

var tries = 0;
function boot() {
  var host = window.__WB_HOST__;
  if (!host || typeof host.registerAddon !== "function") {
    if (tries < 120) {
      tries += 1;
      window.setTimeout(boot, 150);
    }
    return;
  }
  if (hasAddon(host)) return;
  host.registerAddon(definition());
  // 工作台壳重新挂载会清空注册表，补几轮，避免视图回到「正在加载」。
  [300, 900, 1800, 3600].forEach(function (delay) {
    window.setTimeout(function () {
      var current = window.__WB_HOST__;
      if (current && typeof current.registerAddon === "function" && !hasAddon(current)) {
        current.registerAddon(definition());
      }
    }, delay);
  });
}

boot();

module.exports = { name: "dsh-workbench-devtools", inject: [], apply: function () {} };
