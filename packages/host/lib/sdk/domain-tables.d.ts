/**
 * 表声明契约：业务域在 DomainDef 里声明的表、列元信息与跨域共享表。
 * 从 index.ts 拆出来只为控制单文件行数，对外仍由 @wb/sdk 统一再导出。
 */
/**
 * 声明一张表里某一列的元信息。只影响宿主数据浏览页的展示与输出，
 * 不参与建表：列的真实结构仍以 PRAGMA table_info 为准。
 */
export interface DomainTableColumnDecl {
    /** 真实列名 */
    name: string;
    /** 中文展示名；缺省时直接用列名 */
    label?: string;
    /** 默认不在「行数据」页签显示（字段页签仍列出）；用于长文本、二进制一类 */
    hidden?: boolean;
    /** 输出层掩码：命中时值替换为 ***；宿主直读与透传插件结果都会再掩一次码 */
    mask?: boolean;
}
/** 表的数据性质：`persistent` 随备份与云同步，`ephemeral` 只在本机；未声明一律按临时处理。 */
export type DomainTablePersistence = "persistent" | "ephemeral";
/**
 * 声明一张可供宿主数据浏览页读取的表。
 * 字符串写法 `"tasks"` 等价 `{ name: "tasks" }`：只给名字即「未声明」，不进同步与备份。
 */
export interface DomainTableDecl {
    /** 真实表名（必须是本域建的表） */
    name: string;
    /** 数据性质：persistent=随备份/同步，ephemeral=仅本机。必填，缺省按未声明处理 */
    persistence: DomainTablePersistence;
    /** 备份 payload 承载本表行的键名：缺省=表名，`null`=内嵌在其它记录里、不可单表勾选。 */
    backupKey?: string | null;
    /** 中文展示名 */
    label?: string;
    /** 一句话说明，展示在表头下方 */
    desc?: string;
    /** 默认排序列；缺省用主键列 */
    sort?: string;
    /** 只读声明：本期宿主统一只读，声明出来是为了明确语义与文档 */
    readonly?: boolean;
    /** 列元信息（可选）；未声明的列按真实结构生成 */
    columns?: Array<string | DomainTableColumnDecl>;
}
/**
 * 跨域共享表声明：本域要读写别的域建的表（如 tag / tag_mapping）时显式登记，
 * 宿主 db 代理据此放行。字符串等价于只读；要写必须用 `{ name, access: "write" }`
 * 写明理由，否则会被当成越界（warn 留痕，enforce 抛 CROSS_DOMAIN_TABLE）。
 */
export interface DomainSharedTableDecl {
    /** 真实表名（通常是别的业务域建的表，如 tag / tag_mapping） */
    name: string;
    /** 访问级别：read=只读（缺省）；write=可读写。写别的域的表必须显式写 write */
    access?: "read" | "write";
    /** 为什么需要跨域访问（审计与盘点用，写清业务理由） */
    reason?: string;
}
/**
 * 校验 sharedTables 声明形状；返回中文错误描述，undefined 表示通过。
 * 宿主 db 代理按这里的声明放行，声明写错会在注册期就被 assertDomainDef 揪出来。
 */
export declare function validateSharedTables(value: unknown): string | undefined;
