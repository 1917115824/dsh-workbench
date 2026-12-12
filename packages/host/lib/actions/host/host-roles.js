const ROLE_FIELDS = ["name", "description", "instructions", "actions"];
/** 会话标识必须显式传：agent 侧工具不会自动注入当前会话，只能自己从提示词里取。 */
function sessionIdOf(args) {
    if (typeof args?.sessionId !== "string" || !args.sessionId.trim()) {
        throw new Error("需要 sessionId：界面传当前会话，agent 取提示词里的「当前会话」");
    }
    return args.sessionId;
}
/** 角色 id 必须显式传：写操作不允许凭名称猜，避免误改同名角色。 */
function roleIdOf(args) {
    const id = typeof args?.id === "string" ? args.id.trim() : "";
    if (!id)
        throw new Error("需要角色 id（先用 roles.list 查看可用角色）");
    return id;
}
function sourceLabel(role) {
    if (role.source === "user")
        return "自建";
    return role.domain === "wb-shell" ? "宿主内置" : role.domain;
}
function roleLine(role) {
    return "- " + role.id + "  " + role.name + "（" + sourceLabel(role) + "，v" + role.version + "）" +
        (role.description ? "：" + role.description : "");
}
/** 目录筛选：支持完整域 id（wb-addon-tasks）、宿主 wb-shell 与短名（tasks / shell）。 */
function domainMatches(role, domain) {
    if (!domain)
        return true;
    if (role.domain === domain)
        return true;
    if (domain === "shell" || domain === "wb-shell")
        return role.domain === "wb-shell";
    return role.domain === "wb-addon-" + domain;
}
function entryOf(roles, id) {
    const found = roles.catalog.list().find((role) => role.id === id);
    if (!found)
        throw new Error("没有该角色：" + id + "（先用 roles.list 查看可用角色）");
    return found;
}
/** 只挑出目录写操作认识的字段，其余键不往 mutate 里带（mutate 对未知字段会直接报错）。 */
function roleFields(args) {
    const picked = {};
    for (const key of ROLE_FIELDS) {
        if (Object.hasOwn(args, key) && args[key] !== undefined)
            picked[key] = args[key];
    }
    return picked;
}
export function createHostRoleActions(sessionRoles) {
    const actions = new Map();
    actions.set("roles.list", {
        description: "列出角色目录：插件角色 → 宿主内置角色 → 自建角色依次返回，每项带 id、name、description、domain、source、version、actions 与 instructions。" +
            "只读；可按域或来源筛选，拿到 id 后再用 roles.get / roles.setSessionRole。",
        input: {
            type: "object",
            properties: {
                domain: { type: "string", description: "只看某个域的角色：完整插件 id（如 wb-addon-tasks）、短名（tasks）、宿主 wb-shell（或 shell）与 user" },
                source: { type: "string", enum: ["plugin", "user"], description: "只看插件声明（含宿主内置）或用户自建的角色" },
            },
            required: [],
            additionalProperties: false,
        },
        examples: [{}, { domain: "wb-shell" }, { source: "user" }],
        origins: ["ui", "plugin", "agent"],
        execute: (args) => {
            const domain = typeof args?.domain === "string" ? args.domain.trim() : "";
            const source = args?.source;
            if (source !== undefined && source !== "plugin" && source !== "user")
                throw new Error("source 只能是 plugin 或 user");
            const all = sessionRoles.catalog.list();
            const roles = all.filter((role) => domainMatches(role, domain) && (!source || role.source === source));
            return {
                total: roles.length,
                counts: {
                    plugin: roles.filter((role) => role.source === "plugin").length,
                    user: roles.filter((role) => role.source === "user").length,
                },
                roles,
            };
        },
        render: (result) => {
            if (!result.roles.length)
                return "没有符合条件的角色";
            const head = "角色 " + result.total + " 个（插件 " + result.counts.plugin + " / 自建 " + result.counts.user + "）";
            return head + "\n" + result.roles.map(roleLine).join("\n");
        },
    });
    actions.set("roles.get", {
        description: "按 id 查看一个角色的完整定义（含 instructions 与 actions 参考清单）；插件与宿主内置角色只读，可 roles.copy 之后编辑。",
        input: {
            type: "object",
            properties: { id: { type: "string", description: "角色 id，形如 wb-shell/task-publisher、wb-addon-tasks/executor 或 user:<uuid>" } },
            required: ["id"],
            additionalProperties: false,
        },
        examples: [{ id: "wb-shell/task-publisher" }],
        origins: ["ui", "plugin", "agent"],
        execute: (args) => entryOf(sessionRoles, roleIdOf(args)),
        render: (role) => [
            role.name + "（" + role.id + "）",
            "来源：" + sourceLabel(role) + " · 版本：" + role.version,
            role.description ? "描述：" + role.description : "",
            "动作参考：" + (Array.isArray(role.actions) && role.actions.length ? role.actions.join("、") : "无"),
            "指令：\n" + String(role.instructions || "（空）"),
        ].filter(Boolean).join("\n"),
    });
    actions.set("roles.sessionRole", {
        description: "读某个会话当前选中的工作台角色：返回 roleId / version / unavailable 与全部可选角色摘要。" +
            "会话未选择时 roleId 为 null；unavailable=true 表示角色已被卸载或版本已变，需要重新选择。",
        input: {
            type: "object",
            properties: { sessionId: { type: "string", description: "会话标识；界面传当前会话，agent 取提示词里的「当前会话」" } },
            required: ["sessionId"],
            additionalProperties: false,
        },
        examples: [{ sessionId: "main" }],
        origins: ["ui", "plugin", "agent"],
        execute: (args) => sessionRoles.info(sessionIdOf(args)),
        render: (result) => {
            const chosen = result.roleId
                ? (result.roles.find((role) => role.id === result.roleId) || { name: result.roleId })
                : null;
            const head = "会话 " + result.sessionId + "：" + (chosen ? "角色 " + chosen.name + "（" + result.roleId + "）" : "未选择角色");
            return head + (result.unavailable ? "\n⚠ 该角色已失效（插件卸载或版本变更），请重新选择" : "");
        },
    });
    actions.set("roles.setSessionRole", {
        description: "设置某个会话的工作台角色（roleId 传角色 id；传 null 表示清空）。与输入区的角色选择器写同一行 session_role，写完全量生效，不需要重启。" +
            "agent 只在用户明确要求切换角色时调用，不要自行改角色。",
        input: {
            type: "object",
            properties: {
                sessionId: { type: "string", description: "会话标识；界面传当前会话，agent 取提示词里的「当前会话」" },
                roleId: { type: ["string", "null"], description: "角色 id；null 表示清空选择。id 以 roles.list 的结果为准，传不存在的角色会报「角色不可用，请重新选择」" },
            },
            required: ["sessionId", "roleId"],
            additionalProperties: false,
        },
        examples: [{ sessionId: "main", roleId: "wb-shell/task-publisher" }, { sessionId: "main", roleId: null }],
        origins: ["ui", "agent"],
        execute: (args) => {
            if (!Object.hasOwn(args, "roleId"))
                throw new Error("需要 roleId（清空角色传 null）");
            const roleId = args.roleId === null ? null : args.roleId;
            if (roleId !== null && typeof roleId !== "string")
                throw new Error("roleId 只能是角色 id 字符串或 null");
            return sessionRoles.patch(sessionIdOf(args), { roleId });
        },
        render: (result) => {
            if (!result.roleId)
                return "已清空会话 " + result.sessionId + " 的工作台角色";
            const role = result.roles.find((item) => item.id === result.roleId);
            return "已把会话 " + result.sessionId + " 的角色设为 " + (role ? role.name : result.roleId) + "（" + result.roleId + "）";
        },
    });
    actions.set("roles.create", {
        description: "新建自建角色（id 由宿主生成 user:<uuid>，版本同样由宿主生成）。actions 只是给界面检索与展示的参考清单，不参与准入。界面、插件与 agent 均可调用；agent 写入同样计入审计。",
        input: {
            type: "object",
            properties: {
                name: { type: "string", description: "角色名称，必填" },
                description: { type: "string", description: "一句话职责说明，展示在角色目录" },
                instructions: { type: "string", description: "注入系统提示词的角色指令（markdown），决定模型读到哪套规则" },
                actions: { type: "array", items: { type: "string" }, description: "动作参考清单，如 [\"tasks.list\", \"tasks.create\"]；只作展示与检索" },
            },
            required: ["name"],
            additionalProperties: false,
        },
        examples: [{ name: "周报整理员", description: "汇总本周任务并生成周报", instructions: "只做只读汇总，不创建任务。" }],
        origins: ["ui", "plugin", "agent"],
        execute: (args) => {
            if (!Object.hasOwn(args, "name"))
                throw new Error("需要角色名称 name");
            const result = sessionRoles.catalog.mutate({ op: "create", ...roleFields(args) });
            return { role: result.role, total: result.roles.length };
        },
        render: (result) => "已新建角色 " + result.role.name + "（" + result.role.id + "，v" + result.role.version + "），目录现有 " + result.total + " 个",
    });
    actions.set("roles.copy", {
        description: "复制一个角色（插件角色、宿主内置角色、自建角色都可以），复制结果是有独立 id 的自建角色，名称自动加「（副本）」，新版本号由宿主生成。界面、插件与 agent 均可调用；agent 写入同样计入审计。",
        input: {
            type: "object",
            properties: { id: { type: "string", description: "被复制的角色 id" } },
            required: ["id"],
            additionalProperties: false,
        },
        examples: [{ id: "wb-shell/task-publisher" }],
        origins: ["ui", "plugin", "agent"],
        execute: (args) => {
            const result = sessionRoles.catalog.mutate({ op: "copy", id: roleIdOf(args) });
            return { role: result.role, total: result.roles.length };
        },
        render: (result) => "已复制为 " + result.role.name + "（" + result.role.id + "），可再用 roles.update 修改",
    });
    actions.set("roles.update", {
        description: "修改自建角色的字段（name / description / instructions / actions 至少给一个）；插件角色与宿主内置角色只读，改它们会报「内置角色只读，可以复制后编辑」。保存即生成新版本号。界面、插件与 agent 均可调用；agent 写入同样计入审计。",
        input: {
            type: "object",
            properties: {
                id: { type: "string", description: "自建角色 id，必须以 user: 开头" },
                name: { type: "string", description: "新的角色名称" },
                description: { type: "string", description: "新的职责说明" },
                instructions: { type: "string", description: "新的角色指令" },
                actions: { type: "array", items: { type: "string" }, description: "新的动作参考清单" },
            },
            required: ["id"],
            additionalProperties: false,
        },
        examples: [{ id: "user:<uuid>", instructions: "只做只读汇总，不创建任务。" }],
        origins: ["ui", "plugin", "agent"],
        execute: (args) => {
            const body = { op: "update", id: roleIdOf(args), ...roleFields(args) };
            if (Object.keys(body).length === 2)
                throw new Error("需要至少一个要修改的字段：" + ROLE_FIELDS.join(" / "));
            const result = sessionRoles.catalog.mutate(body);
            return { role: result.role, total: result.roles.length };
        },
        render: (result) => "已保存角色 " + result.role.name + "（" + result.role.id + "，v" + result.role.version + "）",
    });
    actions.set("roles.delete", {
        description: "删除自建角色；插件角色与宿主内置角色不可删除，会报「内置角色只读，可以复制后编辑」。仍在使用该角色的会话会变成 unavailable，需要重新选择。界面、插件与 agent 均可调用；agent 写入同样计入审计。",
        input: {
            type: "object",
            properties: { id: { type: "string", description: "要删除的自建角色 id，必须以 user: 开头" } },
            required: ["id"],
            additionalProperties: false,
        },
        examples: [{ id: "user:<uuid>" }],
        origins: ["ui", "plugin", "agent"],
        execute: (args) => {
            const id = roleIdOf(args);
            const result = sessionRoles.catalog.mutate({ op: "delete", id });
            return { deleted: id, total: result.roles.length };
        },
        render: (result) => "已删除角色 " + result.deleted + "，目录现有 " + result.total + " 个",
    });
    return actions;
}
