/**
 * 一次性密文 AAD 转换（vault.repairAad）的回归测试。
 *
 * 覆盖任务 01a246b8 的三条验收：
 * 1) 旧 AAD（含 kind）封的密文能被一次性迁移重封成 secretAad 可解，并且迁移后读路径只认单一 AAD；
 * 2) 幂等：重跑不重复重封、不改已转换的密文与 updated_at；
 * 3) 失败分类：旧 AAD 也解不开时报告与界面提示都是中文，并区分「钥匙不匹配」与「密文未转换」。
 * 另外用一条静态断言锁住「除迁移入口外不许再出现 legacySecretAad」。
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { existsSync, mkdtempSync, readdirSync, readFileSync, statSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

process.env.WB_HOME = mkdtempSync(join(tmpdir(), "wb-vault-repair-"));

const { ensureSchema, headerGet, headerSet } = await import("../lib/db/db.js");
const { createVault } = await import("../lib/domain/vault.js");
const { createGroups } = await import("../lib/domain/groups.js");
const { registerVaultActions } = await import("../lib/domain/actions.js");
const { KDF_DEFAULT, deriveKey, legacySecretAad, open, passphraseFingerprint, seal } = await import(
  "../lib/infra/crypto.js"
);

const PASS = "correct-horse-1";

function makeVault() {
  const db = new DatabaseSync(":memory:");
  ensureSchema(db);
  const vault = createVault({ db });
  const groups = createGroups({ db });
  const actions = new Map();
  registerVaultActions(
    { db, now: () => Date.now(), action: (name, def) => actions.set(name, def) },
    vault,
    groups,
  );
  const run = (name, args = {}, origin = "ui") => actions.get(name).execute(args, { origin });
  return { db, vault, groups, actions, run };
}

/** 当前主口令对应的 DEK（测试里要手工造旧密文，必须拿到同一把钥匙）。 */
function currentDek(db, passphrase = PASS) {
  const head = headerGet(db);
  return open(deriveKey(passphrase, head.salt, JSON.parse(head.kdf)), head.wrapped_dek, "vault:dek");
}

/** 把一行还原成 0.5.x 形态的密文：用旧 AAD（末尾带 kind）封装。 */
function resealWithLegacyAad(db, id, name, plain, kind) {
  db.prepare("UPDATE vault_secret SET ciphertext = ? WHERE id = ?").run(
    seal(currentDek(db), plain, legacySecretAad(id, name, kind)),
    id,
  );
}

function ciphertextOf(db, id) {
  return db.prepare("SELECT ciphertext, updated_at, rev FROM vault_secret WHERE id = ?").get(id);
}

test("干跑只出报告不写库；落库后旧 AAD 密文变成可读，且重跑幂等", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const pw = run("vault.secretCreate", { name: "邮箱密码", kinds: ["password"], secret: "p@ss-legacy" });
  const tk = run("vault.secretCreate", { name: "接口 token", kinds: ["token"], secret: "tk-legacy-01" });
  const noKind = run("vault.secretCreate", { name: "无类型旧行", kinds: ["other"], secret: "naive-01" });

  // 复刻回灌现场：密文仍是旧 AAD，vault_secret_kind 照旧（最后一条故意删掉类型行，走 other 兜底）。
  resealWithLegacyAad(db, pw.id, "邮箱密码", "p@ss-legacy", "password");
  resealWithLegacyAad(db, tk.id, "接口 token", "tk-legacy-01", "token");
  db.prepare("DELETE FROM vault_secret_kind WHERE secret_id = ?").run(noKind.id);
  resealWithLegacyAad(db, noKind.id, "无类型旧行", "naive-01", "other");
  const before = [pw.id, tk.id, noKind.id].map((id) => ciphertextOf(db, id));

  // 干跑：报告说 3 条可转换，但一行都没写
  const dry = run("vault.repairAad", { dryRun: true });
  assert.equal(dry.dryRun, true);
  assert.equal(dry.scanned, 3);
  assert.equal(dry.current, 0);
  assert.equal(dry.convertible, 3);
  assert.equal(dry.converted, 0);
  assert.equal(dry.failed, 0);
  assert.equal(dry.backup, null, "干跑不留快照");
  assert.deepEqual(
    [pw.id, tk.id, noKind.id].map((id) => ciphertextOf(db, id)),
    before,
    "干跑必须一个字都不改",
  );
  assert.equal(dry.items.find((x) => x.id === pw.id).matchedKind, "password");
  assert.equal(dry.items.find((x) => x.id === noKind.id).matchedKind, "other", "没有类型行时退回 other");

  // 落库：先备份，再重封
  const applied = run("vault.repairAad", { dryRun: false });
  assert.equal(applied.converted, 3);
  assert.equal(applied.failed, 0);
  assert.ok(applied.backup && existsSync(applied.backup), "写库前必须留下整库快照：" + applied.backup);
  for (const item of applied.items) {
    assert.equal(item.status, "converted");
    assert.ok(item.after.updatedAt >= item.before.updatedAt);
    assert.ok(item.after.cipherLength > 0);
  }

  // 迁移后读路径只有一条 AAD，明文恢复
  assert.equal(run("vault.secretReveal", { id: pw.id }).secret, "p@ss-legacy");
  assert.equal(run("vault.secretReveal", { id: tk.id }).secret, "tk-legacy-01");
  assert.equal(run("vault.secretReveal", { id: noKind.id }).secret, "naive-01");

  // 幂等：再跑一次不应重封任何一行，密文与时间戳都不动
  const settled = [pw.id, tk.id, noKind.id].map((id) => ciphertextOf(db, id));
  const again = run("vault.repairAad", { dryRun: false });
  assert.equal(again.converted, 0);
  assert.equal(again.current, 3);
  assert.deepEqual([pw.id, tk.id, noKind.id].map((id) => ciphertextOf(db, id)), settled);

  // 重启语义：锁定再解锁后仍能读（不依赖任何内存态）
  run("vault.lock");
  run("vault.unlock", { passphrase: PASS });
  assert.equal(run("vault.secretReveal", { id: pw.id }).secret, "p@ss-legacy");
});

test("旧 AAD 也解不开：不盲写，报告与界面都出中文并区分两类原因", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const row = run("vault.secretCreate", { name: "坏密文", kinds: ["password"], secret: "who-cares-01" });

  // 换一把陌生 DEK 加密：当前 DEK 和旧 AAD 都解不开，说明是钥匙对不上而不是格式问题
  const alienDek = randomBytes(32);
  db.prepare("UPDATE vault_secret SET ciphertext = ? WHERE id = ?").run(seal(alienDek, "who-cares-01", "whatever"), row.id);
  const sealed = ciphertextOf(db, row.id).ciphertext;

  const report = run("vault.repairAad", { dryRun: false });
  assert.equal(report.failed, 1);
  assert.equal(report.converted, 0);
  assert.equal(report.backup, null, "没有可转换的行就不该产生快照");
  assert.match(report.items[0].reason, /DEK 与这行密文不匹配/);
  assert.equal(ciphertextOf(db, row.id).ciphertext, sealed, "解不开的行必须原样保留，绝不能盲写");

  // 界面提示：中文、可操作，且不再出现 OpenSSL 英文原文
  let message = "";
  try {
    run("vault.secretReveal", { id: row.id });
  } catch (error) {
    message = String(error && error.message);
  }
  assert.match(message, /旧版格式|重新录一条/);
  assert.doesNotMatch(message, /Unsupported state|unable to authenticate/);
});

test("解锁后 header 被别的设备换过：提示「钥匙过期，请重新解锁」，而不是去试旧 AAD", () => {
  const { db, run, vault } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const row = run("vault.secretCreate", { name: "车机 token", kinds: ["token"], secret: "car-token-01" });

  // 复刻同步冲突：另一台设备换了主口令与 DEK，header 与本机密文一起被覆盖，本机仍停在解锁态。
  const salt = randomBytes(16).toString("base64");
  const alienDek = randomBytes(32);
  const otherPass = "another-pass-2026";
  headerSet(db, {
    salt,
    kdf: JSON.stringify(KDF_DEFAULT),
    wrapped_dek: seal(deriveKey(otherPass, salt, KDF_DEFAULT), alienDek, "vault:dek"),
    passphrase_fp: passphraseFingerprint(otherPass),
  });
  db.prepare("UPDATE vault_secret SET ciphertext = ? WHERE id = ?").run(seal(alienDek, "car-token-01", "vault:" + row.id + ":车机 token"), row.id);

  assert.throws(
    () => run("vault.secretReveal", { id: row.id }),
    /主口令在解锁后被其它设备改过[\s\S]*重新解锁/,
  );
  // 重新解锁一次（用新口令）后就应该能读，说明分类不是死路
  vault.lock();
  run("vault.unlock", { passphrase: otherPass });
  assert.equal(run("vault.secretReveal", { id: row.id }).secret, "car-token-01");
});

test("静态断言：legacySecretAad 只出现在迁移入口与 crypto 定义里，读路径不碰旧 AAD", () => {
  const libRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "lib");
  const hits = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) {
        walk(full);
        continue;
      }
      if (!name.endsWith(".js")) continue;
      const text = readFileSync(full, "utf8");
      if (text.includes("legacySecretAad")) hits.push(relative(libRoot, full));
    }
  };
  walk(libRoot);
  assert.deepEqual(hits.sort(), ["domain/migrate.js", "domain/repair.js", "infra/crypto.js"]);

  // 读路径与 action 层连名字都不该出现
  for (const file of ["domain/vault.js", "domain/actions.js"]) {
    assert.equal(readFileSync(join(libRoot, file), "utf8").includes("legacySecretAad"), false, file + " 不许出现旧 AAD");
  }
});
