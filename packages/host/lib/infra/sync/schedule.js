/**
 * 同步调度器：把「启动补同步 + 循环开关 + 间隔分钟数」收成一份可观察的状态。
 *
 * 设计约束（对应配置项 cloud.syncOnStartup / cloud.syncLoopEnabled / cloud.syncIntervalMinutes）：
 * - 全模块只保留一个定时器句柄，改配置先清后按新间隔重建，保存即生效、不需要重启宿主。
 * - 自动触发统一走调用方注入的 run()（宿主里就是 runSync），并发去重仍由 runSync 的 syncBusy 负责；
 *   调度器自己只拦「上一轮还没跑完又到点」的情况，并把跳过原因记进状态。
 * - 时钟与定时器可注入，单测用假时钟推进，不依赖真实等待。
 */
/** 循环间隔的下限（分钟）。1 分钟是当前 30 秒节奏的可接受替代。 */
export const MIN_INTERVAL_MINUTES = 1;
/** 循环间隔的上限（分钟）。一天之内足够覆盖低频场景，避免误填巨大值长期不再同步。 */
export const MAX_INTERVAL_MINUTES = 720;
/** 读取到非法间隔时回落的默认值。 */
export const DEFAULT_INTERVAL_MINUTES = 1;
/** 把任意输入收成 1–720 的整数；非法值回落到默认间隔而不是报错，避免配置脏值导致永不同步。 */
export function normalizeIntervalMinutes(raw) {
    const value = typeof raw === "number" ? raw : Number(raw);
    if (!Number.isFinite(value))
        return DEFAULT_INTERVAL_MINUTES;
    const minutes = Math.floor(value);
    if (minutes < MIN_INTERVAL_MINUTES || minutes > MAX_INTERVAL_MINUTES)
        return DEFAULT_INTERVAL_MINUTES;
    return minutes;
}
export function createSyncScheduler(deps) {
    const now = deps.now ?? (() => Date.now());
    const setTimer = deps.setTimer ?? ((fn, ms) => setTimeout(fn, ms));
    const clearTimer = deps.clearTimer ?? ((handle) => clearTimeout(handle));
    let timer = null;
    let running = false;
    let stopped = false;
    let startupDone = false;
    /** 已排定定时器所用的配置键，用来判断「配置没变就不打断当前倒计时」。 */
    let armKey = "";
    const status = {
        enabled: false,
        interval_minutes: DEFAULT_INTERVAL_MINUTES,
        next_run_at: null,
        last_trigger: null,
        last_trigger_at: null,
        last_trigger_ok: null,
        skipped_reason: null,
        startup_done: false,
    };
    function snapshot() {
        return { ...status };
    }
    function emitChange() {
        try {
            deps.onChange?.(snapshot());
        }
        catch (error) {
            deps.log?.("同步调度状态通知失败", error);
        }
    }
    function config() {
        const raw = deps.readConfig();
        return {
            onStartup: raw?.onStartup !== false,
            loopEnabled: raw?.loopEnabled !== false,
            intervalMinutes: normalizeIntervalMinutes(raw?.intervalMinutes),
        };
    }
    function disarm() {
        if (timer !== null) {
            clearTimer(timer);
            timer = null;
        }
        status.next_run_at = null;
        armKey = "";
    }
    function arm(minutes) {
        disarm();
        const delay = minutes * 60_000;
        armKey = String(minutes);
        status.next_run_at = now() + delay;
        timer = setTimer(() => {
            timer = null;
            void fire("interval");
        }, delay);
    }
    function reconfigure() {
        if (stopped)
            return;
        const cfg = config();
        status.interval_minutes = cfg.intervalMinutes;
        status.startup_done = startupDone;
        if (!cfg.loopEnabled) {
            disarm();
            status.enabled = false;
            status.skipped_reason = "loop_disabled";
            emitChange();
            return;
        }
        if (!deps.canSync()) {
            disarm();
            status.enabled = false;
            status.skipped_reason = "not_logged_in";
            emitChange();
            return;
        }
        status.enabled = true;
        if (status.skipped_reason === "loop_disabled" || status.skipped_reason === "not_logged_in" || status.skipped_reason === "startup_no_creds") {
            status.skipped_reason = null;
        }
        // 配置没变且定时器还在，就别打断倒计时；其余情况（改间隔、刚跑完、刚登录）都重排。
        if (timer !== null && armKey === String(cfg.intervalMinutes)) {
            emitChange();
            return;
        }
        arm(cfg.intervalMinutes);
        emitChange();
    }
    async function fire(reason) {
        if (stopped)
            return;
        if (running) {
            status.skipped_reason = "sync_busy";
            emitChange();
            return;
        }
        const cfg = config();
        if (reason === "interval" && !cfg.loopEnabled) {
            disarm();
            status.enabled = false;
            status.skipped_reason = "loop_disabled";
            emitChange();
            return;
        }
        if (!deps.canSync()) {
            disarm();
            status.enabled = false;
            status.skipped_reason = reason === "startup" ? "startup_no_creds" : "not_logged_in";
            emitChange();
            return;
        }
        running = true;
        status.last_trigger = reason;
        status.last_trigger_at = now();
        status.skipped_reason = null;
        emitChange();
        try {
            const result = await deps.run(reason);
            const skipped = Boolean(result && result.skipped);
            status.last_trigger_ok = !skipped;
            if (skipped)
                status.skipped_reason = "sync_busy";
        }
        catch (error) {
            status.last_trigger_ok = false;
            deps.log?.("自动同步失败（" + reason + "）", error);
        }
        finally {
            running = false;
            // 跑完再按最新配置排下一轮：改过间隔后不会残留旧节奏。
            reconfigure();
        }
    }
    return {
        start() {
            stopped = false;
            reconfigure();
        },
        stop() {
            stopped = true;
            disarm();
            status.enabled = false;
            status.next_run_at = null;
            emitChange();
        },
        reconfigure,
        onHostReady() {
            if (stopped || startupDone)
                return;
            startupDone = true;
            status.startup_done = true;
            const cfg = config();
            if (!cfg.onStartup) {
                status.skipped_reason = "startup_disabled";
                emitChange();
                return;
            }
            if (!deps.canSync()) {
                status.skipped_reason = "startup_no_creds";
                emitChange();
                return;
            }
            void fire("startup");
        },
        status: snapshot,
    };
}
