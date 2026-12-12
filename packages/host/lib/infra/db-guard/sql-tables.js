/**
 * SQL 表引用抽取：给 db 表白名单代理用的轻量词法扫描。
 *
 * 只做「这条 SQL 提到了哪些表、是读还是写」这一件事，不解析表达式、不看列名：
 * - 去掉 `--` 与 `/* *\/` 注释、单引号字符串（避免把字符串里的 FROM 当表名）；
 * - 保留双引号/反引号/方括号标识符，表名统一按 SQLite 的大小写不敏感比较；
 * - 排除 CTE 名与表值函数（FROM json_each(?) 不是业务表）；
 * - 语句以 `;` 为界重置状态（exec 常把 BEGIN; ...; COMMIT; 一起传进来）。
 *
 * 抽取结果是「候选表引用」，是否越界由 db-guard 的策略判定；sqlite_master 一类
 * 元表也原样返回，由调用方放行，保持本模块无业务假设。
 */
/** SQL 关键字：紧跟在 FROM/UPDATE 等后面的关键字不是表名（如 ON CONFLICT DO UPDATE SET）。 */
const KEYWORDS = new Set([
    "all", "alter", "analyze", "and", "as", "asc", "attach", "autoincrement", "before", "begin",
    "between", "by", "cascade", "case", "cast", "check", "collate", "column", "commit", "conflict",
    "constraint", "create", "cross", "current", "database", "default", "deferrable", "deferred",
    "delete", "desc", "detach", "distinct", "do", "drop", "each", "else", "end", "escape", "except",
    "exclude", "exclusive", "exists", "explain", "fail", "filter", "first", "following", "for",
    "foreign", "from", "full", "generated", "glob", "group", "groups", "having", "if", "ignore",
    "immediate", "in", "index", "indexed", "initially", "inner", "insert", "instead", "intersect",
    "into", "is", "isnull", "join", "key", "last", "left", "like", "limit", "match", "materialized",
    "natural", "no", "not", "nothing", "notnull", "null", "nulls", "of", "offset", "on", "or",
    "order", "others", "outer", "over", "partition", "plan", "pragma", "preceding", "primary",
    "query", "raise", "range", "recursive", "references", "regexp", "reindex", "release", "rename",
    "replace", "restrict", "returning", "right", "rollback", "row", "rows", "savepoint", "select",
    "set", "table", "temp", "temporary", "then", "ties", "to", "transaction", "trigger", "unbounded",
    "union", "unique", "update", "using", "vacuum", "values", "view", "virtual", "when", "where",
    "window", "with", "without",
]);
/** 第一个参数是表名的 PRAGMA 函数。 */
const PRAGMA_TABLE_FUNCS = new Set([
    "table_info",
    "table_xinfo",
    "index_list",
    "index_info",
    "index_xinfo",
    "foreign_key_list",
]);
function isWordChar(ch) {
    return /[A-Za-z0-9_$\u0080-\uffff]/.test(ch);
}
/** 把 SQL 切成 token；注释与字符串不进入 token 流（字符串用占位 token 保留语句边界）。 */
function tokenize(sql) {
    const tokens = [];
    const text = String(sql || "");
    let i = 0;
    const length = text.length;
    while (i < length) {
        const ch = text[i];
        // 空白
        if (/\s/.test(ch)) {
            i += 1;
            continue;
        }
        // 行注释
        if (ch === "-" && text[i + 1] === "-") {
            i += 2;
            while (i < length && text[i] !== "\n")
                i += 1;
            continue;
        }
        // 块注释
        if (ch === "/" && text[i + 1] === "*") {
            i += 2;
            while (i < length && !(text[i] === "*" && text[i + 1] === "/"))
                i += 1;
            i += 2;
            continue;
        }
        // 单引号字符串（'' 转义）
        if (ch === "'") {
            i += 1;
            while (i < length) {
                if (text[i] === "'") {
                    if (text[i + 1] === "'") {
                        i += 2;
                        continue;
                    }
                    i += 1;
                    break;
                }
                i += 1;
            }
            tokens.push({ type: "string", value: "", quoted: true });
            continue;
        }
        // 双引号 / 反引号标识符
        if (ch === '"' || ch === "`") {
            const quote = ch;
            let value = "";
            i += 1;
            while (i < length) {
                if (text[i] === quote) {
                    if (text[i + 1] === quote) {
                        value += quote;
                        i += 2;
                        continue;
                    }
                    i += 1;
                    break;
                }
                value += text[i];
                i += 1;
            }
            tokens.push({ type: "word", value, quoted: true });
            continue;
        }
        // 方括号标识符
        if (ch === "[") {
            let value = "";
            i += 1;
            while (i < length && text[i] !== "]") {
                value += text[i];
                i += 1;
            }
            i += 1;
            tokens.push({ type: "word", value, quoted: true });
            continue;
        }
        // 普通单词/数字
        if (isWordChar(ch)) {
            let value = "";
            while (i < length && isWordChar(text[i])) {
                value += text[i];
                i += 1;
            }
            tokens.push({ type: "word", value, quoted: false });
            continue;
        }
        tokens.push({ type: "punct", value: ch, quoted: false });
        i += 1;
    }
    return tokens;
}
function isPunct(token, value) {
    return !!token && token.type === "punct" && token.value === value;
}
function isWord(token, value) {
    if (!token || token.type !== "word")
        return false;
    return value === undefined || token.value.toLowerCase() === value;
}
/**
 * 从 index 处读一个表名（支持 schema.table）。读不到（子查询、字符串、关键字、CTE 名、
 * 表值函数）返回 null。返回的 next 指向表名之后，方便调用方继续扫描。
 */
function tableNameAt(tokens, index, ctes, rejectCall = true) {
    const first = tokens[index];
    if (!first || first.type !== "word")
        return null;
    let name = first.value;
    let cursor = index;
    if (isPunct(tokens[cursor + 1], ".")) {
        const second = tokens[cursor + 2];
        if (!second || second.type !== "word")
            return null;
        name = second.value;
        cursor += 2;
    }
    if (!first.quoted && KEYWORDS.has(name.toLowerCase()))
        return null;
    if (ctes.has(name.toLowerCase()))
        return null;
    // 表值函数：FROM json_each(...) / FROM pragma_table_info(...) 不是表。
    // 但 INSERT INTO t(...) / CREATE TABLE t(...) 的括号是列清单，不能当成函数调用。
    if (rejectCall && isPunct(tokens[cursor + 1], "("))
        return null;
    return { name, next: cursor };
}
/** 跳过多余的 IF [NOT] EXISTS。 */
function skipIfExists(tokens, index) {
    let i = index;
    if (isWord(tokens[i], "if")) {
        i += 1;
        if (isWord(tokens[i], "not"))
            i += 1;
        if (isWord(tokens[i], "exists"))
            i += 1;
    }
    return i;
}
/** 抽取 WITH 子句里的 CTE 名（支持 RECURSIVE 与多个逗号分隔的 CTE）。 */
function collectCtes(tokens, start) {
    const ctes = new Set();
    let i = start + 1;
    if (isWord(tokens[i], "recursive"))
        i += 1;
    for (;;) {
        const head = tokens[i];
        if (!head || head.type !== "word")
            break;
        const name = head.value.toLowerCase();
        i += 1;
        // 可选的列清单
        if (isPunct(tokens[i], "(")) {
            let depth = 0;
            while (i < tokens.length) {
                if (isPunct(tokens[i], "("))
                    depth += 1;
                else if (isPunct(tokens[i], ")")) {
                    depth -= 1;
                    if (depth === 0) {
                        i += 1;
                        break;
                    }
                }
                i += 1;
            }
        }
        if (!isWord(tokens[i], "as"))
            break;
        i += 1;
        if (!isPunct(tokens[i], "("))
            break;
        ctes.add(name);
        let depth = 0;
        while (i < tokens.length) {
            if (isPunct(tokens[i], "("))
                depth += 1;
            else if (isPunct(tokens[i], ")")) {
                depth -= 1;
                if (depth === 0) {
                    i += 1;
                    break;
                }
            }
            i += 1;
        }
        if (!isPunct(tokens[i], ","))
            break;
        i += 1;
    }
    return ctes;
}
/**
 * 抽取 SQL 里引用到的表。同一个表以不同操作出现会保留多条（读一次、写一次各自记录）；
 * 完全重复的（表 + 操作）会去重。
 */
export function extractSqlTables(sql) {
    const tokens = tokenize(sql);
    const refs = [];
    const seen = new Set();
    let ctes = new Set();
    // CREATE INDEX / CREATE TRIGGER 的 ON 后面才是表名
    let pendingOn = null;
    const push = (name, kind) => {
        const key = kind + "|" + name.toLowerCase();
        if (seen.has(key))
            return;
        seen.add(key);
        refs.push({ name, kind });
    };
    for (let i = 0; i < tokens.length; i += 1) {
        const token = tokens[i];
        if (token.type === "punct") {
            if (token.value === ";") {
                // 语句边界：CTE 与 ON 状态都不跨语句
                ctes = new Set();
                pendingOn = null;
            }
            continue;
        }
        if (token.type !== "word")
            continue;
        const word = token.value.toLowerCase();
        if (word === "with") {
            ctes = collectCtes(tokens, i);
            continue;
        }
        if (word === "from") {
            const hit = tableNameAt(tokens, i + 1, ctes);
            if (hit) {
                // DELETE FROM 是写；其余 FROM 都按读处理（INSERT ... SELECT ... FROM 也是读源表）
                const prev = tokens[i - 1];
                const kind = isWord(prev, "delete") ? "write" : "read";
                push(hit.name, kind);
            }
            continue;
        }
        if (word === "join") {
            const hit = tableNameAt(tokens, i + 1, ctes);
            if (hit)
                push(hit.name, "read");
            continue;
        }
        if (word === "into") {
            const hit = tableNameAt(tokens, i + 1, ctes, false);
            if (hit)
                push(hit.name, "write");
            continue;
        }
        if (word === "update") {
            let j = i + 1;
            if (isWord(tokens[j], "of"))
                continue; // CREATE TRIGGER ... UPDATE OF col ON table
            if (isWord(tokens[j], "or"))
                j += 2; // UPDATE OR REPLACE table
            const hit = tableNameAt(tokens, j, ctes, false);
            if (hit)
                push(hit.name, "write");
            continue;
        }
        if (word === "analyze") {
            const hit = tableNameAt(tokens, i + 1, ctes);
            if (hit)
                push(hit.name, "read");
            continue;
        }
        if (word === "create") {
            let j = i + 1;
            if (isWord(tokens[j], "temp") || isWord(tokens[j], "temporary"))
                j += 1;
            if (isWord(tokens[j], "table")) {
                j = skipIfExists(tokens, j + 1);
                const hit = tableNameAt(tokens, j, ctes, false);
                if (hit)
                    push(hit.name, "ddl");
                continue;
            }
            if (isWord(tokens[j], "unique"))
                j += 1;
            if (isWord(tokens[j], "index"))
                pendingOn = "index";
            else if (isWord(tokens[j], "trigger"))
                pendingOn = "trigger";
            continue;
        }
        if (word === "drop") {
            let j = i + 1;
            if (isWord(tokens[j], "table")) {
                j = skipIfExists(tokens, j + 1);
                const hit = tableNameAt(tokens, j, ctes, false);
                if (hit)
                    push(hit.name, "ddl");
            }
            continue;
        }
        if (word === "alter") {
            let j = i + 1;
            if (isWord(tokens[j], "table")) {
                j = skipIfExists(tokens, j + 1);
                const hit = tableNameAt(tokens, j, ctes, false);
                if (hit)
                    push(hit.name, "ddl");
            }
            continue;
        }
        if (word === "rename" && isWord(tokens[i + 1], "to")) {
            // ALTER TABLE a RENAME TO b：b 是新表名，也按结构改动检查
            const hit = tableNameAt(tokens, i + 2, ctes, false);
            if (hit)
                push(hit.name, "ddl");
            continue;
        }
        if (word === "on" && pendingOn) {
            const hit = tableNameAt(tokens, i + 1, ctes, false);
            if (hit)
                push(hit.name, "ddl");
            pendingOn = null;
            continue;
        }
        if (word === "pragma") {
            let j = i + 1;
            let func = tokens[j];
            if (func && func.type === "word" && isPunct(tokens[j + 1], ".")) {
                j += 2;
                func = tokens[j];
            }
            if (func && func.type === "word" && PRAGMA_TABLE_FUNCS.has(func.value.toLowerCase())) {
                if (isPunct(tokens[j + 1], "(")) {
                    const hit = tableNameAt(tokens, j + 2, ctes, false);
                    if (hit)
                        push(hit.name, "pragma");
                }
            }
            continue;
        }
    }
    return refs;
}
/** 审计用的 SQL 摘要：去掉字符串字面量，最多 300 字，避免把业务数据写进审计。 */
export function sqlPreview(sql, max = 300) {
    let out = "";
    for (const token of tokenize(sql)) {
        const piece = token.type === "string" ? "?" : token.value;
        const next = out ? out + (token.type === "punct" ? piece : " " + piece) : piece;
        if (next.length > max)
            return next.slice(0, max) + "…";
        out = next;
    }
    return out;
}
