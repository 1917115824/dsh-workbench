/**
 * 凭据集合（set）：分组与凭据之间的可复用层。
 * 分组 ──< vault_group_set >── 集合 ──< vault_set_secret >── 凭据
 * 关联表只存引用，增删关系不触发重加密（AAD 不含归属）。
 */
import { groupSetRow, newId, now, setRow, setSecretRow, tx } from "../db/db.js";
import { kindsMap } from "./kinds.js";

function assertSetName(name) {
  const value = String(name || "").trim();
  if (!value || value.length > 100) throw new Error("集合名称必填，最多 100 字");
  return value;
}

export function createSets({ db }) {
  /** 集合行 → 对外对象。0.6.0 起集合不再区分账号/普通，也没有账号字段。 */
  function setView(row) {
    return row ? setRow(row) : null;
  }

  function setOrThrow(id) {
    const row = db.prepare("SELECT * FROM vault_set WHERE id = ? AND deleted_at IS NULL").get(String(id || ""));
    if (!row) throw new Error("集合不存在：" + id);
    return row;
  }

  function groupName(groupId) {
    const row = db.prepare("SELECT name FROM vault_group WHERE id = ? AND deleted_at IS NULL").get(String(groupId || ""));
    return row ? String(row.name) : "";
  }

  function findSetByName(name) {
    return db.prepare("SELECT * FROM vault_set WHERE name = ? AND deleted_at IS NULL").get(String(name)) || null;
  }

  function touchSet(setId) {
    db.prepare("UPDATE vault_set SET updated_at = ?, rev = rev + 1 WHERE id = ?").run(now(), String(setId));
  }

  /** 幂等建集合；同名（全局唯一）直接复用。 */
  function ensureSet(name, extra = {}) {
    const value = assertSetName(name);
    const existing = findSetByName(value);
    if (existing) return setView(existing);
    const ts = now();
    const id = newId("set");
    try {
      db.prepare(
        "INSERT INTO vault_set(id, name, description, created_at, updated_at, rev) " + "VALUES(?, ?, ?, ?, ?, 1)",
      ).run(id, value, String(extra.description || ""), ts, ts);
    } catch (error) {
      if (!String(error && error.message).includes("UNIQUE")) throw error;
      const row = findSetByName(value);
      if (!row) throw error;
      return setView(row);
    }
    return setView(db.prepare("SELECT * FROM vault_set WHERE id = ?").get(id));
  }

  function linkGroupSet(groupId, setId) {
    const gid = String(groupId || "");
    const sid = String(setId || "");
    if (!gid || !sid) throw new Error("groupId 与 setId 必填");
    const existing = db
      .prepare("SELECT * FROM vault_group_set WHERE group_id = ? AND set_id = ? AND deleted_at IS NULL")
      .get(gid, sid);
    if (existing) return { id: existing.id, existing: true };
    const ts = now();
    const id = newId("gs");
    db.prepare(
      "INSERT INTO vault_group_set(id, group_id, set_id, created_at, updated_at, rev) VALUES(?, ?, ?, ?, ?, 1)",
    ).run(id, gid, sid, ts, ts);
    return { id, existing: false };
  }

  function unlinkGroupSet(groupId, setId) {
    const ts = now();
    const info = db
      .prepare(
        "UPDATE vault_group_set SET deleted_at = ?, updated_at = ?, rev = rev + 1 " +
          "WHERE group_id = ? AND set_id = ? AND deleted_at IS NULL",
      )
      .run(ts, ts, String(groupId), String(setId));
    return { ok: true, removed: Number(info.changes || 0) > 0 };
  }

  /** 备注：本集合下的这条凭据单独一句说明，trim 后最多 200 字，空串表示没有备注。 */
  function assertNote(note) {
    const value = String(note ?? "").trim();
    if (value.length > 200) throw new Error("备注最多 200 字");
    return value;
  }

  /**
   * 幂等绑定：已存在关联时只更新备注（没传备注就不动），不产生第二条关联行。
   * 备注存在关联行上，同一个凭据挂 A、B 两个集合时各自独立。
   */
  function linkSecret(setId, secretId, note) {
    const sid = String(setId || "");
    const kid = String(secretId || "");
    if (!sid || !kid) throw new Error("setId 与 secretId 必填");
    const text = note == null ? null : assertNote(note);
    const existing = db
      .prepare("SELECT * FROM vault_set_secret WHERE set_id = ? AND secret_id = ? AND deleted_at IS NULL")
      .get(sid, kid);
    if (existing) {
      if (text != null && text !== String(existing.note || "")) {
        const ts = now();
        db.prepare("UPDATE vault_set_secret SET note = ?, updated_at = ?, rev = rev + 1 WHERE id = ?").run(
          text,
          ts,
          existing.id,
        );
        touchSet(sid);
        return { id: existing.id, existing: true, noted: true };
      }
      return { id: existing.id, existing: true, noted: false };
    }
    const ts = now();
    const id = newId("ss");
    db.prepare(
      "INSERT INTO vault_set_secret(id, set_id, secret_id, note, created_at, updated_at, rev) VALUES(?, ?, ?, ?, ?, ?, 1)",
    ).run(id, sid, kid, text == null ? "" : text, ts, ts);
    touchSet(sid);
    return { id, existing: false, noted: 0 };
  }

  /** 单独改一条关联的备注；关联不存在时报错，不顺手建关联。 */
  function setSecretNote(args = {}) {
    const sid = String(args.setId || "");
    const kid = String(args.secretId || "");
    if (!sid || !kid) throw new Error("setId 与 secretId 必填");
    const text = assertNote(args.note);
    const existing = db
      .prepare("SELECT * FROM vault_set_secret WHERE set_id = ? AND secret_id = ? AND deleted_at IS NULL")
      .get(sid, kid);
    if (!existing) throw new Error("这条凭据不在该集合里，无法写备注");
    if (text === String(existing.note || "")) return { ok: true, note: text, changed: false };
    const ts = now();
    db.prepare("UPDATE vault_set_secret SET note = ?, updated_at = ?, rev = rev + 1 WHERE id = ?").run(text, ts, existing.id);
    touchSet(sid);
    return { ok: true, note: text, changed: true };
  }

  function unlinkSecret(setId, secretId) {
    const ts = now();
    const info = db
      .prepare(
        "UPDATE vault_set_secret SET deleted_at = ?, updated_at = ?, rev = rev + 1 " +
          "WHERE set_id = ? AND secret_id = ? AND deleted_at IS NULL",
      )
      .run(ts, ts, String(setId), String(secretId));
    touchSet(String(setId));
    return { ok: true, removed: Number(info.changes || 0) > 0 };
  }

  /** 旧分组的「<组名> · 默认」集合；迁移与 plugin 写接口共用。 */
  function ensureDefaultSet(groupId) {
    const gid = String(groupId || "");
    if (!gid) throw new Error("groupId 必填");
    const name = (groupName(gid) || gid) + " · 默认";
    const row = ensureSet(name);
    linkGroupSet(gid, row.id);
    return row;
  }

  function setsOfGroup(groupId) {
    const rows = db
      .prepare(
        "SELECT s.* FROM vault_set s JOIN vault_group_set gs ON gs.set_id = s.id " +
          "WHERE gs.group_id = ? AND gs.deleted_at IS NULL AND s.deleted_at IS NULL ORDER BY s.name COLLATE NOCASE",
      )
      .all(String(groupId || ""));
    return rows.map(setView);
  }

  function groupsOfSet(setId) {
    return db
      .prepare(
        "SELECT group_id FROM vault_group_set WHERE set_id = ? AND deleted_at IS NULL ORDER BY group_id",
      )
      .all(String(setId || ""))
      .map((row) => row.group_id);
  }

  function setIdsOfSecret(secretId) {
    return db
      .prepare("SELECT set_id FROM vault_set_secret WHERE secret_id = ? AND deleted_at IS NULL ORDER BY set_id")
      .all(String(secretId || ""))
      .map((row) => row.set_id);
  }

  function secretsOfSet(setId) {
    return db
      .prepare(
        "SELECT k.*, ss.note AS set_note FROM vault_secret k JOIN vault_set_secret ss ON ss.secret_id = k.id " +
          "WHERE ss.set_id = ? AND ss.deleted_at IS NULL AND k.deleted_at IS NULL ORDER BY k.name COLLATE NOCASE",
      )
      .all(String(setId || ""));
  }

  function secretCountOfSet(setId) {
    return Number(
      db
        .prepare(
          "SELECT COUNT(*) AS n FROM vault_set_secret ss JOIN vault_secret k ON k.id = ss.secret_id " +
            "WHERE ss.set_id = ? AND ss.deleted_at IS NULL AND k.deleted_at IS NULL",
        )
        .get(String(setId || ""))?.n || 0,
    );
  }

  function listSets(args = {}) {
    const q = String(args.q || "").trim();
    const where = ["s.deleted_at IS NULL"];
    const params = [];
    if (q) {
      where.push("(s.name LIKE ? OR s.description LIKE ?)");
      params.push("%" + q + "%", "%" + q + "%");
    }
    let join = "";
    if (args.groupId) {
      join =
        "JOIN vault_group_set gs ON gs.set_id = s.id AND gs.deleted_at IS NULL AND gs.group_id = ? ";
      params.unshift(String(args.groupId));
    }
    const rows = db
      .prepare(
        "SELECT DISTINCT s.* FROM vault_set s " + join + "WHERE " + where.join(" AND ") + " ORDER BY s.name COLLATE NOCASE",
      )
      .all(...params);
    const items = rows.map((row) => ({
      ...setView(row),
      secretCount: secretCountOfSet(row.id),
      groupIds: groupsOfSet(row.id),
    }));
    return { items };
  }

  function createSet(args = {}) {
    const name = assertSetName(args.name);
    if (findSetByName(name)) throw new Error("已有同名集合：" + name);
    const ts = now();
    const id = newId("set");
    db.prepare(
      "INSERT INTO vault_set(id, name, description, created_at, updated_at, rev) " + "VALUES(?, ?, ?, ?, ?, 1)",
    ).run(id, name, String(args.description || "").slice(0, 500), ts, ts);
    return setView(db.prepare("SELECT * FROM vault_set WHERE id = ?").get(id));
  }

  function updateSet(args = {}) {
    const row = setOrThrow(args.id);
    const name = args.name == null ? row.name : assertSetName(args.name);
    if (name !== row.name && findSetByName(name)) throw new Error("已有同名集合：" + name);
    const description = args.description == null ? row.description : String(args.description).slice(0, 500);
    db.prepare("UPDATE vault_set SET name = ?, description = ?, updated_at = ?, rev = rev + 1 WHERE id = ?").run(
      name,
      description,
      now(),
      row.id,
    );
    return setView(db.prepare("SELECT * FROM vault_set WHERE id = ?").get(row.id));
  }

  function detachAllLinks(setId) {
    const ts = now();
    db.prepare(
      "UPDATE vault_group_set SET deleted_at = ?, updated_at = ?, rev = rev + 1 WHERE set_id = ? AND deleted_at IS NULL",
    ).run(ts, ts, String(setId));
    db.prepare(
      "UPDATE vault_set_secret SET deleted_at = ?, updated_at = ?, rev = rev + 1 WHERE set_id = ? AND deleted_at IS NULL",
    ).run(ts, ts, String(setId));
  }

  /** 软删集合：只删关联，凭据保留。 */
  function deleteSet(setId) {
    const row = setOrThrow(setId);
    tx(db, () => {
      detachAllLinks(row.id);
      const ts = now();
      db.prepare("UPDATE vault_set SET deleted_at = ?, updated_at = ?, rev = rev + 1 WHERE id = ?").run(ts, ts, row.id);
    });
    return { ok: true };
  }

  /** 软删凭据时同步收回它在所有集合里的关联。 */
  function detachSecretEverywhere(secretId) {
    db.prepare(
      "UPDATE vault_set_secret SET deleted_at = ?, updated_at = ?, rev = rev + 1 WHERE secret_id = ? AND deleted_at IS NULL",
    ).run(now(), now(), String(secretId));
  }

  /** 分组被删除：关联集合整体改挂到新分组，不传则只断开关联。 */
  function relinkGroup(oldGroupId, newGroupId) {
    const gid = String(oldGroupId || "");
    if (!gid) return { moved: 0 };
    const links = db
      .prepare("SELECT set_id FROM vault_group_set WHERE group_id = ? AND deleted_at IS NULL")
      .all(gid);
    if (!newGroupId) {
      db.prepare(
        "UPDATE vault_group_set SET deleted_at = ?, updated_at = ?, rev = rev + 1 WHERE group_id = ? AND deleted_at IS NULL",
      ).run(now(), now(), gid);
      return { moved: 0, unlinked: links.length };
    }
    for (const link of links) linkGroupSet(newGroupId, link.set_id);
    unlinkAllOfGroup(gid);
    return { moved: links.length };
  }

  function unlinkAllOfGroup(groupId) {
    db.prepare(
      "UPDATE vault_group_set SET deleted_at = ?, updated_at = ?, rev = rev + 1 WHERE group_id = ? AND deleted_at IS NULL",
    ).run(now(), now(), String(groupId || ""));
  }

  function getSet(args = {}) {
    const row = setOrThrow(args.id);
    const items = secretsOfSet(row.id);
    const kindIndex = kindsMap(db, items.map((item) => item.id));
    const secrets = items.map((item) => ({
      id: item.id,
      name: item.name,
      kinds: kindIndex.get(String(item.id)) || [],
      note: String(item.set_note || ""),
      updatedAt: item.updated_at,
    }));
    return { ...setView(row), groupIds: groupsOfSet(row.id), secrets };
  }

  return {
    ensureSet,
    ensureDefaultSet,
    linkGroupSet,
    unlinkGroupSet,
    linkSecret,
    setSecretNote,
    unlinkSecret,
    setsOfGroup,
    groupsOfSet,
    setIdsOfSecret,
    secretsOfSet,
    secretCountOfSet,
    listSets,
    createSet,
    updateSet,
    deleteSet,
    detachSecretEverywhere,
    relinkGroup,
    unlinkAllOfGroup,
    getSet,
    groupSetRow,
    setSecretRow,
  };
}
