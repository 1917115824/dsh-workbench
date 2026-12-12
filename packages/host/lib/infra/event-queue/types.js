/** 事件类型：小写开头，允许点/下划线/短横线，如 task.created、mail.received。 */
export const TYPE_RE = /^[a-z][a-z0-9_.-]{0,79}$/i;
export const ACTION_RE = /^[a-z][a-z0-9_-]*(?:\.[a-z][a-z0-9_-]*)+$/i;
/** 订阅查询的缺省超时：卡住的查询按「未订阅」降级，不能拖住整轮 drain。 */
export const DEFAULT_SUBSCRIPTION_QUERY_TIMEOUT_MS = 1500;
/** 一次查询最多接受多少种事件类型，避免插件返回超长清单放大内存与日志。 */
export const MAX_QUERY_TYPES = 200;
export function normalizeOptions(options) {
    return {
        db: options.db,
        invoke: options.invoke,
        log: options.log ?? (() => { }),
        now: options.now ?? (() => Date.now()),
        maxAttempts: options.maxAttempts ?? 5,
        retryBaseMs: options.retryBaseMs ?? 250,
        batchSize: options.batchSize ?? 20,
        deliveryTimeoutMs: options.deliveryTimeoutMs ?? 15_000,
        subscriptionQueryTimeoutMs: options.subscriptionQueryTimeoutMs ?? DEFAULT_SUBSCRIPTION_QUERY_TIMEOUT_MS,
        sweepIntervalMs: options.sweepIntervalMs ?? 500,
        staleRunningMs: options.staleRunningMs ?? 60_000,
        retentionMs: options.retentionMs ?? 7 * 24 * 3600 * 1000,
        hasDomain: options.hasDomain,
        resolveOnEvent: options.resolveOnEvent,
        resolveAction: options.resolveAction,
    };
}
/** 建一份空白队列状态；只给 createEventQueue 用。 */
export function createState(options) {
    return {
        db: options.db,
        opts: normalizeOptions(options),
        publishes: new Map(),
        queryDomains: new Map(),
        round: null,
        draining: false,
        again: false,
        lastPrune: 0,
    };
}
/** 事件声明的类型（仅取类型名），对账复用。 */
export function declTypes(decls) {
    return (decls || []).map((decl) => String(decl?.type ?? "")).filter(Boolean);
}
/**
 * 给一段异步工作加超时；超时后它的成功/失败都被忽略（不会再有未处理的 rejection）。
 * 定时器 unref，不阻止进程退出。
 */
export function withTimeout(work, ms, message) {
    return new Promise((resolve, reject) => {
        // 超时定时器不能 unref：查询本身挂住时，这个定时器是唯一能唤醒 drain 的引用，
        // 否则进程可能在没有其他句柄时直接退出，留下永远不结算的 await。
        const handle = setTimeout(() => reject(new Error(message())), ms);
        work.then((value) => {
            clearTimeout(handle);
            resolve(value);
        }, (error) => {
            clearTimeout(handle);
            reject(error);
        });
    });
}
