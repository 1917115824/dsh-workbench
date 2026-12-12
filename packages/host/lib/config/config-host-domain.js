import { CONFIG_TABLE } from "./config-center.js";
/** 宿主内置的配置伪域 id：只出现在同步/备份清单里，不是可注册的业务域。 */
export const HOST_CONFIG_DOMAIN_ID = "wb-shell-config";
/** 同步引擎按「域 → 表」收集，宿主把这张表挂在自己名下。 */
export function hostConfigSyncDomain(center) {
    return {
        id: HOST_CONFIG_DOMAIN_ID,
        // 方案表随同步与备份走，性质必须是 persistent（未声明的表一律不进同步）。
        tables: [{ name: CONFIG_TABLE, persistence: "persistent", label: "配置方案" }],
        sync: {
            tables: [
                {
                    name: CONFIG_TABLE,
                    // 远端应用完一行就让该域刷新：否则插件内存里还是旧值，要等重启才对。
                    afterApply: (context) => {
                        const domain = String(context?.row?.domain ?? "").trim();
                        if (domain)
                            center.poke(domain, "scheme");
                    },
                },
            ],
        },
    };
}
/** 备份导出：整表搬（含软删行，墓碑也要跟着走），不导出激活指针。 */
export function hostConfigBackupDomain(db, center) {
    return {
        id: HOST_CONFIG_DOMAIN_ID,
        title: "宿主配置",
        description: "各业务域在宿主登记的配置方案；当前启用哪个方案只存本机，不进备份",
        version: "1",
        category: "auto",
        tables: [{ name: CONFIG_TABLE, persistence: "persistent", label: "配置方案" }],
        sync: { tables: [] },
        exportData: () => {
            const rows = db.prepare("SELECT * FROM " + CONFIG_TABLE + " ORDER BY domain ASC, created_at ASC").all();
            return {
                formatVersion: 1,
                table: CONFIG_TABLE,
                schemes: rows.map((row) => ({
                    id: String(row.id),
                    domain: String(row.domain),
                    name: String(row.name),
                    data: String(row.data),
                    created_at: Number(row.created_at),
                    updated_at: Number(row.updated_at),
                    deleted_at: row.deleted_at === null || row.deleted_at === undefined ? null : Number(row.deleted_at),
                    rev: Number(row.rev ?? 1),
                })),
                note: "只含配置方案本体；当前激活的方案指针存在本机 meta，不随备份迁移。",
            };
        },
        importData: (raw) => {
            let payload = raw;
            if (typeof raw === "string") {
                try {
                    payload = JSON.parse(raw);
                }
                catch {
                    return { ok: false, imported: 0, failed: 0, skipped: 0, message: "备份内容不是合法 JSON" };
                }
            }
            const schemes = Array.isArray(payload?.schemes) ? payload.schemes : [];
            const touched = new Set();
            let imported = 0;
            let skipped = 0;
            const insert = db.prepare("INSERT INTO " + CONFIG_TABLE + " (id,domain,name,data,created_at,updated_at,deleted_at,rev) VALUES (?,?,?,?,?,?,?,?) " +
                "ON CONFLICT(id) DO UPDATE SET domain=excluded.domain, name=excluded.name, data=excluded.data, " +
                "updated_at=excluded.updated_at, deleted_at=excluded.deleted_at, rev=excluded.rev");
            for (const row of schemes) {
                const id = String(row?.id ?? "").trim();
                const domain = String(row?.domain ?? "").trim();
                if (!id || !domain) {
                    skipped += 1;
                    continue;
                }
                try {
                    insert.run(id, domain, String(row.name ?? "本机配置"), typeof row.data === "string" ? row.data : JSON.stringify(row.data ?? {}), Number(row.created_at ?? Date.now()), Number(row.updated_at ?? Date.now()), row.deleted_at == null ? null : Number(row.deleted_at), Number(row.rev ?? 1));
                    imported += 1;
                    touched.add(domain);
                }
                catch {
                    skipped += 1;
                }
            }
            for (const domain of touched)
                center.poke(domain, "scheme");
            return {
                ok: skipped === 0,
                imported,
                failed: 0,
                skipped,
                message: "导入配置方案 " + imported + " 条" + (skipped ? "，跳过 " + skipped + " 条" : ""),
            };
        },
    };
}
/**
 * 旧库升级：把某个域自己维护的 `<short>_config_scheme` 表搬进统一表。
 *
 * 旧插件把「当前方案」写在 meta 的 `configScheme.<short>.active`（落在 wb-shell 或插件域里），
 * 与现在的位置（domain=插件 id, key=configScheme.active）不同，所以迁移时读旧键并按新位置重写，
 * 保证「升级前选中的是哪个方案，升级后还是哪个」。表名按域短名匹配（tasks ↔ task_*），
 * 避免在宿主里硬编码每张旧表名。
 */
export function migrateLegacyForDomain(center, db, domainId) {
    const short = String(domainId).replace(/^wb-addon-/, "");
    const names = new Set([short, short.replace(/s$/, ""), short + "s"]);
    const suffix = "_config_scheme";
    let tables = [];
    try {
        tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%" + suffix + "'").all()
            .map((row) => String(row.name));
    }
    catch {
        return null;
    }
    const table = tables.find((name) => names.has(name.slice(0, -suffix.length)));
    if (!table)
        return null;
    center.migrateLegacy([{ domain: domainId, table, legacyPointer: "configScheme." + short + ".active" }]);
    return table;
}
