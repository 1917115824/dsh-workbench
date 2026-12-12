/**
 * 一次性密文 AAD 转换（0.5.x 回灌数据专用）。
 *
 * 为什么需要它：0.7.27 把云端 19 条 0.5.x 结构的凭据回灌进本机库，但回灌是直接写 vault_secret 行，
 * 绕过了 migrateToV6 那条「旧 AAD 解开 → 当前 AAD 重封」的分支。于是密文仍是
 * `legacySecretAad(id, name, kind)`（末尾带 kind）封的，而读路径只认 `secretAad(id, name)`，
 * GCM 校验就直接失败。
 *
 * 约定（用户明确要求，不要在别处放宽）：
 * - 旧 AAD 只出现在这个一次性入口（以及 migrateToV6 的存量迁移）里；
 *   `reveal()` / `lease()` 永远只有一条解密路径，不加兼容分支、不每次试旧 AAD。
 * - 幂等：已经能用当前 AAD 解开的行原样跳过——不重封、不动 updated_at/rev，重跑多少次结果一样。
 * - 可回滚：真正写库前先用 VACUUM INTO 留一份整库快照，路径写进报告。
 * - 先干跑后落库：dryRun 默认 true，只解不写，先给出「哪条能转、哪条转不了、为什么」。
 *
 * 转不了的两种原因必须分开报：一种是旧 AAD 也解不开（DEK 对不上，比如 header 被别的设备覆盖），
 * 另一种是密文本身格式坏了。两种都不能盲写——盲写会把本来还能救的密文彻底毁掉。
 */
import { legacySecretAad, open, seal, secretAad } from "../infra/crypto.js";
import { backupDatabase } from "../db/backup.js";
import { headerGet, now, tx } from "../db/db.js";

/** 一条凭据的密文长度；报告里用它证明密文确实变了。 */
function cipherLength(payload) {
  return String(payload || "").length;
}

/** 从 vault_secret_kind 取这条凭据现有的类型；0.5.x 的单值 kind 已在回灌时落成关联行。 */
function kindCandidates(db, secretId) {
  const rows = db
    .prepare("SELECT kind FROM vault_secret_kind WHERE secret_id = ? AND deleted_at IS NULL ORDER BY kind")
    .all(secretId);
  const kinds = [];
  for (const row of rows) {
    const kind = String(row.kind || "").trim();
    if (kind && kinds.indexOf(kind) < 0) kinds.push(kind);
  }
  // 关联行缺失时仍要试一次兜底值：0.5.x 的 kind 只有单值，缺失往往意味着当时就是 other。
  if (!kinds.length) kinds.push("other");
  return kinds;
}

/**
 * 用旧 AAD 逐个候选项解开；返回命中的 kind 与明文，全部失败返回 null。
 * 只在迁移里调用——这是整个仓库里除 migrateToV6 外唯一允许碰旧 AAD 的地方。
 */
function openWithLegacyAad(dek, row, kinds) {
  for (const kind of kinds) {
    try {
      return { kind, plain: open(dek, row.ciphertext, legacySecretAad(row.id, row.name, kind)) };
    } catch {
      // 继续试下一个候选 kind：一条凭据可能同时挂多个类型，旧 AAD 只认当时那一个。
    }
  }
  return null;
}

/**
 * 执行（或干跑）密文 AAD 转换。
 *
 * @param {object} options
 * @param {object} options.db    宿主的 sqlite 句柄（调用方保证已解锁、结构已就绪）
 * @param {Buffer} options.dek   当前主口令解开的 DEK；为空说明保险箱锁着
 * @param {boolean} [options.dryRun=true] true 只出报告，false 才重封写库
 * @param {(msg: string, detail?: string) => void} [options.log] 中文日志
 * @returns {object} 迁移报告（可直接给界面/agent 看，不含任何明文）
 */
export function repairSecretAad({ db, dek, dryRun = true, log = () => {} }) {
  const head = headerGet(db);
  if (!head) return { ok: false, dryRun, reason: "uninitialized", items: [] };
  if (!dek) return { ok: false, dryRun, reason: "locked", items: [] };

  const startedAt = now();
  const rows = db.prepare("SELECT * FROM vault_secret WHERE deleted_at IS NULL ORDER BY created_at, id").all();
  const report = {
    ok: true,
    dryRun: dryRun !== false,
    startedAt,
    finishedAt: startedAt,
    backup: null,
    scanned: rows.length,
    current: 0, // 已经能用当前 AAD 解开，无需转换
    convertible: 0, // 旧 AAD 能解开、本次可转换
    converted: 0, // 本次实际写回的行数
    failed: 0, // 旧 AAD 与当前 AAD 都解不开
    items: [],
  };

  const plan = [];
  for (const row of rows) {
    const kinds = kindCandidates(db, row.id);
    const item = {
      id: row.id,
      name: row.name,
      kinds,
      before: { updatedAt: row.updated_at, rev: row.rev, cipherLength: cipherLength(row.ciphertext) },
      after: null,
      status: "",
      matchedKind: null,
      reason: "",
    };

    let plain = null;
    try {
      plain = open(dek, row.ciphertext, secretAad(row.id, row.name));
      item.status = "current";
    } catch {
      plain = null;
    }
    if (item.status === "current") {
      report.current += 1;
      report.items.push(item);
      continue;
    }

    const hit = openWithLegacyAad(dek, row, kinds);
    if (!hit) {
      item.status = "undecryptable";
      // 格式坏了和钥匙不对是两回事：前者重录就能用，后者说明 header 被别的设备覆盖了。
      item.reason = String(row.ciphertext || "").split(":").length === 4 && String(row.ciphertext).startsWith("v1:")
        ? "旧 AAD 也解不开：当前 DEK 与这行密文不匹配（多半是 header 被其它设备的 lww 覆盖）"
        : "密文格式不支持（不是 v1:iv:tag:ct 四段）";
      report.failed += 1;
      report.items.push(item);
      continue;
    }

    item.status = "convertible";
    item.matchedKind = hit.kind;
    report.convertible += 1;
    const resealed = seal(dek, hit.plain, secretAad(row.id, row.name));
    // 写完必须自证能解开，否则等于把用户的凭据写死。
    if (open(dek, resealed, secretAad(row.id, row.name)).toString("utf8") !== hit.plain.toString("utf8")) {
      item.status = "undecryptable";
      item.reason = "重封后自检失败，已跳过（原始密文未改动）";
      report.convertible -= 1;
      report.failed += 1;
      report.items.push(item);
      continue;
    }
    plan.push({ item, row, resealed });
    report.items.push(item);
  }

  if (!report.dryRun && plan.length) {
    // 快照失败就整次失败：没有回滚点不允许写库。
    report.backup = backupDatabase(db, { at: startedAt, suffix: "pre-vault-aad" });
    log("已备份数据库", report.backup);
    const write = db.prepare("UPDATE vault_secret SET ciphertext = ?, updated_at = ?, rev = rev + 1 WHERE id = ?");
    tx(db, () => {
      for (const { item, row, resealed } of plan) {
        const ts = now();
        write.run(resealed, ts, row.id);
        item.after = { updatedAt: ts, rev: Number(row.rev || 0) + 1, cipherLength: cipherLength(resealed) };
        item.status = "converted";
        report.converted += 1;
      }
    });
  } else {
    // 干跑也把「转换后的密文长度」算出来（GCM 的密文长度只跟明文长度有关），
    // 但 updated_at 留空，明确表示这次没有写库。
    for (const { item, resealed } of plan) {
      item.after = {
        updatedAt: null,
        rev: Number(item.before.rev || 0) + 1,
        cipherLength: cipherLength(resealed),
      };
    }
  }

  report.finishedAt = now();
  log(
    report.dryRun ? "干跑完成（未写库）" : "迁移完成",
    "共 " +
      report.scanned +
      " 条：已是新格式 " +
      report.current +
      " 条，可转换 " +
      report.convertible +
      " 条，已写回 " +
      report.converted +
      " 条，无法解开 " +
      report.failed +
      " 条",
  );
  return report;
}
