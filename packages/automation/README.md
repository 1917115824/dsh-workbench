# dsh-workbench-automation

自动化兼容保留包：引擎自宿主 dsh-workbench-host 0.17.0 起已内化，本包既不提供独立能力也不插入任何插件行

## 安装

DSH 0.2.3 起可直接在「设置 → 插件 → 安装第三方插件」里粘贴下面的 npm 包名安装（已装的包也能在同一页选版本升级）；
没有该对话框的版本，用命令行等价写法：

```sh
dsh plugin --profile web add dsh-workbench-automation
```

宿主包名是 `dsh-workbench-host`：业务模块依赖它，先装宿主、或随业务模块一起装。
旧包名 `dsh-workbench` 是别人的插件（lee259 的右侧文件工作区），不是本项目的宿主，别按它安装。

安装或升级后按 DSH 提示重启/刷新。

引擎已在宿主里：装本包与不装行为一致，装后不会新增视图、表或 action，也不会替用户装宿主（宿主未装时先用同一个安装入口装 dsh-workbench-host）。想继续用插件自带的自动化页面，可以装 0.4.12（仍可从 npm 取到），它现在与宿主的 host.automation.* 共存；两套规则分别落在 host_automation_* 与插件自己的 automation_* 表里。

## 兼容性

- DSH：`>=0.2.0-rc.1`
- Node：`>=22.5`

## 仓库

- 源码入口：https://github.com/ityyq777/dsh-workbench
- 问题反馈：https://github.com/ityyq777/dsh-workbench/issues

## 许可

MIT
