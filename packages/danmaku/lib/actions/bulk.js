"use strict";

/**
 * 弹幕批量 action：bulkCreate / bulkUpdate / bulkRemove。
 *
 * 校验与写入逐条复用 actions/manage.js 的 createItem/updateItem/removeItem（库内查重、
 * 「弹幕不存在或已删除」判定、字段取值范围都在那里），这里只补批量语义：
 *  - 整批一个事务：全部成功才提交；任一条失败整批回滚，绝不半批落库；
 *  - 逐条回执 `{ index, id, ok, error }`，index 从 1 开始；失败时错误信息里按「第 N 条」列原因；
 *  - dryRun 预览在事务里真写一遍再回滚，因此校验、查重、rev 自增都是真的，但库里不留痕。
 *
 * rev 策略：与单条一致——一条弹幕每被成功写一次 rev +1。批量里同一 id 只允许出现一次，
 * 所以一条弹幕在一批里最多 +1；dryRun 回滚，rev 不变。
 */

import { tx } from "../db/db.js";
import { createItem, removeItem, updateItem } from "./manage.js";

/** 单批上限：与站点批量一致，避免一次调用长时间占住事务。 */
export const BULK_MAX = 200;

/** dryRun 用来回滚的哨兵错误，不对应任何业务失败。 */
const DRY_RUN_STOP = new Error("danmaku dry run stop");

function fail(message) {
  throw new Error(message);
}

function readList(value, field) {
  const list = Array.isArray(value) ? value : [];
  if (!list.length) fail(`${field} 必填且不能为空`);
  if (list.length > BULK_MAX) fail(`单批最多 ${BULK_MAX} 条弹幕（收到 ${list.length} 条）`);
  return list;
}

function pickId(raw) {
  return raw && raw.id ? String(raw.id) : "";
}

/** 把逐条原因拼成一条可读错误，并把逐条回执挂在 error.results 上供调用方取用。 */
function batchError(verb, results, dryRun) {
  const reasons = results
    .filter((item) => !item.ok)
    .map((item) => `第 ${item.index} 条：${item.error}`);
  const head = dryRun
    ? `批量${verb}预演未通过（未写库）`
    : `批量${verb}失败，已整批回滚（未写入任何弹幕）`;
  const error = new Error(`${head}：${reasons.join("；")}`);
  error.results = results;
  error.batch = true;
  return error;
}

/**
 * 逐条执行并收集回执：先在事务里跑完全部记录，再决定提交还是回滚。
 * 失败时不早退——继续跑完剩下的记录，好让用户一次看到全部原因。
 */
function runBatch(db, args, verb, count, runOne, idAt) {
  const dryRun = args.dryRun === true;
  const results = [];
  try {
    tx(db, () => {
      for (let i = 0; i < count; i += 1) {
        const index = i + 1;
        try {
          results.push({ index, id: runOne(i), ok: true });
        } catch (error) {
          results.push({
            index,
            id: idAt(i),
            ok: false,
            error: String((error && error.message) || error),
          });
        }
      }
      if (results.some((item) => !item.ok)) throw batchError(verb, results, dryRun);
      if (dryRun) throw DRY_RUN_STOP;
    });
  } catch (error) {
    if (error === DRY_RUN_STOP) return { dryRun: true, results };
    throw error;
  }
  return { dryRun: false, results };
}

export function bulkCreateItems(db, args) {
  const records = readList(args.records, "records");
  const batch = runBatch(
    db,
    args,
    "新增",
    records.length,
    (i) => createItem(db, records[i] || {}).item.id,
    (i) => pickId(records[i]),
  );
  const ids = batch.results.filter((item) => item.ok).map((item) => item.id);
  if (batch.dryRun) {
    return { dryRun: true, created: 0, wouldCreate: ids.length, ids, results: batch.results };
  }
  return { dryRun: false, created: ids.length, ids, results: batch.results };
}

export function bulkUpdateItems(db, args) {
  const updates = readList(args.updates, "updates");
  const seen = new Map();
  updates.forEach((raw, i) => {
    const id = pickId(raw);
    if (!id) fail(`第 ${i + 1} 条缺少 id`);
    if (seen.has(id)) {
      fail(
        `第 ${i + 1} 条与第 ${seen.get(id)} 条重复指向弹幕 ${id}：同一 id 在一批里只能出现一次，rev 才不会被连续加多次`,
      );
    }
    seen.set(id, i + 1);
  });
  const batch = runBatch(
    db,
    args,
    "更新",
    updates.length,
    (i) => {
      const patch = updates[i] || {};
      if (Object.keys(patch).filter((key) => key !== "id").length === 0) {
        fail("没有要修改的字段");
      }
      return updateItem(db, patch).item.id;
    },
    (i) => pickId(updates[i]),
  );
  const ids = batch.results.filter((item) => item.ok).map((item) => item.id);
  if (batch.dryRun) {
    return { dryRun: true, updated: 0, wouldUpdate: ids.length, ids, results: batch.results };
  }
  return { dryRun: false, updated: ids.length, ids, results: batch.results };
}

export function bulkRemoveItems(db, args) {
  const rawIds = readList(args.ids, "ids");
  const seen = new Set();
  const ids = rawIds.map((raw, i) => {
    const id = String(raw === null || raw === undefined ? "" : raw).trim();
    if (!id) fail(`第 ${i + 1} 条 id 为空`);
    if (seen.has(id)) fail(`第 ${i + 1} 条 id ${id} 重复：同一弹幕在一批里只能删一次`);
    seen.add(id);
    return id;
  });
  const batch = runBatch(
    db,
    args,
    "删除",
    ids.length,
    (i) => {
      removeItem(db, { id: ids[i] });
      return ids[i];
    },
    (i) => ids[i],
  );
  if (batch.dryRun) {
    return { dryRun: true, removed: 0, wouldRemove: ids.length, ids, results: batch.results };
  }
  return { dryRun: false, removed: ids.length, ids, results: batch.results };
}

/** 与 danmaku.create 对齐的字段声明；批量记录逐条按同一份 schema 校验。 */
const CREATE_PROPS = {
  body: { type: "string", description: "弹幕内容，空白折叠，最长 100 字" },
  tone: { type: "string", description: "颜色主题：normal/accent/success/warn/danger" },
  card: { type: "boolean", description: "背景开关：是否带卡片背景，默认 true" },
  fontSize: { type: "integer", minimum: 10, maximum: 48, description: "字号像素；省略或 null = 跟随全局" },
  speed: { type: "integer", minimum: 30, maximum: 800, description: "滚动速度 px/s；省略或 null = 跟随全局" },
  opacity: { type: "number", minimum: 0.15, maximum: 1, description: "不透明度；省略或 null = 跟随全局" },
  fontWeight: { type: "integer", description: "字重 400/500/600/700；省略 = 跟随全局" },
  fontFamily: { type: "string", description: "字体：空 = 系统，rounded = 圆体，serif = 衬线，mono = 等宽" },
  band: { type: "string", description: "泳道区域：空 = 跟随全局，full/upper/lower" },
  prefix: { type: "string", description: "可选前缀（如 emoji），最多 8 字" },
  chance: { type: "integer", minimum: 1, maximum: 5, description: "轮播权重 1–5，越大越常出现" },
};

/** 与 danmaku.update 对齐的可改字段。 */
const UPDATE_PROPS = Object.assign(
  {
    id: { type: "string", description: "要改的弹幕 id" },
    enabled: { type: "boolean", description: "是否参与轮播" },
  },
  CREATE_PROPS,
);

const RESULTS_NOTE = "逐条回执为 { index, id, ok, error }，index 从 1 开始；任一条失败整批回滚并列出全部原因";
const DRY_RUN_PROP = { type: "boolean", description: "只预演不写库；校验与查重照跑，结束后整体回滚" };

function summary(rows) {
  return rows.map((item) => `${item.index}. ${item.id}`).join("，");
}

export function registerBulkActions(api, deps) {
  const db = api.db;

  api.action("danmaku.bulkCreate", {
    description: `一次新增多条弹幕；整批单事务，全部成功才写入（${RESULTS_NOTE}）`,
    input: {
      type: "object",
      properties: {
        records: {
          type: "array",
          items: { type: "object", properties: CREATE_PROPS, required: ["body"], additionalProperties: false },
          description: `弹幕记录数组，单批最多 ${BULK_MAX} 条；同批内容不得重复`,
        },
        dryRun: DRY_RUN_PROP,
      },
      required: ["records"],
      additionalProperties: false,
    },
    execute: (args) => {
      const out = bulkCreateItems(db, args);
      if (!out.dryRun) deps.changed("bulkCreate", "");
      return out;
    },
    render: (r) =>
      r.dryRun
        ? `预览：将新增 ${r.wouldCreate} 条弹幕（未写库）：${summary(r.results)}`
        : `已新增 ${r.created} 条弹幕：${summary(r.results)}`,
  });

  api.action("danmaku.bulkUpdate", {
    description: `一次改多条弹幕；每条只传要改的字段，同一 id 一批只能出现一次（rev 每批最多 +1）；整批单事务（${RESULTS_NOTE}）`,
    input: {
      type: "object",
      properties: {
        updates: {
          type: "array",
          items: { type: "object", properties: UPDATE_PROPS, required: ["id"], additionalProperties: false },
          description: `更新数组，单批最多 ${BULK_MAX} 条；每条至少要有一个要改的字段`,
        },
        dryRun: DRY_RUN_PROP,
      },
      required: ["updates"],
      additionalProperties: false,
    },
    execute: (args) => {
      const out = bulkUpdateItems(db, args);
      if (!out.dryRun) deps.changed("bulkUpdate", "");
      return out;
    },
    render: (r) =>
      r.dryRun
        ? `预览：将更新 ${r.wouldUpdate} 条弹幕（未写库）：${summary(r.results)}`
        : `已更新 ${r.updated} 条弹幕：${summary(r.results)}`,
  });

  api.action("danmaku.bulkRemove", {
    description: `一次软删除多条弹幕（与单条 remove 同语义，删除后相同内容可重新添加）；已删除的 id 会明确报错（${RESULTS_NOTE}）`,
    input: {
      type: "object",
      properties: {
        ids: {
          type: "array",
          items: { type: "string" },
          description: `弹幕 id 数组，单批最多 ${BULK_MAX} 条；不得重复`,
        },
        dryRun: DRY_RUN_PROP,
      },
      required: ["ids"],
      additionalProperties: false,
    },
    execute: (args) => {
      const out = bulkRemoveItems(db, args);
      if (!out.dryRun) deps.changed("bulkRemove", "");
      return out;
    },
    render: (r) =>
      r.dryRun
        ? `预览：将删除 ${r.wouldRemove} 条弹幕（未写库）：${summary(r.results)}`
        : `已删除 ${r.removed} 条弹幕：${summary(r.results)}`,
  });
}
