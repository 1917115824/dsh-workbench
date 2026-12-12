"use strict";
// 弹幕库的备份导入导出：只搬 danmaku 一张表，行内字段与库表同形（含墓碑），
// 导入按 id 幂等 upsert，同一份备份重复导入不会多出一行。

const COLUMNS = [
  "id", "body", "tone", "enabled", "card", "font_size", "speed", "opacity", "font_weight",
  "font_family", "band", "prefix", "chance", "sort_order", "created_at", "updated_at", "deleted_at", "rev",
];

export function exportDanmakuData(db) {
  const rows = db.prepare("SELECT * FROM danmaku ORDER BY sort_order ASC, created_at ASC, id ASC").all();
  return {
    formatVersion: 1,
    danmaku: rows.map((row) => {
      const out = {};
      for (const key of COLUMNS) out[key] = row[key] === undefined ? null : row[key];
      return out;
    }),
    note: "只含弹幕库本体；播放节奏与桌面层开关属于本机配置，不进备份。",
  };
}

export function importDanmakuData(db, raw, policy) {
  let payload = raw;
  if (typeof raw === "string") {
    try {
      payload = JSON.parse(raw);
    } catch {
      return { ok: false, imported: 0, failed: 0, skipped: 0, message: "备份内容不是合法 JSON" };
    }
  }
  const rows = Array.isArray(payload && payload.danmaku) ? payload.danmaku : [];
  const select = db.prepare("SELECT id, updated_at, deleted_at FROM danmaku WHERE id=?");
  const selectBody = db.prepare("SELECT id FROM danmaku WHERE body=? AND deleted_at IS NULL");
  const upsert = db.prepare(
    "INSERT INTO danmaku (" + COLUMNS.join(",") + ") VALUES (" + COLUMNS.map(() => "?").join(",") + ") " +
      "ON CONFLICT(id) DO UPDATE SET " + COLUMNS.filter((c) => c !== "id").map((c) => c + "=excluded." + c).join(", "),
  );
  let imported = 0;
  let skipped = 0;
  let failed = 0;
  for (const row of rows) {
    const id = String(row && row.id ? row.id : "").trim();
    if (!id) {
      failed += 1;
      continue;
    }
    try {
      const local = select.get(id);
      if (local && policy === "skip") {
        skipped += 1;
        continue;
      }
      // 未删除的行按 updated_at 判新旧；墓碑（deleted_at 非空）只做落库，不做「更新」判断。
      if (local && policy === "newest" && row.deleted_at === null) {
        const localTs = Number(local.updated_at) || 0;
        const remoteTs = Number(row.updated_at) || 0;
        if (local.deleted_at === null && localTs > remoteTs) {
          skipped += 1;
          continue;
        }
      }
      // body 上有「未删除时唯一」的索引：同一句话换了 id 再导入会被索引拦下，
      // 按同一行处理（跳过），避免整包因为一条重复内容失败。
      if (!local && row.deleted_at === null) {
        const same = selectBody.get(String(row.body || ""));
        if (same && String(same.id) !== id) {
          skipped += 1;
          continue;
        }
      }
      upsert.run(...COLUMNS.map((key) => (row[key] === undefined ? null : row[key])));
      imported += 1;
    } catch (error) {
      failed += 1;
    }
  }
  return {
    ok: failed === 0,
    imported,
    failed,
    skipped,
    message: "导入弹幕 " + imported + " 条" + (skipped ? "，跳过 " + skipped + " 条" : "") + (failed ? "，失败 " + failed + " 条" : ""),
  };
}
