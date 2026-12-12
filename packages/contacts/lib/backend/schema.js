/**
 * 跨插件共享的表结构声明与幂等补齐。
 *
 * 设计目标：每个业务的建表语句与「老库补列」共用同一份列声明，
 * CREATE TABLE 与 ALTER TABLE 都由这里生成，避免两套事实来源漂移。
 *
 * 约定：
 * - 只依赖调用方传入的 node:sqlite DatabaseSync，不 import 任何业务域；
 * - 所有补齐操作可重复执行：已存在的列/索引一律跳过；
 * - 结构操作失败直接抛错（附带表名、列名与原因），不吞异常；
 * - 列声明形如 { name, type, notNull, default, defaultSql, primaryKey }。
 *
 * 注意：SQLite 的 ALTER TABLE ADD COLUMN 不支持在无默认值时新增 NOT NULL 列，
 * 遇到这种声明会抛出明确错误，要求调用方补默认值或改走重建表的数据迁移。
 */

let savepointSeq = 0;

const IDENT_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;
const TYPE_RE = /^[A-Za-z][A-Za-z0-9_ ()]*$/;

function fail(message, cause) {
  const error = new Error(message);
  if (cause) error.cause = cause;
  return error;
}

function ident(value, what) {
  const text = String(value === undefined || value === null ? "" : value);
  if (!IDENT_RE.test(text)) throw fail(what + " 不是合法标识符：" + JSON.stringify(text));
  return text;
}

/** 把 JavaScript 值转成 SQL 字面量（只接受字符串、数字、布尔）。 */
export function sqlLiteral(value) {
  if (typeof value === "string") return "'" + value.replace(/'/g, "''") + "'";
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw fail("默认值不是有限数字：" + value);
    return String(value);
  }
  if (typeof value === "boolean") return value ? "1" : "0";
  throw fail("不支持的默认值类型：" + typeof value);
}

function normalizeColumn(column) {
  if (!column || typeof column !== "object") throw fail("列声明必须是对象");
  const name = ident(column.name, "列名");
  const type = column.type === undefined || column.type === null ? "" : String(column.type).trim().toUpperCase();
  if (type && !TYPE_RE.test(type)) throw fail("列 " + name + " 的类型不合法：" + type);
  const notNull = !!column.notNull;
  const primaryKey = !!column.primaryKey;
  const hasDefault = column.default !== undefined && column.default !== null;
  const hasDefaultSql = column.defaultSql !== undefined && column.defaultSql !== null;
  if (hasDefault && hasDefaultSql) throw fail("列 " + name + " 不能同时声明 default 与 defaultSql");
  return {
    name,
    type,
    notNull,
    primaryKey,
    default: hasDefault ? column.default : null,
    defaultSql: hasDefaultSql ? String(column.defaultSql) : null,
  };
}

/** 生成单列的 SQL 片段（端口由调用方决定加在 CREATE 还是 ALTER 里）。 */
export function columnSql(column) {
  const spec = normalizeColumn(column);
  let sql = ident(spec.name, "列名");
  if (spec.type) sql += " " + spec.type;
  if (spec.primaryKey) sql += " PRIMARY KEY";
  if (spec.notNull) sql += " NOT NULL";
  if (spec.defaultSql !== null) sql += " DEFAULT " + spec.defaultSql;
  else if (spec.default !== null) sql += " DEFAULT " + sqlLiteral(spec.default);
  return sql;
}

/**
 * 定义一张表：列声明、表级约束与索引在同一个对象里。
 * 返回冻结后的声明，后续 CREATE TABLE、ensureColumns、audit 都读它。
 */
export function defineTable(def) {
  if (!def || typeof def !== "object") throw fail("表声明必须是对象");
  const name = ident(def.name, "表名");
  if (!Array.isArray(def.columns) || def.columns.length === 0) throw fail("表 " + name + " 没有列声明");
  const columns = def.columns.map(normalizeColumn);
  const seen = new Set();
  for (const column of columns) {
    if (seen.has(column.name)) throw fail("表 " + name + " 的列 " + column.name + " 重复声明");
    seen.add(column.name);
  }
  const constraints = (def.constraints || []).map(function (item) {
    const text = String(item).trim();
    if (!text) throw fail("表 " + name + " 含空约束");
    return text;
  });
  const indexes = (def.indexes || []).map(function (item) {
    const text = String(item).trim();
    if (!text) throw fail("表 " + name + " 含空索引声明");
    if (!/^(CREATE|DROP)\s/i.test(text)) throw fail("表 " + name + " 的索引必须是完整 SQL：" + text);
    return text;
  });
  return Object.freeze({ name, columns: Object.freeze(columns), constraints: Object.freeze(constraints), indexes: Object.freeze(indexes) });
}

/** 由表声明生成 CREATE TABLE IF NOT EXISTS 语句。 */
export function createTableSql(def) {
  const table = def && Array.isArray(def.columns) ? def : defineTable(def);
  const lines = table.columns.map(columnSql).concat(table.constraints);
  return "CREATE TABLE IF NOT EXISTS " + ident(table.name, "表名") + " (\n  " + lines.join(",\n  ") + "\n)";
}

/** 读取真实表的列描述；表不存在时返回空数组，不抛错（供形状探测使用）。 */
export function tableColumns(db, table) {
  if (!db || typeof db.prepare !== "function") throw fail("tableColumns 需要 node:sqlite DatabaseSync");
  const name = ident(table, "表名");
  const exists = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(name);
  if (!exists) return [];
  const rows = db.prepare("PRAGMA table_info(" + name + ")").all();
  return rows.map(function (row) {
    return {
      name: String(row.name),
      type: String(row.type || "").toUpperCase(),
      notNull: Number(row.notnull) === 1,
      defaultValue: row.dflt_value === undefined ? null : row.dflt_value,
      primaryKey: Number(row.pk) > 0,
    };
  });
}

/** 实际表里是否存在某一列。 */
export function hasColumn(db, table, column) {
  return tableColumns(db, table).some(function (item) {
    return item.name === String(column);
  });
}

/** 表是否存在。 */
export function tableExists(db, table) {
  if (!db || typeof db.prepare !== "function") throw fail("tableExists 需要 node:sqlite DatabaseSync");
  const name = ident(table, "表名");
  return !!db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(name);
}

/** 用唯一命名的 SAVEPOINT 包住结构变更，失败时回滚本次补齐，成功即提交。 */
function withSavepoint(db, fn) {
  savepointSeq += 1;
  const name = "wb_schema_" + savepointSeq;
  db.exec("SAVEPOINT " + name);
  try {
    const result = fn();
    db.exec("RELEASE " + name);
    return result;
  } catch (error) {
    try {
      db.exec("ROLLBACK TO " + name);
    } finally {
      db.exec("RELEASE " + name);
    }
    throw error;
  }
}

/**
 * 建表并补齐缺列（不建索引）。
 *
 * @returns {{created:boolean, added:string[], existing:string[]}}
 */
export function createTable(db, def) {
  const table = def && Array.isArray(def.columns) && Array.isArray(def.indexes) ? def : defineTable(def);
  return withSavepoint(db, function () {
    const created = !tableExists(db, table.name);
    try {
      db.exec(createTableSql(table));
    } catch (error) {
      throw fail("建表失败：" + table.name + "：" + error.message, error);
    }
    const result = addMissingColumns(db, table);
    return { created, added: result.added, existing: result.existing };
  });
}

function addMissingColumns(db, table) {
  const current = new Set(
    tableColumns(db, table.name).map(function (item) {
      return item.name;
    }),
  );
  const added = [];
  const existing = [];
  for (const column of table.columns) {
    if (current.has(column.name)) {
      existing.push(column.name);
      continue;
    }
    if (column.notNull && column.default === null && column.defaultSql === null) {
      throw fail('表 "' + table.name + '" 补列 "' + column.name + '" 声明了 NOT NULL 但没有默认值，老库无法安全回填');
    }
    const sql = "ALTER TABLE " + ident(table.name, "表名") + " ADD COLUMN " + columnSql(column);
    try {
      db.exec(sql);
    } catch (error) {
      throw fail("表 " + table.name + " 补列 " + column.name + " 失败：" + error.message, error);
    }
    added.push(column.name);
    current.add(column.name);
  }
  return { added, existing };
}

/**
 * 补齐缺列：只新增缺失列，已存在列保持原形状，多余列忽略。
 *
 * @param {object} db node:sqlite DatabaseSync
 * @param {string} table 表名
 * @param {Array<object>} spec 列声明数组
 */
export function ensureColumns(db, table, spec) {
  const name = ident(table, "表名");
  if (!Array.isArray(spec) || spec.length === 0) throw fail("表 " + name + " 的补列声明为空");
  if (!tableExists(db, name)) throw fail("表 " + name + " 不存在，不能补列");
  const columns = spec.map(normalizeColumn);
  const seen = new Set();
  for (const column of columns) {
    if (seen.has(column.name)) throw fail("表 " + name + " 的列 " + column.name + " 重复声明");
    seen.add(column.name);
  }
  return withSavepoint(db, function () {
    return addMissingColumns(db, { name, columns });
  });
}

/**
 * 执行索引声明（完整 CREATE INDEX / DROP INDEX 语句），可重复执行。
 * 失败直接抛错，调用方如需容错请在业务层显式处理。
 */
export function ensureIndexes(db, table, indexes) {
  const name = ident(table, "表名");
  if (!Array.isArray(indexes)) throw fail("表 " + name + " 的索引声明必须是数组");
  let executed = 0;
  for (const item of indexes) {
    const sql = String(item || "").trim();
    if (!sql) throw fail("表 " + name + " 含空索引声明");
    if (!/^(CREATE|DROP)\s/i.test(sql)) throw fail("表 " + name + " 的索引必须是完整 SQL：" + sql);
    try {
      db.exec(sql);
      executed += 1;
    } catch (error) {
      throw fail("表 " + name + " 建索引失败：" + sql + "：" + error.message, error);
    }
  }
  return executed;
}

/**
 * 建表 → 补列 → 建索引 的完整入口。
 *
 * @param {object} options { skipIndexes?: boolean }，skipIndexes 供「先建表、迁移数据、再建唯一索引」的旧库场景使用。
 */
export function ensureTable(db, def, options) {
  const table = def && Array.isArray(def.columns) && Array.isArray(def.indexes) ? def : defineTable(def);
  const skipIndexes = !!(options && options.skipIndexes);
  return withSavepoint(db, function () {
    const created = !tableExists(db, table.name);
    try {
      db.exec(createTableSql(table));
    } catch (error) {
      throw fail("建表失败：" + table.name + "：" + error.message, error);
    }
    const result = addMissingColumns(db, table);
    const indexCount = skipIndexes ? 0 : ensureIndexes(db, table.name, table.indexes);
    return { created, added: result.added, existing: result.existing, indexes: indexCount };
  });
}

/** 供结构审计使用：把一组表声明展开成 { table, columns, indexes }。 */
export function describeTables(tables) {
  return tables.map(function (def) {
    const table = def && Array.isArray(def.columns) && Array.isArray(def.indexes) ? def : defineTable(def);
    return {
      table: table.name,
      columns: table.columns.map(function (column) {
        return column.name;
      }),
      indexes: table.indexes.slice(),
    };
  });
}
