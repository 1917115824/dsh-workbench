// 任务节点范围：把「任务节点」这个全局范围解析成子树内的任务表 id 集，
// 供统计报表的每条 SQL 统一追加 table_id IN (...) 过滤。
//
// 语义与 tasks.list 的 groupId 一致：选任务组 = 其下全部任务表，选任务表 = 该表，
// 根节点 = 不过滤（保持历史全库口径）。节点不存在或已删除时回退根节点并给 warning，
// 绝不静默按全库统计——否则用户会以为自己在看某个子树的数字。
//
// 子树按 parent_id 祖先链推导，不依赖 path 字符串格式：
// 库里的 path 既有 "/1/组/" 这种带前后斜杠的写法，也有历史数据的差异写法，按前缀匹配容易漏。

export const ROOT_NODE_ID = "1";

function nodeRows(db) {
  return db.prepare("SELECT id,name,parent_id,type,path FROM task_node WHERE deleted_at IS NULL").all();
}

function parentOf(node) {
  const raw = node.parent_id === null || node.parent_id === undefined ? "" : String(node.parent_id);
  return raw === "" || raw === "0" ? "" : raw;
}

function isRootNode(node) {
  if (!node) return false;
  return String(node.id) === ROOT_NODE_ID || parentOf(node) === "";
}

/** 「组 / 表」形式的可读路径，与统计页卡片里的节点路径一致。 */
function readablePath(node, map) {
  if (!node) return "";
  const names = [];
  let cur = node;
  let guard = 0;
  while (cur && guard < 64) {
    names.unshift(String(cur.name || ""));
    const parentId = parentOf(cur);
    cur = parentId ? map[parentId] : null;
    guard += 1;
  }
  return names.filter(Boolean).join(" / ");
}

/**
 * 解析节点范围。
 * @returns {{
 *   requested: string, nodeId: string, nodeTitle: string, nodePath: string,
 *   isRoot: boolean, tableIds: (string[]|null), tableCount: number,
 *   fallback: boolean, warning: (string|null)
 * }}
 * tableIds 为 null 表示不过滤（根节点）；为空数组表示子树内没有任务表（统计恒为 0）。
 */
export function resolveNodeScope(db, requested) {
  const rows = nodeRows(db);
  const map = Object.create(null);
  const children = Object.create(null);
  for (const row of rows) {
    map[String(row.id)] = row;
    const parentId = parentOf(row);
    if (!parentId) continue;
    if (!children[parentId]) children[parentId] = [];
    children[parentId].push(row);
  }
  const tables = rows.filter(function (row) {
    return String(row.type) === "1";
  });
  const root = map[ROOT_NODE_ID] || null;

  function rootScope(requestedRaw, fallback, warning) {
    return {
      requested: requestedRaw,
      nodeId: root ? String(root.id) : ROOT_NODE_ID,
      nodeTitle: root ? String(root.name || "") : "",
      nodePath: root ? String(root.name || "") : "",
      isRoot: true,
      tableIds: null,
      tableCount: tables.length,
      fallback: !!fallback,
      warning: warning || null,
    };
  }

  const raw = requested === undefined || requested === null ? "" : String(requested).trim();
  if (!raw || raw === "0" || raw === "all" || raw === ROOT_NODE_ID) return rootScope(raw, false, null);

  const node = map[raw];
  if (!node) {
    return rootScope(raw, true, "任务节点不存在或已删除，已回退到根节点「全部」：" + raw);
  }
  if (isRootNode(node)) return rootScope(raw, false, null);

  let tableIds;
  if (String(node.type) === "1") {
    tableIds = [String(node.id)];
  } else {
    // 组节点：沿 parent_id 把孩子一路展开，收集其下所有 type='1' 的任务表。
    const found = [];
    const queue = [String(node.id)];
    const seen = Object.create(null);
    while (queue.length) {
      const id = queue.shift();
      if (seen[id]) continue;
      seen[id] = true;
      for (const child of children[id] || []) {
        if (String(child.type) === "1") {
          found.push(String(child.id));
          continue;
        }
        queue.push(String(child.id));
      }
    }
    tableIds = found;
  }

  return {
    requested: raw,
    nodeId: String(node.id),
    nodeTitle: String(node.name || ""),
    nodePath: readablePath(node, map),
    isRoot: false,
    tableIds: tableIds,
    tableCount: tableIds.length,
    fallback: false,
    warning: null,
  };
}

/**
 * 生成表过滤 SQL 片段。alias 传 "t" 时按 t.table_id 过滤，否则用裸列名。
 * 返回的片段始终以 " AND " 开头，调用方直接拼在 WHERE 条件之后。
 */
export function scopeFilter(scope, alias) {
  if (!scope || scope.tableIds === null) return { sql: "", params: [] };
  if (!scope.tableIds.length) return { sql: " AND 1=0", params: [] };
  const column = (alias ? String(alias) + "." : "") + "table_id";
  const holders = scope.tableIds.map(function () {
    return "?";
  });
  return { sql: " AND " + column + " IN (" + holders.join(",") + ")", params: scope.tableIds.slice() };
}

/** 对外的 scope 回显：不含内部 tableIds 明细，只给调用方需要的几件事。 */
export function scopeEcho(scope) {
  return {
    nodeId: scope.nodeId,
    nodeTitle: scope.nodeTitle,
    nodePath: scope.nodePath,
    isRoot: scope.isRoot,
    tableCount: scope.tableCount,
    requested: scope.requested,
    fallback: scope.fallback,
  };
}
