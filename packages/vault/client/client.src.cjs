"use strict";
var ICONSET = require("./ui/icons.cjs");
var GLYPHS = ICONSET.ICONS;

// 凭据保险箱客户端：首页 / 凭据 / 凭据集组 / 设置 / 数据 / Action 六个视图。
// 只调用本插件注册的 vault.* action。
(function () {
  // 版本号只认 package.json，避免 package.json / 客户端注册 / 服务端注册三处漂移。
  var root = typeof window !== "undefined" ? window : null;
  var host = root && root.__WB_HOST__;
  if (!host) {
    if (typeof console !== "undefined") console.error("[dsh-workbench-vault] 宿主前端未就绪，无法注册插件界面");
    module.exports = { name: "dsh-workbench-vault", inject: [], apply: function () {} };
    return;
  }
  // React 从宿主共享模块表取：构建 external 掉 react，运行时由 factory(require) 解析。
  var React = require("react");
  var h = React.createElement;
  var CSS_ARR = require("./ui/styles.cjs");
  var CSS = Array.isArray(CSS_ARR) ? CSS_ARR.join("\n") : String(CSS_ARR || "");

  // 视图标签图标：统一走共享图标工厂（尺寸档位 inline），不在客户端自建 Icon。
  function tabIcon(name) {
    return function () { return h(ICONSET.Icon, { name: name, size: "inline" }); };
  }

  // 注册壳只补自己负责的上下文，宿主下发的 display / density / variant 原样透传给视图。
  // 以前这里手写白名单只挑 api/lang/h/React/title，display 被吃掉，视图的窄档判定就永远拿不到宽度。
  var withProps = require("../../lib/view-props.cjs")(h, React, host.Slot);

  // 样式模块可能返回数组（基础样式层），统一交给共享注入器规范化，避免逗号拼接成非法 CSS。
  var injectStyles = require("../../lib/inject-styles.cjs");
  function ensureStyles() {
    injectStyles({ id: "wb-vault-style", css: CSS, addon: "wb-addon-vault" });
  }

  ensureStyles();

  // 插槽贡献：站点记录行上的「凭据集组」入口由保险箱渲染，站点只放落点（host.Slot）。
  // 组件只认 item.kind === "site"，装在邮件等别的落点上时自动渲染成 null。
  var slotBindSiteGroups = require("./views/slot-bind-site-groups.cjs")({
    React: React,
    h: h,
    injectCss: ensureStyles,
  });

  /*
   * 一个尺寸段一个变体、一个变体一个独立壳（docs/AGENTS规范/UI/08-窄屏与移动端.md 窄屏红线第 6 条）。
   *
   * 阈值只写在下面的 display 声明里，单位是「宽度 < maxWidth」，与样式里的
   * `[data-wb-lt900]`（<900）、`[data-wb-lt600]`（<600）同一档；视图源码里没有第二处宽度判断，
   * 也没有 ResizeObserver / getBoundingClientRect。
   *
   * 四档口径：
   * - narrow ≤519：手机竖屏。表格换整行卡片，页头只留标题与一个主操作，搜索/筛选各占一行，
   *   详情与锁层走整屏面板；状态页指标固定 2×2、指纹说明折成 disclosure。
   * - compact ≤759：大屏手机。卡片列表但保留类型/时间等副信息，页头带计数与短标签操作。
   * - mid ≤899：小窗与分屏。单列条目（表格只留精简列），详情推进面板栈，工具条可折行。
   * - 宽档 >899：默认视图组件本身（左右两栏 + 完整表格 + 工具条常驻），不写 display 声明。
   *
   * 每条变体的 component 必须互不相同：宿主换档是「卸载旧壳、挂载新壳」，
   * 状态与面板栈都在壳之上（client/ui/store.cjs 按 api 分桶），所以换档不重发请求、不丢选中。
   * 只有真有结构差异的档才声明——保险箱首页在 compact/mid 与宽档结构一致，就不声明。
   */
  var StatusView = withProps(require("./views/status.cjs"), "保险箱");
  var StatusWideView = withProps(require("./views/status/wide.cjs"), "保险箱");
  var StatusCompactView = withProps(require("./views/status/compact.cjs"), "保险箱");
  var StatusNarrowView = withProps(require("./views/status/narrow.cjs"), "保险箱");

  var SecretsView = withProps(require("./views/secrets.cjs"), "凭据");
  var SecretsMidView = withProps(require("./views/secrets/mid.cjs"), "凭据");
  var SecretsCompactView = withProps(require("./views/secrets/compact.cjs"), "凭据");
  var SecretsNarrowView = withProps(require("./views/secrets/narrow.cjs"), "凭据");

  var SetsView = withProps(require("./views/sets.cjs"), "凭据集");
  var SetsMidView = withProps(require("./views/sets/mid.cjs"), "凭据集");
  var SetsCompactView = withProps(require("./views/sets/compact.cjs"), "凭据集");
  var SetsNarrowView = withProps(require("./views/sets/narrow.cjs"), "凭据集");

  var GroupsView = withProps(require("./views/groups.cjs"), "凭据集组");
  var GroupsMidView = withProps(require("./views/groups/mid.cjs"), "凭据集组");
  var GroupsNarrowView = withProps(require("./views/groups/narrow.cjs"), "凭据集组");

  var ConfigView = withProps(require("./views/config.cjs"), "设置");
  host.registerAddon({
    id: "wb-addon-vault",
    version: __ADDON_VERSION__,
    icon: GLYPHS["shield-check"],
    slots: [{ slot: "item.actions", id: "vault.bind-site-groups", order: 90, component: slotBindSiteGroups }],
    views: [
      {
        id: "status", icon: tabIcon("shield"), title: { zh: "保险箱", en: "Vault" }, component: StatusView,
        // 三档各自独立：≥900 四张指标横排；520–899 指标两列两行；≤519 独立锁页 + 2×2 + 折叠指纹。
        // 锁定态在每一档都用同一份整屏锁页，但放在各壳自己的分支里（不是壳内按宽度判断）。
        display: [
          { id: "wide", when: { minWidth: 900 }, component: StatusWideView },
          { id: "compact", when: { maxWidth: 899 }, component: StatusCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: StatusNarrowView },
        ],
      },
      {
        id: "secrets", icon: tabIcon("key-round"), title: { zh: "凭据", en: "Secrets" }, component: SecretsView,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: SecretsMidView },
          { id: "compact", when: { maxWidth: 759 }, component: SecretsCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: SecretsNarrowView },
        ],
      },
      {
        id: "sets", icon: tabIcon("layers"), title: { zh: "凭据集", en: "Sets" }, component: SetsView,
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: SetsMidView },
          { id: "compact", when: { maxWidth: 759 }, component: SetsCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: SetsNarrowView },
        ],
      },
      {
        id: "groups", icon: tabIcon("folder"), title: { zh: "凭据集组", en: "Groups" }, component: GroupsView,
        display: [
          // 组页只有两块真内容（列表 / 组明细），所以 520–899 合成一档两栏：
          // 再拆一档只是同一份版面换宽度，属于「为分档而分档」。
          { id: "mid", when: { maxWidth: 899 }, component: GroupsMidView },
          { id: "narrow", when: { maxWidth: 519 }, component: GroupsNarrowView },
        ],
      },
      { id: "config", icon: tabIcon("sliders-horizontal"), title: { zh: "设置", en: "Settings" }, component: ConfigView },
    ],
  });

  module.exports = { name: "dsh-workbench-vault", inject: [], apply: function () {} };
})();
