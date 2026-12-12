/**
 * 本机 meta 表：宿主与插件唯一的「重启不丢」键值记忆层。
 *
 * 表结构（见 schema.ts）：meta(domain, key, v)，主键 (domain, key)。
 *
 * 三条硬规则：
 * 1. domain 用**完整插件包名**（DomainDef.id，如 wb-addon-tasks），宿主自身统一用 wb-shell；
 *    历史短名（tasks / mail 等）在迁移时原样保留，不做重命名，避免指针失效。
 * 2. 插件**不许直连这张表**：内部只经宿主注入的 `api.meta` 句柄（domain 由宿主固化，调用方传不进来），
 *    外部（界面 / agent / 其它插件）只经 `wb.metaDataGet` / `wb.metaDataSet` 两个 action。
 *    两条路径共用本模块的实现，SQL 只出现在这里。
 * 3. meta 不进云同步、不进备份包：这里存的是「按设备成立」的信息（例如当前激活的配置方案），
 *    换机不该把别人设备上的选择顶掉，详见 config-host-domain.ts 的注释。
 */
import type { DatabaseSync } from "node:sqlite";
export declare const META_TABLE = "meta";
/** 宿主自身在 meta 里的 domain。 */
export declare const HOST_META_DOMAIN = "wb-shell";
/** 任务插件在 meta 里的 domain（历史 key 的归属方）。 */
export declare const TASKS_META_DOMAIN = "wb-addon-tasks";
/**
 * 「当前激活的配置方案」在 meta 里的 key。
 *
 * 归属由 domain 表达（配置方案属于哪个域就存在那个域下），所以 key 不再重复域 id，
 * 历史布局 `configScheme.<域>.active` 在迁移时归一成这一条。
 */
export declare const CONFIG_POINTER_KEY = "configScheme.active";
export interface MetaEntry {
    domain: string;
    key: string;
    v: string;
}
/** 一条待写入的键值；value 为 null 表示删除该键。 */
export interface MetaWrite {
    key: string;
    value: string | null;
}
/** domain 必须是完整包名或宿主自身的 wb-shell：只挡控制字符与超长，不猜业务语义。 */
export declare function assertMetaDomain(domain: unknown): string;
/** key 只挡控制字符与超长；允许点号与冒号，历史 key 原样可用。 */
export declare function assertMetaKey(key: unknown): string;
/** 值统一转成字符串并限长：JSON、数字、布尔都由调用方自己序列化。 */
export declare function assertMetaValue(value: unknown): string;
/** 读一个键；不存在返回 null。 */
export declare function metaGet(db: DatabaseSync | any, domain: string, key: string): string | null;
/** 批量读：缺失的键在返回对象里是 null（不是缺键），调用方不必自己补。 */
export declare function metaGetMany(db: DatabaseSync | any, domain: string, keys: string[]): Record<string, string | null>;
/** 列一个域的全部键值；给了 prefix 只列该前缀。按 key 升序，便于界面与日志稳定。 */
export declare function metaList(db: DatabaseSync | any, domain: string, prefix?: string): MetaEntry[];
/** 写一个键（upsert）。 */
export declare function metaSet(db: DatabaseSync | any, domain: string, key: string, value: string): void;
/** 删一个键；原本不存在返回 false。 */
export declare function metaDelete(db: DatabaseSync | any, domain: string, key: string): boolean;
/** 批量写（单条也走这里）：整批在一个事务里，任一条非法就整批不落库。返回实际写入/删除条数。 */
export declare function metaSetMany(db: DatabaseSync | any, domain: string, writes: MetaWrite[]): number;
/** 清空某个域的全部键（插件卸载时按域清理，避免残留）。返回删除条数。 */
export declare function metaClearDomain(db: DatabaseSync | any, domain: string): number;
/** 已有哪些 domain（按字典序）：给界面与日志用，不暴露值。 */
export declare function metaDomains(db: DatabaseSync | any): Array<{
    domain: string;
    count: number;
}>;
/**
 * 插件侧句柄：domain 由宿主固化，调用方没有任何入口改它，跨域在结构上就不可能。
 * 与 action 共用上面的实现，插件既不写 SQL，也看不到表结构。
 */
export interface MetaHandle {
    readonly domain: string;
    get(key: string): string | null;
    getMany(keys: string[]): Record<string, string | null>;
    set(key: string, value: string): void;
    setMany(writes: MetaWrite[]): number;
    delete(key: string): boolean;
    list(prefix?: string): Array<{
        key: string;
        v: string;
    }>;
}
export declare function createMetaHandle(db: DatabaseSync | any, domain: string): MetaHandle;
/**
 * 历史裸 key → 归属域的映射（一次性迁移用）。
 *
 * 只认这几类，其余一律当成宿主的键并告警：宁可留在 wb-shell 让人看见，也不静默丢。
 */
export declare function inferMetaDomain(key: string): {
    domain: string;
    known: boolean;
};
/** 迁移时一个历史键的落点：domain 与归一后的 key（指针会改名）。 */
export interface MetaKeyOwner {
    domain: string;
    key: string;
    known: boolean;
    /** 同一 (domain, key) 撞车时的优先级：历史写法越具体越高（完整包名 2 > 短名 1）。 */
    priority: number;
}
/**
 * 把历史裸 key 解析成新布局下的 (domain, key)。
 *
 * 目前唯一会改名的只有配置方案指针：`configScheme.<域>.active` → (domain=<域>, key=configScheme.active)。
 * 其余 key 原样搬，只补 domain。
 */
export declare function resolveMetaKey(rawKey: string): MetaKeyOwner;
/**
 * 把「放错域」的历史行就地归位（幂等）。
 *
 * 覆盖三种库：
 * 1. 老的单键表 meta(k, v)：所有行都会在重建时按 resolveMetaKey 落位；
 * 2. 0.21.0 早期版本已经重建过表、但配置指针仍落在 wb-shell 的库；
 * 3. 早期把 `config.<插件 id>.<项>` 一起塞进 wb-shell 的库。
 *
 * 规则：目标是 resolveMetaKey 给出的 (domain, key)；同域多个历史写法撞到同一个目标时
 * 完整包名优先、值非空优先；目标位置已有值时保留已有值（说明已经归位过）。返回搬了几条。
 */
export declare function migrateMetaLayout(db: DatabaseSync | any, log?: (message: string) => void): {
    moved: number;
};
export interface MetaMigrationResult {
    /** 本次是否真的重建了表；已经是新结构时为 false */
    migrated: boolean;
    /** 搬过去的行数 */
    rows: number;
    /** 没识别出归属、落进 wb-shell 的历史 key（调用方负责告警） */
    unknown: string[];
}
/**
 * 把历史单键表 meta(k, v) 重建为 meta(domain, key, v)。
 *
 * SQLite 不能改主键，只能重建：CREATE 新表 → INSERT SELECT → DROP 旧表 → RENAME。
 * 整个重建在一个事务里，中途崩溃会整体回滚，下次启动重跑；跑完表里已有 domain 列，
 * 再次调用直接返回 migrated=false —— 也就是「形状本身就是幂等哨兵」，不需要额外的版本位。
 */
export declare function migrateMetaDomains(db: DatabaseSync | any, log?: (message: string) => void): MetaMigrationResult;
