/**
 * 任务备份的域特化：列映射、时间线归属重算与回执补充。
 *
 * 通用骨架见 packages/addons/lib/backend/backup-core.js；本文件保留
 * 任务域特有的严格时间戳校验、迁移记录、旧类型标签与接取列告警。
 */
import { metaGet, metaSetIfAbsent } from "../db/db.js";
import { LEGACY_TYPE_TAGS, addTaskTagByName, tagsAvailable } from "../tagging/tagging.js";
import { identity, integer, rowFrom, text, textOrNull } from "../../lib/backend/backup-core.js";

const asNumOrNull = (value) => {
  if (value === undefined || value === null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

function taskValues(row) {
  const id = text(row && row.id).trim();
  if (!id) throw new Error("task.id 为空");
  const title = text(row.title);
  if (!title) throw new Error("task.title 为空：" + id);
  const updated = integer(row.updated_at, Date.now());
  return [
    id,
    title,
    text(row.description),
    text(row.status, "0"),
    integer(row.priority, 0),
    asNumOrNull(row.difficulty),
    text(row.review),
    text(row.table_id),
    row.timeline_key === undefined || row.timeline_key === null ? null : String(row.timeline_key),
    textOrNull(row.restart_key),
    text(row.publish_date),
    text(row.target_date),
    textOrNull(row.done_date),
    textOrNull(row.shutdown_date),
    textOrNull(row.dedupe_key),
    textOrNull(row.owner),
    row.claimed_at === undefined || row.claimed_at === null ? null : integer(row.claimed_at, 0),
    textOrNull(row.claim_token),
    integer(row.created_at, updated),
    updated,
    row.deleted_at === null || row.deleted_at === undefined ? null : integer(row.deleted_at, updated),
    Math.max(1, integer(row.rev, 1)),
  ];
}

function nodeValues(row) {
  const id = text(row && row.id).trim();
  if (!id) throw new Error("task_node.id 为空");
  const updated = integer(row.updated_at, Date.now());
  return [
    id,
    text(row.name, "未命名"),
    text(row.description),
    text(row.type, "0"),
    text(row.parent_id, "0"),
    text(row.path),
    integer(row.sort, 0),
    integer(row.depth, 0),
    integer(row.created_at, updated),
    updated,
    row.deleted_at === null || row.deleted_at === undefined ? null : integer(row.deleted_at, updated),
    Math.max(1, integer(row.rev, 1)),
  ];
}

function stamps(row) {
  for (const key of ["created_at", "updated_at", "rev"]) {
    if (!Number.isSafeInteger(row[key]) || (key === "rev" && row[key] < 1)) throw new Error("非法时间线字段：" + key);
  }
  if (row.deleted_at != null && !Number.isSafeInteger(row.deleted_at)) throw new Error("非法 deleted_at");
  return [row.created_at, row.updated_at, row.deleted_at ?? null, row.rev];
}

function workspaceValues(row) {
  return [
    identity(row.id, "task_workspace.id"),
    text(row.title),
    text(row.name),
    text(row.description),
    textOrNull(row.dir),
    ...stamps(row),
  ];
}

function workspaceLinkValues(row) {
  const workspaceId = identity(row.workspace_id, "task_workspace_link.workspace_id");
  const taskId = identity(row.task_id, "task_workspace_link.task_id");
  const expected = workspaceId + ":" + taskId;
  if (identity(row.id, "task_workspace_link.id") !== expected)
    throw new Error("WORKSPACE_LINK_ID_MISMATCH: link.id 必须等于 workspace_id + ':' + task_id");
  return [expected, workspaceId, taskId, ...stamps(row)];
}

function timelineValues(row) {
  return [identity(row.id, "task_timeline.id"), text(row.title), text(row.description), ...stamps(row)];
}

function linkValues(row) {
  const taskId = identity(row.task_id, "task_timeline_link.task_id");
  if (identity(row.id, "task_timeline_link.id") !== taskId) throw new Error("TIMELINE_LINK_ID_MISMATCH: link.id 必须等于 task_id");
  return [taskId, taskId, identity(row.timeline_id, "task_timeline_link.timeline_id"), ...stamps(row)];
}

const NODE_COLUMNS = ["id", "name", "description", "type", "parent_id", "path", "sort", "depth", "created_at", "updated_at", "deleted_at", "rev"];
const TIMELINE_COLUMNS = ["id", "title", "description", "created_at", "updated_at", "deleted_at", "rev"];
const TASK_COLUMNS = ["id", "title", "description", "status", "priority", "difficulty", "review", "table_id", "timeline_key", "restart_key", "publish_date", "target_date", "done_date", "shutdown_date", "dedupe_key", "owner", "claimed_at", "claim_token", "created_at", "updated_at", "deleted_at", "rev"];
const LINK_COLUMNS = ["id", "task_id", "timeline_id", "created_at", "updated_at", "deleted_at", "rev"];
const WORKSPACE_COLUMNS = ["id", "title", "name", "description", "dir", "created_at", "updated_at", "deleted_at", "rev"];
const WORKSPACE_LINK_COLUMNS = ["id", "workspace_id", "task_id", "created_at", "updated_at", "deleted_at", "rev"];

/** 表顺序与旧备份键顺序一致：节点、时间线、任务、时间线关联、工作区、工作区关联。 */
export const TABLES = [
  { table: "task_node", key: "taskNodes", columns: NODE_COLUMNS, convert: (row) => rowFrom(NODE_COLUMNS, nodeValues(row)) },
  { table: "task_timeline", key: "taskTimelines", columns: TIMELINE_COLUMNS, convert: (row) => rowFrom(TIMELINE_COLUMNS, timelineValues(row)) },
  { table: "task", key: "tasks", columns: TASK_COLUMNS, convert: (row) => rowFrom(TASK_COLUMNS, taskValues(row)) },
  { table: "task_timeline_link", key: "taskTimelineLinks", columns: LINK_COLUMNS, convert: (row) => rowFrom(LINK_COLUMNS, linkValues(row)) },
  { table: "task_workspace", key: "taskWorkspaces", columns: WORKSPACE_COLUMNS, convert: (row) => rowFrom(WORKSPACE_COLUMNS, workspaceValues(row)) },
  { table: "task_workspace_link", key: "taskWorkspaceLinks", columns: WORKSPACE_LINK_COLUMNS, convert: (row) => rowFrom(WORKSPACE_LINK_COLUMNS, workspaceLinkValues(row)) },
];

export function prepareImport(ctx) {
  const data = ctx.data;
  ctx.legacy = Number(data.schemaVersion) === 1;
  ctx.droppedDeps = Array.isArray(data.taskDeps) ? data.taskDeps.length : 0;
}

/** v1 没有时间线两张表，缺键按空表跳过，不报结构不完整。 */
export function legacySkip(table) {
  return (ctx) => ctx.legacy && (table === "task_timeline" || table === "task_timeline_link");
}

export function optionalTable(table) {
  return table === "task_workspace" || table === "task_workspace_link";
}

export function checkMigrationRecords(ctx) {
  const records = ctx.legacy ? [] : (ctx.data.timelineMigrationRecords ?? []);
  if (!Array.isArray(records) || records.some((r) => !r || typeof r.k !== "string" || !r.k.startsWith("task_timeline_migration:") || typeof r.v !== "string"))
    throw new Error("非法时间线迁移记录");
  ctx.migrationRecords = records;
}

function legacyCandidates(tasks) {
  const groups = new Map();
  for (const task of tasks) {
    const key = task.timeline_key;
    if (key === null || key === undefined || key === "") continue;
    const list = groups.get(String(key)) || [];
    list.push(String(task.id));
    groups.set(String(key), list);
  }
  return [...groups].map(([timelineKey, taskIds]) => ({
    timelineKey,
    taskIds,
    reason: taskIds.length === 1 && taskIds[0] === timelineKey ? "ambiguousSelfId" : "legacyGrouped",
    requiresApproval: true,
  }));
}

// 校验合并后的引用，而非只看输入包；newest/skip 可能保留本地墓碑。
function validateLinks(db, ids) {
  for (const id of ids) {
    const link = db.prepare("SELECT * FROM task_timeline_link WHERE id=?").get(id);
    if (!link) continue;
    const task = db.prepare("SELECT * FROM task WHERE id=?").get(link.task_id);
    const timeline = db.prepare("SELECT * FROM task_timeline WHERE id=?").get(link.timeline_id);
    if (!task || !timeline) throw new Error("TIMELINE_REFERENCE_NOT_FOUND: " + id + " -> " + link.timeline_id);
  }
}

/** 写入后：按最终 link 重算 timeline_key，处理迁移记录与旧类型标签。 */
export function afterWrite(ctx) {
  const db = ctx.db;
  const affectedTasks = new Set();
  const affectedTimelines = new Set();
  for (const { table, row } of ctx.changed) {
    if (table === "task" || table === "task_timeline_link") affectedTasks.add(table === "task" ? row.id : row.task_id);
    if (table === "task_timeline") affectedTimelines.add(row.id);
  }
  for (const id of affectedTimelines) {
    for (const link of db.prepare("SELECT task_id FROM task_timeline_link WHERE timeline_id=?").all(id)) affectedTasks.add(link.task_id);
  }
  validateLinks(db, affectedTasks);
  // v1 不把 key 翻译为关系；已有新版归属不被旧备份覆盖。v2 同样以最终 link 为准。
  for (const id of affectedTasks) {
    const link = db.prepare("SELECT * FROM task_timeline_link WHERE task_id=?").get(id);
    if (!link) continue;
    const timeline = db.prepare("SELECT * FROM task_timeline WHERE id=?").get(link.timeline_id);
    const task = db.prepare("SELECT * FROM task WHERE id=?").get(id);
    const key = link.deleted_at == null && timeline && timeline.deleted_at == null && task && task.deleted_at == null ? link.timeline_id : null;
    if (!task || task.timeline_key === key) continue;
    const taskChange = ctx.changed.find((record) => record.table === "task" && record.row.id === id);
    const local = taskChange?.existing;
    const projected = { ...task, timeline_key: key };
    // overwrite 同一旧包可能临时写回旧 key；最终业务内容相同时恢复本地版本，避免反复 bump。
    const unchanged = local && Object.keys(projected).filter((c) => c !== "updated_at" && c !== "rev").every((c) => projected[c] === local[c]);
    const updated = unchanged ? local.updated_at : Math.max(task.updated_at, local?.updated_at ?? 0, link.updated_at, timeline?.updated_at ?? 0) + 1;
    const rev = unchanged ? local.rev : Math.max(task.rev, local?.rev ?? 0) + 1;
    db.prepare("UPDATE task SET timeline_key=?,updated_at=?,rev=? WHERE id=?").run(key, updated, rev, id);
  }
  for (const record of ctx.migrationRecords) {
    const existing = metaGet(db, record.k);
    if (existing !== null && existing !== record.v) throw new Error("TIMELINE_MIGRATION_RECORD_CONFLICT: " + record.k);
    if (existing === null) metaSetIfAbsent(db, record.k, record.v);
  }
  for (const { table, row, original, existing, columns } of ctx.changed) {
    const stored = db.prepare("SELECT * FROM " + table + " WHERE id=?").get(row.id);
    if (existing && columns.every((c) => existing[c] === stored[c])) {
      ctx.counts[table].imported -= 1;
      ctx.counts[table].skipped += 1;
      ctx.imported -= 1;
      ctx.skipped += 1;
      continue;
    }
    if (table === "task") {
      const legacyName = LEGACY_TYPE_TAGS[String(original.type)];
      if (legacyName && tagsAvailable(db, ctx.api)) addTaskTagByName(db, row.id, legacyName, row.updated_at, "import");
    }
  }
}

export function successOf(ctx) {
  const db = ctx.db;
  const claimBroken = [];
  for (const { table, row } of ctx.changed) {
    if (table !== "task") continue;
    const stored = db.prepare("SELECT id,status,owner,claim_token FROM task WHERE id=?").get(row.id);
    if (!stored || String(stored.status) !== "4") continue;
    if (!stored.owner || !stored.claim_token) claimBroken.push(String(stored.id));
  }
  return {
    ok: ctx.failed === 0,
    imported: ctx.imported,
    skipped: ctx.skipped,
    failed: ctx.failed,
    tables: ctx.counts,
    claimWarnings: claimBroken.length
      ? [{
          code: "CLAIM_FIELDS_MISSING",
          message: "恢复的 " + claimBroken.length + " 条任务状态为「已接取」但缺少 owner/claim_token（旧备份无此列）：请用 tasks.get 核对后重新接取或关闭",
          ids: claimBroken,
        }]
      : [],
    timelineCandidates: ctx.legacy ? legacyCandidates(ctx.data.tasks) : [],
    message: ctx.droppedDeps
      ? "5.0.0 起任务依赖已移除，备份中的 " + ctx.droppedDeps + " 条 taskDeps 已忽略" + (ctx.legacy ? "；历史时间线候选需用户批准，未自动实体化" : "")
      : ctx.legacy ? "旧字段已保留；历史时间线候选需用户批准，未自动实体化" : "任务备份已原子恢复",
  };
}
