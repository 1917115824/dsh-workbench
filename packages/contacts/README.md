# dsh-workbench-contacts

个人工作台联系人插件：本地联系人、分组、多值字段与 vCard 导入导出

## 安装

DSH 0.2.3 起可直接在「设置 → 插件 → 安装第三方插件」里粘贴下面的 npm 包名安装（已装的包也能在同一页选版本升级）；
没有该对话框的版本，用命令行等价写法：

```sh
dsh plugin --profile web add dsh-workbench-contacts
```

宿主包名是 `dsh-workbench-host`：业务模块依赖它，先装宿主、或随业务模块一起装。
旧包名 `dsh-workbench` 是别人的插件（lee259 的右侧文件工作区），不是本项目的宿主，别按它安装。

安装或升级后按 DSH 提示重启/刷新。

联系人与分组关系随宿主备份、云同步在多台设备间收敛；vCard 导入导出按文件和文本处理，不上传。

## 兼容性

- DSH：`>=0.2.0-rc.1`
- Node：`>=22.5`

## 仓库

- 源码入口：https://github.com/ityyq777/dsh-workbench
- 问题反馈：https://github.com/ityyq777/dsh-workbench/issues

## 许可

MIT
