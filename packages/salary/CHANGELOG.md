# 工资插件 CHANGELOG

> 包名：`dsh-workbench-salary`；当前版本：0.5.1（以 `package.json` 为准）。
> 源码入口 `lib/index.js` 只保留用途与当前版本，版本历史统一记录在这里；此后发版只追加本文件，不再往源码写版本史。

## 0.5.1 — 2026-12-10

随宿主 0.35.23 全量发版统一升一个补丁版本，无功能变更。

## 0.5.0 — 2026-12-09

- 按 `docs/specs/narrow/salary.md` 重做窄屏：一个月一条账单流，先回答「这个月多少钱」。
  顶部粘性月份条（左右箭头 + 横滑切月）与当月 收入/支出/结余 三数汇总卡常驻；切月是
  客户端过滤，不重发 `salary.recordList`。
- 账单卡改成「金额右对齐大字 + 类型图标 + 备注一行截断」，点卡头就地展开日期、结算、
  用工、所属期、备注全文与编辑/删除，不再弹整屏明细抽屉。实发金额用 `number-field.cjs`
  直编：非法值红字不提交，合法值只提交 `netPay`，成功后本地改这一行，不整页重取。
- 记一笔收到贴底固定条（窄档）或内容流内（紧凑档）：金额优先 + 月结/日结分段，保存后
  回到原月与原滚动位置。筛选（结算/用工/发薪月区间）收进底面板，顶栏只留一个带角标入口，
  删掉常驻 chip 行。
- 四档真实分化：≤519 单列账单流 + 贴底条；≤759 两列账单流 + 流内条；≤899 五列表格与
  月份条并排；≤560 矮屏沿用表格但压头区与行高（隐藏用工列）。宽档八列表格保持原样。
- 统计窄档：KPI 两列、口径入口常驻、六线开关与趋势图在窄屏内横滑、最近月构成改成
  「收入项 / 扣款项」两段可展开的单列排行；九段顺序与图表语义不变。
- 新增 `client/ui/v2-styles.cjs` 承载窄屏形态类，共享件样式（scroll-strip、sticky-bar、
  disclosure）一并注入；四档差异只写在壳类名下，不用媒体/容器查询改结构，颜色只用主题 token。

## 0.4.33 — 2026-12-08

- 「一个壳按宽度改结构」改成「一个尺寸段一个变体一个独立壳」：`views[].display` 分四档宽度
  `narrow`（≤519）/`compact`（≤759）/`mid`（≤899）/宽档不声明，另保留矮屏 `short`
  （`maxHeight: 560` + `minWidth: 760`）。宽度档按从宽到窄书写，同分时后写者胜；
  `short` 用两个叶子拿 2 分，可压过宽度档，而在 390 宽时自动让位窄壳。
- `records` 拆成五个独立壳：`records.cjs`（八列表格）、`records/mid.cjs`（六列）、
  `records/short.cjs`（五列 + 紧凑顶栏）、`records/compact.cjs`（两列卡片 + 底部抽屉）、
  `records/narrow.cjs`（单列卡片 + 整屏抽屉）；`stats` 拆成四个：宽档 `stats.cjs`、
  `stats/mid.cjs`（三列 KPI）、`stats/compact.cjs`（两列 KPI + 工具条）、
  `stats/narrow.cjs`（顶栏 + 抽屉 + 两列 KPI）。所有变体的 `component` 互不相同。
- 状态提到壳之上：`views/store.cjs` 提供模块级 store，`records/store.cjs` 与
  `stats/store.cjs` 持有年份/筛选/选中/表单/滚动/抽屉栈/图表开关，壳只订阅；
  换档不重发 `salary.status` / `salary.recordList` / `salary.stats`，不丢选中与筛选。
- 共用部件抽出：记录页的表格、卡片流、工具条、顶栏、详情、空态、表单、筛选与抽屉分别放在
  `records/parts.cjs`、`records/form.cjs`、`records/filter.cjs`、`records/drawers.cjs`、
  `records/frame.cjs`；统计页的九段图表、工具条、抽屉与页面骨架放在 `stats/sections.cjs`、
  `stats/toolbar.cjs`、`stats/panels.cjs`、`stats/frame.cjs`。各文件均 ≤600 行。
- 样式只留像素差异：删掉 `@container wbsal (max-width:1100px)`，`@container` 内的
  `grid-template-columns`/`flex-direction`/`flex-wrap`/`display:none` 全部搬进
  `.wbsal-shell-*` 类名；新增 `.wbsal-detail-2/4`、`.wbsal-kpis-3`、`.wbsal-cards-2`。
  表格与卡片金额仍为右对齐 + `tabular-nums`。
- 回归测试重写为真渲染契约：变体互异与顺序、899/759/519 边界、844×390 落到 `short`、
  390 两张卡片、1356 八列表格、抽屉形态与换壳不重发请求。

## 0.4.32 — 2026-12-08

- 窄屏形态判定交还宿主：`views[].display` 为 `records` 与 `stats` 声明 `compact`（≤759）与
  `narrow`（≤519）两条变体，都指向同一个入口组件，由宿主 `view-outlet` 解析出 `props.variant`；
  声明顺序 compact 在前、narrow 在后，同分时后写者胜，≤519 才落到 narrow。
- 删掉插件自量容器：`ui/common.cjs` 的 `useBoxWidth`（`getBoundingClientRect` + `ResizeObserver`）
  与 `NARROW/MIDDLE` 常量下线，改成 `levelOf(variant)`；`records.cjs`、`stats.cjs` 只读
  `props.variant`，不再读 `display.width`。阈值只在声明里出现一次。
- 样式只留像素细节：KPI 两列改由 `.wbsal-kpis-2` 类名驱动（金额型 KPI 在 compact/narrow 固定两列），
  `@container wbsal` 去掉决定列数/隐藏表格的结构规则，阈值与声明对齐为 759/519。
- 记录页补一条矮屏变体 `short`（`maxHeight: 560`）：手机横屏 844×390 与矮窗 1280×520 的宽度越过
  759 却只剩三百来像素高，三列表格连月头只看得见两行，因此矮屏同样走卡片流；`levelOf` 把 `short`
  与 `compact` 并成一档。统计页不跟这条——趋势图在矮屏仍可用，只压像素。

## 0.4.31 — 2026-12-08

- 窄屏按「抽屉优先」返工：容器 ≤760 不再渲染表格（三列压缩、吸顶月头与固定列宽一并下线），
  列表改成「按月分区 + 每笔一张卡」，卡上只落实发金额与结算方式/用工类型小字，
  点卡推整屏明细抽屉（`lib/panel-host.cjs`），编辑与删除固定在抽屉底栏。
- 记录页窄档顶栏收成一行「工资记录 + 年份 + ⋯」：年份、筛选、更多操作都进半屏抽屉，
  已生效筛选仍在 chip 行单条移除；宽档工具条与表格形态保持不变。
- 统计页窄档同样收成一行顶栏，归月口径、趋势金额与年份进半屏抽屉；两列 KPI 与图表保留。
- 清理只服务「把桌面表格压进手机」的样式（640/520/420 档列压缩、窄档吸顶、
  `table-layout:fixed` 与金额列定宽），避免窄档继续靠多重压缩维持一种桌面形态。

## 0.4.30 — 2026-12-08

- 窄屏二期：分档从宿主按窗口写的 `[data-wb-lt*]` 迁到容器查询（`.wbsal-shell` 上的
  `@container wbsal`，1100/900/760/640/520/420 档），桌面窄面板与手机得到同一结论；
  页面改由 `.wbsal-page` 独占滚动，页头与吸顶月头不再被表体卷走。
- 修掉弹窗横向溢出：遮罩不再自己滚动、窄档去掉 18px×2 内边距，390 宽下不再比可视区宽 20px；
  弹窗只保留 `.wbctl-dialog-body` 一个滚动区，底栏常驻不再被卷走。
- 记录页：窄档工具条收成「年份 + 筛选 + 记账」一行，结算方式与用工类型进底部筛选抽屉
  （点「看 N 笔」才生效），已生效的筛选在 chip 行可单个移除；表格改 `table-layout:fixed`，
  月头吸顶、列头压缩，金额列仍按 `tabular-nums` 三列对齐；加载改三行骨架，错误可重试。
- 记一笔/编辑弹窗窄档铺整屏（共享外壳的 sheet 模式），有未保存改动时关闭先确认。
- 统计页：容器 ≤520 时默认只显示实发/应发两条线、折线左边距 44、触屏点选数据点、
  提示卡左右钳位；KPI 在窄档两列。
- 注册壳改用共享 `lib/view-props.cjs` 透传视图 props，`display` 等不再被白名单吃掉。

## 0.4.29 — 2026-12-07

- 记录/统计页（`.wbsal-page`）根节点补 `overflow:auto`，恢复页面上下滚动。

## 0.4.28 — 2026-12-07

- 客户端产物改用宿主共享层：工资记录 import 的共享控件（`packages/addons/lib/*.cjs`）不再
  各打一份，构建期换成读 `window.__WB_SHARED__` 的小壳（缺表/缺模块/版本不匹配都显式报错）。
  行为不变，体积明显下降；本轮改动只发生在产物侧，源码视图没有语义变化。
## 0.4.27 — 2026-12-07

- 下拉控件收口：记录页的筛选与表单下拉（共 5 处）改用共享下拉 `lib/dropdown-select.cjs`。
  选项列表统一由 `packages/addons/lib/dropdown-select.cjs` 绘制（主题 token、键盘可达、
  窄档弹层不溢出），`onChange` 仍收原生形状事件，调用方无需改读值方式。

## 0.4.26 — 2026-12-06

- 跟随共享层修复重建产物：面板栈按真正的固定定位包含块换算原点（壳根带 `backdrop-filter`
  时面板会整体偏移）、sheet 选择器提升权重（否则插件皮肤把整屏表单压回居中对话框）、
  底条新增 `data-flow="inline"` 供整屏面板使用。

## 0.4.25 — 2026-12-06

- 明细栅格与工具条窄档改由宿主宽度阶梯属性驱动：把 `@media(max-width:Npx)` 换成宿主编译出的 `[data-wb-ltN]`，
  阈值只在宿主 `packages/shell/client/display.cjs` 的宽度阶梯里出现一次，插件不再自己判断视口。

## 0.4.24 — 2026-12-06

- 工资域不再注册空同步清单：`salary_record` 进云同步，多台设备上的记录与统计收敛。
- 域说明、市场描述与交付文案同步改为「随宿主备份并参与云同步」，不再写「不参与云同步」。

## 0.4.23 — 2026-12-06

- DDL 改声明式（共享 `lib/backend/schema.js`），建库顺序统一为「建表 → 补列 → 建索引」。

## 0.4.22 — 2026-12-06

- 清理样式里写死的兜底色：`var(--token,#hex)` 统一改为 `var(--token)`，散落的裸色值改用 `--wb-*` 主题 token；浅色、深色都跟随宿主主题，不再为单个模块保留色板。
- 删除域内自带的 `<域>.actionSchema` 副本，Action 页统一读宿主注册表。

## 更早的变更

- 本次迁移在源码入口未发现逐版本记录；更早的变更请查 git 提交记录。
