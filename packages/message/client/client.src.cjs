"use strict";
// 消息插件客户端入口：收件箱 / 统计两个视图（配置已交给宿主配置页），
// 并在加载时启动提示音监听（只监听本域事件，不订阅其他插件的数据）。
//
// 窄屏变体声明：每档一个 component，最窄档写在同组最后（宽度从宽到窄严格递减）。
// 760 以下只有一层通知流；760–899 是列表 + 阅读列的桌面形态；≥900 走宽档兜底。
(function () {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    if (typeof console !== "undefined") console.error("[dsh-workbench-message] 宿主前端未就绪，无法注册插件界面");
    module.exports = { name: "dsh-workbench-message", inject: [], apply: function () {} };
    return;
  }
  // React 从宿主共享模块表取：构建 external 掉 react，运行时由 factory(require) 解析。
  var React = require("react");
  var h = React.createElement;

  // 图标与视图标签图标统一收在 ui/icons.cjs，与其它插件共用 lib/icons.cjs 的映射。
  var icons = require("./ui/icons.cjs"), ICONS = icons.ICONS, Icon = icons.Icon, tabIcon = icons.tabIcon;

  var COPY = require("./ui/copy.cjs");
  var CSS = require("./ui/styles.cjs");
  var InboxWide = require("./views/inbox.cjs");
  var InboxMid = require("./views/inbox/mid.cjs");
  var InboxCompact = require("./views/inbox/compact.cjs");
  var InboxNarrow = require("./views/inbox/narrow.cjs");
  var StatsWide = require("./views/stats.cjs");
  var StatsMid = require("./views/stats/mid.cjs");
  var StatsCompact = require("./views/stats/compact.cjs");
  var StatsNarrow = require("./views/stats/narrow.cjs");
  var notifier = require("./notify/notifier.cjs");
  var floatMount = require("./float/mount.cjs");

  function langOf(props) {
    return props.lang === "en" ? "en" : "zh";
  }

  // 只补文案与图标，其余 props 原样透传（display 变体也要被包，测试里可直接传 {api, lang}）。
  function withCopy(Inner) {
    return function Wrapped(props) {
      var p = props || {};
      var lang = langOf(p);
      return h(Inner, Object.assign({}, p, {
        api: p.api,
        lang: lang,
        t: p.t || COPY[lang] || COPY.zh,
        Icon: p.Icon || Icon,
      }));
    };
  }

  var Inbox = withCopy(InboxWide);
  var InboxMidView = withCopy(InboxMid);
  var InboxCompactView = withCopy(InboxCompact);
  var InboxNarrowView = withCopy(InboxNarrow);
  var Stats = withCopy(StatsWide);
  var StatsMidView = withCopy(StatsMid);
  var StatsCompactView = withCopy(StatsCompact);
  var StatsNarrowView = withCopy(StatsNarrow);

  // 样式模块可能返回数组（基础样式层），统一交给共享注入器规范化，避免逗号拼接成非法 CSS。
  var injectStyles = require("../../lib/inject-styles.cjs");
  function ensureStyles() {
    injectStyles({ id: "wb-message-style", css: CSS, addon: "wb-addon-message" });
  }

  ensureStyles();

  host.registerAddon({
    id: "wb-addon-message",
    version: __ADDON_VERSION__,
    icon: ICONS["message-square"],
    views: [
      {
        id: "stats",
        icon: tabIcon("chart"),
        title: { zh: "统计", en: "Stats" },
        component: Stats,
        display: [
          { id: "mid", when: { minWidth: 760, maxWidth: 899 }, component: StatsMidView },
          { id: "compact", when: { minWidth: 520, maxWidth: 759 }, component: StatsCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: StatsNarrowView },
        ],
      },
      {
        id: "inbox",
        icon: tabIcon("inbox"),
        title: { zh: "收件箱", en: "Inbox" },
        component: Inbox,
        display: [
          { id: "mid", when: { minWidth: 760, maxWidth: 899 }, component: InboxMidView },
          { id: "compact", when: { minWidth: 520, maxWidth: 759 }, component: InboxCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: InboxNarrowView },
        ],
      },
    ],
  });

  // 提示音监听随前端加载启动：只响应 message.created，配置由宿主 wb.configCenterGet 提供。
  try {
    notifier.start();
  } catch (e) {
    if (typeof console !== "undefined") console.warn("[dsh-workbench-message] 提示音启动失败", e);
  }

  // 全局消息悬浮入口：任意页面右下角的常驻按钮，与提示音共用同一条事件流。
  // 挂在客户端加载时而不是某个视图里，切页面不重建；出错只降级，不能拖垮插件注册。
  try {
    floatMount.createMount({ doc: typeof document !== "undefined" ? document : null, win: root, host: host, notifier: notifier }).mount();
  } catch (e) {
    if (typeof console !== "undefined") console.warn("[dsh-workbench-message] 悬浮入口启动失败", e);
  }

  module.exports = {
    name: "dsh-workbench-message",
    inject: [],
    apply: function () {},
  };
})();
