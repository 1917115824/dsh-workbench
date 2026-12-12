/**
 * 保险箱数据库：只保存密文与 KDF 参数，不保存口令、DEK 或明文。
 * 0.2.0 起拆表：vault_header（单行、参与同步）+ vault_device（本机）+ 使用记录。
 * 表结构见 docs/specs/46-连接器与凭据保险箱方案.md 7.3。
 */
import { backupDatabase } from "./backup.js";
import { ensureColumns, ensureTable, tableColumns, tableExists as sharedTableExists, hasColumn as sharedHasColumn } from "../../lib/backend/schema.js";
import { VAULT_DDL, VAULT_HEADER_TABLE, VAULT_SCHEMA_TABLES, VAULT_SET_SECRET_TABLE } from "./tables.js";

export { VAULT_DDL, VAULT_SCHEMA_TABLES };

export const VAULT_HEADER = "vault_header";
export const VAULT_DEVICE = "vault_device";
export const VAULT_GROUP = "vault_group";
export const VAULT_SECRET = "vault_secret";
export const VAULT_SET = "vault_set";
export const VAULT_GROUP_SET = "vault_group_set";
export const VAULT_SET_SECRET = "vault_set_secret";
export const VAULT_BINDING = "vault_binding";
export const VAULT_SUBJECT_TYPE = "vault_subject_type";
export const VAULT_SECRET_USAGE = "vault_secret_usage";
export const VAULT_META_LEGACY = "vault_meta_legacy";

/**
 * 0.3.0 起：集合层（set）与两张多对多关联表；schema_version 3。
 * 0.4.0 起：集合加可选 account 列；0.5.0 起该列改为密文；二者都已在 0.6.0 下线。
 * 0.6.0 起：凭据类型改为多值（vault_secret_kind），集合不再区分账号/普通；schema_version 6。
 *           vault_secret 去掉单值 kind 列、vault_set 去掉 account 列，都需要 DEK 在解锁后迁移。
 * 0.7.0 起：只保留主口令一种解锁因子，设备 key 与 A/B/C 模式下线；schema_version 7。
 *           vault_header 增 passphrase_fp（主口令一致性指纹，不含口令与密钥）；
 *           vault_device 去掉 device key 与模式的四列，只留本机空闲超时与解锁时间。
 * 0.8.0 起：集合不再有颜色字段，vault_set.color 下线；schema_version 8。
 *           删列不可逆，启动时的 migrateV8 会先 VACUUM INTO 留一份整库快照再动手。
 * 0.8.1 起：集合与凭据的关联行带一条「本集合备注」（vault_set_secret.note）；schema_version 9。
 *           同一个凭据挂在不同集合下可以写不同备注，备注属明文业务信息，不进 AAD。
 * 0.8.2 起：凭据类型收口为七类，API Key 并入 Token；schema_version 10。
 *           纯数据迁移、不需要 DEK：同一条凭据已有 token 时软删 api_key 行，其余 api_key 行改回 token。
 */
export const SCHEMA_VERSION = 10;

let clock = null;
let last = 0;

export function bindClock(fn) {
  clock = typeof fn === "function" ? fn : null;
}

export function now() {
  if (clock) return clock();
  const t = Date.now();
  last = t > last ? t : last + 1;
  return last;
}

export function newId(prefix = "sec") {
  let tail = "";
  for (let i = 0; i < 10; i += 1) tail += Math.floor(Math.random() * 36).toString(36);
  return prefix + "_" + now().toString(36) + "_" + tail;
}

export function hasColumn(db, table, column) {
  return sharedHasColumn(db, table, column);
}

export function tableExists(db, table) {
  return sharedTableExists(db, table);
}

export function columnNames(db, table) {
  return tableColumns(db, table).map(function (row) {
    return row.name;
  });
}

export function ensureSchema(db) {
  for (const table of VAULT_SCHEMA_TABLES) ensureTable(db, table);
  migrateV1(db);
  migrateV4(db);
  upgradeStructure(db);
  // 结构探测放在所有版本门控迁移之前：schema_version 会跟着云同步被写高，
  // 只要还按版本号决定「要不要补列」，任何一个被同步过的老库都会永久缺列。
  probeStructure(db);
  migrateV7(db);
  migrateV8(db);
  migrateV9(db);
  migrateV10(db);
}

/**
 * 结构探测：不看 schema_version，只按「PRAGMA 里现在缺什么」补齐。
 *
 * 背景：vault_header 是同步表，新设备的整行 LWW 覆盖会把老库的 schema_version 直接写成最新，
 * 而 migrateV7–V10 全是版本门控——版本一旦被写高，补列的那一步就永远不会再跑，运行期报
 * "table vault_set_secret has no column named note"。所以结构类改动必须幂等、可重入、
 * 与版本号无关地每次启动都检查一遍。
 *
 * 已覆盖：
 * - vault_set_secret.note（0.8.1 引入；只加列，老行默认空字符串）；
 * - vault_header.passphrase_fp 与 vault_device 重排在 upgradeStructure 里，此处不重复。
 */
export function probeStructure(db) {
  if (!tableExists(db, "vault_set_secret")) return false;
  const result = ensureColumns(db, "vault_set_secret", VAULT_SET_SECRET_TABLE.columns);
  return result.added.indexOf("note") >= 0;
}

/**
 * 纯结构升级：与 schema_version 无关，任何老库、任何一次启动都要先补齐。
 *
 * 为什么单独抽出来：migrateV7 只管「已经到 6」的库，更旧的库（5 及以下）要等解锁时的数据迁移
 * 才补表结构。可「忘记主口令重建」恰恰发生在锁定状态、且用户可能就是在一台没解锁过的老机器上——
 * 那时 headerSet 会写 passphrase_fp，而列还不存在，于是报 "vault_header has no column passphrase_fp"。
 * 结构类改动不需要 DEK，没有理由推迟到解锁。
 */
export function upgradeStructure(db) {
  if (!tableExists(db, "vault_header")) return;
  if (!hasColumn(db, "vault_header", "passphrase_fp")) {
    ensureColumns(db, "vault_header", VAULT_HEADER_TABLE.columns);
  }
  repairSecretKindColumn(db);
  if (!tableExists(db, "vault_device")) return;
  const cols = columnNames(db, "vault_device");
  const stale = ["device_key", "device_key_hash", "unlock_mode", "auto_unlock", "reveal_policy"].some((c) => cols.includes(c));
  if (!stale && cols.includes("passphrase_rev_seen")) return;
  tx(db, () => {
    db.exec(
      "CREATE TABLE vault_device_next (" +
        "id TEXT PRIMARY KEY," +
        "idle_timeout_sec INTEGER NOT NULL DEFAULT 900," +
        "last_unlock_at INTEGER," +
        "passphrase_rev_seen INTEGER NOT NULL DEFAULT 0," +
        "created_at INTEGER NOT NULL," +
        "updated_at INTEGER NOT NULL," +
        "rev INTEGER NOT NULL DEFAULT 1" +
        ")",
    );
    db.exec(
      "INSERT INTO vault_device_next(id, idle_timeout_sec, last_unlock_at, passphrase_rev_seen, created_at, updated_at, rev) " +
        "SELECT id, idle_timeout_sec, last_unlock_at, " +
        (cols.includes("passphrase_rev_seen") ? "passphrase_rev_seen" : "0") +
        ", created_at, updated_at, rev FROM vault_device",
    );
    db.exec("DROP TABLE vault_device");
    db.exec("ALTER TABLE vault_device_next RENAME TO vault_device");
  });
}

/**
 * 去掉 vault_secret 上遗留的 kind 列（0.6.0 之前的表结构是多出来的 NOT NULL 列）。
 *
 * 为什么单独修：5 → 6 的迁移本该把 kind 拆进 vault_secret_kind 并删列，但它按 schema_version
 * 判断，版本号一旦已是 7（例如被云端同步写回、或迁移中途被打断），这一步就永远不会再跑。
 * 于是云端新格式的行（payload 没有 kind）拉下来必然撞 `NOT NULL constraint failed`，
 * 逐行进死信、整表却仍判 ok —— 界面就成了「同步成功、没有差异」而列表空白。
 *
 * 安全前提：类型必须已经落在 vault_secret_kind 里。只要有一条存活凭据没有类型行，就说明
 * 真的还没迁移过，留给解锁后的 migrateToV6 按 kind 回填，这里不动。
 */
export function repairSecretKindColumn(db) {
  if (!tableExists(db, "vault_secret") || !hasColumn(db, "vault_secret", "kind")) return;
  if (!tableExists(db, "vault_secret_kind")) return;
  const live = db.prepare("SELECT COUNT(*) AS n FROM vault_secret WHERE deleted_at IS NULL").get();
  if (Number(live && live.n) > 0) {
    const untyped = db
      .prepare(
        "SELECT COUNT(*) AS n FROM vault_secret s WHERE s.deleted_at IS NULL " +
          "AND NOT EXISTS (SELECT 1 FROM vault_secret_kind k WHERE k.secret_id = s.id AND k.deleted_at IS NULL)",
      )
      .get();
    if (Number(untyped && untyped.n) > 0) return;
  }
  tx(db, () => {
    // 旧表上的索引跟着表一起消失，重建后按当前 DDL 补回唯一索引。
    db.exec("DROP INDEX IF EXISTS idx_vault_secret_kind");
    db.exec("DROP INDEX IF EXISTS uk_vault_secret_name");
    db.exec(
      "CREATE TABLE vault_secret_next (" +
        "id TEXT PRIMARY KEY," +
        "name TEXT NOT NULL," +
        "meta TEXT NOT NULL DEFAULT '{}'," +
        "ciphertext TEXT NOT NULL," +
        "created_at INTEGER NOT NULL," +
        "updated_at INTEGER NOT NULL," +
        "deleted_at INTEGER," +
        "rev INTEGER NOT NULL DEFAULT 1" +
        ")",
    );
    db.exec(
      "INSERT INTO vault_secret_next(id, name, meta, ciphertext, created_at, updated_at, deleted_at, rev) " +
        "SELECT id, name, meta, ciphertext, created_at, updated_at, deleted_at, rev FROM vault_secret",
    );
    db.exec("DROP TABLE vault_secret");
    db.exec("ALTER TABLE vault_secret_next RENAME TO vault_secret");
    db.exec("CREATE UNIQUE INDEX IF NOT EXISTS uk_vault_secret_name ON vault_secret(name) WHERE deleted_at IS NULL");
  });
}

/**
 * 0.6.x → 0.7.0：主口令成为唯一解锁因子（纯结构升级，不需要 DEK）。
 * - vault_header 补 passphrase_fp；旧库解一次锁后由 unlock 回填。
 * - vault_device 只剩本机空闲超时与解锁时间：设备 key、unlock_mode、auto_unlock、
 *   reveal_policy 四列重建表时丢弃；device key 密文随之消失，不影响已同步的密文。
 * 只处理已经到 6 的库；更旧的库先走解锁时的数据迁移，由 runMigration 末尾再补这一步。
 */
export function migrateV7(db) {
  const head = headerGet(db);
  if (!head) return;
  const version = Number(head.schema_version || 0);
  if (version < 6 || version >= 7) return;
  tx(db, () => {
    upgradeStructure(db);
    headerSet(db, { schema_version: 7 });
  });
}

/**
 * 0.7.x → 0.8.0：删掉 vault_set.color（纯结构升级，不需要 DEK）。
 *
 * 集合颜色从没被做进任何界面约定，站点插槽读的是 vault_group.color（另一张表，保留），
 * 所以这一列只剩「弹窗里填一个颜色值、列表里画一个色点」两处自用，下线不影响别的插件。
 *
 * 删列不可逆，因此：
 * 1) 先 VACUUM INTO 留一份整库快照，快照失败就整次放弃、版本停在 7，下次启动重试；
 * 2) 优先 ALTER TABLE ... DROP COLUMN（老库若有残留索引会拒绝，SQLite 会报错），
 *    不支持或失败时退到「重建表 + 整行搬迁」；
 * 3) 只有列真的没了才写 schema_version=8；中途失败不写版本号，下次启动还会重来。
 */
export function migrateV8(db) {
  const head = headerGet(db);
  if (!head) return { migrated: false };
  const version = Number(head.schema_version || 0);
  // 是否动手只看形状：列还在就删（哪怕版本号已被同步写高），列不在就只补版本号。
  if (!tableExists(db, "vault_set") || !hasColumn(db, "vault_set", "color")) {
    if (version < 8) headerSet(db, { schema_version: 8 });
    return { migrated: version < 8, backup: null };
  }

  const backup = backupDatabase(db, { suffix: "pre-vault-schema8" });
  try {
    db.exec("ALTER TABLE vault_set DROP COLUMN color");
  } catch {
    rebuildSetWithoutColor(db);
  }
  if (hasColumn(db, "vault_set", "color")) throw new Error("vault_set.color 删除失败，已保留快照：" + backup);
  if (version < 8) headerSet(db, { schema_version: 8 });
  return { migrated: true, backup };
}

/**
 * 9：关联行加「本集合备注」。
 *
 * 只加列不删列，老行默认空字符串，不需要解锁（备注是明文业务信息）。
 * 仍按 schema_version 分段执行：老库可能连表都没有（更早的版本），那时等建表语句带上新列即可。
 */
export function migrateV9(db) {
  const head = headerGet(db);
  if (!head) return { migrated: false };
  const version = Number(head.schema_version || 0);
  // 结构部分交给 probeStructure，这里不再按版本号补列：被同步写高版本号的老库同样要能补上。
  const added = probeStructure(db);
  if (version < 9) headerSet(db, { schema_version: 9 });
  return { migrated: added || version < 9 };
}

/**
 * 9 → 10：API Key 并入 Token（七类类型）。
 *
 * 两步都在同一个事务里，失败整体回滚、版本停在 9，下次启动重试：
 * 1) 已经有 token 类型的凭据，它的 api_key 行先软删——否则第 2 步 UPDATE 会撞
 *    uk_vault_secret_kind(secret_id, kind) 唯一索引；
 * 2) 剩下的 api_key 行改成 token，保留 rev 自增让同步收敛。
 * 类型表是明文表，这一步不需要主口令，启动时就能跑完。
 */
export function migrateV10(db) {
  const head = headerGet(db);
  if (!head) return { migrated: false };
  const version = Number(head.schema_version || 0);
  if (version < 9 || version >= 10) return { migrated: false };
  if (!tableExists(db, "vault_secret_kind")) {
    headerSet(db, { schema_version: 10 });
    return { migrated: true };
  }
  const ts = now();
  tx(db, () => {
    db.prepare(
      "UPDATE vault_secret_kind SET deleted_at = ?, updated_at = ?, rev = rev + 1 " +
        "WHERE kind = 'api_key' AND deleted_at IS NULL AND secret_id IN (" +
        "SELECT secret_id FROM vault_secret_kind WHERE kind = 'token' AND deleted_at IS NULL)",
    ).run(ts, ts);
    db.prepare(
      "UPDATE vault_secret_kind SET kind = 'token', updated_at = ?, rev = rev + 1 " +
        "WHERE kind = 'api_key' AND deleted_at IS NULL",
    ).run(ts);
    headerSet(db, { schema_version: 10 });
  });
  return { migrated: true };
}

/** DROP COLUMN 不可用时的退路：建新表、整行搬过去、改名、重建唯一索引。 */
function rebuildSetWithoutColor(db) {
  tx(db, () => {
    db.exec("DROP INDEX IF EXISTS uk_vault_set_name");
    db.exec(
      "CREATE TABLE vault_set_next (" +
        "id TEXT PRIMARY KEY," +
        "name TEXT NOT NULL," +
        "description TEXT NOT NULL DEFAULT ''," +
        "created_at INTEGER NOT NULL," +
        "updated_at INTEGER NOT NULL," +
        "deleted_at INTEGER," +
        "rev INTEGER NOT NULL DEFAULT 1" +
        ");",
    );
    db.exec(
      "INSERT INTO vault_set_next(id, name, description, created_at, updated_at, deleted_at, rev) " +
        "SELECT id, name, description, created_at, updated_at, deleted_at, rev FROM vault_set;",
    );
    db.exec("DROP TABLE vault_set");
    db.exec("ALTER TABLE vault_set_next RENAME TO vault_set");
    db.exec("CREATE UNIQUE INDEX IF NOT EXISTS uk_vault_set_name ON vault_set(name) WHERE deleted_at IS NULL;");
  });
}

/**
 * 0.3.x → 0.4.0：给 vault_set 补 account 列（纯结构升级，不需要 DEK）。
 * 只把已经到 3 的库升到 4；schema_version=2 的旧库仍由解锁后的 migrateToV3 整批迁移，
 * 否则会跳过 0.3.0 的数据搬家，只剩空壳结构。
 * 4 → 5 需要 DEK 才能把明文账号加密，因此不在启动时升版本，交给解锁后的账号迁移。
 */
export function migrateV4(db) {
  const head = headerGet(db);
  if (!head) return;
  const version = Number(head.schema_version || 0);
  if (version < 3 || version >= 4) return;
  // 0.4 当年在这里补 vault_set.account；该列在 0.6.0 已彻底下线（账号改成 kind=account 的凭据），
  // 现在再补一次只会给当前表结构留一个没人读的僵尸列，所以只补版本号、不再加列。
  headerSet(db, { schema_version: 4 });
}

/**
 * 0.1.0 → 0.2.0：vault_meta(KV) 拆成单行 vault_header + 本机 vault_device，
 * last_used_at 搬到 vault_secret_usage。幂等；不改密文本体，解锁前也能跑。
 */
export function migrateV1(db) {
  if (!tableExists(db, "vault_meta")) return;
  if (headerGet(db)) return;
  const rows = db.prepare("SELECT key, value FROM vault_meta").all();
  if (!rows.length) return;
  const meta = {};
  for (const row of rows) meta[row.key] = String(row.value);
  if (!meta.schema_version || !meta.salt || !meta.wrapped_dek) return;

  tx(db, () => {
    ensureGroupColumn(db);
    const ts = Number(meta.created_at) || now();
    db.prepare(
      "INSERT INTO vault_header(id, schema_version, salt, kdf, wrapped_dek, passphrase_rev, created_at, updated_at, rev) " +
        "VALUES(1, 2, ?, ?, ?, 1, ?, ?, 1)",
    ).run(meta.salt, meta.kdf || "{}", meta.wrapped_dek, ts, now());
    // 0.7.0 起设备行只保留本机解锁时间与空闲超时；旧 meta 里的 device key 与模式字段直接丢弃。
    db.prepare(
      "INSERT INTO vault_device(id, idle_timeout_sec, last_unlock_at, passphrase_rev_seen, created_at, updated_at, rev) " +
        "VALUES('local', ?, ?, 1, ?, ?, 1)",
    ).run(Number(meta.idle_timeout_sec) || 900, Number(meta.last_unlock_at) || null, ts, now());
    db.exec(
      "INSERT INTO vault_secret_usage(secret_id, last_used_at) " +
        "SELECT id, last_used_at FROM vault_secret WHERE last_used_at IS NOT NULL",
    );
    db.exec("ALTER TABLE vault_meta RENAME TO " + VAULT_META_LEGACY);
  });
}

function ensureGroupColumn(db) {
  if (!tableExists(db, "vault_secret")) return;
  if (!columnNames(db, "vault_secret").includes("group_id")) {
    db.exec("ALTER TABLE vault_secret ADD COLUMN group_id TEXT");
  }
}

export function headerGet(db) {
  return db.prepare("SELECT * FROM vault_header WHERE id = 1").get() || null;
}

export function headerSet(db, patch = {}) {
  // 兜底：老库可能还没补 passphrase_fp（例如从更旧版本直接走重建），写入前先保证列存在。
  if (tableExists(db, "vault_header") && !hasColumn(db, "vault_header", "passphrase_fp")) {
    ensureColumns(db, "vault_header", VAULT_HEADER_TABLE.columns);
  }
  const cur = headerGet(db) || {};
  const next = {
    schema_version: patch.schema_version ?? cur.schema_version ?? SCHEMA_VERSION,
    salt: patch.salt ?? cur.salt,
    kdf: patch.kdf ?? cur.kdf,
    wrapped_dek: patch.wrapped_dek ?? cur.wrapped_dek,
    passphrase_fp: patch.passphrase_fp ?? cur.passphrase_fp ?? "",
    passphrase_rev: patch.passphrase_rev ?? cur.passphrase_rev ?? 1,
    created_at: cur.created_at ?? patch.created_at ?? now(),
    updated_at: now(),
    rev: Number(cur.rev || 0) + 1,
  };
  db.prepare(
    "INSERT INTO vault_header(id, schema_version, salt, kdf, wrapped_dek, passphrase_fp, passphrase_rev, created_at, updated_at, rev) " +
      "VALUES(1, ?, ?, ?, ?, ?, ?, ?, ?, ?) " +
      "ON CONFLICT(id) DO UPDATE SET schema_version = excluded.schema_version, salt = excluded.salt, " +
      "kdf = excluded.kdf, wrapped_dek = excluded.wrapped_dek, passphrase_fp = excluded.passphrase_fp, " +
      "passphrase_rev = excluded.passphrase_rev, updated_at = excluded.updated_at, rev = excluded.rev",
  ).run(
    next.schema_version,
    next.salt,
    next.kdf,
    next.wrapped_dek,
    next.passphrase_fp,
    next.passphrase_rev,
    next.created_at,
    next.updated_at,
    next.rev,
  );
  return next;
}

/** 重建时保留下来的旧口令包裹（只留本机）；没有重建过就是 null。 */
export function legacyGet(db) {
  return db.prepare("SELECT * FROM vault_header_legacy WHERE id = 1").get() || null;
}

/** 把当前 header 的包裹快照进本机：只保留最近一次，重复重建会覆盖。 */
export function legacySet(db, head, ts = now()) {
  db.prepare(
    "INSERT INTO vault_header_legacy(id, salt, kdf, wrapped_dek, passphrase_fp, passphrase_rev, created_at, updated_at, rev) " +
      "VALUES(1, ?, ?, ?, ?, ?, ?, ?, 1) " +
      "ON CONFLICT(id) DO UPDATE SET salt = excluded.salt, kdf = excluded.kdf, wrapped_dek = excluded.wrapped_dek, " +
      "passphrase_fp = excluded.passphrase_fp, passphrase_rev = excluded.passphrase_rev, updated_at = excluded.updated_at, " +
      "rev = vault_header_legacy.rev + 1",
  ).run(
    String(head.salt || ""),
    String(head.kdf || "{}"),
    String(head.wrapped_dek || ""),
    String(head.passphrase_fp || ""),
    Number(head.passphrase_rev || 1),
    Number(head.created_at || ts),
    ts,
  );
}

export function legacyClear(db) {
  db.prepare("DELETE FROM vault_header_legacy").run();
}

export function deviceGet(db) {
  return db.prepare("SELECT * FROM vault_device WHERE id = 'local'").get() || null;
}

export function deviceSet(db, patch = {}) {
  const cur = deviceGet(db) || {};
  const next = {
    idle_timeout_sec: patch.idle_timeout_sec ?? cur.idle_timeout_sec ?? 900,
    last_unlock_at: patch.last_unlock_at !== undefined ? patch.last_unlock_at : cur.last_unlock_at ?? null,
    passphrase_rev_seen: patch.passphrase_rev_seen ?? cur.passphrase_rev_seen ?? 0,
    created_at: cur.created_at ?? patch.created_at ?? now(),
    updated_at: now(),
    rev: Number(cur.rev || 0) + 1,
  };
  db.prepare(
    "INSERT INTO vault_device(id, idle_timeout_sec, last_unlock_at, passphrase_rev_seen, created_at, updated_at, rev) " +
      "VALUES('local', ?, ?, ?, ?, ?, ?) " +
      "ON CONFLICT(id) DO UPDATE SET idle_timeout_sec = excluded.idle_timeout_sec, " +
      "last_unlock_at = excluded.last_unlock_at, passphrase_rev_seen = excluded.passphrase_rev_seen, " +
      "updated_at = excluded.updated_at, rev = excluded.rev",
  ).run(
    next.idle_timeout_sec,
    next.last_unlock_at,
    next.passphrase_rev_seen,
    next.created_at,
    next.updated_at,
    next.rev,
  );
  return next;
}

/**
 * 重建保险箱时要清掉的表清单：只列「凭据内容与归属」，一处写死。
 *
 * 为什么不是 DELETE：宿主同步是「状态对账」——本机没有的行会被当成「云端新增」拉回来，
 * vault_header 的同步策略更是 row/lww（幂等单行，根本没有墓碑语义）。所以清库必须写成
 * 软删（deleted_at + 更新的 updated_at），同步才会把删除推上去而不是把旧行拉回来。
 * 头表与 vault_subject_type 不在清单里：前者靠换新主口令重写同一行，后者是各插件注册的
 * 类型目录，不属于用户数据，且没有 deleted_at 列。
 */
export const VAULT_RESET_TABLES = [
  "vault_secret",
  "vault_secret_kind",
  "vault_group",
  "vault_set",
  "vault_group_set",
  "vault_set_secret",
  "vault_binding",
];

/** 软删所有凭据内容，返回被标记的行数；vault_secret_usage 只留本机，直接清行。 */
export function tombstoneVaultRows(db, ts = now()) {
  let cleared = 0;
  for (const table of VAULT_RESET_TABLES) {
    const info = db
      .prepare("UPDATE " + table + " SET deleted_at = ?, updated_at = ? WHERE deleted_at IS NULL")
      .run(ts, ts);
    cleared += Number(info && info.changes ? info.changes : 0);
  }
  db.prepare("DELETE FROM vault_secret_usage").run();
  return cleared;
}

export function touchUsage(db, secretId) {
  db.prepare(
    "INSERT INTO vault_secret_usage(secret_id, last_used_at) VALUES(?, ?) " +
      "ON CONFLICT(secret_id) DO UPDATE SET last_used_at = excluded.last_used_at",
  ).run(String(secretId), now());
}

export function usageMap(db) {
  const out = {};
  for (const row of db.prepare("SELECT secret_id, last_used_at FROM vault_secret_usage").all()) {
    out[row.secret_id] = row.last_used_at;
  }
  return out;
}

export function tx(db, fn) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const value = fn();
    db.exec("COMMIT");
    return value;
  } catch (error) {
    try {
      db.exec("ROLLBACK");
    } catch {
      /* ignore */
    }
    throw error;
  }
}

export function secretRow(row, usage = {}) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    kinds: Array.isArray(row.kinds) ? row.kinds : [],
    meta: row.meta || "{}",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    lastUsedAt: usage[row.id] || null,
    rev: row.rev,
  };
}

export function setRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    description: row.description || "",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    rev: row.rev,
  };
}

export function groupSetRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    groupId: row.group_id,
    setId: row.set_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    rev: row.rev,
  };
}

export function setSecretRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    setId: row.set_id,
    secretId: row.secret_id,
    note: String(row.note || ""),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    rev: row.rev,
  };
}

export function groupRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    description: row.description || "",
    color: row.color || null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    rev: row.rev,
  };
}

export function bindingRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    subjectType: row.subject_type,
    subjectId: row.subject_id,
    groupId: row.group_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    rev: row.rev,
  };
}
