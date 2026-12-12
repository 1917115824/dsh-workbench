/**
 * action 入参的运行时校验：把声明在 action.input 上的 JSON Schema 子集真正执行起来。
 *
 * 为什么放在宿主而不是各插件：schema 是契约，契约必须由分发器统一执行；
 * 插件各自手写校验的时代，声明与真实入参可以长期不一致而无人发现。
 *
 * 只实现 v1 需要的子集（不追求完整 JSON Schema）：
 *   type / anyOf / oneOf / enum / const / items / properties / required /
 *   additionalProperties / minimum / maximum / minLength / pattern
 * 不引入第三方依赖：仓库里没有 ajv，也不希望为了参数校验增加运行时包。
 *
 * 过渡策略：默认 warn-only，只在审计里留痕不拦截（历史上很多调用比较宽松）；
 * 环境变量 WB_ACTION_VALIDATE=enforce 时改为硬失败，错误码 INVALID_ARGS。
 */
export const INVALID_ARGS = "INVALID_ARGS";
/** 校验模式：默认告警；`WB_ACTION_VALIDATE=enforce` 转硬失败。 */
export function validationMode() {
    return process.env.WB_ACTION_VALIDATE === "enforce" ? "enforce" : "warn";
}
function typeName(value) {
    if (value === null)
        return "null";
    if (Array.isArray(value))
        return "array";
    if (typeof value === "number" && Number.isInteger(value))
        return "integer";
    return typeof value;
}
function matchesType(value, type) {
    switch (type) {
        case "string":
            return typeof value === "string";
        case "number":
            return typeof value === "number" && Number.isFinite(value);
        case "integer":
            return typeof value === "number" && Number.isInteger(value);
        case "boolean":
            return typeof value === "boolean";
        case "array":
            return Array.isArray(value);
        case "object":
            return value !== null && typeof value === "object" && !Array.isArray(value);
        case "null":
            return value === null;
        default:
            // 未知类型名不当作错误：子集之外的关键字交给插件自己的校验。
            return true;
    }
}
function deepEqual(a, b) {
    if (a === b)
        return true;
    if (typeof a !== typeof b)
        return false;
    if (a === null || b === null)
        return false;
    if (Array.isArray(a) && Array.isArray(b)) {
        return a.length === b.length && a.every((item, i) => deepEqual(item, b[i]));
    }
    if (typeof a === "object" && typeof b === "object") {
        const ka = Object.keys(a);
        const kb = Object.keys(b);
        return ka.length === kb.length && ka.every((k) => deepEqual(a[k], b[k]));
    }
    return false;
}
function check(schema, value, path, issues) {
    if (!schema || typeof schema !== "object")
        return;
    // anyOf：任一分支通过即可；oneOf：必须且只能通过一个分支。
    if (Array.isArray(schema.anyOf)) {
        const ok = schema.anyOf.some((branch) => {
            const sub = [];
            check(branch, value, path, sub);
            return sub.length === 0;
        });
        if (!ok) {
            issues.push({ path, message: "matched none of anyOf" });
            return;
        }
    }
    if (Array.isArray(schema.oneOf)) {
        const matched = schema.oneOf.filter((branch) => {
            const sub = [];
            check(branch, value, path, sub);
            return sub.length === 0;
        }).length;
        if (matched !== 1) {
            issues.push({ path, message: `matched ${matched} of oneOf (expected exactly 1)` });
            return;
        }
    }
    if (schema.type !== undefined) {
        const types = Array.isArray(schema.type) ? schema.type : [schema.type];
        if (!types.some((t) => matchesType(value, t))) {
            issues.push({ path, message: `expected ${types.join(" | ")}, got ${typeName(value)}` });
            return;
        }
    }
    if (schema.const !== undefined && !deepEqual(schema.const, value)) {
        issues.push({ path, message: `expected const ${JSON.stringify(schema.const)}` });
        return;
    }
    if (Array.isArray(schema.enum) && !schema.enum.some((item) => deepEqual(item, value))) {
        issues.push({ path, message: `expected one of ${JSON.stringify(schema.enum)}` });
        return;
    }
    if (typeof value === "string") {
        if (typeof schema.minLength === "number" && value.length < schema.minLength) {
            issues.push({ path, message: `expected length >= ${schema.minLength}` });
        }
        if (typeof schema.pattern === "string") {
            let re = null;
            try {
                re = new RegExp(schema.pattern);
            }
            catch {
                re = null; // 非法正则不参与校验，避免把声明错误算到调用方头上
            }
            if (re && !re.test(value))
                issues.push({ path, message: `expected to match ${schema.pattern}` });
        }
    }
    if (typeof value === "number") {
        if (typeof schema.minimum === "number" && value < schema.minimum) {
            issues.push({ path, message: `expected >= ${schema.minimum}, got ${value}` });
        }
        if (typeof schema.maximum === "number" && value > schema.maximum) {
            issues.push({ path, message: `expected <= ${schema.maximum}, got ${value}` });
        }
    }
    if (Array.isArray(value) && schema.items) {
        value.forEach((item, index) => check(schema.items, item, `${path}[${index}]`, issues));
    }
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
        const record = value;
        const props = schema.properties && typeof schema.properties === "object" ? schema.properties : null;
        if (props) {
            for (const key of Object.keys(props)) {
                if (Object.prototype.hasOwnProperty.call(record, key)) {
                    check(props[key], record[key], `${path}.${key}`, issues);
                }
            }
        }
        if (Array.isArray(schema.required)) {
            for (const key of schema.required) {
                if (!Object.prototype.hasOwnProperty.call(record, key) || record[key] === undefined) {
                    issues.push({ path: `${path}.${key}`, message: "required" });
                }
            }
        }
        // additionalProperties 写成 schema 时，未声明的键仍按该 schema 校验。
        if (schema.additionalProperties && typeof schema.additionalProperties === "object") {
            for (const key of Object.keys(record)) {
                if (props && Object.prototype.hasOwnProperty.call(props, key))
                    continue;
                check(schema.additionalProperties, record[key], `${path}.${key}`, issues);
            }
        }
        if (schema.additionalProperties === false && props) {
            for (const key of Object.keys(record)) {
                if (!Object.prototype.hasOwnProperty.call(props, key)) {
                    issues.push({ path: `${path}.${key}`, message: "unexpected property" });
                }
            }
        }
    }
}
/** 校验入参：返回全部失败项（空数组表示通过）。schema 缺失时一律通过。 */
export function validateArgs(schema, args, action) {
    if (!schema || typeof schema !== "object")
        return [];
    const issues = [];
    check(schema, args ?? {}, "args", issues);
    return issues;
}
/** 拼一条可读错误：只列前 3 项，避免把 39 个字段的差异全砸给用户。 */
export function formatIssues(action, issues) {
    const shown = issues.slice(0, 3).map((issue) => `${issue.path}: ${issue.message}`);
    const more = issues.length > 3 ? `（另有 ${issues.length - 3} 处）` : "";
    return `${action} 入参不合法 → ${shown.join("；")}${more}`;
}
