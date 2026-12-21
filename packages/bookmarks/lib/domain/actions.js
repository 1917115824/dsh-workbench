/** 书签 action：读操作允许所有来源，写操作仅 UI 与 agent。 */
const object = (properties, required = []) => ({
  type: "object",
  properties,
  required,
  additionalProperties: false,
});
const str = (description) => ({ type: "string", description });
const num = (description) => ({ type: "number", description });

function requireWriteOrigin(ctx) {
  const origin = ctx && ctx.origin;
  if (origin !== "ui" && origin !== "agent") {
    const error = new Error("该操作只允许在界面或 agent 中执行");
    error.status = 403;
    throw error;
  }
}

export function registerBookmarkActions(api, engine) {
  const action = (name, def) => api.action(name, def);
  const emit = (data) => {
    if (typeof api.emit === "function") api.emit("bookmarks-changed", data);
  };

  action("bookmarks.list", {
    description: "书签列表，可按名称或地址搜索并分页",
    input: object({
      q: str("搜索关键词，匹配名称或地址"),
      limit: num("每页数量，1–200，默认 50"),
      offset: num("偏移量，默认 0"),
    }),
    execute: (args) => engine.list({ q: args.q, limit: args.limit, offset: args.offset }),
  });

  action("bookmarks.get", {
    description: "书签详情",
    input: object({ id: str("书签 id") }, ["id"]),
    execute: (args) => engine.one(args.id),
  });

  action("bookmarks.create", {
    origins: ["ui", "agent"],
    originsDefault: ["ui"],
    description: "新建书签（会写库）；仅 UI 与 agent",
    input: object(
      {
        name: str("书签名称，必填，最长 200 字符"),
        url: str("书签地址，必填，仅支持 http/https"),
        icon: str("书签图标：表情、短文本或 http(s) 图片地址，可选"),
      },
      ["name", "url"],
    ),
    execute: (args, ctx) => {
      requireWriteOrigin(ctx);
      const result = engine.create({ name: args.name, url: args.url, icon: args.icon });
      emit({ op: "create", id: result.id });
      return result;
    },
  });

  action("bookmarks.update", {
    origins: ["ui", "agent"],
    originsDefault: ["ui"],
    description: "修改书签（会写库；只覆盖传入字段）；仅 UI 与 agent",
    input: object(
      {
        id: str("书签 id，必填"),
        name: str("书签名称"),
        url: str("书签地址，仅支持 http/https"),
        icon: str("书签图标：表情、短文本或 http(s) 图片地址"),
      },
      ["id"],
    ),
    execute: (args, ctx) => {
      requireWriteOrigin(ctx);
      const result = engine.update({
        id: args.id,
        name: args.name,
        url: args.url,
        icon: args.icon,
      });
      emit({ op: "update", id: result.id });
      return result;
    },
  });

  action("bookmarks.delete", {
    origins: ["ui", "agent"],
    originsDefault: ["ui"],
    description: "软删除书签（会写库）；仅 UI 与 agent",
    input: object({ id: str("书签 id") }, ["id"]),
    execute: (args, ctx) => {
      requireWriteOrigin(ctx);
      const result = engine.remove(args.id);
      emit({ op: "delete", id: result.id });
      return result;
    },
  });

  action("bookmarks.search", {
    description: "跨域搜索书签，返回标题、地址与更新时间",
    input: object(
      {
        q: str("搜索关键词，匹配名称或地址"),
        limit: num("返回数量，默认 20"),
      },
      ["q"],
    ),
    execute: (args) => engine.search(args.q, { limit: args.limit }),
  });
}
