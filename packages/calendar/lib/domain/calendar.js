/** 日历域引擎：本地日历、事件、参与人、提醒；RRULE 只存原文，不展开。 */
import { calRow, eventRow, newId, now } from "../db/db.js";

export function createCalendar({ db, host, log }) {
  const one = (sql, ...args) => db.prepare(sql).get(...args);
  const all = (sql, ...args) => db.prepare(sql).all(...args);
  const run = (sql, ...args) => db.prepare(sql).run(...args);

  function cal(id) {
    const row = one("SELECT * FROM calendar WHERE id=? AND deleted_at IS NULL", id);
    if (!row) throw new Error("日历不存在：" + id);
    return row;
  }
  function event(id) {
    const row = one("SELECT * FROM calendar_event WHERE id=? AND deleted_at IS NULL", id);
    if (!row) throw new Error("事件不存在：" + id);
    const out = eventRow(row);
    out.attendees = all("SELECT id,name,email,role,status FROM calendar_attendee WHERE event_id=? AND deleted_at IS NULL ORDER BY rowid", id);
    out.reminders = all("SELECT id,minutes_before,channel,enabled FROM calendar_reminder WHERE event_id=? AND deleted_at IS NULL ORDER BY minutes_before", id).map((r) => ({ id: r.id, minutesBefore: r.minutes_before, channel: r.channel, enabled: !!r.enabled }));
    return out;
  }

  /**
   * 子表整组替换：同一自然键的行原地改内容（id 不变），新出现的插入，消失的改墓碑。
   * 不能像早先那样「先 DELETE 再 INSERT」——子表参与云同步后，物理删除不会留下删除记录，
   * 其它设备下一轮拉取就把旧行原样拉回来，看起来像改了又弹回去。
   */
  function attendeeKey(email, name) {
    return String(email || "").trim().toLowerCase() + "|" + String(name || "").trim();
  }
  function reminderKey(minutes, channel) {
    return String(Number(minutes) || 0) + "|" + String(channel || "message");
  }
  function replaceAttendees(eventId, list) {
    const ts = now();
    const before = all("SELECT * FROM calendar_attendee WHERE event_id=? AND deleted_at IS NULL", eventId);
    const byKey = new Map(before.map((r) => [attendeeKey(r.email, r.name), r]));
    const seen = new Set();
    for (const a of Array.isArray(list) ? list.slice(0, 50) : []) {
      if (!a || (!a.email && !a.name)) continue;
      const name = String(a.name || "");
      const email = String(a.email || "");
      const role = String(a.role || "required");
      const status = String(a.status || "needs-action");
      const key = attendeeKey(email, name);
      if (seen.has(key)) continue;
      seen.add(key);
      const local = byKey.get(key);
      if (!local) {
        run("INSERT INTO calendar_attendee (id,event_id,name,email,role,status,updated_at) VALUES (?,?,?,?,?,?,?)", newId("att"), eventId, name, email, role, status, ts);
      } else if (local.role !== role || local.status !== status || local.name !== name || local.email !== email) {
        run("UPDATE calendar_attendee SET name=?,email=?,role=?,status=?,updated_at=?,rev=rev+1 WHERE id=?", name, email, role, status, ts, local.id);
      }
    }
    for (const r of before) {
      if (seen.has(attendeeKey(r.email, r.name))) continue;
      run("UPDATE calendar_attendee SET deleted_at=?,updated_at=?,rev=rev+1 WHERE id=?", ts, ts, r.id);
    }
  }
  function replaceReminders(eventId, list) {
    const ts = now();
    const before = all("SELECT * FROM calendar_reminder WHERE event_id=? AND deleted_at IS NULL", eventId);
    const byKey = new Map(before.map((r) => [reminderKey(r.minutes_before, r.channel), r]));
    const seen = new Set();
    for (const m of Array.isArray(list) ? list.slice(0, 5) : []) {
      const minutes = Number(m && (m.minutesBefore ?? m.minutes_before)) || 15;
      const channel = String((m && m.channel) || "message");
      const enabled = m && m.enabled === false ? 0 : 1;
      const key = reminderKey(minutes, channel);
      if (seen.has(key)) continue;
      seen.add(key);
      const local = byKey.get(key);
      if (!local) {
        run("INSERT INTO calendar_reminder (id,event_id,minutes_before,channel,enabled,created_at,updated_at) VALUES (?,?,?,?,?,?,?)", newId("rem"), eventId, minutes, channel, enabled, ts, ts);
      } else if (!!local.enabled !== !!enabled) {
        run("UPDATE calendar_reminder SET enabled=?,updated_at=?,rev=rev+1 WHERE id=?", enabled, ts, local.id);
      }
    }
    for (const r of before) {
      if (seen.has(reminderKey(r.minutes_before, r.channel))) continue;
      run("UPDATE calendar_reminder SET deleted_at=?,updated_at=?,rev=rev+1 WHERE id=?", ts, ts, r.id);
    }
  }

  function status() {
    return { version: "0.1.0", calendars: one("SELECT COUNT(*) n FROM calendar WHERE deleted_at IS NULL").n, events: one("SELECT COUNT(*) n FROM calendar_event WHERE deleted_at IS NULL").n, upcoming: one("SELECT COUNT(*) n FROM calendar_event WHERE deleted_at IS NULL AND start_at>=?", now()).n };
  }
  function listCalendars() {
    return { items: all("SELECT * FROM calendar WHERE deleted_at IS NULL ORDER BY created_at").map(calRow) };
  }
  function createCalendar(input = {}) {
    const name = String(input.name || "").trim();
    if (!name) throw new Error("日历名称不能为空");
    const id = newId("cal");
    run("INSERT INTO calendar (id,name,color,tz,created_at,updated_at) VALUES (?,?,?,?,?,?)", id, name, String(input.color || ""), String(input.tz || "Asia/Shanghai"), now(), now());
    log("[calendar] calendar created", id);
    return calRow(cal(id));
  }
  function updateCalendar(input = {}) {
    const row = cal(input.id);
    run("UPDATE calendar SET name=?,color=?,tz=?,updated_at=?,rev=rev+1 WHERE id=?", input.name !== undefined ? String(input.name).trim() || row.name : row.name, input.color !== undefined ? String(input.color) : row.color, input.tz !== undefined ? String(input.tz) : row.tz, now(), row.id);
    return calRow(cal(row.id));
  }
  function deleteCalendar(id) {
    cal(id);
    run("UPDATE calendar SET deleted_at=?,updated_at=? WHERE id=?", now(), now(), id);
    return { deleted: true, id };
  }

  function eventsBetween(input = {}) {
    const from = Number(input.from ?? now() - 86400000);
    const to = Number(input.to ?? now() + 7 * 86400000);
    if (!Number.isFinite(from) || !Number.isFinite(to) || to < from) throw new Error("时间范围不合法");
    const limit = Math.min(Math.max(Number(input.limit) || 100, 1), 500);
    const rows = input.calendarId
      ? all("SELECT * FROM calendar_event WHERE deleted_at IS NULL AND calendar_id=? AND start_at<? AND end_at>=? ORDER BY start_at LIMIT ?", input.calendarId, to, from, limit)
      : all("SELECT * FROM calendar_event WHERE deleted_at IS NULL AND start_at<? AND end_at>=? ORDER BY start_at LIMIT ?", to, from, limit);
    return { items: rows.map(eventRow), from, to };
  }
  function createEvent(input = {}) {
    const calendarId = String(input.calendarId || "");
    if (!calendarId) {
      const first = one("SELECT id FROM calendar WHERE deleted_at IS NULL ORDER BY created_at LIMIT 1");
      if (!first) throw new Error("请先创建日历");
      input = { ...input, calendarId: first.id };
    }
    cal(input.calendarId);
    const title = String(input.title || "").trim();
    if (!title) throw new Error("事件标题不能为空");
    const startAt = Number(input.startAt);
    const endAt = Number(input.endAt ?? startAt + 3600000);
    if (!Number.isFinite(startAt) || !Number.isFinite(endAt) || endAt < startAt) throw new Error("事件时间不合法");
    const id = newId("evt");
    db.exec("BEGIN");
    try {
      run("INSERT INTO calendar_event (id,calendar_id,title,description,location,start_at,end_at,all_day,tz,rrule,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)", id, input.calendarId, title, String(input.description || ""), String(input.location || ""), startAt, endAt, input.allDay ? 1 : 0, String(input.tz || "Asia/Shanghai"), String(input.rrule || ""), String(input.status || "confirmed"), now(), now());
      replaceAttendees(id, input.attendees);
      replaceReminders(id, input.reminders);
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); throw e; }
    return event(id);
  }
  function updateEvent(input = {}) {
    const old = event(input.id);
    run("UPDATE calendar_event SET title=?,description=?,location=?,start_at=?,end_at=?,all_day=?,tz=?,rrule=?,status=?,updated_at=?,rev=rev+1 WHERE id=?", input.title !== undefined ? String(input.title).trim() || old.title : old.title, input.description !== undefined ? String(input.description) : old.description, input.location !== undefined ? String(input.location) : old.location, input.startAt !== undefined ? Number(input.startAt) : old.startAt, input.endAt !== undefined ? Number(input.endAt) : old.endAt, input.allDay !== undefined ? (input.allDay ? 1 : 0) : (old.allDay ? 1 : 0), input.tz !== undefined ? String(input.tz) : old.tz, input.rrule !== undefined ? String(input.rrule) : old.rrule, input.status !== undefined ? String(input.status) : old.status, now(), old.id);
    return event(old.id);
  }
  function deleteEvent(id) {
    event(id);
    run("UPDATE calendar_event SET deleted_at=?,updated_at=? WHERE id=?", now(), now(), id);
    return { deleted: true, id };
  }
  async function remind(input = {}) {
    const ev = event(input.id);
    const minutes = Number(input.minutesBefore ?? 15);
    const text = `${ev.title} 将在 ${minutes} 分钟后开始` + (ev.location ? `（${ev.location}）` : "");
    const r = await host.call("message.send", { title: "日历提醒", body: text, level: "info", source: "calendar", dedupeKey: "cal:" + ev.id + ":" + minutes }, "plugin");
    return { sent: true, result: r && r.result !== undefined ? r.result : r, eventId: ev.id };
  }
  function stats() {
    const from = now();
    const to = from + 7 * 86400000;
    return { ...status(), next7d: one("SELECT COUNT(*) n FROM calendar_event WHERE deleted_at IS NULL AND start_at>=? AND start_at<?", from, to).n, calendars: one("SELECT COUNT(*) n FROM calendar WHERE deleted_at IS NULL").n };
  }
  function search(q, { limit = 10 } = {}) {
    const like = "%" + String(q || "").replace(/[\\%_]/g, "\\$&") + "%";
    return all("SELECT id,title,description,start_at FROM calendar_event WHERE deleted_at IS NULL AND (title LIKE ? ESCAPE '\\' OR description LIKE ? ESCAPE '\\' OR location LIKE ? ESCAPE '\\') ORDER BY start_at DESC LIMIT ?", like, like, like, limit).map((r) => ({ id: r.id, title: r.title, snippet: r.description || "", at: r.start_at, view: "events" }));
  }
  // 备份导入：日历按 id（或同名）UPSERT，事件按 id（或标题+起止）UPSERT，三档策略与备份规格一致。
  // 同一份备份导入两次不应该再长出第二份日历或事件。
  const IMPORT_POLICIES = ["newest", "skip", "overwrite"];
  function importStamp(row) {
    return {
      created: Number(row && row.createdAt) > 0 ? Number(row.createdAt) : now(),
      updated: Number(row && row.updatedAt) > 0 ? Number(row.updatedAt) : now(),
      rev: Number(row && row.rev) > 0 ? Number(row.rev) : 1,
    };
  }
  function importCalendarRow(cal, mode, report) {
    const name = String((cal && cal.name) || "").trim();
    if (!name) throw new Error("日历名称不能为空");
    const backupId = typeof (cal && cal.id) === "string" ? cal.id.trim() : "";
    let local = backupId ? one("SELECT * FROM calendar WHERE id=?", backupId) : null;
    if (!local) local = one("SELECT * FROM calendar WHERE deleted_at IS NULL AND name=? ORDER BY created_at LIMIT 1", name);
    if (local && local.deleted_at !== null && local.deleted_at !== undefined) { report.skipped += 1; return; }
    const stamp = importStamp(cal);
    if (local && (mode === "skip" || (mode === "newest" && Number(local.updated_at) >= stamp.updated))) { report.skipped += 1; return; }
    const id = local ? local.id : (backupId || newId("cal"));
    run(
      `INSERT INTO calendar (id,name,color,tz,created_at,updated_at,rev) VALUES (?,?,?,?,?,?,?)
       ON CONFLICT(id) DO UPDATE SET name=excluded.name,color=excluded.color,tz=excluded.tz,created_at=excluded.created_at,updated_at=excluded.updated_at,rev=excluded.rev,deleted_at=NULL`,
      id, name, String(cal.color || ""), String(cal.tz || "Asia/Shanghai"), stamp.created, stamp.updated, stamp.rev,
    );
    report.imported += 1;
  }
  function importEventRow(ev, mode, report) {
    const title = String((ev && ev.title) || "").trim();
    if (!title) throw new Error("事件标题不能为空");
    const startAt = Number(ev.startAt);
    const endAt = Number(ev.endAt ?? startAt + 3600000);
    if (!Number.isFinite(startAt) || !Number.isFinite(endAt) || endAt < startAt) throw new Error("事件时间不合法");
    const backupId = typeof ev.id === "string" ? ev.id.trim() : "";
    let local = backupId ? one("SELECT * FROM calendar_event WHERE id=?", backupId) : null;
    if (!local) local = one("SELECT * FROM calendar_event WHERE deleted_at IS NULL AND title=? AND start_at=? AND end_at=? ORDER BY created_at LIMIT 1", title, startAt, endAt);
    if (local && local.deleted_at !== null && local.deleted_at !== undefined) { report.skipped += 1; return; }
    const stamp = importStamp(ev);
    if (local && (mode === "skip" || (mode === "newest" && Number(local.updated_at) >= stamp.updated))) { report.skipped += 1; return; }
    const wanted = String(ev.calendarId || "");
    const calendarId = wanted && one("SELECT id FROM calendar WHERE id=? AND deleted_at IS NULL", wanted)
      ? wanted
      : (local ? local.calendar_id : (one("SELECT id FROM calendar WHERE deleted_at IS NULL ORDER BY created_at LIMIT 1") || {}).id);
    if (!calendarId) throw new Error("请先创建日历");
    const id = local ? local.id : (backupId || newId("evt"));
    db.exec("BEGIN");
    try {
      run(
        `INSERT INTO calendar_event (id,calendar_id,title,description,location,start_at,end_at,all_day,tz,rrule,status,created_at,updated_at,rev)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
         ON CONFLICT(id) DO UPDATE SET calendar_id=excluded.calendar_id,title=excluded.title,description=excluded.description,location=excluded.location,start_at=excluded.start_at,end_at=excluded.end_at,all_day=excluded.all_day,tz=excluded.tz,rrule=excluded.rrule,status=excluded.status,created_at=excluded.created_at,updated_at=excluded.updated_at,rev=excluded.rev,deleted_at=NULL`,
        id, calendarId, title, String(ev.description || ""), String(ev.location || ""), startAt, endAt, ev.allDay ? 1 : 0,
        String(ev.tz || "Asia/Shanghai"), String(ev.rrule || ""), String(ev.status || "confirmed"), stamp.created, stamp.updated, stamp.rev,
      );
      // 参与人与提醒随事件整体替换：旧行改墓碑而不是物理删除，其它设备才看得到「删掉了」。
      replaceAttendees(id, ev.attendees);
      replaceReminders(id, ev.reminders);
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); throw e; }
    report.imported += 1;
  }
  function importBackup(payload, policy) {
    const mode = IMPORT_POLICIES.includes(policy) ? policy : "newest";
    const report = { ok: true, imported: 0, skipped: 0, failed: 0, policy: mode };
    // 宿主把模块 JSON 原文交给域，域自己解析。
    let raw = payload;
    if (typeof raw === "string") {
      try { raw = JSON.parse(raw); } catch { raw = {}; }
    }
    const data = raw && typeof raw === "object" ? raw : {};
    for (const cal of Array.isArray(data.calendars) ? data.calendars : []) {
      try { importCalendarRow(cal, mode, report); } catch { report.failed += 1; }
    }
    for (const ev of Array.isArray(data.events) ? data.events : []) {
      try { importEventRow(ev, mode, report); } catch { report.failed += 1; }
    }
    report.ok = report.failed === 0;
    return report;
  }
  return { status, listCalendars, createCalendar, updateCalendar, deleteCalendar, eventsBetween, event, createEvent, updateEvent, deleteEvent, remind, stats, search, importBackup };
}
