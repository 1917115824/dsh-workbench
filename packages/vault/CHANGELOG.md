# 凭据保险箱插件 CHANGELOG

> 包名：`dsh-workbench-vault`；当前版本：0.10.7（以 `package.json` 为准）。
> 源码入口 `lib/index.js` 只保留用途与当前版本，版本历史统一记录在这里；此后发版只追加本文件，不再往源码写版本史。

## 0.10.7 — 2026-12-12

凭据集页窄档分区改为默认收起：收起头带组名、计数胶囊与组内前两个名称。

- 分区从自写的 `disclosure.cjs` 调用换成共享 `lib/section-fold.cjs` 的 `SectionFold`，传
  `strategy: "never"` 让所有分区初始收起（`defaultOpen` 优先级更高，这里不传）；展开状态按
  `foldScope` 分开记（窄档 `vault-sets-narrow`、两栏手机档 `vault-sets-compact`），刷新与切页签沿用。
- 收起头回答「里面有什么、有几个」：`hint` 给组内前两个名称（更多写「等 N 个」），计数胶囊沿用
  共享件 `.wbfold-count`；`styles.cjs` 里删掉从没人用的 `.wbv-sec-group-head` 死规则，补上
  `.wbv-set-section>summary` 的单行约束（组名可省略、摘要可截断，行高稳定在 40px 量级）。
- 组里只有一个凭据集时不渲染折叠头（`.wbv-sec-single`），折叠头只会重复一行信息。
- 窄档与两栏手机档的行改紧凑版（`CardRow className="dense"`）：条数胶囊并进标题行，描述与
  组数合成一行（描述超宽省略），行高从 87px 收到 50px 量级，390×780 首屏可见凭据集从 5 条涨到 14 条以上。

## 0.10.6 — 2026-12-12

凭据详情页收敛取明文入口：只留字段内的「点按显示」，删掉底部那颗看不见文字的眼睛按钮。

- `views/secrets/screen.cjs` 的底部动作行去掉 `C.Btn({kind:"primary"}) + iconLabel(eye, "查看明文")`：
  `icon-label.cjs` 把文字视觉隐藏，屏幕上只剩一颗无文案的青色方块，而且与字段内入口重复触发同一弹层。
- 字段内按钮补 `data-reveal-entry` 标记，四档详情页的可触发入口数由 `test/ui.test.mjs` 数成 1；
  主操作改成有可见文案的「复制密码」（最常用、且不占额外宽度）。
- 明文弹层本身（30 秒收回、切后台收回、复制与清空剪贴板、锁定后解锁再取）一行未改。

## 0.10.5 — 2026-12-12

凭据集组页宽档点行不再弹冗余抽屉：右栏就地换详情，只有单列档才压面板栈。

- `views/groups.cjs` 显式把 `M.selectGroup` 交给 `renderItems`：右栏就是详情，点行只换右栏内容。
  此前调用点漏传 `onPick`，落进 `parts.cjs` 的默认回退 `M.openDetailPanel`（既选中又压一层整屏面板），
  于是右栏详情与同内容抽屉叠在一起。
- `views/groups/parts.cjs` 的默认回退改成「只选中」，单列信息架构需要压栈时由壳显式传
  `M.openDetailPanel`（`views/groups/narrow.cjs` 已显式传），漏传不会再静默多弹一层。
- `views/groups/state.cjs` 的换档重挂载只在 `tier === "narrow"` 时重新压栈：宽档与两栏档的详情就在右栏，
  宽→中档缩放不再多弹抽屉。`views/sets/state.cjs` 同类 effect 改成只重新取详情（凭据集四档详情都长在正文里）。

## 0.10.4 — 2026-12-12

凭据列表每行名称左侧补上类型图标（用户要求「凭据的各项左侧也可以加icon」，与站点列表同一口径），宽中窄三档一致：

- `views/secrets/parts.cjs` 新增 `kindAnchor`：图标名从 `ui/kinds.cjs` 的 `KIND_ICON` 单一来源推导，一条凭据多种类型时取第一个、`title` 里列出全部，旧数据没有类型时由 `kindEntries` 兜底「其它」。
- 宽窄档表格在名称单元格内加行锚图标，右侧「类型」胶囊列原样保留（左图标是行锚，不替代类型列）。
- 卡片档有两处渲染点：`views/secrets/screen.cjs` 的 `SecretRow`（真宿主窄档与紧凑档走这里）与 `views/secrets/parts.cjs` 的 `renderCards`，两处都把同一枚图标放进 `CardRow` 标题行；`kindAnchor` 从 `parts.cjs` 导出复用，避免各写一份映射。
- `ui/styles.cjs` 新增 `.wbv-cell-name` / `.wbv-cell-kind`，`.wbv-card-row-title` 改成横排并新增 `.wbv-card-row-title-text`；图标颜色取 `--wb-muted`，跟随主题，深浅主题都可见。

## 0.10.3 — 2026-12-10

移除凭据列表「复制用户名」遗留入口（用户反馈：凭据本来就没有用户名字段，这个按钮多余）：

- 根因：备注自 0.3.3 起合并为单个 `meta.note`，`meta.username` 不再写入；但窄屏 v2 的行内动作沿用旧入口，点了只会弹「这条凭据没有填用户名。」
- 删除三处入口：`views/secrets/screen.cjs` 的行内复制用户名按钮与列表行的用户名副行、详情页「用户名」字段，`views/secrets/quick.cjs` 的 `copyUsername` 与长按菜单项；`ui/styles.cjs` 的 `.wbv-sec-user` 一并删除。
- 旧数据不丢：`parts.cjs` 的 `noteOf` 回退（`meta.note` 为空时取 `meta.username · meta.url`）原样保留，老凭据的用户名仍在「备注」里显示。
- `vault.secretCreate` 的 `meta` 描述与示例改成备注口径（不再出现 username 字段示范）。

## 0.10.2 — 2026-12-10

修窄档凭据列表「卡片互相重叠」（用户截图：类型徽标被下一张卡的边框切掉半行）：

- 根因：`.wbv-sec-list` 是定高的列向滚动容器，行 `.wbv-sec` 默认 `flex-shrink:1`，真机 390px 下被压到装不下内容，标题与徽标溢出到下一张卡前面。
- `.wbv-sec-list>*` 与 `.wbv-list-body>*` 显式 `flex:none`：行高交回卡片内容，行数多时由列表自身滚动承担，不再靠压缩行来腾空间。真浏览器复现页实测：强制 `min-height:0` 时修复前行高 113 → 93px 被压扁，修复后保持 113px 且内容全部落在行内。

## 0.10.1 — 2026-12-10

随宿主 0.35.23 全量发版统一升一个补丁版本，无功能变更。

## 0.10.0 — 2026-12-09

窄屏 v2 全面重做：判定旧版「一个列表壳 + 一个面板」的通用组合在手机上单薄且难用，按
`docs/specs/narrow/vault.md` 重新设计并实现，锁定态从列表壳里独立出来。

- 锁定态独立整屏：`views/lock-screen.cjs` 居中锁形 + 主口令 + 生物验证入口（宿主提供
  `__WB_HOST__.biometricUnlock` 才渲染），不再压面板栈、不给关闭按钮；状态页三档改用
  `status/parts.cjs` 的 `renderLocked`，保留 Enter 提交、输入法过滤、忘记主口令入口。
- 凭据页四档真分化：宽档表格；760–899 三栏（凭据集导航 + 列表 + 详情）；520–759 两栏；
  ≤519 单列三屏（列表 → 详情整屏 push → 分步表单整屏），换档只换壳不重发请求。
- 保密项列表：名称 + 用户名 + 类型徽标，一键复制用户名/密码与 ⋯ 菜单，长按 500ms 出同一份
  快捷菜单（`views/secrets/screen.cjs`），不使用 Swipe Actions。
- 详情密码默认遮蔽，点「查看明文」才走 `vault.secretReveal`；防截屏提示常驻详情页顶部；
  生成密码走底部面板（`views/secrets/generate.cjs`，`crypto.getRandomValues` + 拒绝采样）。
- 新增/编辑改全屏分步（类型 → 字段 → 归属分组），保存固定在底部条，键盘弹起不遮输入。
- 凭据集页窄档按挂靠组折叠分区（带计数），两栏/三栏档按组筛选；凭据集组页 520–899 合并成
  两栏就地展开（删掉 `groups/compact.cjs`），≤519 整屏 push 详情。
- 状态页补宽档（`status/wide.cjs`），三档为 wide ≥900 / compact ≤899 / narrow ≤519。
- 样式新增窄屏 v2 段（`.wbv-lock-screen`、`.wbv-panes`、`.wbv-sec`、`.wbv-pass`、
  `.wbv-form-screen`、`.wbv-gen` 等），全部主题 token，不写 `@media`。
- 测试：`test/tiers.test.mjs` 按四档重写（真渲染断言锁定态、点按显密码、生成密码面板、
  换档只发一次列表请求），`ui.test.mjs` / `sets-lock.test.mjs` 同步到新结构。

## 0.9.4 — 2026-12-08

- 修窄档裁决：`secrets`/`sets`/`groups` 的变体原先按 `narrow → compact → mid` 声明，而宿主
  `display-variants.cjs` 的 `resolveVariant` 对同分变体是「后写者胜」，三档同为一个 `maxWidth`
  谓词时最宽的那条反而最后命中，390px 下实际渲染 `SecretsMidView`。改为
  `mid(899) → compact(759) → narrow(519)` 后，窄屏才真正落到对应的壳。
  真宿主 390px 取证：`data-wb-variant` 从 `secrets.mid` 变为 `secrets.narrow`。
- `scripts/audit/ui/audit-display-variants.mjs` 补 `VARIANT_ORDER_INVERTED`：同一组谓词键下
  `maxWidth` 必须严格递减（最窄的一档写在最后），否则审计直接报错。这条是本次事故的守卫，
  已用反序源码验证能拦住。

## 0.9.3 — 2026-12-08

- 按「一个尺寸段一个变体一个独立壳」重构四个视图：`status` 声明 `narrow`（≤519），`secrets`/`sets`/
  `groups` 声明 `narrow`（≤519）、`compact`（≤759）、`mid`（≤899），宽档不声明、仍走 `view.component`。
  每条变体的 `component` 是独立文件（`views/<页>/{mid,compact,narrow}.cjs`），组件互不相同。
- 壳内不再量宽度、不再读 `isCompactVariant`、不再按宽度分档：表格列数、两栏/单列、卡片详略、
  页头动作、锁层位置这些结构差异各写在对应壳里；`[data-wb-lt*]` 只留像素细节，删掉改主轴方向、
  改列数、隐藏列的 5 条结构性规则。
- 状态提到壳之上：新增 `client/ui/store.cjs`（按宿主 `api` 句柄分桶的模块级状态槽），四个视图的取数、
  搜索词、选中项、面板栈、锁定快照都放模块级，换档只换壳文件——不重发列表请求、不丢选中；
  面板在挂载时按共享状态重开、卸载时收起（旧闭包不留在栈上）。
- 共用部件抽成档位无关模块：`views/<页>/parts.cjs` 收行卡、空态、工具条、表单与对话框外壳，
  四个壳只保留各自的骨架。
- 安全边界未动：明文 30 秒自动隐藏与倒计时、「继续显示」、复制后清空剪贴板、`visibilitychange`
  立即收回、关闭归还焦点仍由 `client/ui/reveal.cjs` 统一收口；锁层与 `vault-lock` Gate 不变，
  `.wbv-modal` 的 `z-index: 960` 不变。

## 0.9.2 — 2026-12-08

- 窄档形态改由宿主按 `views[].display` 变体裁决：`status`、`secrets`、`sets`、`groups` 四个视图声明
  `compact`（`maxWidth: 899`，与样式 `[data-wb-lt900]` 同档），变体都指向同一个入口组件，入口再按
  `props.variant` 挑壳。删除插件自造的 `NARROW_MAX`/`narrowOf`，视图不再读 `display.width`，
  宽度事实缺失时按宽档处理，不再把「不知道」当手机。
- 样式只保留窄档像素细节，删掉 `[data-wb-lt900] .wbv-split` 这类把宽档两栏压平的规则；窄档不再
  渲染 `.wbv-split`，列表按 DOM 位置还原成一屏滚动叶子。视觉与交互结果不变。

## 0.9.1 — 2026-12-08

- 窄档页头收回一行：原来 `[data-wb-lt900] .wbv-head` 改成纵向排列，屏幕顶部多出一条只放按钮的
  空行；现在标题在左、右侧只留「搜索与筛选」入口与「新增凭据」主操作。
- 搜索与类型筛选进底部抽屉：窄档不再渲染 `.wbv-toolbar`，输入框与类型多选改走共享面板栈
  （`kind:"bottom"`），刷新/清空搜索/应用收在抽屉 footer，筛选不再占主平面一行。

## 0.9.0 — 2026-12-08

- 窄屏改抽屉式交互：主平面一条一行、点整块进共享面板栈（`lib/panel-host.cjs`），明细/编辑/明文走
  full 抽屉、动作收在 footer；窄档不再出现并排两栏或压缩表格列。
- 安全前置：明文停留 30 秒自动隐藏并显示可见倒计时、点击续期；切到后台（`visibilitychange`）立即
  收回；复制后提供「清空剪贴板」；锁层固定在面板栈顶且不可关闭；弹层高度改用 `dvh` 与 `--wb-vh`。
- 壳与滚动：`.wbv` 不再自己做滚动容器，每屏只保留一个滚动叶子；注册壳改用共享
  `lib/view-props.cjs` 透传 `display`，宽窄分档真正生效。
- 页面：凭据列表卡片行、凭据集详情抽屉、凭据集组详情按凭据集分段（行内凭据改卡片行）、
  状态页长文折叠、设置页单列；弹层层级提到面板之上。

## 0.8.6 — 2026-12-07

- 凭据保险箱（`.wbv`）根节点补 `flex:1` 与 `overflow:auto`，恢复页面上下滚动。

## 0.8.5 — 2026-12-07

- 客户端产物改用宿主共享层：保险箱页面 import 的共享控件（`packages/addons/lib/*.cjs`）不再
  各打一份，构建期换成读 `window.__WB_SHARED__` 的小壳（缺表/缺模块/版本不匹配都显式报错）。
  行为不变，体积明显下降；本轮改动只发生在产物侧，源码视图没有语义变化。
## 0.8.4 — 2026-12-07

- 下拉控件收口：页面 `Select` 封装改为共享下拉 `lib/dropdown-select.cjs`，保留原有 `h` 传参签名。
  选项列表统一由 `packages/addons/lib/dropdown-select.cjs` 绘制（主题 token、键盘可达、
  窄档弹层不溢出），`onChange` 仍收原生形状事件，调用方无需改读值方式。

## 0.8.3 — 2026-12-06

- 跟随共享层修复重建产物：面板栈按真正的固定定位包含块换算原点（壳根带 `backdrop-filter`
  时面板会整体偏移）、sheet 选择器提升权重（否则插件皮肤把整屏表单压回居中对话框）、
  底条新增 `data-flow="inline"` 供整屏面板使用。

## 0.8.2 — 2026-12-06

- 左右分栏与表头窄档改由宿主宽度阶梯属性驱动：把 `@media(max-width:Npx)` 换成宿主编译出的 `[data-wb-ltN]`，
  阈值只在宿主 `packages/shell/client/display.cjs` 的宽度阶梯里出现一次，插件不再自己判断视口。

## 0.8.1 — 2026-12-06

- 凭据集组页左栏加「按名称过滤凭据集组」：只匹配组名（忽略大小写与首尾空格），结果为空给空态与「清空过滤」，页头计数改成「匹配 / 总数」。
- 左栏改为整列粘性 + 列表体独立滚动、分页条固定在底栏，组少时不再在下方留一大片空白；每页从 10 组放宽到 20 组。
- 右栏删掉与下方明细分段重复的「挂载凭据集」胶囊行；列名排序职责挪到分段明细自身。
- 删除分组时「改挂到」下拉改用未过滤的全量组列表，过滤状态下也能选到不在结果里的组。

## 0.8.0 — 2026-12-06

- 新增第八类凭据「文本」（kind=text）：可存整段中文多行内容（备用码、说明、路由信息等），录入、编辑回填、明文查看与复制逐字一致。
- 共享明文控件 lib/secret-field.cjs 增加 multiline 选项（渲染 textarea，眼睛切换与单行路径不变）；凭据表单在勾选「文本」后出现「内容格式：单行 / 多行」开关，多行标记写 meta.multiline（不改表结构、不进 AAD、不重加密）。
- 编辑回填按已存内容自动识别多行（老数据没有 meta.multiline 但含换行时按多行回填），不再把多行压成单行后覆盖。
- 明文弹层 .wbv-secret 改 white-space:pre-wrap 并限高滚动；类型胶囊新增 k-text 色相（主题 token 混色），图标用 align-left。
- agent 可见 schema：kind / kinds 枚举与能力清单的描述串同步为八类。

## 0.7.44 — 2026-12-06

- 保险箱状态页迁移到共享查询层 `useQuery`，动作成功后显式 `refetch()`。

## 0.7.43 — 2026-12-06

- DDL 收敛到 `lib/db/tables.js` 的声明式定义（共享 `lib/backend/schema.js`），补齐列与索引走统一 `ensureColumns`/`ensureIndexes`。

## 0.7.42 — 2026-12-06

- 表结构版本号移出同步契约：vault_header.schema_version 入站只收口到本机更低值（normalizeIncoming），云上高版本不再把本机门控顶死，老库缺 `vault_set_secret.note` 的报错随之消失。
- 结构迁移改为形状探测：ensureSchema 先按 PRAGMA table_info 幂等补列，migrateV4/V8/V9 只看列在不在、不再看版本号；新增 `pnpm test:migrate-vault` 覆盖缺列、幂等、入站高版本与僵尸列。

## 0.7.41 — 2026-12-06

- 凭据类型收敛为七类：`api_key` 并入 `token`（界面显示「Token | Key」），入参保留别名、读取归一，库内迁移 schema 9 → 10（先软删重复再改名）；删掉 `api_key` 的分类色相。
- 清理样式死兜底色与裸色值，颜色全部走主题 token；删除域内 `<域>.actionSchema` 副本。

## 0.7.40 — 2026-12-06

- 客户端统一 `require("react")` 取宿主共享 React（构建 external，运行时走 factory require），不再读 `__WB_HOST__.react`；`react-dom` 一并外置，避免插件包里再夹一份 development 版。

## 0.7.39 — 2026-12-06

- 类型胶囊的分类配色提到 `.wb-root` 下（0,3,0）压过宿主通用 pill 规则——原先同特异度且宿主后注入，八种类型只剩一圈共同色环；同时加强底色/文字/色环比例，账号改用 business 主题色，两主题下都一眼可分。

## 0.7.38 — 2026-12-06

- 修 0.7.37 的白屏——凭据集组页渲染 ListPager 时漏传 props.h，点标签页就抛「h is not a function」；同一处已补测试断言，避免再漏。

## 0.7.37 — 2026-12-06

- 凭据集组页左栏接共享分页（每页 10 个）；详情表去掉「明文」列，改成操作列眼睛按钮 + 与凭据页共用的明文弹层；凭据/凭据集/凭据集组/设置四页页头去掉说明副标题。

## 0.7.36 — 2026-12-06

- 界面术语改为「凭据集 / 凭据集组」（集合→凭据集、分组→凭据集组），顶栏标签、页标题、表头、按钮、空态与能力文案同步；标识符与 action 名不变。

## 0.7.35 — 2026-12-06

- 分组详情改只读预览（挂载集合只显示 chips，不再点一下就写库），改挂载收进「编辑分组」面板，与新建共用一份表单，提交只对差异发 groupAttachSet/groupDetachSet、名称描述没改不发请求；集合页左栏接共享分页条 list-pager（每页 10 条）；凭据库「所属集合」列改为操作列的文件夹按钮 + 只读弹窗，窄屏也不再丢集合信息。

## 0.7.34 — 2026-12-06

- 分组页改成左右分栏（左分组列表、右看组内集合与凭据）；每条凭据带行内小眼睛看明文，明文只存页面 state。改用集合页同款 .wbv-split，「关联对象」从表格列改成详情按钮 + 弹层。

## 0.7.33 — 2026-12-06

- 钥匙过期守卫——写新密文前核对 header 的 salt；其它进程/设备在解锁后换过钥匙时拒绝写入并提示「先锁定再解锁或重启」，避免把新密文封进进程里那把已经被换掉的旧钥匙。

## 0.7.32 — 2026-12-06

- 集合与凭据的关联加备注（vault_set_secret.note，schema 9）——同一个凭据挂不同集合可以写不同备注；绑定时随 secrets 一起提交，关联列表新增「本集合备注」列。

## 0.7.31 — 2026-12-05

- 凭据类型一类一色——每颗类型胶囊带 k-<类型> 类，八种类型的色相全部由主题 token（accent / ok / warn / danger / muted）按比例混出，文字色与 currentColor 混合，浅色与深色主题下都能分辨；一值一标签的结构与拼接 title 不变。

## 0.7.30 — 2026-12-05

- 集合颜色下线（schema_version 8）——集合弹窗只留名称与描述，vault_set.color 在启动时先留整库快照再删列，写入与入参一并去掉 color；分组颜色（vault_group.color）不动。顺带把凭据库的类型筛选改成多选（共享 search-picker + 全选，客户端过滤即时生效）。

## 0.7.28 — 2026-12-05

- 新增一次性运维动作 vault.repairAad（不是读路径）：把 0.5.x 回灌、仍用旧 AAD 封的密文重封成当前 secretAad 可解，干跑出报告、落库前 VACUUM INTO 备份、幂等可重跑；reveal/lease 仍只有一条解密路径，GCM 校验失败时给中文提示并区分「密文未完成转换」与「解锁后钥匙被其它设备换掉」，不再把英文 OpenSSL 原文上屏。

## 0.7.0 — 2026-11-22

- 主口令成为唯一解锁因子——device key 与 A/B/C 解锁模式下线；header 增 passphrase_fp 指纹，便于各设备核对是否同一个主口令；schema_version 7（vault_device 去掉 device key 与模式列）。

## 0.6.1 — 2026-11-22

- 标签页「集合与账号」改名「集合」；「集合」与「数据」页在锁定态整页让位（只留锁定提示卡，不渲染集合/凭据/表清单，也不发起列表与取数请求）。

## 0.6.0 — 2026-11-22

- 账号本身也是一种凭据（kind=account），类型从 vault_secret.kind 单列拆到 vault_secret_kind 关联表，一条凭据可同时有多种类型；集合不再区分账号/普通，存量集合账号在解锁后转成 kind=account 的凭据；AAD 只绑 id 与名称，改类型不再重加密。

## 0.5.0 — 2026-11-22

- 集合账号也加密——vault_set.account 改成 DEK 加密的 `va1:` 密文（AAD 绑定集合 id），本地库、同步与备份里都不再有登录名明文；锁定态读不到账号，写入账号需先解锁；schema_version 4 → 5 在解锁后迁移。

## 0.3.6 — 2026-11-17

- 口令输入框统一用共享的明文切换控件（lib/secret-field.cjs），初始化页主/确认口令、解锁页与口令弹层都能点小眼睛看明文，各自独立切换。

## 0.3.5 — 2026-11-17

- 修复「保存凭据后列表不新增」——客户端 unwrap 对 ok:false 抛错、锁定态在凭据页提示并可内联解锁、写成功后无条件刷新列表。

## 0.3.4 — 2026-11-15

- 集合选择改用共享 filter-checklist（关键字搜索 + 滚动分页），任务/站点/储物标签筛选同步复用。

## 0.3.3 — 2026-11-15

- 备注两栏合并为单个「备注」（meta.note）；新建分组改弹窗并可直接勾选集合。

## 0.3.1 — 2026-11-15

- 凭据表单明文支持小眼睛临时显示；主口令/删除确认改用应用内弹层（桌面端不支持 window.prompt）。

## 0.3.0 — 2026-11-15

- 集合层（分组 ⊃ 集合 ⊃ 凭据）+ 七种通用凭据类型；密文与口令包裹上云，使用记录留本机。

> 当前版本 0.7.41 的变更未写入原源码注释，按“原样迁移”原则不补写；发版时请在此追加。

