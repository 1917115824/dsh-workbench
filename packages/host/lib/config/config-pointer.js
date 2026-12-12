/**
 * 「当前激活的配置方案」指针的位置与历史兼容。
 *
 * 新布局：存在**该插件自己的 meta 域**下，key 固定是 `configScheme.active`（domain 已经表达归属，
 * key 不再重复域 id），所以「哪个方案是当前」由插件自己持有，宿主只按域读写。
 *
 * 历史布局（0.20.x 与 0.21.0 早期版本）：落在 `wb-shell` 域，key 是 `configScheme.<域>.active`，
 * 域可能是短名（tasks）也可能是完整包名（wb-addon-tasks）。openDb 的迁移通常已经把旧键搬完，
 * 本模块只做兜底：读不到新位置时回退旧位置，命中后就地搬迁。
 */
import { CONFIG_POINTER_KEY, HOST_META_DOMAIN, metaDelete, metaGet } from "../core/index.js";
/** 历史指针 key 的前缀。 */
export const LEGACY_POINTER_PREFIX = "configScheme.";
/** 历史指针 key 的两种写法（完整包名与短名）。 */
export function legacyPointerKeys(domain) {
    const short = String(domain).replace(/^wb-addon-/, "");
    return [LEGACY_POINTER_PREFIX + domain + ".active", LEGACY_POINTER_PREFIX + short + ".active"];
}
/** 读旧位置的指针：先看 wb-shell（历史默认），再看该域自己（中间版本可能写错域）。 */
export function readLegacyPointer(db, domain) {
    for (const key of legacyPointerKeys(domain)) {
        const value = metaGet(db, HOST_META_DOMAIN, key) ?? metaGet(db, domain, key);
        if (value)
            return value;
    }
    return null;
}
/** 清掉旧位置（两个域、两种写法都扫一遍，避免以后被兜底又捡回来）。 */
export function clearLegacyPointers(db, domain) {
    for (const key of legacyPointerKeys(domain)) {
        metaDelete(db, HOST_META_DOMAIN, key);
        metaDelete(db, domain, key);
    }
}
export { CONFIG_POINTER_KEY };
