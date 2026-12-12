/** 业务域提供的会话角色。宿主从注册来源派生完整角色标识。 */
export interface DomainRoleDef {
    /** 域内唯一的小写标识。 */
    id: string;
    name: string;
    description: string;
    /** 角色规则版本，供宿主标记当前会话的选择。 */
    version: string;
    /** 仅当用户选择此角色时，宿主才向模型提供这些业务规则。 */
    instructions: string;
    /**
     * 本角色**参考**用的工作台动作名，只供角色管理页展示与按动作名检索。
     * 它不构成权限：选了角色也能调任意 action，真正约束该做什么的是 instructions。
     * 省略即空数组，插件可以只为角色写指令。
     */
    actions?: string[];
}
/** 校验 JavaScript 插件的角色声明，复制已识别字段以隔离注册后的改动。 */
export declare function parseDomainRoles(domainId: string, value: unknown): DomainRoleDef[];
