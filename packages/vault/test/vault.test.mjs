import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, existsSync, readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";

process.env.WB_HOME = mkdtempSync(join(tmpdir(), "wb-vault-test-"));

const { ensureSchema, hasColumn, headerGet, headerSet, deviceGet, deviceSet, legacySet, legacyGet, migrateV8, migrateV9 } = await import("../lib/db/db.js");
const { createVault } = await import("../lib/domain/vault.js");
const { createGroups } = await import("../lib/domain/groups.js");
const { createSets } = await import("../lib/domain/sets.js");
const { registerVaultActions } = await import("../lib/domain/actions.js");
const { KDF_DEFAULT, deriveKey, legacySecretAad, passphraseFingerprint, sealAccount, open, seal, secretAad } = await import("../lib/infra/crypto.js");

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

const PASS = "correct-horse-1";

test("老库升到 schema 8：先留整库快照再删 vault_set.color，数据原样保留", () => {
  const db = new DatabaseSync(":memory:");
  ensureSchema(db);
  // 造一个「0.7.x 的库」：把 color 列加回去、版本号退回 7，并塞一条集合。
  db.exec("ALTER TABLE vault_set ADD COLUMN color TEXT");
  headerSet(db, { schema_version: 7, salt: "c2FsdA==", kdf: "scrypt", wrapped_dek: "v1:aaaa:bbbb:cccc" });
  const ts = Date.now();
  db.prepare(
    "INSERT INTO vault_set(id, name, description, color, created_at, updated_at, rev) VALUES(?, ?, ?, ?, ?, ?, 3)",
  ).run("set_old", "老集合", "升级前就存在", "--wb-accent", ts, ts);

  const result = migrateV8(db);
  assert.equal(result.migrated, true);
  assert.ok(result.backup && existsSync(result.backup), "删列前必须留下整库快照");
  assert.equal(hasColumn(db, "vault_set", "color"), false, "color 列必须消失");
  assert.equal(Number(headerGet(db).schema_version), 8);
  const row = db.prepare("SELECT * FROM vault_set WHERE id = ?").get("set_old");
  assert.equal(row.name, "老集合");
  assert.equal(row.description, "升级前就存在");
  assert.equal(row.rev, 3, "升级不改业务行的 rev");
  assert.equal(row.created_at, ts);

  // 幂等：再跑一次什么都不做（版本已经是 8）。
  assert.equal(migrateV8(db).migrated, false);
  assert.equal(Number(headerGet(db).schema_version), 8);
});

test("集合写入不再带颜色字段", () => {
  const { db, groups } = makeVault();
  const sets = createSets({ db });
  const made = sets.createSet({ name: "无颜色", description: "只有名称与描述", color: "--wb-accent" });
  assert.equal(made.color, undefined, "返回值里不再有 color");
  const row = db.prepare("SELECT * FROM vault_set WHERE id = ?").get(made.id);
  assert.equal(Object.prototype.hasOwnProperty.call(row, "color"), false, "表里没有 color 列");
  assert.equal(sets.ensureSet("无颜色").id, made.id, "同名复用仍然有效");
  sets.updateSet({ id: made.id, name: "改名", color: "#f00" });
  assert.equal(db.prepare("SELECT name FROM vault_set WHERE id = ?").get(made.id).name, "改名");
  void groups;
});

test("A 模式初始化、加密落库、解锁/失败锁", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const st = run("vault.status");
  assert.equal(st.initialized, true);
  assert.equal(st.locked, false);
  assert.match(String(st.passphraseHint || ""), /^[0-9a-f]{8}$/);
  assert.equal(st.schemaVersion, 10);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_header").get().n, 1);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_device").get().n, 1);

  run("vault.secretCreate", { name: "rss", kinds: ["password"], secret: "s3cret-value", meta: { username: "me" } });
  const row = db.prepare("SELECT * FROM vault_secret").get();
  assert.ok(row.ciphertext.startsWith("v1:"));
  assert.ok(!row.ciphertext.includes("s3cret-value"));
  assert.ok(!JSON.stringify(row).includes("s3cret-value"));

  const listed = run("vault.secretList", {}, "agent");
  assert.equal(listed.items.length, 1);
  assert.equal(listed.items[0].name, "rss");
  assert.equal(listed.items[0].ciphertext, undefined);
  assert.equal(listed.items[0].lastUsedAt, null);

  assert.equal(run("vault.secretReveal", { id: row.id }).secret, "s3cret-value");
  assert.equal(run("vault.secretList").items[0].lastUsedAt > 0, true);
  assert.throws(() => run("vault.secretReveal", { id: row.id }, "agent"), /不允许 agent/);

  run("vault.lock");
  assert.equal(run("vault.status").locked, true);
  assert.throws(() => run("vault.unlock", { passphrase: "wrong-pass-1" }), /口令错误/);
  run("vault.unlock", { passphrase: PASS });
  assert.equal(run("vault.status").locked, false);
});

test("老库（schema 5、没有 passphrase_fp 列）也能重建：结构在启动时就补齐，不报 no column", () => {
  const db = new DatabaseSync(":memory:");
  // 复刻 0.4/0.5 时代的表结构：header 没有 passphrase_fp，device 还带 device key 与解锁模式四列。
  db.exec(
    "CREATE TABLE vault_header (id INTEGER PRIMARY KEY CHECK (id = 1), schema_version INTEGER NOT NULL DEFAULT 3, salt TEXT NOT NULL, kdf TEXT NOT NULL, wrapped_dek TEXT NOT NULL, passphrase_rev INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, rev INTEGER NOT NULL DEFAULT 1)",
  );
  db.exec(
    "CREATE TABLE vault_device (id TEXT PRIMARY KEY, idle_timeout_sec INTEGER NOT NULL DEFAULT 900, last_unlock_at INTEGER, device_key TEXT NOT NULL DEFAULT '', device_key_hash TEXT NOT NULL DEFAULT '', unlock_mode TEXT NOT NULL DEFAULT 'passphrase', auto_unlock INTEGER NOT NULL DEFAULT 0, reveal_policy TEXT NOT NULL DEFAULT 'ask', created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, rev INTEGER NOT NULL DEFAULT 1)",
  );
  ensureSchema(db);
  assert.equal(hasColumn(db, "vault_header", "passphrase_fp"), true, "ensureSchema 必须与版本无关地补列");
  assert.equal(hasColumn(db, "vault_device", "device_key"), false, "结构升级要丢掉设备 key 列");

  const salt = randomBytes(16).toString("base64");
  const oldKek = deriveKey("old-pass-1234", salt, KDF_DEFAULT);
  db.prepare(
    "INSERT INTO vault_header(id, schema_version, salt, kdf, wrapped_dek, passphrase_rev, created_at, updated_at, rev) VALUES(1, 5, ?, ?, ?, 1, 11, 11, 1)",
  ).run(salt, JSON.stringify(KDF_DEFAULT), seal(oldKek, randomBytes(32), "vault:dek"), );

  const vault = createVault({ db });
  const actions = new Map();
  registerVaultActions({ db, now: () => Date.now(), action: (name, def) => actions.set(name, def) }, vault, createGroups({ db }));
  const run = (name, args = {}) => actions.get(name).execute(args, { origin: "ui" });

  // 重建：老库不该抛 "vault_header has no column passphrase_fp"。
  const out = run("vault.reset", { confirm: "重置保险箱", passphrase: PASS, keepSecrets: true });
  assert.equal(out.ok, true);
  assert.equal(out.kept, false, "schema < 6 的库内容还没迁移，保留没有意义，应强制清空");
  assert.equal(hasColumn(db, "vault_header", "passphrase_fp"), true);
  assert.match(String(headerGet(db).passphrase_fp), /^[0-9a-f]{8}$/, "重建后指纹应写成新算法");
  assert.equal(run("vault.status").legacy, null);
});

test("主口令指纹只认口令本身：换 salt、重建、换设备都不变", () => {
  const a = makeVault();
  const b = makeVault();
  a.run("vault.setup", { passphrase: PASS });
  b.run("vault.setup", { passphrase: PASS });
  assert.equal(
    a.run("vault.status").passphraseHint,
    b.run("vault.status").passphraseHint,
    "两台设备的 salt 不同，但同一个主口令必须得到同一个指纹",
  );
  // 用同一个口令走重建：指纹依旧不变（这正是用户「口令没变」的判据）。
  const out = a.run("vault.reset", { confirm: "重置保险箱", passphrase: PASS });
  assert.equal(out.reused, true);
  assert.equal(a.run("vault.status").passphraseHint, b.run("vault.status").passphraseHint);
  assert.notEqual(passphraseFingerprint(PASS + "x"), passphraseFingerprint(PASS));
});

test("主口令是唯一解锁因子：不落 device key，指纹可核对，锁定后必须重新输入", () => {
  process.env.WB_HOME = mkdtempSync(join(tmpdir(), "wb-vault-test-p-"));
  const a = makeVault();
  a.run("vault.setup", { passphrase: PASS });
  const keyPath = join(process.env.WB_HOME, "vault-device.key");
  assert.equal(existsSync(keyPath), false, "0.7.0 起不再生成 device key 文件");
  const hint = a.run("vault.status").passphraseHint;
  assert.match(String(hint), /^[0-9a-f]{8}$/);

  a.run("vault.secretCreate", { name: "imap", kinds: ["app_password"], secret: "app-pass" });
  a.run("vault.lock");
  assert.equal(a.run("vault.status").locked, true, "没有自动解锁：锁定后 status 仍是锁定");

  // 另一台设备同步到同一份 header（同一 salt 与口令包裹）后，必须能用同一主口令解锁，指纹一致。
  const b = makeVault();
  ensureSchema(b.db);
  const head = headerGet(a.db);
  b.db.prepare(
    "INSERT INTO vault_header(id, schema_version, salt, kdf, wrapped_dek, passphrase_fp, passphrase_rev, created_at, updated_at, rev) " +
      "VALUES(1, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
  ).run(head.schema_version, head.salt, head.kdf, head.wrapped_dek, head.passphrase_fp, head.passphrase_rev, head.created_at, head.updated_at, head.rev);
  assert.throws(() => b.run("vault.unlock", { passphrase: "another-pass-9" }), /口令错误/);
  assert.equal(b.run("vault.unlock", { passphrase: PASS }).ok, true, "同一主口令必须能打开同步过来的 header");
  assert.equal(b.run("vault.status").passphraseHint, hint, "同一主口令的指纹应一致");
  assert.notEqual(passphraseFingerprint("another-pass-9"), hint, "不同主口令的指纹必须不同");

  a.run("vault.unlock", { passphrase: PASS });
  const id = a.run("vault.secretList").items[0].id;
  assert.equal(a.run("vault.secretReveal", { id }).secret, "app-pass");
});

test("plugin lease 可用，ui/agent 不可用；改口令后可解锁", () => {
  const { run, vault } = makeVault();
  run("vault.setup", { passphrase: PASS });
  run("vault.secretCreate", { name: "token1", kinds: ["token"], secret: "tok-123" });
  const id = run("vault.secretList").items[0].id;
  assert.equal(run("vault.lease", { id, purpose: "test" }, "plugin").secret, "tok-123");
  assert.throws(() => run("vault.lease", { id }, "ui"), /不允许 ui/);
  assert.throws(() => run("vault.lease", { id }, "agent"), /不允许 agent/);

  run("vault.changePassphrase", { oldPassphrase: PASS, newPassphrase: "next-pass-22" });
  run("vault.lock");
  assert.throws(() => run("vault.unlock", { passphrase: PASS }), /口令错误/);
  run("vault.unlock", { passphrase: "next-pass-22" });
  assert.equal(run("vault.status").locked, false);
  assert.deepEqual(vault.exportData().secrets, []);
});

test("分组、关联与按组可见凭据", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const groupId = run("vault.groupCreate", { name: "sspai", description: "少数派账号" }).id;
  const otherId = run("vault.groupCreate", { name: "mail" }).id;
  assert.throws(() => run("vault.groupCreate", { name: "sspai" }), /同名分组/);

  const secId = run("vault.secretCreate", {
    name: "sspai-basic",
    kinds: ["password"],
    secret: "pw-1",
    groupId,
    meta: { username: "me" },
  }).id;
  run("vault.secretCreate", { name: "imap", kinds: ["app_password"], secret: "pw-2", groupId: otherId });
  assert.equal(run("vault.secretList", { groupId }).items.length, 1);
  assert.equal(run("vault.groupList").items.length, 2);
  const sspai = run("vault.groupList").items.find((g) => g.id === groupId);
  assert.equal(sspai.secretCount, 1);

  run("vault.subjectRegister", { type: "site", title: "站点" }, "plugin");
  const bound = run("vault.bind", { subjectType: "site", subjectId: "site_1", groupId }, "plugin");
  assert.ok(bound.id);
  assert.equal(run("vault.bind", { subjectType: "site", subjectId: "site_1", groupId }, "plugin").existing, true);
  assert.equal(run("vault.bind", { subjectType: "site", subjectId: "site_1", groupId }, "ui").existing, true);

  const bindings = run("vault.bindingsOf", { subjectType: "site", subjectId: "site_1" }, "agent");
  assert.equal(bindings.items.length, 1);
  assert.equal(bindings.items[0].groupName, "sspai");
  assert.equal(bindings.items[0].secretCount, 1);

  const visible = run("vault.subjectSecrets", { subjectType: "site", subjectId: "site_1" }, "plugin");
  assert.deepEqual(visible.items.map((item) => item.id), [secId]);
  assert.equal(visible.items[0].ciphertext, undefined);

  assert.equal(run("vault.lease", { id: secId, subjectType: "site", subjectId: "site_1" }, "plugin").secret, "pw-1");
  assert.throws(
    () => run("vault.lease", { id: secId, subjectType: "site", subjectId: "site_404" }, "plugin"),
    /未绑定任何凭据组/,
  );

  run("vault.unbind", { subjectType: "site", subjectId: "site_1", groupId }, "plugin");
  assert.equal(run("vault.bindingsOf", { subjectType: "site", subjectId: "site_1" }).items.length, 0);

  run("vault.groupDelete", { id: otherId, moveTo: groupId });
  assert.equal(run("vault.secretList", { groupId }).items.length, 2);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_group WHERE deleted_at IS NOT NULL").get().n, 1);
  run("vault.groupDelete", { id: groupId });
  assert.equal(
    db.prepare("SELECT COUNT(*) AS n FROM vault_group_set WHERE deleted_at IS NULL").get().n,
    0,
    "删组后集合关联应清空",
  );
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_secret").get().n, 2, "凭据本身不随分组删除");
});

test("plugin 写入受绑定约束：按 setName 建集合、按 name 幂等写凭据", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const groupId = run("vault.groupCreate", { name: "站点账号 · 少数派" }).id;
  const otherId = run("vault.groupCreate", { name: "别的组" }).id;
  run("vault.subjectRegister", { type: "site", title: "站点" }, "plugin");
  run("vault.bind", { subjectType: "site", subjectId: "site_1", groupId }, "plugin");

  const base = { subjectType: "site", subjectId: "site_1", setName: "acc_1" };
  const name = "acc_1 · 密码";
  const meta = { siteId: "site_1", accountId: "acc_1", field: "password" };
  const created = run("vault.pluginSecretUpsert", { ...base, name, kinds: ["password"], secret: "pw-a", meta }, "plugin");
  assert.equal(created.created, true);
  const row = db.prepare("SELECT * FROM vault_secret WHERE id = ?").get(created.id);
  assert.ok(row.ciphertext.startsWith("v1:"));
  assert.ok(!row.ciphertext.includes("pw-a"));
  assert.ok(created.setId, "返回值应带集合 id");

  const set = run("vault.pluginSetGet", base, "plugin").set;
  assert.equal(set.name, "acc_1");
  assert.equal(run("vault.setGet", { id: set.id }, "plugin").secrets.length, 1);

  const visible = run("vault.subjectSecrets", { subjectType: "site", subjectId: "site_1" }, "plugin");
  assert.equal(visible.items.length, 1);
  assert.deepEqual(visible.items[0].meta, meta);
  assert.equal(visible.items[0].setId, created.setId, "subject 侧应能拿到集合 id");

  const updated = run("vault.pluginSecretUpsert", { ...base, name, kinds: ["password"], secret: "pw-b", meta }, "plugin");
  assert.equal(updated.created, false);
  assert.equal(updated.id, created.id);
  assert.equal(run("vault.secretReveal", { id: created.id }).secret, "pw-b");
  assert.equal(db.prepare("SELECT rev FROM vault_secret WHERE id = ?").get(created.id).rev, 2);
  assert.equal(run("vault.pluginSetGet", base, "plugin").set.id, created.setId, "setName 复用同一集合");

  assert.throws(
    () => run("vault.pluginSecretUpsert", { subjectType: "site", subjectId: "site_404", setName: "a", name, secret: "pw" }, "plugin"),
    /未绑定任何凭据组/,
  );
  assert.throws(
    () => run("vault.pluginSecretUpsert", { ...base, groupId: otherId, name, secret: "pw" }, "plugin"),
    /未绑定到此对象/,
  );
  assert.throws(
    () => run("vault.pluginSecretUpsert", { ...base, name, secret: "pw" }, "agent"),
    /不允许 agent/,
  );

  // plugin 不能把凭据塞进别人组下的集合
  const foreignSet = run("vault.setCreate", { name: "外部集合" }).id;
  run("vault.groupAttachSet", { groupId: otherId, setId: foreignSet });
  assert.throws(
    () => run("vault.setAttachSecret", { ...base, setId: foreignSet, secretId: created.id }, "plugin"),
    /不属于此对象已绑定的凭据组/,
  );

  assert.equal(run("vault.pluginSecretDelete", { ...base, name }, "plugin").removed, true);
  assert.equal(run("vault.pluginSecretDelete", { ...base, name }, "plugin").removed, false);
  assert.equal(run("vault.subjectSecrets", { subjectType: "site", subjectId: "site_1" }, "plugin").items.length, 0);
});

test("集合 action：增删改、挂载/摘除与权限", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const g1 = run("vault.groupCreate", { name: "组一" }).id;
  const g2 = run("vault.groupCreate", { name: "组二" }).id;
  const set = run("vault.setCreate", { name: "共享集合", description: "给两个组用" });
  assert.ok(set.id);
  assert.throws(() => run("vault.setCreate", { name: "共享集合" }), /同名集合/);

  const setB = run("vault.setCreate", { name: "另一集合" }).id;
  run("vault.groupAttachSet", { groupId: g1, setId: set.id });
  run("vault.groupAttachSet", { groupId: g2, setId: set.id });
  assert.equal(run("vault.groupAttachSet", { groupId: g1, setId: set.id }).existing, true, "重复挂载幂等");
  assert.equal(run("vault.setList", { groupId: g1 }).items.length, 1);
  assert.deepEqual(run("vault.setGet", { id: set.id }).groupIds.sort(), [g1, g2].sort());

  const phoneA = run("vault.secretCreate", { name: "手机号 A", kinds: ["phone"], secret: "13800000001", setId: set.id });
  const phoneB = run("vault.secretCreate", { name: "手机号 B", kinds: ["phone"], secret: "13800000002", setId: set.id });
  assert.equal(run("vault.setGet", { id: set.id }).secrets.length, 2, "同一集合可放两条 phone");
  run("vault.setAttachSecret", { setId: setB, secretId: phoneA.id });
  assert.equal(run("vault.setAttachSecret", { setId: setB, secretId: phoneA.id }).existing, true, "重复挂载幂等");
  assert.equal(run("vault.secretList", { setId: setB }).items.length, 1);
  assert.equal(run("vault.secretList", { groupId: g2 }).items.length, 2);

  assert.equal(run("vault.setDetachSecret", { setId: setB, secretId: phoneA.id }).removed, true);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_secret WHERE deleted_at IS NULL").get().n, 2, "摘除不删凭据");

  run("vault.setDelete", { id: set.id });
  assert.equal(run("vault.setList", {}).items.length, 1);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_secret WHERE deleted_at IS NULL").get().n, 2, "删集合不删凭据");
  assert.equal(run("vault.secretList", { setId: set.id }).items.length, 0);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_group_set WHERE deleted_at IS NULL").get().n, 0);

  // 权限：集合读取 agent 可、写入 agent 不可
  assert.ok(run("vault.setList", {}, "agent").items.length >= 1);
  assert.throws(() => run("vault.setCreate", { name: "agent 建的" }, "agent"), /不允许 agent/);
  assert.throws(() => run("vault.groupAttachSet", { groupId: g1, setId: setB }, "plugin"), /不允许 plugin/);
  assert.ok(Array.isArray(run("vault.setList", {}, "plugin").items), "集合读取对 plugin 开放");
});

test("plugin 写入多类型：按 name 幂等、kinds 原样回读，账号只是普通凭据类型", () => {
  const { run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const groupId = run("vault.groupCreate", { name: "邮件账户" }).id;
  run("vault.subjectRegister", { type: "mail", title: "邮箱" }, "plugin");
  run("vault.bind", { subjectType: "mail", subjectId: "mb_1", groupId }, "plugin");

  const base = { subjectType: "mail", subjectId: "mb_1", setName: "me@example.com" };
  const created = run(
    "vault.pluginSecretUpsert",
    { ...base, name: "me@example.com · 密码", kinds: ["app_password"], secret: "pw", meta: { field: "password" } },
    "plugin",
  );
  const set = run("vault.pluginSetGet", base, "plugin").set;
  assert.equal(set.id, created.setId);

  const again = run(
    "vault.pluginSecretUpsert",
    { ...base, name: "me@example.com · 密码", kinds: ["app_password", "other"], secret: "pw2" },
    "plugin",
  );
  assert.equal(again.updated, true);
  const listed = run("vault.secretList", { setId: set.id }).items;
  assert.equal(listed.length, 1);
  assert.deepEqual(listed[0].kinds, ["app_password", "other"], "类型按 KINDS 顺序回读");

  // 账号与密码可以并存于同一条凭据
  const merged = run(
    "vault.pluginSecretUpsert",
    { ...base, name: "组合凭据", kinds: ["password", "account"], secret: "me@example.com" },
    "plugin",
  );
  assert.deepEqual(run("vault.secretList", { setId: set.id }).items.find((x) => x.id === merged.id).kinds, ["password", "account"]);

  // 集合不再维护账号，pluginSetAccount 已下线
  assert.equal(run("vault.pluginSetGet", base, "plugin").set.account, undefined);
});

test("并发改口令：LWW + 提示", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  run("vault.changePassphrase", { oldPassphrase: PASS, newPassphrase: "second-pass-2" });
  // 模拟另一台设备已用新口令、而本机 device 记录还停在第 1 版
  deviceSet(db, { passphrase_rev_seen: 1 });
  run("vault.lock");
  assert.throws(() => run("vault.unlock", { passphrase: PASS }), /主口令已在其它设备修改/);
  const ok = run("vault.unlock", { passphrase: "second-pass-2" });
  assert.match(String(ok.notice || ""), /主口令已在其它设备修改/);
  assert.equal(headerGet(db).passphrase_rev, 2);
  assert.equal(deviceGet(db).passphrase_rev_seen, 2);
});

test("6.x → 7.0 结构迁移：header 补主口令指纹、device 表丢掉 device key 与模式列", () => {
  const db = new DatabaseSync(":memory:");
  db.exec(
    "CREATE TABLE vault_header (id INTEGER PRIMARY KEY CHECK (id = 1), schema_version INTEGER NOT NULL DEFAULT 3, " +
      "salt TEXT NOT NULL, kdf TEXT NOT NULL, wrapped_dek TEXT NOT NULL, passphrase_rev INTEGER NOT NULL DEFAULT 1, " +
      "created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, rev INTEGER NOT NULL DEFAULT 1)",
  );
  db.exec(
    "CREATE TABLE vault_device (id TEXT PRIMARY KEY, wrapped_dek_device TEXT, unlock_mode TEXT NOT NULL DEFAULT 'A', " +
      "auto_unlock INTEGER NOT NULL DEFAULT 0, reveal_policy TEXT NOT NULL DEFAULT 'session', " +
      "idle_timeout_sec INTEGER NOT NULL DEFAULT 900, last_unlock_at INTEGER, " +
      "passphrase_rev_seen INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, " +
      "rev INTEGER NOT NULL DEFAULT 1)",
  );
  const salt = randomBytes(16);
  const dek = randomBytes(32);
  const kek = deriveKey(PASS, salt.toString("base64"), KDF_DEFAULT);
  const ts = 1700000000000;
  db.prepare(
    "INSERT INTO vault_header(id, schema_version, salt, kdf, wrapped_dek, passphrase_rev, created_at, updated_at, rev) " +
      "VALUES(1, 6, ?, ?, ?, 1, ?, ?, 1)",
  ).run(salt.toString("base64"), JSON.stringify(KDF_DEFAULT), seal(kek, dek, "vault:dek"), ts, ts);
  db.prepare(
    "INSERT INTO vault_device(id, wrapped_dek_device, unlock_mode, auto_unlock, reveal_policy, idle_timeout_sec, " +
      "last_unlock_at, passphrase_rev_seen, created_at, updated_at, rev) VALUES('local', 'x', 'B', 1, 'passphrase', 900, ?, 1, ?, ?, 1)",
  ).run(ts, ts, ts);

  ensureSchema(db);
  assert.equal(headerGet(db).schema_version, 10);
  assert.equal(hasColumn(db, "vault_header", "passphrase_fp"), true);
  assert.equal(hasColumn(db, "vault_device", "wrapped_dek_device"), false);
  assert.equal(hasColumn(db, "vault_device", "unlock_mode"), false);
  assert.equal(deviceGet(db).idle_timeout_sec, 900);
  assert.equal(deviceGet(db).last_unlock_at, ts);

  // 旧库没有指纹：解锁后按主口令回填，且能正常读出凭据。
  const vault = createVault({ db });
  vault.unlock({ passphrase: PASS });
  assert.match(String(headerGet(db).passphrase_fp), /^[0-9a-f]{8}$/);
  assert.equal(hasColumn(db, "vault_header", "passphrase_fp"), true);
});

test("0.1.0 的 vault_meta 迁移到 header/device/usage", () => {
  const db = new DatabaseSync(":memory:");
  db.exec(
    "CREATE TABLE vault_meta(key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at INTEGER NOT NULL)",
  );
  db.exec(
    "CREATE TABLE vault_secret(id TEXT PRIMARY KEY, name TEXT NOT NULL, kind TEXT NOT NULL, meta TEXT NOT NULL DEFAULT '{}', " +
      "ciphertext TEXT NOT NULL, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, last_used_at INTEGER, " +
      "deleted_at INTEGER, rev INTEGER NOT NULL DEFAULT 1)",
  );
  const salt = randomBytes(16);
  const dek = randomBytes(32);
  const kek = deriveKey(PASS, salt.toString("base64"), KDF_DEFAULT);
  const wrapped = seal(kek, dek, "vault:dek");
  const ts = 1700000000000;
  const put = db.prepare("INSERT INTO vault_meta(key, value, updated_at) VALUES(?, ?, ?)");
  put.run("schema_version", "1", ts);
  put.run("salt", salt.toString("base64"), ts);
  put.run("kdf", JSON.stringify(KDF_DEFAULT), ts);
  put.run("wrapped_dek", wrapped, ts);
  put.run("unlock_mode", "A", ts);
  put.run("auto_unlock", "0", ts);
  put.run("reveal_policy", "session", ts);
  put.run("idle_timeout_sec", "900", ts);
  put.run("created_at", String(ts), ts);
  put.run("last_unlock_at", String(ts), ts);
  db.prepare(
    "INSERT INTO vault_secret(id, name, kind, meta, ciphertext, created_at, updated_at, last_used_at, rev) " +
      "VALUES(?, ?, ?, ?, ?, ?, ?, ?, 3)",
  ).run("sec_old", "legacy", "password", "{}", seal(dek, "old-secret", secretAad("sec_old", "legacy", "password")), ts, ts, ts + 5);

  ensureSchema(db);
  assert.equal(headerGet(db).salt, salt.toString("base64"));
  assert.equal(deviceGet(db).idle_timeout_sec, 900);
  assert.equal(deviceGet(db).passphrase_rev_seen, 1);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_secret_usage").get().n, 1);
  assert.equal(db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'vault_meta'").get(), undefined);
  assert.ok(db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'vault_meta_legacy'").get());
  ensureSchema(db); // 幂等

  const vault = createVault({ db });
  const actions = new Map();
  registerVaultActions(
    { db, now: () => Date.now(), action: (name, def) => actions.set(name, def) },
    vault,
    createGroups({ db }),
  );
  const run = (name, args = {}, origin = "ui") => actions.get(name).execute(args, { origin });
  assert.throws(() => run("vault.unlock", { passphrase: "short" }), /口令错误/);
  run("vault.unlock", { passphrase: PASS });
  const items = run("vault.secretList").items;
  assert.equal(items.length, 1);
  assert.equal(items[0].name, "legacy");
  assert.equal(items[0].lastUsedAt, ts + 5);
  assert.equal(run("vault.secretReveal", { id: "sec_old" }).secret, "old-secret");
});

const KINDS = ["password", "account", "phone", "id_card", "token", "app_password", "text", "other"];
const clientKinds = createRequire(import.meta.url)("../client/ui/kinds.cjs");

test("kinds 契约：schema、能力清单与界面标签三处同口径 8 种", async () => {
  const { createDomain } = await import("../lib/index.js");
  const field = createDomain().capability.fields.find((f) => f.name === "kinds");
  assert.match(field.type + " " + field.description, /\baccount\b/);
  assert.match(field.type + " " + field.description, /\bid_card\b/);
  assert.doesNotMatch(field.type + " " + field.description, /site-account/);

  const { actions } = makeVault();
  for (const name of ["vault.secretCreate", "vault.secretUpdate", "vault.pluginSecretUpsert"]) {
    assert.deepEqual(actions.get(name).input.properties.kinds.items.enum, KINDS, name + " 的 kinds 枚举");
  }
  assert.deepEqual(actions.get("vault.secretList").input.properties.kind.enum, KINDS);

  assert.deepEqual(Object.keys(clientKinds.KIND_LABEL), KINDS);
  assert.equal(clientKinds.KIND_LABEL.account, "账号");
  assert.equal(clientKinds.KIND_LABEL.phone, "手机号");
  assert.deepEqual(clientKinds.CREATABLE_KINDS, KINDS);
  assert.deepEqual(clientKinds.kindsOf({ kind: "phone" }), ["phone"], "旧单值兜底");
  assert.deepEqual(clientKinds.kindsText(["account", "password"]), "账号 / 密码");
});

test("类型收口：api_key 归一为 token（入参别名 + schema 9 → 10 迁移）", async () => {
  const { migrateV10 } = await import("../lib/db/db.js");
  const { kindsOf } = await import("../lib/domain/kinds.js");
  const { canonicalKinds } = await import("../lib/domain/secret-input.js");
  const clientKinds = createRequire(import.meta.url)("../client/ui/kinds.cjs");

  assert.deepEqual(canonicalKinds(["api_key"]), ["token"], "旧入参别名要归一到 token");
  assert.deepEqual(canonicalKinds(["api_key", "token"]), ["token"], "别名与现值同时出现只留一个");

  const db = new DatabaseSync(":memory:");
  ensureSchema(db);
  // 造一个「0.8.1 的库」：header 直接写成 schema 9，两条凭据分别是「只有 api_key」和「token + api_key」。
  db.prepare(
    "INSERT INTO vault_header(id, schema_version, salt, kdf, wrapped_dek, passphrase_rev, created_at, updated_at, rev) " +
      "VALUES(1, 9, 'salt', '{}', 'wrapped', 1, 1, 1, 1)",
  ).run();
  const ts = Date.now();
  const secret = db.prepare(
    "INSERT INTO vault_secret(id, name, ciphertext, created_at, updated_at, rev) VALUES(?,?,?,?,?,1)",
  );
  secret.run("sec_a", "只有 Key", "x", ts, ts);
  secret.run("sec_b", "两个都有", "x", ts, ts);
  const kind = db.prepare(
    "INSERT INTO vault_secret_kind(id, secret_id, kind, created_at, updated_at, rev) VALUES(?,?,?,?,?,1)",
  );
  kind.run("k1", "sec_a", "api_key", ts, ts);
  kind.run("k2", "sec_b", "api_key", ts, ts);
  kind.run("k3", "sec_b", "token", ts, ts);

  assert.deepEqual(migrateV10(db), { migrated: true });
  assert.equal(headerGet(db).schema_version, 10);
  assert.deepEqual(kindsOf(db, "sec_a"), ["token"], "孤立的 api_key 行改成 token");
  assert.deepEqual(kindsOf(db, "sec_b"), ["token"], "同时有 token 时不再多一颗");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_secret_kind WHERE deleted_at IS NULL").get().n, 2);
  assert.deepEqual(migrateV10(db), { migrated: false }, "重复执行是空操作");

  // 客户端读旧缓存同口径归一，标签合并成「Token | Key」。
  assert.deepEqual(clientKinds.kindEntries(["api_key"]), [{ id: "token", label: "Token | Key" }]);
  assert.deepEqual(clientKinds.kindsOf({ kinds: ["api_key", "token"] }), ["token"]);
});

test("集合层：一条凭据进多个集合、一个集合挂多个分组、删除只断关联", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const g1 = run("vault.groupCreate", { name: "组一" }).id;
  const g2 = run("vault.groupCreate", { name: "组二" }).id;
  const created = run("vault.secretCreate", { name: "共用密码", kinds: ["password"], secret: "shared-pw", groupId: g1 });
  assert.ok(created.setId, "按分组写入应自动落进默认集合");

  // 直接建集合 + 关联，P1 没有 action，走 domain 层
  const sets = createSets({ db });
  const setB = sets.ensureSet("共享集合");
  sets.linkSecret(created.setId, created.id);
  sets.linkSecret(setB.id, created.id);
  sets.linkGroupSet(g2, setB.id);

  assert.equal(run("vault.secretList", { setId: setB.id }).items.length, 1);
  assert.equal(run("vault.secretList", { groupId: g2 }).items.length, 1);
  assert.equal(run("vault.secretList", { groupId: g1 }).items.length, 1);
  assert.equal(sets.secretCountOfSet(setB.id), 1);
  assert.equal(run("vault.secretReveal", { id: created.id }).secret, "shared-pw");
  assert.equal(run("vault.lease", { id: created.id, purpose: "t" }, "plugin").setId, created.setId);

  // 幂等
  sets.linkSecret(setB.id, created.id);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_set_secret WHERE deleted_at IS NULL").get().n, 2);

  run("vault.secretDelete", { id: created.id });
  assert.equal(run("vault.secretList", { setId: setB.id }).items.length, 0);
  assert.equal(sets.secretCountOfSet(setB.id), 0, "删凭据后集合不再显示它");
});

test("0.3.x 老库：启动按形状补齐结构并升到当前版本（account/color 均已下线）", () => {
  const { db } = makeVault();
  // 还原成 0.3.x 形态：vault_set 没有 account 列，header 停在 3。
  db.exec("DROP TABLE vault_set");
  db.exec(
    "CREATE TABLE vault_set (id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', " +
      "color TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, deleted_at INTEGER, " +
      "rev INTEGER NOT NULL DEFAULT 1)",
  );
  db.prepare(
    "INSERT INTO vault_header(id, schema_version, salt, kdf, wrapped_dek, passphrase_rev, created_at, updated_at, rev) " +
      "VALUES(1, 3, 'salt', '{}', 'wrapped', 1, 1, 1, 1)",
  ).run();

  ensureSchema(db);
  // 结构探测不再按版本号短路：0.3 的库会一路补到当前形状，版本号跟着升到最新，
  // account（0.6 下线）与 color（0.8 下线）都不该再存在。
  assert.equal(Number(headerGet(db).schema_version), 10);
  assert.equal(hasColumn(db, "vault_set", "account"), false);
  assert.equal(hasColumn(db, "vault_set", "color"), false);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_set").get().n, 0);
});

test("集合：不再区分类型，账号只是一条 kind=account 的凭据", () => {
  const { run } = makeVault();
  run("vault.setup", { passphrase: PASS });

  const a = run("vault.setCreate", { name: "工作邮箱 A" });
  const b = run("vault.setCreate", { name: "工作邮箱 B" });
  const c = run("vault.setCreate", { name: "临时归档", description: "旧账号记在描述里" });
  assert.notEqual(a.id, b.id);
  assert.equal(a.account, undefined, "集合不再有账号字段");
  assert.equal(a.type, undefined, "集合不再区分类型");

  assert.equal(run("vault.setList", {}).items.length, 3);
  assert.deepEqual(run("vault.setList", { q: "工作邮箱" }).items.map((i) => i.id).sort(), [a.id, b.id].sort());
  assert.deepEqual(run("vault.setList", { q: "描述" }).items.map((i) => i.id), [c.id]);

  // 账号凭据挂进集合，凭据列表能按类型筛到
  const acc = run("vault.secretCreate", { name: "邮箱账号", kinds: ["account"], secret: "ops@example.com", setId: a.id });
  assert.deepEqual(acc.kinds, ["account"]);
  assert.equal(run("vault.secretList", { kind: "account" }).items.length, 1);
  assert.deepEqual(run("vault.setGet", { id: a.id }).secrets.map((x) => [x.name, x.kinds]), [["邮箱账号", ["account"]]]);

  assert.throws(() => run("vault.setCreate", { name: "工作邮箱 A" }), /已有同名集合/);
  assert.throws(() => run("vault.setCreate", { name: "x".repeat(101) }), /最多 100 字/);
});

test("新建/编辑集合时一并处理凭据：勾已有的一条、填明文新建一条，保存后都挂上", () => {
  const { run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const existing = run("vault.secretCreate", { name: "旧授权码", kinds: ["app_password"], secret: "old-code" });

  const created = run("vault.setCreate", {
    name: "工作邮箱 · 凭据",
    account: "ops@example.com",
    secrets: [
      { id: existing.id },
      { name: "新授权码", kinds: ["app_password"], secret: "new-code" },
    ],
  });
  assert.equal(created.secrets.length, 2, "保存集合时一并挂上两条凭据");
  const detail = run("vault.setGet", { id: created.id });
  assert.deepEqual(detail.secrets.map((s) => s.name).sort(), ["新授权码", "旧授权码"]);
  assert.equal(run("vault.secretList", { setId: created.id }).items.length, 2);

  // 编辑集合时追加：同名新凭据按名称幂等（更新后挂上），不会多出一条
  const updated = run("vault.setUpdate", {
    id: created.id,
    secrets: [{ name: "新授权码", kinds: ["app_password"], secret: "rotated" }],
  });
  assert.equal(updated.secrets.length, 1);
  assert.equal(run("vault.setGet", { id: created.id }).secrets.length, 2);

  assert.throws(() => run("vault.setCreate", { name: "坏集合", secrets: [{ id: "nope" }] }), /凭据不存在/);
  assert.throws(
    () => run("vault.setCreate", { name: "坏集合2", secrets: [{ name: "空值", kinds: ["other"], secret: "" }] }),
    /新建凭据「空值」失败/,
  );
});

test("0.2.x → 0.3.0 迁移：分组直属凭据收进默认集合，site-account 收口为通用类型", async () => {
  const { db, run, vault } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const groupId = run("vault.groupCreate", { name: "站点账号 · 少数派" }).id;

  const head = headerGet(db);
  const kek = deriveKey(PASS, head.salt, JSON.parse(head.kdf));
  const dek = open(kek, head.wrapped_dek, "vault:dek");
  const ts = Date.now();

  // 还原成 0.2.x 形态：补回 kind/group_id 两列并写三行站点专属凭据
  db.exec("ALTER TABLE vault_secret ADD COLUMN kind TEXT NOT NULL DEFAULT 'other'");
  db.exec("ALTER TABLE vault_secret ADD COLUMN group_id TEXT");
  headerSet(db, { schema_version: 2 });
  const rows = [
    ["sec_pw", "site.site_1.acc_1.password", "dev-pass"],
    ["sec_ph", "site.site_1.acc_1.phone", "13800000000"],
    ["sec_id", "site.site_1.acc_1.identity", "110101199001011234"],
  ];
  for (const [id, name, plain] of rows) {
    db.prepare(
      "INSERT INTO vault_secret(id, name, kind, group_id, meta, ciphertext, created_at, updated_at, rev) " +
        "VALUES(?, ?, 'site-account', ?, '{}', ?, ?, ?, 1)",
    ).run(id, name, groupId, seal(dek, plain, legacySecretAad(id, name, "site-account")), ts, ts);
  }

  vault.lock();
  const res = run("vault.unlock", { passphrase: PASS });
  assert.match(String(res.notice || ""), /集合与账号/);
  assert.match(String(res.notice || ""), /凭据类型拆表/);
  assert.equal(headerGet(db).schema_version, 10);
  assert.equal(hasColumn(db, "vault_secret", "group_id"), false, "迁移后应删掉 group_id 列");
  assert.equal(hasColumn(db, "vault_secret", "kind"), false, "0.6.0 起类型拆到 vault_secret_kind");

  const items = run("vault.secretList").items;
  assert.equal(items.length, 3);
  assert.deepEqual(
    new Set(items.map((item) => item.name)),
    new Set(["acc_1 · 密码", "acc_1 · 手机号", "acc_1 · 身份证号"]),
  );
  const kinds = Object.fromEntries(items.map((item) => [item.name, item.kinds]));
  assert.deepEqual(kinds["acc_1 · 密码"], ["password"]);
  assert.deepEqual(kinds["acc_1 · 手机号"], ["phone"]);
  assert.deepEqual(kinds["acc_1 · 身份证号"], ["id_card"]);
  for (const [id, , plain] of rows) assert.equal(run("vault.secretReveal", { id }).secret, plain);

  const sets = createSets({ db });
  const accSet = sets.listSets({}).items.find((item) => item.name === "acc_1");
  assert.ok(accSet, "同一 accountId 的凭据应进同一个集合");
  assert.equal(accSet.secretCount, 3);
  assert.deepEqual(accSet.groupIds, [groupId]);
  const defaultSet = sets.setsOfGroup(groupId).find((item) => item.name === "站点账号 · 少数派 · 默认");
  assert.ok(defaultSet, "旧分组应得到默认集合");

  // 重复解锁不重复迁移
  const before = db.prepare("SELECT COUNT(*) AS n FROM vault_set").get().n;
  vault.lock();
  const again = run("vault.unlock", { passphrase: PASS });
  assert.equal(again.notice, undefined);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_set").get().n, before);
});

test("钥匙在进程外被换过时拒绝写新密文（不把数据封进旧钥匙）", () => {
  const db = new DatabaseSync(":memory:");
  ensureSchema(db);
  const vault = createVault({ db });
  vault.setup({ passphrase: PASS });
  const created = vault.createSecret({ name: "旧钥匙时期的凭据", kinds: ["account"], secret: "s3cret" });
  assert.ok(created.id);

  // 模拟另一个进程换了钥匙：新 salt + 新 DEK 的包裹（同一个主口令仍能解开新钥匙）。
  const salt2 = randomBytes(16).toString("base64");
  const dek2 = randomBytes(32);
  headerSet(db, { salt: salt2, wrapped_dek: seal(deriveKey(PASS, salt2, KDF_DEFAULT), dek2, "vault:dek") });
  assert.throws(
    () => vault.createSecret({ name: "新凭据", kinds: ["account"], secret: "x" }),
    /钥匙在本进程外被换过/,
  );
  assert.throws(
    () => vault.repairAad({ dryRun: true }),
    /钥匙在本进程外被换过/,
    "一次性迁移同样要拦，否则会按旧钥匙报告/重封",
  );

  // 重新解锁后恢复正常：解锁读到的就是新 header。
  vault.lock();
  assert.equal(vault.unlock({ passphrase: PASS }).ok, true);
  assert.ok(vault.createSecret({ name: "新凭据", kinds: ["account"], secret: "y" }).id);
});

test("迁移失败整批回滚，schema_version 停在迁移前", async () => {
  const { db, run, vault } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const secret = run("vault.secretCreate", { name: "会被卡住的凭据", kinds: ["password"], secret: "pw" });
  // 还原成 0.5.x：类型还没拆表，header 停在 5；预先塞一行同 (secret_id, kind) 的类型行，
  // 迁移回填时撞唯一索引，事务回滚。
  db.prepare("DELETE FROM vault_secret_kind WHERE secret_id = ?").run(secret.id);
  db.prepare(
    "INSERT INTO vault_secret_kind(id, secret_id, kind, created_at, updated_at, rev) VALUES('sk_dup', ?, 'other', ?, ?, 1)",
  ).run(secret.id, Date.now(), Date.now());
  headerSet(db, { schema_version: 5 });

  vault.lock();
  const res = run("vault.unlock", { passphrase: PASS });
  assert.match(String(res.notice || ""), /升级失败，已回滚/);
  assert.equal(headerGet(db).schema_version, 5);
  assert.equal(run("vault.secretReveal", { id: secret.id }).secret, "pw", "回滚后密文仍可读");
});

test("两设备同步：复制同步表后集合、关联与凭据一致", () => {
  const TABLES = [
    "vault_header",
    "vault_secret",
    "vault_group",
    "vault_set",
    "vault_group_set",
    "vault_set_secret",
    "vault_binding",
    "vault_subject_type",
  ];
  const a = makeVault();
  a.run("vault.setup", { passphrase: PASS });
  const groupId = a.run("vault.groupCreate", { name: "同步组" }).id;
  const setId = a.run("vault.setCreate", { name: "同步集合", description: "跨设备" }).id;
  a.run("vault.groupAttachSet", { groupId, setId });
  a.run("vault.subjectRegister", { type: "site", title: "站点" }, "plugin");
  a.run("vault.bind", { subjectType: "site", subjectId: "site_9", groupId }, "plugin");
  const secret = a.run("vault.secretCreate", { name: "同步密码", kinds: ["password"], secret: "pw-sync", setId });

  // 设备 B：先建空库，再把 A 的同步表整表拷过去（等价宿主同步后的状态）
  const b = makeVault();
  b.run("vault.setup", { passphrase: PASS });
  b.vault.lock();
  for (const table of TABLES) {
    b.db.exec("DELETE FROM " + table);
    const rows = a.db.prepare("SELECT * FROM " + table).all();
    for (const row of rows) {
      const cols = Object.keys(row);
      b.db
        .prepare(
          "INSERT INTO " + table + "(" + cols.join(",") + ") VALUES(" + cols.map(() => "?").join(",") + ")",
        )
        .run(...cols.map((c) => row[c]));
    }
  }

  const unlocked = b.run("vault.unlock", { passphrase: PASS });
  assert.ok(unlocked);
  assert.equal(b.run("vault.secretReveal", { id: secret.id }).secret, "pw-sync", "同一密文在 B 可显形");
  const setB = b.run("vault.setGet", { id: setId });
  assert.equal(setB.name, "同步集合");
  assert.equal(setB.secrets.length, 1, "集合内凭据随同步一致");
  assert.deepEqual(setB.groupIds, [groupId], "集合与分组关联随同步一致");
  assert.equal(b.run("vault.subjectSecrets", { subjectType: "site", subjectId: "site_9" }, "plugin").items.length, 1);
  assert.equal(b.run("vault.unlock", { passphrase: PASS }).notice, undefined, "同步后的库不触发迁移");
});

test("凭据列表关键字搜索：名称与备注都能命中，不再报 SQL 语法错误", () => {
  const { run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  run("vault.secretCreate", {
    name: "ID_CARD",
    kinds: ["id_card"],
    secret: "110101199001011234",
    meta: { note: "身份证" },
  });
  run("vault.secretCreate", { name: "rss-token", kinds: ["token"], secret: "tok-abc", meta: { note: "阅读器" } });

  assert.deepEqual(
    run("vault.secretList", { q: "ID_CAR" }, "agent").items.map((i) => i.name),
    ["ID_CARD"],
    "按名称搜索能命中",
  );
  assert.deepEqual(
    run("vault.secretList", { q: "阅读器" }, "agent").items.map((i) => i.name),
    ["rss-token"],
    "按 meta.note 搜索能命中",
  );
  assert.equal(run("vault.secretList", { q: "ID", kind: "token" }, "agent").items.length, 0, "关键字与类型同时生效");
  assert.equal(run("vault.secretList", { q: "ID" }, "agent").items.length, 1);
});

test("锁定后集合与凭据元数据仍可读，只有明文与写操作要解锁", () => {
  const { run, vault } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const set = run("vault.setCreate", { name: "工作邮箱" });
  run("vault.secretCreate", {
    name: "邮箱密码",
    kinds: ["password", "account"],
    secret: "p@ssw0rd",
    setId: set.id,
  });

  vault.lock();
  assert.equal(run("vault.status").locked, true);

  // 集合名、凭据名与类型都是明文元数据，锁定时照样能列出
  const sets = run("vault.setList", {}).items;
  assert.equal(sets.length, 1);
  assert.equal(sets[0].name, "工作邮箱");
  assert.equal(sets[0].secretCount, 1);

  const detail = run("vault.setGet", { id: set.id });
  assert.equal(detail.secrets.length, 1);
  assert.equal(detail.secrets[0].name, "邮箱密码");
  assert.deepEqual(detail.secrets[0].kinds, ["password", "account"]);

  const secrets = run("vault.secretList", {}).items;
  assert.equal(secrets.length, 1);
  assert.deepEqual(secrets[0].kinds, ["password", "account"]);
  assert.equal(secrets[0].secret, undefined, "列表不应带明文");

  assert.throws(() => run("vault.secretReveal", { id: secrets[0].id }), /锁定/);
  assert.throws(() => run("vault.secretCreate", { name: "另一条", kinds: ["password"], secret: "x" }), /锁定/);
});

test("凭据多类型：一条凭据可属于多个类型，改类型不重加密、改名才重加密", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });

  const created = run("vault.secretCreate", { name: "邮箱", kinds: ["password", "account"], secret: "ops@example.com" });
  assert.deepEqual(created.kinds, ["password", "account"], "按 KINDS 固定顺序回读");
  const before = db.prepare("SELECT ciphertext FROM vault_secret WHERE id = ?").get(created.id).ciphertext;

  assert.equal(run("vault.secretList", { kind: "account" }).items.length, 1, "任一所含类型命中");
  assert.equal(run("vault.secretList", { kind: "password" }).items.length, 1);
  assert.equal(run("vault.secretList", { kind: "token" }).items.length, 0);

  // 只改类型：密文不动，避免无谓重加密
  run("vault.secretUpdate", { id: created.id, kinds: ["account"] });
  const afterKind = db.prepare("SELECT ciphertext FROM vault_secret WHERE id = ?").get(created.id).ciphertext;
  assert.equal(afterKind, before);
  assert.deepEqual(run("vault.secretList", { q: "邮箱" }).items.find((x) => x.id === created.id).kinds, ["account"]);
  assert.equal(run("vault.secretReveal", { id: created.id }).secret, "ops@example.com");

  // 改名要重封装（AAD 绑 name），改完仍可读
  run("vault.secretUpdate", { id: created.id, name: "邮箱（新）" });
  const afterName = db.prepare("SELECT ciphertext FROM vault_secret WHERE id = ?").get(created.id).ciphertext;
  assert.notEqual(afterName, before);
  assert.equal(run("vault.secretReveal", { id: created.id }).secret, "ops@example.com");

  assert.throws(() => run("vault.secretCreate", { name: "空类型", kinds: [], secret: "x" }), /至少要有一个类型/);
  assert.throws(() => run("vault.secretCreate", { name: "坏类型", kinds: ["site-account"], secret: "x" }), /kinds 只能是/);
});

test("文本类型：中文多行内容原样往返，meta.multiline 只是格式标记、不参与加密", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });

  const body = "第一行中文\n第二行：路由 A→B\n\n最后一段（末尾带换行）\n";
  const created = run("vault.secretCreate", {
    name: "备用码",
    kinds: ["text"],
    secret: body,
    meta: { multiline: true, note: "整段文本" },
  });
  assert.deepEqual(created.kinds, ["text"]);
  const cipher = db.prepare("SELECT ciphertext FROM vault_secret WHERE id = ?").get(created.id).ciphertext;

  // 读回逐字一致（含空行与末尾换行）
  assert.equal(run("vault.secretReveal", { id: created.id }).secret, body);
  // 列表按 kind=text 能筛到
  assert.equal(run("vault.secretList", { kind: "text" }).items.length, 1);
  // 改内容（仍多行）能完整覆盖
  const next = "改过的一行\n改过的二行\n";
  run("vault.secretUpdate", { id: created.id, secret: next, meta: { multiline: true } });
  assert.equal(run("vault.secretReveal", { id: created.id }).secret, next);
  // 只改 meta 不重加密：多行标记不参与 AAD
  const afterMeta = db.prepare("SELECT ciphertext FROM vault_secret WHERE id = ?").get(created.id).ciphertext;
  run("vault.secretUpdate", { id: created.id, meta: { multiline: false } });
  assert.equal(db.prepare("SELECT ciphertext FROM vault_secret WHERE id = ?").get(created.id).ciphertext, afterMeta);
  assert.equal(run("vault.secretReveal", { id: created.id }).secret, next, "换行由密文本身保留，不依赖 meta");
  assert.notEqual(afterMeta, cipher, "内容变了就该重加密");
});

test("5.x → 6.0 迁移：单值类型拆表、旧 AAD 重封装、集合账号转成账号凭据", () => {
  const { db, run, vault } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const set = run("vault.setCreate", { name: "工作邮箱" });
  const secret = run("vault.secretCreate", { name: "邮箱密码", kinds: ["password"], secret: "pw-old", setId: set.id });

  // 还原成 0.5.x：类型回到单值列、密文用旧 AAD（含类型）、集合重新有明文账号列
  const head = headerGet(db);
  const kek = deriveKey(PASS, head.salt, JSON.parse(head.kdf));
  const dek = open(kek, head.wrapped_dek, "vault:dek");
  db.prepare("DELETE FROM vault_secret_kind").run();
  db.exec("ALTER TABLE vault_secret ADD COLUMN kind TEXT NOT NULL DEFAULT 'password'");
  db.prepare("UPDATE vault_secret SET ciphertext = ?, kind = 'password' WHERE id = ?").run(
    seal(dek, "pw-old", legacySecretAad(secret.id, "邮箱密码", "password")),
    secret.id,
  );
  db.exec("ALTER TABLE vault_set ADD COLUMN account TEXT NOT NULL DEFAULT ''");
  db.prepare("UPDATE vault_set SET account = ? WHERE id = ?").run(sealAccount(dek, "ops@example.com", set.id), set.id);
  headerSet(db, { schema_version: 5 });

  vault.lock();
  const res = run("vault.unlock", { passphrase: PASS });
  assert.match(String(res.notice || ""), /凭据类型拆表/);
  assert.equal(headerGet(db).schema_version, 10);
  assert.equal(hasColumn(db, "vault_secret", "kind"), false);
  assert.equal(hasColumn(db, "vault_set", "account"), false);

  // 旧密文换成新 AAD 后仍可读；类型回到关联表
  assert.equal(run("vault.secretReveal", { id: secret.id }).secret, "pw-old");
  assert.deepEqual(run("vault.secretList", { q: "邮箱密码" }).items.find((x) => x.id === secret.id).kinds, ["password"]);

  // 集合账号转成 kind=account 的凭据，挂在原集合里
  const accounts = run("vault.secretList", { kind: "account" }).items;
  assert.equal(accounts.length, 1);
  assert.equal(accounts[0].name, "工作邮箱 · 账号");
  assert.equal(run("vault.secretReveal", { id: accounts[0].id }).secret, "ops@example.com");
  assert.ok(run("vault.setGet", { id: set.id }).secrets.some((x) => x.id === accounts[0].id));

  // 幂等：再解锁不再提示迁移
  vault.lock();
  assert.equal(String(run("vault.unlock", { passphrase: PASS }).notice || ""), "");
});

// 数据浏览已收敛到宿主统一「数据」页：宿主按 vault 域 registerDomain({ tables }) 的声明
// （含中文名与 ciphertext 掩码列）聚合目录与查询，插件不再注册 vault.dataTables/vault.dataQuery。
test("旧版本重建误换了钥匙、但口令其实没变：下次解锁自动把旧密文重封回来", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const row = run("vault.secretCreate", { name: "邮箱密码", kinds: ["password"], secret: "p@ss-old" });

  // 复刻 0.7.21/0.7.22 的行为：先快照旧口令包裹，再无条件换一把新随机 DEK（口令字符串一模一样）。
  legacySet(db, headerGet(db));
  const salt = randomBytes(16).toString("base64");
  const dekNew = randomBytes(32);
  headerSet(db, {
    salt,
    kdf: JSON.stringify(KDF_DEFAULT),
    wrapped_dek: seal(deriveKey(PASS, salt, KDF_DEFAULT), dekNew, "vault:dek"),
    passphrase_fp: passphraseFingerprint(PASS),
    passphrase_rev: Number(headerGet(db).passphrase_rev) + 1,
  });
  run("vault.lock", {});

  const out = run("vault.unlock", { passphrase: PASS });
  assert.equal(out.ok, true);
  assert.match(String(out.notice || ""), /重新加密/, "解锁时应当提示把旧凭据救回来了");
  assert.equal(run("vault.secretReveal", { id: row.id }).secret, "p@ss-old", "明文恢复可读");
  assert.equal(run("vault.status").legacy, null, "重封完就不该再留旧包裹");
  assert.equal(legacyGet(db), null);
});

test("重建时新口令若本来就能解开旧钥匙：只换口令、内容照常可读，不吓人", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const kept = run("vault.secretCreate", { name: "邮箱密码", kinds: ["password"], secret: "p@ss-2" });
  const before = run("vault.status");

  // 同一串口令走重建入口：等于「改口令」，不能把本来读得出的数据换成读不出。
  const out = run("vault.reset", { confirm: "重置保险箱", passphrase: PASS });
  assert.equal(out.ok, true);
  assert.equal(out.reused, true, "能解开旧钥匙就复用原 DEK");
  assert.equal(out.kept, true);
  assert.equal(out.cleared, 0);
  assert.equal(run("vault.secretReveal", { id: kept.id }).secret, "p@ss-2", "明文照常读得出来");
  assert.equal(run("vault.status").secretCount, 1);
  assert.equal(run("vault.status").legacy, null, "能解开就不该留旧包裹");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_header_legacy").get().n, 0);
  assert.equal(run("vault.status").passphraseHint, before.passphraseHint, "同一个口令重建后指纹不能变");

  // 换一把真新口令（解不开旧钥匙）时才进入保留/清空的分支。
  run("vault.lock", {});
  assert.equal(run("vault.unlock", { passphrase: PASS }).ok, true);
});

test("重建时选择保留旧凭据：只换钥匙不清内容，旧包裹留本机等以后恢复", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const kept = run("vault.secretCreate", { name: "旧凭据", kinds: ["password"], secret: "old-pw" });
  const headBefore = headerGet(db);

  // 保留模式下重建：不软删、不写墓碑，旧包裹快照进本机表。
  const out = run("vault.reset", { confirm: "重置保险箱", passphrase: "brand-new-pass-2", keepSecrets: true });
  assert.equal(out.ok, true);
  assert.equal(out.kept, true);
  assert.equal(out.cleared, 0, "保留模式清空数为 0");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_secret WHERE deleted_at IS NOT NULL").get().n, 0);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_secret").get().n, 1);

  const legacy = db.prepare("SELECT * FROM vault_header_legacy").get();
  assert.ok(legacy, "旧包裹必须留在本机，否则以后无法恢复");
  assert.equal(legacy.wrapped_dek, String(headBefore.wrapped_dek));
  assert.equal(legacy.salt, String(headBefore.salt));
  assert.equal(Number(legacy.passphrase_rev), Number(headBefore.passphrase_rev || 1));

  const status = run("vault.status");
  assert.equal(status.secretCount, 1, "旧凭据仍在列表里");
  assert.ok(status.legacy, "status 要告诉界面存在旧包裹");
  assert.equal(status.legacy.passphraseHint, String(headBefore.passphrase_fp || ""));

  // 旧密文用新钥匙读不出来，但要给出能懂的提示而不是底层解密异常。
  assert.throws(() => run("vault.secretReveal", { id: kept.id }), /重建前用旧主口令加密/);

  // 换钥匙后旧口令失效、新口令可解锁；新建不受影响。
  run("vault.lock", {});
  assert.throws(() => run("vault.unlock", { passphrase: PASS }), /口令错误/);
  assert.equal(run("vault.unlock", { passphrase: "brand-new-pass-2" }).ok, true);

  // 再建一次且选择清空：墓碑补上、旧包裹清掉，恢复路径正确关闭。
  const out2 = run("vault.reset", { confirm: "重置保险箱", passphrase: "brand-new-pass-3" });
  assert.equal(out2.kept, false);
  assert.ok(out2.cleared >= 1);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_header_legacy").get().n, 0, "清空后不能再留旧包裹");
  assert.equal(run("vault.status").legacy, null);
});

test("数据页已下线：只保留表声明，不再注册 dataTables/dataQuery", () => {
  const { actions } = makeVault();
  assert.equal(actions.has("vault.dataTables"), false, "插件不再提供 dataTables");
  assert.equal(actions.has("vault.dataQuery"), false, "插件不再提供 dataQuery");
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.ok(!pkg.wb.addon.toolActions.includes("vault.dataTables"), "action 清单不再有 dataTables");
  assert.ok(!pkg.wb.addon.toolActions.includes("vault.dataQuery"), "action 清单不再有 dataQuery");
  assert.ok(!pkg.wb.addon.views.includes("data"), "视图清单不再有数据页");
});


test("重建保险箱：agent 被拒、短语不对不动数据、成功清空并可换新口令解锁", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  run("vault.secretCreate", { name: "邮箱密码", kinds: ["password"], secret: "p@ss-1" });
  run("vault.secretCreate", { name: "备用手机号", kinds: ["phone"], secret: "13800000000" });
  const setId = run("vault.setCreate", { name: "工作集合", secretIds: [] }).id;
  const groupId = run("vault.groupCreate", { name: "工作" }).id;
  const before = run("vault.status");

  // 1) 来源门禁：agent 一律不许重建。
  assert.throws(() => run("vault.reset", { confirm: "重置保险箱", passphrase: "brand-new-pass-1" }, "agent"), /不允许 agent/);

  // 2) 确认短语不匹配：一个字节都不许动。
  assert.throws(() => run("vault.reset", { confirm: "重置", passphrase: "brand-new-pass-1" }), /确认短语不正确/);
  const unchanged = run("vault.status");
  assert.equal(unchanged.secretCount, before.secretCount);
  assert.equal(unchanged.groupCount, before.groupCount);
  assert.equal(unchanged.passphraseHint, before.passphraseHint);

  // 3) 新口令太短也要拦下。
  assert.throws(() => run("vault.reset", { confirm: "重置保险箱", passphrase: "short" }), /至少 12 个字符/);

  // 4) 正常重建：旧内容软删、计数归零、header 仍是同一行但换了包裹。
  const headBefore = headerGet(db);
  const out = run("vault.reset", { confirm: "重置保险箱", passphrase: "brand-new-pass-1" });
  assert.equal(out.ok, true);
  assert.ok(out.cleared >= 4, "至少要软删凭据/类型/集合/分组四行");
  assert.equal(out.passphraseRev, Number(headBefore.passphrase_rev || 1) + 1);

  const after = run("vault.status");
  assert.equal(after.initialized, true, "重建后仍是已初始化的空保险箱，而不是未初始化");
  assert.equal(after.locked, false, "重建后直接处于解锁态，不必再输一次新口令");
  assert.equal(after.secretCount, 0);
  assert.equal(after.groupCount, 0);
  assert.notEqual(after.passphraseHint, before.passphraseHint, "指纹必须换新，否则看不出主口令变了");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_header").get().n, 1, "header 只换内容不新增行");
  assert.equal(run("vault.setList", {}).items.length, 0);
  assert.equal(run("vault.groupList", {}).items.length, 0);
  assert.equal(run("vault.secretList", {}).items.length, 0);
  assert.equal(run("vault.bindingsOf", { subjectType: "site", subjectId: "site_1" }).items.length, 0);

  // 软删而不是物理删：行还在，deleted_at 有值（同步靠墓碑把删除推上去）。
  const tomb = db.prepare("SELECT COUNT(*) AS n FROM vault_secret WHERE deleted_at IS NOT NULL").get();
  assert.equal(tomb.n, 2);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_secret").get().n, 2);

  // 5) 旧口令再也解不开，新口令可以；重建后可继续正常新建。
  run("vault.lock", {});
  assert.throws(() => run("vault.unlock", { passphrase: PASS }), /口令错误/);
  assert.equal(run("vault.unlock", { passphrase: "brand-new-pass-1" }).ok, true);
  const newSet = run("vault.setCreate", { name: "重建后的集合", secretIds: [] }).id;
  const created = run("vault.secretCreate", { name: "新凭据", kinds: ["token"], secret: "tk-1", setId: newSet });
  assert.ok(created.id.startsWith("sec_"));
  assert.equal(run("vault.status").secretCount, 1);
  assert.ok(groupId && setId, "旧集合与分组已软删，但变量仍有值，仅用于引用");
});

test("关联备注：绑定时可填、两集合互不影响、重复挂载只更新备注、空串可清空", () => {
  const { db, run } = makeVault();
  run("vault.setup", { passphrase: PASS });
  const setA = run("vault.setCreate", { name: "集合 A" }).id;
  const setB = run("vault.setCreate", { name: "集合 B" }).id;
  const secret = run("vault.secretCreate", { name: "邮箱账号", kinds: ["account"], secret: "u@example.com" });

  // 1) 绑定时带备注
  const first = run("vault.setAttachSecret", { setId: setA, secretId: secret.id, note: "工作邮箱" });
  assert.equal(first.existing, false);
  assert.equal(first.noted, false);
  assert.equal(run("vault.setGet", { id: setA }).secrets[0].note, "工作邮箱");

  // 2) 同一凭据挂另一个集合，备注各自独立
  run("vault.setAttachSecret", { setId: setB, secretId: secret.id, note: "私人邮箱" });
  assert.equal(run("vault.setGet", { id: setA }).secrets[0].note, "工作邮箱");
  assert.equal(run("vault.setGet", { id: setB }).secrets[0].note, "私人邮箱");

  // 3) 重复挂载：只更新备注，不产生第二条关联行
  assert.equal(run("vault.setAttachSecret", { setId: setA, secretId: secret.id, note: "工作邮箱（改名）" }).noted, true);
  assert.equal(run("vault.setGet", { id: setA }).secrets[0].note, "工作邮箱（改名）");
  const links = db
    .prepare("SELECT COUNT(*) AS n FROM vault_set_secret WHERE set_id = ? AND secret_id = ? AND deleted_at IS NULL")
    .get(setA, secret.id).n;
  assert.equal(links, 1, "关联行仍唯一");

  // 4) 单独改备注与清空
  assert.equal(run("vault.setSecretNote", { setId: setA, secretId: secret.id, note: "  每月轮换  " }).note, "每月轮换");
  assert.equal(run("vault.setGet", { id: setA }).secrets[0].note, "每月轮换");
  assert.equal(run("vault.setSecretNote", { setId: setA, secretId: secret.id, note: "" }).note, "");
  assert.equal(run("vault.setGet", { id: setA }).secrets[0].note, "");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_set_secret WHERE deleted_at IS NULL").get().n, 2, "清空备注不删关联");

  // 5) 备注只走 ui，长度上限 200
  assert.throws(
    () => run("vault.setSecretNote", { setId: setA, secretId: secret.id, note: "x" }, "agent"),
    /agent/,
  );
  assert.throws(() => run("vault.setSecretNote", { setId: setA, secretId: secret.id, note: "长".repeat(201) }), /200/);
  assert.throws(() => run("vault.setSecretNote", { setId: setB, secretId: "sec_nope", note: "x" }), /不在该集合/);
});

test("老库升到 schema 9：只加 vault_set_secret.note 列，默认空串，关联条数不变", () => {
  const db = new DatabaseSync(":memory:");
  ensureSchema(db);
  // 造一个 0.7.x 的库：把 note 列去掉做不到（SQLite 3 支持 DROP COLUMN），直接删了重建更贴近老库。
  db.exec("ALTER TABLE vault_set_secret DROP COLUMN note");
  headerSet(db, { schema_version: 8, salt: "c2FsdA==", kdf: "scrypt", wrapped_dek: "v1:aaaa:bbbb:cccc" });
  const ts = Date.now();
  db.prepare("INSERT INTO vault_set(id, name, description, created_at, updated_at, rev) VALUES('set_old', '老集合', '', ?, ?, 1)").run(ts, ts);
  db.prepare("INSERT INTO vault_secret(id, name, meta, ciphertext, created_at, updated_at, rev) VALUES('sec_old', '老凭据', '{}', 'v1:a:b:c', ?, ?, 1)").run(ts, ts);
  db.prepare(
    "INSERT INTO vault_set_secret(id, set_id, secret_id, created_at, updated_at, rev) VALUES('ss_old', 'set_old', 'sec_old', ?, ?, 2)",
  ).run(ts, ts);

  assert.equal(hasColumn(db, "vault_set_secret", "note"), false);
  const result = migrateV9(db);
  assert.equal(result.migrated, true);
  assert.equal(hasColumn(db, "vault_set_secret", "note"), true);
  assert.equal(Number(headerGet(db).schema_version), 9);
  const link = db.prepare("SELECT * FROM vault_set_secret WHERE id = 'ss_old'").get();
  assert.equal(link.note, "", "老关联备注默认空串");
  assert.equal(link.rev, 2, "加列不改业务行的 rev");
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM vault_set_secret").get().n, 1);
  assert.equal(migrateV9(db).migrated, false, "幂等");
});
