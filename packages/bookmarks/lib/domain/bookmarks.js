/** 书签域：书签增删改查、搜索、首次示例数据与备份导入导出。 */
import { bookmarkRow, newId, now } from "../db/db.js";

const IMPORT_POLICIES = ["newest", "skip", "overwrite"];
const NON_HTTP_SCHEMES = new Set([
  "javascript",
  "vbscript",
  "data",
  "blob",
  "file",
  "mailto",
  "tel",
  "ftp",
  "ftps",
  "ssh",
  "ws",
  "wss",
  "about",
  "chrome",
  "edge",
]);
const SCHEME_RE = /^([a-zA-Z][a-zA-Z0-9+.-]*):(.*)$/s;
const HOST_PORT_RE = /^\d+(?:[/?#]|$)/;

function bad(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

function plain(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function escapeLike(value) {
  return String(value).replace(/[\\%_]/g, "\\$&");
}

function clampInt(value, fallback, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  const integer = Math.floor(number);
  if (!integer) return Math.max(min, Math.min(max, fallback));
  return Math.max(min, Math.min(max, integer));
}

function normalizeName(raw) {
  if (typeof raw !== "string") throw bad("书签名称不能为空");
  const text = raw.trim();
  if (!text) throw bad("书签名称不能为空");
  if (text.length > 200) throw bad("书签名称不能超过 200 个字符");
  return text;
}

function normalizeUrl(raw) {
  if (typeof raw !== "string") throw bad("书签地址不能为空");
  let text = raw.trim();
  if (!text) throw bad("书签地址不能为空");
  if (text.startsWith("//")) {
    text = "https:" + text;
  } else {
    const matched = SCHEME_RE.exec(text);
    if (matched) {
      const scheme = matched[1].toLowerCase();
      const rest = matched[2];
      if (scheme !== "http" && scheme !== "https") {
        if (NON_HTTP_SCHEMES.has(scheme) || rest.startsWith("//") || !HOST_PORT_RE.test(rest)) {
          throw bad("书签地址只支持 http/https，不支持 " + scheme + ": 协议");
        }
        text = "https://" + text;
      }
    } else {
      text = "https://" + text;
    }
  }
  let parsed;
  try {
    parsed = new URL(text);
  } catch {
    throw bad("书签地址无效");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw bad("书签地址只支持 http/https");
  }
  if (!parsed.hostname) throw bad("书签地址无效");
  if (parsed.href.length > 2048) throw bad("书签地址不能超过 2048 个字符");
  return parsed.href;
}

function normalizeIcon(raw) {
  if (raw === undefined || raw === null) return "";
  if (typeof raw !== "string") throw bad("书签图标必须是字符串");
  const text = raw.trim();
  if (text.length > 2048) throw bad("书签图标不能超过 2048 个字符");
  if (/^https?:\/\//i.test(text)) {
    let parsed;
    try {
      parsed = new URL(text);
    } catch {
      throw bad("书签图标地址无效");
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw bad("书签图标只支持 http/https 地址");
    }
    if (!parsed.hostname) throw bad("书签图标地址无效");
  }
  return text;
}

function timestampOf() {
  for (let index = 0; index < arguments.length; index += 1) {
    const value = arguments[index];
    if (value === undefined || value === null || value === "") continue;
    const number = Number(value);
    if (Number.isFinite(number) && number > 0) return number;
  }
  return 0;
}

export function createBookmarks({ db, host, log = () => {} }) {
  function one(id) {
    const key = String(id === undefined || id === null ? "" : id).trim();
    if (!key) return null;
    const row = db.prepare("SELECT * FROM bookmark WHERE id=? AND deleted_at IS NULL").get(key);
    return bookmarkRow(row);
  }

  function list(input = {}) {
    const data = plain(input) ? input : {};
    const query = typeof data.q === "string" ? data.q.trim().slice(0, 200) : "";
    const limit = clampInt(data.limit, 50, 1, 200);
    const offset = clampInt(data.offset, 0, 0, Number.MAX_SAFE_INTEGER);
    let rows;
    let total;
    if (query) {
      const like = "%" + escapeLike(query) + "%";
      rows = db
        .prepare(
          "SELECT * FROM bookmark WHERE deleted_at IS NULL AND (name LIKE ? ESCAPE '\\' OR url LIKE ? ESCAPE '\\') ORDER BY updated_at DESC, created_at DESC, rowid DESC LIMIT ? OFFSET ?",
        )
        .all(like, like, limit, offset);
      total = db
        .prepare(
          "SELECT COUNT(*) AS n FROM bookmark WHERE deleted_at IS NULL AND (name LIKE ? ESCAPE '\\' OR url LIKE ? ESCAPE '\\')",
        )
        .get(like, like).n;
    } else {
      rows = db
        .prepare(
          "SELECT * FROM bookmark WHERE deleted_at IS NULL ORDER BY updated_at DESC, created_at DESC, rowid DESC LIMIT ? OFFSET ?",
        )
        .all(limit, offset);
      total = db.prepare("SELECT COUNT(*) AS n FROM bookmark WHERE deleted_at IS NULL").get().n;
    }
    return { items: rows.map(bookmarkRow), total: Number(total) || 0 };
  }

  function create(input) {
    const data = plain(input) ? input : {};
    const name = normalizeName(data.name);
    const url = normalizeUrl(data.url);
    const icon = normalizeIcon(data.icon);
    const id = newId("bm");
    const timestamp = now();
    db.prepare(
      "INSERT INTO bookmark(id,name,url,icon,created_at,updated_at,rev) VALUES(?,?,?,?,?,?,?)",
    ).run(id, name, url, icon, timestamp, timestamp, 1);
    return one(id);
  }

  function update(input) {
    const data = plain(input) ? input : {};
    const existing = one(data.id);
    if (!existing) throw bad("书签不存在");
    const name = data.name === undefined ? existing.name : normalizeName(data.name);
    const url = data.url === undefined ? existing.url : normalizeUrl(data.url);
    const icon = data.icon === undefined ? existing.icon : normalizeIcon(data.icon);
    const timestamp = now();
    db.prepare(
      "UPDATE bookmark SET name=?, url=?, icon=?, updated_at=?, rev=rev+1 WHERE id=? AND deleted_at IS NULL",
    ).run(name, url, icon, timestamp, existing.id);
    return one(existing.id);
  }

  function remove(id) {
    const existing = one(id);
    if (!existing) throw bad("书签不存在");
    const timestamp = now();
    db.prepare(
      "UPDATE bookmark SET deleted_at=?, updated_at=?, rev=rev+1 WHERE id=? AND deleted_at IS NULL",
    ).run(timestamp, timestamp, existing.id);
    return { id: existing.id, deleted: true };
  }

  function seedDefaults() {
    const total = Number(db.prepare("SELECT COUNT(*) AS n FROM bookmark").get().n) || 0;
    if (total > 0) return 0;
    const defaults = [
      {
        id: "bm_seed_skills",
        name: "Skills管理平台",
        url: "https://skillhub.cn/skills/",
        icon: "🧩",
      },
      {
        id: "bm_seed_mcp",
        name: "MCP管理",
        url: "https://github.com/1917115824/mcphub",
        icon: "🔌",
      },
    ];
    const timestamp = now();
    const insert = db.prepare(
      "INSERT INTO bookmark(id,name,url,icon,created_at,updated_at,rev) VALUES(?,?,?,?,?,?,?)",
    );
    for (const item of defaults) {
      insert.run(
        item.id,
        normalizeName(item.name),
        normalizeUrl(item.url),
        normalizeIcon(item.icon),
        timestamp,
        timestamp,
        1,
      );
    }
    return defaults.length;
  }

  function search(rawQuery, options = {}) {
    const text = typeof rawQuery === "string" ? rawQuery.trim().slice(0, 200) : "";
    if (!text) return [];
    const limit = clampInt(options && options.limit, 20, 1, 200);
    return list({ q: text, limit }).items.map((bookmark) => ({
      id: bookmark.id,
      title: bookmark.name,
      snippet: bookmark.url,
      url: bookmark.url,
      view: "bookmarks",
      at: bookmark.updatedAt,
    }));
  }

  function exportAll() {
    const rows = db
      .prepare(
        "SELECT * FROM bookmark WHERE deleted_at IS NULL ORDER BY updated_at DESC, created_at DESC, rowid DESC",
      )
      .all();
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      url: row.url,
      icon: row.icon || "",
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      rev: row.rev,
    }));
  }

  function importBackup(payload, policy) {
    const mode = IMPORT_POLICIES.includes(policy) ? policy : "newest";
    const report = { ok: true, imported: 0, skipped: 0, failed: 0, policy: mode };
    let raw = payload;
    if (typeof raw === "string") {
      try {
        raw = JSON.parse(raw);
      } catch {
        return Object.assign(report, { ok: false, message: "备份内容不是合法 JSON" });
      }
    }
    let rows;
    if (Array.isArray(raw)) rows = raw;
    else if (plain(raw) && Array.isArray(raw.bookmarks)) rows = raw.bookmarks;
    else return Object.assign(report, { ok: false, message: "备份内容缺少书签列表" });

    for (const item of rows) {
      try {
        const source = plain(item) ? item : {};
        const name = normalizeName(source.name);
        const url = normalizeUrl(source.url);
        const icon = normalizeIcon(source.icon);
        const backupId =
          typeof source.id === "string" || typeof source.id === "number"
            ? String(source.id).trim()
            : "";
        const id = backupId || newId("bm");
        const createdAtRaw = timestampOf(source.createdAt, source.created_at);
        const updatedAtRaw = timestampOf(source.updatedAt, source.updated_at);
        const updatedAt = updatedAtRaw || createdAtRaw || now();
        const createdAt = createdAtRaw || updatedAt;
        const local = backupId
          ? db.prepare("SELECT * FROM bookmark WHERE id=?").get(backupId)
          : null;
        if (local) {
          if (mode === "skip") {
            report.skipped += 1;
            continue;
          }
          if (mode === "newest" && Number(local.updated_at) >= updatedAt) {
            report.skipped += 1;
            continue;
          }
        }
        const inputRev = Number(source.rev);
        const rev =
          Number.isFinite(inputRev) && inputRev > 0
            ? Math.floor(inputRev)
            : local
              ? Number(local.rev || 0) + 1
              : 1;
        db.prepare(
          "INSERT INTO bookmark(id,name,url,icon,created_at,updated_at,deleted_at,rev) VALUES(?,?,?,?,?,?,NULL,?) " +
            "ON CONFLICT(id) DO UPDATE SET name=excluded.name,url=excluded.url,icon=excluded.icon,created_at=excluded.created_at,updated_at=excluded.updated_at,deleted_at=NULL,rev=excluded.rev",
        ).run(id, name, url, icon, createdAt, updatedAt, rev);
        report.imported += 1;
      } catch (error) {
        report.failed += 1;
        log("bookmarks import row failed", error);
      }
    }
    report.ok = report.failed === 0;
    return report;
  }

  return {
    list,
    one,
    create,
    update,
    remove,
    seedDefaults,
    search,
    exportAll,
    importBackup,
  };
}
