/**
 * 备份导入导出的共享骨架。
 *
 * 四个业务域（tasks / sites / tags / storage）的备份格式、列映射与特有校验由插件
 * 声明，这里只负责共同部分：表读取、版本与结构校验、行转换与重复 ID 检测、
 * 按 updated_at 的幂等 UPSERT（newest / skip / overwrite）、按本机表结构做列对齐、
 * 错误聚合与结果骨架。
 *
 * 约定：
 *  - 本模块不 import 任何业务域；域差异全部经 spec.tables 的 hooks 接入；
 *  - 不直接落库导出，导入的写操作由调用方提供的 transaction 包裹；
 *  - 输入行只读，转换结果写入新的 row 对象；
 *  - 列对齐以本机 PRAGMA 形状为准，主键与 updated_at 必须保留；
 *  - 本模块不 emit：事件由 spec.emit 在导入成功后触发。
 */

import { tableColumns } from "./schema.js";

/** 受支持的导入策略；非法值统一回退 newest（storage 由 spec.validate 另做严格校验）。 */
export function normalizePolicy(options) {
  const policy = options && options.policy;
  return policy === "skip" || policy === "overwrite" ? policy : "newest";
}

export function hasTable(db, name) {
  if (!db || !name) return false;
  const row = db.prepare("SELECT name FROM sqlite_master WHERE type IN ('table','view') AND name=?").get(String(name));
  return !!row;
}

/** 表存在时按声明排序读取；表不存在返回空数组（老库/未安装插件都能导出）。 */
export function readTable(db, table) {
  if (!hasTable(db, table.table)) return [];
  const where = table.where ? " WHERE " + table.where : "";
  const order = table.orderBy ? " ORDER BY " + table.orderBy : "";
  return db.prepare("SELECT * FROM " + table.table + where + order).all();
}

/** 生成按主键幂等 UPSERT的语句；列顺序与 select * 的列序无关，只影响写入。 */
export function upsertStatement(db, table) {
  const columns = table.columns;
  const holders = columns.map(() => "?").join(",");
  const updates = columns
    .slice(1)
    .map((column) => column + "=excluded." + column)
    .join(",");
  return db.prepare(
    "INSERT INTO " + table.table + " (" + columns.join(",") + ") VALUES(" + holders + ") ON CONFLICT(id) DO UPDATE SET " + updates,
  );
}

/** 列值数组 → 行对象，按声明列序装配（转换函数保持旧实现的数组写法）。 */
export function rowFrom(columns, values) {
  const row = {};
  for (let i = 0; i < columns.length; i += 1) row[columns[i]] = values[i];
  return row;
}

/** 行转换的通用类型助手：保持旧实现「宽松转换、缺省回退」的语义。 */
export function text(value, fallback) {
  if (value === undefined || value === null) return fallback === undefined ? "" : fallback;
  return String(value);
}

export function integer(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.trunc(n) : fallback;
}

export function numberOrNull(value) {
  if (value === undefined || value === null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export function textOrNull(value) {
  if (value === undefined || value === null) return null;
  const s = String(value);
  return s === "" ? null : s;
}

/** 严格标识：不 trim、不数值化，001 与 1 是不同实体。 */
export function identity(value, field) {
  if (typeof value !== "string" || !value.length) throw new Error(field + " 必须为非空字符串");
  return value;
}

/** 严格时间戳：物品域使用；nullable 只接受显式 null，undefined 仍算非法。 */
export function timestamp(value, field, nullable) {
  if (nullable && value === null) return null;
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0 || value > 8640000000000000) {
    throw new Error(field + " 必须是非负整数时间戳");
  }
  return value;
}

/**
 * 版本门禁：低于支持区间的备份用当前版本重新导出，高于支持区间的备份说明本机插件旧，
 * 必须整批拒绝并提示升级插件——此时一行都不能写，避免半截数据。
 *
 * 各域的旧版本仍要能导入（min 默认 1），只有备份比本机新才是危险方向。
 */
export function assertBackupVersion(version, options) {
  const opts = options || {};
  const min = opts.min === undefined ? 1 : Number(opts.min);
  const max = Number(opts.max);
  const label = opts.label ? opts.label + "备份" : "备份";
  const value = Number(version);
  if (!Number.isInteger(value)) throw new Error(label + "版本标识无效（" + String(version) + "），无法导入");
  if (value < min) throw new Error(label + "版本 " + value + " 过低（本机支持 " + min + "–" + max + "），请用当前版本重新导出后再导入");
  if (value > max) throw new Error(label + "版本 " + value + " 高于本机支持的 " + max + "，请先升级插件后再导入（未写入任何数据）");
  return value;
}

/** SQLite 列亲和性：对齐时的类型兼容判断按亲和性走，而不是按声明字面量。 */
function affinityOf(type) {
  const text = String(type || "").toUpperCase();
  if (text.includes("INT")) return "NUMERIC";
  if (text.includes("CHAR") || text.includes("CLOB") || text.includes("TEXT")) return "TEXT";
  if (text.includes("REAL") || text.includes("FLOA") || text.includes("DOUB")) return "NUMERIC";
  if (text.includes("BLOB") || text === "") return "BLOB";
  return "NUMERIC";
}

/**
 * 单值类型兼容判断：本机列决定可接受的值形状。
 * 数值亲和接受数字、数字字符串与布尔；文本亲和接受标量；对象/数组一律拒绝。
 * id 与 updated_at 必填，缺值或空串直接拒绝该行（主键与 updated_at 必须保留）。
 */
export function valueProblem(name, column, value, required) {
  if (required && (value === undefined || value === null || value === "")) return name + " 缺失（主键与 updated_at 必须保留）";
  if (value === undefined || value === null) {
    if (column.notNull && !column.defaultValue) return name + " 不能为空（本机列为 NOT NULL 且无默认值）";
    return null;
  }
  const kind = typeof value;
  if (kind === "object" || kind === "function") return name + " 值类型不兼容（本机列 " + column.type + " 收到对象）";
  const affinity = affinityOf(column.type);
  if (affinity === "NUMERIC") {
    if (kind === "number") return Number.isFinite(value) ? null : name + " 数值非法（" + String(value) + "）";
    if (kind === "boolean") return null;
    if (kind === "string") {
      const trimmed = value.trim();
      if (trimmed === "") return name + " 是数值列 " + column.type + "，但备份值为空字符串";
      return Number.isFinite(Number(trimmed)) ? null : name + " 是数值列 " + column.type + "，但备份值为非数值文本 " + JSON.stringify(value.slice(0, 40));
    }
    return name + " 是数值列 " + column.type + "，但备份值类型为 " + kind;
  }
  if (affinity === "TEXT") {
    return kind === "string" || kind === "number" || kind === "boolean" ? null : name + " 是文本列 " + column.type + "，但备份值类型为 " + kind;
  }
  return null;
}

/**
 * 按本机表结构计算对齐计划（语义对齐宿主 sync 的 dropUnknownColumns/fillMissingFromLocal）：
 *  - 备份声明了、本机没有的列：丢弃，记入 skippedColumns；
 *  - 本机有、备份没声明的列：不写，交给本机默认值（NOT NULL 有默认取默认，可空取 null），
 *    记入 filledColumns，保证「补齐」在回执里可见；
 *  - 主键与 updated_at 必须存在于本机且可写，否则整张表拒绝导入。
 * 表不存在时同样拒绝，避免 SQLite 抛 no such table 让调用方误以为写了一半。
 */
export function tableAlignment(db, table) {
  const name = table.table;
  const idColumn = table.idColumn || table.columns[0];
  const local = tableColumns(db, name);
  if (!local.length) throw new Error("本机缺少表 " + name + "，无法按本机结构对齐导入；请升级插件后重试");
  const byName = new Map(local.map((column) => [column.name, column]));
  const declared = table.columns;
  const declaredSet = new Set(declared);
  const dropped = declared.filter((column) => !byName.has(column));
  if (dropped.includes(idColumn)) throw new Error("本机表 " + name + " 缺少主键列 " + idColumn + "，拒绝导入");
  if (dropped.includes("updated_at") || !byName.has("updated_at"))
    throw new Error("本机表 " + name + " 缺少 updated_at 列，拒绝导入（主键与 updated_at 必须保留）");
  const filled = local.map((column) => column.name).filter((column) => !declaredSet.has(column));
  return {
    table: name,
    idColumn,
    localByName: byName,
    writeColumns: declared.filter((column) => byName.has(column)),
    dropped,
    filled,
    skippedColumns: dropped.map((column) => name + "." + column),
    filledColumns: filled.map((column) => name + "." + column),
  };
}

/**
 * 把一行转换结果对齐到本机列：声明列按本机形状校验，备份行里出现、本机也有但
 * 未声明的列原样保留（不丢数据），本机没有的列直接丢掉。
 */
export function alignRow(alignment, row, original) {
  const columns = alignment.writeColumns.slice();
  const values = {};
  for (const column of columns) values[column] = row[column];
  if (original && typeof original === "object" && !Array.isArray(original)) {
    for (const key of Object.keys(original)) {
      if (columns.includes(key)) continue;
      if (!alignment.localByName.has(key)) continue;
      // 备份行没带这一列时不写它：交给本机默认值，避免把 NOT NULL DEFAULT 覆盖成 null
      if (original[key] === undefined) continue;
      columns.push(key);
      values[key] = row[key] === undefined ? original[key] : row[key];
    }
  }
  const write = [];
  for (const column of columns) {
    const meta = alignment.localByName.get(column);
    const required = column === alignment.idColumn || column === "updated_at";
    const problem = valueProblem(column, meta, values[column], required);
    if (problem) return { ok: false, reason: problem };
    if (values[column] === undefined) {
      // 本机声明了默认值的 NOT NULL 列缺值时整列不写，让 SQLite 取默认值
      if (meta.notNull && meta.defaultValue) continue;
      values[column] = null;
    }
    write.push(column);
  }
  return { ok: true, columns: write, values };
}

/**
 * 导出。
 * spec = {
 *   schemaVersion,
 *   transaction?(db, fn),            // 需要整体快照时提供（tasks 用）
 *   extras?(ctx),                    // 在表字段之前追加的标量字段
 *   tables: [{ table, key, where?, orderBy?, read?(ctx), ...导入侧字段 }]
 * }
 */
export function exportBackup(api, spec) {
  const ctx = { api, db: api.db };
  const read = () => {
    const data = { schemaVersion: spec.schemaVersion };
    if (spec.extras) Object.assign(data, spec.extras(ctx));
    for (const table of spec.tables) {
      data[table.key] = table.read ? table.read(ctx) : readTable(ctx.db, table);
    }
    return data;
  };
  return spec.transaction ? spec.transaction(ctx.db, read) : read();
}

/**
 * 导入。
 * spec.fail(ctx, message, stage) 决定失败回执形状（各域互不相同）；
 * spec.success(ctx) 决定成功回执形状。
 * mode="atomic"（tasks/storage）：先整体转换，再在一个事务里写入，出错整批回滚；
 * mode="rows"（sites/tags）：逐行转换与写入，单行失败只累加 failed。
 */
export function importBackup(api, raw, options, spec) {
  const ctx = {
    api,
    db: api.db,
    options: options || {},
    policy: normalizePolicy(options),
    data: null,
    imported: 0,
    skipped: 0,
    failed: 0,
    errors: [],
    counts: {},
    changed: [],
    merged: 0,
    alignments: new Map(),
    skippedColumns: [],
    filledColumns: [],
    rejectedRows: [],
  };
  ctx.spec = spec;
  try {
    spec.checkOptions?.(ctx.options);
    ctx.data = (spec.parse || defaultParse)(raw);
    if (!ctx.data || typeof ctx.data !== "object" || Array.isArray(ctx.data)) throw new Error(spec.invalidMessage || "备份内容不是对象");
    spec.validate?.(ctx);
  } catch (error) {
    return spec.fail(ctx, messageOf(error), "validate");
  }
  try {
    spec.prepare?.(ctx);
    if (spec.guard) {
      const early = spec.guard(ctx);
      if (early) return early;
    }
    if (spec.mode === "rows") {
      for (const table of spec.tables) applyRows(ctx, table);
      return finish(ctx, spec);
    }
    let plans;
    try {
      plans = spec.tables.map((table) => planTable(ctx, table));
      spec.beforeTx?.(ctx);
    } catch (error) {
      return spec.fail(ctx, messageOf(error), "validate");
    }
    try {
      const write = () => {
        for (const plan of plans) writePlan(ctx, plan);
        spec.afterWrite?.(ctx);
      };
      if (spec.transaction) spec.transaction(ctx.db, write);
      else write();
    } catch (error) {
      return spec.fail(ctx, messageOf(error), "write", { rolledBack: true });
    }
    return finish(ctx, spec);
  } catch (error) {
    return spec.fail(ctx, messageOf(error), "prepare");
  }
}

function defaultParse(raw) {
  return JSON.parse(String(raw || "{}"));
}

function messageOf(error) {
  return String((error && error.message) || error);
}

/** 读取数据里的表数组，并完成结构校验（调用方未自定义结构错误时使用）。 */
function rowsOf(ctx, table) {
  const data = ctx.data;
  if (table.skipWhen && table.skipWhen(ctx)) return [];
  let rows = data[table.key];
  if (rows === undefined && table.optional) rows = [];
  if (!Array.isArray(rows)) {
    throw new Error(ctx.spec.structureMessage ? ctx.spec.structureMessage(table.key) : "备份结构不完整：" + table.key);
  }
  return rows;
}

/** 表级对齐计划：同一张表只算一次，并把丢弃/补齐的列记进回执。 */
function alignmentFor(ctx, table) {
  const cached = ctx.alignments.get(table.table);
  if (cached) return cached;
  const alignment = tableAlignment(ctx.db, table);
  ctx.alignments.set(table.table, alignment);
  for (const column of alignment.skippedColumns) if (!ctx.skippedColumns.includes(column)) ctx.skippedColumns.push(column);
  for (const column of alignment.filledColumns) if (!ctx.filledColumns.includes(column)) ctx.filledColumns.push(column);
  return alignment;
}

/** 单行拒绝：累加 failed 并结构化记录，不中断同批其余行。 */
function rejectRow(ctx, table, id, reason) {
  ctx.failed += 1;
  ctx.rejectedRows.push({ table: table.table, id: id === undefined || id === null ? "" : String(id), reason });
  if (ctx.errors.length < 5) ctx.errors.push(reason);
}

/** 同表不同列集（本机遗留列）各自一份语句，避免每行重新 prepare。 */
function statementFor(cache, db, table, columns) {
  const key = columns.join("\u0001");
  let statement = cache.get(key);
  if (!statement) {
    statement = upsertStatement(db, { table, columns });
    cache.set(key, statement);
  }
  return statement;
}

function planTable(ctx, table) {
  const rows = rowsOf(ctx, table);
  const out = [];
  const seen = table.unique ? new Set() : null;
  const idColumn = table.idColumn || table.columns[0];
  if (!rows.length) return { table, rows: out, idColumn, alignment: null };
  const alignment = alignmentFor(ctx, table);
  for (const original of rows) {
    if (table.skipIf && table.skipIf(original, ctx)) {
      ctx.skipped += 1;
      continue;
    }
    if (!original || typeof original !== "object" || Array.isArray(original)) {
      throw new Error(table.rowMessage || "非法备份行：" + table.table);
    }
    const row = table.convert(original, ctx);
    const id = row[alignment.idColumn];
    if (seen) {
      if (seen.has(id)) throw new Error(table.duplicateMessage ? table.duplicateMessage(id) : "备份行 ID 重复：" + table.table + "/" + id);
      seen.add(id);
    }
    out.push({ row, original });
  }
  table.validateRows?.(ctx, out.map((entry) => entry.row));
  return { table, rows: out, idColumn: alignment.idColumn, alignment };
}

function writePlan(ctx, plan) {
  const { table, rows, alignment } = plan;
  // 旧版本没有的表不写、也不出现在 tables 计数里（保持旧回执形状）。
  if (table.skipWhen && table.skipWhen(ctx)) return;
  const counts = (ctx.counts[table.table] = { imported: 0, skipped: 0 });
  if (!rows.length) return;
  const select = ctx.db.prepare("SELECT * FROM " + table.table + " WHERE id=?");
  const statements = new Map();
  for (const entry of rows) {
    const { row, original } = entry;
    const existing = select.get(row[plan.idColumn]);
    table.resolve?.(ctx, row, existing);
    table.conflict?.(existing, row);
    if (table.preWrite && table.preWrite(ctx, row, existing) === "skip") {
      counts.skipped += 1;
      ctx.skipped += 1;
      continue;
    }
    if (shouldSkip(ctx, table, existing, row)) {
      counts.skipped += 1;
      ctx.skipped += 1;
      continue;
    }
    // 列对齐放在 resolve/preWrite 之后：resolve 可能改写 tag_id 等列，必须写最终值。
    const aligned = alignRow(alignment, row, original);
    if (!aligned.ok) {
      rejectRow(ctx, table, row[plan.idColumn], aligned.reason);
      continue;
    }
    statementFor(statements, ctx.db, table.table, aligned.columns).run(...aligned.columns.map((column) => aligned.values[column]));
    counts.imported += 1;
    ctx.imported += 1;
    ctx.changed.push({ table: table.table, row, original, existing, columns: aligned.columns });
  }
}

function applyRows(ctx, table) {
  const rows = rowsOf(ctx, table);
  if (!rows.length) return;
  const enabled = table.enabled ? table.enabled(ctx) : true;
  // 未启用的表（如未安装标签插件时的 tag_mapping）整表跳过，逐行计 skipped 与旧行为一致。
  if (!enabled) {
    ctx.skipped += rows.length;
    return;
  }
  const alignment = alignmentFor(ctx, table);
  const select = ctx.db.prepare("SELECT * FROM " + table.table + " WHERE id=?");
  const statements = new Map();
  const idColumn = alignment.idColumn;
  const seen = table.unique ? new Set() : null;
  for (const original of rows) {
    if (table.skipIf && table.skipIf(original, ctx)) {
      ctx.skipped += 1;
      continue;
    }
    try {
      if (!original || typeof original !== "object" || Array.isArray(original)) {
        throw new Error(table.rowMessage || "非法备份行：" + table.table);
      }
      const row = table.convert(original, ctx);
      const id = row[idColumn];
      if (seen) {
        if (seen.has(id)) throw new Error(table.duplicateMessage ? table.duplicateMessage(id) : "备份行 ID 重复：" + table.table + "/" + id);
        seen.add(id);
      }
      table.resolve?.(ctx, row);
      const existing = select.get(id);
      table.conflict?.(existing, row);
      if (table.preWrite && table.preWrite(ctx, row, existing) === "skip") {
        ctx.skipped += 1;
        continue;
      }
      if (shouldSkip(ctx, table, existing, row)) {
        ctx.skipped += 1;
        continue;
      }
      const aligned = alignRow(alignment, row, original);
      if (!aligned.ok) {
        rejectRow(ctx, table, id, aligned.reason);
        continue;
      }
      statementFor(statements, ctx.db, table.table, aligned.columns).run(...aligned.columns.map((column) => aligned.values[column]));
      ctx.imported += 1;
    } catch (error) {
      ctx.failed += 1;
      if (ctx.errors.length < 5) ctx.errors.push(messageOf(error));
    }
  }
}

/** LWW 跳过：已有行在 skip 下必跳过；newest 下本地更新或同时间戳跳过；任务额外跳过全列相同。 */
function shouldSkip(ctx, table, existing, row) {
  if (!existing) return false;
  if (ctx.policy === "skip") return true;
  if (table.skipIdentical && table.columns.every((column) => existing[column] === row[column])) return true;
  return ctx.policy === "newest" && Number(existing.updated_at) >= Number(row.updated_at);
}

/** 回执摘要：丢弃列、补齐列、拒绝行都要能在备份页看到，不能静默。 */
function alignmentSummary(ctx) {
  const parts = [];
  if (ctx.skippedColumns.length) parts.push("已丢弃本机没有的列 " + ctx.skippedColumns.length + " 个：" + preview(ctx.skippedColumns));
  if (ctx.filledColumns.length)
    parts.push("已按本机结构补齐备份缺失列 " + ctx.filledColumns.length + " 个（取本机默认值）：" + preview(ctx.filledColumns));
  if (ctx.rejectedRows.length)
    parts.push(
      "拒绝 " +
        ctx.rejectedRows.length +
        " 行类型不兼容数据：" +
        preview(
          ctx.rejectedRows.map(
            (item) => item.table + "/" + item.id + "（" + (item.reason.length > 40 ? item.reason.slice(0, 40) + "…" : item.reason) + "）",
          ),
        ),
    );
  return parts.join("；");
}

function preview(list) {
  const LIMIT = 6;
  return list.length > LIMIT ? list.slice(0, LIMIT).join("、") + " 等 " + list.length + " 项" : list.join("、");
}

function finish(ctx, spec) {
  if (ctx.imported > 0 && spec.emit) spec.emit(ctx.api, ctx);
  const receipt = spec.success(ctx);
  receipt.skippedColumns = ctx.skippedColumns.slice();
  receipt.filledColumns = ctx.filledColumns.slice();
  receipt.rejectedRows = ctx.rejectedRows.slice();
  const summary = alignmentSummary(ctx);
  if (summary) receipt.message = receipt.message ? receipt.message + "；" + summary : summary;
  return receipt;
}

