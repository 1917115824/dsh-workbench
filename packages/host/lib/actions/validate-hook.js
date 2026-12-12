import { INVALID_ARGS, formatIssues, validateArgs, validationMode } from "./validate-args.js";
export function createArgsValidator(deps) {
    const { findActionDef, record } = deps;
    /** 校验通过即返回；失败时按模式硬抛或告警 + 审计。 */
    return function assertArgsValid(action, args, origin) {
        const found = findActionDef(action);
        if (!found)
            return;
        const issues = validateArgs(found.def.input, args, action);
        if (!issues.length)
            return;
        const message = formatIssues(action, issues);
        if (validationMode() === "enforce") {
            const error = new Error(message);
            error.code = INVALID_ARGS;
            throw error;
        }
        // 告警模式：留一条审计（force 保证只读 action 也能查到），不打断业务调用。
        console.warn("[workbench] 入参校验告警", message);
        record({
            action,
            domain: found.domainId,
            actor: origin,
            ok: false,
            error: "【入参告警，未拦截】" + message,
            args,
            durationMs: 0,
            force: true,
        });
    };
}
