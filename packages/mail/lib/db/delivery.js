/** 邮件投递箱：发送失败/待发送的记录只在本机保存。 */
import { defineTable, ensureTable } from "../../lib/backend/schema.js";

export const DELIVERY_TABLE = defineTable({
  name: "mail_delivery",
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "account_id", type: "TEXT", notNull: true },
    { name: "message_id", type: "TEXT", notNull: true },
    { name: "status", type: "TEXT", notNull: true },
    { name: "payload", type: "TEXT", notNull: true },
    { name: "reason", type: "TEXT", notNull: true, default: "" },
    { name: "created_at", type: "INTEGER", notNull: true },
  ],
  indexes: ["CREATE INDEX IF NOT EXISTS idx_mail_delivery_date ON mail_delivery(created_at DESC)"],
});

export function ensureDeliverySchema(db) {
  ensureTable(db, DELIVERY_TABLE);
}
