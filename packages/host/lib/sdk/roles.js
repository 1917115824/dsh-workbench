const ROLE_ID = /^[a-z][a-z0-9_-]*$/;
const ACTION_NAME = /^[a-z][a-z0-9_-]*(?:\.[a-z][a-z0-9_-]*)+$/i;
/** 校验 JavaScript 插件的角色声明，复制已识别字段以隔离注册后的改动。 */
export function parseDomainRoles(domainId, value) {
    if (value === undefined)
        return [];
    if (!Array.isArray(value))
        throw new Error(domainId + ".roles 必须是数组");
    const ids = new Set();
    return Array.from(value, (role, index) => {
        const path = domainId + ".roles[" + index + "]";
        if (!role || typeof role !== "object" || Array.isArray(role))
            throw new Error(path + " 必须是对象");
        function text(key) {
            const raw = role[key];
            if (typeof raw !== "string" || !raw.trim())
                throw new Error(path + "." + key + " 必须是非空字符串");
            return raw.trim();
        }
        const id = text("id");
        if (!ROLE_ID.test(id))
            throw new Error(path + ".id 必须是域内小写标识，且以字母开头");
        if (ids.has(id))
            throw new Error(path + ".id 重复：" + id);
        ids.add(id);
        // actions 可选：只为展示与检索保留，缺省按空数组处理，不阻止注册。
        if (role.actions !== undefined && !Array.isArray(role.actions))
            throw new Error(path + ".actions 必须是数组");
        const actions = Array.from(role.actions ?? [], (action) => {
            if (typeof action !== "string" || !ACTION_NAME.test(action) || action.trim() !== action) {
                throw new Error(path + ".actions 需要完整的动作名，如 tasks.list");
            }
            return action;
        });
        return { id, name: text("name"), description: text("description"), version: text("version"), instructions: text("instructions"), actions: [...new Set(actions)] };
    });
}
