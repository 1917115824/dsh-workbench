/**
 * 标签来源适配（储物域）。
 *
 * 实现在 `packages/addons/lib/backend/tag-source.js`，这里只声明差异：
 * 储物与任务同为可选标签能力：标签域未安装时跳过归属写入（`onMissingDomain: "skip"`），
 * 文件与文件夹本身照常读写，不阻断主流程。
 */
import { now, newId, tableExists } from "../db/db.js";
import { createTagSource } from "../../lib/backend/tag-source.js";

var impl = createTagSource({
  source: "storage",
  owner: "wb-addon-storage",
  title: "储物",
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
