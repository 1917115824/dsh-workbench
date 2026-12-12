/**
 * 凭据输入的通用校验：类型、名称、非敏感元数据。
 * 抽出来是为了让 vault.js 保持在 600 行预算内，也是 schema 与实现同口径的单一来源。
 */
export const KINDS = ["password", "account", "phone", "id_card", "token", "app_password", "text", "other"];
export const KIND_SET = new Set(KINDS);

/**
 * 旧类型别名：0.8.x 起 API Key 并入 Token（「Token | Key」）。
 * 入参、旧界面参数与老库行都可能还写着 api_key，读到就归一到 token；
 * 库内归一由 migrateV10 完成，客户端旧数据由 kinds.cjs 兜底。
 */
export const KIND_ALIAS = { api_key: "token" };

export function normalizeKind(value) {
  const raw = String(value == null ? "" : value).trim();
  return KIND_ALIAS[raw] || raw;
}

const META_BAD = /(pass(word|wd)?|pwd|token|secret|api[_-]?key|private[_-]?key|credential)/i;

export function assertSecretName(name) {
  const value = String(name || "").trim();
  if (!value || value.length > 100) throw new Error("名称必填，最多 100 字");
  return value;
}

export function assertKind(kind) {
  const value = normalizeKind(kind || "other");
  if (!KIND_SET.has(value)) throw new Error("kind 必须是 " + KINDS.join("/"));
  return value;
}

/** 多类型：至少一个，去重后按 KINDS 的固定顺序排列，保证展示与 AAD 之外的判断稳定。 */
export function canonicalKinds(input) {
  const raw = Array.isArray(input) ? input : input == null ? [] : [input];
  const seen = new Set();
  for (const item of raw) {
    const value = normalizeKind(item);
    if (!value) continue;
    if (!KIND_SET.has(value)) throw new Error("kinds 只能是 " + KINDS.join("/"));
    seen.add(value);
  }
  if (!seen.size) throw new Error("kinds 至少要有一个类型");
  return KINDS.filter((k) => seen.has(k));
}

export function assertKinds(input) {
  return canonicalKinds(input);
}

export function assertMeta(meta) {
  if (meta == null) return "{}";
  if (typeof meta !== "object" || Array.isArray(meta)) throw new Error("meta 必须是对象");
  for (const [key, value] of Object.entries(meta)) {
    if (META_BAD.test(key) && value !== "" && value != null) {
      throw new Error("meta 不能保存密码/token 等敏感值：" + key);
    }
  }
  const text = JSON.stringify(meta);
  if (text.length > 4000) throw new Error("meta 最多 4000 字节");
  return text;
}

/**
 * 重建保险箱的确认短语：由用户手输，服务端比对，不依赖前端弹窗自行把关。
 * 放在这里是为了 action 描述与实现同一份口径（schema 是契约）。
 */
export const RESET_PHRASE = "重置保险箱";
