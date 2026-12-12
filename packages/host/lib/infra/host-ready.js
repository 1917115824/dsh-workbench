/**
 * 宿主「系统就绪」判定。
 *
 * 业务插件在 `apply` 之后才逐个 `registerDomain`，有的 `setup` 还是异步的，
 * 宿主没有一条「全都装好了」的回调可用。这里用两条可解释的信号兜住：
 *
 *  1. 注册静默窗口：每次有域注册 / 异步 setup 落定，就把计时器往后推；
 *     窗口内没有新动静，才认为「这一批装完了」。这样连续注册的插件不会
 *     被拆成两批，晚到的域也能等上。
 *  2. 就绪兜底窗口：从宿主启动算起的硬上限。某个域的 setup 永远不结束时，
 *     到点也照发——「就绪」是系统的状态，不能被一个坏插件无限期拖住。
 *
 * 本模块不碰数据库也不认事件类型，只负责「什么时候算就绪」；发什么、怎么发
 * 由调用方注入，因此可以用假定时器把时序完整测出来（见 scripts/test/queue/test-event-queue.mjs）。
 */
const DEFAULT_QUIET_MS = 1500;
const DEFAULT_FALLBACK_MS = 8000;
function nonNegative(value, fallback) {
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : fallback;
}
export function createHostReady(options) {
    const quietMs = nonNegative(options.quietMs, DEFAULT_QUIET_MS);
    const fallbackMs = nonNegative(options.fallbackMs, DEFAULT_FALLBACK_MS);
    const now = options.now ?? (() => Date.now());
    const setTimer = options.setTimer ??
        ((fn, ms) => {
            const handle = setTimeout(fn, ms);
            // 宿主退出时不该被这个计时器吊住。
            handle.unref?.();
            return handle;
        });
    const clearTimer = options.clearTimer ?? ((handle) => clearTimeout(handle));
    let quietTimer = null;
    let fallbackTimer = null;
    let pendingSetups = 0;
    let done = false;
    let stopped = false;
    const clearQuiet = () => {
        if (quietTimer !== null) {
            clearTimer(quietTimer);
            quietTimer = null;
        }
    };
    const fire = () => {
        if (done || stopped)
            return;
        done = true;
        clearQuiet();
        if (fallbackTimer !== null) {
            clearTimer(fallbackTimer);
            fallbackTimer = null;
        }
        const payload = { domains: options.domainIds().slice().sort(), version: options.version, at: now() };
        try {
            options.publish(payload);
        }
        catch (e) {
            // 发不出去也不能让宿主启动失败：记录后由调用方的运行态排查。
            options.log?.("宿主就绪事件发布失败", e);
        }
    };
    const armQuiet = () => {
        if (done || stopped)
            return;
        clearQuiet();
        quietTimer = setTimer(() => {
            quietTimer = null;
            if (pendingSetups > 0) {
                // setup 还没落定：继续等，硬上限由 fallback 计时器兜底。
                armQuiet();
                return;
            }
            fire();
        }, quietMs);
    };
    fallbackTimer = setTimer(() => {
        fallbackTimer = null;
        fire();
    }, fallbackMs);
    armQuiet();
    return {
        touch() {
            if (done || stopped)
                return;
            armQuiet();
        },
        setupStarted() {
            if (done || stopped)
                return;
            pendingSetups += 1;
            armQuiet();
        },
        setupSettled() {
            if (done || stopped)
                return;
            pendingSetups = Math.max(0, pendingSetups - 1);
            armQuiet();
        },
        stop() {
            stopped = true;
            clearQuiet();
            if (fallbackTimer !== null) {
                clearTimer(fallbackTimer);
                fallbackTimer = null;
            }
        },
        fired() {
            return done;
        },
    };
}
