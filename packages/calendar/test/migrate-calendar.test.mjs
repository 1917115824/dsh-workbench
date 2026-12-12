/**
 * 日历域结构迁移回归：老库缺列时按 PRAGMA 形状补齐，旧数据不丢，重复执行幂等。
 *
 * fixture 只造旧形状的 calendar_event 表（当前声明里有 status，老库没有），
 * 日历等其余表交给 ensureSchema 建出来。
 * 运行：pnpm test:migrate-calendar
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
const { ensureSchema, SCHEMA_TABLES } = await import("../lib/db/db.js");

/** 旧形状：缺 status 列，其余与当前 calendar_event 声明一致。 */
const OLD_EVENT_DDL = `CREATE TABLE calendar_event (
  id TEXT PRIMARY KEY,
  calendar_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  start_at INTEGER NOT NULL,
  end_at INTEGER NOT NULL,
  all_day INTEGER NOT NULL DEFAULT 0,
  tz TEXT NOT NULL DEFAULT 'Asia/Shanghai',
  rrule TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER,
  rev INTEGER NOT NULL DEFAULT 1
)`;

function oldDb() {
  const db = new DatabaseSync(":memory:");
  db.exec(OLD_EVENT_DDL);
  db.prepare(
    "INSERT INTO calendar_event(id, calendar_id, title, description, location, start_at, end_at, all_day, tz, rrule, created_at, updated_at, deleted_at, rev) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
  ).run("e1", "cal1", "周会", "旧描述", "会议室", 1000, 2000, 0, "Asia/Shanghai", "", 100, 200, null, 3);
  return db;
}

function columnNames(db, table) {
  return db.prepare("PRAGMA table_info(" + table + ")").all().map((row) => row.name);
}

function snapshot(db) {
  return {
    columns: columnNames(db, "calendar_event").join(","),
    rows: db.prepare("SELECT * FROM calendar_event ORDER BY id").all(),
  };
}

test("老库缺 calendar_event.status：ensureSchema 自动补列，旧行原样保留并回填默认值", () => {
  const db = oldDb();
  assert.ok(!columnNames(db, "calendar_event").includes("status"), "fixture 必须真的缺 status");
  assert.ok(
    SCHEMA_TABLES.find((table) => table.name === "calendar_event").columns.some((column) => column.name === "status"),
    "当前声明里必须仍然有 status，否则这条用例失去意义",
  );

  ensureSchema(db);

  assert.ok(columnNames(db, "calendar_event").includes("status"), "status 应被补齐");
  const row = db.prepare("SELECT * FROM calendar_event WHERE id = ?").get("e1");
  assert.equal(row.title, "周会");
  assert.equal(row.start_at, 1000);
  assert.equal(row.rev, 3, "旧值不能被结构补齐改写");
  assert.equal(row.status, "confirmed", "新列应回填声明的默认值");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM calendar_event").get().n, 1, "旧数据不能丢");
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
 * 子表（参与人/提醒）是参与云同步后补的列：老库没有 updated_at/deleted_at/rev。
 * 这三列都不能让旧行变成「墓碑」或「时间戳为真」的行——updated_at 回填 0 表示「从没记过」，
 * 行级策略下一轮会把它当最旧版本推上去，deleted_at 必须是 NULL。
 */
const OLD_ATTENDEE_DDL = `CREATE TABLE calendar_attendee (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'required',
  status TEXT NOT NULL DEFAULT 'needs-action'
)`;

const OLD_REMINDER_DDL = `CREATE TABLE calendar_reminder (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL,
  minutes_before INTEGER NOT NULL DEFAULT 15,
  channel TEXT NOT NULL DEFAULT 'message',
  enabled INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL
)`;

function oldChildDb() {
  const db = new DatabaseSync(":memory:");
  db.exec(OLD_ATTENDEE_DDL);
  db.exec(OLD_REMINDER_DDL);
  db.prepare("INSERT INTO calendar_attendee(id,event_id,name,email,role,status) VALUES(?,?,?,?,?,?)")
    .run("a1", "e1", "张三", "z@x.com", "required", "accepted");
  db.prepare("INSERT INTO calendar_reminder(id,event_id,minutes_before,channel,enabled,created_at) VALUES(?,?,?,?,?,?)")
    .run("r1", "e1", 15, "message", 1, 100);
  return db;
}

test("老库的参与人/提醒缺同步列：ensureSchema 补齐 updated_at/deleted_at/rev，旧行保持非墓碑", () => {
  const db = oldChildDb();
  for (const table of ["calendar_attendee", "calendar_reminder"]) {
    assert.ok(!columnNames(db, table).includes("updated_at"), "fixture 必须真的缺 updated_at（" + table + "）");
  }

  ensureSchema(db);

  for (const table of ["calendar_attendee", "calendar_reminder"]) {
    for (const column of ["updated_at", "deleted_at", "rev"]) {
      assert.ok(columnNames(db, table).includes(column), table + " 应补齐 " + column);
    }
  }
  const attendee = db.prepare("SELECT * FROM calendar_attendee WHERE id = 'a1'").get();
  assert.equal(attendee.email, "z@x.com");
  assert.equal(attendee.status, "accepted");
  assert.equal(attendee.deleted_at, null, "补列不能把旧行变成墓碑");
  assert.equal(Number(attendee.updated_at), 0, "老行没有真实更新时间，回填声明的默认值 0");
  assert.equal(Number(attendee.rev), 1);
  const reminder = db.prepare("SELECT * FROM calendar_reminder WHERE id = 'r1'").get();
  assert.equal(Number(reminder.minutes_before), 15);
  assert.equal(reminder.deleted_at, null);
  db.close();
});

test("子表补列幂等：第二次 ensureSchema 不改列、不动旧行", () => {
  const db = oldChildDb();
  ensureSchema(db);
  const before = ["calendar_attendee", "calendar_reminder"].map((table) => ({
    columns: columnNames(db, table).join(","),
    rows: db.prepare("SELECT * FROM " + table + " ORDER BY id").all(),
  }));

  ensureSchema(db);

  const after = ["calendar_attendee", "calendar_reminder"].map((table) => ({
    columns: columnNames(db, table).join(","),
    rows: db.prepare("SELECT * FROM " + table + " ORDER BY id").all(),
  }));
  assert.deepEqual(after, before, "重复执行不应重复加列或改写行");
  db.close();
});
