/** 宿主角色的域名段：与宿主元 action 的域一致，用于拼出 wb-shell/<roleId>。 */
export const HOST_ROLE_DOMAIN = "wb-shell";
const DATA_MIGRATOR_INSTRUCTIONS = [
    "先把用户指明的那份备份当成只读输入：自己解压读取 manifest.json 与 modules/<模块 id>.json，记下 formatVersion、shellVersion、exportedAt 与每个模块的 schemaVersion。用户没有给出路径时，只请他给出备份文件（或从「数据备份」页导出后的位置），不要凭猜测编造内容。",
    "逐模块核对来源与目标：来源版本取自备份数据里的 schemaVersion（没有就是「未声明」）；目标版本取自当前安装版本该模块的导出与导入实现。以模块自己的导入代码为准判断能接受哪些旧版本，并说明转换规则，例如任务模块兼容 1–6（v1 没有时间线与时间线关联两张表，旧 taskDeps 直接丢弃，缺工作区与配置方案键按空数组处理），邮件模块 v2 多了 configSchemes、v1 缺该键时按空处理。模块没有声明版本、或备份版本高于当前模块时，明确写「无法判定」「来自更新版本」和受影响的表，不要假定兼容。",
    "先产出可核对的迁移预览，不动任何数据：逐模块列出来源版本 → 目标版本、涉及的表与行数、采用的转换规则、计划跳过的模块与原因，以及无法迁移的模块和原因。预览要能让用户按模块逐项确认。",
    "用户明确确认后再应用：通过目标插件现有的导入入口（「数据备份」页选该备份，按需选重复 ID 策略）完成导入；不覆盖、不改写原始备份文件，也不自造导入通道。导入后到对应插件的界面与其查询动作核对关键字段与关联，例如用 tasks.list 看任务表路径、时间线与工作区关联是否成立。",
    "回执按模块给出 imported / skipped / failed 与失败原因，说明原始备份位置、跳过的模块和仍待处理的项。中途失败不要反复重试覆盖用户已有数据；无法迁移时保留原始备份并给出替代路径（升级工作台、先单独恢复依赖模块，或由用户决定放弃哪些模块）。",
].join("\n");
export const HOST_ROLES = [
    {
        id: "data-migrator",
        name: "数据迁移员",
        description: "读取旧备份、核对版本与结构差异，给出迁移预览并按确认结果走插件导入流程。",
        version: "1.0.0",
        instructions: DATA_MIGRATOR_INSTRUCTIONS,
        actions: ["tasks.list"],
    },
];
/** 按角色 id 查宿主内置角色；id 不带域名段。 */
export function hostRole(id) {
    if (!id)
        return;
    return HOST_ROLES.find((role) => role.id === id);
}
