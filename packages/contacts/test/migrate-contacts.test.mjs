/**
 * 联系人域结构迁移回归：老库缺列时按 PRAGMA 形状补齐，旧数据不丢，重复执行幂等。
 *
 * fixture 只造旧形状的 contact 表（当前声明里有 rev，老库没有），其余表交给
 * ensureSchema 建出来。这样一条用例同时锁住「补列」与「建表」两个入口。
 * 运行：pnpm test:migrate-contacts
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
const { ensureSchema, SCHEMA_TABLES } = await import("../lib/db/db.js");

/** 旧形状：缺 rev 列，其余与当前 contact 声明一致。 */
const OLD_CONTACT_DDL = `CREATE TABLE contact (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  org TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  birthday TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER
)`;

function oldDb() {
  const db = new DatabaseSync(":memory:");
  db.exec(OLD_CONTACT_DDL);
  db.prepare(
    "INSERT INTO contact(id, name, org, title, note, birthday, created_at, updated_at, deleted_at) VALUES(?,?,?,?,?,?,?,?,?)",
  ).run("c1", "张三", "Acme", "工程师", "旧备注", "1990-01-01", 100, 200, null);
  return db;
}

function columnNames(db, table) {
  return db.prepare("PRAGMA table_info(" + table + ")").all().map((row) => row.name);
}

function snapshot(db) {
  return {
    columns: columnNames(db, "contact").join(","),
    rows: db.prepare("SELECT * FROM contact ORDER BY id").all(),
  };
}

test("老库缺 contact.rev：ensureSchema 自动补列，旧行原样保留并回填默认值", () => {
  const db = oldDb();
  assert.ok(!columnNames(db, "contact").includes("rev"), "fixture 必须真的缺 rev");
  assert.ok(
    SCHEMA_TABLES.find((table) => table.name === "contact").columns.some((column) => column.name === "rev"),
    "当前声明里必须仍然有 rev，否则这条用例失去意义",
  );

  ensureSchema(db);

  assert.ok(columnNames(db, "contact").includes("rev"), "rev 应被补齐");
  const row = db.prepare("SELECT * FROM contact WHERE id = ?").get("c1");
  assert.equal(row.name, "张三");
  assert.equal(row.org, "Acme");
  assert.equal(row.note, "旧备注");
  assert.equal(row.updated_at, 200, "旧值不能被结构补齐改写");
  assert.equal(row.rev, 1, "新列应回填声明的默认值");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM contact").get().n, 1, "旧数据不能丢");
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

/**
 * 子表（多值字段/分组成员）是参与云同步后补的列：老库没有 updated_at/deleted_at/rev。
 * 分组成员还带 UNIQUE(group_id, contact_id)，补列不能破坏它——墓碑行仍占这个唯一键，
 * 所以「重新加组」必须唤醒旧行而不是再插一条。
 */
const OLD_FIELD_DDL = `CREATE TABLE contact_field (
  id TEXT PRIMARY KEY,
  contact_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  label TEXT NOT NULL DEFAULT '',
  value TEXT NOT NULL,
  primary_flag INTEGER NOT NULL DEFAULT 0,
  sort INTEGER NOT NULL DEFAULT 0
)`;

const OLD_MEMBER_DDL = `CREATE TABLE contact_group_member (
  id TEXT PRIMARY KEY,
  group_id TEXT NOT NULL,
  contact_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  UNIQUE(group_id, contact_id)
)`;

function oldChildDb() {
  const db = new DatabaseSync(":memory:");
  db.exec(OLD_FIELD_DDL);
  db.exec(OLD_MEMBER_DDL);
  db.prepare("INSERT INTO contact_field(id,contact_id,kind,label,value,primary_flag,sort) VALUES(?,?,?,?,?,?,?)")
    .run("f1", "c1", "email", "", "z@x.com", 1, 0);
  db.prepare("INSERT INTO contact_group_member(id,group_id,contact_id,created_at) VALUES(?,?,?,?)")
    .run("m1", "g1", "c1", 100);
  return db;
}

test("老库的字段/分组成员缺同步列：ensureSchema 补齐且旧行保持非墓碑、唯一约束仍在", () => {
  const db = oldChildDb();
  for (const table of ["contact_field", "contact_group_member"]) {
    assert.ok(!columnNames(db, table).includes("updated_at"), "fixture 必须真的缺 updated_at（" + table + "）");
  }

  ensureSchema(db);

  for (const table of ["contact_field", "contact_group_member"]) {
    for (const column of ["updated_at", "deleted_at", "rev"]) {
      assert.ok(columnNames(db, table).includes(column), table + " 应补齐 " + column);
    }
  }
  const field = db.prepare("SELECT * FROM contact_field WHERE id = 'f1'").get();
  assert.equal(field.value, "z@x.com");
  assert.equal(field.deleted_at, null, "补列不能把旧行变成墓碑");
  assert.equal(Number(field.updated_at), 0, "老行没有真实更新时间，回填声明的默认值 0");
  const member = db.prepare("SELECT * FROM contact_group_member WHERE id = 'm1'").get();
  assert.equal(member.group_id, "g1");
  assert.equal(member.deleted_at, null);
  assert.throws(
    () => db.prepare("INSERT INTO contact_group_member(id,group_id,contact_id,created_at,updated_at) VALUES(?,?,?,?,?)").run("m2", "g1", "c1", 100, 0),
    /UNIQUE/i,
    "补列后 UNIQUE(group_id, contact_id) 必须仍然生效",
  );
  db.close();
});

test("子表补列幂等：第二次 ensureSchema 不改列、不动旧行", () => {
  const db = oldChildDb();
  ensureSchema(db);
  const snap = () => ["contact_field", "contact_group_member"].map((table) => ({
    columns: columnNames(db, table).join(","),
    rows: db.prepare("SELECT * FROM " + table + " ORDER BY id").all(),
  }));
  const before = snap();

  ensureSchema(db);

  assert.deepEqual(snap(), before, "重复执行不应重复加列或改写行");
  db.close();
});
