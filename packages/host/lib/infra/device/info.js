/**
 * 当前设备的本机信息：账号与同步页要能说清「这台机器是谁、连的是哪朵云、上次同步结果」。
 *
 * 只读本机，不探测云端：云端不可达时这张卡仍要能显示。任何密钥、令牌、访问凭据都不进入
 * 返回体——字段在这里逐个挑，不做对象展开，避免以后给 CloudConfig 加字段时顺手泄露。
 */
import { statSync } from "node:fs";
/** 同步协议版本：与 sync.ts 的 PROTOCOL 保持一致，页面用来说明「这台设备说的是哪一版协议」。 */
export const DEVICE_PROTOCOL = 3;
/** 设备 ID 的展示形：前 8 位 + 省略号 + 后 4 位；短 ID 只留前 4 位，任何情况下都不整段露出。 */
export function maskDeviceId(id) {
    const text = String(id ?? "").trim();
    if (!text)
        return "";
    if (text.length <= 12)
        return text.slice(0, 4) + "…";
    return text.slice(0, 8) + "…" + text.slice(-4);
}
function fileBytes(path) {
    try {
        return statSync(path).size;
    }
    catch {
        return 0;
    }
}
function tableCount(db) {
    try {
        const row = db
            .prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
            .get();
        return Number(row?.n) || 0;
    }
    catch {
        return 0;
    }
}
/** 云端地址：私人云用配置里的 url，共享云用 sharedUrl，「仅本机」为 null。 */
function cloudUrlOf(config) {
    if (config.mode === "private")
        return String(config.private?.url ?? "");
    if (config.mode === "shared")
        return String(config.sharedUrl ?? "");
    return "";
}
/**
 * 组装 /device 的返回体。字段顺序即页面上的分组顺序（本机环境 → 云端身份 → 同步状态）。
 */
export function buildDeviceInfo(input) {
    const env = input.env ?? {};
    const sync = input.sync ?? {};
    const creds = input.creds;
    const config = input.cloudConfig;
    const deviceId = String(sync.device_id ?? creds?.deviceId ?? "");
    const failed = Array.isArray(sync.failed_tables) ? sync.failed_tables.map(String) : [];
    // 行级部分失败：表算成功、但个别行没落库，单独字段交给页面提示，别混进 failed_tables。
    const rowFailures = Array.isArray(sync.row_failures) ? sync.row_failures : [];
    const rowFailuresTotal = Number(sync.row_failures_total) || rowFailures.length;
    return {
        ok: true,
        protocol: DEVICE_PROTOCOL,
        checked_at: Number(input.now ?? Date.now()),
        // 本机环境
        device_id: deviceId,
        device_id_masked: maskDeviceId(deviceId),
        device_name: config.mode === "private" ? String(config.private?.deviceName ?? "") : "",
        hostname: String(input.hostname ?? ""),
        platform: String(input.platform ?? process.platform),
        arch: String(input.arch ?? process.arch),
        node: String(input.node ?? process.version),
        shell_version: String(input.shellVersion ?? ""),
        dsh_version: String(env.DSH_VERSION ?? ""),
        profile: String(env.DSH_PROFILE ?? ""),
        data_dir: String(input.dataDir ?? ""),
        db_bytes: fileBytes(input.dbPath),
        table_count: tableCount(input.db),
        // 云端身份
        cloud_mode: String(config.mode ?? "none"),
        cloud_url: cloudUrlOf(config),
        user_id: String(creds?.userId ?? sync.user_id ?? ""),
        epoch: String(sync.epoch ?? ""),
        // 同步状态
        last_sync_at: Number(sync.last_sync_at) || 0,
        last_sync_ok: sync.last_sync_ok === true,
        last_sync_error: String(sync.last_sync_error ?? ""),
        failed_tables: failed,
        row_failures_total: rowFailuresTotal,
        row_failures: rowFailures,
        clock_offset: Number(sync.clock_offset) || 0,
        conflicts: Number(sync.conflicts) || 0,
        dead_letters: Number(sync.dead_letters) || 0,
    };
}
