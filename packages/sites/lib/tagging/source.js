/**
 * 标签来源适配（站点域）。
 *
 * 实现在 `packages/addons/lib/backend/tag-source.js`，这里只声明差异：
 * 站点侧对「传了 `tagIds` 却没有标签域」的报错放在 action 入参校验（`validateTagIds`）里，
 * 不在这层；本层负责 `tag_mapping` 写入，标签域不存在（含老版本没有 `tag_source` 表）时
 * 跳过即可（`onMissingDomain: "skip"`），否则老标签插件会连带打挂站点保存。
 */
import { now, newId, tableExists } from "../db/db.js";
import { createTagSource } from "../../lib/backend/tag-source.js";

var impl = createTagSource({
  source: "site",
  owner: "wb-addon-sites",
  title: "站点",
  onMissingDomain: "skip",
  now: now,
  newId: newId,
  tableExists: tableExists,
});

export var TAG_SOURCE = impl.TAG_SOURCE;
export var TAG_SOURCE_OWNER = impl.TAG_SOURCE_OWNER;
export var TAG_SOURCE_TITLE = impl.TAG_SOURCE_TITLE;
export var ON_MISSING_DOMAIN = impl.ON_MISSING_DOMAIN;
export var tagSourceRows = impl.tagSourceRows;
export var tagSourceReady = impl.tagSourceReady;
export var ensureTagSource = impl.ensureTagSource;
export var tagSourceError = impl.tagSourceError;
export var withTagSource = impl.withTagSource;
