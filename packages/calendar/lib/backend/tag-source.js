/**
 * 标签来源写入的共享实现（`tag_mapping.item_type` 的业务侧适配）。
 *
 * 契约见 `docs/specs/25-标签域解耦审计与改造.md`「6. 来源注册与映射写入门禁」：
 *  - 标签域（`wb-addon-tags` ≥ 1.7.1）用 `tag_source` 登记「哪个插件在用哪个 item_type」，
 *    并在 `tag_mapping` 上装触发器：来源未注册（0 条）或重复（≥2 条）时拒绝一切写入；
 *  - 业务域负责启动时幂等登记自己的来源，写入前先判、写入异常时翻成统一可读文案。
 *
 * 三份逐字重复的插件实现（tasks / sites / storage）收敛到这里，插件只声明差异：
 * 来源标识、归属包名、展示名、以及「标签域未安装时怎么办」的策略。
 *
 * 降级策略 `onMissingDomain`：
 *  - `"skip"`（默认）：标签域没建 `tag_source` 表时跳过门禁，写入照常进行——标签是这些域的可选
 *    能力，不能让没装标签插件的用户用不了任务/站点/储物。启动登记同样不报错。
 *  - `"throw"`：写入时抛 `TAG_DOMAIN_MISSING`，错误文案可读；用于「标签是显式入参、静默丢弃
 *    会让人误以为存上了」的域（站点侧）。启动登记仍然不抛，避免插件加载被依赖缺失打断。
 */

/** 缺标签域时的两种声明策略，导出给测试与文档引用。 */
export var MISSING_POLICIES = ["skip", "throw"];

function coded(code, message) {
  return Object.assign(new Error(message), { code: code });
}

/**
 * 生成某个业务的标签来源适配器。
 *
 * @param {object} config
 * @param {string} config.source   `tag_mapping.item_type` / `tag_source.source` 的取值
 * @param {string} config.owner    归属包名，写进 `tag_source.owner`
 * @param {string} config.title    展示名，写进 `tag_source.title`
 * @param {"skip"|"throw"} [config.onMissingDomain] 标签域未安装时的策略，默认 `"skip"`
 * @param {() => number} config.now            业务域的时间戳函数
 * @param {() => string} config.newId          业务域的 id 生成函数
 * @param {(db: object, table: string) => boolean} config.tableExists 业务域的表存在判定
 */
export function createTagSource(config) {
  var cfg = config || {};
  var source = String(cfg.source || "");
  var owner = String(cfg.owner || "");
  var title = String(cfg.title || "");
  var onMissingDomain = cfg.onMissingDomain === "throw" ? "throw" : "skip";
  var now = cfg.now;
  var newId = cfg.newId;
  var tableExists = cfg.tableExists;

  if (!source || !owner) throw new Error("createTagSource 需要 source 与 owner");
  if (typeof now !== "function" || typeof newId !== "function" || typeof tableExists !== "function") {
    throw new Error("createTagSource 需要 now/newId/tableExists 三个业务域助手");
  }

  /** 该来源的活跃注册行；没有 `tag_source` 表时返回空数组。 */
  function tagSourceRows(db, src) {
    if (!tableExists(db, "tag_source")) return [];
    return db
      .prepare("SELECT * FROM tag_source WHERE source=? AND deleted_at IS NULL ORDER BY created_at ASC, id ASC")
      .all(String(src));
  }

  /** 恰好 1 条活跃注册才算 ready；`missing` 表示标签域还没建 `tag_source`（老版本），此时不做门禁。 */
  function tagSourceReady(db, src) {
    if (!tableExists(db, "tag_source")) return { ok: false, missing: true, count: 0, owners: [] };
    var rows = tagSourceRows(db, src);
    return {
      ok: rows.length === 1,
      missing: false,
      count: rows.length,
      owners: rows.map(function (r) { return String(r.owner); }),
    };
  }

  /** 幂等登记本域来源；`tag_source` 不存在时跳过（老标签插件不认识来源注册）。 */
  function ensureTagSource(db, src, own, label) {
    if (!tableExists(db, "tag_source")) return { ok: false, missing: true, created: false };
    var key = String(src === undefined || src === null ? "" : src).trim();
    var by = String(own === undefined || own === null ? "" : own).trim();
    if (!key || !by) return { ok: false, created: false };
    var hit = db.prepare("SELECT id FROM tag_source WHERE source=? AND owner=? AND deleted_at IS NULL").get(key, by);
    if (hit) return { ok: true, created: false, id: String(hit.id) };
    var ts = now();
    var id = newId();
    db.prepare(
      "INSERT INTO tag_source(id,source,owner,title,created_at,updated_at,deleted_at,rev) VALUES(?,?,?,?,?,?,NULL,1)",
    ).run(id, key, by, String(label || ""), ts, ts);
    return { ok: true, created: true, id: id };
  }

  /** 按当前注册状态给出统一错误：0 条 = 未注册，≥2 条 = 标识重复。 */
  function tagSourceError(db, src) {
    var state = tagSourceReady(db, src);
    if (state.count === 0) {
      return coded(
        "TAG_SOURCE_UNREGISTERED",
        "标签来源未注册，无法操作（来源：" + src + "）；先调用 tags.registerSource 注册该来源",
      );
    }
    return coded(
      "TAG_SOURCE_DUPLICATED",
      "标签来源标识重复，无法操作（来源：" + src + "；归属：" + state.owners.join("、") +
        "）；请先清理 tag_source 中的重复注册",
    );
  }

  /**
   * 写入 `tag_mapping` 的统一入口：先判门禁，执行中触发器的原始错误翻成统一文案。
   * `src` 省略时用本域默认来源。注册由启动时的 `ensureXxxTagSource` 负责，这里不补登记——
   * 否则「被人工注销」会被静默覆盖，门禁也就失效了。
   */
  function withTagSource(db, src, fn) {
    var key = String(src || source);
    var state = tagSourceReady(db, key);
    if (state.missing) {
      // 标签域未安装：按本域声明的策略放行或抛错（启动登记永远不抛，见 ensureTagSource）。
      if (onMissingDomain === "throw") {
        throw coded(
          "TAG_DOMAIN_MISSING",
          "标签域未安装（缺少 tag_source 表），无法写入标签归属；请先安装 wb-addon-tags（≥ 1.7.1），或改用不带标签的入参",
        );
      }
      return fn();
    }
    if (!state.ok) throw tagSourceError(db, key);
    try {
      return fn();
    } catch (e) {
      var msg = String((e && e.message) || "");
      if (msg.indexOf("标签来源") >= 0) {
        // 只有「此刻门禁确实不通过」才翻译成统一文案：登记正常却被触发器拒绝，说明是别的写入
        // 约束（或并发注销），原样抛出比误报成「重复注册」更有助于定位。
        var latest = tagSourceReady(db, key);
        if (!latest.ok && !latest.missing) throw tagSourceError(db, key);
      }
      throw e;
    }
  }

  return {
    TAG_SOURCE: source,
    TAG_SOURCE_OWNER: owner,
    TAG_SOURCE_TITLE: title,
    ON_MISSING_DOMAIN: onMissingDomain,
    tagSourceRows: tagSourceRows,
    tagSourceReady: tagSourceReady,
    ensureTagSource: ensureTagSource,
    tagSourceError: tagSourceError,
    withTagSource: withTagSource,
  };
}
