/** 邮件草稿：key 为草稿槽位，payload 存 JSON 原文。 */
import { defineTable, ensureTable } from "../../lib/backend/schema.js";

export const DRAFT_TABLE = defineTable({
  name: "mail_draft",
  columns: [
    { name: "key", type: "TEXT", primaryKey: true },
    { name: "payload", type: "TEXT", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
  ],
});

export function ensureDraftSchema(db) {
  ensureTable(db, DRAFT_TABLE);
}
