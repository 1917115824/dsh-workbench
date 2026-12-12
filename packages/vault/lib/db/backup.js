/**
 * 数据库快照：不可逆改动（删列、重封密文）之前留一份整库副本。
 *
 * 用 VACUUM INTO 而不是复制文件：它由 SQLite 自己写出一个完整一致的库，不受 WAL/页缓存影响，
 * 事后直接把它换回 workbench.db 就能回到改动前。文件名带本地时间戳与用途后缀，落在 WB_HOME 下。
 *
 * 两种调用方：一次性密文迁移（lib/domain/repair.js）与结构迁移（lib/db/db.js 的 migrateV8）。
 */
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { wbHome } from "../infra/crypto.js";

/** 备份文件名里的时间戳：`20261205-231530`，本地时间，方便人肉对照。 */
export function stampOf(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, "0");
  return (
    d.getFullYear() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    "-" +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
}

/**
 * 写库前的整库快照。
 *
 * 快照失败一律往外抛：调用方必须把它当成「迁移失败」，绝不能在没有回滚点的情况下继续删数据。
 *
 * @param {object} db    宿主 sqlite 句柄
 * @param {object} [options]
 * @param {number} [options.at]   时间戳（默认现在），用于生成文件名
 * @param {string} [options.suffix] 用途后缀，默认 `pre-migration`
 * @returns {string} 快照的绝对路径
 */
export function backupDatabase(db, { at = Date.now(), suffix = "pre-migration" } = {}) {
  const dir = wbHome();
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const path = join(dir, "workbench.db.bak-" + stampOf(at) + "-" + suffix);
  db.exec("VACUUM INTO '" + path.replace(/'/g, "''") + "'");
  return path;
}
