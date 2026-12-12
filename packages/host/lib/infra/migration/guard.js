/**
 * 迁移守卫：把单个业务域的 setup（结构迁移）放进一个事务里跑，失败整域回滚，
 * 破坏性步骤（删列 / 重建表 / 改表名）之前自动留一份整库快照。
 *
 * 几个必须守住的前提：
 * - node:sqlite 的 DatabaseSync 是同步单连接。BEGIN IMMEDIATE 只包「一个域」，
 *   绝不跨域：一个域回滚时其它域已经落盘的结构不受影响，失败也不会阻断后面的域启动。
 * - 事务内不能执行 VACUUM。保险箱的 migrateV8 会在删列前自己 `VACUUM INTO` 留快照，
 *   因此这里把「事务内的 VACUUM INTO」改写成 serialize() 写同一个文件：快照内容等价
 *   （都是事务当前已写入的状态），老库的迁移路径不用改一行。
 * - 快照命名带域与阶段：workbench.db.bak-<YYYYMMDD-HHmmss>-pre-<域短名>-<阶段>.db，
 *   清理只认这个前缀，绝不碰用户手工建的备份。
 */
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const DESTRUCTIVE_RULES = [
    { kind: "drop-column", test: /\bALTER\s+TABLE\s+[^\s]+\s+DROP\s+COLUMN\b/i },
    { kind: "rename-table", test: /\bALTER\s+TABLE\s+[^\s]+\s+RENAME\s+TO\b/i },
    { kind: "drop-table", test: /\bDROP\s+TABLE\b/i },
];
const VACUUM_INTO_RE = /^\s*VACUUM\s+INTO\s+'((?:[^']|'')*)'\s*;?\s*$/i;
const DROP_TABLE_NAME_RE = /\bDROP\s+TABLE\s+(?:IF\s+EXISTS\s+)?["`[]?([\w.-]+)/i;
const DROP_COLUMN_RE = /\bALTER\s+TABLE\s+["`[]?([\w.-]+)["`\]]?\s+DROP\s+COLUMN\s+["`[]?([\w]+)/i;
/** 本地时间戳 `20261206-120900`，与保险箱备份的文件名保持一致。 */
export function stampOf(ts) {
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, "0");
    return (d.getFullYear() +
        pad(d.getMonth() + 1) +
        pad(d.getDate()) +
        "-" +
        pad(d.getHours()) +
        pad(d.getMinutes()) +
        pad(d.getSeconds()));
}
/** 去掉 `wb-addon-` 前缀，快照文件名里只留短名，够辨识又不啰嗦。 */
export function shortDomain(domain) {
    return String(domain).replace(/^wb-addon-/, "");
}
/** 事务内不能 VACUUM 时，用 serialize() 写同一个目标文件。 */
function writeSerialized(db, path) {
    const serialize = db.serialize;
    if (typeof serialize !== "function") {
        throw new Error("当前 SQLite 驱动不支持 serialize()，无法在迁移事务内写快照");
    }
    writeFileSync(path, serialize.call(db));
}
/** 只看语句本身：这条语句会不会造成不可逆的结构破坏。 */
export function destructiveKind(sql) {
    const text = String(sql ?? "");
    if (!text)
        return null;
    for (const rule of DESTRUCTIVE_RULES)
        if (rule.test.test(text))
            return rule.kind;
    return null;
}
export function createMigrationGuard(options) {
    const { db, dir } = options;
    const now = options.now ?? (() => Date.now());
    const log = options.log ?? (() => { });
    const keep = Math.max(1, Math.min(20, Number(process.env.WB_MIGRATION_BACKUP_KEEP ?? options.keep ?? 3) || 3));
    const records = new Map();
    /** 正在跑的迁移：域 -> 本次运行的阶段与已写的快照 */
    const active = new Map();
    let savepointSeq = 0;
    function isInTransaction() {
        try {
            return Boolean(db.isTransaction);
        }
        catch {
            return false;
        }
    }
    function tableExists(name) {
        try {
            return Boolean(db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").get(name));
        }
        catch {
            return true;
        }
    }
    function columnExists(table, column) {
        try {
            const rows = db.prepare('PRAGMA table_info("' + table.replace(/"/g, '""') + '")').all();
            return rows.some((row) => String(row.name) === column);
        }
        catch {
            return true;
        }
    }
    /**
     * 已经存在的老结构才需要快照；`DROP TABLE IF EXISTS 不存在的表`、
     * `DROP COLUMN` 一个已经没了的列，这类空操作不能白白产生备份。
     */
    function isNoop(sql, kind) {
        if (kind === "drop-table") {
            const name = DROP_TABLE_NAME_RE.exec(sql)?.[1];
            return Boolean(name && !tableExists(name));
        }
        if (kind === "drop-column") {
            const hit = DROP_COLUMN_RE.exec(sql);
            return Boolean(hit && !columnExists(hit[1], hit[2]));
        }
        return false;
    }
    function backupName(domain, phase, at) {
        return "workbench.db.bak-" + stampOf(at) + "-pre-" + shortDomain(domain) + "-" + phase + ".db";
    }
    function patternOf(domain) {
        const short = shortDomain(domain).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        // 只认本工具写的名字（末尾 .db + 固定 -pre-<域>-<阶段> 形状），手工备份不在此列。
        return new RegExp("^workbench\\.db\\.bak-\\d{8}-\\d{6}-pre-" + short + "-[a-z0-9_-]+\\.db$");
    }
    /** 快照保留：按修改时间留最新 keep 份；只删匹配本域命名的文件。 */
    function prune(domain) {
        let names;
        try {
            names = readdirSync(dir);
        }
        catch {
            return;
        }
        const pattern = patternOf(domain);
        const mine = names
            .filter((name) => pattern.test(name))
            .map((name) => {
            const path = join(dir, name);
            let mtime = 0;
            try {
                mtime = statSync(path).mtimeMs;
            }
            catch {
                mtime = 0;
            }
            return { path, mtime };
        })
            .sort((a, b) => b.mtime - a.mtime);
        for (const old of mine.slice(keep)) {
            try {
                rmSync(old.path, { force: true });
                log("[migration-guard] 清理旧快照", old.path);
            }
            catch (e) {
                log("[migration-guard] 旧快照清理失败（不影响迁移）", old.path, e);
            }
        }
    }
    function snapshot(domain, phase, at) {
        if (!existsSync(dir))
            mkdirSync(dir, { recursive: true });
        const base = backupName(domain, phase, at);
        // 同一秒内多次破坏性迁移（启动时连锁升级很常见）不能互相覆盖：加序号但保留阶段名。
        let path = join(dir, base);
        for (let seq = 2; existsSync(path); seq++)
            path = join(dir, base.replace(/\.db$/, "-" + seq + ".db"));
        writeSerialized(db, path);
        log("[migration-guard] 破坏性迁移前已留快照", domain, path);
        prune(domain);
        return path;
    }
    /**
     * 每条 SQL 进驱动前过一遍：事务内的 VACUUM INTO 改写为 serialize，
     * 破坏性语句在本次迁移里第一次出现时留快照。
     * 返回 true 表示语句已被接管，不要再交给 SQLite。
     */
    function beforeStatement(domain, sql) {
        const vacuum = VACUUM_INTO_RE.exec(sql);
        if (vacuum) {
            if (!isInTransaction())
                return false;
            const path = vacuum[1].replace(/''/g, "'");
            if (!existsSync(dir))
                mkdirSync(dir, { recursive: true });
            writeSerialized(db, path);
            log("[migration-guard] 事务内 VACUUM INTO 已改写为 serialize 快照", domain, path);
            return true;
        }
        const run = active.get(domain);
        if (!run)
            return false;
        const kind = destructiveKind(sql);
        if (!kind || isNoop(sql, kind))
            return false;
        if (!run.backup)
            run.backup = snapshot(domain, run.phase, now());
        return false;
    }
    function record(result) {
        records.set(result.domain, result);
        try {
            options.onRecord?.(result);
        }
        catch (e) {
            log("[migration-guard] 迁移结果持久化失败（不影响迁移本身）", result.domain, e);
        }
    }
    function finish(domain, phase, startedAt, backup, error) {
        const at = now();
        const result = {
            domain,
            phase,
            ok: error === null,
            error: error === null ? null : String(error?.message ?? error),
            at,
            backup,
            durationMs: Math.max(0, at - startedAt),
        };
        record(result);
        return result;
    }
    function run(domain, phase, fn) {
        const startedAt = now();
        const state = { phase, backup: null };
        const previous = active.get(domain) ?? null;
        active.set(domain, state);
        const nested = isInTransaction();
        const savepoint = "wb_migration_" + ++savepointSeq;
        let result;
        try {
            db.exec(nested ? "SAVEPOINT " + savepoint : "BEGIN IMMEDIATE");
            result = fn();
            db.exec(nested ? "RELEASE " + savepoint : "COMMIT");
        }
        catch (error) {
            try {
                db.exec(nested ? "ROLLBACK TO " + savepoint + "; RELEASE " + savepoint : "ROLLBACK");
            }
            catch (rollbackError) {
                // 回滚失败只影响「干净度」，原始错误才是用户要看的原因，不能盖掉它。
                log("[migration-guard] 回滚失败", domain, rollbackError);
            }
            finish(domain, phase, startedAt, state.backup, error);
            if (previous)
                active.set(domain, previous);
            else
                active.delete(domain);
            throw error;
        }
        if (result && typeof result.then === "function") {
            // 同步段已经提交；异步段写库不再受这个事务保护，只记录不假装回滚。
            log("[migration-guard] 业务域 setup 返回 Promise，事务只覆盖同步段", domain);
        }
        finish(domain, phase, startedAt, state.backup, null);
        if (previous)
            active.set(domain, previous);
        else
            active.delete(domain);
        return result;
    }
    function recordFailure(domain, phase, error) {
        const at = now();
        return finish(domain, phase, at, null, error);
    }
    function status(domain) {
        return records.get(domain) ?? null;
    }
    function backups(domain) {
        const pattern = patternOf(domain);
        try {
            return readdirSync(dir)
                .filter((name) => pattern.test(name))
                .map((name) => join(dir, name));
        }
        catch {
            return [];
        }
    }
    function wrap(domain, handle) {
        return new Proxy(handle, {
            get(target, prop, receiver) {
                const value = Reflect.get(target, prop, receiver);
                if (typeof value !== "function")
                    return value;
                if (prop === "exec") {
                    return (sql) => {
                        if (beforeStatement(domain, sql))
                            return undefined;
                        return value.call(target, sql);
                    };
                }
                if (prop === "prepare") {
                    return (sql, ...rest) => {
                        beforeStatement(domain, sql);
                        return value.call(target, sql, ...rest);
                    };
                }
                return value.bind(target);
            },
        });
    }
    return { wrap, run, recordFailure, status, backups };
}
