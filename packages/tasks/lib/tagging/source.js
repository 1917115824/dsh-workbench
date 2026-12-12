/**
 * 标签来源适配（任务域）。
 *
 * 实现在 `packages/addons/lib/backend/tag-source.js`，这里只声明差异：
 * 任务把标签当**可选能力**——标签域未安装时跳过归属写入（`onMissingDomain: "skip"`），
 * 正文照常落库，调用方在回执里带 `tag_domain_missing` notice。
 */
import { now, newId, tableExists } from "../db/db.js";
import { createTagSource } from "../../lib/backend/tag-source.js";

var impl = createTagSource({
  source: "task",
  owner: "wb-addon-tasks",
  title: "任务",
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
