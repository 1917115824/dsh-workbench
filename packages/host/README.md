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

## 账号、同步与企业微信登录

界面分为「账号」与「同步」两页，职责分离：

- **账号**：账号类型只有「本地」与「企业微信登录」。本地账号无需登录；企业微信登录由宿主直接完成
  企业微信扫码授权，不依赖共享云端。
- **同步**：管理云端类型（仅本机 / 私人云端 / 共享云端）、设备、同步状态与冲突；共享云端仍用
  邮箱密码登录（`POST /workbench/api/sync/login`），私人云端使用访问密钥。

企业微信登录的配置与账号结果只保存在宿主本机（0600）：

- `GET/POST /workbench/api/account/wecom/config`：企业 ID、应用 ID（AgentId）、应用 Secret、回调地址；
  Secret 只写不读。
- `POST /workbench/api/account/wecom/start`：生成随机 state、授权地址与工作台内嵌二维码页地址。
- `POST /workbench/api/account/wecom/complete`：接收二维码页 `postMessage` 回传的 code/state，
  宿主用 code 调企业微信 `gettoken` / `auth/getuserinfo` / `user/get` 换取成员资料。
- `GET /workbench/wecom/callback?code=&state=`：企业微信回调，宿主用 code 调企业微信 `gettoken` /
  `auth/getuserinfo` / `user/get` 换取成员资料，拒绝访客与停用成员。
- `GET /workbench/api/account/wecom/status?id=`、`POST /workbench/api/account/wecom/cancel`、
  `POST /workbench/api/account/wecom/logout`、`POST /workbench/api/account/type`：
  轮询登录结果、取消、退出与本地/企业微信账号切换。

回调地址必须与企业微信自建应用配置的可信域名一致；企业微信接口地址默认是
`https://qyapi.weixin.qq.com`，可用环境变量 `WB_WECOM_API_BASE` 覆盖。

回调地址还需要与企业微信后台配置的登录授权回调域一致（包含端口时必须连端口一致），
例如当前工作台在 `http://127.0.0.1:3080`，就应填写
`http://127.0.0.1:3080/workbench/wecom/callback`。账号页配置表单会显示当前工作台的
回调地址，并在不一致时给出提示与「使用当前地址」按钮。

宿主进程必须能访问 `qyapi.weixin.qq.com`。如果浏览器通过系统代理上网而宿主不能直连
（常见于 Windows 浏览器 + WSL 宿主），请在 DSH 启动环境或 `~/.dsh/.env` 里配置代理，
例如 `HTTPS_PROXY=http://127.0.0.1:7897`（端口按实际代理修改）；DSH 启动时会据此为
`fetch` 安装全局代理。回调路由 `/workbench/wecom/callback` 已声明匿名访问，不依赖 DSH
会话 Cookie。

注意 WSL 默认 NAT 网络下 `127.0.0.1` 指向 WSL 自身而不是 Windows，填 `127.0.0.1:7897`
会连到 WSL 内并不存在的代理并报 `fetch failed`（连接被拒绝）。需要让代理允许局域网连接，
并把 `HTTPS_PROXY` 改成 WSL 能访问的 Windows 宿主地址（如 `/etc/resolv.conf` 的 nameserver
或 WSL 网关 IP，形如 `http://172.x.x.x:7897`）；或在 Windows 侧开启 WSL 镜像网络
（`%UserProfile%\.wslconfig` 中 `[wsl2] networkingMode=mirrored` 后 `wsl --shutdown`）。
配置后可用 `curl -x http://<代理地址>:7897 https://qyapi.weixin.qq.com/cgi-bin/gettoken`
验证连通性（返回企业微信 JSON 错误码即说明网络已通）。

企业微信的 `auth/getuserinfo` / `user/get` 还要求宿主出口 IP 在企业微信自建应用的
「企业可信 IP」列表中；代理出口 IP 可能变化，需要固定代理节点或把出口 IP 加入白名单。

报错 60020（`not allow to access from your ip`）时，把错误里的 `from ip` 加到该自建应用下：
企业微信管理后台 → 应用管理 → 自建应用 → 应用详情 → 企业可信IP。注意：

- 2022-09-19 后新建的自建应用（已认证企业）配置可信 IP 前，需先配置「可信域名」或
  「接收消息服务器 URL」，且域名备案主体需与企业主体一致或有关联关系；
- 家庭宽带或代理出口 IP 可能变化，变化后需重新添加，建议使用固定出口 IP。

## 兼容性

- DSH：`>=0.2.0-rc.1`
- Node：`>=22.5`

## 仓库

- 源码入口：https://github.com/ityyq777/dsh-workbench
- 问题反馈：https://github.com/ityyq777/dsh-workbench/issues

## 许可

MIT
