/**
 * 标签 action：纯本地读写，所有方法都不做网络请求。
 *
 * 对齐 _archive/sheepone-system/sheepone-tag：
 *  - GET /tag（分页、按 update_time desc）
 *  - POST /tag（name 非空；名称唯一，同名幂等返回已有 id）
 *  - DELETE /tag?id=（物理删改软删）
 *  - 前端额外依赖 GET /tag/search（旧后端缺失），这里补成本地搜索
 * tag_mapping 预留给后续 site 模块：tag_id × item_id × item_type。
 */

import { now, newId, idOf, tx, rowTag, formatTime } from "../db/db.js";
import { quickStats, statsReport, renderStats } from "../stats/stats.js";
import { configValues } from "../infra/config.js";
import { sourceGate } from "./sources.js";
import { setStyleTag, mergeTags } from "./tag-edit.js";
import { pageArgs } from "./paging.js";
import { tagReferences } from "./tag-refs.js";

/** 名称长度上限：配置可覆盖，读取失败回退 64。 */
function maxName(db) {
  const limit = Number(configValues(db)["form.maxNameLength"]);
  return Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 64;
}

function textArg(args) {
  const v = args.text !== undefined ? args.text : args.keyword !== undefined ? args.keyword : args.q;
  return String(v === undefined || v === null ? "" : v).trim();
}

function getTag(db, id) {
  const key = idOf(id);
  if (!key) return null;
  return db.prepare("SELECT * FROM tag WHERE id=? AND deleted_at IS NULL").get(key) || null;
}

function getTagByName(db, name) {
  return db.prepare("SELECT * FROM tag WHERE name=? AND deleted_at IS NULL").get(String(name)) || null;
}

// 未分组筛选的哨兵值：接口上用 "__none__"，与真实分组名区分开（分组名不允许以下划线开头）。
const UNGROUPED = "__none__";

/** 排序口径：updated（默认）/ name / count，其余取值回退默认，避免前端传错就整页报错。 */
function sortArg(args) {
  const raw = String((args && args.sort) || "").trim();
  if (raw === "name" || raw === "count") return raw;
  return "updated";
}

function listTags(db, args) {
  const { pageNumber, pageSize } = pageArgs(args || {});
  const text = textArg(args || {});
  const group = args && args.group !== undefined && args.group !== null ? String(args.group).trim() : "";
  const sort = sortArg(args);
  const where = ["t.deleted_at IS NULL"];
  const params = [];
  if (text) { where.push("instr(lower(t.name), lower(?)) > 0"); params.push(text); }
  if (group === UNGROUPED) where.push("COALESCE(t.group_name,'') = ''");
  else if (group) { where.push("COALESCE(t.group_name,'') = ?"); params.push(group); }
  const whereSql = where.join(" AND ");
  // 使用次数由子查询现算：标签删除是软删，映射也跟着软删，只用 tag_mapping 的存活行才准。
  const selectSql =
    "SELECT t.*, (SELECT COUNT(*) FROM tag_mapping m WHERE m.tag_id=t.id AND m.deleted_at IS NULL) AS mapping_count FROM tag t WHERE ";
  const orderSql = sort === "name"
    ? " ORDER BY t.name COLLATE NOCASE ASC"
    : sort === "count"
      ? " ORDER BY mapping_count DESC, t.updated_at DESC, t.created_at DESC"
      : " ORDER BY t.updated_at DESC, t.created_at DESC";
  const countStmt = db.prepare("SELECT COUNT(*) AS n FROM tag t WHERE " + whereSql);
  const total = Number(countStmt.get(...params).n || 0);
  const pageStmt = db.prepare(selectSql + whereSql + orderSql + " LIMIT ? OFFSET ?");
  const rows = pageStmt.all(...params, pageSize, (pageNumber - 1) * pageSize);
  const groups = db.prepare(
    "SELECT COALESCE(group_name,'') AS g, COUNT(*) AS n FROM tag WHERE deleted_at IS NULL GROUP BY COALESCE(group_name,'') ORDER BY g",
  ).all();
  return {
    current: pageNumber,
    size: pageSize,
    total: total,
    pages: total ? Math.ceil(total / pageSize) : 0,
    pageable: true,
    records: rows.map(function (row) {
      return Object.assign(rowTag(row), { count: Number(row.mapping_count || 0) });
    }),
    // 分组口径随列表一起回：筛选面板与分区头都靠它，不用前端自己聚合当前页。
    groups: groups.map(function (row) {
      return { name: String(row.g || ""), count: Number(row.n || 0) };
    }),
    text: text,
    sort: sort,
    group: group,
  };
}

/**
 * 新建标签。名称唯一（uk_tag_name 部分唯一索引，软删的不占位）：
 * 同名标签已存在时幂等返回已有 id，不重复建行、不重复写 change log。
 */
function createTag(db, args, origin, api) {
  const name = String(args && args.name !== undefined && args.name !== null ? args.name : "").trim();
  if (!name) throw new Error("标签名称不能为空");
  const limit = maxName(db);
  if (name.length > limit) throw new Error("标签名称不能超过 " + limit + " 个字符");
  const existing = getTagByName(db, name);
  if (existing) return { id: String(existing.id), tag: rowTag(existing), existing: true };
  const ts = now();
  const id = newId();
  try {
    db.prepare("INSERT INTO tag(id,name,created_at,updated_at,deleted_at,rev) VALUES(?,?,?,?,NULL,1)").run(id, name, ts, ts);
  } catch (e) {
    // 并发下同名标签可能刚被别的连接写入：唯一索引冲突时回查，保持幂等语义。
    const hit = getTagByName(db, name);
    if (hit) return { id: String(hit.id), tag: rowTag(hit), existing: true };
    throw e;
  }
  const row = getTag(db, id);
  api.emit("tags-changed", { id: id, op: "create", name: name });
  return { id: id, tag: rowTag(row) };
}

/** 重命名标签；名称唯一，改成其它标签已用的名字时报错（软删的同名标签不算占用）。 */
function updateTag(db, args, origin, api) {
  const id = idOf(args && (args.id || args.tagId));
  if (!id) throw new Error("id 不能为空");
  const row = getTag(db, id);
  if (!row) throw new Error("标签不存在：" + id);
  const name = String(args && args.name !== undefined && args.name !== null ? args.name : "").trim();
  if (!name) throw new Error("标签名称不能为空");
  const limit = maxName(db);
  if (name.length > limit) throw new Error("标签名称不能超过 " + limit + " 个字符");
  if (name === String(row.name)) return { id: id, tag: rowTag(row), changed: false };
  const taken = getTagByName(db, name);
  if (taken && String(taken.id) !== id) throw new Error("标签名称已存在：" + name + "（id=" + String(taken.id) + "）");
  const ts = now();
  try {
    db.prepare("UPDATE tag SET name=?, updated_at=?, rev=rev+1 WHERE id=?").run(name, ts, id);
  } catch (e) {
    const hit = getTagByName(db, name);
    if (hit && String(hit.id) !== id) throw new Error("标签名称已存在：" + name + "（id=" + String(hit.id) + "）");
    throw e;
  }
  const next = getTag(db, id);
  api.emit("tags-changed", { id: id, op: "update", name: name, prevName: String(row.name || "") });
  return { id: id, tag: rowTag(next), changed: true };
}

function deleteTag(db, args, origin, api) {
  const id = idOf(args && args.id);
  if (!id) throw new Error("id 不能为空");
  const row = getTag(db, id);
  if (!row) return { id: id, deleted: true, missing: true, removedMappings: 0 };
  const ts = now();
  const mappings = db.prepare("SELECT * FROM tag_mapping WHERE tag_id=? AND deleted_at IS NULL").all(id);
  tx(db, function () {
    db.prepare("UPDATE tag SET deleted_at=?, updated_at=?, rev=rev+1 WHERE id=?").run(ts, ts, id);
    db.prepare("UPDATE tag_mapping SET deleted_at=?, updated_at=?, rev=rev+1 WHERE tag_id=? AND deleted_at IS NULL").run(ts, ts, id);
    for (const m of mappings) {
      const tomb = Object.assign({}, m, { deleted_at: ts, updated_at: ts, rev: Number(m.rev) + 1 });
    }
    const tomb = Object.assign({}, row, { deleted_at: ts, updated_at: ts, rev: Number(row.rev) + 1 });
  });
  api.emit("tags-changed", { id: id, op: "delete", name: String(row.name || "") });
  return { id: id, deleted: true, missing: false, removedMappings: mappings.length };
}

function byIds(db, args) {
  let ids = args && args.ids !== undefined ? args.ids : args && args.id;
  if (typeof ids === "string") ids = ids.split(",");
  if (!Array.isArray(ids)) ids = [];
  const clean = [];
  for (const raw of ids) {
    const id = idOf(raw);
    if (id && clean.indexOf(id) < 0 && clean.length < 500) clean.push(id);
  }
  if (!clean.length) return { records: [] };
  const marks = clean.map(function () { return "?"; }).join(",");
  const rows = db.prepare("SELECT * FROM tag WHERE deleted_at IS NULL AND id IN (" + marks + ") ORDER BY updated_at DESC").all(...clean);
  return { records: rows.map(rowTag) };
}

function itemTypeArg(args) {
  const type = String(args && args.itemType !== undefined && args.itemType !== null ? args.itemType : "task").trim();
  if (!type) throw new Error("itemType 不能为空");
  if (type.length > 32) throw new Error("itemType 不能超过 32 个字符");
  return type;
}

function idListArg(raw, label) {
  let list = raw;
  if (typeof list === "string") list = list.split(",");
  if (!Array.isArray(list)) list = [];
  const out = [];
  for (const item of list) {
    const id = idOf(item);
    if (id && out.indexOf(id) < 0 && out.length < 500) out.push(id);
  }
  if (!out.length && label !== "tagIds") throw new Error(label + " 不能为空");
  return out;
}

function mapRow(row) {
  return {
    id: String(row.id),
    tagId: String(row.tag_id),
    itemId: String(row.item_id),
    itemType: String(row.item_type),
  };
}

function linkTags(db, args, origin, api) {
  const itemType = itemTypeArg(args);
  // 写入门禁：来源必须恰好注册一次（未注册 / 重复都抛带 code 的结构化错误）。
  sourceGate(db, itemType);
  const tagIds = idListArg(args.tagIds, "tagIds");
  const itemIds = idListArg(args.itemIds !== undefined ? args.itemIds : args.itemId, "itemIds");
  if (!tagIds.length) throw new Error("tagIds 不能为空");
  const ts = now();
  const linked = [];
  const skipped = [];
  tx(db, function () {
    for (const itemId of itemIds) {
      for (const tagId of tagIds) {
        const tag = getTag(db, tagId);
        if (!tag) throw new Error("标签不存在：" + tagId);
        const existing = db.prepare(
          "SELECT * FROM tag_mapping WHERE tag_id=? AND item_id=? AND item_type=? AND deleted_at IS NULL",
        ).get(tagId, itemId, itemType);
        if (existing) {
          skipped.push({ itemId: itemId, tagId: tagId });
          continue;
        }
        const deleted = db.prepare(
          "SELECT * FROM tag_mapping WHERE tag_id=? AND item_id=? AND item_type=? AND deleted_at IS NOT NULL ORDER BY updated_at DESC LIMIT 1",
        ).get(tagId, itemId, itemType);
        if (deleted) {
          db.prepare("UPDATE tag_mapping SET deleted_at=NULL, updated_at=?, rev=rev+1 WHERE id=?").run(ts, String(deleted.id));
          linked.push({ id: String(deleted.id), tagId: tagId, itemId: itemId });
        } else {
          const id = newId();
          db.prepare(
            "INSERT INTO tag_mapping(id,tag_id,item_id,item_type,created_at,updated_at,deleted_at,rev) VALUES(?,?,?,?,?,?,NULL,1)",
          ).run(id, tagId, itemId, itemType, ts, ts);
          linked.push({ id: id, tagId: tagId, itemId: itemId });
        }
      }
    }
  });
  if (linked.length) api.emit("tags-changed", { op: "link", itemType: itemType, count: linked.length });
  return { itemType: itemType, linked: linked.length, skipped: skipped.length, mappings: linked, skippedMappings: skipped };
}

function unlinkTags(db, args, origin, api) {
  const itemType = itemTypeArg(args);
  sourceGate(db, itemType);
  const itemIds = idListArg(args.itemIds !== undefined ? args.itemIds : args.itemId, "itemIds");
  const tagIds = args.tagIds === undefined ? [] : idListArg(args.tagIds, "tagIds");
  const ts = now();
  const where = ["item_type=?", "deleted_at IS NULL"];
  const params = [itemType];
  where.push("item_id IN (" + itemIds.map(function () { return "?"; }).join(",") + ")");
  for (const x of itemIds) params.push(x);
  if (tagIds.length) {
    where.push("tag_id IN (" + tagIds.map(function () { return "?"; }).join(",") + ")");
    for (const x of tagIds) params.push(x);
  }
  const stmt = db.prepare("SELECT * FROM tag_mapping WHERE " + where.join(" AND "));
  const rows = stmt.all.apply(stmt, params);
  if (!rows.length) return { itemType: itemType, unlinked: 0, missing: true };
  tx(db, function () {
    for (const row of rows) {
      db.prepare("UPDATE tag_mapping SET deleted_at=?, updated_at=?, rev=rev+1 WHERE id=?").run(ts, ts, String(row.id));
    }
  });
  api.emit("tags-changed", { op: "unlink", itemType: itemType, count: rows.length });
  return { itemType: itemType, unlinked: rows.length, missing: false, mappings: rows.map(mapRow) };
}

function tagsOfItems(db, args) {
  const itemType = itemTypeArg(args);
  const itemIds = args.itemId !== undefined || args.itemIds !== undefined
    ? idListArg(args.itemIds !== undefined ? args.itemIds : args.itemId, "itemIds")
    : [];
  const tagId = args.tagId === undefined || args.tagId === null ? null : idOf(args.tagId);
  const where = ["m.item_type=?", "m.deleted_at IS NULL", "t.deleted_at IS NULL"];
  const params = [itemType];
  if (itemIds.length) {
    where.push("m.item_id IN (" + itemIds.map(function () { return "?"; }).join(",") + ")");
    for (const x of itemIds) params.push(x);
  }
  if (tagId) {
    where.push("m.tag_id=?");
    params.push(tagId);
  }
  const rows = db.prepare(
    "SELECT m.item_id, t.id AS tag_id, t.name FROM tag_mapping m JOIN tag t ON t.id=m.tag_id WHERE " + where.join(" AND ") + " ORDER BY t.name",
  ).all(...params);
  const map = {};
  const order = [];
  for (const row of rows) {
    const key = String(row.item_id);
    if (!map[key]) { map[key] = []; order.push(key); }
    map[key].push({ id: String(row.tag_id), name: String(row.name) });
  }
  return {
    itemType: itemType,
    count: order.length,
    items: order.map(function (key) { return { itemId: key, tags: map[key] }; }),
  };
}

function renderList(result) {
  const r = result || {};
  const records = Array.isArray(r.records) ? r.records : [];
  if (!records.length) return "没有标签（共 0 个）";
  const lines = ["标签：共 " + r.total + " 个，第 " + r.current + "/" + (r.pages || 1) + " 页"];
  for (const t of records) {
    lines.push("- " + t.name + " | id=" + t.id + " | 创建于 " + t.createTime);
  }
  return lines.join("\n");
}

function renderOne(result) {
  const t = result && result.tag;
  if (t) return "已创建标签：" + t.name + "（" + t.id + "）";
  return JSON.stringify(result, null, 2);
}

export function registerTagActions(api) {
  const action = api.action;

  action("tags.list", {
    description: "分页列出标签，按更新时间倒序；text 可按名称模糊搜索",
    input: {
      type: "object",
      properties: {
        pageNumber: { type: "number", description: "页码，从 1 开始，默认 1" },
        pageSize: { type: "number", description: "每页数量，默认 18，最大 200" },
        text: { type: "string", description: "标签名称模糊搜索" },
        group: { type: "string", description: "按分组过滤；空串=全部分组，__none__=只看未分组" },
        sort: { type: "string", enum: ["updated", "name", "count"], description: "排序口径，默认 updated（更新时间倒序）" },
      },
    },
    execute: function (args, ctx) {
      return listTags(api.db, args);
    },
    render: renderList,
  });

  action("tags.search", {
    description: "按名称搜索标签（tags.list 的别名，兼容旧 /tag/search）",
    input: {
      type: "object",
      properties: {
        text: { type: "string", description: "标签名称关键字" },
        pageNumber: { type: "number" },
        pageSize: { type: "number" },
      },
    },
    execute: function (args, ctx) {
      return listTags(api.db, args);
    },
    render: renderList,
  });

  action("tags.stats", {
    description: "标签轻量计数：标签总数、已用、未用、关联条数、覆盖对象数",
    input: { type: "object", properties: {} },
    execute: function () { return quickStats(api.db); },
    render: function (r) {
      return "标签 " + r.tags + " 个：已用 " + r.used + "、未用 " + r.unused + "；关联 " + r.mappings + " 条，覆盖 " + r.items + " 个对象。";
    },
  });

  action("tags.statsReport", {
    description: "标签统计报表：使用分布、Top 标签、对象类型、增长趋势、沉睡/最近使用",
    input: {
      type: "object",
      properties: {
        range: { type: "string", enum: ["7d", "30d", "90d", "365d", "all"], description: "默认 30d" },
        from: { type: "string", description: "YYYY-MM-DD，与 to 同时提供" },
        to: { type: "string", description: "YYYY-MM-DD，默认今天" },
        top: { type: "number", description: "明细条数，向下取整并夹取 1–100，默认 10；沉睡最多 20 条，最近使用最多 10 条" },
        topTagsLimit: { type: "number", description: "仅 Top 标签条数，向下取整并夹取到 1–200；省略或非有限数时默认 100，不影响沉睡/最近使用" },
      },
    },
    examples: [{ range: "30d", top: 10 }],
    execute: function (args) { return statsReport(api.db, args || {}); },
    render: renderStats,
  });

  action("tags.create", {
    description: "创建标签；名称为空会报错；标签名唯一（uk_tag_name，软删除的不占位），同名再调会幂等返回已有 id（existing=true），不会新建第二条",
    input: {
      type: "object",
      required: ["name"],
      properties: { name: { type: "string", description: "标签名称，默认上限 64 字符（配置可调整）" } },
    },
    execute: function (args, ctx) {
      return createTag(api.db, args, ctx.origin, api);
    },
    render: renderOne,
  });

  action("tags.update", {
    description: "重命名标签；新名字被别的存活标签占用时报错并返回占用者 id（软删的同名标签不占位）；关联数据保持不变",
    input: {
      type: "object",
      required: ["id", "name"],
      properties: {
        id: { type: "string", description: "标签 id" },
        tagId: { type: "string", description: "id 的别名" },
        name: { type: "string", description: "新名称，必填，默认上限 64 字符（配置可调整）" },
      },
    },
    examples: [{ id: "3", name: "工作台" }],
    execute: function (args, ctx) { return updateTag(api.db, args || {}, ctx.origin, api); },
    render: function (r) {
      if (r && r.changed) return "已重命名标签：" + r.tag.name;
      return "标签名未变化：" + ((r && r.tag && r.tag.name) || "");
    },
  });

  action("tags.setStyle", {
    description: "就地修改标签的表现层字段：颜色（0–7 调色板下标，空串=跟随后端取色规则）与分组（空串=未分组）；名称与关联不受影响",
    input: {
      type: "object",
      required: ["id"],
      properties: {
        id: { type: "string", description: "标签 id" },
        tagId: { type: "string", description: "id 的别名" },
        color: { type: "string", description: "调色板下标 0–7，或空串表示跟随取色规则" },
        group: { type: "string", description: "分组名，空串表示未分组，最长 32 字符" },
      },
    },
    examples: [{ id: "3", color: "2", group: "工作" }],
    execute: function (args, ctx) { return setStyleTag(api.db, args || {}, ctx.origin, api); },
    render: function (r) {
      if (!r || !r.tag) return "标签不存在";
      const bits = [];
      if (r.tag.color) bits.push("颜色 " + r.tag.color);
      if (r.tag.group) bits.push("分组 " + r.tag.group);
      return (r.changed ? "已更新 " : "未变化 ") + r.tag.name + (bits.length ? "（" + bits.join("，") + "）" : "");
    },
  });

  action("tags.merge", {
    description: "合并标签：把源标签的存活关联全部改挂到目标标签，然后软删源标签；目标已有同一对象的关联时跳过（不产生重复）",
    input: {
      type: "object",
      required: ["sourceId", "targetId"],
      properties: {
        sourceId: { type: "string", description: "被合并（随后软删）的标签 id" },
        targetId: { type: "string", description: "保留的标签 id" },
        id: { type: "string", description: "sourceId 的别名" },
        into: { type: "string", description: "targetId 的别名" },
      },
    },
    execute: function (args, ctx) { return mergeTags(api.db, args || {}, ctx.origin, api); },
    render: function (r) {
      if (!r) return "合并失败";
      return "已把 " + r.movedMappings + " 条关联并入目标标签（跳过重复 " + r.skippedMappings + " 条），源标签已删除";
    },
  });

  action("tags.references", {
    description: "查看标签的引用详情：命中哪些业务对象（itemType + itemId），按类型汇总并分页",
    input: {
      type: "object",
      required: ["id"],
      properties: {
        id: { type: "string", description: "标签 id" },
        tagId: { type: "string", description: "id 的别名" },
        itemType: { type: "string", description: "只看某类对象（如 task / site）" },
        pageNumber: { type: "number", description: "页码，从 1 开始，默认 1" },
        pageSize: { type: "number", description: "每页数量，默认 18，最大 200" },
      },
    },
    execute: function (args) { return tagReferences(api.db, args || {}); },
    render: function (r) {
      if (!r) return "没有引用";
      if (!r.total) return "该标签还没有被引用";
      const parts = r.counts.map(function (x) { return x.itemType + " " + x.count + " 个"; });
      return "共 " + r.total + " 条引用（" + parts.join("、") + "）";
    },
  });

  action("tags.delete", {
    description: "软删除标签，并清理该标签的 tag_mapping 关联；数据保留可恢复",
    input: {
      type: "object",
      required: ["id"],
      properties: { id: { type: "string", description: "标签 id" } },
    },
    execute: function (args, ctx) {
      return deleteTag(api.db, args, ctx.origin, api);
    },
    render: function (r) {
      if (r && r.missing) return "标签不存在或已删除：" + r.id;
      return "已删除标签：" + ((r && r.id) || "");
    },
  });

  action("tags.byIds", {
    description: "按 id 批量取标签，供业务模块聚合展示",
    input: {
      type: "object",
      properties: { ids: { type: "array", items: { type: "string" } } },
    },
    execute: function (args, ctx) {
      return byIds(api.db, args);
    },
    render: function (r) {
      const records = (r && r.records) || [];
      return records.length ? records.map(function (t) { return t.name + "(" + t.id + ")"; }).join(", ") : "没有匹配的标签";
    },
  });

  action("tags.link", {
    description: "批量给业务对象挂标签：tagIds × itemIds 笛卡尔积写入 tag_mapping（itemType 默认 task，site 由站点插件自行写入）",
    input: {
      type: "object",
      required: ["tagIds", "itemIds"],
      properties: {
        tagIds: { type: "array", items: { type: "string" } },
        itemIds: { type: "array", items: { type: "string" } },
        itemType: { type: "string", description: "默认 task" },
      },
    },
    examples: [{ tagIds: ["3", "4"], itemIds: ["1001", "1002"], itemType: "task" }],
    execute: function (args, ctx) { return linkTags(api.db, args || {}, ctx.origin, api); },
    render: function (r) { return "已关联 " + r.linked + " 条标签映射（跳过已存在 " + r.skipped + " 条）"; },
  });

  action("tags.unlink", {
    description: "批量解除标签关联（软删）：可给 tagIds 精确解除，不给则清空这些对象的全部标签",
    input: {
      type: "object",
      required: ["itemIds"],
      properties: {
        tagIds: { type: "array", items: { type: "string" } },
        itemIds: { type: "array", items: { type: "string" } },
        itemType: { type: "string", description: "默认 task" },
      },
    },
    examples: [{ tagIds: ["3"], itemIds: ["1001"], itemType: "task" }],
    execute: function (args, ctx) { return unlinkTags(api.db, args || {}, ctx.origin, api); },
    render: function (r) { return r.missing ? "没有匹配的标签关联" : "已解除 " + r.unlinked + " 条标签关联"; },
  });

  action("tags.itemsOf", {
    description: "反查标签：给 itemType（+ itemIds / tagId）返回每个对象的标签列表",
    input: {
      type: "object",
      properties: {
        itemType: { type: "string", description: "默认 task" },
        itemIds: { type: "array", items: { type: "string" } },
        itemId: { type: "string", description: "单个对象 id" },
        tagId: { type: "string", description: "只看某个标签" },
      },
    },
    examples: [{ itemType: "task", itemIds: ["1001", "1002"] }, { itemType: "task", tagId: "3" }],
    execute: function (args) { return tagsOfItems(api.db, args || {}); },
    render: function (r) {
      if (!r.items.length) return "没有匹配的标签关联";
      return r.items.map(function (it) {
        return it.itemId + "：" + it.tags.map(function (t) { return t.name; }).join(", ");
      }).join("\n");
    },
  });
}

export { linkTags, unlinkTags, tagsOfItems };

export { listTags, createTag, deleteTag, tagReferences };
