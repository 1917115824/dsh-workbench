# 任务插件 CHANGELOG

> 包名：`dsh-workbench-tasks`；当前版本：5.20.4（以 `package.json` 为准）。
> 源码入口 `lib/index.js` 只保留用途与当前版本，版本历史统一记录在这里；此后发版只追加本文件，不再往源码写版本史。

## 5.20.4 — 2026-12-11

窄屏记录页去掉按日期分段：记录平铺，顺序就是服务端分页的顺序。

- 根因：用户反馈「任务记录页的窄屏设计不需要分组，就做记录的展示就行，有些过度设计了」。原来四档窄屏版式都按目标日期把一页记录切成逾期/今天/本周/稍后/已完成五段，段头粘性、可折叠、带计数，520–759 档还额外包一层分组卡并允许「就地新建到该段」。结果是：一条记录要先滚过段头才看得见；分段会按日期重排，跟服务端分页顺序不一致，翻页时同一段被拆到两页，「列表翻到哪了」没有稳定预期；段头折叠状态还要存进 nav 快照，换档后段头开合与数据无关地漂。
- 修法：删掉 `views/narrow/sections.cjs`（分段、段头文案与 `bucketize`），窄档四档（≤519 单任务流、矮屏、520–759 双层列表、平板三栏中栏）统一走 `flow-kit.cjs` 的 `recordsNode` 平铺渲染——行顺序完全按数据层给的 `records` 顺序，不做二次排序；双层列表去掉分组卡与段内新建，新建统一走页脚主按钮；文案与日期工具落在新文件 `views/narrow/narrow-text.cjs`（`txt`/`todayISO`/`addDays`/`dayGap`/`dueText`/`isFinished`）。样式删掉 `.wbn-sec*`、`.wbn-card-group`、`.wbn-group-*` 与网格里的段组合，平铺容器换成 `.wbn-list`；卡片仍带 `dueText`（逾期 N 天/今天/明天/还有 N 天），信息量不靠段头补。
- 决策：没有做「段头保留但默认全展开」的折中。段头哪怕常开也白占一行高度，且会让「第 N 条」这种位置读数在折叠态与展开态之间跳动；用户要的是记录本身。
- 回归：`scripts/test/tasks-view/test-tasks-compact.mjs` 改为断言平铺语义（无 `wbn-sec-head`、无 `wbn-card-group`、行顺序等于数据顺序、双层列表有一层 `wbn-list`、退屏后行数回到 5），`scripts/test/tasks-form/test-tasks-review.mjs` 的 require 名单改到 `views/narrow/narrow-text.cjs`；`scripts/structure-map.json` 同步登记新文件。
- 验证：390、600、834、844×390、1280×520 五档无段头无折叠；顺序与分页一致，下拉刷新与加载更多正常；空态/单条/长标题不再出现空空段头；320 无横滚。

## 5.20.3 — 2026-12-10

修窄档统计页「折叠分区展开后视觉极差」，三处缺陷一起修：

- 展开态碎成竖缝（真病根）：`client/stats/charts.cjs` 里分区体 `.wbt-sect-body` 仍是 `repeat(12, minmax(0, 1fr))`，单列收窄后每张卡只落进 1 轨（约 20px）。compact / narrow 下改为单列 flex，卡片 `grid-column:auto; min-width:0`；759 档紧凑壳同样走 Section，一并修好。
- 折叠标题被口径说明挤窄：共享折叠件 `packages/addons/lib/disclosure.cjs` 新增可选 `stacked`（默认关闭，其它插件零影响），`client/views/stats.cjs` 四个分区开启，标题独占一行、口径说明落到下一行（`packages/addons/lib/disclosure-styles.cjs`）。
- 窄档柱形图高度按像素换算：显式 `height` 时 `plotHeight = 总高 - 58`（`packages/addons/lib/stats-charts.cjs`），此前按整列百分比折算，数值行与标签行把可用柱高压掉一半，越高的柱子越并到同一高度、读不出差异；窄档 `histHeight` 104 → 128，柱形区 70px（`client/views/stats/narrow-shell.cjs`）。

## 5.20.2 — 2026-12-10

随宿主 0.35.23 全量发版统一升一个补丁版本，无功能变更。

## 5.20.1 — 2026-12-10

窄屏记录页去掉行内「快捷完成」勾选框：`client/views/narrow/row.cjs` 的勾选框与行正文并排，手指划过列表极易误触，直接把任务标成完成。改动只动版式参数，不动行组件能力：

- `narrow`（≤519，`client/views/narrow/single.cjs`）与 `compact`（520–759，`client/views/narrow/two-tier.cjs`）显式传 `checkable: false`；完成动作收进长按菜单与详情页。
- `short`（矮屏网格）与 `pad`（平板三栏）保持勾选：这两档行更矮或旁边就是操作区，勾选仍是第一意图。
- 去掉勾选框后，行尾部对已完成任务补一个对勾图标，避免完成态只剩文字样式被漏看；选择模式下正文按钮承担勾选，行为不变。

## 5.20.0 — 2026-12-09

窄屏 v2：按 `docs/specs/narrow/tasks.md` 重新设计并重写全部窄档壳，设计稿与实现同一次提交。

- **五档收敛成四档真分化**：删掉 `mid`(≤899) 与 `org-compact`(pointer:coarse) 两个只差命中区的壳，
  合并为 `pad`（`any:[{maxWidth:899},{all:[{pointer:"coarse"},{minWidth:900}]}]`，三栏常驻）；
  另三档 `compact`(≤759 双层列表)、`narrow`(≤519 单任务流)、`short`(maxHeight≤560 压缩轴)。
  四条声明的 `component` 互不相同，`TasksOrgCompactView`/`TasksMidView` 删除。
- **状态分层**：新增 `client/views/narrow/nav.cjs`（模块级 `WeakMap` + 屏栈 / 分区折叠 / 每屏滚动 /
  焦点 / 草稿 / 选中），面板栈复用 `lib/panel-host.cjs` 的 `createStore()`；数据仍由
  `views/layouts/tasks-state.cjs` 提供。换壳只换渲染，不重发 `tasks.list`（测试用桩计数断言）。
- **单任务流**（`views/narrow/single.cjs`）：五段（逾期 / 今天 / 本周 / 稍后 / 已完成）可折叠段头带计数，
  行内勾选就地完成，长按出 `quick-menu`，下拉刷新，底条翻页 + 新建。
- **分段详情**（`detail.cjs`）：正文 / 感受 / 时间线 / 工作区 / 来源五段折叠（任务域没有子任务与评论，
  不造假字段），底部固定「完成 / 改期 / ⋯」操作条。
- **新建与编辑**（`compose.cjs`）：整屏压栈 + 三步（标题 → 时间与优先级 → 归属），不用底抽屉，
  草稿存 `nav.saveDraft`，日期用共享 `date-picker`。
- **双层列表**（`two-tier.cjs`）与**三栏**（`three-pane.cjs`）、**短屏网格**（`short.cjs`）各自独立壳。
- **timeline / workspace 补真窄档**：新增 `views/timeline/narrow-shell.cjs`、`views/workspace/narrow-shell.cjs`
  （`maxWidth:519`），工作区文案抽到 `views/workspace/copy.cjs` 供宽窄共用。
- **统计窄档**：`views/stats/narrow-shell.cjs` 打开 `foldSections`，今日与健康度常开、其余四个分区由
  `disclosure` 逐项展开；窄档表格不再横向滚动，KPI 固定两列。
- 样式集中到 `client/ui/narrow-v2-styles.cjs`（由 `styles.cjs` 单点拼接），只用主题 token 与 `--wb-ctl-*`。
- 测试：重写 `scripts/test-tasks-compact.mjs`（真注册 + 真渲染：行内完成、长按菜单、分步新建、
  三栏选中、短屏网格、统计两列、切档不重发请求、换壳保留屏栈），并同步 `test-tasks-review` /
  `test-tasks-workspace-view` / `test-gestures` / `test-task-filter-bar-ui` / `test-tasks-search` /
  `test-task-recent-ui` 的白名单与路径。`scripts/shared/data-ui-harness.mjs` 的 `loadCjs` 增加可选
  `sharedCache` 参数，供「换壳读同一份 nav」用例使用。

## 5.19.0 — 2026-12-09

- 统计页按 69 号设计稿拆成四档独立壳：`client/views/stats/{wide,mid,compact,narrow}-shell.cjs`
  分别 13/13/16/46 行，`client/views/stats.cjs` 收敛到 562 行，legacyState 双路径删除，数据统一走
  `store.useSnapshot`。
- 状态与事件总线下沉到 `client/stats/store/{index,bus}.cjs`（132/61 行），满足「每目录 ≤12 文件」。
- 修一个真实样式 bug：`client/stats/charts.cjs` 里 `".wbt-stats-compact .@-sgrid>,…"` 逗号切错，
  使共享网格规则整条被浏览器丢弃，改为 `.wbt-stats-compact .@-sgrid>*,.wbt-stats-narrow .@-sgrid>*`。
- 私有 Card / Histogram / DataTable / Missing 改回复用 `packages/addons/lib/stats-charts.cjs`，
  `charts.cjs` 518→451 行。

## 5.18.0 — 2026-12-08

- 记录视图拆成五个尺寸段独立壳：宿主只挂载命中的那一个，壳内不再按 `variant` 分叉。
  - 声明（宽→窄，同分取靠后者）：`org-compact(pointer:coarse)`、`mid(maxWidth:899)`、
    `compact(maxWidth:759)`、`narrow(maxWidth:519)`、`short(maxHeight:560)`，宽档不声明、
    回落到视图自身的 `TasksWideView`。五条变体各自指向独立组件
    （`TasksOrgCompactView` / `TasksMidView` / `TasksCompactView` / `TasksNarrowView` / `TasksShortView`）。
  - 壳文件放 `client/views/shells/`；共用壳骨架 `shell-base.cjs` 只负责配置加载与
    「载入中」态，状态钩子由各壳自己调用，状态放在模块级缓存里（按 `api` 与导航参数分组），
    换档重挂不重发请求、不丢选中/展开/翻页/滚动。
  - 结构差异搬出媒体查询：中档筛选收成顶部条、单列堆叠；两列卡片档；单列档；矮屏档
    （隐藏预设标签行）；粗指针主从档（左列表右详情）。`[data-wb-ltN]` 只留像素调整。
  - 统计图表与时间线的列隐藏/换向规则改挂 `.wbt-compact`（视图根由既有 `isCompact` 判定
    加类），不再按视口宽度判结构。

## 5.17.2 — 2026-12-07

- 统计页（`.wbt-stats`）根节点补竖向滚动槽：范围链把滚动下放到视图后，统计页内容一超出就被裁掉、也滚不动。

## 5.17.1 — 2026-12-07

- 客户端产物改用宿主共享层：任务视图 import 的共享控件（`packages/addons/lib/*.cjs`）不再
  各打一份，构建期换成读 `window.__WB_SHARED__` 的小壳（缺表/缺模块/版本不匹配都显式报错）。
  行为不变，体积明显下降；本轮改动只发生在产物侧，源码视图没有语义变化。
## 5.17.0 — 2026-12-07

- 窄屏手势接到屏上：长按卡片弹就地快捷面板、列表下拉刷新、详情屏左边缘右滑返回。
  - 长按（500ms，容差 10px）不再进选择模式，改为贴卡片弹出快捷面板：编辑 / 完成或重启 /
    时间线 / 选择 / 删除。删除在面板内二次确认，不跳系统弹窗；长按之后那次 click 由
    `card-list.cjs` 吞掉，单击与长按不互抢。面板抽到 `packages/addons/lib/quick-menu.cjs`，
    位置按锚点矩形/触摸点夹进视口，上下键与 Esc 可用，其它插件按同一参数即可复用。
  - 列表下拉刷新走共享 `card-list.cjs` 的 `PullRefresh`：顶部下拉超过 60px 松手刷新，
    未到阈值松手回弹到 0；滚动位置仍记在视图上，切详情返回后按原位置恢复。
  - 详情屏右滑返回：左边缘 48px 内起手、右滑超过 80px（或速度达标）才退屏，跟手位移
    封顶容器宽 1/3；`gestures.cjs` 的 `useEdgeSwipeBack` 新增 `ignoreSelector`，
    标签条这类自己的横滑区不接管，与横滑不打架。

## 5.16.1 — 2026-12-07

- 下拉控件收口：创建/编辑弹窗、窄档列表、宽档目录、消息插槽、时间线合并与统计时间线的下拉全部改用
  共享下拉 `lib/dropdown-select.cjs`。
  选项列表统一由 `packages/addons/lib/dropdown-select.cjs` 绘制（主题 token、键盘可达、
  窄档弹层不溢出），`onChange` 仍收原生形状事件，调用方无需改读值方式。

## 5.16.0 — 2026-12-06

- 窄档按 `docs/specs/62-tasks-窄屏UI设计.md` 做到线框级：列表屏（一层顶栏 / 作用域行 /
  状态与预设 chips / 卡片 / 底条翻页与新建）、目录面板（整屏触屏树、叶子选定即关、当前祖先链
  自动展开）、筛选面板（92dvh、分组默认展开、底条「显示 N 条结果」常驻且实时生效）、详情 push 屏
  （底条按状态切换，返回还原滚动位置与焦点）、选择模式（长按 500ms 进选择，底条换操作条）。
- 统计、时间线、工作区三个视图补 `compact` 变体声明；此前是零声明，`isCompact` 分支实际是死代码。
- 目录面板由 50% 底 sheet 改为打开即占满视图的整屏面板（用户定），规格 62 的 §1/§3/§4.2 同步改口。

## 5.15.1 — 2026-12-06

- 任务列表、统计、时间线三处窄档样式改由宿主宽度阶梯属性驱动：把 `@media(max-width:Npx)` 换成宿主编译出的 `[data-wb-ltN]`，
  阈值只在宿主 `packages/shell/client/display.cjs` 的宽度阶梯里出现一次，插件不再自己判断视口。

## 5.15.0 — 2026-12-06

- 窄档的一次性表单（新建 / 编辑 / 完成 / 关闭 / 节点 / 批量）铺成整屏 sheet，共享浮层外壳新增
  `sheet` 开关与 `sheetStyles`；宽档仍是居中对话框，像素不变。
- 统计、时间线、工作区三个次级视图补窄档形态：12 列栅格收单列、KPI 两块一行、两列改上下、
  工作区卡片竖排且操作整行；原先靠 `@media(max-width:900px/720px)` 切布局的规则改由
  窄档声明承担，媒体查询只留字号与高度这类像素细节。
- 状态模型新增 `compact` 字段（宽窄共用一份弹窗接线），弹窗据此决定形态。

## 5.14.4 — 2026-12-06

- 窄屏列表换成摘要卡片（`item/task-card-compact.cjs`）：标题最多两行、状态与优先级一行、
  描述摘要两行截断、标签最多三个加「+N」、日期与工作区一行；编辑/重启/时间线/删除全部移到
  详情面板，窄屏不再出现「按钮之间的缝隙」。入口把状态文案、星级、优先级配色这几个纯展示
  助手一并注入给窄档壳，取值逻辑仍只有一份。

## 5.14.3 — 2026-12-06

- 服务端补声明「工作区」视图：客户端一直在注册这个页签，服务端 `views` 漏了它，导致首页
  没有入口、只能靠地址栏进。宿主「视图注册」页的 E2 检查（客户端有、服务端没有）就是抓这种
  前后端视图错位。

## 5.14.2 — 2026-12-06

- 修任务页目录树报「操作失败: expandedByDepth is not defined」：拆状态层时漏带了这个按层级
  算默认展开集合的辅助函数，`refreshTree` 首次刷新即抛错。已补回并注明原因。

## 5.14.1 — 2026-12-06

- 修窄屏白屏：`display` 声明的变体组件收到的是宿主透传的 viewProps（含 `variant`），并不带状态模型，
  原先三条声明直接指向窄档壳 `TasksCompactView`，渲染时 `props.model` 为 undefined 抛
  `Cannot read properties of undefined (reading 't')`，`main` 插槽整块 crash。
- 三条声明改为指向入口 `TasksView`：入口按 `variant` 自己挑壳，宽窄仍共用同一份状态模型。
- `scripts/test-tasks-compact.mjs` 增加「变体组件必须是入口」的断言，防止同类回退。

## 5.14.0 — 2026-12-06

- 记录页按形态声明拆成「入口 + 状态 + 宽档壳 + 窄档壳 + 弹层」：`views/tasks-view.cjs` 只做形态分派，数据与副作用提到 `views/tasks-state.cjs`，宽档结构原样搬到 `views/tasks-wide-layout.cjs`（逐像素不变），弹层集中到 `views/tasks-overlays.cjs`。
- 新增窄档壳 `views/tasks-compact-view.cjs`：一屏一件事，目录与筛选进共享面板栈（`lib/panel-host.cjs`），列表用 `lib/card-list.cjs`，底条用 `lib/sticky-bar.cjs`，不再把左右分栏压成上下堆叠。
- 视图新增 `display` 声明：触摸设备 / 矮窗 / 窄宽三种成因共用同一个窄档壳（`org-compact`、`short`、`compact`），宽档不声明即保持原样。

## 5.13.10 — 2026-12-06

- 任务列表项悬停阴影由 `rgba(20,30,40,.05)` 改为 accent 10% 混色，输入框焦点态统一收敛到 `:focus-visible`。

## 5.13.9 — 2026-12-06

- 配置读取走共享客户端后补上域 id 归一：视图传短名时补成 `wb-addon-*`，避免宿主配置中心报 500 而页面一直用兜底值。

## 5.13.8 — 2026-12-06

- 备份导入按本机表结构对齐列：本机缺的列丢弃并计数、本机有而备份缺的列取默认值、类型不兼容的行整行拒绝，成功回执恒定带 `skippedColumns` / `filledColumns` / `rejectedRows`。
- 备份版本校验改用共享 `assertBackupVersion`，版本过高直接零写入。
- `tx()` 支持嵌套：已在事务内改用 `SAVEPOINT`，配合宿主迁移守卫的外层事务。
- 任务列表页迁移到共享查询层 `useQuery`（并发去重、卸载 abort、`tasks-changed` 事件驱动失效），树/标签仍走原手写请求。

## 5.13.7 — 2026-12-06

- DDL 改为声明式单一事实来源（`lib/backend/schema.js` 的 `defineTable`/`createTableSql`/`ensureColumns`/`ensureIndexes`），建库顺序统一为「建表 → 补列 → 建索引」。
- 标签来源登记改用共享 `lib/backend/tag-source.js`，`lib/tagging/source.js` 只留域参数与策略。
- 备份导出/导入收敛到共享 `lib/backend/backup-core.js`，本插件只保留表级 hooks 与策略。
- 域声明补 `sharedTables`（读 tag / tag_mapping / tag_source），配合宿主 db 白名单代理。

## 5.13.6 — 2026-12-06

- 行级 IO、notices 与幂等写收进 `lib/task/kernel.js`，`tasks.js` 只留注册与再导出，解开 tasks.js↔task-query/task-bulk 两条 ESM 循环（`pnpm audit:cycles` 覆盖 12 个插件 154 文件）。
- 同步合并改用共享 `addons/lib/backend/lww.js`，保留路径歧义等任务域 hook；发布树会把共享骨架复制进插件包并改写相对路径。

## 5.13.5 — 2026-12-06

- 删除域内自带的 `<域>.actionSchema` 副本，Action 页与 agent 清单统一读宿主 `actions.list(detail=true)`。

## 5.13.4 — 2026-12-06

- 清理样式里写死的兜底色：`var(--token,#hex)` 统一改为 `var(--token)`，散落的裸色值改用 `--wb-*` 主题 token；浅色、深色都跟随宿主主题，不再为单个模块保留色板。

## 5.13.3 — 2026-12-06

- 任务树「管理模式」从文字按钮改成纯图标按钮（共享 lib/icon-toggle.cjs），开启后主题色高亮，与同排关闭按钮视觉一致。

## 5.10.0 — 2026-12-02

- 本地变更日志整体下线——删除 `logChange()` 与全部调用点（同步已改为按当前状态对比，不再需要待推送队列），`sync_change_log` 表由宿主迁移删除；只读它的 `tasks.history`、`tasks.changelog` 两个 action 一并移除。

## 5.9.0 — 2026-12-01

- 时间线统计页改为可控条数——`tasks.timelineStats` 的 topLimit 默认 20（仍 1–100），回执 `top` 增 `total` 便于界面回显「共 N 条 / 显示前 M 条」；逾期清单与排行上限解耦，固定取前 20 条并按逾期任务数降序（此前复用 topLimit 且顺序不是从严到宽）；排行表补完成率进度条、零值收敛、逾期徽标与成员分片，窄屏可横向滚动。

## 5.8.0 — 2026-12-01

- 终态不再清空接取时间——进入已完成/已关闭/已重启时只清 claim_token，claimed_at 与 owner 作为历史事实保留；`tasks.statsReport.lists.recentClaimed` 去掉状态过滤、只认真实接取时间戳并带出 owner，已彻底完成或关闭的任务按真实接取时间倒序列出；历史被清空的行可用 scripts/repair/refresh-claimed-at-from-publish.mjs 回填。

## 5.7.0 — 2026-12-01

- 删除 tasks.config*（旧配置兼容 action）/configSet/configReset/configOptions 与 configScheme* 兼容 action，配置与方案统一由宿主配置中心（wb.configCenter*）提供；插件不再自带「设置」页。

## 5.6.0 — 2026-12-01

- 统计页新增「任务节点」全局范围——`tasks.statsReport` / `tasks.activityCalendar` 接收 nodeId，按 parent_id 子树过滤全部统计口径（totals/分布/趋势/账龄/清单/排行/今日/热力图），根节点与省略 nodeId 保持全库旧口径；非法或已删除节点回退根节点并在 scope.fallback 与 warnings 留痕。

## 5.2.25 — 2026-11-18

- 日期输入统一到共享日期控件（lib/date-picker.cjs）——创建/编辑弹窗的发布、目标、完成、关闭日期与统计页自定义范围都用 DatePicker/RangePicker。

## 5.2.24 — 2026-11-17

- 事件趋势折线图可交互——图例点击开关序列（至少保留一条）、按日期悬停/键盘取值提示、量程按可见序列重算；序列顺序改为发布→目标→接取→关闭→完成（换序不换色）。

## 5.2.23 — 2026-11-17

- 预览面板收尾——只保留右上角 × 一个关闭入口，滚动收敛到内容区（标题栏与 × 固定），滚动条跟随主题。

## 5.2.21 — 2026-11-17

- 统计页版面重做——分区信息层级、KPI 两级字号、删除与事件趋势重复的旧趋势卡；存量区块开关 trend 迁移到 eventTrend。

## 5.2.20 — 2026-11-17

- 时间线成员点击改为任务预览面板（复用列表卡片与操作按钮）；`tasks.timeline` 补齐 tags/workspaces。

## 5.2.19 — 2026-11-16

- 统计页新增「事件趋势」折线卡，发布/目标/完成/关闭/接取五条曲线，与年度活动同口径。

## 5.2.18 — 2026-11-16

- 年度活动热力图新增「目标」计划维度（target_date），单独口径、不计入活动总数。

## 5.2.17 — 2026-11-15

- 标签筛选列表体改用共享 filter-checklist（搜索 + 滚动分页 + 三态文案）。

> 当前版本 5.13.5 的变更未写入原源码注释，按“原样迁移”原则不补写；发版时请在此追加。

