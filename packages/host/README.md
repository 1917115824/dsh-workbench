# dsh-workbench-host

个人工作台宿主：本地 SQLite、业务域注册、HTTP/SSE、Workbench agent 工具、账号与数据同步。

## 安装

DSH 0.2.3 起可直接在「设置 → 插件 → 安装第三方插件」里粘贴下面的 npm 包名安装（已装的包也能在同一页选版本升级）；
没有该对话框的版本，用命令行等价写法：

```sh
dsh plugin --profile web add dsh-workbench-host
```

宿主包名是 `dsh-workbench-host`：业务模块依赖它，先装宿主、或随业务模块一起装。
旧包名 `dsh-workbench` 是别人的插件（lee259 的右侧文件工作区），不是本项目的宿主，别按它安装。

安装或升级后按 DSH 提示重启/刷新。

宿主本身不提供业务视图；安装任一业务插件即可使用。业务插件会自动依赖本包。

## 账号与同步

共享云端支持邮箱密码登录与**企业微信扫码登录**；私人云端只使用访问密钥，不涉及账号登录。

企业微信应用凭证（企业 ID、应用 ID、应用密钥）只保存在共享云端，宿主只负责本地会话与云端代理：

- `POST /v1/auth/wecom/start` → `{ ok, login_id, authorize_url, expires_in? }`
- `POST /v1/auth/wecom/poll` → `{ ok, status: "pending" | "done" | "expired" | "error", accessToken?, refreshToken?, userId?, deviceId?, error? }`
- `POST /v1/auth/wecom/cancel` → 取消未完成的登录（尽力而为）

宿主对界面暴露 `/workbench/api/account/wecom/{start,status,cancel}`，令牌只落到本机 `cloud-creds.json`，不返回浏览器。

## 兼容性

- DSH：`>=0.2.0-rc.1`
- Node：`>=22.5`

## 仓库

- 源码入口：https://github.com/ityyq777/dsh-workbench
- 问题反馈：https://github.com/ityyq777/dsh-workbench/issues

## 许可

MIT
