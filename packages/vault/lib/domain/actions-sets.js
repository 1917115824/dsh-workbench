/**
 * 集合与后台写入 action：分组 ⊃ 集合 ⊃ 凭据三层里属于集合的部分。
 * 与 actions.js 分文件只为把单个文件保持在 600 行以内；契约不拆。
 */
export function registerSetActions({ api, sets, groups, vault, only, KINDS }) {
  /** 保存集合时一并处理的凭据：{ id } 挂已有，{ name, kinds, secret } 新建后挂上。 */
  const SECRETS_INPUT = {
    type: "array",
    description:
      "保存集合时一并处理的凭据：已有凭据传 { id } 直接挂上；新凭据传 { name, kinds, secret, meta? } 在本机加密保存后挂上（同名视为更新）。",
    items: {
      type: "object",
      properties: {
        id: { type: "string", description: "已有凭据 id（与 name 二选一）" },
        name: { type: "string", description: "新凭据名称，1–100 字（新凭据必填）" },
        kinds: { type: "array", items: { type: "string", enum: KINDS }, description: "新凭据类型，至少一个（新凭据必填）" },
        secret: { type: "string", description: "新凭据明文，只在内存加密后落库" },
        meta: { type: "object", description: "新凭据备注，如用户名" },
        note: { type: "string", description: "这条凭据在这个集合下的备注，最多 200 字" },
      },
      additionalProperties: false,
    },
  };

  function attachSecrets(setId, items) {
    if (!Array.isArray(items) || !items.length) return [];
    const ids = [];
    for (const item of items) {
      if (!item || typeof item !== "object") throw new Error("secrets 的每一项必须是对象");
      if (item.id) {
        const exists = api.db
          .prepare("SELECT 1 FROM vault_secret WHERE id = ? AND deleted_at IS NULL")
          .get(String(item.id));
        if (!exists) throw new Error("集合已保存，但凭据不存在：" + item.id);
        sets.linkSecret(setId, String(item.id), item.note);
        ids.push(String(item.id));
        continue;
      }
      try {
        const result = vault.writeSecretToSet({
          setId,
          name: item.name,
          kinds: item.kinds != null ? item.kinds : item.kind,
          secret: item.secret,
          meta: item.meta,
        });
        if (item.note != null) sets.setSecretNote({ setId, secretId: result.id, note: item.note });
        ids.push(result.id);
      } catch (error) {
        throw new Error(
          "集合已保存，但新建凭据「" + String(item.name || "") + "」失败：" + String((error && error.message) || error),
        );
      }
    }
    return ids;
  }

  api.action("vault.setList", {
    description:
      "只读：凭据集合列表，带凭据数与挂靠分组；可按集合名/描述搜索或按分组过滤。",
    input: {
      type: "object",
      properties: {
        q: { type: "string", description: "按集合名或描述模糊搜索" },
        groupId: { type: "string", description: "只看某个分组下的集合" },
      },
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["ui", "agent", "plugin"], "vault.setList");
      return sets.listSets(args);
    },
  });

  api.action("vault.setGet", {
    description: "只读：单个集合及其凭据清单（id/名称/类型/本集合备注 note/更新时间），不含明文。",
    input: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["ui", "agent", "plugin"], "vault.setGet");
      return sets.getSet(args);
    },
  });

  api.action("vault.setCreate", {
    description:
      "新建凭据集合；集合名全局唯一。",
    input: {
      type: "object",
      properties: {
        name: { type: "string", description: "集合名，1–100 字，全局唯一" },
        description: { type: "string", description: "用途说明" },
        secrets: SECRETS_INPUT,
      },
      required: ["name"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["ui"], "vault.setCreate");
      const set = sets.createSet(args);
      const ids = attachSecrets(set.id, args.secrets);
      return ids.length ? Object.assign({}, set, { secrets: ids }) : set;
    },
  });

  api.action("vault.setUpdate", {
    description: "改集合的名称/描述；改名不影响已有凭据（归属不进 AAD）。",
    input: {
      type: "object",
      properties: {
        id: { type: "string" },
        name: { type: "string" },
        description: { type: "string" },
        secrets: SECRETS_INPUT,
      },
      required: ["id"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["ui"], "vault.setUpdate");
      const set = sets.updateSet(args);
      const ids = attachSecrets(set.id, args.secrets);
      return ids.length ? Object.assign({}, set, { secrets: ids }) : set;
    },
  });

  api.action("vault.setDelete", {
    description: "软删集合：只解除与分组、凭据的关联，凭据本身保留。",
    input: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["ui"], "vault.setDelete");
      return sets.deleteSet(args.id);
    },
  });

  function pluginBoundOrThrow(args, ctx, action) {
    only(ctx, ["ui", "plugin"], action);
    if ((ctx && ctx.origin) === "plugin") assertSetInBoundGroups(args, args.setId);
  }

  api.action("vault.setAttachSecret", {
    description: "把一条凭据加进集合（幂等）；plugin 只能操作自己已绑定组下的集合。",
    input: {
      type: "object",
      properties: {
        setId: { type: "string" },
        secretId: { type: "string" },
        note: { type: "string", description: "这条凭据在这个集合下的备注，最多 200 字；不传则不动已有备注" },
        subjectType: { type: "string", description: "plugin 调用时必填" },
        subjectId: { type: "string", description: "plugin 调用时必填" },
      },
      required: ["setId", "secretId"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      pluginBoundOrThrow(args, ctx, "vault.setAttachSecret");
      const row = api.db
        .prepare("SELECT 1 FROM vault_secret WHERE id = ? AND deleted_at IS NULL")
        .get(String(args.secretId || ""));
      if (!row) throw new Error("凭据不存在：" + args.secretId);
      const res = sets.linkSecret(args.setId, args.secretId, args.note);
      return {
        ok: true,
        setId: String(args.setId),
        secretId: String(args.secretId),
        existing: res.existing,
        noted: Boolean(res.noted),
      };
    },
  });

  api.action("vault.setSecretNote", {
    description: "改「某条凭据在某个集合下」的备注（只改关联行，不碰凭据本身，也不重新加密）。",
    input: {
      type: "object",
      properties: {
        setId: { type: "string" },
        secretId: { type: "string" },
        note: { type: "string", description: "新备注，trim 后最多 200 字；空串表示清空" },
      },
      required: ["setId", "secretId", "note"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["ui"], "vault.setSecretNote");
      return sets.setSecretNote(args);
    },
  });

  api.action("vault.setDetachSecret", {
    description: "把一条凭据移出集合（幂等），凭据本身保留。",
    input: {
      type: "object",
      properties: {
        setId: { type: "string" },
        secretId: { type: "string" },
        subjectType: { type: "string", description: "plugin 调用时必填" },
        subjectId: { type: "string", description: "plugin 调用时必填" },
      },
      required: ["setId", "secretId"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      pluginBoundOrThrow(args, ctx, "vault.setDetachSecret");
      return sets.unlinkSecret(args.setId, args.secretId);
    },
  });

  api.action("vault.groupAttachSet", {
    description: "把一个集合挂到分组下（幂等），组内凭据可见性随集合扩展。",
    input: {
      type: "object",
      properties: { groupId: { type: "string" }, setId: { type: "string" } },
      required: ["groupId", "setId"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["ui"], "vault.groupAttachSet");
      return sets.linkGroupSet(args.groupId, args.setId);
    },
  });

  api.action("vault.groupDetachSet", {
    description: "把集合从分组下摘掉（幂等）；其它分组仍在用则不影响。",
    input: {
      type: "object",
      properties: { groupId: { type: "string" }, setId: { type: "string" } },
      required: ["groupId", "setId"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["ui"], "vault.groupDetachSet");
      return sets.unlinkGroupSet(args.groupId, args.setId);
    },
  });

  function boundGroups(args) {
    const subjectType = String(args.subjectType || "");
    const subjectId = String(args.subjectId || "");
    if (!subjectType || !subjectId) throw new Error("subjectType 与 subjectId 必填");
    const result = groups.bindingsOf({ subjectType, subjectId });
    if (!result.items.length) throw new Error("该对象未绑定任何凭据组，无法写入");
    return result.items;
  }

  /** 插件只能碰自己 subject 已绑定组挂着的集合。 */
  function assertSetInBoundGroups(args, setId) {
    const items = boundGroups(args);
    const visible = new Set();
    for (const item of items) {
      for (const set of sets.setsOfGroup(item.groupId)) visible.add(set.id);
    }
    if (!visible.has(String(setId))) throw new Error("该集合不属于此对象已绑定的凭据组");
    return items;
  }

  /** 在 subject 已绑定组内按名称找集合；找不到就建并把集合挂到唯一的绑定组上。 */
  function ensureSetForSubject(args) {
    const setName = String(args.setName || "").trim();
    if (!setName) throw new Error("setName 必填");
    const items = boundGroups(args);
    if (args.groupId && !items.some((item) => item.groupId === String(args.groupId))) {
      throw new Error("该凭据组未绑定到此对象");
    }
    for (const item of items) {
      const existing = sets.setsOfGroup(item.groupId).find((set) => set.name === setName);
      if (existing) return existing;
    }
    const groupId = args.groupId ? String(args.groupId) : items.length === 1 ? items[0].groupId : "";
    if (!groupId) throw new Error("对象绑定了多个凭据组，需指定 groupId");
    if (!items.some((item) => item.groupId === groupId)) throw new Error("该凭据组未绑定到此对象");
    const created = sets.ensureSet(setName);
    sets.linkGroupSet(groupId, created.id);
    return created;
  }

  api.action("vault.pluginSecretUpsert", {
    description:
      "后台插件写：在自己 subject 已绑定的凭据组内按 setName 幂等建/取集合，再全局按 name 幂等写一条凭据并加入集合；不返回明文。",
    input: {
      type: "object",
      properties: {
        subjectType: { type: "string", description: "业务对象类型，如 site" },
        subjectId: { type: "string", description: "业务对象 id" },
        setName: { type: "string", description: "集合名（业务侧账号 id），组内幂等" },
        groupId: { type: "string", description: "绑定多个组时指定挂靠组，可省略" },
        name: { type: "string", description: "凭据名（全局唯一），如 <accountId> · 密码" },
        kinds: { type: "array", items: { type: "string", enum: KINDS }, description: "凭据类型数组，至少一个，可多选" },
        secret: { type: "string", description: "明文，落库前加密" },
        meta: { type: "object", description: "非敏感元数据，禁止 password/token 等键名" },
      },
      required: ["subjectType", "subjectId", "setName", "name", "secret"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["plugin"], "vault.pluginSecretUpsert");
      const set = ensureSetForSubject(args);
      return vault.writeSecretToSet({ ...args, setId: set.id });
    },
  });

  api.action("vault.pluginSecretDelete", {
    description: "后台插件写：把自己 subject 的某条凭据从指定集合摘出；不再属于任何集合时软删。",
    input: {
      type: "object",
      properties: {
        subjectType: { type: "string" },
        subjectId: { type: "string" },
        setName: { type: "string", description: "集合名（业务侧账号 id）" },
        name: { type: "string" },
      },
      required: ["subjectType", "subjectId", "setName", "name"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["plugin"], "vault.pluginSecretDelete");
      const set = ensureSetForSubject(args);
      return vault.detachSecretFromSet({ setId: set.id, name: args.name });
    },
  });

  api.action("vault.pluginSetGet", {
    description: "后台插件读：取业务侧的集合（按 setName 在自己已绑定的组内查找，返回值含凭据清单与类型），不存在返回空。",
    input: {
      type: "object",
      properties: {
        subjectType: { type: "string" },
        subjectId: { type: "string" },
        setName: { type: "string" },
      },
      required: ["subjectType", "subjectId", "setName"],
      additionalProperties: false,
    },
    execute: (args, ctx) => {
      only(ctx, ["plugin"], "vault.pluginSetGet");
      const setName = String(args.setName || "").trim();
      if (!setName) throw new Error("setName 必填");
      for (const item of boundGroups(args)) {
        const found = sets.setsOfGroup(item.groupId).find((set) => set.name === setName);
        if (found) return { set: found, groupId: item.groupId };
      }
      return { set: null };
    },
  });
}
