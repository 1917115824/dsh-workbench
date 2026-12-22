# 个人工作台 · DSH 插件

个人工作台是 DeepSeek Harness（DSH）的本地优先工作台：一个共享宿主加若干可独立安装的业务插件。
当前发布 16 个包（宿主 + 14 个业务插件 + 1 个兼容保留包）；自动化引擎已内化进宿主，
`dsh-workbench-automation` 0.5.3 仅为兼容保留包（不注册域/表/action、不带 client），
装与不装行为一致，保留它是为了旧配置与市场链接不 404：

| 包 | 作用 |
| --- | --- |
| `dsh-workbench-host` | 共享宿主：本地 SQLite、业务域注册、HTTP/SSE、`Workbench` agent 工具、账号与数据同步、按模块导出/导入、卡片首页；内置事件队列、数据/配置/备份/队列/自动化页面 |
| `dsh-workbench-tasks` | 任务与任务树（8 个视图、时间线、重启、批量归并/迁表） |
| `dsh-workbench-tags` | 标签管理，供任务、站点与储物归类 |
| `dsh-workbench-sites` | 站点收藏：目录树、多链接、标签与筛选 |
| `dsh-workbench-bookmarks` | 书签管理器：支持书签名称、地址与图标的增删改查和搜索 |
| `dsh-workbench-storage` | 储物：名称、品牌、位置、单位、库存文本与标签的本地台账 |
| `dsh-workbench-message` | 消息中心：给 agent 与其他插件的统一发送入口，收件箱、未读数与可配置提示音 |
| `dsh-workbench-vault` | 凭据保险箱：scrypt 派生密钥 + AES-256-GCM 加密，agent 只见掩码 |
| `dsh-workbench-connector` | 连接器：RSS/Webhook 来源接入，条目与运行记录 |
| `dsh-workbench-contacts` | 联系人：本地通讯录、分组、多值字段与 vCard 导入导出 |
| `dsh-workbench-calendar` | 日历：本地日历、事件、参与人与提醒 |
| `dsh-workbench-mail` | 邮件：按日期浏览、展开读信、本页批量处理、搜索已同步邮件、按需下载附件、回复转发与本地草稿 |
| `dsh-workbench-salary` | 工资记录：按发薪日期记录用工类型、构成、扣款与实发，含年度统计 |
| `dsh-workbench-danmaku` | 弹幕：自建弹幕库轮播整个界面或叠加到桌面，含逐条样式与权重 |
| `dsh-workbench-devtools` | 开发者工具：工作台内部调试面板（域、表、action 与同步状态查看） |
| `dsh-workbench-automation` | 兼容保留包（0.5.3）：自动化引擎已在宿主里，本包只插宿主行；宿主用 `host.automation.*` 与 `host_automation_*`，与独立的 0.4.12 可共存 |

所有业务插件都声明 `dependencies: { "dsh-workbench-host": "^<宿主版本>" }`：安装任意业务插件时，
DSH 会一并准备宿主。数据保存在 `~/.dsh/workbench/workbench.db`，卸载插件只删代码，不删数据。

## 仓库关系

这个项目有两个 GitHub 仓库，职责不同：

| 仓库 | 角色 | 内容 |
| --- | --- | --- |
| [ityyq777/dsh-workbench-source](https://github.com/ityyq777/dsh-workbench-source) | 源码主仓库 | pnpm monorepo、docs、scripts；所有开发提交进这里 |
| [ityyq777/dsh-workbench](https://github.com/ityyq777/dsh-workbench) | 发布镜像 | 仅由 `pnpm stage:release` 与 `pnpm publish:github -- --publish` 生成的 `dist/release` 产物：可发布包、README/LICENSE、市场 YAML 草稿 |

- 源码主仓库是唯一开发入口；不要在发布镜像里直接改代码，镜像会被下一次发布覆盖。
- 发布镜像供 npm 与 DSH 插件市场读取，包路径为 `packages/<name>`；市场条目指向它。
- 两个仓库历史独立，源码仓库不要向发布镜像推送源码提交。

## 源码开发

源码仓库通过 `cloud/` submodule 引用独立云端仓库，不需要再单独 clone 一份：

```sh
git clone --recurse-submodules https://github.com/ityyq777/dsh-workbench-source.git
cd dsh-workbench-source
pnpm install
```

已经 clone 过但没有拉子模块：

```sh
git submodule update --init --recursive
```

更新并构建云端 Java 服务：

```sh
pnpm cloud:update
pnpm cloud:build
```

子模块提交指针变化时，宿主仓库要单独提交 `cloud` 的 gitlink；云端代码仍在
`dsh-workbench-cloud` 仓库提交、推送和部署。

私人云端（单用户、多设备同步）是另一个子模块 `cloud-private/`，Node.js + SQLite 单进程服务：

```sh
git submodule update --init cloud-private
pnpm cloud-private:test     # 跑服务端测试
WB_PRIVATE_SECRET=至少16位的访问密钥 pnpm cloud-private:start   # 默认监听 0.0.0.0:8792
```

在「同步」页把云端类型切到「私人云端」，填服务端地址与同一访问密钥即可开始同步；
共享云端（`cloud/`）在「同步」页使用邮箱密码登录，两种云端不会同时启用。
「账号」页与同步分离，可选择本地账号或企业微信登录；企业微信登录直接由宿主完成企业微信扫码授权，
不依赖共享云端。

## 安装

### 方式一：DSH 官方插件页（推荐）

DSH 0.2.3 起自带「安装第三方插件」对话框，不需要另找安装页面：

1. 打开 DSH → 设置 → 插件；
2. 点「安装第三方插件」，粘贴 npm 包名（见下方对照表），例如 `dsh-workbench-host` 或
   `dsh-workbench-tasks`；
3. 已装的 registry 包可以在同一页选版本升级；装完按 DSH 提示重启。

宿主与业务模块的包名不同：宿主是 `dsh-workbench-host`，业务模块是 `dsh-workbench-<模块>`。
业务模块依赖宿主，**宿主必须先装、或随业务模块一起装**。

### 方式二：命令行

```sh
# 宿主 + 一个业务模块（默认装 npm 上的最新版）
dsh plugin --profile web add dsh-workbench-host
dsh plugin --profile web add dsh-workbench-tasks

# 锁定版本
dsh plugin --profile web add dsh-workbench-host@0.35.42
dsh plugin --profile web add dsh-workbench-tasks@5.20.4
```

多个业务模块可以装在同一个 profile 里，它们共享同一份宿主与同一套数据。
安装/升级/卸载后按 DSH 提示重启或刷新。

### 包名 ↔ 模块 ↔ 版本对照

版本以发布树 `dist/release/release.json` 为准（这张表由 `pnpm audit:docs` 核对，改版本时同步它）；
npm 上的 `latest` 可能晚于发布树，等发版后才对齐。`minShell` 是各包要求的最低宿主版本：

| 插件 | 包名 | 版本 | minShell |
| --- | --- | --- | --- |
| 宿主 | `dsh-workbench-host` | 0.35.42 | — |
| 任务 | `dsh-workbench-tasks` | 5.20.4 | 0.21.0 |
| 标签 | `dsh-workbench-tags` | 1.10.15 | 0.8.0 |
| 站点 | `dsh-workbench-sites` | 1.23.3 | 0.21.0 |
| 书签 | `dsh-workbench-bookmarks` | 0.1.0 | 0.8.0 |
| 储物 | `dsh-workbench-storage` | 1.8.1 | 0.8.0 |
| 消息 | `dsh-workbench-message` | 0.6.2 | 0.13.0 |
| 凭据保险箱 | `dsh-workbench-vault` | 0.10.7 | 0.8.0 |
| 连接器 | `dsh-workbench-connector` | 0.1.28 | 0.8.0 |
| 联系人 | `dsh-workbench-contacts` | 0.1.30 | 0.8.0 |
| 日历 | `dsh-workbench-calendar` | 0.1.30 | 0.8.0 |
| 工资 | `dsh-workbench-salary` | 0.5.1 | 0.8.0 |
| 邮件 | `dsh-workbench-mail` | 0.16.3 | 0.13.0 |
| 开发者工具 | `dsh-workbench-devtools` | 0.5.1 | 0.31.0 |
| 弹幕 | `dsh-workbench-danmaku` | 0.4.18 | 0.8.0 |
| 自动化（兼容保留） | `dsh-workbench-automation` | 0.5.3 | — |

源码目录与发布包名不一样：`packages/shell` 与 `packages/shell-dist` 的 `name` 是 `dsh-workbench`，
打包时由 `scripts/build/stage-release.mjs` 改名为 `dsh-workbench-host`；业务插件在
`packages/addons/<模块>`，包名 `dsh-workbench-<模块>`。

### 旧包名 `dsh-workbench` 不是本项目的包

npm 上的 `dsh-workbench`（latest 0.16.1）是**别人的插件**——`lee259/dsh-workbench`，
一个「右侧文件工作区」插件，与本项目无关。它正好也声明了 `dsh.bundle`，所以照旧名装进去不会报错，
只会得到一个完全不相干的功能，还有可能和本项目的宿主抢同一个 patch 行。本项目的宿主发布名是
`dsh-workbench-host`；历史上按旧名误装过的 profile，先
`dsh plugin --profile <名字> remove dsh-workbench` 再装宿主。

宿主版本下限见各包 `wb.addon.minShell`（当前最低 0.8.0，要求最高的是开发者工具 0.31.0）。
想用未发布的本地构建，先 `pnpm build && pnpm dist:shell`，再
`dsh plugin --profile web add "file:$PWD/packages/addons/tasks"`。

这些包是**工作台宿主上的功能插件**，不能脱离宿主单独运行；单包安装链路的完整验证过程、
版本下限与已知边界见
[发布与插件市场](docs/specs/14-发布与插件市场.md#71-单包独立安装2026-11-12-实测)。

也可以从发布镜像查看各包 README：

- 发布镜像：https://github.com/ityyq777/dsh-workbench
- 包目录：[`packages/`](https://github.com/ityyq777/dsh-workbench/tree/main/packages)，一个目录一个 npm 包

> 发布镜像由源码主仓库的 `scripts/build/stage-release.mjs` 生成，`packages/` 下的目录都是可发布的 npm 包。
> 修改代码请回 [源码主仓库](https://github.com/ityyq777/dsh-workbench-source)，不要直接编辑生成出来的文件。

## 数据与隐私

- 业务数据默认只在本机 SQLite；
- 登录云端账号后才同步：行级表按 LWW，任务树/站点树整表收敛，冲突保留在本地
  `conflict_shadow` 并可在「同步」里处理；
- 不包含遥测，不上传插件清单或使用记录；
- `Workbench` 工具与 UI 共享同一份本地权威数据库；
- 数据备份按模块导出为 zip，导入只合并不删除，格式版本不兼容时拒绝。

## 开发

源码主仓库使用 pnpm monorepo：

```sh
pnpm install
pnpm build && node scripts/build/dist-shell.mjs
pnpm test:e2e
```

未使用的 ES import 由 ESLint + `eslint-plugin-unused-imports` 检查，支持 JS/TS 和类型导入：

```sh
pnpm lint                           # 只检查，发现未使用的导入时返回非零退出码
pnpm lint:fix                       # 自动删除未使用的导入
pnpm exec eslint path/to/file.ts --fix # 只清理指定文件
```

检查覆盖手写源码与脚本，排除构建产物、归档和 cloud 子模块。当前仅启用 import
清理规则，不清理 CommonJS `require()` 或普通未使用变量；显式副作用导入会保留。
已有源码中的未使用导入会直接报告，不设历史问题豁免。涉及初始化副作用的模块应明确
使用 `import "./setup.js"`，避免依赖未引用的导入变量来执行初始化。
Prettier 的排版配置使用支持注释的 `.prettierrc.json5`，与 ESLint 分工独立。

## 许可

MIT · Copyright (c) 2026 ityq777
