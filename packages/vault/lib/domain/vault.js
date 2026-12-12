/**
 * 保险箱核心：KDF 包裹 DEK、DEK 加密 secret，DEK 只在内存。
 * 0.2.0：口令包裹存单行 vault_header（随云同步），使用记录留本机。
 * 0.7.0：主口令是唯一的解锁因子——不再有 device key 与 A/B/C 模式。
 *        所有设备必须用同一个主口令；header 里的同一份包裹决定密文能否解开，
 *        因此换设备、换机器都不需要换钥匙，只需输入同一个主口令。
 */
import { randomBytes } from "node:crypto";
import {
  KDF_DEFAULT,
  deriveKey,
  open,
  passphraseFingerprint,
  removeLegacyDeviceKey,
  seal,
  secretAad,
} from "../infra/crypto.js";
import {
  SCHEMA_VERSION,
  deviceGet,
  deviceSet,
  headerGet,
  headerSet,
  newId,
  now,
  secretRow,
  legacyClear,
  legacyGet,
  legacySet,
  tombstoneVaultRows,
  touchUsage,
  tx,
  usageMap,
} from "../db/db.js";
import { createSets } from "./sets.js";
import { migrateV7, migrateV8, migrateV9, migrateV10 } from "../db/db.js";
import { migrateAccountsToV5, migrateToV3, migrateToV6 } from "./migrate.js";
import { repairSecretAad } from "./repair.js";
import { RESET_PHRASE, assertKinds, assertMeta, assertSecretName } from "./secret-input.js";
import { attachKinds, kindsMap, kindsOf, replaceKinds } from "./kinds.js";

const SYNC_NOTE =
  "vault_header（主口令包裹与指纹）与 vault_secret/vault_group/vault_binding 的结构和密文会随云同步上传；" +
  "last_used_at 与空闲超时只留本机。主口令本身永不落库、永不上云。";

function parseKdf(raw) {
  try {
    const value = JSON.parse(String(raw || "{}"));
    return { ...KDF_DEFAULT, ...value };
  } catch {
    return { ...KDF_DEFAULT };
  }
}

function parseJson(raw, fallback) {
  try {
    return JSON.parse(String(raw));
  } catch {
    return fallback;
  }
}

function assertPassphrase(passphrase) {
  const value = String(passphrase || "");
  if (value.length < 12) throw new Error("口令至少 12 个字符");
  return value;
}

export function createVault({ db, log = () => {} }) {
  const state = {
    dek: null,
    lastActivity: 0,
    failures: 0,
    lockUntil: 0,
    // 解锁时主口令的指纹：用来判断「解锁后 header 又被别的设备换过」，是错误分类的依据之一。
    fingerprint: "",
    // 解锁时 header 的 salt：写新密文前要核对。别的进程/设备在我们解锁后换过钥匙时，
    // 进程里这把 DEK 已经不是库里的钥匙了，再封新密文等于把数据封进一把马上会丢的钥匙里。
    salt: "",
  };
  // 集合账号的加解密要 DEK：解锁前返回空，锁定态读不到账号明文。
  const sets = createSets({ db, getDek: () => state.dek });

  function initialized() {
    return Boolean(headerGet(db));
  }

  function touch() {
    if (!state.dek) return;
    const device = deviceGet(db);
    const idle = Number((device && device.idle_timeout_sec) || 900);
    if (idle > 0 && state.lastActivity && now() - state.lastActivity > idle * 1000) {
      lock();
      throw new Error("保险箱已因空闲锁定");
    }
    state.lastActivity = now();
  }

  function lock() {
    state.dek = null;
    state.lastActivity = 0;
    state.fingerprint = "";
    state.salt = "";
  }

  // 写新密文前的守卫：header 的 salt 变了说明钥匙在本进程外被换过，
  // 此时继续用内存里的旧 DEK 加密，写出来的就是「谁也解不开」的密文。
  function assertHeaderFresh() {
    const head = headerGet(db);
    if (!head || !state.salt) return;
    if (String(head.salt) === String(state.salt)) return;
    throw new Error(
      "保险箱的钥匙在本进程外被换过（当前还握着旧钥匙）。为避免把新密文封进旧钥匙，请先锁定再重新解锁，或重启应用后重试。",
    );
  }

  function requireUnlocked(options = {}) {
    touch();
    if (!state.dek) throw new Error("保险箱已锁定，请先解锁");
    if (options.fresh) assertHeaderFresh();
    return state.dek;
  }

  function checkPassphrase(passphrase) {
    const head = headerGet(db);
    if (!head) throw new Error("保险箱未初始化");
    try {
      const kek = deriveKey(String(passphrase || ""), head.salt, parseKdf(head.kdf));
      open(kek, head.wrapped_dek, "vault:dek");
      return true;
    } catch {
      throw new Error("口令错误");
    }
  }

  function groupExists(groupId) {
    if (!groupId) return true;
    return Boolean(db.prepare("SELECT 1 FROM vault_group WHERE id = ? AND deleted_at IS NULL").get(String(groupId)));
  }

  /**
   * 解锁后检查 schema_version：2 → 3 搬家、4 → 5 加密集合账号、5 → 6 类型拆表
   * 并把集合账号转成凭据；失败回滚停在原版本。
   */
  function runMigration() {
    const head = headerGet(db);
    if (!head || Number(head.schema_version || 0) >= SCHEMA_VERSION) return "";
    try {
      const notes = [];
      if (Number(head.schema_version || 0) < 3) {
        const result = migrateToV3({ db, dek: state.dek, log });
        if (result.migrated) notes.push("集合与账号");
      }
      const accounts = migrateAccountsToV5({ db, dek: state.dek, log });
      if (accounts.migrated) notes.push("账号加密");
      const kinds = migrateToV6({ db, dek: state.dek, log });
      if (kinds.migrated) notes.push("凭据类型拆表");
      migrateV7(db);
      migrateV8(db);
      migrateV9(db);
      migrateV10(db);
      return notes.length ? "保险箱已升级（schema " + SCHEMA_VERSION + "）：" + notes.join("、") + "。" : "";
    } catch (error) {
      log("保险箱迁移失败，已回滚", String(error && error.message));
      return "保险箱升级失败，已回滚；下次解锁会重试。";
    }
  }

  /** 当前钥匙能不能读出任何一条内容：留着旧凭据但换了钥匙时，用这个决定要不要提示。 */
  function canReadAnySecret(dek) {
    const row = db.prepare("SELECT * FROM vault_secret WHERE deleted_at IS NULL LIMIT 1").get();
    if (!row) return true;
    try {
      open(dek, row.ciphertext, secretAad(row.id, row.name));
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 用主口令把「重建前保留、当时读不出」的旧密文重新加密成当前钥匙能解的形状。
   *
   * 场景：用户以为口令改了，其实输入的是原口令——旧版本重建时无论如何都换了一把新 DEK，
   * 于是明明同一个口令也解不开。旧包裹已经留在本机（vault_header_legacy），这里用同一串
   * 口令再去解旧包裹，解得开就把每条旧密文解出来、用当前 DEK 重新封一遍。
   * 解不开（真忘了原口令）就什么都不做，留给用户自己决定。
   */
  function healLegacy(passphrase) {
    const old = legacyGet(db);
    if (!old || !state.dek) return 0;
    let dekOld;
    try {
      dekOld = open(deriveKey(passphrase, old.salt, parseKdf(old.kdf)), old.wrapped_dek, "vault:dek");
    } catch {
      return 0;
    }
    const rows = db.prepare("SELECT * FROM vault_secret WHERE deleted_at IS NULL").all();
    const ts = now();
    const rewrapped = [];
    for (const row of rows) {
      try {
        const plain = open(dekOld, row.ciphertext, secretAad(row.id, row.name));
        rewrapped.push({ id: row.id, ciphertext: seal(state.dek, plain, secretAad(row.id, row.name)) });
      } catch {
        // 已经是当前钥匙加密的行（重建后新录的）会落到这里：跳过。
      }
    }
    if (!rewrapped.length) return 0;
    tx(db, () => {
      for (const item of rewrapped) {
        db.prepare("UPDATE vault_secret SET ciphertext = ?, updated_at = ?, rev = rev + 1 WHERE id = ?").run(item.ciphertext, ts, item.id);
      }
      legacyClear(db);
    });
    return rewrapped.length;
  }

  function countSecrets() {
    if (!initialized()) return 0;
    return Number(db.prepare("SELECT COUNT(*) AS n FROM vault_secret WHERE deleted_at IS NULL").get()?.n || 0);
  }

  function status() {
    if (initialized()) {
      if (state.dek) {
        try {
          touch();
        } catch {
          /* 空闲锁定由 touch 处理，status 只回报 */
        }
      }
    }
    const head = headerGet(db);
    const device = deviceGet(db) || {};
    const count = countSecrets();
    const groupCount = initialized()
      ? Number(db.prepare("SELECT COUNT(*) AS n FROM vault_group WHERE deleted_at IS NULL").get()?.n || 0)
      : 0;
    return {
      initialized: initialized(),
      locked: !state.dek,
      passphraseHint: head ? String(head.passphrase_fp || "") : "",
      idleTimeoutSec: Number(device.idle_timeout_sec || 900),
      secretCount: count,
      groupCount,
      lastUnlockAt: Number(device.last_unlock_at || 0) || null,
      passphraseRev: head ? Number(head.passphrase_rev || 1) : 0,
      schemaVersion: head ? Number(head.schema_version || 2) : 0,
      // 重建时选择保留旧内容才会有：UI 用它解释「为什么有凭据却看不见明文」。
      legacy: (() => {
        const old = legacyGet(db);
        if (!old) return null;
        // 解不开才算问题：重建时如果新口令本来就能解开旧钥匙，数据是读得出来的，不该吓人。
        const unreadable = state.dek ? !canReadAnySecret(state.dek) : null;
        return {
          passphraseHint: String(old.passphrase_fp || ""),
          passphraseRev: Number(old.passphrase_rev || 1),
          keptAt: Number(old.updated_at || 0),
          unreadable,
        };
      })(),
      cloudSync: true,
      syncNote: SYNC_NOTE,
    };
  }

  function setup(args = {}) {
    if (initialized()) throw new Error("保险箱已初始化");
    const passphrase = assertPassphrase(args.passphrase);
    const salt = randomBytes(16);
    const dek = randomBytes(32);
    const kdf = { ...KDF_DEFAULT };
    const kek = deriveKey(passphrase, salt.toString("base64"), kdf);
    const wrapped = seal(kek, dek, "vault:dek");
    const ts = now();

    tx(db, () => {
      headerSet(db, {
        schema_version: SCHEMA_VERSION,
        salt: salt.toString("base64"),
        kdf: JSON.stringify(kdf),
        wrapped_dek: wrapped,
        passphrase_fp: passphraseFingerprint(passphrase),
        passphrase_rev: 1,
        created_at: ts,
      });
      deviceSet(db, {
        idle_timeout_sec: 900,
        last_unlock_at: ts,
        passphrase_rev_seen: 1,
        created_at: ts,
      });
    });
    state.dek = dek;
    state.lastActivity = ts;
    state.fingerprint = passphraseFingerprint(passphrase);
    state.salt = String(headerGet(db).salt || "");
    return { ok: true, passphraseHint: passphraseFingerprint(passphrase), cloudSync: true, syncNote: SYNC_NOTE };
  }

  function unlock(args = {}) {
    if (!initialized()) throw new Error("保险箱未初始化");
    if (state.dek) {
      state.lastActivity = now();
      return { ok: true };
    }
    if (state.lockUntil > now()) {
      const left = Math.ceil((state.lockUntil - now()) / 1000);
      throw new Error("口令错误次数过多，请 " + left + " 秒后重试");
    }
    const passphrase = String(args.passphrase || "");
    const head = headerGet(db);
    const device = deviceGet(db) || { passphrase_rev_seen: head.passphrase_rev };
    try {
      const kek = deriveKey(passphrase, head.salt, parseKdf(head.kdf));
      state.dek = open(kek, head.wrapped_dek, "vault:dek");
      state.salt = String(head.salt || "");
      state.failures = 0;
      state.lastActivity = now();
      // 指纹只用于核对各设备是否同一个主口令，不参与任何解密判断。
      // 旧版本按「KEK + salt」算指纹，同一个口令在重建后会变样；解锁时顺手改成与 salt 无关的新算法。
      const fingerprint = passphraseFingerprint(passphrase);
      state.fingerprint = fingerprint;
      if (head.passphrase_fp !== fingerprint) headerSet(db, { passphrase_fp: fingerprint });
      if (removeLegacyDeviceKey()) log("已删除不再使用的 vault-device.key（0.7.0 起只用主口令）");
      deviceSet(db, { last_unlock_at: now(), passphrase_rev_seen: head.passphrase_rev });
      const migrated = runMigration();
      // 同一个口令能解开重建前留下的旧包裹时，顺手把旧密文重封成当前钥匙可解的形态。
      let healed = 0;
      try {
        healed = healLegacy(passphrase);
      } catch (error) {
        log("旧包裹重封失败，保持原样：" + (error && error.message));
      }
      const changed = Number(head.passphrase_rev) > Number(device.passphrase_rev_seen || 0);
      const notice = [
        changed ? "主口令已在其它设备修改，本机已按云端的口令包裹重新解锁。" : "",
        healed ? "已用当前主口令把重建前保留的 " + healed + " 条凭据重新加密，现在可以正常查看。" : "",
        migrated,
      ].filter(Boolean).join(" ");
      return notice ? { ok: true, notice } : { ok: true };
    } catch (error) {
      state.failures += 1;
      if (state.failures >= 5) {
        state.failures = 0;
        state.lockUntil = now() + 5 * 60 * 1000;
      }
      if (Number(head.passphrase_rev) > Number(device.passphrase_rev_seen || 0)) {
        throw new Error("主口令已在其它设备修改，请使用新口令");
      }
      throw new Error("口令错误");
    }
  }

  function listSecrets(args = {}) {
    const q = String(args.q || "").trim();
    const kind = String(args.kind || "").trim();
    const groupId = args.groupId == null ? "" : String(args.groupId);
    // 谓词自带表别名前缀：历史实现事后给每个谓词拼 "s."，带括号的 OR 条件会被拼成
    // "s.(name LIKE ? OR meta LIKE ?)" 而报 SQLite 语法错误（搜索框一输入就失败）。
    const where = ["s.deleted_at IS NULL"];
    const params = [];
    if (q) {
      where.push("(s.name LIKE ? OR s.meta LIKE ?)");
      params.push("%" + q + "%", "%" + q + "%");
    }
    if (kind) {
      where.push("EXISTS (SELECT 1 FROM vault_secret_kind sk WHERE sk.secret_id = s.id AND sk.kind = ? AND sk.deleted_at IS NULL)");
      params.push(kind);
    }
    const setId = args.setId == null ? "" : String(args.setId);
    let join = "";
    if (groupId) {
      join =
        "JOIN vault_set_secret ss_g ON ss_g.secret_id = s.id AND ss_g.deleted_at IS NULL " +
        "JOIN vault_group_set gs_g ON gs_g.set_id = ss_g.set_id AND gs_g.deleted_at IS NULL AND gs_g.group_id = ? ";
      params.unshift(groupId);
    } else if (setId) {
      join =
        "JOIN vault_set_secret ss_s ON ss_s.secret_id = s.id AND ss_s.deleted_at IS NULL AND ss_s.set_id = ? ";
      params.unshift(setId);
    }
    const rows = db
      .prepare(
        "SELECT DISTINCT s.* FROM vault_secret s " + join + "WHERE " + where.join(" AND ") +
          " ORDER BY s.updated_at DESC",
      )
      .all(...params);
    const usage = usageMap(db);
    const kindIndex = kindsMap(db, rows.map((row) => row.id));
    return {
      items: rows.map((row) => ({
        ...secretRow(row, usage),
        kinds: kindIndex.get(String(row.id)) || [],
        meta: parseJson(row.meta, {}),
        setIds: sets.setIdsOfSecret(row.id),
      })),
    };
  }

  function createSecret(args = {}) {
    const dek = requireUnlocked({ fresh: true });
    const name = assertSecretName(args.name);
    const kinds = assertKinds(args.kinds != null ? args.kinds : args.kind);
    const secret = String(args.secret ?? "");
    if (!secret) throw new Error("secret 不能为空");
    const meta = assertMeta(args.meta);
    const groupId = args.groupId == null || args.groupId === "" ? null : String(args.groupId);
    if (!groupExists(groupId)) throw new Error("分组不存在：" + groupId);
    const id = newId("sec");
    const ts = now();
    const ciphertext = seal(dek, secret, secretAad(id, name));
    let setRow = null;
    if (args.setId) {
      const wanted = db.prepare("SELECT * FROM vault_set WHERE id = ? AND deleted_at IS NULL").get(String(args.setId));
      if (!wanted) throw new Error("集合不存在：" + args.setId);
      setRow = wanted;
    } else if (groupId) {
      setRow = sets.ensureDefaultSet(groupId);
    }
    try {
      db.prepare(
        "INSERT INTO vault_secret(id, name, meta, ciphertext, created_at, updated_at, rev) " +
          "VALUES(?, ?, ?, ?, ?, ?, 1)",
      ).run(id, name, meta, ciphertext, ts, ts);
      attachKinds(db, id, kinds, ts);
    } catch (error) {
      const msg = String(error && error.message);
      if (msg.includes("UNIQUE")) throw new Error("已有同名 secret：" + name);
      throw error;
    }
    if (setRow) sets.linkSecret(setRow.id, id);
    return { id, ok: true, kinds: kindsOf(db, id), setId: setRow ? setRow.id : null };
  }

  function updateSecret(args = {}) {
    const dek = requireUnlocked({ fresh: true });
    const id = String(args.id || "");
    const row = db.prepare("SELECT * FROM vault_secret WHERE id = ? AND deleted_at IS NULL").get(id);
    if (!row) throw new Error("secret 不存在：" + id);
    const name = args.name == null ? row.name : assertSecretName(args.name);
    const kinds = args.kinds == null && args.kind == null ? kindsOf(db, id) : assertKinds(args.kinds != null ? args.kinds : args.kind);
    const meta = args.meta == null ? row.meta : assertMeta(args.meta);
    let ciphertext = row.ciphertext;
    if (args.secret != null && String(args.secret) !== "") {
      ciphertext = seal(dek, String(args.secret), secretAad(id, name));
    } else if (name !== row.name) {
      // 类型不参与 AAD：改名要重加密，改类型只重写 vault_secret_kind。
      const plain = open(dek, row.ciphertext, secretAad(id, row.name));
      ciphertext = seal(dek, plain, secretAad(id, name));
    }
    const ts = now();
    try {
      db.prepare(
        "UPDATE vault_secret SET name = ?, meta = ?, ciphertext = ?, updated_at = ?, rev = rev + 1 " +
          "WHERE id = ?",
      ).run(name, meta, ciphertext, ts, id);
      replaceKinds(db, id, kinds, ts);
    } catch (error) {
      const msg = String(error && error.message);
      if (msg.includes("UNIQUE")) throw new Error("已有同名 secret：" + name);
      throw error;
    }
    if (args.groupId) {
      const target = sets.ensureDefaultSet(String(args.groupId));
      sets.linkSecret(target.id, id);
      return { ok: true, setId: target.id };
    }
    return { ok: true };
  }

  function deleteSecret(args = {}) {
    requireUnlocked();
    const id = String(args.id || "");
    const ts = now();
    const info = db.prepare(
      "UPDATE vault_secret SET deleted_at = ?, updated_at = ?, rev = rev + 1 WHERE id = ? AND deleted_at IS NULL",
    ).run(ts, ts, id);
    if (!info.changes) throw new Error("secret 不存在：" + id);
    sets.detachSecretEverywhere(id);
    return { ok: true };
  }

  /**
   * 把「GCM 校验失败」翻译成用户能照着做的中文，并区分两类原因：
   * 1) 解锁之后 header 又被别的设备换过（指纹变了）：内存里的 DEK 已过期，属于「钥匙/口令不匹配」，
   *    动作是重新解锁；
   * 2) 否则就是这行密文还是旧格式（0.5.x 回灌直接写库，绕过了 migrateToV6）：属于「密文未完成转换」，
   *    动作是跑一次性迁移（repairSecretAad 干跑 → 落库）。
   *
   * 这里只读表里已有的结构信息，**绝不**在读路径上试旧 AAD——用户明确要求读路径单一 AAD。
   * 其它错误（例如 `密文格式不支持`）已经是中文，原样抛出。
   */
  function explainOpenFailure(error) {
    // 重建时选择「保留旧凭据」才会出现：旧密文由旧主口令的 DEK 加密，当前钥匙读不出来。
    if (legacyGet(db)) {
      return new Error(
        "这条凭据是重建前用旧主口令加密的，当前主口令解不开；要读它得在重建时输入当时的主口令，或者重新录一条。",
      );
    }
    const message = String((error && error.message) || error || "");
    if (!/unable to authenticate|Unsupported state|bad decrypt/i.test(message)) return error;
    const head = headerGet(db);
    const current = String((head && head.passphrase_fp) || "");
    if (state.fingerprint && current && current !== state.fingerprint) {
      return new Error(
        "保险箱的主口令在解锁后被其它设备改过，本机内存里的钥匙已经过期，所以这条解不开；请先锁定（或重启应用）再重新解锁一次，然后用新主口令查看。",
      );
    }
    return new Error(
      "这条凭据的密文还是旧版格式（0.5.x 回灌时写进来的），当前读路径只认新格式，所以解不开。" +
        "请先执行一次性密文迁移的干跑报告，确认这条可转换后再落库；报告显示旧格式也解不开的，只能重新录一条。",
    );
  }

  function reveal(args = {}) {
    // 0.7.0 起只有主口令一种解锁因子：能解锁就代表握有主口令，查看明文不再二次验证。
    const dek = requireUnlocked();
    const id = String(args.id || "");
    const row = db.prepare("SELECT * FROM vault_secret WHERE id = ? AND deleted_at IS NULL").get(id);
    if (!row) throw new Error("secret 不存在：" + id);
    let secret;
    try {
      secret = open(dek, row.ciphertext, secretAad(row.id, row.name)).toString("utf8");
    } catch (error) {
      throw explainOpenFailure(error);
    }
    touchUsage(db, id);
    return { secret, id: row.id, name: row.name, kinds: kindsOf(db, row.id) };
  }

  function lease(args = {}) {
    const dek = requireUnlocked();
    const id = String(args.id || "");
    const subjectType = String(args.subjectType || "");
    const subjectId = String(args.subjectId || "");
    if (subjectType && subjectId) {
      const bound = db
        .prepare("SELECT 1 FROM vault_binding WHERE subject_type = ? AND subject_id = ? AND deleted_at IS NULL LIMIT 1")
        .get(subjectType, subjectId);
      if (!bound) throw new Error("该对象未绑定任何凭据组，无法租用：" + subjectType + "/" + subjectId);
    }
    const ttl = Math.max(30, Math.min(300, Number(args.ttlSeconds) || 60));
    const row = db.prepare("SELECT * FROM vault_secret WHERE id = ? AND deleted_at IS NULL").get(id);
    if (!row) throw new Error("secret 不存在：" + id);
    let secret;
    try {
      secret = open(dek, row.ciphertext, secretAad(row.id, row.name)).toString("utf8");
    } catch (error) {
      throw explainOpenFailure(error);
    }
    touchUsage(db, id);
    return {
      secret,
      id: row.id,
      name: row.name,
      kinds: kindsOf(db, row.id),
      setId: sets.setIdsOfSecret(row.id)[0] || null,
      expiresAt: now() + ttl * 1000,
      purpose: String(args.purpose || ""),
    };
  }

  /**
   * 一次性密文迁移入口（不是读路径）：把旧 AAD 封的密文换成 secretAad 可解的形态。
   * 默认干跑只出报告；dryRun=false 时先留整库快照再写回。幂等：已是新格式的行原样跳过。
   */
  function repairAad(args = {}) {
    const dek = requireUnlocked({ fresh: true });
    return repairSecretAad({ db, dek, dryRun: args.dryRun !== false, log });
  }

  function changePassphrase(args = {}) {
    requireUnlocked({ fresh: true });
    const oldPassphrase = String(args.oldPassphrase || "");
    checkPassphrase(oldPassphrase);
    const next = assertPassphrase(args.newPassphrase);
    const head = headerGet(db);
    const salt = randomBytes(16);
    const kek = deriveKey(next, salt.toString("base64"), KDF_DEFAULT);
    const wrapped = seal(kek, state.dek, "vault:dek");
    const passphraseRev = Number(head.passphrase_rev || 1) + 1;
    tx(db, () => {
      headerSet(db, {
        schema_version: SCHEMA_VERSION,
        salt: salt.toString("base64"),
        kdf: JSON.stringify(KDF_DEFAULT),
        wrapped_dek: wrapped,
        passphrase_fp: passphraseFingerprint(next),
        passphrase_rev: passphraseRev,
      });
      deviceSet(db, { passphrase_rev_seen: passphraseRev });
    });
    state.fingerprint = passphraseFingerprint(next);
    state.salt = salt.toString("base64");
    return { ok: true, passphraseRev };
  }

  /**
   * 忘记主口令时的重建：不碰已存密文的可解性，而是换一把新钥匙 + 把旧内容软删。
   *
   * 为什么不是「删掉 vault_header 回到未初始化」：宿主同步是状态对账，本机没有的行会被
   * 当成云端新增拉回来；vault_header 的同步策略是 row/lww（单行幂等），没有墓碑语义，
   * 删了它下一轮同步就会把旧口令包裹原样写回来——用户会看到「清了又变回旧锁」。
   * 所以这里重写同一行（新 salt、新包裹、passphrase_rev 加一），旧密文全部软删，
   * 云端看到的是「头表更新 + 一堆墓碑」，最终态是空保险箱 + 新主口令。
   * 其它设备下次解锁会因 passphrase_rev 变大而收到「主口令已在其它设备修改」。
   */
  function reset(args = {}) {
    if (!initialized()) throw new Error("保险箱还没有初始化，直接设置主口令即可");
    if (String(args.confirm || "").trim() !== RESET_PHRASE) {
      throw new Error("确认短语不正确：请在输入框里手输「" + RESET_PHRASE + "」");
    }
    const passphrase = assertPassphrase(args.passphrase);
    const head = headerGet(db);
    // 更旧的库（schema < 6）内容表还没迁移过，保留下来也读不出、迁不动，只能清空；
    // 这类库真正可能踩的坑是结构没补齐（见 db.js 的 upgradeStructure），不是保留与否。
    const legacySchema = Number(head.schema_version || 0) < 6;
    // 默认清空（破坏性操作宁可少留东西）；只有显式要保留才快照旧包裹、保留旧内容。
    const keep = args.keepSecrets === true && !legacySchema;
    // 先试一下这串新口令能不能解开现有的钥匙：能解开说明根本没忘，只是要从重建入口改口令。
    // 这种情况下不能换钥匙，否则把本来读得出来的数据变成读不出来——用户会当场炸。
    let reusedDek = null;
    try {
      reusedDek = open(deriveKey(passphrase, head.salt, parseKdf(head.kdf)), head.wrapped_dek, "vault:dek");
    } catch {
      reusedDek = null;
    }
    const ts = now();
    const salt = randomBytes(16);
    const dek = reusedDek || randomBytes(32);
    const kek = deriveKey(passphrase, salt.toString("base64"), KDF_DEFAULT);
    const wrapped = seal(kek, dek, "vault:dek");
    const passphraseRev = Number(head.passphrase_rev || 1) + 1;
    const keeping = keep || Boolean(reusedDek);
    let cleared = 0;
    tx(db, () => {
      if (reusedDek) {
        // 新口令能解开旧钥匙：等于只改口令，内容一行不动，也不该留旧包裹（没有旧钥匙这回事了）。
        legacyClear(db);
      } else if (keep) {
        // 只换钥匙：旧密文一行不动，旧口令包裹快照到本机，留给以后想起旧主口令时恢复。
        legacySet(db, head, ts);
      } else {
        cleared = tombstoneVaultRows(db, ts);
        legacyClear(db);
      }
      headerSet(db, {
        schema_version: SCHEMA_VERSION,
        salt: salt.toString("base64"),
        kdf: JSON.stringify(KDF_DEFAULT),
        wrapped_dek: wrapped,
        passphrase_fp: passphraseFingerprint(passphrase),
        passphrase_rev: passphraseRev,
      });
      deviceSet(db, { last_unlock_at: ts, passphrase_rev_seen: passphraseRev });
    });
    // 内存态跟着换新：重建后立刻处于「已解锁的空保险箱」，不必再输一次新口令。
    state.dek = dek;
    state.lastActivity = ts;
    state.fingerprint = passphraseFingerprint(passphrase);
    state.salt = String(headerGet(db).salt || "");
    state.failures = 0;
    state.lockUntil = 0;
    log(
      reusedDek
        ? "保险箱主口令已更换：新口令能解开原有钥匙，内容全部保留可读，rev " + passphraseRev
        : keeping
          ? "保险箱已重建：保留 " + countSecrets() + " 行旧内容，旧口令包裹留在本机，主口令 rev " + passphraseRev
          : "保险箱已重建：清掉 " + cleared + " 行旧内容，主口令 rev " + passphraseRev,
    );
    return {
      ok: true,
      kept: keeping,
      reused: Boolean(reusedDek),
      cleared,
      passphraseRev,
      passphraseHint: passphraseFingerprint(passphrase),
      cloudSync: true,
      syncNote: SYNC_NOTE,
    };
  }

  /**
   * 供受绑定约束的 plugin 写接口使用：按 (groupId, name) 幂等写入一条凭据。
   * 绑定/授权校验在 action 层完成，这里只负责加密落库。
   */
  /** 往指定集合幂等写一条凭据（全局按 name 去重）；调用方负责先校验归属权限。 */
  function writeSecretToSet(args = {}) {
    const dek = requireUnlocked();
    const name = assertSecretName(args.name);
    const kinds = assertKinds(args.kinds != null ? args.kinds : args.kind || "other");
    const secret = String(args.secret ?? "");
    if (!secret) throw new Error("secret 不能为空");
    const meta = assertMeta(args.meta);
    const setId = String(args.setId || "");
    if (!setId) throw new Error("setId 必填");

    const setRow = db.prepare("SELECT * FROM vault_set WHERE id = ? AND deleted_at IS NULL").get(setId);
    if (!setRow) throw new Error("集合不存在：" + setId);
    const row = db.prepare("SELECT * FROM vault_secret WHERE name = ? AND deleted_at IS NULL").get(name);
    const ts = now();
    if (row) {
      const ciphertext = seal(dek, secret, secretAad(row.id, name));
      db.prepare(
        "UPDATE vault_secret SET meta = ?, ciphertext = ?, updated_at = ?, rev = rev + 1 WHERE id = ?",
      ).run(meta, ciphertext, ts, row.id);
      replaceKinds(db, row.id, kinds, ts);
      sets.linkSecret(setId, row.id);
      return { id: row.id, setId, created: false, updated: true };
    }
    const id = newId("sec");
    const ciphertext = seal(dek, secret, secretAad(id, name));
    db.prepare(
      "INSERT INTO vault_secret(id, name, meta, ciphertext, created_at, updated_at, rev) " +
        "VALUES(?, ?, ?, ?, ?, ?, 1)",
    ).run(id, name, meta, ciphertext, ts, ts);
    attachKinds(db, id, kinds, ts);
    sets.linkSecret(setId, id);
    return { id, setId, created: true, updated: false };
  }

  /** 把集合里的某条凭据摘出来；不再属于任何集合时才软删，避免误删别处还在用的凭据。 */
  function detachSecretFromSet(args = {}) {
    requireUnlocked();
    const setId = String(args.setId || "");
    if (!setId) throw new Error("setId 必填");
    const name = assertSecretName(args.name);
    const row = db.prepare("SELECT * FROM vault_secret WHERE name = ? AND deleted_at IS NULL").get(name);
    if (!row) return { ok: true, removed: false };
    sets.unlinkSecret(setId, row.id);
    if (!sets.setIdsOfSecret(row.id).length) {
      const ts = now();
      db.prepare("UPDATE vault_secret SET deleted_at = ?, updated_at = ?, rev = rev + 1 WHERE id = ?").run(ts, ts, row.id);
      return { ok: true, removed: true, deleted: true };
    }
    return { ok: true, removed: true, deleted: false };
  }

  function exportData() {
    return {
      formatVersion: 1,
      exportedAt: new Date(now()).toISOString(),
      secrets: [],
      groups: [],
      bindings: [],
      note: "保险箱密文与 KDF 参数不进入备份；换机请重新录入凭据。",
    };
  }

  function importData() {
    return { ok: true, imported: 0, skipped: 0, failed: 0, message: "保险箱不导入密文" };
  }

  return {
    status,
    // 集合实例带 DEK 访问器：action 层必须复用这一份，不能另建 createSets（否则拿不到 DEK）。
    sets,
    dek: () => state.dek,
    setup,
    unlock,
    lock,
    listSecrets,
    createSecret,
    updateSecret,
    deleteSecret,
    writeSecretToSet,
    detachSecretFromSet,
    reveal,
    lease,
    repairAad,
    changePassphrase,
    reset,
    exportData,
    importData,
    initialized,
  };
}
