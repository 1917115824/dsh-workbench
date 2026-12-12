import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
const { ensureSchema } = await import("../lib/db/db.js");
const { createCalendar } = await import("../lib/domain/calendar.js");

function make() {
  const db = new DatabaseSync(":memory:");
  ensureSchema(db);
  const calls = [];
  const host = { call: async (name, args) => { calls.push([name, args]); return { result: { id: "m1" } }; } };
  return { db, calls, cal: createCalendar({ db, host, log: () => {} }) };
}

test("日历与事件 CRUD", () => {
  const { cal } = make();
  const c = cal.createCalendar({ name: "工作" });
  const ev = cal.createEvent({ calendarId: c.id, title: "周会", startAt: 1000, endAt: 2000, attendees: [{ email: "a@b.test" }], reminders: [{ minutesBefore: 10 }] });
  assert.equal(ev.title, "周会");
  assert.equal(ev.attendees.length, 1);
  assert.equal(ev.reminders[0].minutesBefore, 10);
  assert.equal(cal.eventsBetween({ from: 0, to: 3000 }).items.length, 1);
  const up = cal.updateEvent({ id: ev.id, title: "周会（改）" });
  assert.equal(up.title, "周会（改）");
  cal.deleteEvent(ev.id);
  assert.equal(cal.eventsBetween({ from: 0, to: 3000 }).items.length, 0);
});

test("默认日历与时间校验", () => {
  const { cal } = make();
  assert.throws(() => cal.createEvent({ title: "x", startAt: 1 }), /请先创建日历/);
  const c = cal.createCalendar({ name: "默认" });
  const ev = cal.createEvent({ title: "x", startAt: 10 });
  assert.equal(ev.calendarId, c.id);
  assert.equal(ev.endAt, 10 + 3600000);
  assert.throws(() => cal.createEvent({ title: "y", startAt: 20, endAt: 10 }), /时间不合法/);
});

test("提醒走 message.send 并带 dedupeKey", async () => {
  const { cal, calls } = make();
  cal.createCalendar({ name: "默认" });
  const ev = cal.createEvent({ title: "面试", startAt: 5000, location: "线上" });
  const r = await cal.remind({ id: ev.id, minutesBefore: 30 });
  assert.equal(r.sent, true);
  assert.equal(calls[0][0], "message.send");
  assert.equal(calls[0][1].dedupeKey, "cal:" + ev.id + ":30");
});

// 数据浏览已收敛到宿主统一「数据」页（按 calendars 域的表声明聚合），插件不再自带数据页，
// 也不再注册 calendar.dataTables/calendar.dataQuery。
test("不再提供数据页 action", () => {
  const { cal } = make();
  assert.equal(typeof cal.dataQuery, "undefined", "引擎不再实现 dataQuery");
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.ok(!pkg.wb.addon.toolActions.includes("calendar.dataTables"), "action 清单不再有 dataTables");
  assert.ok(!pkg.wb.addon.toolActions.includes("calendar.dataQuery"), "action 清单不再有 dataQuery");
  assert.ok(!pkg.wb.addon.views.includes("data"), "视图清单不再有数据页");
});

test("搜索标题/描述/地点", () => {
  const { cal } = make();
  cal.createCalendar({ name: "A" });
  cal.createEvent({ title: "评审", startAt: 1, description: "工作台", location: "会议室" });
  assert.equal(cal.search("评审").length, 1);
  assert.equal(cal.search("工作台").length, 1);
  assert.equal(cal.search("会议室").length, 1);
});

test("备份导入幂等：同一份备份导入两次不新增日历或事件", () => {
  const { cal } = make();
  const c = cal.createCalendar({ name: "工作" });
  cal.createEvent({ calendarId: c.id, title: "周会", startAt: 1000, endAt: 2000, attendees: [{ email: "a@b.test" }], reminders: [{ minutesBefore: 10 }] });
  const payload = () => ({
    calendars: cal.listCalendars().items,
    events: cal.eventsBetween({ from: 0, to: 3000 }).items,
  });

  const first = cal.importBackup(payload(), "newest");
  assert.equal(first.failed, 0);
  assert.equal(cal.listCalendars().items.length, 1);
  assert.equal(cal.eventsBetween({ from: 0, to: 3000 }).items.length, 1);
  // 参与人与提醒不能被重复追加。
  assert.equal(cal.event(cal.eventsBetween({ from: 0, to: 3000 }).items[0].id).attendees.length, 1);

  // 老备份没有 id 时按「标题 + 起止」兜底，同样不产生第二份。
  const noIds = payload();
  noIds.events = noIds.events.map(({ id, ...rest }) => rest);
  noIds.calendars = noIds.calendars.map(({ id, ...rest }) => rest);
  assert.equal(cal.importBackup(noIds, "overwrite").failed, 0);
  assert.equal(cal.listCalendars().items.length, 1);
  assert.equal(cal.eventsBetween({ from: 0, to: 3000 }).items.length, 1);

  const third = cal.importBackup(noIds, "skip");
  assert.equal(third.skipped, 2); // 一份日历 + 一个事件
});

test("备份导入三档策略作用于事件", () => {
  const { cal } = make();
  const c = cal.createCalendar({ name: "工作" });
  const ev = cal.createEvent({ calendarId: c.id, title: "周会", startAt: 1000, endAt: 2000 });
  const newer = { ...ev, title: "备份新标题", updatedAt: ev.updatedAt + 5000 };
  const older = { ...ev, title: "备份旧标题", updatedAt: ev.updatedAt - 5000 };

  cal.importBackup({ calendars: [], events: [newer] }, "skip");
  assert.equal(cal.event(ev.id).title, "周会");
  cal.importBackup({ calendars: [], events: [older] }, "newest");
  assert.equal(cal.event(ev.id).title, "周会");
  cal.importBackup({ calendars: [], events: [newer] }, "newest");
  assert.equal(cal.event(ev.id).title, "备份新标题");
  cal.importBackup({ calendars: [], events: [older] }, "overwrite");
  assert.equal(cal.event(ev.id).title, "备份旧标题");
});
