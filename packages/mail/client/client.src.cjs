"use strict";
var GLYPHS = require("./ui/icons.cjs").ICONS;

(function () {
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) { module.exports = { name: "dsh-workbench-mail", inject: [], apply: function () {} }; return; }
  // React 从宿主共享模块表取：构建 external 掉 react，运行时由 factory(require) 解析。
  var React = require("react"); var h = React.createElement; var CSS = require("./ui/styles.cjs");
  var I = { mail: GLYPHS["mail"], send: GLYPHS["send"], users: GLYPHS["users"], list: GLYPHS["list"], sliders: GLYPHS["sliders"] };
  function Icon(p) { var C = I[p.name] || I.mail; return h(C, { size: 14, strokeWidth: 2, className: "wbg-svg" }); }
  function tab(n) { return function () { return h(Icon, { name: n }); }; }
  // 视图 props 整体透传，不再手工挑字段：宿主下发的 display/density/variant 都原样进视图。
  // 窄档形态现在由本文件的 views[].display 声明、宿主 view-outlet 调 resolveVariant 裁决，
  // 命中后把 variant 透传给入口组件；入口只读 props.variant，不再自己量宽度。
  // 旧白名单曾把 display 吃掉，导致组件内的 isCompact(display) 恒为宽档（上一轮已随
  // 共享 view-props 修好），那条兜底路径本轮一并删除——宽度阈值只在声明里出现一次。
  // 共享助手只覆盖 h/React/title/lang/Slot（Slot 是宿主插槽落点，见 views/slot-back-to-message.cjs），
  // 其余字段原样转发给视图。
  var withProps = require("../../lib/view-props.cjs")(h, React, host.Slot);
  // 邮件数据视图统一过保险箱门禁：锁定期间不挂载视图，切页与轮询都拿不到任何邮件字段。
  var C = require("./ui/common.cjs"); var Gate = require("./ui/lock-gate.cjs");
  function gated(Inner, title) { return Gate.gate(withProps(Inner, title), h, React, C); }
  // 一个尺寸段一个独立壳：宽档（≥900）是缺省壳，其余三档各自有自己的组件文件。
  // 每个壳都从 views/shell/session.cjs 取同一份会话状态（按 api 存的模块级 store），
  // 换档只是换一棵树，列表请求、选中邮件、搜索词、滚动位置与面板栈都还在。
  // 变体组件必须是各自独立的函数：指向同一个入口会拿不到状态模型（tasks 的窄档白屏事故）。
  var MessagesView = gated(require("./views/messages.cjs"), "邮件");
  var MessagesMid = gated(require("./views/shell/mid.cjs"), "邮件");
  var MessagesCompact = gated(require("./views/shell/compact.cjs"), "邮件");
  var MessagesNarrow = gated(require("./views/shell/narrow.cjs"), "邮件");
  var ComposeView = gated(require("./views/compose.cjs"), "写信");
  var ComposeMid = gated(require("./views/shell/compose-mid.cjs"), "写信");
  var ComposeCompact = gated(require("./views/shell/compose-compact.cjs"), "写信");
  var ComposeNarrow = gated(require("./views/shell/compose-narrow.cjs"), "写信");
  var AccountsNarrow = gated(require("./views/shell/accounts-narrow.cjs"), "账户");
  // 样式模块可能返回数组，交给共享注入器规范化，避免逗号拼接成非法 CSS。
  require("../../lib/inject-styles.cjs")({ id: "wb-mail-style", css: CSS, addon: "wb-addon-mail" });
  // 贡献声明写在 registerAddon 里：卸载邮件时宿主按 addonId 一起撤销。
  // 「原邮件」回链由邮件自己提供——任务只给描述原文，不解析任何来源标记。
  var slotBackToMessage = require("./views/slot-back-to-message.cjs")({ React: React, h: h, C: C, Icon: Icon });
  host.registerAddon({ id: "wb-addon-mail", version: __ADDON_VERSION__,
    icon: GLYPHS["mail"],
    slots: [{ slot: "item.actions", id: "mail.back-to-message", order: 100, component: slotBackToMessage }],
    views: [
    // 形态声明：四条阶梯只声明真有结构差异的三档，宽档不声明、命中不到就回落 component。
    // 阈值从宽到窄排列——同分时 resolveVariant 取声明靠后的一条（见 lib/display-variants.cjs），
    // 逆序会让 390 命中 mid。这里的数字是全仓唯一一份：样式侧不再出现 [data-wb-ltN] 的结构规则。
    { id: "messages", icon: tab("mail"), title: { zh: "邮件", en: "Messages" }, component: MessagesView,
      display: [
        { id: "mid", when: { maxWidth: 899 }, component: MessagesMid },
        { id: "compact", when: { maxWidth: 759 }, component: MessagesCompact },
        { id: "narrow", when: { maxWidth: 519 }, component: MessagesNarrow },
      ] },
    // 写信：中档两栏变一栏，紧凑/窄档把编辑器推成整屏面板、主操作进屏底。
    { id: "compose", icon: tab("send"), title: { zh: "写信", en: "Compose" }, component: ComposeView,
      display: [
        { id: "mid", when: { maxWidth: 899 }, component: ComposeMid },
        { id: "compact", when: { maxWidth: 759 }, component: ComposeCompact },
        { id: "narrow", when: { maxWidth: 519 }, component: ComposeNarrow },
      ] },
    {
      id: "accounts",
      icon: tab("users"),
      title: { zh: "账户", en: "Accounts" },
      display: [
        { id: "narrow", when: { maxWidth: 519 }, component: AccountsNarrow },
      ],
      component: gated(require("./views/accounts.cjs"), "账户"),
    },
  ] });
  module.exports = { name: "dsh-workbench-mail", inject: [], apply: function () {} };
})();
