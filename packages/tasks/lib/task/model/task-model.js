// 模型助手：字段校验、状态码与行转换；行级 IO、notices 与幂等写已搬到 ../kernel.js。
import { idOf, dateText, taskOut, nodeMap } from "../../db/db.js";
import { configValues } from "../../infra/config.js";
import { tagIdsByNames, availableTagsText } from "../../tagging/tagging.js";
/**
 * 标签名校验：默认（form.autoCreateTags=true）未知名字会被补建；
 * 关掉开关后未知名字直接报错，并把可用标签列出来，调用方一次就能改成已存在的名字。
 */
export function requireKnownTagNames(db, tagNames) {
  if (!tagNames || !tagNames.length) return;
  const values = configValues(db);
  if (values["form.autoCreateTags"] !== false) return;
  const missing = tagIdsByNames(db, tagNames).missing;
  if (missing.length) {
    throw new Error(
      "标签不存在：" + missing.join("、") + "。" + availableTagsText(db, 20) +
      "。当前 form.autoCreateTags=false（写入时不自动创建标签）：可改用上面已有的标签名，" +
      "或在配置页打开「自动创建未知标签」（tasks.configSet key=form.autoCreateTags value=true）",
    );
  }
}

export const STATUSES = ["0", "1", "2", "3", "4"];
const SOURCES = { TASK_TABLE: "0", TASK_TIMELINE: "1", TASK_RESTART: "2" };
const PUT_TYPES = { STATUS: "0", PRIORITY: "1", TITLE: "2", DESCRIPTION: "3", REVIEW: "4", CLAIM: "5" };
export const STATUS_NAMES = { ACTIVE: "0", SHUTDOWN: "1", DONE: "2", RESTARTED: "3", CLAIMED: "4", open: "0", done: "2" };

export function asCode(value, names, allowed, label) {
  if (value === undefined || value === null || value === "") return null;
  let s = String(value);
  if (names && names[s] !== undefined) s = names[s];
  if (allowed.indexOf(s) < 0) throw new Error(label + " 取值非法：" + value);
  return s;
}

export function sourceCode(value) {
  if (value === undefined || value === null || value === "") return "0";
  if (SOURCES[String(value)] !== undefined) return SOURCES[String(value)];
  const s = String(value);
  if (["0", "1", "2"].indexOf(s) < 0) throw new Error("source 取值非法：" + value);
  return s;
}

export function putTypeCode(value) {
  if (value === undefined || value === null || value === "") return null;
  if (PUT_TYPES[String(value)] !== undefined) return PUT_TYPES[String(value)];
  const s = String(value);
  if (["0", "1", "2", "3", "4"].indexOf(s) < 0) throw new Error("type 取值非法：" + value);
  return s;
}

export { priorityForStatus } from "./task-priority.js";

export function clampDifficulty(value, fallback) {
  if (value === undefined || value === null || value === "") return fallback;
  const n = Number(value);
  if (!Number.isFinite(n)) throw new Error("difficulty 必须是数字");
  if (n < 0 || n > 5) throw new Error("difficulty 必须在 0..5");
  return n;
}

export function dateArg(value, label) {
  if (value === undefined || value === null || value === "") return null;
  const d = dateText(value);
  if (!d) throw new Error(label + " 不是有效日期：" + value);
  return d;
}

export function getTask(db, id) {
  const key = idOf(id);
  if (!key) return null;
  return db.prepare("SELECT * FROM task WHERE id=? AND deleted_at IS NULL").get(key) || null;
}

export function defaultTable(db) {
  const row = db.prepare(
    "SELECT * FROM task_node WHERE type='1' AND deleted_at IS NULL ORDER BY depth ASC, sort ASC LIMIT 1",
  ).get();
  if (!row) throw new Error("还没有任务表，请先在任务树中新建任务表");
  return row;
}

import { requireOwnedTable } from '../write/task-target.js';
export function requireTable(db, tableId) {
  return requireOwnedTable(db, tableId);
}

export function outOne(db, row) {
  return taskOut(row, nodeMap(db));
}
