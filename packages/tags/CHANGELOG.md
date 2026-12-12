# 标签插件 CHANGELOG

> 包名：`dsh-workbench-tags`；当前版本：1.10.15（以 `package.json` 为准）。
> 源码入口 `lib/index.js` 只保留用途与当前版本，版本历史统一记录在这里；此后发版只追加本文件，不再往源码写版本史。

## 1.10.15 — 2026-12-10

随宿主 0.35.23 全量发版统一升一个补丁版本，无功能变更。

## 1.10.14 — 2026-12-09

- 窄屏 v2 重做记录页：`records` 从单一大表格改成「对象三字段就地编辑」的卡片/表格三档，
  新增 `client/records/{copy,palette,styles,parts,panels,shell,store}.cjs` 与
  `client/views/records/{wide,mid,compact,narrow}.cjs`——≤519 单列卡（颜色点 + 名称 + 计数 +
  分组徽标，按分组折叠）、520–759 双列卡、760–899 紧凑表 + 分组/排序侧栏、>899 保留全选批量
  表格。改名行内完成、颜色点开就地出色板、分组就地下拉；长按出 quick-menu（改名/改色/移动/
  合并/删除），合并与删除二次确认并展示引用计数；只有完整引用列表 push full 页面，其余就地
  展开前 3 条。数据、选中、滚动、展开与面板栈全部提到壳之上（`records/store.cjs`），换档不重发
  请求；结构只由变体切换，像素细节走 `[data-wb-lt*]`。
- 统计页窄档重写：`client/views/stats/narrow.cjs` 不再是 12 行占位壳，改为 KPI 两列 + 使用排行
  单列 + 底部口径面板（时间范围/自定义区间/口径说明/更新时间）；面板栈用模块级 WeakMap 按 api
  持有，避免在共享迷你 React 里占 hook 槽位。
- 后端补三字段与引用口径：`tag` 表新增可空列 `color`、`group_name`（幂等补列，老库无需迁移脚本），
  `tags.list` 增加 `group`/`sort` 与 `mappingCount`；新增 `tags.setStyle`（颜色 0–7 或清空、
  分组 ≤32 字）、`tags.merge`（单事务改挂映射、目标已有同引用则跳过、继承源样式、软删源标签）、
  `tags.references`（按对象类型分页取引用）。`lib/domain/tag-edit.js` 承载写入，备份列与
  `scripts/fixtures/tags/schema.json` 同步；工具 action 清单补三条。
- 测试：新增 `scripts/test-tags-records-variants.mjs`（三档变体真注册 + 四档真渲染 + 换档不重发
  请求 + 空态/错误态）与 `scripts/test-tags-stats-narrow.mjs`（KPI 两列/排行单列/口径面板），
  `scripts/test-tags.mjs` 补 setStyle/merge/references 断言，均已并入 `pnpm e2e`。

## 1.10.13 — 2026-12-09

- 统计页按尺寸段拆 mid / compact / narrow 三壳（断点 899 / 759 / 519），两栏布局只留给宽档：
  新增 `client/stats/{bus,spec,store}.cjs` 与 `client/views/stats/{wide,mid,compact,narrow}.cjs`，
  `client/views/stats.cjs` 收敛为 240 行纯正文。compact/narrow 的 KPI 压成两列，narrow 的
  Top 榜在卡内滚动（`min(48vh,420px)`）、沉睡表只留 `[名称, 未使用天数]`。
- 图表配色全部改走 `--wb-*` 主题 token，不再自写色值；查询配置的 `readConfig` ttl 传 0，
  避免读到记录页写入的空配置缓存。

## 1.10.12 — 2026-12-07

- 标签页（`.wbg-root`）根节点补 `flex:1` 与 `overflow:auto`，恢复页面上下滚动。

## 1.10.11 — 2026-12-07

- 客户端产物改用宿主共享层：标签视图 import 的共享控件（`packages/addons/lib/*.cjs`）不再
  各打一份，构建期换成读 `window.__WB_SHARED__` 的小壳（缺表/缺模块/版本不匹配都显式报错）。
  行为不变，体积明显下降；本轮改动只发生在产物侧，源码视图没有语义变化。
## 1.10.10 — 2026-12-06

- 工具条窄档改由宿主宽度阶梯属性驱动：把 `@media(max-width:Npx)` 换成宿主编译出的 `[data-wb-ltN]`，
  阈值只在宿主 `packages/shell/client/display.cjs` 的宽度阶梯里出现一次，插件不再自己判断视口。

## 1.10.9 — 2026-12-06

- 输入框补 `:focus-visible` 焦点环，焦点态只对键盘生效。

## 1.10.8 — 2026-12-06

- 配置读取走共享客户端后补上域 id 归一：视图传短名时补成 `wb-addon-*`，避免宿主配置中心报 500 而页面一直用兜底值。

## 1.10.7 — 2026-12-06

- 备份导入按本机表结构对齐列并返回对齐回执；`tag_source` 标记为 `ephemeral`（本机来源注册表不进同步）。

## 1.10.6 — 2026-12-06

- DDL 改声明式（共享 `lib/backend/schema.js`）；`tag_source` 显式声明为 `ephemeral`（只在本机 meta 库，不进同步与备份）。
- 备份收敛到共享 `lib/backend/backup-core.js`，列名映射单独放 `lib/infra/backup-names.js`。

## 1.10.5 — 2026-12-06

- 清理样式里写死的兜底色：`var(--token,#hex)` 统一改为 `var(--token)`，散落的裸色值改用 `--wb-*` 主题 token；浅色、深色都跟随宿主主题，不再为单个模块保留色板。
- 删除域内自带的 `<域>.actionSchema` 副本，Action 页统一读宿主注册表。

## 1.9.0 — 2026-12-01

- 删除 tags.config*（旧配置兼容 action） 等兼容 action 与自带的配置视图，配置只走宿主 wb.configCenter*。

## 1.7.2 — 2026-11-18

- 统计页自定义日期范围改用共享 DatePicker（lib/date-picker.cjs），删除插件内复制的区间控件。

> 当前版本 1.10.5 的变更未写入原源码注释，按“原样迁移”原则不补写；发版时请在此追加。

