/**
 * 任务域内核：行级 IO、notices 包装与幂等写（createTask）。
 *
 * 这些助手原先挂在 lib/tasks.js 上，子模块为了拿 saveTaskRow / createTask 等
 * 反向 import 注册表，形成 tasks.js -> task-query/task-bulk -> tasks.js 的 ESM 循环。
 * 内核只依赖下游模块（model / target / transaction / tagging / db），任何子模块
 * 都可以安全 import 本文件；lib/tasks.js 改为 import 并再导出，对外导出面不变。
 */
import { idOf, now, newId, todayStr } from "../db/db.js";
import {
  normalizeTagIds,
  normalizeTagNames,
  requireTagRows,
  tagIdsByNames,
  ensureTagsByNames,
  tagsAvailable,
  replaceTaskTags,
  attachTags,
} from "../tagging/tagging.js";
import { timelineIdArg, requireTimeline, activeTimeline, timelineError, setMembership } from "../timeline/timeline-store.js";
import { difficultyMissingNotices, cleanDifficultyReceipt } from "./model/task-difficulty.js";
import { priorityForCreate } from "./model/task-priority.js";
import {
  requireKnownTagNames,
  STATUSES,
  STATUS_NAMES,
  asCode,
  sourceCode,
  clampDifficulty,
  dateArg,
  getTask,
  outOne,
} from "./model/task-model.js";
import { taskTransaction } from "./write/task-transaction.js";
import { setTaskWorkspaces, attachWorkspaces } from "../workspace/workspace-store.js";
import { validateTargetArgs, resolveTarget, requireOwnedTable } from "./write/task-target.js";
import { ownershipError, ownershipFields } from "./model/task-ownership-path.js";

// 模型层助手仍是单一实现，这里只再导出，供子模块从内核一处取齐。
export { requireKnownTagNames, STATUSES, STATUS_NAMES, asCode, sourceCode, putTypeCode, clampDifficulty, dateArg, getTask, defaultTable, requireTable, outOne } from "./model/task-model.js";
export { priorityForStatus } from "./model/task-priority.js";

/**
 * 标签域（dsh-workbench-tags）是可选能力：没装时任务照常读写，只是忽略标签参数，
 * 并在回执里带一条 notices，让调用方知道「标签没处理」而不是「任务没写成」。
 */
export const TAG_DOMAIN_NOTICE = {
  code: "tag_domain_missing",
  field: "tags",
  message: "标签模块没有安装，无法处理标签数据；本次已忽略 tags/tagIds/addTags/removeTags",
};

function hasTagArgs(source) {
  return source.tagIds !== undefined || source.tags !== undefined
    || source.addTagIds !== undefined || source.addTags !== undefined
    || source.removeTagIds !== undefined || source.removeTags !== undefined;
}

export function tagMissingNotices(source, available) {
  return available || !hasTagArgs(source) ? [] : [Object.assign({}, TAG_DOMAIN_NOTICE)];
}

export function withNotices(result, notices) {
  if (notices && notices.length) result.notices = notices;
  return result;
}

export function insertTaskRow(db, row) {
  db.prepare(
    "INSERT INTO task(id,title,description,status,priority,difficulty,review,table_id,timeline_key,restart_key,publish_date,target_date,done_date,shutdown_date,dedupe_key,created_at,updated_at,deleted_at,rev) " +
      "VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
  ).run(
    String(row.id),
    String(row.title),
    String(row.description || ""),
    String(row.status),
    Number(row.priority || 0),
    row.difficulty === undefined ? null : row.difficulty,
    String(row.review || ""),
    String(row.table_id),
    row.timeline_key === undefined ? null : row.timeline_key,
    row.restart_key === undefined ? null : row.restart_key,
    String(row.publish_date),
    String(row.target_date),
    row.done_date === undefined ? null : row.done_date,
    row.shutdown_date === undefined ? null : row.shutdown_date,
    row.dedupe_key === undefined ? null : row.dedupe_key,
    Number(row.created_at),
    Number(row.updated_at),
    row.deleted_at === undefined ? null : row.deleted_at,
    Number(row.rev || 1),
  );
}

export function saveTaskRow(db, row) {
  db.prepare(
    "UPDATE task SET title=?,description=?,status=?,priority=?,difficulty=?,review=?,table_id=?,timeline_key=?,restart_key=?,publish_date=?,target_date=?,done_date=?,shutdown_date=?,dedupe_key=?,owner=?,claimed_at=?,claim_token=?,updated_at=?,deleted_at=?,rev=? WHERE id=?",
  ).run(
    String(row.title),
    String(row.description || ""),
    String(row.status),
    Number(row.priority || 0),
    row.difficulty === undefined ? null : row.difficulty,
    String(row.review || ""),
    String(row.table_id),
    row.timeline_key === undefined ? null : row.timeline_key,
    row.restart_key === undefined ? null : row.restart_key,
    String(row.publish_date),
    String(row.target_date),
    row.done_date === undefined ? null : row.done_date,
    row.shutdown_date === undefined ? null : row.shutdown_date,
    row.dedupe_key === undefined ? null : row.dedupe_key,
    row.owner === undefined ? null : row.owner,
    row.claimed_at === undefined ? null : row.claimed_at,
    row.claim_token === undefined ? null : row.claim_token,
    Number(row.updated_at),
    row.deleted_at === undefined ? null : row.deleted_at,
    Number(row.rev || 1),
    String(row.id),
  );
}

export function emitChange(api, id, op, kind) {
  api.emit(kind || "tasks-changed", { id: String(id), op: op });
}

export function writeChange(db, row, op, origin, api, ts, kind) {
  emitChange(api, row.id, op, kind);
}

export function checkRequiredDates(row) {
  if (!row.publish_date) throw new Error("publishDate 不能为空");
  if (!row.target_date) throw new Error("targetDate 不能为空");
  if (row.target_date < row.publish_date) throw new Error("targetDate 不能早于 publishDate");
  if (row.done_date && row.done_date < row.publish_date) throw new Error("doneDate 不能早于 publishDate");
  if (row.shutdown_date && row.shutdown_date < row.publish_date) throw new Error("shutdownDate 不能早于 publishDate");
}

/** 当前任务挂着的标签 id（未删除）。 */
export function currentTaskTagIds(db, taskId) {
  return db.prepare("SELECT tag_id FROM tag_mapping WHERE item_type='task' AND item_id=? AND deleted_at IS NULL")
    .all(String(taskId)).map(function (r) { return String(r.tag_id); });
}

/**
 * 把「整体替换」与「增量增删」统一成一个期望标签集合。
 * 返回 null 表示这次不动标签。
 */
export function resolveTagPatch(db, cur, source, ts, origin, dryRun) {
  const hasReplace = source.tagIds !== undefined || source.tags !== undefined;
  const hasMerge = source.addTagIds !== undefined || source.addTags !== undefined
    || source.removeTagIds !== undefined || source.removeTags !== undefined;
  if (!hasReplace && !hasMerge) return null;
  if (hasReplace && hasMerge) throw new Error("tags/tagIds 是整体替换，不能与 addTags/removeTags 同时使用");
  if (hasReplace) {
    const ids = source.tagIds === undefined || source.tagIds === null ? [] : normalizeTagIds(source.tagIds);
    const names = source.tags === undefined || source.tags === null ? [] : normalizeTagNames(source.tags);
    requireKnownTagNames(db, names);
    if (ids.length) requireTagRows(db, ids);
    const out = ids.slice();
    const nameIds = dryRun ? tagIdsByNames(db, names).ids : ensureTagsByNames(db, names, ts, origin);
    for (const id of nameIds) if (out.indexOf(id) < 0) out.push(id);
    return out;
  }
  const addIds = source.addTagIds === undefined || source.addTagIds === null ? [] : normalizeTagIds(source.addTagIds);
  const addNames = source.addTags === undefined || source.addTags === null ? [] : normalizeTagNames(source.addTags);
  const rmIds = source.removeTagIds === undefined || source.removeTagIds === null ? [] : normalizeTagIds(source.removeTagIds);
  const rmNames = source.removeTags === undefined || source.removeTags === null ? [] : normalizeTagNames(source.removeTags);
  requireKnownTagNames(db, addNames.concat(rmNames));
  if (addIds.length) requireTagRows(db, addIds);
  const add = addIds.slice();
  const addByName = dryRun ? tagIdsByNames(db, addNames).ids : ensureTagsByNames(db, addNames, ts, origin);
  for (const id of addByName) if (add.indexOf(id) < 0) add.push(id);
  const drop = rmIds.slice();
  for (const id of (tagIdsByNames(db, rmNames).ids || [])) if (drop.indexOf(id) < 0) drop.push(id);
  const set = currentTaskTagIds(db, cur.id);
  for (const id of add) if (set.indexOf(id) < 0) set.push(id);
  return set.filter(function (id) { return drop.indexOf(id) < 0; });
}
/** bulk* 系列允许直接写的字段（与 tasks.update 的自由字段一致）。 */
export const PATCH_FIELDS = [
  "title", "description", "status", "priority", "difficulty", "review",
  "publishDate", "targetDate", "doneDate", "shutdownDate", "tableId", "tagIds", "tags",
  "addTagIds", "addTags", "removeTagIds", "removeTags",
];

export const DIFF_COLUMNS = [
  ["title", "title"], ["description", "description"], ["status", "status"],
  ["priority", "priority"], ["difficulty", "difficulty"], ["review", "review"], ["tableId", "table_id"],
  ["publishDate", "publish_date"], ["targetDate", "target_date"],
  ["doneDate", "done_date"], ["shutdownDate", "shutdown_date"],
];

// 标题不做唯一性校验：允许与其它任务同名，调用方用 id 区分（与标签名唯一是两条规则）。
export function createTask(db, args, origin, api, opts) {
  if (!opts?.skipTx) return taskTransaction(db, api, buffered => createTask(db, args, origin, buffered, {skipTx:true}));
  const validated = validateTargetArgs(db, args, api);
  const title = String(args.title === undefined || args.title === null ? "" : args.title).trim();
  if (!title) throw new Error("title 不能为空");
  const dedupeKey = String(args.dedupeKey === undefined || args.dedupeKey === null ? "" : args.dedupeKey).trim() || null;
  if (dedupeKey) {
    const matches = db.prepare("SELECT * FROM task WHERE dedupe_key=? AND deleted_at IS NULL ORDER BY created_at ASC").all(dedupeKey);
    if (matches.length > 1) throw ownershipError('DEDUPE_AMBIGUOUS', '幂等键对应多个存活任务：' + dedupeKey);
    const existing = matches[0];
    if (existing) {
      requireOwnedTable(db, existing.table_id);
      const task = outOne(db, existing);
      attachTags(db, api, task);
      const same = validated.hasId ? String(args.tableId) === task.tableId : JSON.stringify(validated.parts) === JSON.stringify(task.pathSegments.slice(1).map(n=>n.name));
      const notices = [...tagMissingNotices(args, tagsAvailable(db, api)), ...difficultyMissingNotices(args, task.difficulty)];
      cleanDifficultyReceipt(task);
      if (!same) notices.push({code:'DEDUPE_TARGET_MISMATCH',message:'返回已有任务实际归属，未移动任务或创建请求路径节点；纠正请调用 tasks.update(' + JSON.stringify({id:task.id,tableId:'目标表id'}) + ')'});
      return withNotices({ id: String(existing.id), task, ...ownershipFields(task), deduped: true, existing: true, createdNodes: [] }, notices);
    }
  }
  const source = sourceCode(args.source);
  let status = asCode(args.status, STATUS_NAMES, STATUSES, "status");
  if (status === null) status = "0";
  if (status === "3") throw new Error("创建任务时不能直接使用 RESTARTED 状态");
  if (source === "2") status = "0";

  const publishDate = dateArg(args.publishDate, "publishDate") || todayStr();
  const targetDate = dateArg(args.targetDate, "targetDate") || publishDate;
  let doneDate = dateArg(args.doneDate, "doneDate");
  let shutdownDate = dateArg(args.shutdownDate, "shutdownDate");
  let difficulty = clampDifficulty(args.difficulty, null);
  let priority = priorityForCreate(status, args.priority, source);

  if (status === "0") {
    if (difficulty !== null) {
      /* ACTIVE 也允许保留难度，兼容直接调用 */
    }
  } else if (status === "2") {
    if (!doneDate) doneDate = todayStr();
    if (difficulty === null) difficulty = 0;
    if (doneDate < publishDate) throw new Error("doneDate 不能早于 publishDate");
  } else if (status === "1") {
    if (!shutdownDate) shutdownDate = todayStr();
    if (shutdownDate < publishDate) throw new Error("shutdownDate 不能早于 publishDate");
  }
  // 关闭/完成的任务同样清零（见 priorityForStatus）；开启任务缺省 P1，不再有「P0 开启」。
  if (targetDate < publishDate) throw new Error("targetDate 不能早于 publishDate");

  let timelineKey = timelineIdArg(args, false);
  if (source === "0" && timelineKey) throw timelineError("TIMELINE_SOURCE_CONFLICT", "普通任务不接受时间线，请使用 source=1 或 taskTimelines.attach");
  let restartKey = idOf(args.restartKey || args.originTaskId);
  if (source === "1") {
    if (!timelineKey) throw timelineError("TIMELINE_ID_REQUIRED", "时间线任务必须提供 timelineId");
    requireTimeline(db, timelineKey);
  }
  if (source === "2") {
    if (!restartKey) throw new Error("重启任务必须提供 restartKey（原任务 id）");
    const originTask = getTask(db, restartKey);
    if (!originTask) throw new Error("原任务不存在：" + restartKey);
    const inherited = activeTimeline(db,restartKey);
    if (!inherited) throw timelineError('TIMELINE_REQUIRED_FOR_RESTART','请先手动建立并关联时间线，再重启',{taskId:restartKey,reason:'NO_ACTIVE_MEMBERSHIP',nextActions:['taskTimelines.create','taskTimelines.attach','tasks.create']});
    if (timelineKey && timelineKey !== inherited.id) throw timelineError('TIMELINE_INHERITANCE_CONFLICT','重启必须继承原任务时间线');
    timelineKey = inherited.id;
  }

  const { table, createdNodes } = resolveTarget(db, args, validated, origin, api);
  const tagIds = args.tagIds === undefined || args.tagIds === null ? null : normalizeTagIds(args.tagIds);
  // 允许直接传标签名（如 ["工作","紧急"]），缺失的标签按名补建。
  const tagNames = normalizeTagNames(args.tags);
  const tagOn = tagsAvailable(db, api);
  if (tagOn) {
    requireKnownTagNames(db, tagNames);
    if (tagIds) requireTagRows(db, tagIds);
  }

  const id = newId();
  if (source === "0") {
    timelineKey = null;
    restartKey = id;
  } else if (source === "1") {
    restartKey = id;
  } else {
    restartKey = restartKey;
  }

  const ts = now();
  const row = {
    id,
    title,
    description: String(args.description === undefined || args.description === null ? "" : args.description),
    status,
    priority,
    difficulty,
    review: String(args.review === undefined || args.review === null ? "" : args.review),
    table_id: String(table.id),
    timeline_key: timelineKey || null,
    restart_key: restartKey || null,
    publish_date: publishDate,
    target_date: targetDate,
    done_date: doneDate,
    shutdown_date: shutdownDate,
    dedupe_key: dedupeKey,
    created_at: ts,
    updated_at: ts,
    deleted_at: null,
    rev: 1,
  };
  checkRequiredDates(row);

  const body = function () {
    if (source === "2") {
      const active = db.prepare(
        "SELECT * FROM task WHERE restart_key=? AND status IN ('0','4') AND deleted_at IS NULL",
      ).all(restartKey);
      const shutdownTs = now();
      for (const old of active) {
        const next = Object.assign({}, old, { status: "1", priority: 0, shutdown_date: todayStr(), claim_token: null, updated_at: shutdownTs, rev: Number(old.rev) + 1 });
        saveTaskRow(db, next);
        writeChange(db, next, "update", origin, api, shutdownTs);
      }
      const shutdown = db.prepare(
        "SELECT * FROM task WHERE restart_key=? AND status='1' AND deleted_at IS NULL",
      ).all(restartKey);
      for (const old of shutdown) {
        const next = Object.assign({}, old, { status: "3", priority: 0, updated_at: shutdownTs, rev: Number(old.rev) + 1 });
        saveTaskRow(db, next);
        writeChange(db, next, "update", origin, api, shutdownTs);
      }
    }
    insertTaskRow(db, row);
    if (timelineKey) setMembership(db,id,timelineKey,origin,api,{ts,project:false,touched:opts?.touchedTimelines});
    if ((tagIds || tagNames.length) && tagOn) {
      const all = (tagIds || []).slice();
      for (const tagId of ensureTagsByNames(db, tagNames, ts, origin)) {
        if (all.indexOf(tagId) < 0) all.push(tagId);
      }
      replaceTaskTags(db, id, all, ts, origin);
    }
    if (args.workspaceIds !== undefined && args.workspaceIds !== null) {
      setTaskWorkspaces(db, id, args.workspaceIds, ts, origin, api);
    }
    writeChange(db, row, "create", origin, api, ts);
  };
  // skipTx 供 bulkCreate 在外层事务里复用；单条创建仍自己开事务。
  body();

  const task = outOne(db, row);
  attachTags(db, api, task);
  attachWorkspaces(db, [task]);
  return withNotices({ id: id, task: cleanDifficultyReceipt(task), ...ownershipFields(task), createdNodes, deduped: false }, [...tagMissingNotices(args, tagOn), ...difficultyMissingNotices(args, difficulty)]);
}
