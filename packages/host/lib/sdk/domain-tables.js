/**
 * 表声明契约：业务域在 DomainDef 里声明的表、列元信息与跨域共享表。
 * 从 index.ts 拆出来只为控制单文件行数，对外仍由 @wb/sdk 统一再导出。
 */
/**
 * 校验 sharedTables 声明形状；返回中文错误描述，undefined 表示通过。
 * 宿主 db 代理按这里的声明放行，声明写错会在注册期就被 assertDomainDef 揪出来。
 */
export function validateSharedTables(value) {
    if (value === undefined)
        return undefined;
    if (!Array.isArray(value))
        return "sharedTables 必须是数组";
    const bad = value.some((t) => {
        if (typeof t === "string")
            return !t.trim();
        if (!t || typeof t.name !== "string" || !t.name.trim())
            return true;
        return t.access !== undefined && t.access !== "read" && t.access !== "write";
    });
    return bad ? "sharedTables 每项须是表名或 { name, access?: read|write, reason? }" : undefined;
}
