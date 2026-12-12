/** 宿主内置的角色伪域 id：只出现在同步/备份清单里，不是可注册的业务域。 */
export const ROLES_DOMAIN_ID = "wb-shell-roles";
/** 同步载体：镜像表负责时间戳与墓碑，业务表 user_role 不参与行同步。 */
export const ROLES_SYNC_TABLE = "user_role_sync";
/** 备份载体：用户装在包里的就是角色清单本身。 */
export const ROLES_BACKUP_TABLE = "user_role";
/** 备份 payload 里承载角色行的键（声明里的 backupKey）。 */
export const ROLES_BACKUP_KEY = "roles";
const DDL = `
CREATE TABLE IF NOT EXISTS ${ROLES_SYNC_TABLE} (
  id TEXT PRIMARY KEY,
  version TEXT NOT NULL,
  definition TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER,
  rev INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_user_role_sync_updated ON ${ROLES_SYNC_TABLE}(updated_at);
`;
/** 建镜像表；幂等，宿主每次启动都调一次。 */
export function ensureRolesSyncTable(db) {
    db.exec(DDL);
}
/**
 * 升级兜底：把 user_role 里还没进镜像的行补上，时间统一取本次启动时刻。
 * 只补缺行，不覆盖已有镜像，避免重启把同步时间戳刷成新值、把旧云端副本顶掉。
 */
export function seedRolesSync(db, now) {
    const at = now();
    const result = db
        .prepare(`INSERT INTO ${ROLES_SYNC_TABLE} (id, version, definition, updated_at, deleted_at, rev)
       SELECT id, version, definition, ?, NULL, 1 FROM ${ROLES_BACKUP_TABLE}
       WHERE id NOT IN (SELECT id FROM ${ROLES_SYNC_TABLE})`)
        .run(at);
    return Number(result.changes ?? 0);
}
/** 本机增删改 user_role 之后调用：把同一行镜像进同步载体并推进时间戳。 */
export function mirrorRole(db, input) {
    const id = String(input.id || "").trim();
    if (!id)
        return;
    if (input.deleted) {
        const existing = db.prepare(`SELECT id FROM ${ROLES_SYNC_TABLE} WHERE id=?`).get(id);
        // 没镜像过的角色在本机删掉也就没有「其他设备还留着」的问题，不必凭空造墓碑。
        if (!existing)
            return;
        db.prepare(`UPDATE ${ROLES_SYNC_TABLE} SET deleted_at=?, updated_at=?, rev=rev+1 WHERE id=?`).run(input.at, input.at, id);
        return;
    }
    const version = String(input.version ?? "");
    const definition = String(input.definition ?? "");
    if (!version || !definition)
        return;
    db.prepare(`INSERT INTO ${ROLES_SYNC_TABLE} (id, version, definition, updated_at, deleted_at, rev)
     VALUES (?,?,?,?,NULL,1)
     ON CONFLICT(id) DO UPDATE SET version=excluded.version, definition=excluded.definition,
       updated_at=excluded.updated_at, deleted_at=NULL, rev=rev+1`).run(id, version, definition, input.at);
}
/** 远端镜像行落地后回写业务表：墓碑删行，其余按 id upsert。 */
export function applyRoleFromSync(db, row) {
    const id = String(row?.id ?? "").trim();
    if (!id)
        return;
    if (row.deleted_at !== null && row.deleted_at !== undefined) {
        db.prepare(`DELETE FROM ${ROLES_BACKUP_TABLE} WHERE id=?`).run(id);
        return;
    }
    const version = String(row.version ?? "");
    const definition = String(row.definition ?? "");
    if (!version || !definition)
        return;
    db.prepare(`INSERT INTO ${ROLES_BACKUP_TABLE} (id, version, definition) VALUES (?,?,?)
     ON CONFLICT(id) DO UPDATE SET version=excluded.version, definition=excluded.definition`).run(id, version, definition);
}
/** 同步侧：只挂镜像表；业务表 user_role 没有时间戳，不进行同步。 */
export function rolesSyncDomain(db) {
    return {
        id: ROLES_DOMAIN_ID,
        tables: [{ name: ROLES_SYNC_TABLE, persistence: "persistent", label: "用户角色同步镜像" }],
        sync: {
            tables: [
                {
                    name: ROLES_SYNC_TABLE,
                    afterApply: (context) => applyRoleFromSync(db, context?.row ?? {}),
                },
            ],
        },
    };
}
/** 备份侧：导出角色清单（带镜像时间戳），导入按策略落库并同步镜像。 */
export function rolesBackupDomain(db, now) {
    return {
        id: ROLES_DOMAIN_ID,
        title: "用户角色",
        description: "用户自定义角色目录：角色正文与动作随云同步与备份；会话里选中的角色仍只在本机",
        version: "1",
        category: "auto",
        tables: [{ name: ROLES_BACKUP_TABLE, persistence: "persistent", backupKey: ROLES_BACKUP_KEY, label: "用户角色" }],
        sync: { tables: [] },
        exportData: () => {
            const rows = db
                .prepare(`SELECT r.id AS id, r.version AS version, r.definition AS definition,
             COALESCE(s.updated_at, 0) AS updated_at, s.deleted_at AS deleted_at
           FROM ${ROLES_BACKUP_TABLE} r LEFT JOIN ${ROLES_SYNC_TABLE} s ON s.id = r.id
           ORDER BY r.rowid ASC`)
                .all();
            return {
                formatVersion: 1,
                roles: rows.map((row) => ({
                    id: String(row.id),
                    version: String(row.version),
                    definition: String(row.definition),
                    updated_at: Number(row.updated_at) || 0,
                    deleted_at: row.deleted_at === null || row.deleted_at === undefined ? null : Number(row.deleted_at),
                })),
                note: "只含用户自定义角色；会话里选中的角色与会话绑定只在本机，不随备份迁移。",
            };
        },
        importData: (raw, _ctx, opts) => {
            let payload = raw;
            if (typeof raw === "string") {
                try {
                    payload = JSON.parse(raw);
                }
                catch {
                    return { ok: false, imported: 0, failed: 0, skipped: 0, message: "备份内容不是合法 JSON" };
                }
            }
            const policy = String(opts?.policy ?? "newest");
            const roles = Array.isArray(payload?.roles) ? payload.roles : [];
            let imported = 0;
            let skipped = 0;
            let failed = 0;
            const selectLocal = db.prepare(`SELECT updated_at FROM ${ROLES_SYNC_TABLE} WHERE id=?`);
            const upsert = db.prepare(`INSERT INTO ${ROLES_BACKUP_TABLE} (id, version, definition) VALUES (?,?,?)
         ON CONFLICT(id) DO UPDATE SET version=excluded.version, definition=excluded.definition`);
            const upsertMirror = db.prepare(`INSERT INTO ${ROLES_SYNC_TABLE} (id, version, definition, updated_at, deleted_at, rev)
         VALUES (?,?,?,?,NULL,1)
         ON CONFLICT(id) DO UPDATE SET version=excluded.version, definition=excluded.definition,
           updated_at=excluded.updated_at, deleted_at=NULL, rev=rev+1`);
            for (const row of roles) {
                const id = String(row?.id ?? "").trim();
                const version = String(row?.version ?? "");
                const definition = String(row?.definition ?? "");
                if (!id || !version || !definition) {
                    failed += 1;
                    continue;
                }
                try {
                    const local = selectLocal.get(id);
                    if (policy === "skip" && local) {
                        skipped += 1;
                        continue;
                    }
                    if (policy === "newest" && local) {
                        const localTs = Number(local.updated_at) || 0;
                        const remoteTs = Number(row.updated_at) || 0;
                        // 本机这份不旧于备份就不动它：版本号是随机 UUID，只有时间戳能判断先后。
                        if (localTs >= remoteTs) {
                            skipped += 1;
                            continue;
                        }
                    }
                    const at = Math.max(Number(row.updated_at) || 0, now());
                    upsert.run(id, version, definition);
                    upsertMirror.run(id, version, definition, at);
                    imported += 1;
                }
                catch {
                    failed += 1;
                }
            }
            return {
                ok: failed === 0,
                imported,
                failed,
                skipped,
                message: "导入用户角色 " + imported + " 条" + (skipped ? "，保留本机较新版本 " + skipped + " 条" : "") + (failed ? "，失败 " + failed + " 条" : ""),
            };
        },
    };
}
