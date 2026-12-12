/**
 * 「不参与同步」的解释与告警口径（宿主 v3）。
 *
 * 同步清单有三种收缩方式：表不是 persistent、所在域写了空 sync 清单、行级表缺
 * updated_at 列。三者都要在同步页「不参与同步的表」里给得出表名与原因，且日志
 * 只响一次——每轮同步都刷一遍等于没有告警。
 */
/** 未声明 sync 的域只提示一次回退告警：每轮同步都刷一遍等于没有告警。 */
const fallbackWarned = new Set();
/** 每个「被跳过的表」只提示一次（域 + 表 + 原因）。 */
const skipWarned = new Set();
const SKIP_REASON_TEXT = {
    ephemeral: "临时表",
    undeclared: "未声明 persistence",
    empty_list: "所在域声明了空 sync 清单",
    missing_updated_at: "缺少 updated_at 列，行级推送会被云端拒收",
};
/** 省略 sync 的域在迁移期仍会回退，但必须让用户看见「这是回退、不是显式声明」。 */
export function warnFallbackOnce(domainId) {
    if (fallbackWarned.has(domainId))
        return;
    fallbackWarned.add(domainId);
    console.warn("[sync] 域 " + domainId + " 未声明 sync.tables，按迁移期兼容回退为同步全部持久表；" +
        "请显式声明（tables: [] 表示本域不同步），后续版本将收紧为「不参与」。");
}
/** 跳过的表只记一条日志：每轮同步都刷屏等于没有日志。 */
export function warnSkipOnce(domainId, table, reason) {
    const key = domainId + "/" + table + "/" + reason;
    if (skipWarned.has(key))
        return;
    skipWarned.add(key);
    console.warn("[sync] 表 " + table + "（域 " + domainId + "）不参与同步：" + SKIP_REASON_TEXT[reason]);
}
