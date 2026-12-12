/**
 * 连接器域结构迁移回归：老库缺列时按 PRAGMA 形状补齐，旧数据不丢，重复执行幂等。
 *
 * fixture 只造旧形状的 connector_source 表（当前声明里有 sink_config，老库没有），
 * 其余三张本机表交给 ensureSchema 建出来。
 * 运行：pnpm test:migrate-connector
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
const { ensureSchema, SCHEMA_TABLES } = await import("../lib/db/db.js");

/** 旧形状：缺 sink_config 列，其余与当前 connector_source 声明一致。 */
const OLD_SOURCE_DDL = `CREATE TABLE connector_source (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  driver TEXT NOT NULL,
  config TEXT NOT NULL DEFAULT '{}',
  enabled INTEGER NOT NULL DEFAULT 1,
  schedule_sec INTEGER NOT NULL DEFAULT 900,
  sink TEXT NOT NULL DEFAULT 'none',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER,
  rev INTEGER NOT NULL DEFAULT 1
)`;

function oldDb() {
  const db = new DatabaseSync(":memory:");
  db.exec(OLD_SOURCE_DDL);
  db.prepare(
    "INSERT INTO connector_source(id, name, driver, config, enabled, schedule_sec, sink, created_at, updated_at, deleted_at, rev) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
  ).run("src1", "HN", "rss", '{"url":"https://example.test/rss"}', 1, 600, "message", 100, 200, null, 2);
  return db;
}

function columnNames(db, table) {
  return db.prepare("PRAGMA table_info(" + table + ")").all().map((row) => row.name);
}

function snapshot(db) {
  return {
    columns: columnNames(db, "connector_source").join(","),
    rows: db.prepare("SELECT * FROM connector_source ORDER BY id").all(),
  };
}

test("老库缺 connector_source.sink_config：ensureSchema 自动补列，旧行原样保留并回填默认值", () => {
  const db = oldDb();
  assert.ok(!columnNames(db, "connector_source").includes("sink_config"), "fixture 必须真的缺 sink_config");
  assert.ok(
    SCHEMA_TABLES.find((table) => table.name === "connector_source").columns.some(
      (column) => column.name === "sink_config",
    ),
    "当前声明里必须仍然有 sink_config，否则这条用例失去意义",
  );

  ensureSchema(db);

  assert.ok(columnNames(db, "connector_source").includes("sink_config"), "sink_config 应被补齐");
  const row = db.prepare("SELECT * FROM connector_source WHERE id = ?").get("src1");
  assert.equal(row.name, "HN");
  assert.equal(row.config, '{"url":"https://example.test/rss"}', "旧值不能被结构补齐改写");
  assert.equal(row.sink, "message");
  assert.equal(row.rev, 2);
  assert.equal(row.sink_config, "{}", "新列应回填声明的默认值");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM connector_source").get().n, 1, "旧数据不能丢");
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
