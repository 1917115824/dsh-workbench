/**
 * 任务子插件：schema、迁移、通用行转换。
 *
 * 只依赖 api.db（node:sqlite DatabaseSync）。不 import 宿主模块。
 */

import { createTableSql, defineTable, ensureColumns, ensureTable, tableColumns, tableExists as sharedTableExists, hasColumn as sharedHasColumn } from "../../lib/backend/schema.js";
import { TIMELINE_SCHEMA_TABLES } from "./timeline-schema.js";
import { WORKSPACE_SCHEMA_TABLES } from "./workspace-schema.js";
export { ensureColumns };
export const TASK_TABLE = "task";
export const NODE_TABLE = "task_node";

/** 任务表声明：createSchema、旧库补列、索引都由这份声明展开。 */
export const TASK_TABLE_DEF = defineTable({
  name: TASK_TABLE,
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "title", type: "TEXT", notNull: true },
    { name: "description", type: "TEXT", notNull: true, default: "" },
    { name: "status", type: "TEXT", notNull: true, default: "0" },
    { name: "priority", type: "INTEGER", notNull: true, default: 0 },
    { name: "difficulty", type: "REAL" },
    { name: "review", type: "TEXT", notNull: true, default: "" },
    { name: "table_id", type: "TEXT", notNull: true },
    { name: "timeline_key", type: "TEXT" },
    { name: "restart_key", type: "TEXT" },
    { name: "publish_date", type: "TEXT", notNull: true },
    { name: "target_date", type: "TEXT", notNull: true },
    { name: "done_date", type: "TEXT" },
    { name: "shutdown_date", type: "TEXT" },
    { name: "dedupe_key", type: "TEXT" },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
    { name: "owner", type: "TEXT" },
    { name: "claimed_at", type: "INTEGER" },
    { name: "claim_token", type: "TEXT" },
  ],
  indexes: [
    "CREATE INDEX IF NOT EXISTS idx_task_table_id ON task(table_id);",
    "CREATE INDEX IF NOT EXISTS idx_task_status ON task(status);",
    "CREATE INDEX IF NOT EXISTS idx_task_updated_at ON task(updated_at);",
    "CREATE INDEX IF NOT EXISTS idx_task_timeline ON task(timeline_key);",
    "CREATE INDEX IF NOT EXISTS idx_task_restart ON task(restart_key);",
    "CREATE INDEX IF NOT EXISTS idx_task_open ON task(status, target_date) WHERE deleted_at IS NULL;",
    "CREATE INDEX IF NOT EXISTS idx_task_dedupe ON task(dedupe_key) WHERE dedupe_key IS NOT NULL;",
    "CREATE INDEX IF NOT EXISTS idx_task_created_at ON task(created_at);",
    "CREATE INDEX IF NOT EXISTS idx_task_done_date ON task(done_date);",
  ],
});

/** 任务树节点表声明。 */
export const NODE_TABLE_DEF = defineTable({
  name: NODE_TABLE,
  columns: [
    { name: "id", type: "TEXT", primaryKey: true },
    { name: "name", type: "TEXT", notNull: true },
    { name: "description", type: "TEXT", notNull: true, default: "" },
    { name: "type", type: "TEXT", notNull: true },
    { name: "parent_id", type: "TEXT", notNull: true, default: "0" },
    { name: "path", type: "TEXT", notNull: true },
    { name: "sort", type: "INTEGER", notNull: true, default: 0 },
    { name: "depth", type: "INTEGER", notNull: true, default: 0 },
    { name: "created_at", type: "INTEGER", notNull: true },
    { name: "updated_at", type: "INTEGER", notNull: true },
    { name: "deleted_at", type: "INTEGER" },
    { name: "rev", type: "INTEGER", notNull: true, default: 1 },
  ],
  indexes: [
    "CREATE INDEX IF NOT EXISTS idx_task_node_parent ON task_node(parent_id);",
    "CREATE INDEX IF NOT EXISTS idx_task_node_path ON task_node(path);",
    "CREATE INDEX IF NOT EXISTS idx_task_node_sort ON task_node(parent_id, sort);",
    "CREATE INDEX IF NOT EXISTS idx_task_node_type ON task_node(type);",
  ],
});

/** 兼容既有导出：按「建表 → 该表索引」顺序展开。 */
export const TASK_DDL = [createTableSql(TASK_TABLE_DEF)].concat(TASK_TABLE_DEF.indexes);
export const NODE_DDL = [createTableSql(NODE_TABLE_DEF)].concat(NODE_TABLE_DEF.indexes);

/** 任务模块全部表声明（含时间线、工作区），供结构审计读取。 */
export const SCHEMA_TABLES = [TASK_TABLE_DEF, NODE_TABLE_DEF].concat(TIMELINE_SCHEMA_TABLES, WORKSPACE_SCHEMA_TABLES);

let lastTs = 0;
let clockNow = null;

/** 宿主注入同步时钟；未注入时退回本地单调时钟。 */
export function bindClock(fn) {
  clockNow = typeof fn === "function" ? fn : null;
}

export function now() {
  if (clockNow) return clockNow();
  const t = Date.now();
  if (t <= lastTs) {
    lastTs += 1;
    return lastTs;
  }
  lastTs = t;
  return t;
}

export function newId() {
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  let ts = Date.now();
  for (let i = 5; i >= 0; i--) {
    bytes[i] = ts % 256;
    ts = Math.floor(ts / 256);
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, function (b) {
    return b.toString(16).padStart(2, "0");
  }).join("");
  return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
}

export function idOf(v) {
  if (v === undefined || v === null || v === "") return "";
  return String(v);
}

export function todayStr() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

export function addDays(dateText, days) {
  const d = new Date(String(dateText) + "T00:00:00");
  d.setDate(d.getDate() + Number(days || 0));
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

export function dateText(value) {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return null;
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return null;
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  const s = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const normalized = s.replace(" ", "T");
  const d = new Date(normalized);
  if (!Number.isNaN(d.getTime())) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : null;
}

export function timeMs(value, fallback) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (value === undefined || value === null || value === "") return fallback;
  const s = String(value).trim();
  const d = new Date(s.replace(" ", "T"));
  if (!Number.isNaN(d.getTime())) return d.getTime();
  const d2 = new Date(s);
  if (!Number.isNaN(d2.getTime())) return d2.getTime();
  return fallback;
}

export function tableExists(db, name) {
  return sharedTableExists(db, name);
}

export function quoteIdent(name) {
  return '"' + String(name).replace(/"/g, '""') + '"';
}

export function dropIndexesFor(db, table) {
  const rows = db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND tbl_name=? AND name NOT LIKE 'sqlite_%'").all(String(table));
  for (const row of rows) {
    db.exec("DROP INDEX IF EXISTS " + quoteIdent(row.name));
  }
}

export function columnsOf(db, name) {
  return tableColumns(db, name).map(function (item) {
    return item.name;
  });
}

export function hasColumn(db, table, column) {
  return sharedHasColumn(db, table, column);
}

/**
 * 本机 meta 记忆层：插件不再直连 host 的 meta 表，只经宿主在 setup 时注入的句柄读写，
 * domain 由宿主固化成 wb-addon-tasks，跨域在结构上就不可能。
 *
 * 句柄按 db 实例登记（WeakMap）：正式运行只有一个库，但单测经常同时开好几个内存库互相灌数据，
 * 全局单例会把标记写到别的库里。
 *
 * 单测/独立脚本里不一定有宿主，此时该库没有句柄：读返回 null、写告警一次后跳过，
 * 让不关心迁移标记的测试照旧能跑；宿主运行时一定会注入。
 */
const metaHandles = new WeakMap();
let metaWarned = false;

export function bindMeta(db, handle) {
  if (db && handle) metaHandles.set(db, handle);
}

function metaApi(db) {
  const handle = db ? metaHandles.get(db) : null;
  if (handle) return handle;
  if (!metaWarned) {
    metaWarned = true;
    console.warn("[tasks] 宿主没有注入 meta 句柄：本机 meta 记忆（schema 版本、迁移标记）本次不落库");
  }
  return null;
}

/** 读一个插件态标记（数据来源是宿主 meta 句柄，不是这张库里的表）。 */
export function metaGet(db, key) {
  const api = metaApi(db);
  if (!api) return null;
  try {
    return api.get(String(key));
  } catch {
    return null;
  }
}

/** 写一个插件态标记（值统一字符串，JSON 由调用方自己序列化）。 */
export function metaSet(db, key, value) {
  const api = metaApi(db);
  if (!api) return;
  api.set(String(key), String(value));
}

/** 列某前缀下的标记（键值对，按 key 升序）；该库没有句柄时返回空数组。 */
export function metaListPrefix(db, prefix) {
  const api = metaApi(db);
  if (!api) return [];
  return api.list(String(prefix)).map((row) => ({ k: row.key, v: row.v }));
}

/** 只在键不存在时写入（跨设备的迁移记录不能被后到的包覆盖）；返回是否真的写了。 */
export function metaSetIfAbsent(db, key, value) {
  const api = metaApi(db);
  if (!api) return false;
  const text = String(key);
  if (api.get(text) !== null) return false;
  api.set(text, String(value));
  return true;
}

let savepointSeq = 0;

/**
 * 事务：顶层用 BEGIN IMMEDIATE；宿主迁移守卫已经在事务里时退到 SAVEPOINT。
 * 迁移期 setup 被宿主单事务包住，内层再 BEGIN 会直接报
 * 「cannot start a transaction within a transaction」，而运行期 action 仍需要真事务。
 */
export function tx(db, fn) {
  if (db.isTransaction) {
    const name = "wb_tasks_tx_" + ++savepointSeq;
    db.exec("SAVEPOINT " + name);
    try {
      const result = fn();
      db.exec("RELEASE " + name);
      return result;
    } catch (e) {
      try {
        db.exec("ROLLBACK TO " + name + "; RELEASE " + name);
      } catch {
        /* ignore rollback failure */
      }
      throw e;
    }
  }
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (e) {
    try {
      db.exec("ROLLBACK");
    } catch {
      /* ignore rollback failure */
    }
    throw e;
  }
}

export function rowTask(row) {
  if (!row) return null;
  return {
    id: String(row.id),
    title: String(row.title || ""),
    description: String(row.description || ""),
    status: String(row.status || "0"),
    priority: Number(row.priority || 0),
    difficulty: row.difficulty === null || row.difficulty === undefined ? null : Number(row.difficulty),
    review: String(row.review || ""),
    tableId: String(row.table_id || ""),
    timelineKey: row.timeline_key === null || row.timeline_key === undefined ? null : String(row.timeline_key),
    restartKey: row.restart_key === null || row.restart_key === undefined ? null : String(row.restart_key),
    publishDate: row.publish_date || null,
    targetDate: row.target_date || null,
    doneDate: row.done_date || null,
    shutdownDate: row.shutdown_date || null,
    dedupeKey: row.dedupe_key === null || row.dedupe_key === undefined ? null : String(row.dedupe_key),
    claimedBy: row.owner === null || row.owner === undefined ? null : String(row.owner),
    claimedAt: row.claimed_at === null || row.claimed_at === undefined ? null : Number(row.claimed_at),
    claimToken: row.claim_token === null || row.claim_token === undefined ? null : String(row.claim_token),
    path: [],
  };
}

export function rowNode(row, children) {
  if (!row) return null;
  return {
    id: String(row.id),
    name: String(row.name || ""),
    description: String(row.description || ""),
    type: String(row.type || "0"),
    parent: String(row.parent_id || "0"),
    parentId: String(row.parent_id || "0"),
    path: String(row.path || ""),
    sort: Number(row.sort || 0),
    depth: Number(row.depth || 0),
    children: Array.isArray(children) ? children : [],
  };
}

export function nodeMap(db) {
  const rows = db.prepare("SELECT * FROM task_node").all();
  const map = new Map();
  for (const row of rows) map.set(String(row.id), row);
  map.timelines = new Map(db.prepare('SELECT l.task_id,e.* FROM task_timeline_link l JOIN task_timeline e ON e.id=l.timeline_id JOIN task t ON t.id=l.task_id WHERE l.deleted_at IS NULL AND e.deleted_at IS NULL AND t.deleted_at IS NULL').all().map(r=>[String(r.task_id),r]));
  return map;
}

export function pathForTable(tableId, map) {
  const id = idOf(tableId);
  const node = map.get(id);
  if (!node) return [];
  const ids = String(node.path || "").split("/").filter(Boolean);
  if (!ids.length) {
    const chain = [];
    let cur = node;
    let guard = 0;
    while (cur && guard++ < 100) {
      chain.push(cur);
      if (String(cur.parent_id) === "0") break;
      cur = map.get(String(cur.parent_id));
    }
    chain.reverse();
    return chain.map(function (n) {
      return { id: String(n.id), name: String(n.name || ""), type: String(n.type || "0"), description: String(n.description || "") };
    });
  }
  const out = [];
  for (const part of ids) {
    const n = map.get(part);
    if (n) out.push({ id: String(n.id), name: String(n.name || ""), type: String(n.type || "0"), description: String(n.description || "") });
  }
  return out;
}

import { pathFromMap } from './ownership-path.js';
export function taskOut(row, map) {
  const t = rowTask(row);
  if (!t) return null;
  const nodes = map || new Map();
  const timeline = nodes.timelines?.get(String(row.id));
  t.timelineId = t.timelineKey = timeline?.id ?? null;
  t.timelineTitle = timeline?.title ?? null;
  t.timelineDescription = timeline?.description ?? null;
  t.path = pathForTable(t.tableId, nodes);
  const table = nodes.get(String(t.tableId));
  t.tableId = String(t.tableId || "");
  t.tableName = table ? String(table.name || "") : "";
  t.tableDescription = table ? String(table.description || "") : "";
  try { const derived = pathFromMap(t.tableId, nodes); t.tablePath = derived.tablePath; t.pathSegments = derived.pathSegments; }
  catch (error) { t.tablePath = null; t.pathSegments = []; t.ownershipDiagnostic = { code:error.code, message:error.message }; }
  return t;
}

export function childrenOf(db, parentId, includeDeleted) {
  const where = includeDeleted ? "" : " AND deleted_at IS NULL";
  return db.prepare(
    "SELECT * FROM task_node WHERE parent_id=?" + where + " ORDER BY sort ASC, id ASC",
  ).all(String(parentId));
}

export function allNodes(db, includeDeleted) {
  const where = includeDeleted ? "" : " WHERE deleted_at IS NULL";
  return db.prepare("SELECT * FROM task_node" + where + " ORDER BY sort ASC, id ASC").all();
}

export function treeRoot(db) {
  const root = db.prepare("SELECT * FROM task_node WHERE parent_id='0' AND deleted_at IS NULL ORDER BY id ASC LIMIT 1").get();
  return root || null;
}

export function pickFreeId(db, start) {
  let n = Math.max(1, Number(start) || 1);
  for (let i = 0; i < 10000; i++) {
    const id = String(n + i);
    if (!db.prepare("SELECT 1 AS x FROM task_node WHERE id=?").get(id)) return id;
  }
  return newId();
}

export function insertNode(db, row) {
  db.prepare(
    "INSERT INTO task_node(id,name,description,type,parent_id,path,sort,depth,created_at,updated_at,deleted_at,rev) " +
      "VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
  ).run(
    String(row.id),
    String(row.name),
    String(row.description === undefined || row.description === null ? "" : row.description),
    String(row.type),
    String(row.parent_id || "0"),
    String(row.path),
    Number(row.sort || 0),
    Number(row.depth || 0),
    Number(row.created_at || now()),
    Number(row.updated_at || row.created_at || now()),
    row.deleted_at === undefined ? null : row.deleted_at,
    Number(row.rev || 1),
  );
}

export function createSchema(db) {
  for (const table of SCHEMA_TABLES) ensureTable(db, table);
}

export function seedDefaultTree(db) {
  const ts = now();
  let root = db.prepare("SELECT * FROM task_node WHERE id='1'").get();
  if (!root) {
    root = {
      id: "1",
      name: "全部任务组",
      type: "2",
      parent_id: "0",
      path: "/1/",
      sort: 0,
      depth: 0,
      created_at: ts,
      updated_at: ts,
      deleted_at: null,
      rev: 1,
    };
    insertNode(db, root);
  } else if (String(root.type) !== "2" && String(root.parent_id) === "0") {
    db.prepare("UPDATE task_node SET type='2', path='/1/', depth=0, updated_at=? WHERE id='1'").run(ts);
  }

  const table = db.prepare("SELECT * FROM task_node WHERE type='1' AND deleted_at IS NULL ORDER BY depth ASC, sort ASC LIMIT 1").get();
  if (!table) {
    const groupId = pickFreeId(db, 2);
    const group = {
      id: groupId,
      name: "默认任务组",
      type: "0",
      parent_id: "1",
      path: "/1/" + groupId + "/",
      sort: 0,
      depth: 1,
      created_at: ts,
      updated_at: ts,
      deleted_at: null,
      rev: 1,
    };
    insertNode(db, group);
    const tableId = pickFreeId(db, Number(groupId) + 1);
    const tableNode = {
      id: tableId,
      name: "默认任务表",
      type: "1",
      parent_id: groupId,
      path: group.path + tableId + "/",
      sort: 0,
      depth: 2,
      created_at: ts,
      updated_at: ts,
      deleted_at: null,
      rev: 1,
    };
    insertNode(db, tableNode);
  }
}
