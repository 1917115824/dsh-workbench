/**
 * 消息域结构迁移回归：老库缺列时按 PRAGMA 形状补齐，旧数据不丢，重复执行幂等。
 *
 * fixture 只造旧形状的 message 表（当前声明里有 rev，老库没有）。
 * 运行：pnpm test:migrate-message
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
const { ensureSchema, SCHEMA_TABLES } = await import("../lib/db/db.js");

/** 旧形状：缺 rev 列，其余与当前 message 声明一致。 */
const OLD_MESSAGE_DDL = `CREATE TABLE message (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  level TEXT NOT NULL DEFAULT 'info',
  source TEXT NOT NULL DEFAULT '',
  audience TEXT NOT NULL DEFAULT 'all',
  dedupe_key TEXT,
  meta TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  read_at INTEGER,
  deleted_at INTEGER
)`;

function oldDb() {
  const db = new DatabaseSync(":memory:");
  db.exec(OLD_MESSAGE_DDL);
  db.prepare(
    "INSERT INTO message(id, title, body, level, source, audience, dedupe_key, meta, created_at, read_at, deleted_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
  ).run("m1", "备份完成", "旧正文", "success", "host", "all", "backup:done", '{"key":1}', 100, null, null);
  return db;
}

function columnNames(db, table) {
  return db.prepare("PRAGMA table_info(" + table + ")").all().map((row) => row.name);
}

function snapshot(db) {
  return {
    columns: columnNames(db, "message").join(","),
    rows: db.prepare("SELECT * FROM message ORDER BY id").all(),
  };
}

test("老库缺 message.rev：ensureSchema 自动补列，旧行原样保留并回填默认值", () => {
  const db = oldDb();
  assert.ok(!columnNames(db, "message").includes("rev"), "fixture 必须真的缺 rev");
  assert.ok(
    SCHEMA_TABLES.find((table) => table.name === "message").columns.some((column) => column.name === "rev"),
    "当前声明里必须仍然有 rev，否则这条用例失去意义",
  );

  ensureSchema(db);

  assert.ok(columnNames(db, "message").includes("rev"), "rev 应被补齐");
  const row = db.prepare("SELECT * FROM message WHERE id = ?").get("m1");
  assert.equal(row.title, "备份完成");
  assert.equal(row.body, "旧正文");
  assert.equal(row.meta, '{"key":1}', "旧值不能被结构补齐改写");
  assert.equal(row.rev, 1, "新列应回填声明的默认值");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM message").get().n, 1, "旧数据不能丢");
  db.close();
});

test("补列幂等：第二次执行 ensureSchema 不改列、不动数据", () => {
  const db = oldDb();
  ensureSchema(db);
  const before = snapshot(db);

  ensureSchema(db);

  assert.deepEqual(snapshot(db), before, "重复执行不应重复加列或改写行");
  db.close();
});
