# dsh-workbench-bookmarks

个人工作台书签管理器：书签名称、地址与图标的增删改查、搜索、首次示例数据、备份与云同步

## 安装

DSH 0.2.3 起可直接在「设置 → 插件 → 安装第三方插件」里粘贴下面的 npm 包名安装（已装的包也能在同一页选版本升级）；
没有该对话框的版本，用命令行等价写法：

```sh
dsh plugin --profile web add dsh-workbench-bookmarks
```

宿主包名是 `dsh-workbench-host`：业务模块依赖它，先装宿主、或随业务模块一起装。
旧包名 `dsh-workbench` 是别人的插件（lee259 的右侧文件工作区），不是本项目的宿主，别按它安装。

安装或升级后按 DSH 提示重启/刷新。

书签名称、地址与图标均可新增、编辑、删除和搜索。首次创建书签表时会写入两条示例书签：
`Skills管理平台`（https://skillhub.cn/skills/）与 `MCP管理`（https://github.com/1917115824/mcphub）。
书签地址仅支持 http/https；图标可以是表情、短文本或 http(s) 图片地址。
书签随宿主备份导出/导入，并在登录云端后随云同步在多台设备间收敛。

## 兼容性

- DSH：`>=0.2.0-rc.1`
- Node：`>=22.5`

## 仓库

- 源码入口：https://github.com/ityyq777/dsh-workbench
- 问题反馈：https://github.com/ityyq777/dsh-workbench/issues

## 许可

MIT
