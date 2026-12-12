/**
 * @wb/sdk：DSH 原生业务插件与工作台宿主之间的契约。
 * dsh-workbench 是宿主；各业务插件是普通 cordis 插件，inject ["workbench"] 后在 apply 里调
 * ctx.workbench.registerDomain({...}) 注册自己的 action / view / 表。
 */
import type { DomainCloudApi } from "./domain-cloud.js";
import type { DomainRoleDef } from "./roles.js";
export { parseDomainRoles, type DomainRoleDef } from "./roles.js";
import { type DomainSharedTableDecl, type DomainTableDecl } from "./domain-tables.js";
export * from "./domain-tables.js";
export type { DomainCloudApi } from "./domain-cloud.js";
import type { ViewDensity, ViewVariantDecl } from "./display.js";
export * from "./display.js";
export interface DomainViewTitle {
    zh: string;
    en?: string;
}
export interface DomainViewDecl {
    id: string;
    title: string | DomainViewTitle;
}
/** action 调用来源：plugin 是插件后台调用，不能伪装成 ui。 */
export type ActionOrigin = "ui" | "agent" | "sync" | "plugin";
/** 全部来源，供默认值与界面多选使用。 */
export declare const ALL_ACTION_ORIGINS: readonly ActionOrigin[];
/** action 执行上下文：宿主注入来源与事件通道。 */
export interface DomainActionContext {
    /** ui/agent 本地写入需要进 change log；sync 回写不进；plugin 是插件后台 */
    origin: ActionOrigin;
    /** 广播到本业务域的所有订阅者（SSE -> 浏览器） */
    emit(event: string, data?: unknown): void;
}
/**
 * 一条已入队事件：宿主/插件 push 后由队列异步投递给订阅方的消费 action。
 * 消费 action 的入参就是这个形状（另加 deliveryId 便于幂等处理）。
 */
export interface DomainEvent {
    eventId: string;
    type: string;
    /** 推事件的来源：业务域 id，宿主自己推的是 "host" */
    source: string;
    payload: unknown;
    createdAt: number;
}
/**
 * 事件投递方式：广播的收件人由各域「此刻」的订阅集合决定（每轮 drain 运行时查询），
 * 定向的收件人由发布方在 push 时点名。
 */
export type EventDeliveryMode = "broadcast" | "targeted";
/** 消费 action 的实际入参：事件本身 + 本次投递 id + 投递方式。 */
export interface DomainEventDeliveryArgs extends DomainEvent {
    deliveryId: string;
    /** 本次投递是「自己订阅的广播」还是「别人定向发给我的」，便于插件记日志与做幂等 */
    deliveryMode: EventDeliveryMode;
}
/**
 * 定向投递选项：只有声明成 mode=targeted 的类型才允许传，且必须非空、
 * 是声明 targets 的子集（白名单即授权边界）。
 */
export interface DomainEventPushOptions {
    /** 本次投递的目标域清单；定向事件的收件人只来自这里，不看订阅登记表 */
    targets?: string[];
}
/**
 * 事件总线：push 是「写库即返回」的主 push 模式，不等订阅方执行；
 * 域要在 `DomainDef.events.subscriptionAction` 里提供订阅查询入口，
 * 并由一个 `origins: ["plugin"]` 的 onEvent action 消费。
 */
export interface DomainEventBus {
    /**
     * 推一条事件：同步落库后立刻返回，不等任何订阅方执行。
     *
     * 声明成 `mode: "targeted"` 的类型必须在 options.targets 里给出收件域，
     * 且每个都必须在发布方声明的白名单内；广播类型不接受 targets。
     *
     * 广播事件的投递行不再在 push 时生成，而是在后台 drain 时按各域运行时订阅集合
     * 展开，因此 `deliveries` 对广播恒为 0；定向事件仍返回本次实际点名到的投递数。
     */
    push(type: string, payload?: unknown, options?: DomainEventPushOptions): {
        id: string;
        deliveries: number;
    };
    /** 队列现状（事件/投递/查询型域计数），给诊断与测试用。 */
    stats(): EventQueueStats;
}
/** 宿主侧队列句柄：宿主不给自己登记消费 action，但可以定向推送给指定域。 */
export interface HostEventPublisher {
    push(type: string, payload?: unknown, options?: DomainEventPushOptions): {
        id: string;
        deliveries: number;
    };
    stats(): EventQueueStats;
}
export interface EventQueueStats {
    /** 声明了运行时订阅查询 action 的域数量 */
    queryDomains: number;
    events: Record<string, number>;
    deliveries: Record<string, number>;
}
/**
 * 订阅查询 action 的返回值：该域「此刻」订阅的完整事件类型集合。
 * 允许直接返回 string[]，也允许包一层 `{ types }`，方便以后扩字段。
 */
export type DomainEventSubscriptionQuery = string[] | {
    types: string[];
};
/** 查询型域的最近一次查询快照（对账用；查询失败时按「未订阅」降级）。 */
export interface DomainEventSubscriptionSnapshot {
    /** 查询入口的完整 action 名 */
    action: string;
    /** 最近一次查询返回的集合；失败时为空 */
    types: string[];
    queriedAt: number | null;
    durationMs: number | null;
    /** 最近一次查询错误；成功为 null */
    error: string | null;
    /** 最近一次查询是否失败（失败时该域本轮按未订阅处理） */
    degraded: boolean;
}
/**
 * 事件声明：DomainDef.events 里的授权清单（不是展示文案），没声明的类型推不出去、也订阅不上。
 * 一个类型只能选一种投递语义，避免既走订阅又走定向造成双投：
 *  - broadcast（缺省）：收件人 = 各域此刻的订阅集合（每轮 drain 调各域 subscriptionAction 查询）；
 *  - targeted：收件人 = push 时 options.targets 指定的域，逐个调其 onEvent，targets 是白名单，push 只能取子集。
 */
export interface DomainEventDecl {
    /** 事件类型，如 mail.messages-synced */
    type: string;
    /** 一句话说明这条事件什么时候发、载荷大概长什么样 */
    description?: string;
    /** 投递方式，缺省 broadcast */
    mode?: EventDeliveryMode;
    /** mode=targeted 时的收件域白名单：必填、非空，push 只能从里面选子集 */
    targets?: string[];
}
/**
 * 内置自动化规则的触发声明（声明即授权，与 events.publishes 同构）：
 * interval（everyMinutes / everySeconds）、dailyAt（time + tz + weekdays）、event（本域事件）。
 */
export interface BuiltinAutomationTrigger {
    kind: "interval" | "dailyAt" | "event";
    /** kind=interval：1–10080 分钟（与 everySeconds 二选一） */
    everyMinutes?: number;
    /** kind=interval：5–604800 秒，给高频抓取一类场景用；优先级高于 everyMinutes */
    everySeconds?: number;
    /** kind=dailyAt：HH:MM */
    time?: string;
    /** kind=dailyAt：IANA 时区，缺省 Asia/Shanghai */
    tz?: string;
    /** kind=dailyAt：1（周一）–7（周日） */
    weekdays?: number[];
    /** kind=event：本域事件类型（由运行时订阅集合判定，注册期不硬校验） */
    event?: string;
}
/**
 * 子插件声明的内置自动化规则。红线：只允许调用**声明方本域**的 action（跨域调用可绕过用户白名单，
 * 等于任何插件都能点燃别的插件），宿主在注册阶段直接报错；用户可启停但不能删，也不能改
 * trigger/action/condition。
 */
export interface BuiltinAutomationDecl {
    /** 域内唯一键，跨版本对齐用；规则 id 由 `auto:{domainId}:{key}` 推导 */
    key: string;
    /** 规则标题（用户看到的名字） */
    title: string;
    description?: string;
    trigger: BuiltinAutomationTrigger;
    /** 被调用的本域 action 与参数模板；args 支持 `{{event.item.title}}` 占位 */
    action: {
        name?: string;
        args?: Record<string, unknown>;
    };
    condition?: {
        field: string;
        op: string;
        value?: unknown;
    } | string;
    /** 首次注册时默认是否启用，缺省 true */
    defaultEnabled?: boolean;
    /** 允许用户覆盖 actionArgs（trigger/action/condition 永远不可改） */
    editableArgs?: boolean;
}
/** 域事件的声明与运行对账（宿主「事件队列」页的插件一栏用）。 */
export interface DomainEventsInfo {
    domain: string;
    /** 声明发布的类型 + 实际发送统计 */
    publishes: {
        type: string;
        description?: string;
        mode: EventDeliveryMode;
        targets?: string[];
        sent: number;
        lastAt?: number;
        lastStatus?: string;
    }[];
    /** 定向收到的事件（收件人不是靠订阅，而是别人按白名单点名的） */
    receives: {
        type: string;
        from: string;
        delivered: number;
        lastAt?: number;
    }[];
    /** 最近一次查询结果里出现的类型；registered=false 表示声明过但此刻不订阅 */
    listens: {
        type: string;
        description?: string;
        registered: boolean;
        actions: string[];
    }[];
    /** 队列里真实生效的订阅（含调用量与最近错误） */
    subscriptions: {
        type: string;
        action: string;
        createdAt: number;
        done: number;
        dead: number;
        pending: number;
        lastError?: string;
    }[];
    /** 查询入口与最近一次查询结果 */
    query?: DomainEventSubscriptionSnapshot;
}
export interface DomainActionDef<I = Record<string, unknown>, O = unknown> {
    description?: string;
    /** JSON Schema（给 Workbench tool / 文档用） */
    input?: Record<string, unknown>;
    execute(args: I, ctx: DomainActionContext): O | Promise<O>;
    /** 给 agent 看的文本渲染；缺省 JSON.stringify */
    render?(result: O): string;
    /** 可选调用示例；actions.help 会原样返回，便于 agent 自举 */
    examples?: Record<string, unknown>[];
    /**
     * action **本身支持**的调用来源（上界，多选）：ui / plugin / agent / sync。
     * 省略时为 ["ui", "plugin", "agent"]（sync 必须显式声明才会被允许）；
     * 写了就只放行列出的来源，越界调用得到 ACTION_ORIGIN_DENIED，界面也无法开启。
     * 常见写法：只给界面（安全约束）→ ["ui"]；支持 agent 但默认不给 → origins: ["ui", "agent"]
     * 配合 originsDefault: ["ui"]。
     * 界面可以在「Action 页」按 action 在上界内调整（落本机 meta，不进备份与云同步）。
     */
    origins?: ActionOrigin[];
    /**
     * **默认启用**的来源（必须 ⊆ origins）：省略时等于 origins（支持即默认开启）。
     * 用于「支持 agent 但默认不给 agent」这类策略：例如 origins: ["ui", "agent"]、
     * originsDefault: ["ui"]，用户可在界面把 agent 打开。
     */
    originsDefault?: ActionOrigin[];
}
/**
 * 数据导出/导入上下文。
 * 宿主只负责压缩包与路由；业务插件用 version/schemaVersion 自己做兼容校验。
 */
export interface DomainDataContext {
    readonly shellVersion: string;
    /** 备份包格式版本（manifest.formatVersion） */
    readonly formatVersion: number;
    /** 导出时间（ISO 8601），导入时为备份文件里的时间 */
    readonly exportedAt: string;
}
/** 重复 ID 时的导入策略：最新优先（默认）/ 跳过本地已存在 / 强制覆盖。 */
export type DomainImportPolicy = "newest" | "skip" | "overwrite";
export interface DomainImportOptions {
    /** 由宿主按模块传入；缺省按 newest 处理 */
    policy?: DomainImportPolicy;
}
/** 单个业务插件的导入结果；导入失败不应抛到宿主之外。 */
export interface DomainImportReport {
    ok: boolean;
    imported?: number;
    skipped?: number;
    failed?: number;
    message?: string;
}
/** 一行同步数据：业务表的完整行；updated_at 毫秒时间戳。 */
export interface SyncRow {
    id: string;
    updated_at: number;
    created_at?: number;
    deleted_at?: number | null;
    rev?: number;
    [key: string]: unknown;
}
/** 旧的表模式，见 DomainSyncTable.mode 的弃用说明。 */
export type SyncMode = "row" | "tree";
/** 树表 reconcile：拿远端快照与本地行，返回要整表覆盖的最终行。 */
export interface SyncReconcileResult {
    rows: SyncRow[];
    /** 需要按行补推的脏表（可选，例如 reconcile 顺带修复了 A 类行） */
    dirtyRowTables?: string[];
}
/** 同步入站钩子：同步执行，与写行处于同一事务；抛错会回滚并由宿主记录死信。 */
export interface SyncIncomingContext {
    db: DomainSetupApi["db"];
    row: SyncRow;
    local: SyncRow | null;
}
export interface DomainSyncTable {
    normalizeIncoming?(context: SyncIncomingContext): SyncRow;
    afterApply?(context: SyncIncomingContext): void;
    name: string;
    /** 同步策略 id：缺省 `row`（行级）；`whole` 是整表 reconcile 覆盖；未知 id 报错不降级。 */
    strategy?: string;
    /** @deprecated 用 strategy 代替（tree 等价 whole），宿主归一后只提示一次弃用。 */
    mode?: SyncMode;
    /** 仅整体策略（whole）需要：合并远端快照与本地行（保留本地新节点、修孤儿），返回整表 */
    reconcile?(remoteRows: SyncRow[], localRows: SyncRow[]): SyncReconcileResult | Promise<SyncReconcileResult>;
    /** 唯一键组合；冲突时用于 lww-tombstone 处理（可选） */
    uniqueKeys?: string[][];
    uniquePolicy?: "lww" | "lww-tombstone";
}
export interface DomainSyncDef {
    tables: DomainSyncTable[];
}
/**
 * 配置项控件类型：宿主配置页按它渲染控件，复用 packages/addons/lib 的共享组件
 * （switch→switch.cjs、slider/number→number-field.cjs、select/multiselect→共享下拉与清单等）。
 */
export type DomainConfigUiType = "switch" | "slider" | "input" | "textarea" | "select" | "multiselect" | "modules";
/** 配置值类型：宿主据此校验写入口，插件据此序列化。 */
export type DomainConfigValueType = "boolean" | "number" | "string" | "string[]";
/** 枚举/多选的候选值。 */
export interface DomainConfigOption {
    value: string;
    label: string;
    description?: string;
}
/**
 * 一个配置项的声明。多态体现在 uiType 与可选约束字段上：
 * number/slider 用 min/max/step，字符串用 minLength/maxLength/pattern，
 * select/multiselect 用 options。
 */
/** 配置项条件：依赖某个配置键（或页面上下文键）取值后才展示。 */
export interface DomainConfigCondition {
    /** 同域配置键，或宿主登记的上下文键（如 cloud.mode） */
    dependent_config_key: string;
    /** 严格相等比较；数组表示任一命中；依赖值本身是数组时按包含匹配 */
    condition_value: unknown | unknown[];
}
export interface DomainConfigItemDecl {
    /** 稳定键，全局在本域内唯一，如 list.pageSize */
    key: string;
    /** 中文名，配置页标题 */
    name: string;
    /** 一句话说明，配置页副标题 */
    description?: string;
    /** 所属分组 key，必须能在 config.groups 里找到 */
    group: string;
    uiType: DomainConfigUiType;
    valueType: DomainConfigValueType;
    /** 组内排序，小的在前 */
    order?: number;
    /** 未覆盖时使用的值；必须与 valueType 匹配 */
    default: unknown;
    /** number 类约束 */
    min?: number;
    max?: number;
    step?: number;
    /** string 类约束 */
    minLength?: number;
    maxLength?: number;
    /** string 类约束：正则源码（宿主用 new RegExp 校验并捕获非法模式） */
    pattern?: string;
    /** select/multiselect 候选值 */
    options?: DomainConfigOption[];
    /**
     * 条件展示：只有依赖项被设成指定值（数组=任一命中）时才在配置页展示。
     * 条件不满足只隐藏行，不删除已保存值；多处条件可传数组表示 AND。
     */
    condition?: DomainConfigCondition | DomainConfigCondition[];
}
/** 配置分组：配置页里的折叠面板。 */
export interface DomainConfigGroupDecl {
    key: string;
    title: string;
    description?: string;
    /** 分组排序，小的在前 */
    order?: number;
}
/**
 * 一个业务域的配置声明。宿主据此渲染唯一的配置页、校验写入并按域存储方案；
 * 插件自己不再维护配置方案表，只在内存里缓存当前生效值。
 */
export interface DomainConfigDecl {
    groups: DomainConfigGroupDecl[];
    items: DomainConfigItemDecl[];
    /** 本域默认方案：不入库，宿主只把它显示在「默认」位置 */
    defaultScheme?: {
        name?: string;
        data?: Record<string, unknown>;
    };
    /** true 表示本域方案只存本机、不参与云端同步（默认参与） */
    localOnly?: boolean;
}
/** 插件拿到的配置句柄：读当前生效值、读当前方案、订阅本域配置变更。 */
export interface DomainConfigApi {
    readonly domain: string;
    /** 当前生效配置（当前方案覆盖项 + 声明默认值）；无方案时等于默认值 */
    values(): Record<string, unknown>;
    /** 当前方案；使用默认方案时返回 null（此时不该再向宿主发刷新请求） */
    scheme(): {
        id: string;
        name: string;
    } | null;
    /** 订阅本域配置变更；返回退订函数。回调在主线程同步执行，必须自己 try/catch。 */
    onChange(listener: (change: {
        reason: "set" | "reset" | "scheme";
        itemKeys?: string[];
    }) => void): () => void;
}
/**
 * 本机 meta 句柄：读写「重启不丢」的小状态（schema 版本、迁移标记、当前方案等）。
 * domain 由宿主固化成本插件完整包名，调用方没有入口改它，跨域读写结构上不可能；
 * 与 `wb.metaDataGet` / `wb.metaDataSet` 共用宿主实现，插件侧不许再写 meta SQL。
 */
export interface DomainMetaApi {
    readonly domain: string;
    get(key: string): string | null;
    getMany(keys: string[]): Record<string, string | null>;
    set(key: string, value: string): void;
    /** 批量写：value 为 null 表示删除，整批一个事务 */
    setMany(writes: Array<{
        key: string;
        value: string | null;
    }>): number;
    delete(key: string): boolean;
    list(prefix?: string): Array<{
        key: string;
        v: string;
    }>;
}
/** 跨域搜索：一条命中。宿主只做聚合与排序，不跨域读表。 */
export interface SearchHit {
    id: string;
    title: string;
    snippet?: string;
    /** 外部链接；有则客户端可直接打开 */
    url?: string;
    /** 命中时间（毫秒），用于同分排序 */
    at?: number;
    /** 打开命中时优先进入的视图 id */
    view?: string;
    [key: string]: unknown;
}
/** 跨域搜索提供者：插件在 setup 注册，宿主并行调用。 */
export interface SearchProvider {
    domainId: string;
    search(q: string, opts: {
        limit: number;
    }): SearchHit[] | Promise<SearchHit[]>;
}
export interface SearchQueryResult {
    q: string;
    items: (SearchHit & {
        domainId: string;
        score: number;
    })[];
    domains: string[];
    partial: boolean;
    failed: string[];
    tookMs: number;
}
/** 业务插件在 setup 期间拿到的宿主 API（兼容旧 addon 的 setup 形态）。 */
export interface DomainSetupApi {
    readonly addon: {
        id: string;
        version: string;
        dir: string;
    };
    /** 云端字节面（宿主账号页配置的私人与共享云端） */
    readonly cloud: DomainCloudApi;
    /** 宿主打开的 SQLite（node:sqlite DatabaseSync），事务由业务插件自己组织 */
    readonly db: any;
    readonly shellVersion: string;
    /** 本地写入时钟：已做服务端时钟校准并保证单调递增 */
    now(): number;
    /**
     * 宿主事件队列：push 立即返回（不等任何订阅方）；订阅集合由本域的
     * subscriptionAction 在每轮 drain 时回答，消费入口是唯一的 `<前缀>.onEvent`。
     */
    readonly events: DomainEventBus;
    /** 手动标记某张表为脏（可选；一般由 change log 自动判定） */
    markSyncDirty?(table?: string): void;
    /** 某个业务域是否已注册（用于跨插件能力探测，如站点检测标签） */
    hasDomain(id: string): boolean;
    /** 旧名兼容 */
    hasAddon(id: string): boolean;
    /** 注册一个 action（同名再注册会覆盖，热重载友好） */
    action(name: string, def: DomainActionDef): void;
    /** 以固定 plugin origin 调用其它域的 action；不能指定 origin，避免伪装 ui。 */
    call(action: string, args?: Record<string, unknown>): Promise<{
        result: unknown;
        text: string;
        domainId: string;
    }>;
    /** 订阅宿主事件；返回取消函数。 */
    on(event: string, listener: (data: unknown) => void): () => void;
    /** 注册一个外部 HTTP hook，路径为 /workbench/hooks/<domain>/<name>。 */
    registerHook(name: string, handler: DomainHookHandler): void;
    /** 注册跨域搜索提供者；不注册就不参与聚合。返回注销函数。 */
    registerSearchProvider(provider: SearchProvider): () => void;
    /** 同 action；保留旧称便于迁移 */
    tool(name: string, def: DomainActionDef): void;
    /** 向本业务域的 SSE 订阅者广播 */
    emit(event: string, data?: unknown): void;
    /** 本域配置句柄：读当前生效值、读当前方案、订阅变更（声明了 DomainDef.config 才有） */
    readonly config: DomainConfigApi;
    /** 本域 meta 句柄：读写本域在宿主 meta 表里的那一份状态（domain 由宿主固化，不可跨域） */
    readonly meta: DomainMetaApi;
    log(...args: unknown[]): void;
}
/** 一条记录类型声明：告诉 agent 这个业务域“记录什么、什么时候记、怎么记”。 */
export interface DomainRecordCapability {
    /** 记录类型，与业务域实体一致，如 task / site / tag */
    kind: string;
    /** 给 agent 看的中文名，如“任务” */
    title: string;
    /** 一句话说明这个类型是什么 */
    description: string;
    /** 应该记录的时机；一条一句，便于 agent 判断 */
    when: string[];
    /** 不应该记录的时机；用于抑制误记 */
    notFor?: string[];
    /** 首选写入 action，必须是本域已注册的 action，如 tasks.create */
    primaryAction: string;
    /** 该 action 的关键参数名，按推荐填写顺序 */
    keyArgs?: string[];
    /** 幂等/去重说明；没有内置去重时明确写出如何查重 */
    dedupe?: string;
    /** 与其它记录类型的关系 */
    relations?: DomainRecordRelation[];
    /** 可直接套用的调用示例 */
    examples?: DomainRecordExample[];
}
/** 记录类型之间的关系（如 task 通过 tagIds 关联 tag）。 */
export interface DomainRecordRelation {
    kind: string;
    via: string;
    description: string;
}
/** 可直接套用的调用示例；action 固定为对应记录的 primaryAction。 */
export interface DomainRecordExample {
    purpose?: string;
    args: Record<string, unknown>;
}
/** 业务域能力清单：插件向 DSH 声明自己负责记录什么。 */
export interface DomainTaskOwnership {
    /** 本域业务记录与开发工作项的职责边界，不包含任何环境特定表 id。 */
    boundary: string;
    /** 未配置时的确定性候选检索词；不是自动路由规则。 */
    query: string;
}
export interface DomainCapability {
    /** 宿主通过 capabilities.setTaskTarget 显式配置开发工作项归属，读取时校验实际表。 */
    taskOwnership?: DomainTaskOwnership;
    /** 一句话说明这个域负责记录什么 */
    summary: string;
    /** 该域可记录的对象类型 */
    records: DomainRecordCapability[];
    /** 整个域不适合做什么 */
    notFor?: string[];
    /** 其它需要 agent 知道的约束（日期格式、状态码、依赖等） */
    notes?: string[];
}
/** 外部 hook 请求；body 已按上限读入内存。 */
export interface DomainHookRequest {
    method: string;
    path: string;
    query: Record<string, string>;
    headers: Record<string, string | string[] | undefined>;
    remoteAddress?: string;
    body: Uint8Array;
}
export interface DomainHookResponse {
    status?: number;
    headers?: Record<string, string>;
    /** 对象按 JSON 返回；字符串原样返回；Buffer/Uint8Array 作为二进制。 */
    body?: unknown;
}
export type DomainHookHandler = (req: DomainHookRequest) => DomainHookResponse | Promise<DomainHookResponse>;
/** 业务域定义：DSH 插件 apply() 里交给宿主。 */
export interface DomainDef {
    /** 稳定 id，如 wb-addon-tasks；用于 DOM / action 归属 / 跨插件探测 */
    id: string;
    title: string;
    description?: string;
    version: string;
    /**
     * 声明贡献的表（备份与文档用；建表仍由业务插件负责）。
     * 同时是宿主「数据」页的读取白名单：宿主只读这里声明过的表名，
     * 声明成对象时可以给出中文名、说明、默认排序列与列掩码。
     */
    tables?: Array<string | DomainTableDecl>;
    /** 跨域共享表：读写他域建的表须在此登记；字符串=只读，写要用 { name, access: "write" }。 */
    sharedTables?: Array<string | DomainSharedTableDecl>;
    /**
     * npm 更新来源：宿主「插件」页据此检查新版本并给一键安装入口；只接受官方 npm registry。
     * 不声明就只能在插件市场里手装。
     */
    update?: DomainUpdateSource;
    /**
     * 事件授权清单：`publishes` 里的类型才允许 api.events.push。
     * 订阅只有一个入口：`subscriptionAction` 指向本域一个无入参、`origins: ["plugin"]` 的 action，
     * 宿主每轮 drain 调用它并按返回的完整类型集合投递；没有静态订阅数组，也不存在登记表回退。
     */
    events?: {
        publishes?: DomainEventDecl[];
        /** 订阅查询 action 的完整名字（如 mail.eventSubscriptions），必须是本域已注册 action */
        subscriptionAction?: string;
    };
    /**
     * 内置自动化规则：注册即建规则（声明即授权），用户可启停但不能删。
     * 只允许调用本域 action；event 触发要求该域声明 subscriptionAction。声明被删除时规则停用并标记
     * 「插件已不再声明」，运行记录保留。
     */
    automations?: BuiltinAutomationDecl[];
    /** 同步声明：tables 为 [] 表示本域不同步（不回退）；表只写策略 id（缺省 row，whole 需 reconcile）；省略 sync 回退同步全部持久表，已 deprecated */
    sync?: DomainSyncDef;
    /** UI 视图贡献点：客户端模块注册同名 view 后出现在工作台首页 */
    views?: DomainViewDecl[];
    /**
     * 本插件往哪些界面插槽贡献组件（宿主白名单 id，见 WbSlotCatalogEntry）。只用于能力清单说明缺口：
     * 声明了贡献但落点属主没装时 capabilities 会写出"无落点"；渲染由客户端插槽注册表负责，这里不承载组件。
     */
    slots?: string[];
    /**
     * 本插件的界面**渲染**哪些插槽（即它会放 <Slot> 落点）。与 slots 合起来才能回答「谁贡献、谁提供落点」。
     */
    slotHosts?: string[];
    /** 首页栏目 id（宿主枚举，见 /workbench/api/domains 的 categories）；缺省/空串/未知一律落「其他」。 */
    category?: string;
    /** 能力清单：声明本域记录什么、首选 action；缺省时宿主回退到 description + action 列表 */
    capability?: DomainCapability;
    /**
     * 配置声明：本域有哪些配置项、分组与默认值。声明后宿主「配置」页负责渲染与写入，
     * 插件只读内存缓存（DomainSetupApi.config），不再维护自己的配置方案表。
     */
    config?: DomainConfigDecl;
    /** 可选的会话角色清单，完整标识由域 id 和本地角色 id 组成。 */
    roles?: DomainRoleDef[];
    /** 业务插件自己的建表/注册逻辑；宿主调用并保存返回值作为清理函数 */
    setup?(api: DomainSetupApi): void | (() => void) | Promise<void | (() => void)>;
    /** 导出本插件的业务数据；返回可 JSON 序列化的对象，由宿主写入压缩包。 */
    exportData?(ctx: DomainDataContext): unknown | Promise<unknown>;
    /** 导入排序依赖：备份清单中存在的这些域须先尝试导入；不要求安装，也不保证其导入成功。循环依赖在任何写入前拒绝。 */
    backupAfter?: string[];
    /** 导入本插件负责的数据；raw 是压缩包里的原始文本，插件自行 JSON.parse/校验。 */
    importData?(raw: string, ctx: DomainDataContext, options?: DomainImportOptions): DomainImportReport | Promise<DomainImportReport>;
}
/**
 * 声明形状自检：dev（NODE_ENV !== "production"）只 warn 并返回 false，production 直接抛错，
 * 免得带病声明上线。返回是否合法；宿主 registerDomain 另有一层同类校验。
 */
export declare function assertDomainDef(def: DomainDef): boolean;
/**
 * 插件的 npm 更新来源。声明之后宿主可以替你检查版本、给出安装动作；
 * 宿主只调它自己的插件管理器（profile 的安装记录仍由 DSH 维护，插件不手工改 profile）。
 */
export interface DomainUpdateSource {
    /** 目前只有 npm；留成字段是为了将来支持别的分发方式 */
    source: "npm";
    /** npm 包名，必须与本插件安装时的包名一致 */
    package: string;
    /** registry 地址，缺省为官方源 https://registry.npmjs.org；其它源会被拒绝 */
    registry?: string;
    /** 发布通道，如 latest / beta；缺省 latest */
    distTag?: string;
}
/** 宿主服务：ctx.workbench */
export interface WorkbenchHost {
    readonly db: any;
    readonly shellVersion: string;
    /** 为指定用户消息绑定一次角色，返回的函数可在派发失败时撤销绑定。 */
    bindMessageRole(sessionId: string, messageId: string, roleId: string): () => void;
    /** 注册业务域；重复 id 会被拒绝。返回注销函数。 */
    registerDomain(def: DomainDef): () => void;
    hasDomain(id: string): boolean;
    /** 已注册业务域（给 HTTP / 客户端用） */
    listDomains(): DomainPublicInfo[];
    /** 以固定 plugin origin 执行一个 <namespace>.<action>；不接收 origin 参数。 */
    call(action: string, args?: Record<string, unknown>): Promise<{
        result: unknown;
        text: string;
        domainId: string;
    }>;
    /** 兼容旧名；同样固定 plugin origin，忽略调用方传入的 origin。 */
    invoke(action: string, args: Record<string, unknown>, origin?: ActionOrigin): Promise<{
        result: unknown;
        text: string;
        domainId: string;
    }>;
    /** 订阅宿主事件；返回取消函数。 */
    on(event: string, listener: (data: unknown) => void): () => void;
    /** 注册跨域搜索提供者；不注册就不参与聚合。返回注销函数。 */
    registerSearchProvider(provider: SearchProvider): () => void;
    /**
     * 宿主事件队列（只推不收）：宿主自己产生的事件也走同一条队列，
     * 与业务插件 push 的事件共用持久化、重试与死信策略。push 立即返回。
     */
    readonly events: HostEventPublisher;
    /** action -> 所属 domain */
    actionNames(): {
        name: string;
        domainId: string;
        description?: string;
    }[];
    emit(event: string, data?: unknown): void;
    log(...args: unknown[]): void;
}
/** 首页栏目定义：由宿主给出顺序与中英文名，插件只声明 id。 */
export interface DomainCategoryInfo {
    id: string;
    title: DomainViewTitle;
    /** 兜底栏目：未声明或未知栏目的插件都归入这里 */
    fallback: boolean;
}
/**
 * 单域最近一次结构迁移的结果：宿主在 setup 外层用事务包住，失败回滚并把原因记在这里，
 * 插件页据此显示「迁移失败：原因」并给「重试 / 导出本域库」两个入口。
 */
export interface DomainMigrationInfo {
    domain: string;
    /** 迁移阶段（宿主固定为 "setup"；异步 setup 失败记 "setup-async"） */
    phase: string;
    ok: boolean;
    error: string | null;
    /** 毫秒时间戳 */
    at: number;
    /** 破坏性步骤前留下的整库快照路径；没有破坏性步骤时为 null */
    backup: string | null;
    durationMs: number;
}
export interface DomainPublicInfo {
    id: string;
    title: string;
    /** 宿主解析后的栏目 id；插件未声明或声明未知 id 时是兜底栏目 id */
    category: string;
    description?: string;
    version: string;
    enabled: boolean;
    error: string | null;
    /** 表名数组（老口径）；声明对象形式的完整信息在 tableDefs */
    tables: string[];
    /** 归一后的表声明（字符串写法也在这里变成对象），供宿主数据页与能力清单使用 */
    tableDefs: DomainTableDecl[];
    views: DomainViewDecl[];
    /** 是否实现数据导出/导入，客户端据此启用备份选项 */
    backup: {
        export: boolean;
        import: boolean;
    };
    /** 声明贡献的界面插槽 id（未声明为空数组） */
    slots: string[];
    /** 声明渲染的界面插槽 id（即它提供落点） */
    slotHosts: string[];
    /** 同步参与方式（给 UI/诊断用）：mode 是从策略 kind 派生的兼容值（whole→tree，其余→row） */
    sync: {
        tables: {
            name: string;
            mode: SyncMode;
        }[];
    };
    /**
     * 宿主统一配置中心接管了本域的配置（即 DomainDef.config 声明成功）。
     * 为真时客户端隐藏插件自带的「配置」视图，改由宿主配置页按声明渲染。
     */
    hostConfig?: {
        declared: boolean;
        groups: number;
        items: number;
        localOnly: boolean;
    };
    /** 最近一次结构迁移结果；宿主还没跑过该域时为 null */
    migration?: DomainMigrationInfo | null;
}
/** 宿主声明的界面插槽 id；插件只能往这些槽贡献组件。 */
export type WbSlotId = "item.actions" | "view.toolbar" | "settings.sections" | "home.card.footer";
/** 插槽目录项：宿主给出 id、中英文名、说明与 props 契约。 */
export interface WbSlotCatalogEntry {
    id: WbSlotId | string;
    title: DomainViewTitle;
    description: string;
    /** 渲染时传给贡献组件的 props 形状说明（给人看） */
    props: Record<string, string>;
}
/**
 * 条目引用：item.actions 这类"针对单条对象"的插槽统一用它。
 * 定义在宿主而不是属主，是为了贡献方可移植——同一个按钮能挂到邮件、站点、连接器条目上。
 */
export interface WbItemRef {
    /** 带命名空间的对象类型，如 "mail.message" */
    kind: string;
    id: string;
    title?: string;
    subtitle?: string;
    url?: string;
    /** 属主自用字段；贡献方不得依赖，只可原样透传 */
    [key: string]: unknown;
}
/** 一条插槽贡献：插件向别的插件的界面挂一个组件。 */
export interface WbSlotContribution {
    slot: WbSlotId | string;
    /** 同一插槽内唯一；重复注册后到者被拒，不覆盖 */
    id: string;
    /** 升序；缺省 100。相同 order 按 id 字典序，保证与安装顺序无关 */
    order?: number;
    title?: string | DomainViewTitle;
    icon?: any;
    component: any;
    /** 单独调用 registerSlot 时的归属插件；写在 registerAddon.slots 里可省略 */
    addonId?: string;
}
/** 贡献组件收到的 props。 */
export interface WbSlotRenderProps {
    slot: string;
    ownerId: string | null;
    contributorId: string;
    lang: "zh" | "en";
    t(key: string): string;
    /** 贡献方自己域的 api（跨域写入仍走它自己的 action 与审计） */
    api: any;
    /** 跳到贡献方自己的视图 */
    onNavigate(viewId?: string, params?: Record<string, unknown>): boolean;
    /** item.actions 专用 */
    item?: WbItemRef;
    /** 其它插槽的载荷，按 WbSlotCatalogEntry.props 约定 */
    [key: string]: unknown;
}
/** 浏览器侧宿主桥（宿主注入到 window.__WB_HOST__）。 */
export interface WbHostBridge {
    react: any;
    jsx: any;
    h: any;
    /** 业务客户端模块注册视图；宿主首页据此生成卡片 */
    registerAddon(mod: WbClientModule): void;
    /** 已注册的业务客户端模块（只读快照） */
    readonly addons: WbClientModule[];
    /** 最近一次客户端加载错误 */
    error(): string | null;
    /** 跨插件跳转：跳到某个插件的某个视图，可带视图参数 */
    navigateAddon(addonId: string, viewId?: string, params?: Record<string, unknown>): boolean;
    /** 插槽落点组件：属主插件在自己界面里渲染它 */
    Slot: any;
    /** 宿主插槽目录（白名单） */
    readonly slots: WbSlotCatalogEntry[];
    /** 单独注册贡献；推荐用 registerAddon.slots（卸载插件时能按 addonId 撤销） */
    registerSlot(addonId: string, contrib: WbSlotContribution): boolean;
    registerSlot(contrib: WbSlotContribution): boolean;
    /** 诊断快照 */
    slotContributions(slotId: string): {
        slot: string;
        id: string;
        addonId: string;
        order: number;
        title: string | DomainViewTitle | null;
        ok: boolean;
        error: string | null;
    }[];
}
/** 业务客户端模块注册的视图。 */
export interface WbClientModule {
    id: string;
    title?: string;
    description?: string;
    version?: string;
    views: {
        id: string;
        title: string | DomainViewTitle;
        component: any;
        /** 可选函数组件；宿主传 size=14、strokeWidth=2、aria-hidden=true。非函数忽略；lucide forwardRef 请包函数。 */
        icon?: any;
        /**
         * 多形态声明：有序变体集合，宿主按设备能力描述符挑一个 component 渲染。
         * 省略表示「单壳视图」，宿主直接渲染上面的 component，不参与形态裁决。
         * 一条都不命中时同样回落到 component，不会白屏。
         */
        display?: readonly ViewVariantDecl[];
        /** 密度档：只影响控件尺寸映射，不改变结构。省略时由宿主按描述符推导。 */
        density?: ViewDensity;
    }[];
    /** 往别的插件界面贡献的组件；声明在这里才能随插件卸载一起撤销。 */
    slots?: WbSlotContribution[];
}
