/**
 * 分页参数归一：list / byIds / references 共用一份口径，避免各 action 各写一套夹取。
 */

/** 默认页大小，与配置里的 list.pageSize 默认值一致。 */
export const DEFAULT_PAGE_SIZE = 18;

/** 单页上限，超过就截断而不是报错——前端传错不该让整页空掉。 */
export const MAX_PAGE_SIZE = 200;

/** 认 pageNumber/current/page 与 pageSize/size 两套字段名。 */
export function pageArgs(args) {
  const rawPage = args.pageNumber !== undefined ? args.pageNumber : args.current !== undefined ? args.current : args.page;
  const rawSize = args.pageSize !== undefined ? args.pageSize : args.size;
  let pageNumber = Number(rawPage === undefined || rawPage === null || rawPage === "" ? 1 : rawPage);
  let pageSize = Number(rawSize === undefined || rawSize === null || rawSize === "" ? DEFAULT_PAGE_SIZE : rawSize);
  if (!Number.isFinite(pageNumber)) pageNumber = 1;
  if (!Number.isFinite(pageSize)) pageSize = DEFAULT_PAGE_SIZE;
  pageNumber = Math.floor(pageNumber);
  pageSize = Math.floor(pageSize);
  if (pageNumber < 1) throw new Error("pageNumber 必须从 1 开始");
  if (pageSize < 1) throw new Error("pageSize 必须大于 0");
  if (pageSize > MAX_PAGE_SIZE) pageSize = MAX_PAGE_SIZE;
  return { pageNumber: pageNumber, pageSize: pageSize };
}
