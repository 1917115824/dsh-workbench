# 宿主 CHANGELOG

> 包名：`dsh-workbench`（对外发布名 `dsh-workbench-host`）；当前版本：0.36.1（以 `package.json` 为准）。
> 本文件自 0.31.1 起维护；更早的版本史见 git 提交与各插件自己的 CHANGELOG，不回填。

## 未发布

「账号与同步」拆分为「账号」与「同步」两页，企业微信登录改为独立于共享云端的本地账号方式。

- 页面：原「账号与同步」拆成 `account`（账号）与 `sync`（同步）两个宿主内置页，首页管理区、页面标题、
  描述与站内路由同步拆分；账号页只管理本地/企业微信账号，同步页保留云端类型、设备、共享云端登录、
  同步面板与冲突处理。
- 账号页：账号类型分为「本地」与「企业微信登录」；支持切换账号类型、配置企业微信自建应用
  （企业 ID / AgentId / Secret / 回调地址，Secret 只写不读）、扫码登录、展示成员资料、退出登录。
- 宿主：新增 `packages/host/lib/infra/account.js`，账号文件与企业微信配置落在本机（0600），不经过
  共享云端；新增 `/account/type`、`/account/wecom/{config,start,status,cancel,logout}` 与公开回调
  `/workbench/wecom/callback`；回调中调企业微信 `gettoken` / `auth/getuserinfo` / `user/get`，
  拒绝访客与停用成员，应用权限不足时可降级保存成员账号。
- 同步页：云端账号接口迁到 `/sync/account`、`/sync/login`、`/sync/logout`，保留旧
  `/account/login`、`/account/logout` 兼容别名；云端登录与本地账号状态互不影响。
- 回调与网络：`/workbench/wecom/callback` 声明 `auth: "anonymous"`，避免企业微信跳回时被
  DSH webserver 鉴权拦成 `forbidden`；企业微信接口超时由 5 秒放宽到 15 秒（可用
  `WB_WECOM_TIMEOUT_MS` 调整），超时错误会提示检查宿主网络或配置 `HTTPS_PROXY`；
  登录失败说明页改回 HTTP 200，避免浏览器/反向代理显示原始 400。
- 网络诊断：`fetch failed` 现在会带出底层原因（如 `ECONNREFUSED 127.0.0.1:7897`）并按
  DNS/连接被拒/超时/TLS 给出提示；README 补充 WSL 下 `127.0.0.1` 代理不可达的说明。
- 可信 IP：60020 提示改为给出企业微信后台的具体配置路径，README 补充可信域名前置条件与
  动态出口 IP 注意事项。
- 扫码体验：企业微信登录改为工作台内 `dialog` 弹层，内嵌企业微信 jssdk 二维码页；
  扫码后由二维码页 `postMessage` 回传 code/state，工作台调用 `/account/wecom/complete`
  完成登录，不再新开标签页，也不经过 `/workbench/wecom/callback` 跳转。
- 配置校验：账号页显示当前工作台回调地址，提供「使用当前地址」按钮；保存的回调地址与
  当前工作台地址不一致时直接提示，避免把代理端口误填成回调端口。
- 宽档修复：账号宽档页补挂 `PanelHost`，修复桌面端点击「企业微信登录」时弹层已入栈但
  页面没有渲染容器、表现为“没有反应”的问题。
- 文案：中英文新增 `account_*` 系列文案，更新 `wecom_*`、`cloud_shared_hint` 与 `sync_desc`。

## 0.36.1 — 2026-12-12

首页底色改为可配置：新增宿主配置项 `ui.homeTransparent`（默认开），首页只留主题底层；
其它页面默认仍不透明，透明度改由各页面属主自己的配置项决定。

- 底色契约：新增共享库 `packages/addons/lib/page-surface.cjs`，插件页面按自己的配置项调用
  `mount(transparent)` 把 `data-wb-page-transparent` 写到 `<html>`，卸载即还原；样式侧只认这个属性，
  不再新增第二个全局透明开关（透明度归页面属主，宿主只出机制）。该库已进宿主共享层
  `window.__WB_SHARED__`（共享表版本 2→3），插件侧不用各打一份。
- 样式：`html[data-wb-page-transparent] .wb-root` 去掉垫底 layer-2 与毛玻璃，只留主题 base；
  `.wb-root` 的两层底色（base + layer-2）保持不变，另加 `.wb-root.wb-home-transparent`
  只保留 base；皮肤主题把 base 的 alpha 调 0 时首页透出壁纸，普通主题观感不变。
- 客户端：`ui.homeTransparent` 经 `hostValues` 传进首页 props，宽/紧凑/窄三档壳统一走
  `HomeLayout.rootClass()` 写根节点类名，避免只改一档而窄屏仍是深色底。
- 配置：新增「界面 · 首页背景透明」开关；关掉后首页与其它内置页一样用主题底色铺满。
- 测试：`test:clients` 的首页用例逐档断言根节点类名随开关变化，`test:host-data` 断言新项默认 `true`；
  `test-theme-states` 新增底色契约段（`apply/current/mount` 还原、两条样式规则存在、默认态仍两层底色）。

## 0.36.0 — 2026-12-12

资源库改为宿主内置能力（与事件队列、自动化同类），不再是子插件；新增「资源」页与 `resources.*` 元 action。

- 后端：新增 `packages/shell/src/resources/`，把原插件内核（目录树、导入、巡检/GC、云传输）迁入宿主，
  以 `wb-shell-resources` 伪域登记 8 张表；`resource` 走 whole 同步 + `reconcileResourceTree`，
  `resource_link` 走行级 LWW，其余为本机 ephemeral 表；宿主启动时做一次巡检并把在途传输续跑。
- 动作：22 个 `resources.*` action 直接进宿主元 action 表（`resources.tree/list/get/mkdir/rename/move/
  delete/restore/purge/import/scan/verify/gc/cloud/transfers/storeStatus/stats/os/update/capabilities` 等），
  插件来源与 agent 来源都可见，不再依赖插件注册。
- 内容出口：`GET /workbench/api/resources/content?id=` 由宿主直接提供，支持 Range 与 HEAD，供预览/下载。
- 配置：根路径与配额登记到配置中心 `wb-shell-resources`，整份 `localOnly`（不随账号同步）。
- 界面：`packages/shell/client/pages/resources/` 两个页签（资源 / 同步）宽窄两档，首页「管理」区加入
  资源卡；样式全部取主题 token。
- 移除：`packages/addons/resources`、发布清单与结构映射里的插件条目、客户端测试的插件分支；
  资源内核用例迁到 `scripts/test/host/test-host-resources.mjs`。
- 同步/备份：资源伪域进 `extraSyncDomains` 与 `backupDomains`，字节不进备份。

## 0.35.42 — 2026-12-12

把宿主的客户端源码 `packages/shell/client` 从扁平 97 个文件按功能拆成子目录，只做纯路径迁移，行为不变。

- 分组：`host/`（宿主页框架与显示裁决）、`chrome/`（顶栏、页签、视图菜单、插槽等外壳）、`parts/`（面板
  图标、标题文案一类小组件）、`styles/`、`locale/`，以及按页面归类的 `pages/{home,views,data,queue,actions,
  audit,config,theme,account,automation}`；根目录只留白名单入口 `client.src.cjs` 与构建产物 `client.js`。
- 迁移：95 个文件 `git mv`，291 处内部 `require`、241 处脚本与文档里的路径引用用脚本批量重写（相对
  路径按新旧位置重算，不靠人肉替换）；`scripts/structure-map.json` 的 `shell/client-automation` scope
  换成覆盖整棵树的 `shell/client`，`entries` 只放 `client.src.cjs`、`generated` 放 `client.js`。
- 测试：`test-event-queue-page` / `test-host-conflict-ui` 里对源码 `require` 的字面量断言改成不依赖目录
  深度的正则（`(?:../)*` 前缀），`test-structure` 的基线补登根目录两个文件，`view-tabs.test.mjs`
  随入口一起上跳一层；顺带修正 `test-agent-access-ui` 里两处下线插件页后遗留的陈旧断言（首页卡 11 → 10、
  路由 `require` 路径）。

## 0.35.41 — 2026-12-12

下线工作台自己的「插件」页：前端界面与后端 action 一起移除，安装与升级统一交给 DSH 的插件页。

- 后端：删除 `src/actions/host/host-addons.ts`（`host.addons.list` / `versions` / `checkUpdates` /
  `install` / `retryMigration` 五个 action），`createActions` 的 `pluginCtx` / `retryDomain` 两个参数与
  `index.ts` 的 `retryDomainSetup` 一并删除——它们只服务这五个 action。
- 前端：删除 `addons-{page,model,parts,wide,pad,compact,narrow,short}.cjs` 八个文件；`host-variants.cjs`
  去掉 `addons` 宿主页条目（宿主内置页 10 → 9）、五个壳的 require；`client.src.cjs` 去掉
  `route === "addons"` 分支；`system-pages.cjs` 去掉首页「插件」卡；窄档/平板档首页与设置页的
  「插件」按钮一并删除，空态文案改为「在 DSH 的插件页安装插件后回到这里」。
- 迁移失败不再可重试：`AddonErrorPanel` 改为只读提示（原因 + 迁移前快照路径 + `migration_retry_hint`
  指路），恢复办法是用 DSH 的插件页重装该插件。`/workbench/api/backup/domain-db` 端点为备份功能保留。
- 文案与样式：删掉 `tab_addons` / `addons_desc` / `host_go_plugins` / `plugins_failed` /
  `migration_retrying|retry_ok|retry_failed|export|exporting|export_failed` / `addons_switch_*`，
  删掉 `.wb-addons*`（33 行）与 `.wbh-addons-*` / `.wbh-addon-*`（10 行）样式。
- 测试：删 `scripts/test/host/test-host-addons.mjs` 与 `test:host-addons` 脚本；`test-migration-guard`
  去掉「重试恢复」与插件页渲染两段；`test-host-pages` 只保留 `hostApi` 适配器断言；`test-clients`
  去掉插件页场景；`test-views-inventory` 的内置页计数改跟注册表走。

## 0.35.40 — 2026-12-12

视图总览页补上宿主 10 个内置页这一来源：聚合层、模拟器与四档渲染都能看到它们。

- 来源：`buildInventory` 增 `hostPages` / `hostPagesTitle` 入参，产物是置顶的伪插件分组
  （`key: "host-pages"`、`builtin: true`、`version: ""`）。注册表由页面传进来
  （`hostPagesOf(PAGES, { t })`），聚合层不 require `host-variants.cjs`，纯函数测试可以用垫片
  加载真注册表再比对，不必手抄 10 条清单。
- 单一来源：`PAGES` 每项补 `titleKey`（locale 的 `tab_*`）与 `icon`（`host-icons.cjs` 的键），
  页面不再拼名称或兜底首字母；`ICONS` 补 `home`、`theme` 两项，locale 补 `tab_home`、`tab_theme`、
  `theme_desc` 与 `host_pages_group`/`_desc`（后两者原先被 `system-pages.cjs` 用着却没有键）。
- 口径：内置页的变体展示文本统一补成 `<pageId>.<变体>`（兜底宽档 `<pageId>.wide`），与真宿主
  `data-wb-variant` 逐字相同；页面内部用 `currentRaw` 保留裸变体 id 做命中比对。
- 规则：E1/E2/E6/W1/W2/I1/I3 对内置页不适用，其问题清单恒为空，页面总计数不受影响。
- 渲染：宽档中栏标题列、平板档行、窄档行在最前面画语义图标（`.wbvi-ico`，颜色落在 svg 上），
  内置页行显示名称而不是路由名；默认选中仍是第一个业务插件，宿主分组只置顶显示。
- 测试：`scripts/test/ui/test-views-inventory.mjs` 增 5 条用例（条目等于 `PAGE_IDS`、变体数与
  `display` 一致、10 个设备预设上模拟器与 `resolveHostVariant` 同结论、不新增问题计数、
  宽档选中宿主分组时中栏按 `<pageId>.wide` 列出），当前 20/20 通过。

## 0.35.39 — 2026-12-12

Action 权限详情抽屉重排信息层级：参数拆成「名称 + 必填徽标 + 类型」加独立说明，来源行换成可读名称，
保存反馈常驻抽屉底部。

- 参数：原先一行把「类型 · 必填 · 说明」拼在一起，390 档只能看到省略号；现在每参数一行
  名称（等宽字体）+ 必填/可选徽标（带前置圆点、`aria-label` 走完整文案）+ 右侧类型，说明另起一段折行。
- 来源：复选框后面只有裸 id（`ui` / `agent`），现在给出名称与一句说明（locale 新增
  `action_origin_*` 与 `action_origin_*_desc`，中英各四条）；未登记的新来源降级显示原始 id，不留空标签。
- 反馈：保存中/已保存/失败原因移到共享抽屉的常驻底条（`role="status"` + `aria-live="polite"`），
  正文滚到第 5 个参数时也能看见结果；没保存时显示一句操作说明而不是空白。
- 刷新：抽屉是命令式压栈的，render 闭包会攥住打开那一刻的快照。新增 `snapRef/toastRef/savingRef`
  与「状态变化后 `store.replace(栈顶)` 重画一次」，勾选态与底条文案跟着最新快照走。
- 测试：`scripts/test/host/test-host-pages.mjs` 补参数行、徽标无障碍名称、底条 role/aria-live、
  来源名降级与 locale 四条来源名齐备的断言。

## 0.35.38 — 2026-12-12

宿主三个窄档详情抽屉统一走共享内容容器：不再横向滚动、不再贴边。

- 新件：`packages/addons/lib/drawer-sheet.cjs`（`Sheet(h, { className, footer }, children)`）。
  根节点 `.wbdrawer` 声明 `border-box`，正文段 `.wbdrawer-body` 统一 12px 左右留白 +
  `overflow-wrap:anywhere`，需要常驻底条时传 `footer`（`.wbdrawer-foot`，正文自己滚、底条不动）。
- 横向溢出的真正原因：`.wbh-card` 是 `width:100%` + padding 12px + border 1px，在 content-box 下
  比容器宽 26px，父级 `.wbh-main` 于是横滚（审计、Action 两个抽屉实测 390 → 416）。
  `.wbdrawer *{box-sizing:border-box}` 一次收口；视图抽屉则是 `.wbh-panel-stack` 无内边距贴边 +
  `.wbvi-matrix table{min-width:520px}` 撑破，抽屉内改成定宽表格 + 单元格折行。
- 接入：`audit-page.cjs` 的记录详情与筛选抽屉、`views-list.cjs` 的 `openDetail` / `openOverview`、
  `actions-page.cjs` 的 `openAction` 全部换成 `Drawer.Sheet`；筛选抽屉的两个动作下沉到常驻底条。
- 样式注入：`narrow-shell-styles.cjs` 把 `DS.styles` 与共享件样式一起注入（仍只有一处 `NARROW_SHELL_CSS`）。
- 测试：新增 `packages/addons/lib/drawer-sheet.test.mjs`（结构 + 三条样式防线）；
  `scripts/test/audit/test-audit-ui.mjs` 与 `scripts/test/host/test-host-pages.mjs` 断言抽屉根是
  `.wbdrawer`、不再出现 `.wbh-main`、筛选动作有底条。

## 0.35.37 — 2026-12-12

窄档顶栏「⋯」视图菜单不再被页面内容压住：菜单改为 portal 到顶栏外面的 `.wb-root`。

- 根因：`.wb-root .wb-immersive-bar` 带 `backdrop-filter`，自己就是层叠上下文；菜单的
  `z-index:70` 只在这个上下文内部生效，页面里的粘性日期条（`z-index:1/2`）与相对定位行
  处在更外层，会整片盖住顶栏上下文，第三项点不到。
- 改法：`view-menu.cjs` 用 `react-dom` 的 `createPortal` 把菜单挂到 `node.closest(".wb-root")`
  （`menuHostFor`），菜单因此与页面内容同级、`z-index:70` 直接对页面生效。挂 `.wb-root` 而不是
  `document.body`：token 定义在那里，且它 `position:fixed;inset:0` 同时是浮层的包含块，锚点不偏。
- 没有给顶栏加 `z-index`：那会把页面里 `z-index:900` 的面板栈整体压到顶栏下面，遮罩盖不住顶栏；
  顶栏的 `backdrop-filter` 保留。`react-dom` 取不到时退回内联渲染，行为退化但不崩。
- 测试：`scripts/test/host/test-host-display.mjs` 的「窄档顶栏」段补一条 `menuHostFor` 行为断言
  （容器是顶栏外面的 `.wb-root`，拿不到 DOM 返回 null），`scripts/shared/data-ui-harness.mjs`
  的 require 桩放行 `react-dom`（垫片无 DOM，走退化路径）。
- 规范：`docs/AGENTS规范/UI/05-弹层与对话框.md` 新增第 5 节「顶栏里的弹层必须离开顶栏的层叠上下文」。

## 0.35.36 — 2026-12-12

「视图」总览页与其余页面统一：字号回到正文 13px、元信息 12px，空态与左右分栏改用共享件。

- 字号：`.wbvi-chip` / `.wbvi-pane-h` / `.wbvi-table` / `.wbvi-variant` / `.wbvi-issue` / `.wbvi-hit`
  由 12px 提到 13px，`.wbvi-mono` / `.wbvi-tag` / 设备矩阵由 11px 提到 12px；此前这套表格
  自成一套密度，比宿主其它页密一档。
- 空态：宽档三处「先选插件 / 先选视图 / 没有视图」与问题清单空态原先各自写一行 `.wbvi-empty`
  灰字，现统一走共享 `state-panel.cjs` 的 `StatePanel`（标题 + 说明 + 一个动作），
  与平板档、窄档已有的空态同源；`.wbvi-empty` 这一套自写样式随之删掉。
- 分栏：宽档左栏改走共享 `split-panel.cjs`，宽度可拖、键盘可调，页面不再写死 220px 栅格；
  中右两栏是同内容的「表 / 详情」，仍按固定比例并排。
- 内联尺寸清零：`views-parts.cjs` 与 `views-wide.cjs` 里的 `style={{...}}` 全部换成
  `.wbvi-kv` / `.wbvi-field.inline` / `.wbvi-variant-h` / `.wbvi-wrap` 等样式表类名。
- 键盘：中栏视图行补 `tabIndex` 与 Enter / Space 选中，焦点环画在整行上，`aria-current` 选中态保留。
- 顺手修：宿主主样式表此前没有注入 `state-panel` 的样式，内置页（首页、队列、数据等）的
  空态一直是「有结构没版式」的裸文字；现在与其它共享件一起注入一次。

## 0.35.35 — 2026-12-11

账号与同步、审计日志、Action 权限三页改成「一档一壳」，窄屏不再靠 CSS 压扁桌面布局。

- 根因：三页此前在 370–519 宽下仍把整页卡片、六列表格与「左域右 action」两栏塞进一列，
  靠 `[data-wb-lt760]` 隐藏筛选、把表格改成块级卡片、把域清单收成一行摘要。结构切换写在
  CSS 里，既违反 UI 规范「一档一个独立壳」（`docs/AGENTS规范/UI/08-窄屏与移动端.md` 红线 6），
  也把二级信息留在主平面上（`docs/AGENTS规范/UI/11-窄屏容器与控件选型.md` 要求筛选、目录、
  详情进 `panel-host` 抽屉）。用户实测 390 宽「没太大变化」，说的就是这个。
- 修法：每页拆成「状态容器 + 变体声明 + 宽/紧凑/窄三档壳」。状态容器（`account-page.cjs`、
  `audit-page.cjs`、`actions-page.cjs`）持取数、筛选草稿、已选域与抽屉栈；`host-variants.cjs`
  新增 `account` / `audit` / `actions` 三组变体（≤759 紧凑、≤519 窄，`component` 互不相同）；
  宽档壳保留桌面原形态，卡片流壳（`*-cards.cjs` 工厂 + 两档薄壳）主平面只做一件事：
  顶栏一处主操作、一列记录卡、底部主操作。
- 抽屉：审计筛选、Action 域选择与搜索用 `kind:"bottom"`（轻量多选）；审计记录详情、
  Action 参数与逐项来源开关用 `kind:"full"`（需要返回栈）。宿主页没有业务插件的面板实例，
  由页面自己 `PM.createStore()` 交给 `PM.PanelHost`，状态留在容器里，旋转/改窗口不丢。
- 决策：共享选域器 `packages/addons/lib/action-domain-picker.cjs` 撤掉 0.35.34 加的窄档折叠按钮，
  结构切换归各档壳；`system-pages.cjs` 的 `actionsPage` 只转发 `actionsWide`，避免同一页两份渲染。
- 顶栏按钮：`react/jsx-runtime` 的 `jsx.jsx(type, props, key)` 第三参是 key，不是子节点。首轮把返回图标与
  `↻`/`☰`/`⋯` 当第三参传，窄档顶栏于是只剩三个空白方块（用户实测截图指出）。改为一律写进 `children`，
  真宿主 390 宽下返回图标、筛选入口与刷新按钮都有内容；同时修掉「同账号设备」把 `{n}` 当字面量输出的问题，
  审计记录详情的结果列改用新键 `audit_result_ok/fail`（此前误用筛选选项文案「只看成功」）。
- 回归：`scripts/test/host/test-host-pages.mjs`（账号与 Action 的三档壳、首屏、抽屉、来源开关）、
  `scripts/test/audit/test-audit-ui.mjs`（筛选抽屉、记录详情、页大小）、
  `scripts/test/queue/test-agent-access-ui.mjs`（多域视图与宿主接线）、
  `scripts/test/host/test-host-narrow-pages.mjs`（变体声明与「样式里不再有结构开关」）、
  `scripts/test/client/test-clients.mjs`（路由浅渲染展开容器）。
- 验证：`pnpm build && pnpm dist:shell`、`pnpm audit:changelog`、`pnpm test` 192/192 通过；
  `node scripts/audit/ui/audit-display-variants.mjs --update-baseline` 补齐三页的设备矩阵基线。
  真宿主（`wb-e2e` profile，390 宽）：账号 `account.narrow` 一列入口卡、设备抽屉 `kind=full`；
  审计 `audit.narrow` 50 张记录卡、筛选抽屉 `kind=bottom` 六项、记录抽屉 `kind=full` 六字段；
  Action 权限 `actions.narrow` 73 张卡（已选 1 个域）、域抽屉 13 个复选框、action 抽屉 11 行参数
  与来源多选；三页顶栏按钮均有可见内容，console 无报错。

## 0.35.34 — 2026-12-11

Action 权限页（多域）补窄档：域清单收成一行「域 · 已选 N / M」摘要，点一下就地展开。

- 根因：多域页在 390 宽度下左栏域清单折到清单上方并限高 180px，既占掉首屏也把 action 清单挤下屏；想换域还得先滚回页面顶部。
- 修法：`packages/addons/lib/action-domain-picker.cjs` 在清单外包一层 `button[data-domain-toggle]`（已选域数 + 折叠箭头，`aria-expanded` 与 `data-collapsed` 同步），清单收进 `-domains-body`；`packages/addons/lib/action-schema-style.cjs` 让这个按钮在宽档 `display:none`、窄档展开才显示，收起时只留摘要一行、展开时限高 45vh（320px）并在框内滚动。
- 参数表沿用既有的窄档「名称 / 类型 / 必填 + 约束与说明整行」网格，不再横向滚动；来源开关的保存回执在窄档允许换行，失败原因不会被截断。
- 决策：宿主 Action 权限页没有 panel-host 实例，做一个页内轻量抽屉会多一层遮罩与焦点管理，因此选择「就地展开」——一次点击即回到原位置，也不需要新增弹层。
- 回归：`pnpm test:action-schema`（含 `test-agent-access-ui.mjs` 新增的摘要开关 aria 与展开断言）、`pnpm test:shared-ui`（13 个插件共享控件覆盖不变）。
- 验证：`pnpm build`、`pnpm dist:shell`、`pnpm test` 全绿；插件页固定单域的渲染分支一字未改。

## 0.35.33 — 2026-12-11

账号与同步页、审计日志页补窄档布局：首屏先给结论，筛选与登录表单收进按钮，记录表格变卡片。

- 根因：两页在 370/390 宽度下仍是宽档结构——账号页把登录表单、设置卡、设备卡、同步与冲突面板全堆在一屏，审计页把六项筛选排成一行、六列记录表靠横向滚动；用户首屏看到的是表单和滚动条，而不是「登录了没、最近发生了什么」。
- 账号页：新增三行窄档摘要（登录状态 / 云端类型 / 上次同步），登录表单收进「登录 / 注册」开关（表单挂 `data-collapsed`）；同步与冲突面板沿用既有的窄档规则，进度数值允许换行，不再横向滑动。
- 审计页：筛选收进 `audit-toggle-filters` 开关（文案带已生效条数），记录表在窄档改成「字段名 + 值」卡片（`td[data-label]` 由 `::before` 显示字段名），表头隐藏、不再横向滚动；分页、页大小、刷新与空/加载/失败三态保持原样。
- 决策：不引入宽度 JS 判定，统一用「组件状态 + `data-*` + `[data-wb-lt760]` CSS」；宽档 CSS 不命中窄档规则，所以桌面外观不受影响，也不必维护两套结构。
- 回归：`pnpm test:host-narrow-pages`（C 段按选择器取声明块，逐条钉住「宽档隐藏、窄档生效」）、`pnpm test:host-pages`（未登录也有摘要卡、登录表单默认收起、点一次展开）、`pnpm test:audit-ui`（筛选开关的 aria 状态与 `td[data-label]` 六字段）。
- 验证：`pnpm build`、`pnpm dist:shell`、`pnpm test` 全绿；`pnpm audit:classnames`、`pnpm audit:narrow` 无新增。

## 0.35.32 — 2026-12-11

云端不可达不再把「账号与同步」页挂住：云端请求都有超时，首屏先把本机部分画出来。

- 根因：`cloudFetch` 是裸 `fetch`，没有 deadline。云端地址配错或私人云服务没起来时，请求会一直等
  到内核超时，`GET /account` 长时间不返回，`AccountTab` 的 `if (!me)` 分支把整页变成一个「…」。
- 修法：`cloudFetch` 接受第四个参数 `timeoutMs`（默认 `CLOUD_TIMEOUT_MS` = 5 秒），内部自建
  `AbortController`，超时与网络错误收敛成带 `code`（`CLOUD_TIMEOUT` / `CLOUD_UNREACHABLE`）和可读
  原因的异常；`/account` 的 `/v1/me` 探测改用 `CLOUD_PROBE_TIMEOUT_MS`（3 秒，与 `cloudHealth`
  同一常量），连不上仍是 200 + `cloud_reachable: false` + `cloud_error`。
- 修法（界面）：`AccountTab` 首屏渲染云端类型卡（显示「正在连接云端…」）+ 连接中卡
  （`data-wb-state="cloud-pending"`）+ 当前设备卡；`/account` 落地只替换云端区，`api.get` 的失败
  回调也接住，落到带「重试」的失败卡。新增中英文案 `cloud_connecting` / `cloud_connecting_hint`。
- 回归：`scripts/test/host/test-host-account-offline.mjs` 增加黑洞端口段（3 秒内收敛、不拖到 5 秒）；
  `scripts/test/host/test-host-pages.mjs` 增加首屏三卡与请求失败两种渲染断言。
- 验证：`pnpm build`、`pnpm dist:shell`、`pnpm test` 全绿；真宿主改不可达 IP 后 1 秒内可见设置卡、
  设备卡与「正在连接云端…」，超时后转「云端连接失败 + 原因 + 重试」。

## 0.35.31 — 2026-12-11

自动化页窄屏与桌面档补齐按钮与容器的主题样式：不再露出系统灰底，缺规则的类名归零。

- 根因：宿主 `styles.cjs` 里没有全局按钮复位，自动化壳里的裸 `<button>`（「⋯」页签菜单、区块右上「查看全部」、失败规则行、模板行）沿用浏览器默认灰底与系统字体，跟旁边的主题卡片一眼看出不是一套；同时 `.wba-n-topmore`、`.wba-n-linkbtn`、`.wba-n-center`、`.wba-n-failrow` 只有布局声明，没有边框、底色、前景色与四态。另有一批类名只在 JS 里出现、样式里没有规则（壳根、区块小标题、编辑器顶栏、面板列表行、AI 投递历史行、设置折叠组、桌面档根容器），等于布局声明全空。
- 命名统一：CSS 里已有的窄档规则用带连字符的 `.wba-n-field`、`.wba-n-row-between`、`.wba-n-label`、`.wba-grow`、`.wba-section-title`，JS 里却分别写成 `wba-nfield`、`wba-nrow-between`、`wba-nlabel`、`wba-ngrow`、`wba-sec-title`——两边对不上就等于没有样式。选「改 JS 跟 CSS」而不是改 CSS 跟 JS，理由有二：已有规则的写法是多数派（连字符），且 `wba-n-*` 是本页窄档的统一前缀，一眼能看出属于同一族；`wba-ngrow` 直接并到共享的 `.wba-grow`，不再多一个同类工具类。
- 修法：`packages/shell/client/automation/styles.cjs` 增加一层 `:where(.wba-wrap,.wba-n-shell,.wba-m-shell,.wba-wide,.wba-panel,.wba-modal) button` 复位（`appearance:none`、无边框透明底、`color:inherit`、`font:inherit`、`cursor:pointer`）并补齐 hover/active/focus-visible/disabled 四态；作用域用 `:where` 包起来把权重压到 0，各按钮自己的 `.wba-*` 规则永远能盖住这层兜底，不会出现「兜底 hover 底色顶掉按钮强调色」。四个只有布局的类按用途补外观；13 个缺规则的类按用途补规则（壳根与桌面根容器撑满、区块小标题走 muted、编辑器顶栏带分隔线、面板列表行整行可点、AI 投递历史行正文可换行、设置折叠组按卡片描边）。颜色全部走 `--wb-*` 主题 token，无写死色值。
- 回归：`scripts/test/automation/test-automation-narrow.mjs` 新增四段——自动化源码里 `className` 引用的每个 `wba-*` 类都能在样式里找到规则、旧的非连字符类名已清空、按钮四态规则齐备（含 `appearance:none` 与 `font:inherit`）、样式里不出现 `#xxx`/`rgb()` 写死颜色。
- 验证：390×844 与 834×1194 真宿主下五面（概览/规则/运行记录/设置/编辑器）无原生灰底，按钮四态可辨；左右不留白（`.wba-n-shell`、`.wba-wide` 撑满）。

## 0.35.30 — 2026-12-11

补窄屏配置面板缺失的水平内边距：内容不再贴着屏幕边缘。

- 根因：窄档与紧凑档把配置页 push 成整屏面板，而面板内容区 `.wbpanel-content` 是全部面板共用的，只负责滚动与纵向 flex，不给水平内边距——目录树、选择器都靠自己的行内边距排布。配置面板的内容根（宿主的 `.wbh-domain-pane-body`、业务域的 `.wbh-settings-pane`）既不是卡片也不带内边距，宽档靠页级 `.wbh-main` 兜着看不出来，一进面板就贴着屏幕边缘，390 宽下左右只剩分组卡片自己的描边。
- 修法：内边距补在只给配置面板用的外框上——`settings-parts.cjs` 新增 `paneBody`，`settings-model.cjs` 的 `openDomain` 两个分支（宿主与业务域）都套一层 `.wbh-panel-pane`，样式按左右 12px + 底部安全区。没有去改 `.wbpanel-content`：那是所有面板共用的，全局加 padding 会让目录树、选择器这类自带行内边距的面板变成双层内边距。pad 档的详情列本来就在 `.wbh-main` 里（页级 10px + 卡片自带边距），再套一层会变成双层内边距，所以只给真正缺内边距的面板 render 套。
- 底线守住：外框不写 `max-width`、不写居中，页面继续撑满；320 宽不产生横向滚动（外框 `min-width:0`）。
- 回归：`scripts/test/host/test-host-settings-narrow.mjs` 的 B 段，断言外框类名与内容透传、左右 12px 与安全区、`.wbpanel-content` 未被加 padding、外框不带 `max-width`/居中。两个用例合并在一个文件里，是因为 `scripts/test/host` 直接文件数已达上限 12。
- 验证：390×844 真宿主下宿主配置与 message/tasks 业务域面板左右各 12px，320 无横滚。

## 0.35.29 — 2026-12-11

窄屏与紧凑档配置页去掉重复的「数据与备份」组：备份入口只留顶栏一个。

- 根因：窄档（≤519）目录固定三组，第一组「数据与备份」下只有一行「备份与导入」，而同一屏顶栏右上的 `topActions` 已经挂着同一个主按钮——同一入口出现两次，还白占一组高度；紧凑档（≤759）把备份行并进了组内，组标题却仍叫「数据与备份」，实际装的是宿主配置，名不副实。两档的 `onOpen` 里因此都留着一条 `entry.key === "backup"` 的分支，既绕开 `openDomain` 的正常路径，也让「目录每一行都是一个配置域」这条约定失效。
- 修法：窄档目录改为两组——「插件配置」「宿主」；紧凑档同样两组，装宿主配置的组标题改成真实职责名（`config_host`）。两档顶栏备份按钮抽成 `settings-parts.cjs` 的 `topActions`，成为这两档唯一入口；壳里的 `onOpen` 只剩 `model.openDomain(entry)`。分组构成抽成纯函数 `narrowGroups` / `compactGroups` 并导出，测试可直接断言分组而不必渲染整页。已无引用的 `config_backup_group`、`config_backup_entry_hint` 中英文案一并删除（`config_backup_entry` 仍被顶栏使用，保留）。pad 档不动。
- 决策：紧凑档是在「删掉组内备份行」与「改标题、把行留下」之间选择的——顶栏已有同一入口，留下就是两处入口，所以删行。
- 回归：`scripts/test/host/test-host-settings-narrow.mjs` 的 A 段（`pnpm test:host-settings-narrow`），断言两档分组键序与组标题、目录内无 backup 键、无空组、紧凑档行仍带 key 与徽标、`topActions` 只有一个主按钮且回调真的触发、两语文案的增删。
- 验证：390×844 真宿主下窄档目录只剩两具组，顶栏备份按钮仍能打开备份面板；320 无横滚。

## 0.35.28 — 2026-12-11

再修手机端配置页「打字几秒后整块重置、软键盘自己收起」：这次是组件被 remount，不是禁用。

- 根因：`host-pages.cjs` 的 `hostConfigPane` 在渲染函数体内调 `createDisclosure(...)`，每帧都产出一个新的 `Disclosure` 组件函数。React 按组件类型身份做复用，类型一变就把整块 `<details>` 连同里面的行、输入框全部卸载重挂；焦点与本地草稿都挂在被销毁的 DOM 上，于是输入几秒后页面「像刷新」、键盘收起、刚打的字回退成服务端值。手机端软键盘会跟随焦点，暴露得最明显。0.35.27 解决的是「落库期间被 disable」，这一版解决的是「DOM 被重建」，两者叠加才是用户看到的完整现象。
- 修法：把折叠外壳提到模块级按 React 实例缓存（`disclosureFor(react)`，与 `event-payload-overlay.cjs` 的 `modalFor` 同一写法），配置分组与「云端」卡共用同一个组件类型。
- 同类缺陷一并收掉：`data-pages.cjs` 的备份页签组件（`backupTabFor`）、`system-pages.cjs` 的 Action 权限页（`actionSchemaView`）原先也写在渲染函数里，每次渲染重建组件类型——前者让「切回浏览页签仍留在树上、半填表单不丢」的保活失效，后者会丢搜索框焦点与域勾选滚动位置。
- 回归：新增 `scripts/test/host/test-host-config-remount.mjs`（`pnpm test:config-remount`），用同一个 React 垫片把三处各渲染两次，逐个节点断言组件类型是同一个函数对象；在旧代码上直接失败。
- 验证：Playwright 390×844 真宿主复跑「连续输入 / 软键盘压缩视口 / 保存回包」三条，输入框节点与焦点全程存活。

## 0.35.27 — 2026-12-10

修手机端配置页「打几个字就丢焦点、软键盘自己收起」。

- 根因：配置表单的文本控件是「受控 + 按键即落库」——`config-form.cjs` 的 `onChange` 每次都发一版写库，父级（`host-config-domains.cjs` 与窄档 `settings-parts.cjs`）随即把整份表单置 `busy`，而所有控件都写着 `disabled: busy`。移动端正在聚焦的输入框被 disable，系统立即收起软键盘并丢焦点；响应回来 `busy` 复位也不会自己把焦点还回来，用户只能再点一次，于是表现为「输入几个字页面就刷新/键盘消失」。宽档用鼠标感知不到，只有手机端暴露。
- 修法：新增 `config-draft.cjs` 的 `createCommitQueue`（停手 400ms 合并提交），文本/多行文本控件改成「本地草稿 + 停手或失焦提交」；落库期间文本控件不再被 disable，只有条件不满足、整组锁定这类真禁用才置灰。服务端快照回来时只在不覆盖未提交草稿的前提下同步，`draft` 追平服务端值后自然回落到真值，不会闪回旧字。
- 副作用收敛：连续输入从「每键一条请求」变成「停手一条」；`busy` 也不再让整行淡化，落库期间的视觉抖动一并消失。选择/开关/滑块等非文本控件的行为不变。
- 验证：`test:config-draft`（去抖合并、失焦立即提交、空串落库、cancel）；`test:config-form` 增加「落库期间文本输入框不被禁用 / 整组锁定时仍禁用」两条边界。

## 0.35.26 — 2026-12-10

修被面板栈包住的视图滚不动（窄档/短屏档站点统计页看不到底部清单）。

- 根因：`PanelHost` 的 `.wbpanel-base` 只给 `overflow:hidden`，没有像 `.wb-view-host` 那样给子视图留滚动槽。视图根一旦从「宿主视图的直接子节点」变成「底座的下子节点」，宿主那条 `.wb-view-host>:where(*){overflow:auto}` 就命中不到；底座又把溢出裁掉，于是内容超高、页面纹丝不动。站点统计页是唯一把整页再包一层面板栈的视图（时间范围面板要盖在页上），所以只有它中招；宽档/中档不包面板栈，看起来正常。
- 修法：`panel-host-styles.cjs` 补 `.wbpanel-base>:where(*){flex:1 1 auto;min-height:0;max-width:100%;overflow:auto;overscroll-behavior:contain}`，与宿主兜底同义、同样用 `:where()` 降权——视图自己声明了 `overflow` 或有内层滚动槽时仍按自己的走，不会变成双层滚动条。
- 兜底锚点：`pnpm audit:narrow` 新增 `panel-base-fallback` 检查（底座子节点兜底必须存在），`UI/01-布局与页面骨架.md` 把「两半契约」改成「三半」。
- 验证：`panel-host.test.mjs` 断言底座兜底的四个属性；站点窄屏渲染测试断言窄/短档底座唯一子节点就是 `.wbs-stats`、宽/中档不包面板栈。真宿主 390×500 与 390×844 下统计页可滚到底部清单。

## 0.35.25 — 2026-12-10

修窄屏首页真正的「底部留白」：空的面板底座不再占位。

- 根因：`PanelHost` 用 `display:contents` 包了一层，里面的 `.wbpanel-base`（`flex:1;min-height:0`）会被提升成外层 flex 布局的**兄弟 flex 项**。首页只传 `store`、不传 `children`，底座仍然被渲染，于是和 `.wbh-main` 平分高度：440×900 实测主区只有 403（内容 925 被截断），底座白占 385，页面上半截内容、下半截空气。上一版把「留白」归因到皮肤底色只解释了一半——底色补上以后空档依旧存在。
- 修法：`PanelHost` 只在真的拿到 `children` 时渲染底座（`undefined`/`null`/`false`/空数组/空字符串都算没有），没有面板也没有内容时整层不产生任何盒子。面板栈、遮罩、`data-veiled` 逻辑不变。
- 兜底锚点：没有底座时量宿主视图盒改用壳根（`.wb-immersive`，取不到再退 `.wb-root`），用 `doc.querySelector` 前先探测方法存在，测试桩里的假 document 不会被打挂。
- 验证：真宿主 440×900 主区 403 → 787（内容 925，正常滚动，底部零留空），1280 宽档、站点页与任务页无回归，console 无报错。

## 0.35.24 — 2026-12-10

修窄屏首页底部「留白过多」，并补齐窄档安全区阶梯：

- 首页底色不再只取 `--dsw-alias-bg-base`。皮肤把 base 调成透明（`backgroundOpacity:0` ⇒ `--dsw-skin-scrim:0`）时整页底色失效，内容结束处直接透出壁纸，读起来就是「下方留白过多」。改为 base + `--dsw-alias-bg-layer-2` 双层叠加：普通主题观感不变，皮肤下与插件整屏页（`.wb-immersive`）同源地给出不透明底色。
- 窄档 / 紧凑档把管理入口压到主区底部：`.wbh-home .wbh-main>[data-section=manage]:last-child{margin-top:auto}`。插件少时页面以「卡片 + 管理入口」收尾；内容超出时该 auto 边距算 0，等同现状；整理态与无管理入口的情况不受影响。
- 窄屏安全区阶梯补 `.wbh-main` 一档：≤760 用 `max(10px, var(--wb-safe-bottom))`、≤520 用 `max(8px, ...)`，与插件整屏页同一套口径，不再恒吃 `calc(16px + safe-bottom)`。

## 0.35.23 — 2026-12-10

随全量发版统一升一个补丁版本，代码与 0.35.22 相同（无功能变更），用于确认构建产物、安装源与桌面端交付链路。

## 0.35.22 — 2026-12-10

修复宿主页在真实宿主里的三类故障（均由窄屏 v2 改造与页壳拆分引入）：

1. **事件队列、数据两个宿主页白屏**：`useApi()` 只返回 `get/post/del`，页面却调用 `api.call(...)`，`TypeError` 让整个 `main` 插槽崩掉，主区空白且不留恢复入口。`client.src.cjs` 的 `useApi` 补上 `call(action, args)`（打 `/domains/wb-shell/actions/<action>`，`ok:false` 抛错并带 `code/payload`）。
2. **插件页白屏**：`addons-parts.cjs` 把 `{ key, label, onClick }` 描述对象塞进共享 `Card` 的 `actions`，进入 React 子节点即 `Minified React error #31`。改为渲染真按钮元素。
3. **jsx-runtime 第三参吞子节点**：`react/jsx-runtime` 的 `jsx(type, props, key)` 第三参是 key，主题分组、设置目录、备份流程、pad 档插件表格等多处把子节点写在那里，整块内容消失。全部改为 `children`；补 `settings-narrow.cjs`、`addons-pad.cjs`、`backup-flow.cjs` 三处漏改。
4. **配置页显示「没有可配置的插件」**：`settings-model.cjs` 的 `readDomains` 直接取 `body.domains`，而 `hostApi().call` 返回 `{ ok, result }` 信封，改为先 `unwrap` 再取。
5. **主题页 token 值全是「—」**：token 声明在 `.wb-root` 上，`theme-model.cjs` 却从 `document.documentElement` 读，改为读 `.wb-root` 的计算样式。
6. **窄档宿主页缺返回首页入口**：配置、主题、事件队列、数据、插件五页的顶栏在 narrow/compact/pad 档没有 leading 返回，按 `docs/specs/narrow/host-pages.md` 的四槽布局补「返回首页」（宿主页没有「返回上一层」语义，仓库也没有关闭面板的 layout API）。
7. **补 `--wb-text` 与 `--wb-on-accent` 两个 token**：两者被主题页列为可查看 token、插件里有 98 处 `var(--wb-text)` 与多处 `var(--wb-on-accent)`，从未声明；在 `.wb-root` 上按 DSH 主题变量派生。
8. **补两条缺失文案键** `host_action_failed`、`host_auto_refresh`，此前队列页菜单直接显示键名。

## 0.35.21 — 2026-12-10

修复事件队列页统计对象重复的 `dead` 键：`packages/shell/client/queue-controller.cjs` 的 `stats` 字面量把 `dead` 写了两遍，esbuild 打包时输出 `[duplicate-object-key]` 告警。删掉多余的一项，输出与行为不变。

## 0.35.20 — 2026-12-10

宿主内置页窄屏 v2：新增 `host-variants.cjs` 把共享 `resolveVariant` 接到宿主页上，首页与视图注册总览按「一档一个壳」重做（narrow/compact/pad 各自独立组件、状态在壳之上）；数据页与事件队列页补窄档卡流与抽屉，宽档沿用原页面。首页顺序/置顶新增 `ui.homeCardOrder`/`ui.homeCardPins` 两个配置键并落库同步。

## 0.35.19 — 2026-12-09

automation 窄屏 v2：开关即主任务、四步整屏编辑与时间线，三档真实分壳。

- **三档真实分壳**：`packages/shell/client/automation-page.cjs` 只做容器与档位判定
  （`automation/shells/index.cjs` 的 `judgeTier`，宽度判断全仓只出现这一次），
  ≤519 / 520–759 渲染 `automation/shells/narrow.cjs` 与 `mid.cjs`，≥760 原样保留
  桌面形态（`automation/shells/wide.cjs` 直接复用现有视图组件）。页签、筛选、编辑
  草稿、面板栈与保存中 id 全部提到壳之外的容器层，换档不重置状态、不重发 ruleList。
- **开关即主任务**：窄档规则列表一行一卡，名称 + 触发摘要 + 右端共享 `switch`
  就地启停（44px 命中区），启停有进行中态，失败行内提示并恢复原状；「⋯」就地
  菜单提供手动运行 / 编辑 / 复制 / 删除 / 查看记录。
- **规则编辑是唯一的多步全屏**：桌面档仍是模态三步编辑器；窄/中档改整屏四步
  （触发 → 条件 → 动作 → 复核），顶部显示「第 n/4 步」，底部 sticky 上一步 /
  下一步 / 保存，脏表单离开先确认。运行记录改竖排时间线（状态点 + 规则名 +
  耗时 + 摘要），点一条在 bottom 面板看输入输出；设置页为分组折叠清单，危险
  动作走 overlay 确认。结构性 `@media` 断点规则已从 `automation/styles.cjs`
  删除，只保留像素细节。
- 新增窄档渲染测试 `scripts/test-automation-narrow.mjs`（五断言：开关就地
  ruleUpdate、四步整屏编辑、时间线非 table、换档不重发 ruleList、页签收 ⋯）。

## 0.35.18 — 2026-12-09

窄屏壳层收口：顶栏、键盘、旋转与安全区四件事各归其位，14 个业务模块的窄屏改造都坐在这层壳上。

- **视图标签窄档收口**：壳层宽 <520（对齐方案 61 的 `narrow` = `maxWidth:519`）时不再渲染
  `.wb-page-tabs`，改渲染一个「⋯」按钮 + 共享件 `quick-menu` 浮层（`packages/shell/client/view-menu.cjs`
  的 `createViewMenu`/`menuItems`/`anchorFor`）。选菜单而不是横向滚动：横滑没有任何可见提示，等于把
  其余视图藏起来；而且「⋯」这条 ≤420 的四项预算本来就要有，一套机制贯穿全部窄档更省心。
  菜单项直接复用页签的路由 `addon:<id>:<view>`，当前视图打勾。壳层宽度由新增
  `packages/shell/client/shell-box.cjs` 的 `useShellWidth` 实测（量 `.wb-immersive`，不读
  `window.innerWidth`），窄档由 JS 决定渲染哪个，**不在 `@media` 里藏结构**。
- **键盘避让**：新增 `packages/shell/client/keyboard.cjs`，用 `visualViewport` 算键盘占用
  （`measureInset` 只认 ≥80px 的可见视口收缩，地址栏伸缩不算），写成根节点 `--wb-kb`；
  只压整屏壳层下沿与底部操作条（`.wbbar`/`.wbpanel[data-kind=bottom]` 随之上移），顶栏与主区不被压。
  输入框获得焦点时记住滚动祖先的位置，90ms 后 `scrollIntoView({block:"nearest"})`；键盘收起还原。
- **旋转/容器变窄保状态**：`display.cjs` 的 `padBox` 把键盘占用的高度加回测量盒，键盘弹起前后
  `displayCacheKey` 不变 —— 不换壳、不重挂、不重发请求；`view-outlet.cjs` 的 Slot 还原滚动位置的
  effect 依赖加上形态变体 id（`reshell`），旋转时保住滚动位置。`client.src.cjs` 把 `go`/`navigateView`
  改成 `useCallback`、`viewProps` 改成按 addon/语言/参数记忆的 `stableViewProps`，旋转不再换对象引用。
- **安全区与高度估算**：`paint` 补齐 `--wb-safe-{top,right,bottom,left}` 四边（原来只有 top/bottom），
  并同时写到根节点（弹层走 Portal 也能读到）；`--wb-vh` 现在等于「可见高度 - 键盘」。窄档底部不再
  叠「主区留白 + 底条留白 + 安全区」三层：`[data-wb-lt600]` / `[data-wb-lt480]` 下主区的
  `padding-bottom` 取 `max(10px|8px, var(--wb-safe-bottom))` 单层。全仓已无 `calc(100vh - N)` 这类
  高度猜测，`100vh` 只留 `.wb-immersive` 的 `vh → dvh` 兜底对。
- **≤420 顶栏四项**：返回 / 标题 / `.wb-bar-actions`（`view.toolbar` 插槽的主操作位）/「⋯」。
  标题显隐改由 JS 的 `titleShown` 决定，删掉 `@media` 里两条 `display:none`；版本徽标在窄档不渲染，
  把横向预算让给标题。
- `scripts/test-host-display.mjs` 增补六项断言：四下安全区齐全、键盘只压 `--wb-vh`、`padBox` 不改变
  换壳键、`keyboard` 的量高/写变量、窄档菜单项与路由、`anchorFor` 在 320 宽不溢出、壳层 CSS 不再藏标题。

## 0.35.17 — 2026-12-09

- 修共享统计基件 `stats-charts` 的 KPI 配色类撞名：`Kpi` 原先把 tone 直接拼成 `<前缀>-<tone>`，
  `tone:"warn"` 的卡片因此同时拿到「警示条」`.@-warn` 的 `grid-column:span 12`，在窄档两列网格里
  被撑成整行并造出 10 条隐式列，整块 KPI 区塌成竖排字（真宿主 390 宽实测宽度 26/26/101/102/76/370px）。
  tone 现落在独立命名空间 `<前缀>-kpi-tone-*`，取色规则同步改；站点、标签、任务三处统计页均受益。
- 新增 `scripts/test-shared-kpi-tone.mjs`：锁住「tone 类不得与语义块类名重名」与三条取色规则。

## 0.35.16 — 2026-12-07

- 视图根的滚动兜底：`.wb-view-host>:where(*){overflow:auto;overscroll-behavior:contain}`。范围链把
  滚动权下放到视图内部后，以裸根节点渲染的视图（统计/工资/保险箱/标签/消息/储物）既没有
  `overflow:auto`、内部也没有滚动元素，内容一超出就被裁掉且滚不动。`:where()` 权重为 0，
  自带内层滚动槽（`.wbt-root{overflow:hidden}`）或自带 `-wrap` 的视图仍按自己的声明走，不会出现双层滚动条。

## 0.35.15 — 2026-12-07

- 共享表铺到全部共享控件：`packages/shell/client/shared-runtime.cjs` 的 `MODULES` 从 1 个
  （client-common）扩到 42 个，覆盖 13 个插件会 import 的全部客户端共享件（`icons.cjs`
  按红线排除，图标表仍由各插件自己 require）。表版本升到 2，插件 shim 带上期望版本，
  不匹配时显式抛错。
- `pnpm build` 默认全量外置：13 个插件客户端合计 3288.2KB → 2305.7KB（省 982.5KB，29.9%），
  共享控件的重复实现归零。构建期新增体积预算（`WB_CLIENT_BUDGET_KB`，默认 2400KB），
  某个产物重新内联共享控件会直接判红。
- 新增 `scripts/build/measure-clients.mjs`（体积账与内联对照）、`scripts/shared/shared-table.mjs`
  （Node 测试垫片：按同一份清单加载共享控件，供加载 `lib/client.js` 产物的测试使用）。
## 0.35.14 — 2026-12-07

- 宿主客户端挂 `window.__WB_SHARED__`：`packages/shell/client/shared-runtime.cjs` 在
  `window.__WB_HOST__` 赋值之前把 `packages/addons/lib` 的共享控件注册成一张带版本号的表，
  供插件产物在构建期换成「查表」的小壳后共用同一份实现。插件原来的 `require("../../lib/x.cjs")`
  会被各打一份（13 个客户端合计多出约 749KB），而 DSH 给插件的 `require` 是固定表、不能加
  workbench 自己的模块名，所以只能这样由宿主提供。缺表或缺模块时插件侧显式抛错，不静默降级。
- `scripts/preview/host/addon-page-preview.mjs` 增加 `/shared.js`，直接 bundle 同一份 `shared-runtime.cjs`，
  预览与真宿主不出现两套清单。
## 0.35.13 — 2026-12-07

- 宿主客户端的下拉统一收口到共享控件 `packages/addons/lib/dropdown-select.cjs`：系统管理页的
  审计筛选与页大小、备份、插件页、清单页、自动化（运行记录、规则列表、触发器字段、规则编辑、
  耗时）、角色页筛选与设置表单全部换掉原生 `<select>`。原生下拉的弹出层由系统绘制，深浅色不跟
  主题、窄档会溢出窗口；换后按钮 + `role="listbox"` 浮层自己画，配色只取 `--wb-*` token，
  键盘可上下移动/Enter 选中/Esc 关闭归焦，`onChange` 仍是原生形状事件，调用方读值方式不变。

## 0.35.12 — 2026-12-07

- 「视图注册」统一更名为「视图」：视图标签、页头标题、首页管理入口卡片都取 `tab_views`，
  英文由「View registry」改为「Views」；规范文档同步改名为 `docs/specs/64-视图总览页设计.md`。

## 0.35.11 — 2026-12-06

- 同步共享层修完后的宿主客户端产物：面板栈定位/焦点与下拖关闭、sheet 选择器权重、
  底条 inline 模式；视图注册页的窄档预览随之正确。

## 0.35.10 — 2026-12-06

- 修窄屏全屏页两侧多出一圈内缩：`@media (max-width:760px)` 里的 `.wb-root{padding:16px}`
  连 `.wb-root.wb-immersive` 一起命中，同优先级覆盖了 `.wb-immersive` 原本的 `padding:0`，
  于是整块全屏工作台（含顶栏背景）在窗口里缩进 16px，两侧露出宿主底色、顶栏也不贴边。
  现在窄屏分支显式排除全屏根，全屏视图的留白只由顶栏与主区内部 padding 提供。

## 0.35.9 — 2026-12-06

- 修 0.35.8 的写入守卫：`paint()` 里只有第一行被 `if (element)` 包住，其余几行在
  测量元素为空时抛错并被 catch 吞掉，导致阶梯属性与 CSS 变量一个都写不出来。

## 0.35.8 — 2026-12-06

- 描述符测量补第三顺位：视图出口盒子 → 宿主可用区域 → 工作台根节点 → 视口。
  没有测量元素时也把 `data-wb-lt*` 与密度写到 `<html>`，宿主自己的页面同类问题的补救。

## 0.35.7 — 2026-12-06

- 工作台外壳自己也订阅一次设备描述符。宿主自己的页面（首页、插件、审计、视图注册……）
  不经过视图出口，此前 `data-wb-lt*` / `data-wb-compact` 要等某个插件视图挂载后才写入，
  这些页面的窄档样式于是不生效。

## 0.35.6 — 2026-12-06

- 形态判定改为量「视图出口自己的盒子」，拿不到才退到宿主可用区域与视口。
  此前只量 `.wb-immersive-main`，而 web 内嵌（DSH 网页端）没有这个类，
  描述符会静默退化成按窗口宽度判定——分屏、侧栏里的视图会被当成整屏。

## 0.35.5 — 2026-12-06

- 视图注册总览页补窄档形态：粗指针或可用宽度 < 760 时改为「屏 + 面板栈」，
  插件列表是一屏卡片，点进去是全屏面板，返回与右滑退出交给共享面板栈；
  宽档三栏保持原样。判据读宿主描述符（`isCompact`），不再靠容器查询硬压单列。

## 0.35.4 — 2026-12-06

- 「视图注册」页在真机上冒 48 个假错误、变体数恒为 0：聚合只按短名找客户端模块，而
  `registerAddon` 注册的是完整域名。改为两种键都登记都查找，测试 fixture 也照真机写完整域名。
- 设备描述符此前只在挂载那一刻量一次，节点还没到时会把整窗尺寸当成视图尺寸、`ResizeObserver`
  挂在空节点上，声明的窄档变体永远选不中。改为每次测量现取节点、有界重试，直到观察成功。
- 不可见标签页里 rAF 被冻结，合并通知的句柄一直是旧的，之后的尺寸变化全被吞掉。改用定时器合并。
- 「视图注册」页的快照跟随注册表版本号重算，不再把「插件还没注册完」那一瞬间固化下来。
- `stage-release` 增加陈旧产物守卫：`shell-dist` 的宿主客户端比源码旧时直接报错并提示先跑
  `pnpm dist:shell`。漏跑这一步会把上一版客户端打进发布树，装上去就像「改了没生效」。

## 0.35.3 — 2026-12-06

- 修「视图注册」页在真机上一直显示 0 个变体、48 个假错误：聚合时只按去掉 `wb-addon-`
  前缀的短名查客户端模块，而 `registerAddon` 注册的是完整域名，两者永远对不上。现在两种键
  都登记、两种键都查（`views-inventory.cjs` 的 `addonByKey`），`scripts/test-views-inventory.mjs`
  的 fixture 也改成照真机写完整域名，避免这类错位再次隐形。
- 修设备描述符在容器尺寸变化时不重算：`display.cjs` 的 `useDisplay` 把节点缓存进了 effect
  闭包，挂载那一刻还是 `null` 时会退化成整个窗口尺寸，`ResizeObserver` 也就挂在 `null` 上，
  于是声明的窄档变体永远选不中。现在每次测量现取 `elementRef.current`，节点晚到就在约 2 秒内
  有界重试，拿到后再观察。
- 修后台标签页里设备事实不再更新：`display.cjs` 用 `requestAnimationFrame` 合并通知，而页面
  不可见时 rAF 被冻结，合并句柄永远是旧的，之后所有 resize 都被吞掉。改用 16ms 定时器合并。
- 「视图注册」页的快照不再永久缓存：插件客户端是异步注册的，改为跟随宿主注册表版本号重算
  （`client.src.cjs` 新增 `getStoreVersion()`）。
- `scripts/build/stage-release.mjs` 增加陈旧产物守卫：`packages/shell-dist/client/client.js` 比源码产物旧
  时直接报错并提示先跑 `pnpm dist:shell`——此前漏跑这一步会静默把上一版客户端打进发布树，
  装上去的现象正是「代码改了却没生效」。

## 0.35.2 — 2026-12-06

- 继续收口本地化标题：备份页、宿主数据页目录、配置页分组与条目、事件队列、视图注册页里
  仍有把 `{zh,en}` 对象直接渲染或拼进字符串的写法（备份页那一处会真的抛 #31），统一过
  `pickTitle`；`scripts/test-title-text.mjs` 的源码守卫扩到「children 数组内塞 title、
  `title || 默认值`、字符串拼接」三种形态。
- 修上一版的一处过度设计：曾在插件登记入口把标题归一成当前语言的字符串，导致切换语言后
  标题不再跟着变（会被 view-tabs 测试判为回归），已回退，仍按渲染语言取值。

## 0.35.1 — 2026-12-06

- 修首页整块白屏：插件可以声明本地化标题 `title: { zh, en }`（工资记录、日程这类域），宿主首页插件卡、
  插件列表、搜索命中、事件队列域列表、数据备份回执与视图注册页都直接把它塞进 React children，
  触发 `Minified React error #31: object with keys {zh, en}`，`main` 插槽整块 crash。
- 新增 `packages/shell/client/title-text.cjs` 的 `pickTitle`，上述六处改为先归一；`client.src.cjs`
  与 `home-categories.cjs` 里各自的同名实现收敛到这一份。
- 新增 `scripts/test-title-text.mjs`：既测 `pickTitle` 语义，也静态守卫宿主渲染层不许出现
  `children: xxx.title` 这类直塞写法（`pnpm test:title-text`）。

## 0.35.0 — 2026-12-06

- 新增宿主「视图注册」页（路由 `views`，首页管理卡片「视」）：只读诊断每个插件注册了哪些视图、
  每个视图声明了几套形态、按什么条件挑、当前设备会解析成哪一套，以及插槽落点与贡献矩阵。
- 聚合逻辑下沉到 `client/views-inventory.cjs` 的纯函数 `buildInventory`，页面 `client/inventory-page.cjs`
  只负责渲染；一致性检查 E1–E6/W1–W3/I1–I3 覆盖「服务端有视图客户端没组件」「变体 id 重复」
  「插槽不在目录」「变体在设备矩阵内从未命中」等典型注册错误。
- 解析模拟器与运行时共用 `resolveVariant`，设备预设与 `scripts/fixtures/device-matrix.json` 逐条对齐
  （`scripts/test-views-inventory.mjs` 断言两边一致）。
- `SHELL_VERSION` 升到 0.35.0。

## 0.34.0 — 2026-12-06

- 新增 `client/display.cjs`：把宿主可用区域（`.wb-immersive-main` 的盒子）与指针、悬停、平台、安全区量成设备能力描述符，写 `--wb-vw/--wb-vh/--wb-ar/--wb-safe-*` 与 `data-wb-pointer/wb-hover/wb-orient/wb-w`；只用 ResizeObserver 与环境媒体查询，不读 `innerWidth` 猜布局。
- `client/view-outlet.cjs` 改为按 `views[].display` 声明调 `resolveVariant` 挑形态壳，并把 `display`、`density`、`variant` 三个事实透传给视图；渲染层写出 `data-wb-variant="<viewId>.<variantId>"` 与 `data-wb-density`，供总览页与验收断言核对。
- `window.__WB_HOST__` 新增 `display()` 快照，总览页的解析模拟器据此对照「模拟器结果 == 真实 data-wb-variant」。
- `SHELL_VERSION` 升到 0.34.0。

## 0.33.0 — 2026-12-06

- 新增迁移守卫 `infra/migration/guard.ts`：单域 `ensureSchema` 用 `BEGIN IMMEDIATE` 包住（已在事务内则 `SAVEPOINT`），失败整域回滚、结果写宿主 meta。
- 破坏性结构语句（`DROP COLUMN` / `RENAME TO` / `DROP TABLE`）在本次迁移首次出现前留整库快照 `workbench.db.bak-<时间戳>-pre-<域>-<阶段>.db`，按域保留最近 3 份（`WB_MIGRATION_BACKUP_KEEP`）。
- 迁移失败的域不再静默：插件页与详情页显示「迁移失败：原因」，提供「重试」（`host.addons.retryMigration`）与「导出本域库」（`GET /workbench/api/backup/domain-db?domain=`）。
- 客户端新增显式 action→domain 路由表（`client/action-routes.cjs`）：读 `/workbench/api/schema` 的 action 归属，替代「按 action 前缀猜域」；快照 60s 缓存、失败回退前缀并告警、`domains-changed` 时重置。
- 客户端 api 增加 `domainId` / `isConnected()` / `onConnection()`，`fetch` 支持 `signal`。
- `SHELL_VERSION` 升到 0.33.0。

## 0.32.0 — 2026-12-06

- 新增 db 句柄白名单代理 `infra/db-guard/`：按 `DomainDef.tables` 与 `sharedTables` 判定跨域访问，默认 warn（写审计 `db.guard`），`WB_DB_GUARD=enforce` 才拦截；`transaction` 内句柄同样受控。
- 新增统一测试闸门 `pnpm test`（`scripts/run-tests.mjs`，4 路并发、按域分组、`--group=fast|all|slow`、`--filter=`、`--serial`、`--timing`）。
- 新增 `pnpm audit:docs`（文档版本锚点自检）与 `pnpm audit:changelog`（版本史自检），`stage-release` 生成前先跑 CHANGELOG 审计。
- `SHELL_VERSION` 升到 0.32.0。

## 0.31.1 — 2026-12-06

- action 分发口新增入参 schema 校验：`invokeAction` 在来源校验之后、`execute` 之前跑
  `validateArgs`，错误带「域.action + 首个失败路径」；默认只告警并写一条审计，设
  `WB_ACTION_VALIDATE=enforce` 才抛 `INVALID_ARGS`。
- 删除插件侧 13 处 actionSchema 副本后，宿主不再给结果补字段（`decorateSchemaResult` 移除），
  Action 页与 agent 看到的清单统一来自 `actions.list(detail=true)`。
- `registerDomain` 对非 `wb-addon-` 前缀的 id 由静默 noop 改为显式告警后 noop，避免插件注册
  失败却毫无痕迹；新增 `pnpm audit:domains` 静态比对 12 个插件的建表、action 引用与 sync 声明。
- 云同步入站支持插件声明的 `normalizeIncoming`（保险箱借此把 `schema_version` 收口到本机版本，
  云上更高版本不再把本机迁移门控顶死）。
- 客户端 store 改 `useSyncExternalStore`；`sync-status` 事件直接合并事件里的补丁，不再额外请求
  `/sync/status`，仅当 SSE 断流时才挂 15s 兜底轮询。

## 0.31.0 — 2026-12-06

- 本条目为 0.31.1 首建 CHANGELOG 时的补记：0.31.0 已包含入参校验器与 actionSchema 副本清理，
  客户端构建面（react-dom 外置、12 个插件统一 `require("react")`）在 0.30.5–0.30.7 完成。
