/** 邮件域数据层：账户、文件夹、邮件、附件；密码只存 vault secretId。 */
import { defineTable, ensureTable } from "../../lib/backend/schema.js";
import { DRAFT_TABLE, ensureDraftSchema } from "./drafts.js";
import { DELIVERY_TABLE, ensureDeliverySchema } from "./delivery.js";

let clock = () => Date.now();
export function bindClock(fn) { clock = typeof fn === "function" ? fn : () => Date.now(); }
export function now() { return clock(); }
export function newId(p) { return p + "_" + now().toString(36) + Math.random().toString(36).slice(2, 8); }

const ACCOUNT_TABLE = defineTable({
  name: "mail_account",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "email", type: "TEXT", notNull: true },
    // 0.6.0 起账户先绑一个「集合与账号」，邮箱地址由集合的账号带出。
    { name: "account_set_id", type: "TEXT", notNull: true, default: "" },
    { name: "imap_host", type: "TEXT", notNull: true },
    { name: "imap_port", type: "INTEGER", notNull: true, default: 993 },
    { name: "imap_tls", type: "INTEGER", notNull: true, default: 1 },
    { name: "smtp_host", type: "TEXT", notNull: true },
    { name: "smtp_port", type: "INTEGER", notNull: true, default: 465 },
    { name: "smtp_tls", type: "INTEGER", notNull: true, default: 1 },
    { name: "username", type: "TEXT", notNull: true, default: "" },
    { name: "secret_id", type: "TEXT", notNull: true, default: "" },
    { name: "enabled", type: "INTEGER", notNull: true, default: 1 },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
});

const MAILBOX_TABLE = defineTable({
  name: "mail_mailbox",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "account_id", type: "TEXT", notNull: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "delimiter", type: "TEXT", notNull: true, default: "/" },
    { name: "role", type: "TEXT", notNull: true, default: "" },
    { name: "updated_at", type: "INTEGER", notNull: true },
  ],
  constraints: ["UNIQUE(account_id, name)"],
});

const MESSAGE_TABLE = defineTable({
  name: "mail_message",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "account_id", type: "TEXT", notNull: true },
    { name: "mailbox", type: "TEXT", notNull: true },
    { name: "uid", type: "INTEGER", notNull: true },
    { name: "message_id", type: "TEXT", notNull: true, default: "" },
    { name: "subject", type: "TEXT", notNull: true, default: "" },
    { name: "from_addr", type: "TEXT", notNull: true, default: "" },
    // 0.2.3 起 from_name 单独存发件人显示名（from_addr 只放地址）。
    { name: "from_name", type: "TEXT", notNull: true, default: "" },
    { name: "to_addr", type: "TEXT", notNull: true, default: "" },
    { name: "cc_addr", type: "TEXT", notNull: true, default: "" },
    { name: "date_at", type: "INTEGER", notNull: true },
    { name: "preview", type: "TEXT", notNull: true, default: "" },
    { name: "body", type: "TEXT", notNull: true, default: "" },
    // 0.2.5 起 body_at 记录正文下载时间：0 表示还没拉过。
    { name: "body_at", type: "INTEGER", notNull: true, default: 0 },
    // 0.5.0 起正文里的 HTML 单独落库：html_at>0 表示解析过 HTML。
    { name: "html", type: "TEXT", notNull: true, default: "" },
    { name: "html_at", type: "INTEGER", notNull: true, default: 0 },
    { name: "flags", type: "TEXT", notNull: true, default: "" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "body_truncated", type: "INTEGER", notNull: true, default: 0 },
    { name: "uid_validity", type: "INTEGER", notNull: true, default: 0 },
    { name: "reply_to", type: "TEXT", notNull: true, default: "" },
    { name: "thread_refs", type: "TEXT", notNull: true, default: "" },
  ],
  constraints: ["UNIQUE(account_id, mailbox, uid)"],
  indexes: [
    "CREATE INDEX IF NOT EXISTS idx_mail_msg_box ON mail_message(account_id, mailbox, date_at)",
    "CREATE INDEX IF NOT EXISTS idx_mail_msg_search ON mail_message(subject)",
  ],
});

const ATTACHMENT_TABLE = defineTable({
  name: "mail_attachment",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "message_id", type: "TEXT", notNull: true },
    { name: "filename", type: "TEXT", notNull: true },
    { name: "mime", type: "TEXT", notNull: true, default: "" },
    { name: "size", type: "INTEGER", notNull: true, default: 0 },
    // Content-ID 用于把 cid: 内联图映射回本地附件分段；inline 标记 BODYSTRUCTURE 的 inline。
    { name: "content_id", type: "TEXT", notNull: true, default: "" },
    { name: "inline", type: "INTEGER", notNull: true, default: 0 },
    { name: "section", type: "TEXT", notNull: true, default: "" },
  ],
  indexes: ["CREATE INDEX IF NOT EXISTS idx_mail_attachment_message ON mail_attachment(message_id)"],
});

/** 声明式表结构：建表、补列、索引都由此展开，供结构审计读取。 */
export const SCHEMA_TABLES = [ACCOUNT_TABLE, MAILBOX_TABLE, MESSAGE_TABLE, ATTACHMENT_TABLE, DRAFT_TABLE, DELIVERY_TABLE];

export function ensureSchema(db) {
  for (const table of SCHEMA_TABLES.slice(0, 4)) ensureTable(db, table);
  ensureDraftSchema(db);
  ensureDeliverySchema(db);
}

export function accountRow(r) { return r ? { id: r.id, name: r.name, email: r.email, accountSetId: r.account_set_id || "", imapHost: r.imap_host, imapPort: r.imap_port, imapTls: !!r.imap_tls, smtpHost: r.smtp_host, smtpPort: r.smtp_port, smtpTls: !!r.smtp_tls, username: r.username, secretId: r.secret_id, enabled: !!r.enabled, createdAt: r.created_at, updatedAt: r.updated_at } : null; }
export function messageRow(r) { return r ? { id: r.id, accountId: r.account_id, mailbox: r.mailbox, uid: r.uid, uidValidity: r.uid_validity, replyTo: r.reply_to, references: r.thread_refs, messageId: r.message_id, subject: r.subject, from: r.from_addr, fromName: r.from_name, to: r.to_addr, cc: r.cc_addr, dateAt: r.date_at, preview: r.preview, body: r.body, bodyAt: r.body_at, bodyTruncated: !!r.body_truncated, flags: r.flags, createdAt: r.created_at } : null; }
