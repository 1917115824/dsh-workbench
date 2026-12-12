/** 允许被 condition 引用的页面上下文键及其合法取值。 */
export const CONDITION_CONTEXT_KEYS = {
    "cloud.mode": ["none", "private", "shared"],
};
/** 条件键是否属于已登记的上下文键。 */
export function isConditionContextKey(key) {
    return Object.prototype.hasOwnProperty.call(CONDITION_CONTEXT_KEYS, key);
}
function fail(message) {
    throw new Error("配置条件非法：" + message);
}
/** 把声明上的 condition 统一成数组（单对象 = 一条，数组 = AND）。 */
export function conditionsOf(item) {
    const raw = item.condition;
    if (raw === undefined || raw === null)
        return [];
    return Array.isArray(raw) ? raw : [raw];
}
/** 某个声明项能否被设置成这个值（只做类型与范围判断，不求值）。 */
function acceptsValue(item, value) {
    if (Array.isArray(item.default) || item.valueType === "string[]") {
        if (!Array.isArray(value))
            return false;
        const options = new Set((item.options || []).map((option) => option.value));
        return value.every((entry) => typeof entry === "string" && (!options.size || options.has(entry)));
    }
    switch (item.valueType) {
        case "boolean":
            return typeof value === "boolean";
        case "number": {
            if (typeof value !== "number" || !Number.isFinite(value))
                return false;
            if (item.min !== undefined && value < item.min)
                return false;
            if (item.max !== undefined && value > item.max)
                return false;
            return true;
        }
        case "string": {
            if (typeof value !== "string")
                return false;
            if (item.options && item.options.length)
                return item.options.some((option) => option.value === value);
            return true;
        }
        default:
            return false;
    }
}
/**
 * 校验一组配置项的条件声明。
 * - 依赖键必须存在（同域项或已登记的上下文键）；
 * - 禁止自依赖；
 * - 依赖值必须落在目标键的合法取值里（数组逐项校验）；
 * - 同域依赖不允许成环。
 */
export function validateConfigConditions(domain, items) {
    const byKey = new Map();
    for (const item of items)
        byKey.set(item.key, item);
    for (const item of items) {
        const conditions = conditionsOf(item);
        for (const condition of conditions) {
            if (!condition || typeof condition !== "object")
                fail(domain + " / " + item.key + " 的 condition 必须是对象");
            const dep = String(condition.dependent_config_key ?? "").trim();
            if (!dep)
                fail(domain + " / " + item.key + " 缺少 dependent_config_key");
            if (condition.condition_value === undefined)
                fail(domain + " / " + item.key + " 缺少 condition_value");
            if (dep === item.key)
                fail(domain + " / " + item.key + " 不能依赖自己");
            const expected = Array.isArray(condition.condition_value) ? condition.condition_value : [condition.condition_value];
            if (!expected.length)
                fail(domain + " / " + item.key + " 的 condition_value 不能是空数组");
            if (isConditionContextKey(dep)) {
                const allowed = CONDITION_CONTEXT_KEYS[dep];
                for (const value of expected) {
                    if (!allowed.includes(value)) {
                        fail(domain + " / " + item.key + " 引用了上下文键 " + dep + " 的非法取值 " + JSON.stringify(value) + "（允许：" + allowed.join("/") + "）");
                    }
                }
                continue;
            }
            const target = byKey.get(dep);
            if (!target)
                fail(domain + " / " + item.key + " 依赖了未声明的配置项 " + dep);
            // 依赖值是数组（如 stats.sections）时，条件值写单个成员，表示「列表里包含它」。
            const targetIsList = target.valueType === "string[]";
            const optionValues = (target.options || []).map((option) => option.value);
            for (const value of expected) {
                if (targetIsList) {
                    if (typeof value !== "string" || (optionValues.length && !optionValues.includes(value))) {
                        fail(domain + " / " + item.key + " 的条件值 " + JSON.stringify(value) + " 不是 " + dep + " 的合法成员");
                    }
                }
                else if (!acceptsValue(target, value)) {
                    fail(domain + " / " + item.key + " 的条件值 " + JSON.stringify(value) + " 不是 " + dep + " 的合法取值");
                }
            }
        }
    }
    // 成环检测：只在同域配置项之间找，上下文键是渲染期常量，不参与。
    const visiting = new Set();
    const visited = new Set();
    const path = [];
    function walk(key) {
        if (visited.has(key))
            return;
        if (visiting.has(key)) {
            const loop = path.slice(path.indexOf(key)).concat(key).join(" → ");
            fail(domain + " 的条件依赖成环：" + loop);
        }
        const item = byKey.get(key);
        if (!item)
            return;
        visiting.add(key);
        path.push(key);
        for (const condition of conditionsOf(item)) {
            const dep = String(condition.dependent_config_key ?? "").trim();
            if (!isConditionContextKey(dep))
                walk(dep);
        }
        path.pop();
        visiting.delete(key);
        visited.add(key);
    }
    for (const item of items)
        walk(item.key);
}
