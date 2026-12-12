import { applyIncoming } from "./sync-incoming.js";
import { diffRows, emptyDelta } from "./sync-delta.js";
import { recordDeadLetter, writeConflict } from "../core/index.js";
/**
 * 同步策略注册表：表只声明「用哪种策略」，宿主按注册表解析并执行。
 *
 * 这里是进程内的模块级 Map——不是数据库表，不落盘、不迁移：策略对象带 run 函数，
 * 无法序列化。加第三种策略只需 registerSyncStrategy 一次 + 表声明写 id，
 * 引擎的 run() 与 SDK 联合类型都不用改。
 */
const registry = new Map();
export function registerSyncStrategy(strategy) {
    const id = String(strategy?.id ?? "").trim();
    if (!id)
        throw new Error("同步策略 id 不能为空");
    if (registry.has(id))
        throw new Error("同步策略重复注册：" + id);
    registry.set(id, { ...strategy, id });
}
/**
 * 按 id 取策略。未注册直接抛错，错误信息带表名与 id：
 * 宁可本轮失败，也不能把「写错的策略名」静默降级成行级同步。
 */
export function resolveSyncStrategy(id, table) {
    const strategy = registry.get(id);
    if (!strategy)
        throw new Error("未知同步策略 " + JSON.stringify(id) + (table ? "（表 " + table + "）" : ""));
    return strategy;
}
/** 当前已注册策略（诊断/测试用）。 */
export function listSyncStrategies() {
    return [...registry.values()];
}
/** 已注册策略的粗分类；未注册时按行级给界面兜底（同步执行仍会报错）。 */
export function syncStrategyKindOf(id) {
    return registry.get(id)?.kind ?? "rows";
}
/** 已提示过的弃用：同一张表只提示一次，避免每轮同步刷屏。 */
const warned = new Set();
function warnOnce(key, message) {
    if (warned.has(key))
        return;
    warned.add(key);
    console.warn("[sync] " + message);
}
/**
 * 从表声明解析策略 id：strategy 优先，旧 mode 作兼容别名（tree 等价 whole，row 等价 row），
 * 都没写就是 row。未知 id 不在这一步报错，交给 resolveSyncStrategy 带上表名报。
 */
export function strategyIdOf(table) {
    const explicit = typeof table.strategy === "string" ? table.strategy.trim() : "";
    const legacy = typeof table.mode === "string" ? table.mode.trim() : "";
    if (!explicit && legacy) {
        warnOnce(table.name, "同步表 " + table.name + ' 使用了已弃用的 mode: "' + legacy + '"，请改用 strategy（tree 等价 whole）');
    }
    const raw = explicit || legacy || "row";
    if (raw === "tree") {
        if (explicit) {
            warnOnce(table.name + ":tree", '同步表 ' + table.name + ' 的 strategy: "tree" 是 whole 的旧别名，请改用 "whole"');
        }
        return "whole";
    }
    return raw;
}
/** 能力清单/诊断用的 mode 派生值：整体策略→tree，其余→row。 */
export function syncModeOf(table) {
    return syncStrategyKindOf(strategyIdOf(table)) === "whole" ? "tree" : "row";
}
/**
 * 行级策略：逐行摘要对比 + LWW/墓碑收敛。
 * - 本地有、云端没有 → 推
 * - 本地更新 → 推；云端更新 → 拉
 * - 时间戳相同视为同版本，但 deleted 标记不一致说明有一侧漏了墓碑，按服务端胜拉回来并记冲突。
 */
export async function runRowStrategy(ctx) {
    const table = ctx.table;
    const binding = ctx.binding;
    if (!ctx.tableExists(table))
        throw new Error("表不存在：" + table + "（业务插件未初始化？）");
    const remote = await ctx.remoteSummary(table);
    const localRows = ctx.readRows(table);
    const localDelta = emptyDelta();
    const remoteDelta = emptyDelta();
    const localIds = new Set();
    const toPush = [];
    const toPull = [];
    const ties = [];
    for (const row of localRows) {
        const id = String(row.id);
        localIds.add(id);
        const cur = remote.get(id);
        if (!cur) {
            toPush.push(row);
            continue;
        }
        const localTs = Number(row.updated_at) || 0;
        const localDeleted = row.deleted_at !== null && row.deleted_at !== undefined;
        if (localTs > cur.updated_at)
            toPush.push(row);
        else if (localTs < cur.updated_at)
            toPull.push(id);
        else if (localDeleted !== cur.deleted) {
            toPull.push(id);
            ties.push(id);
        }
    }
    for (const id of remote.keys()) {
        if (!localIds.has(id))
            toPull.push(id);
    }
    // 推送侧口径（顺序固定）：云端没有该 id → 增（本地已是墓碑也算增，避免「新增后即删」
    // 被算成两端各一次）；云端有且本地是墓碑 → 删；其余 → 改。
    for (const row of toPush) {
        const tombstone = row.deleted_at !== null && row.deleted_at !== undefined;
        if (!remote.has(String(row.id)))
            localDelta.inserted += 1;
        else if (tombstone)
            localDelta.deleted += 1;
        else
            localDelta.updated += 1;
    }
    let pulled = 0;
    let repaired = 0;
    // 行级失败明细：一行没落地也要留证并上报，否则「表成功」就等于「什么都没发生」。
    const failures = [];
    if (toPull.length) {
        const rows = await ctx.fetchRows(table, toPull);
        const wanted = new Map(toPull.map((id) => [id, true]));
        for (const row of rows) {
            const id = String(row.id);
            if (!wanted.has(id))
                continue;
            const local = ctx.localRow(table, id);
            const serverTs = Number(row.updated_at) || 0;
            const applied = applyRemoteRow(ctx, binding, row, serverTs);
            if (applied.ok) {
                pulled += 1;
                // 拉取侧口径：本地原本没有 → 增；远端是墓碑 → 删；其余 → 改。
                const remoteDeleted = row.deleted_at !== null && row.deleted_at !== undefined;
                if (!local)
                    remoteDelta.inserted += 1;
                else if (remoteDeleted)
                    remoteDelta.deleted += 1;
                else
                    remoteDelta.updated += 1;
            }
            else {
                repaired += 1;
                failures.push({ table, row_id: id, phase: "pull", error: applied.error ?? "落库失败" });
            }
            // 同刻时间戳的冲突在落地之后再记：落地过程自己也会记一条（kind=pull-equal），
            // 由这里覆盖成更明确的语义，并且冲突表按业务实体唯一，最终只留一行。
            if (local && ties.includes(id)) {
                writeConflict(ctx.db, table, id, "pull", "server", local, row, serverTs, Number(local.updated_at) || 0);
            }
        }
    }
    let pushed = 0;
    for (let i = 0; i < toPush.length; i += PUSH_BATCH) {
        const slice = toPush.slice(i, i + PUSH_BATCH);
        const changes = slice.map((row) => {
            const updatedAt = Number(row.updated_at) || ctx.clock.now();
            const deleted = row.deleted_at !== null && row.deleted_at !== undefined;
            return {
                table_name: table,
                row_id: String(row.id),
                op: deleted ? "delete" : "upsert",
                payload: row,
                updated_at: updatedAt,
            };
        });
        const res = await ctx.transport.push({ session_id: ctx.sessionId(), changes });
        for (const r of res.results ?? []) {
            if (r.status === "stale" && r.current) {
                // 云端比本机新（或同时间戳但内容不同）：云端胜，把它的当前行落回本地并留证。
                const local = ctx.localRow(table, r.row_id);
                const serverTs = Number(r.current.updated_at) || 0;
                if (local) {
                    writeConflict(ctx.db, table, r.row_id, "push", "server", local, r.current, serverTs, Number(local.updated_at) || 0);
                }
                const landed = applyRemoteRow(ctx, binding, r.current, serverTs);
                if (landed.ok) {
                    pulled += 1;
                    const current = r.current;
                    const remoteDeleted = current.deleted_at !== null && current.deleted_at !== undefined;
                    if (!local)
                        remoteDelta.inserted += 1;
                    else if (remoteDeleted)
                        remoteDelta.deleted += 1;
                    else
                        remoteDelta.updated += 1;
                }
                else {
                    repaired += 1;
                    failures.push({ table, row_id: r.row_id, phase: "push", error: landed.error ?? "落库失败" });
                }
            }
            else if (r.status === "invalid") {
                const message = r.error ?? "invalid";
                recordDeadLetter(ctx.db, table, r.row_id, "upsert", null, message);
                repaired += 1;
                failures.push({ table, row_id: r.row_id, phase: "push", error: message });
            }
        }
        pushed += slice.length;
        if (slice.length < PUSH_BATCH)
            break;
    }
    return { pushed, pulled, repaired, failed: failures, local: localDelta, remote: remoteDelta };
}
/**
 * 把一行云端数据落到本机。失败不抛（单行脏数据不能拖垮整张表），但必须把原因带回去：
 * 上层据此记进 row_failures，让「表成功了、这行没进来」也能被界面看见。
 */
function applyRemoteRow(ctx, binding, row, serverTs) {
    try {
        return { ok: applyIncoming(ctx.db, binding.table, row, serverTs) };
    }
    catch (e) {
        // 单行落库失败（缺列、约束冲突一类脏数据）不能拖垮整张表：记死信跳过，
        // 其余行照常同步，坏行留待人工处理。
        const message = String((e && e.message) || e);
        recordDeadLetter(ctx.db, ctx.table, String(row.id ?? "*"), "pull", JSON.stringify(row), message);
        return { ok: false, error: message };
    }
}
/** 一次推送最多带多少条变更（云端上限 500，取 200 是为了失败时少重传）。 */
const PUSH_BATCH = 200;
/**
 * 整体策略：拉云端全量 → 交给业务 reconcile 合并（path/sort/depth 由业务重算）
 * → 整表覆盖写回。没有表版本，所以不存在 409 重试链，也不会因为版本号对不上而跳过。
 *
 * 失败口径与行级表相反：整表结构缺一个节点就会让 path/depth 与父子关系变得不可解释，
 * 所以任何一步出错（reconcile 抛错、本机整表替换失败、云端没有收下全部行）都直接抛出去，
 * 由引擎记进 failed_tables 并把整轮标为失败，绝不吞成「部分成功」。
 */
export async function runWholeStrategy(ctx) {
    const table = ctx.table;
    if (!ctx.binding.table.reconcile)
        throw new Error("整体策略缺 reconcile：" + table);
    if (!ctx.tableExists(table))
        throw new Error("表不存在：" + table);
    const summary = await ctx.remoteSummary(table);
    const remoteRows = await ctx.fetchRows(table, [...summary.keys()]);
    const localRows = ctx.readRows(table);
    const result = await ctx.binding.table.reconcile(remoteRows, localRows);
    const rows = Array.isArray(result?.rows) ? result.rows : localRows;
    ctx.replaceRows(table, rows);
    const pushed = await ctx.transport.full({ session_id: ctx.sessionId(), table, rows });
    // 云端只收下部分行同样是「有一行没同步成功」，按整体策略口径整表判失败。
    const received = Number(pushed.count ?? rows.length);
    if (received !== rows.length) {
        throw new Error("整体策略表 " + table + " 云端只收下 " + received + "/" + rows.length + " 行，按整表失败处理");
    }
    // 整表上传的是全量行，统计要的是差异：本机侧相对「同步前的云端」、云端侧相对
    // 「同步前的本机」，两边都以合并后的最终行为基准。
    const localDelta = diffRows(remoteRows, rows);
    const remoteDelta = diffRows(localRows, rows);
    return {
        pushed: rows.length,
        pulled: remoteRows.length,
        repaired: 0,
        failed: [],
        local: localDelta,
        remote: remoteDelta,
    };
}
// 内置两种策略：只包一层现有算法，不复制逻辑。以后新增策略写在这里或由宿主其它模块注册。
registerSyncStrategy({ id: "row", label: "行级", kind: "rows", run: runRowStrategy });
registerSyncStrategy({
    id: "whole",
    label: "整体",
    kind: "whole",
    requires: (binding) => {
        if (!binding.table.reconcile)
            throw new Error("整体策略缺 reconcile：" + binding.table.name);
    },
    run: runWholeStrategy,
});
