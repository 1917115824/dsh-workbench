# 储物插件 CHANGELOG

> 包名：`dsh-workbench-storage`；当前版本：1.8.1 `package.json` 为准）。
> 源码入口 `lib/index.js` 只保留用途与当前版本，版本历史统一记录在这里；此后发版只追加本文件，不再往源码写版本史。

## 1.8.1 — 2026-12-10

随宿主 0.35.23 全量发版统一升一个补丁版本，无功能变更。

## 1.8.0 — 2026-12-09

- 窄屏 v2 重做：records/stats 各三档真实分化（narrow/mid/table），一尺寸段一独立壳，换壳不重发 storage.list。
- records 主平面改为库存卡：数量步进器就地改（命中区 ≥44px、乐观回填、失败回滚提示），点卡进底面板看补充信息；筛选/详情/编辑/口径全部收进 panel-host 底面板，分类不建导航层。
- stats 窄档 KPI 两列 + 低库存清单单列；选择模式只在宽/紧凑桌档，窄屏保持数量优先。
- 删除 @container storage 里改结构的像素适配，结构切换只靠变体声明。

## 1.7.11 — 2026-12-07

- 储物页（`.wbi-root`）根节点补 `flex:1`、`min-height:0` 与 `overflow:auto`，恢复页面上下滚动。

## 1.7.10 — 2026-12-07

- 客户端产物改用宿主共享层：存储记录 import 的共享控件（`packages/addons/lib/*.cjs`）不再
  各打一份，构建期换成读 `window.__WB_SHARED__` 的小壳（缺表/缺模块/版本不匹配都显式报错）。
  行为不变，体积明显下降；本轮改动只发生在产物侧，源码视图没有语义变化。
## 1.7.9 — 2026-12-07

- 下拉控件收口：记录页筛选与表单下拉（2 处）改用共享下拉 `lib/dropdown-select.cjs`。
  选项列表统一由 `packages/addons/lib/dropdown-select.cjs` 绘制（主题 token、键盘可达、
  窄档弹层不溢出），`onChange` 仍收原生形状事件，调用方无需改读值方式。

## 1.7.8 — 2026-12-06

- 跟随共享层修复重建产物：面板栈按真正的固定定位包含块换算原点（壳根带 `backdrop-filter`
  时面板会整体偏移）、sheet 选择器提升权重（否则插件皮肤把整屏表单压回居中对话框）、
  底条新增 `data-flow="inline"` 供整屏面板使用。

## 1.7.7 — 2026-12-06

- 表单窄档改由宿主宽度阶梯属性驱动：把 `@media(max-width:Npx)` 换成宿主编译出的 `[data-wb-ltN]`，
  阈值只在宿主 `packages/shell/client/display.cjs` 的宽度阶梯里出现一次，插件不再自己判断视口。

## 1.7.6 — 2026-12-06

- 备份导入按本机表结构对齐列并返回对齐回执；版本校验前先查数组结构，避免非对象输入报版本错。

## 1.7.5 — 2026-12-06

- DDL 改声明式（共享 `lib/backend/schema.js`）。
- 备份收敛到共享 `lib/backend/backup-core.js`。
- 标签来源登记改用共享 `lib/backend/tag-source.js`。
- 域声明补 `sharedTables`（读 tag / tag_mapping）。

## 1.7.4 — 2026-12-06

- 清理样式里写死的兜底色：`var(--token,#hex)` 统一改为 `var(--token)`，散落的裸色值改用 `--wb-*` 主题 token；浅色、深色都跟随宿主主题，不再为单个模块保留色板。
- 删除域内自带的 `<域>.actionSchema` 副本，Action 页统一读宿主注册表。

## 1.7.0 — 2026-12-01

- 删除 storage.config*（旧配置兼容 action） 等兼容 action 与自带的配置视图，配置只走宿主 wb.configCenter*。

## 1.5.5 — 2026-11-16

- 搜索命中字段（名称/品牌/位置/备注）用共享 highlight 高亮。

## 1.5.4 — 2026-11-15

- 标签筛选列表体改用共享 filter-checklist。

