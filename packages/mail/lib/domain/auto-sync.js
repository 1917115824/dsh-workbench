/**
 * 邮件自动同步：后台把"收信"从界面动作变成域内能力。
 *
 * 三件事：
 * 1. 调度：定时循环（默认，每账户独立到期）或 IMAP IDLE（服务器推 EXISTS）。
 * 2. 闸门：每一轮都先问 `vault.status`，保险箱锁着就整轮跳过——绝不为后台同步缓存明文密码。
 * 3. 通知：真正插入了新信才发 `mail.synced` 广播；再往宿主事件队列推一条 mail.messages-synced，
 *    由订阅方（消息插件）自己消费，本插件不判断谁装了、也不等消费结果。
 *
 * 设计见 `docs/邮件自动同步设计.md`。
 */
import { configValues } from "../infra/config.js";
import { IDLE_REFRESH_MS, openIdle } from "../infra/imap-idle.js";

const SCHED_TICK_MS = 5000; // 调度粒度：每 5 秒看一次谁到期，避免多账户同时握手
const START_DELAY_MS = 3000; // 应用启动后先让界面把首屏加载完
const MAX_BACKOFF_MS = 5 * 60 * 1000;

const defaults = { enabled: true, mode: "interval", intervalSec: 300, pageSize: 20, notify: true, onUnlock: true };

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function message(error) {
  return String((error && error.message) || error || "").slice(0, 200);
}

export function createAutoSync({ db, engine, api, log }) {
  const states = new Map(); // accountId -> { nextAt, lastAt, lastInserted, lastError, connected, mode }
  const status = { running: false, mode: "interval", skippedLocked: 0, lastAt: 0, busy: false };
  let timer = null;
  let startTimer = null;
  let idleStops = [];

  function config() {
    try {
      // 值来自宿主统一配置中心的缓存（bindHostConfig 已接好），这里不再碰数据库。
      const v = configValues();
      return {
        enabled: v["autosync.enabled"] !== false,
        mode: v["autosync.mode"] === "idle" ? "idle" : "interval",
        intervalSec: Math.min(Math.max(Number(v["autosync.intervalSec"]) || defaults.intervalSec, 60), 1800),
        pageSize: Math.min(Math.max(Number(v["list.pageSize"]) || defaults.pageSize, 10), 50),
        notify: v["autosync.notify"] !== false,
        onUnlock: v["autosync.onUnlock"] !== false,
      };
    } catch {
      return { ...defaults };
    }
  }
  function accounts() {
    try {
      return db.prepare("SELECT id,name,email FROM mail_account WHERE deleted_at IS NULL AND enabled=1 ORDER BY created_at").all();
    } catch {
      return [];
    }
  }
  function stateOf(id) {
    let st = states.get(id);
    if (!st) {
      st = { nextAt: 0, lastAt: 0, lastInserted: 0, lastError: "", connected: false, mode: "interval" };
      states.set(id, st);
    }
    return st;
  }
  async function vaultLocked() {
    try {
      const r = await api.call("vault.status", {});
      const v = r && r.result !== undefined ? r.result : r;
      return !v || v.locked !== false;
    } catch {
      // 状态读不到按锁定处理：fail-closed，绝不因为保险箱插件不在就裸连 IMAP。
      return true;
    }
  }

  /**
   * 同步一个账户的收件箱。
   *
   * 闸门放在这里而不是调度器里：无论是定时循环、IDLE 推送还是界面手动触发，都先问一次保险箱，
   * 锁着就整轮跳过。这样「后台不缓存密码」是结构保证，而不是调用方的自觉。
   */
  async function syncNew(acc, cfg) {
    if (await vaultLocked()) {
      status.skippedLocked += 1;
      return { inserted: 0, exists: 0, locked: true };
    }
    const probe = await engine.probeRecent(acc.id, "INBOX");
    const grew = probe.uidNext > 0 ? probe.uidNext - 1 > probe.localUid : probe.exists > probe.localCount;
    if (!grew) return { inserted: 0, exists: probe.exists };
    const res = await engine.sync(acc.id, { mailbox: "INBOX", limit: cfg.pageSize });
    if (res.inserted > 0) await announce(acc, res, cfg);
    return { inserted: res.inserted, exists: res.exists };
  }

  async function announce(acc, res, cfg) {
    api.emit("mail.synced", {
      accountId: acc.id,
      mailbox: res.mailbox,
      inserted: res.inserted,
      exists: res.exists,
    });
    // 通知走宿主事件队列：mail 只管把「哪些新信到了」推出去，不关心谁在消费，
    // 也不判断消息插件装没装——没有订阅者时队列会把事件直接落 done。
    if (!cfg.notify) return;
    if (!api.events || typeof api.events.push !== "function") return;
    let rows = [];
    try {
      rows = db
        .prepare(
          "SELECT subject,from_name,from_addr,uid FROM mail_message WHERE account_id=? AND mailbox=? AND uid>0 ORDER BY uid DESC LIMIT 3",
        )
        .all(acc.id, res.mailbox);
    } catch {
      rows = [];
    }
    const latest = rows[0];
    try {
      api.events.push("mail.messages-synced", {
        accountId: acc.id,
        accountName: acc.name || acc.email,
        mailbox: res.mailbox,
        inserted: res.inserted,
        exists: res.exists,
        // 同一批新信只提醒一次：uid 最大的那封变了才会生成新键。
        latestUid: latest?.uid || res.exists || 0,
        messages: rows.map((r) => ({
          subject: r.subject || "",
          fromName: r.from_name || "",
          fromAddr: r.from_addr || "",
          uid: r.uid,
        })),
      });
    } catch (error) {
      log("mail: 投递新邮件事件失败", message(error));
    }
  }

  function dueAccounts(cfg) {
    const now = Date.now();
    const due = [];
    for (const acc of accounts()) {
      const st = stateOf(acc.id);
      if (now < st.nextAt) continue;
      st.nextAt = now + cfg.intervalSec * 1000;
      due.push(acc);
    }
    return due;
  }

  async function runAccount(acc, cfg) {
    const st = stateOf(acc.id);
    try {
      const res = await syncNew(acc, cfg);
      st.lastAt = Date.now();
      st.lastInserted = res.inserted;
      st.lastError = "";
      status.lastAt = st.lastAt;
    } catch (error) {
      st.lastError = message(error);
      // 失败下次早点再试，但别让坏账户每分钟撞一次服务器。
      st.nextAt = Date.now() + Math.min(cfg.intervalSec * 2000, MAX_BACKOFF_MS);
      log("mail: 自动同步失败", acc.name || acc.email, st.lastError);
    }
  }

  async function tickInterval() {
    if (status.busy) return;
    status.busy = true;
    try {
      const cfg = config();
      if (!cfg.enabled || status.mode !== "interval") return;
      for (const acc of dueAccounts(cfg)) await runAccount(acc, cfg);
    } finally {
      status.busy = false;
    }
  }

  // IDLE 模式下仍按 intervalSec 跑一次探测：服务器漏推、连接被中间设备静默掐断都能兜住。
  async function tickBackstop(cfg) {
    if (status.busy) return;
    status.busy = true;
    try {
      for (const acc of dueAccounts(cfg)) await runAccount(acc, cfg);
    } finally {
      status.busy = false;
    }
  }

  function startIdleAccount(acc, cfg, stopSignal) {
    const st = stateOf(acc.id);
    st.mode = "idle";
    void (async () => {
      let backoff = 5000;
      while (!stopSignal.stopped && st.mode === "idle") {
        try {
          // 长连接要靠密码建连：解锁前先安静等待，别让每轮都记一条"认证失败"。
          if (await vaultLocked()) {
            await sleep(Math.min(cfg.intervalSec * 1000, 60000));
            continue;
          }
          const cred = await engine.sessionFor(acc.id);
          const watcher = await openIdle(cred.account, cred.secret, "INBOX");
          st.connected = true;
          st.lastError = "";
          backoff = 5000;
          await watcher.select();
          for (;;) {
            const { timedOut } = await watcher.waitForNew({ timeoutMs: IDLE_REFRESH_MS });
            // 25 分钟无事发生：主动重连，避免连接被中间设备静默掐断。
            if (timedOut) break;
            await runAccount(acc, cfg);
          }
          await watcher.close();
        } catch (error) {
          st.connected = false;
          st.lastError = message(error);
          if (stopSignal.stopped) return;
          log("mail: IDLE 连接中断，稍后重连", acc.name || acc.email, st.lastError);
          await sleep(backoff);
          backoff = Math.min(backoff * 2, MAX_BACKOFF_MS);
        }
      }
    })();
  }

  /**
   * 立刻同步一轮（不等下一个到期时间）。
   *
   * 触发场景：保险箱刚被解锁——这时候才拿得到密码，早点同步比等定时器体感好。
   * 正在跑就跳过，保证同一时刻只有一轮在打服务器。
   */
  async function syncNow(reason) {
    if (status.busy) return { skipped: true, reason: "busy" };
    const cfg = config();
    if (!cfg.enabled) return { skipped: true, reason: "disabled" };
    if (await vaultLocked()) return { skipped: true, reason: "locked" };
    status.busy = true;
    let inserted = 0;
    try {
      const list = accounts();
      for (const acc of list) {
        await runAccount(acc, cfg);
        inserted += Number(stateOf(acc.id).lastInserted) || 0;
      }
      log("mail: 触发即时同步（" + String(reason || "manual") + "），账户 " + list.length + " 个，新信 " + inserted + " 封");
      return { accounts: list.length, inserted: inserted };
    } finally {
      status.busy = false;
    }
  }

  /**
   * 保险箱解锁触发的即时同步：先看 autosync.onUnlock 开关。
   *
   * 关掉时直接返回跳过结果、不进入 syncNow——不连服务器、不置 busy、也不写新信。
   * 配置读不到时按默认 true 走，避免一次读库异常把即时同步永久关掉。
   */
  function syncOnUnlock(reason) {
    if (!config().onUnlock) return Promise.resolve({ skipped: true, reason: "unlock-sync-off" });
    return syncNow(reason);
  }

  function start() {
    restart();
  }
  function stop() {
    if (timer) clearInterval(timer);
    if (startTimer) clearTimeout(startTimer);
    timer = null;
    startTimer = null;
    idleStops.forEach((s) => {
      s.stopped = true;
    });
    idleStops = [];
    status.running = false;
  }
  function restart() {
    stop();
    const cfg = config();
    status.mode = cfg.mode;
    if (!cfg.enabled) {
      log("mail: 自动同步已关闭");
      return;
    }
    status.running = true;
    startTimer = setTimeout(() => {
      // 定时循环与 IDLE 共用同一个按到期时间排队的探测器；IDLE 模式下它是兜底。
      timer = setInterval(() => {
        if (status.mode === "idle") void tickBackstop(config());
        else void tickInterval();
      }, SCHED_TICK_MS);
      if (status.mode === "interval") void tickInterval();
      else {
        for (const acc of accounts()) {
          const stopSignal = { stopped: false };
          idleStops.push(stopSignal);
          startIdleAccount(acc, cfg, stopSignal);
        }
        void tickBackstop(cfg);
      }
    }, START_DELAY_MS);
    log("mail: 自动同步已启动", cfg.mode, cfg.intervalSec + "s");
  }
  function statusReport() {
    const cfg = config();
    return {
      enabled: cfg.enabled,
      mode: cfg.mode,
      intervalSec: cfg.intervalSec,
      running: status.running,
      skippedLocked: status.skippedLocked,
      lastAt: status.lastAt,
      accounts: accounts().map((acc) => {
        const st = stateOf(acc.id);
        return {
          id: acc.id,
          name: acc.name || acc.email,
          mode: st.mode,
          connected: st.connected,
          lastAt: st.lastAt,
          lastInserted: st.lastInserted,
          lastError: st.lastError,
        };
      }),
    };
  }
  return { start, stop, restart, statusReport, syncNew, syncNow, syncOnUnlock };
}

/**
 * 只读状态：界面上要能看到"自动同步开没开、上一次什么时候成功、有没有因为保险箱锁着被跳过"。
 * 刻意不给任何写操作——开关和间隔都走 mail.configSet，避免两套配置入口。
 */
const SKIP_REASONS = {
  busy: "已有一轮同步在跑",
  disabled: "自动同步已关闭",
  locked: "保险箱仍锁着",
  "unlock-sync-off": "配置里关闭了「解锁保险箱后立即同步」",
};
function skipReason(reason) {
  return SKIP_REASONS[reason] || String(reason || "");
}

export function registerAutoSyncActions(api, autoSync) {
  // 订阅查询入口：宿主每轮 drain 先问一次「此刻订阅哪些事件」，再决定是否投给 mail.onEvent。
  // 读配置而不是缓存：用户一关「解锁保险箱后立即同步」，下一次投递就按新集合来。
  api.action("mail.eventSubscriptions", {
    // 与 mail.onEvent 同一权限边界：只允许宿主以 plugin 来源调用。
    origins: ["plugin"],
    description:
      "内部订阅查询入口（由宿主事件队列按轮调用，不是给 agent/界面用的）：返回邮件域此刻需要接收的事件类型集合。自动同步或「解锁保险箱后立即同步」关闭时返回空集合。",
    input: { type: "object", properties: {}, additionalProperties: false },
    execute: () => {
      try {
        const v = configValues();
        const on = v["autosync.enabled"] !== false && v["autosync.onUnlock"] !== false;
        return { types: on ? ["vault.unlocked"] : [] };
      } catch (error) {
        // 配置还没就绪时按默认订阅处理：宁可多收一条事件，也不要漏掉解锁补齐。
        api.log("mail: 读取订阅配置失败，按默认订阅处理", String((error && error.message) || error));
        return { types: ["vault.unlocked"] };
      }
    },
    render: (r) => {
      const types = (r && r.types) || [];
      return types.length ? "订阅事件：" + types.join("、") : "此刻不订阅事件";
    },
  });

  api.action("mail.onEvent", {
    // 只允许插件来源：由宿主事件队列投递，agent/界面调不到。
    origins: ["plugin"],
    description:
      "内部事件入口（由宿主事件队列投递，不是给 agent/界面用的）：宿主把本插件订阅的所有事件都投到这里，按 args.type 分派。当前处理 vault.unlocked——保险箱解锁后立刻同步一轮收件箱，不必等定时器；「解锁保险箱后立即同步」关掉、自动同步关闭、正在同步或仍锁着时跳过并给出原因。",
    input: {
      type: "object",
      properties: {
        eventId: { type: "string", description: "宿主事件 id（记进日志便于溯源）" },
        type: { type: "string", description: "事件类型，例如 vault.unlocked" },
      },
    },
    execute: (args) => {
      const type = String((args && args.type) || "");
      if (type !== "vault.unlocked") return { ok: true, handled: false, type, ignored: true };
      return autoSync
        .syncOnUnlock("vault-unlocked:" + String((args && args.eventId) || ""))
        .then((r) => Object.assign({ ok: true, handled: true, type }, r));
    },
    render: (r) => {
      if (!r || r.ignored) return "已忽略未处理的事件";
      if (r.skipped) return "跳过即时同步：" + skipReason(r.reason);
      return "已即时同步：" + (r.accounts || 0) + " 个账户，新信 " + (r.inserted || 0) + " 封";
    },
  });

  api.action("mail.autoSyncStatus", {
    description: "只读：邮件自动同步的开关、方式、上次成功时间与每账户状态（受保险箱锁定影响时 counted 在 skippedLocked）",
    input: { type: "object", properties: {}, additionalProperties: false },
    execute: () => autoSync.statusReport(),
    render: (r) => {
      const mode = r.mode === "idle" ? "IMAP 推送" : "定时循环";
      const why = r.enabled ? mode : "已关闭";
      const locked = r.skippedLocked ? "；因保险箱锁定跳过 " + r.skippedLocked + " 次" : "";
      return "邮件自动同步：" + why + "，账户 " + (r.accounts || []).length + " 个" + locked + "。";
    },
  });
}
