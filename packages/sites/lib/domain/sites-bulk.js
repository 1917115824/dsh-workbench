/**
 * 站点批量创建：一次调用写多条站点，整批单事务、全成或全不成。
 *
 * 语义对齐 tasks.bulkCreate 与 storage.bulkDelete：
 * - 先整批校验，任意一条不合法即整批拒绝，错误带「第 N 条」定位，库内零写入；
 * - 校验通过后整批在一个事务里写，中途失败整体回滚，不留半成品；
 * - dryRun 只预演不落库，返回「将会创建」的预览；
 * - 成功只发一次 `sites-changed` 聚合事件，界面只刷新一次。
 *
 * 单条的校验与写入复用 ./sites.js 的 planSiteRecord / insertSiteRow，
 * 本文件只承载批量语义（条数上限、下标定位、整批标签门禁、聚合回执）。
 */

import { now } from "../db/db.js";
import { withTagSource, TAG_SOURCE } from "../tagging/source.js";
import { planSiteRecord, insertSiteRow, tagsOn } from "./sites.js";

/** 单批条数上限：与 sites.list 的 pageSize 上限一致，避免一次调用长时间锁库。 */
export var BULK_CREATE_MAX = 200;

function batchError(index, error) {
  var reason = String((error && error.message) || error || "未知错误");
  return new Error("第 " + (index + 1) + " 条记录不合法：" + reason);
}

function previewOf(plan) {
  return {
    siteName: plan.siteName,
    dirIds: plan.nodes.map(function (n) { return String(n.id); }),
    tagIds: plan.tags.map(function (t) { return String(t.id); }),
  };
}

/**
 * 批量创建站点。
 *
 * @param {object} db       本地库
 * @param {object} args     `{ records, dryRun? }`
 * @param {string} origin   调用来源
 * @param {object} api      域 API（只用于聚合事件）
 * @param {boolean} tagsAvailable 标签域是否可用
 * @returns {{created:number, sites:Array, dryRun?:boolean, wouldCreate?:number}}
 */
export function bulkCreateSites(db, args, origin, api, tagsAvailable) {
  var records = Array.isArray(args.records) ? args.records : [];
  if (!records.length) throw new Error("records 不能为空：至少提供一条站点记录");
  if (records.length > BULK_CREATE_MAX) {
    throw new Error("一次最多创建 " + BULK_CREATE_MAX + " 条站点，当前 " + records.length + " 条；请分批调用");
  }
  var dryRun = args.dryRun === true;

  // 整批先校验：任意一条不合法都在写入前抛错，保证「报错即零写入」，不依赖回滚兜底。
  var plans = records.map(function (record, index) {
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      throw batchError(index, new Error("记录必须是对象，形如 { siteName, description?, siteLinks?, dirIds, tagIds?, bindable? }"));
    }
    try {
      return planSiteRecord(db, record, tagsAvailable);
    } catch (error) {
      throw batchError(index, error);
    }
  });

  var ts = now();
  var ids = [];
  db.exec("BEGIN IMMEDIATE");
  try {
    // 标签来源门禁整批只判一次：单条 replaceTagMappings 走 insideSource 跳过重复检查。
    withTagSource(db, TAG_SOURCE, function () {
      for (var i = 0; i < plans.length; i++) {
        ids.push(insertSiteRow(db, plans[i], ts, origin, tagsAvailable, { insideSource: true }));
      }
    });
    db.exec(dryRun ? "ROLLBACK" : "COMMIT");
  } catch (error) {
    try {
      db.exec("ROLLBACK");
    } catch (rollbackError) {
      /* 回滚失败时保留原始错误，避免把真实原因盖掉 */
    }
    throw error;
  }

  if (dryRun) {
    return {
      dryRun: true,
      created: 0,
      wouldCreate: plans.length,
      sites: plans.map(function (plan) { return Object.assign({ dryRun: true }, previewOf(plan)); }),
    };
  }

  // 事件只在提交后发一次聚合形态：调用方按 ids 精确失效缓存，不必按条刷新 n 次。
  api.emit("sites-changed", { op: "bulkCreate", ids: ids, count: ids.length });
  return {
    created: ids.length,
    sites: plans.map(function (plan, index) {
      return Object.assign({ id: ids[index] }, previewOf(plan));
    }),
  };
}

function renderBulk(result) {
  if (!result) return "批量创建未返回结果";
  if (result.dryRun) {
    return "预演：将创建 " + result.wouldCreate + " 个站点（未写库）";
  }
  var names = (result.sites || []).map(function (s) { return s.siteName; });
  return "已创建 " + result.created + " 个站点：" + names.join("、");
}

export function registerSiteBulkActions(api) {
  var db = api.db;
  var tagsAvailable = function () { return tagsOn(api, db); };

  api.action("sites.bulkCreate", {
    description: "一次事务批量创建站点（整批全成或全不成）；records 每项字段与 sites.create 一致，dryRun 只预演不写库",
    input: {
      type: "object",
      properties: {
        records: {
          type: "array",
          maxItems: BULK_CREATE_MAX,
          items: {
            type: "object",
            properties: {
              siteName: { type: "string" },
              description: { type: "string" },
              siteLinks: { type: "array" },
              dirIds: { type: "array", items: { type: ["string", "number"] } },
              tagIds: { type: "array", items: { type: ["string", "number"] } },
              bindable: { type: ["number", "boolean"] },
            },
            required: ["siteName", "dirIds"],
          },
        },
        dryRun: { type: "boolean" },
      },
      required: ["records"],
    },
    examples: [{ records: [{ siteName: "示例站点", dirIds: ["<目录 id>"] }], dryRun: true }],
    execute: function (args, ctx) {
      return bulkCreateSites(db, args || {}, ctx.origin, api, tagsAvailable());
    },
    render: renderBulk,
  });
}
