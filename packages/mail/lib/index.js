/**
 * 邮箱、文件夹、本地邮件、SMTP 发信与 IMAP 抓信。
 * 当前版本：0.12.12（以 package.json 为准）。
 * 版本历史见 CHANGELOG.md。
 */
import { bindClock, ensureSchema } from "./db/db.js";
import { createRequire } from "node:module";

// 版本号只认 package.json：首页插件卡读的就是这里注册的 version。
const ADDON_VERSION = createRequire(import.meta.url)("../package.json").version;
import { createMail } from "./domain/mail.js";
import { registerMailActions } from "./domain/actions.js";
import { createAutoSync, registerAutoSyncActions } from "./domain/auto-sync.js";
import { bindHostConfig, configDecl, configValues, onConfigChange } from "./infra/config.js";
import { setFetchDebug } from "./infra/parts.js";

export const inject = ["workbench"];
let engine = null;
let autoSync = null;

export function setup(api) {
  if (typeof api.now === "function") bindClock(api.now);
  ensureSchema(api.db);
  // 配置读取改用宿主统一配置中心：先接住句柄与变更通知，后面的 action 与后台才读得到值。
  bindHostConfig(api);
  engine = createMail({ db: api.db, host: api, log: api.log });
  registerMailActions(api, engine);
  autoSync = createAutoSync({ db: api.db, engine, api, log: api.log });
  registerAutoSyncActions(api, autoSync);
  // 订阅不再在注册时登记：宿主每轮投递前调用 mail.eventSubscriptions 问「此刻订阅什么」，
  // 关掉「解锁保险箱后立即同步」下一条事件就立即不再投过来，不用重启。
  // 改开关、方式或间隔后立刻重新排期：不必重启宿主，也不必等下一轮。
  onConfigChange(() => autoSync.restart());
  autoSync.start();
  // 正文字段诊断只看配置项 debug.fetch；读配置失败时按关闭处理，绝不因为诊断拖累阅读。
  setFetchDebug(() => {
    try {
      return configValues()["debug.fetch"] === true;
    } catch {
      return false;
    }
  });
  try {
    engine.backfillHeaders();
  } catch (e) {
    api.log("mail: 历史信头重解失败", String(e && e.message ? e.message : e));
  }
  if (typeof api.registerSearchProvider === "function") api.registerSearchProvider({ domainId: "wb-addon-mail", search: (q, opts) => engine.search(q, opts) });
  api.log("mail domain ready", api.addon.version);
  return () => {
    if (autoSync) autoSync.stop();
  };
}

export function apply(ctx) {
  const host = ctx.workbench;
  if (!host) throw new Error("dsh-workbench 未加载：缺少 workbench 服务");
  ctx.effect(() => host.registerDomain({
    id: "wb-addon-mail",
    title: "邮件",
    description: "安全 IMAP 收信与文件夹同步，按需读正文、下载附件，保存本地草稿并通过 SMTP 回复或转发。",
    version: ADDON_VERSION,
    // 更新来源：宿主「插件」页按它查新版本并安装（只认官方 npm registry）。
    update: { source: "npm", package: "dsh-workbench-mail" },
    category: "comm",
    // 表性质按「数据能不能重建」判定：账户是真事实（手填配置 + 保险箱引用），必须进备份与云同步；
    // 文件夹、信头、附件行都是从 IMAP 重新同步即可重建的缓存，标 ephemeral——不进备份、不参与同步。
    // backupKey 仍保留在缓存表上：备份包里的旧段（messages/mailboxes）导入时靠它被精确剔除
    // （宿主 backup.ts 用「非持久表且 key 非空」算出 dropKeys），删掉 key 会让旧备份的段名没人认领。
    tables: [
      { name: "mail_account", persistence: "persistent", backupKey: "accounts" },
      { name: "mail_mailbox", persistence: "ephemeral", backupKey: "mailboxes" },
      { name: "mail_message", persistence: "ephemeral", backupKey: "messages" },
      { name: "mail_attachment", persistence: "ephemeral", backupKey: null },
      // 本地草稿与投递队列只在本机：不参与云同步，也不进备份。
      { name: "mail_draft", persistence: "ephemeral" },
      { name: "mail_delivery", persistence: "ephemeral" },
    ],
    // 事件授权清单：没在这里声明的类型既推不出去也订不上（宿主「事件队列」页按它对账）。
    events: {
      publishes: [
        {
          type: "mail.messages-synced",
          description: "自动同步拉到新邮件后推送：账户、邮箱、新增数量与该批邮件的主题/发件人摘要",
        },
      ],
      // 订阅改成运行时查询：订阅集合由 action 在每次投递展开前回答（随配置实时变化）。
      // 静态订阅数组已整体移除（破坏性变更，无兼容期）。
      subscriptionAction: "mail.eventSubscriptions",
    },
    // 内置自动化规则：注册即建规则（声明即授权），用户可启停、可手动运行，但删不掉也改不了触发与 action。
    automations: [
      {
        key: "daily-unread-digest",
        title: "每天 09:00 汇总未读邮件",
        description: "把本地已同步的未读邮件按收件箱列一份摘要；只读 mail.messageList，不发信也不改邮件状态。",
        trigger: { kind: "dailyAt", time: "09:00", tz: "Asia/Shanghai" },
        action: { name: "mail.messageList", args: { unread: true, limit: 20 } },
        defaultEnabled: true,
        editableArgs: true,
      },
    ],
    // 配置项声明交给宿主统一配置中心：值、方案与迁移都归宿主，插件只保留 ITEMS 事实源。
    config: configDecl(),
    // 参与云同步的只有邮件账户（地址、端口、保险箱引用与软删标记）；邮件正文、文件夹与附件都是
    // 本机缓存，换个设备重新同步更可靠。必须显式列清单：留空数组会被宿主当成「没声明」，
    // 于是回退成 tables 里的全部业务表。
    sync: { tables: [{ name: "mail_account" }] },
    // 提供落点：邮件详情动作条渲染 item.actions，别的插件可以把按钮挂进来。
    slots: ["item.actions"],
    slotHosts: ["item.actions"],
    views: [
      { id: "messages", title: { zh: "邮件", en: "Messages" } },
      { id: "compose", title: { zh: "写信", en: "Compose" } },
      { id: "accounts", title: { zh: "账户", en: "Accounts" } },
    ],
    capability: {
      requires: ["wb-addon-vault"],
      taskOwnership: { boundary: "发信用 mail.messageSend；需要跟进的处理项用 tasks.create。", query: "mail" },
      summary: "账户先绑保险箱里的账号集合，邮箱地址由集合账号带出，授权码只从该集合里选；按账户和文件夹浏览，支持本地搜索与界面按需服务器搜索；与原邮箱同步已读、移动和废纸篓，按需取正文与附件，从原信回复、全部回复或转发。",
      records: [{ kind: "message", title: "邮件", description: "账户、文件夹、信头和本地正文副本。", when: ["查看邮件", "发送纯文本邮件", "回复或转发原信"], notFor: ["附件上传", "OAuth2 登录"], primaryAction: "mail.messageSend", keyArgs: ["accountId", "to", "subject", "text"] }, { kind: "draft", title: "本地邮件草稿", description: "本机保存的待发邮件，只能从界面访问。", when: ["保存未发内容"], notFor: ["跨设备同步草稿"], primaryAction: "mail.draftSave", keyArgs: ["key", "text"] }],
      fields: [{ name: "accountId", type: "string", description: "账户 id" }, { name: "to", type: "array", description: "收件人邮箱数组" }, { name: "subject", type: "string", description: "主题" }, { name: "text", type: "string", description: "纯文本正文" }],
      notFor: ["不做 OAuth2", "agent 不可发送附件", "不永久删除远端邮件", "不参与工作台云同步"],
      notes: ["0.6.0 起账户先选保险箱「集合与账号」里的账号集合：邮箱地址由集合账号带出，授权码只能从同一个集合里选，账户行只存 account_set_id 与 secret_id。", "密码由保险箱托管；IMAP 仅在隐式 TLS 或 STARTTLS 成功后认证。", "默认搜索本地已同步信头；界面可指定账户和远端文件夹搜索主题和发件人。", "列表展示本地已知附件名。批量移入废纸篓和本页全部已读按确认时列出的账户与邮件执行。打开邮件不会自动下载附件。草稿仅存本机；界面可显式选取附件，agent 的 mail.messageSend 只发送纯文本。"],
    },
    // 只导出账户：文件夹与信头是缓存（tables 里已标 ephemeral），旧的 messages/mailboxes 段
    // 不再写入备份包，导入侧按 dropKeys 忽略。
    exportData: () => ({
      schemaVersion: 3,
      accounts: engine.listAccounts().items,
    }),
    importData: (payload, _ctx, options) => {
      const d = payload && typeof payload === "object" ? payload : {};
      const policy = ["newest", "skip", "overwrite"].includes(options && options.policy) ? options.policy : "newest";
      const report = { ok: true, imported: 0, skipped: 0, failed: 0, policy };
      const localAccounts = engine.listAccounts().items;
      for (const a of Array.isArray(d.accounts) ? d.accounts : []) {
        // 账户按邮箱地址判重：同一份备份导入两次不应再建第二个账户。
        try {
          const email = String((a && a.email) || "").trim().toLowerCase();
          const local = email ? localAccounts.find((row) => String(row.email || "").trim().toLowerCase() === email) : null;
          if (local) {
            const newer = Number(a.updatedAt) > Number(local.updatedAt);
            if (policy === "skip" || (policy === "newest" && !newer)) { report.skipped += 1; continue; }
            engine.updateAccount({ ...a, id: local.id });
            report.imported += 1;
            continue;
          }
          engine.createAccount(a);
          report.imported += 1;
        } catch {
          report.failed += 1;
        }
      }
      // 旧备份里的 configSchemes 不再落本插件：方案已归宿主 host_config_scheme，
      // 由宿主自己的备份清单搬运，这里忽略即可。
      report.ok = report.failed === 0;
      return report;
    },
    setup,
  }), "mail-domain");
}
export const MAIL_DOMAIN = "wb-addon-mail";
