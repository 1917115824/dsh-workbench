import { randomUUID } from "node:crypto";
import { parseDomainRoles } from "../sdk/index.js";
import { HOST_ROLE_DOMAIN, HOST_ROLES } from "./host-roles.js";
import { ensureRolesSyncTable, mirrorRole } from "../infra/roles/sync.js";
const fields = ["name", "description", "instructions", "actions"];
// 冒号不属于合法业务域标识，用户角色与任何插件角色均不会重名。
const prefix = "user:";
export function createRoleCatalog(db, domains, emit, now = Date.now) {
    // 写入要同步镜像；宿主启动时也会建，这里再保证一次，独立建库的测试/工具不会缺表。
    ensureRolesSyncTable(db);
    const query = db.prepare("SELECT id, version, definition FROM user_role WHERE id=?");
    // 宿主自己声明的内置角色：在目录里与插件角色同形（域记 wb-shell），只是不来自任何业务域注册。
    const builtinIds = new Map(HOST_ROLES.map(role => [HOST_ROLE_DOMAIN + "/" + role.id, role]));
    function fromRow(row) {
        return { ...JSON.parse(String(row.definition)), id: String(row.id), version: String(row.version), domain: "user", source: "user" };
    }
    function resolve(id) {
        if (!id)
            return;
        if (id.startsWith(prefix)) {
            const row = query.get(id);
            return row && fromRow(row);
        }
        const builtin = builtinIds.get(id);
        if (builtin)
            return builtin;
        const [domainId, localId] = id.split("/");
        const domain = domains.get(domainId);
        if (domain?.error !== null)
            return;
        return domain.def.roles?.find(role => role.id === localId && domainId + "/" + role.id === id);
    }
    function list() {
        const plugins = [...domains.values()].filter(rec => rec.error === null).flatMap(rec => (rec.def.roles ?? []).map(role => ({ ...role, actions: [...(role.actions ?? [])], id: rec.def.id + "/" + role.id, domain: rec.def.id, source: "plugin" })));
        // 宿主内置角色排在插件角色之后、用户角色之前，来源与插件角色一致（都由宿主/插件声明、只读）。
        const builtin = HOST_ROLES.map(role => ({ ...role, actions: [...(role.actions ?? [])], id: HOST_ROLE_DOMAIN + "/" + role.id, domain: HOST_ROLE_DOMAIN, source: "plugin" }));
        return plugins.concat(builtin, db.prepare("SELECT id, version, definition FROM user_role ORDER BY rowid").all().map(fromRow));
    }
    function mutate(input) {
        if (!input || typeof input !== "object" || Array.isArray(input))
            throw new Error("需要角色管理操作");
        const body = input;
        const op = body.op;
        if (op !== "create" && op !== "copy" && op !== "update" && op !== "delete")
            throw new Error("无法识别的角色管理操作");
        const allowed = ["op", ...(op === "create" ? [] : ["id"]), ...(op === "delete" ? [] : fields)];
        if (Object.keys(body).some(key => !allowed.includes(key)))
            throw new Error("角色管理请求包含不支持的字段");
        const id = typeof body.id === "string" ? body.id : "";
        const original = resolve(id);
        if (op !== "create" && !original)
            throw new Error("角色不存在");
        if ((op === "update" || op === "delete") && !id.startsWith(prefix)) {
            throw new Error("内置角色只读，可以复制后编辑");
        }
        let role;
        if (op === "delete") {
            db.prepare("DELETE FROM user_role WHERE id=?").run(id);
            // 同步载体要留墓碑，其他设备才会跟着删掉；时间戳取本机时钟。
            mirrorRole(db, { id, deleted: true, at: now() });
        }
        else {
            if (op === "update" && !fields.some(key => Object.hasOwn(body, key)))
                throw new Error("未提供要修改的角色字段");
            const defaults = original ? { ...original, name: op === "copy" ? original.name + "（副本）" : original.name } : { actions: [] };
            const version = randomUUID();
            const [definition] = parseDomainRoles("user", [{ ...defaults, ...body, id: "custom", version }]);
            const { name, description, instructions, actions } = definition;
            const content = { name, description, instructions, actions };
            const key = op === "update" ? id : prefix + randomUUID();
            const definitionJson = JSON.stringify(content);
            if (op === "update")
                db.prepare("UPDATE user_role SET version=?,definition=? WHERE id=?").run(version, definitionJson, key);
            else
                db.prepare("INSERT INTO user_role(id,version,definition) VALUES(?,?,?)").run(key, version, definitionJson);
            // 业务表没有时间戳，同步载体在这里跟着写一行（时间取本机时钟）。
            mirrorRole(db, { id: key, version, definition: definitionJson, at: now() });
            role = { ...content, id: key, version, domain: "user", source: "user" };
        }
        emit("role-catalog", { op, id: role?.id ?? id });
        return { ...(role ? { role } : {}), roles: list() };
    }
    return { list, resolve, mutate, isUser: (id) => !!id?.startsWith(prefix) };
}
