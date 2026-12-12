/**
 * 结构迁移的形状探测：表结构版本号会被云同步写高，任何「按版本号补列」的老路都会失效。
 * 这组测试锁定三件事：
 * 1) 缺 note 的老库 + 已写高的 schema_version，启动后仍能补列并正常读写；
 * 2) 入站同步不会把远端更高的 schema_version 写进本机；
 * 3) vault_set.color 的下线只看形状，不看版本号。
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.WB_HOME = mkdtempSync(join(tmpdir(), "wb-vault-migrate-"));

const { ensureSchema, probeStructure, hasColumn, columnNames, headerGet } = await import("../lib/db/db.js");
const { createDomain } = await import("../lib/index.js");

/** 造一个 0.8.0 形状的老库：没有 note 列，但 header 已被同步写成最新版本。 */
function oldDb(schemaVersion = 10) {
  const db = new DatabaseSync(":memory:");
  db.exec(
    "CREATE TABLE vault_header (" +
      "id INTEGER PRIMARY KEY CHECK (id = 1)," +
      "schema_version INTEGER NOT NULL DEFAULT 3," +
      "salt TEXT, kdf TEXT, wrapped_dek TEXT," +
      "passphrase_fp TEXT NOT NULL DEFAULT ''," +
      "passphrase_rev INTEGER NOT NULL DEFAULT 1," +
      "created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL," +
      "rev INTEGER NOT NULL DEFAULT 1" +
      ")",
  );
  db.exec(
    "CREATE TABLE vault_set_secret (" +
      "id TEXT PRIMARY KEY, set_id TEXT NOT NULL, secret_id TEXT NOT NULL," +
      "created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL," +
      "deleted_at INTEGER, rev INTEGER NOT NULL DEFAULT 1" +
      ")",
  );
  db.prepare(
    "INSERT INTO vault_header(id, schema_version, salt, kdf, wrapped_dek, passphrase_fp, passphrase_rev, created_at, updated_at) " +
      "VALUES(1, ?, 'salt', 'kdf', 'wrapped', '', 1, 1, 1)",
  ).run(schemaVersion);
  return db;
}

test("老库版本号已是 10 且缺 note：ensureSchema 仍按形状补列，读写正常", () => {
  const db = oldDb(10);
  assert.equal(hasColumn(db, "vault_set_secret", "note"), false);

  ensureSchema(db);

  assert.equal(hasColumn(db, "vault_set_secret", "note"), true);
  db.prepare(
    "INSERT INTO vault_set_secret(id, set_id, secret_id, note, created_at, updated_at, rev) VALUES(?,?,?,?,?,?,?)",
  ).run("ss1", "set1", "sec1", "本集合备注", 1, 1, 1);
  const row = db.prepare("SELECT note FROM vault_set_secret WHERE id = ?").get("ss1");
  assert.equal(row.note, "本集合备注");
  // 版本号不该被结构探测改动方向带偏。
  assert.equal(Number(headerGet(db).schema_version), 10);
});

test("结构探测幂等：连跑两次不重复加列、不抛错", () => {
  const db = oldDb(9);
  ensureSchema(db);
  const columnsBefore = columnNames(db, "vault_set_secret").join(",");
  assert.equal(probeStructure(db), false);
  ensureSchema(db);
  assert.equal(columnNames(db, "vault_set_secret").join(","), columnsBefore);
  assert.equal(Number(headerGet(db).schema_version), 10);
});

test("同步入站：远端更高的 schema_version 收口到本机结构版本，不采纳", () => {
  const domain = createDomain({});
  const header = domain.sync.tables.find((table) => table.name === "vault_header");
  assert.equal(typeof header.normalizeIncoming, "function");
  const merged = header.normalizeIncoming({ db: null, local: null, row: { id: 1, schema_version: 12, salt: "云上的盐" } });
  assert.equal(merged.schema_version, 10);
  assert.equal(merged.salt, "云上的盐");
  const older = header.normalizeIncoming({ db: null, local: null, row: { id: 1, schema_version: 9 } });
  assert.equal(older.schema_version, 9);
});

test("vault_set.color 下线只看形状：版本号已是 10 也要删列", () => {
  const db = oldDb(10);
  ensureSchema(db);
  db.exec("ALTER TABLE vault_set ADD COLUMN color TEXT");
  ensureSchema(db);
  assert.equal(hasColumn(db, "vault_set", "color"), false);
  assert.equal(Number(headerGet(db).schema_version), 10);
});
