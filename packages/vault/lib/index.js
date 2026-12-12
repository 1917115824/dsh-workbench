/**
 * wb-addon-vault：独立凭据保险箱域。
 * 明文只在 UI reveal 或 plugin lease 时短暂出现；agent 永远拿不到。
 * 当前版本：0.8.1（以 package.json 为准）。
 * 版本历史见 CHANGELOG.md。
 */
import { ensureSchema, bindClock, SCHEMA_VERSION } from "./db/db.js";
import { createRequire } from "node:module";

// 版本号只认 package.json：首页插件卡读的就是这里注册的 version。
const ADDON_VERSION = createRequire(import.meta.url)("../package.json").version;
import { createVault } from "./domain/vault.js";
import { createGroups } from "./domain/groups.js";
import { registerVaultActions } from "./domain/actions.js";

export const name = "dsh-workbench-vault";
export const inject = ["workbench"];

export function apply(ctx) {
  const host = ctx.workbench;
  if (!host) throw new Error("wb-addon-vault 依赖 workbench 宿主");
  ctx.effect(() => host.registerDomain(createDomain(host)), "vault-domain");
}

export function createDomain(host) {
  let vault = null;
  let groups = null;
  let schemas = [];

  return {
    id: "wb-addon-vault",
    title: "凭据保险箱",
    description: "集中保存密码、授权码与 token；按分组授权给业务模块，加密落库、密文可同步。",
    version: ADDON_VERSION,
    // 更新来源：宿主「插件」页按它查新版本并安装（只认官方 npm registry）。
    update: { source: "npm", package: "dsh-workbench-vault" },
    category: "assets",
    // 表声明：名字之外还给出中文名与掩码列。宿主统一「数据」页按这份声明只读浏览，
    // 密文列一律在输出层打码（掩码口径只此一处，不再有插件侧的 dataQuery）。
    tables: [
      {
        name: "vault_header",
        // 保险箱各表都随加密同步，但不进备份：备份刻意不含密文与 KDF 参数（backupKey: null）。
        persistence: "persistent",
        backupKey: null,
        label: "保险箱头",
        desc: "主口令指纹、盐值与包裹的密钥",
        sort: "id",
        columns: [
          { name: "salt", label: "盐值", mask: true },
          { name: "wrapped_dek", label: "包裹的密钥", mask: true },
          { name: "passphrase_fp", label: "主口令指纹" },
        ],
      },
      { name: "vault_device", persistence: "persistent", backupKey: null },
      { name: "vault_group", persistence: "persistent", backupKey: null },
      {
        name: "vault_secret",
        persistence: "persistent",
        backupKey: null,
        label: "凭据",
        desc: "名称、元信息与加密后的密文",
        sort: "created_at",
        columns: [
          { name: "name", label: "名称" },
          { name: "ciphertext", label: "密文", mask: true },
          { name: "meta", label: "元信息" },
        ],
      },
      { name: "vault_set", persistence: "persistent", backupKey: null },
      { name: "vault_secret_kind", persistence: "persistent", backupKey: null },
      { name: "vault_group_set", persistence: "persistent", backupKey: null },
      { name: "vault_set_secret", persistence: "persistent", backupKey: null },
      { name: "vault_binding", persistence: "persistent", backupKey: null },
      { name: "vault_subject_type", persistence: "persistent", backupKey: null },
      { name: "vault_secret_usage", persistence: "persistent", backupKey: null },
      // 重建时保留旧凭据才会写入的旧口令包裹：只留本机，声明为 ephemeral 就永不进云同步与备份。
      {
        name: "vault_header_legacy",
        persistence: "ephemeral",
        backupKey: null,
        label: "旧口令包裹",
        desc: "重建时保留旧凭据才会写入的旧主口令包裹，只留本机，用于以后想起旧主口令时恢复",
        columns: [
          { name: "salt", label: "盐值", mask: true },
          { name: "wrapped_dek", label: "包裹的密钥", mask: true },
          { name: "passphrase_fp", label: "旧主口令指纹" },
        ],
      },
    ],
    // 事件授权清单：解锁成功后通知订阅方（邮件插件据此立刻同步一轮）。
    events: {
      publishes: [
        { type: "vault.unlocked", description: "保险箱解锁成功：只需知道「刚解开」的插件订阅它，载荷带 at 时间戳" },
      ],
    },
    sync: {
      tables: [
        {
          name: "vault_header",
          uniqueKeys: [["id"]],
          uniquePolicy: "lww",
          // 表结构版本号只属于本机：同步表里的 vault_header 被整行覆盖时，远端更高的
          // schema_version 会被写进本机，随后版本门控的结构迁移就永远不再执行（缺列报错）。
          // 入站一律收口到本机结构版本，远端传来的更高版本只当数据，不采纳。
          normalizeIncoming: ({ row }) => ({
            ...row,
            schema_version: Math.min(Number(row.schema_version) || SCHEMA_VERSION, SCHEMA_VERSION),
          }),
        },
        { name: "vault_secret", uniqueKeys: [["id"], ["name"]], uniquePolicy: "lww-tombstone" },
        { name: "vault_group", uniqueKeys: [["id"], ["name"]], uniquePolicy: "lww-tombstone" },
        {
          name: "vault_binding",
          uniqueKeys: [["id"], ["subject_type", "subject_id", "group_id"]],
          uniquePolicy: "lww-tombstone",
        },
        { name: "vault_subject_type", uniqueKeys: [["id"], ["type"]], uniquePolicy: "lww-tombstone" },
        { name: "vault_set", uniqueKeys: [["id"], ["name"]], uniquePolicy: "lww-tombstone" },
        {
          name: "vault_secret_kind",
          uniqueKeys: [["id"], ["secret_id", "kind"]],
          uniquePolicy: "lww-tombstone",
        },
        {
          name: "vault_group_set",
          uniqueKeys: [["id"], ["group_id", "set_id"]],
          uniquePolicy: "lww-tombstone",
        },
        {
          name: "vault_set_secret",
          uniqueKeys: [["id"], ["set_id", "secret_id"]],
          uniquePolicy: "lww-tombstone",
        },
      ],
    },
    // 贡献声明：保险箱往「条目操作」插槽里挂「凭据分组」（见 client/views/slot-bind-site-groups.cjs）。
    // 站点用 slotHosts 提供落点；站点没装时 capabilities 会写「暂无落点」，不会静默不显示。
    slots: ["item.actions"],
    views: [
      { id: "status", title: "保险箱", icon: "shield" },
      { id: "secrets", title: "凭据", icon: "key" },
      { id: "sets", title: "凭据集", icon: "layers" },
      { id: "groups", title: "凭据集组", icon: "folder" },
      { id: "config", title: "设置", icon: "sliders" },
    ],
    capability: {
      summary:
        "保存连接器/站点需要的密码、手机号、证件号与 token；凭据集组挂凭据集，凭据集只装凭据，账号本身也是一条凭据（kind=account），一条凭据可同时有多种类型，明文只向 UI 或 plugin 租约暴露。",
      records: [
        {
          kind: "set",
          table: "vault_set",
          title: "凭据集",
          description:
            "凭据容器，一个凭据集能挂到多个凭据集组，也能装多条凭据，删除只断关联；不再区分账号/普通凭据集，账号作为 kind=account 的凭据放入凭据集。",
          when: ["同一个业务账号要复用多条凭据", "一份凭据要给多个凭据集组使用"],
          primaryAction: "vault.setList",
        },
        {
          kind: "secret",
          table: "vault_secret",
          title: "凭据",
          description: "一条加密凭据（密码/账号/手机号/证件号/token），可同时有多个类型，可加入多个凭据集，列表只显示名称、类型与备注。",
          when: ["需要保存邮箱密码或授权码", "连接器要绑定一个 token", "想在 agent 面前隐藏明文"],
          primaryAction: "vault.secretCreate",
        },
        {
          kind: "group",
          table: "vault_group",
          title: "凭据集组",
          description: "把多条凭据收成一组，业务对象通过 vault_binding 关联到组，而不是逐条绑定。",
          when: ["一个站点/邮箱要复用多条凭据", "按用途（邮件、订阅、支付）归类"],
          primaryAction: "vault.groupCreate",
        },
      ],
      fields: [
        { name: "name", type: "string", description: "唯一名称" },
        {
          name: "kinds",
          type: "string[]",
          description: "凭据类型，至少一个，可多选：password/account/phone/id_card/token/app_password/text/other（八类；account=账号/登录名，token 覆盖 Token 与 API Key，旧值 api_key 按 token 处理，text=整段文本，可含换行与空行）",
        },
        { name: "groupId", type: "string", description: "所属凭据集组，可空；写入时自动挂到该组的默认凭据集" },
        { name: "setId", type: "string", description: "直接指定所属凭据集，优先于 groupId" },
        { name: "meta", type: "object", description: "非敏感备注（用户名、URL、过期提醒）" },
      ],
      notFor: ["浏览器密码自动填充", "跨设备同步明文", "给 agent 读取明文"],
      notes: [
        "主口令是保险箱唯一的解锁因子：口令本身不落库、不上云，上云的只是用它包裹后的 DEK；所有设备都必须输入同一个主口令，指纹（passphraseHint）可用来核对。",
        "vault_header/vault_secret/vault_group/vault_set/vault_group_set/vault_set_secret/vault_binding/vault_subject_type 随云同步；last_used_at 与空闲超时只留本机。",
        "同步上去的是 KDF 参数与密文，云端没有口令也解不开；换机重新输入同一个主口令即可解锁。",
        "备份仍不导出密文，换机靠同步或重新录入。",
        "旧版分组的直属凭据在首次解锁时迁移进「<组名> · 默认」集合；站点专属类型收口为通用类型。",
        "0.5.0 起集合账号曾用 DEK 加密在 vault_set.account；0.6.0 起该列取消，存量账号在解锁后转成 kind=account 的凭据。",
        "0.8.0 起新增 text 类型（整段文本），只有它能开「多行」内容格式；多行标记存 vault_secret.meta.multiline，只是界面提示，换行由密文本身保留，改它不重加密。",
        "0.6.0 起类型存在 vault_secret_kind 关联表，一条凭据可多类型；AAD 只绑 id 与名称，改类型/归属不重加密，改名称才重加密；schema_version 升到 6 时在解锁后自动迁移，两端插件都升到 0.6.0 才能正确读写。",
        "0.6.1 起界面上标签页只叫「集合」；「集合」与「数据」页在保险箱未解锁时不显示任何集合、凭据或表数据，只显示锁定提示卡。",
        "0.7.36 起界面术语改为「凭据集」与「凭据集组」（一个容器装凭据 / 一组凭据集）；标识符、action 名与表名不变，本条之前的旧叫法都是当时的记录。",
        "0.7.0 起只用主口令解锁（不再有 device key 与自动解锁模式）；忘记主口令无法恢复，只能重新录入凭据；各设备的主口令必须一致，状态页显示的 8 位指纹可用来核对。",
        "重建时可选择「保留旧凭据」：只换主口令不清内容，旧口令包裹快照进本机的 vault_header_legacy（声明为 ephemeral，不入云、不备份）；旧内容在换成新钥匙后读不出明文，等以后想起旧主口令再恢复。vault_header_legacy 不属于同步范围。",
        "0.7.21 起锁定页提供「忘记主口令 → 重建保险箱」：需要手输确认短语「重置保险箱」并设置新主口令；服务端把全部凭据/集合/分组软删（墓碑随同步推上去），同一行 header 换新盐与新包裹、passphrase_rev 加一，其它设备下次解锁会提示主口令已更换。破坏性、不可撤销。",
      ],
    },
    setup(api) {
      ensureSchema(api.db);
      bindClock(() => api.now());
      vault = createVault({ db: api.db, log: api.log });
      groups = createGroups({ db: api.db });
      // 2026-12 起不再自证 Action 清单：宿主「Action 权限」页直接读注册表（actions.list）。
      registerVaultActions(api, vault, groups);
      const origTool = api.tool.bind(api);
      api.tool = (toolName, def) => origTool(toolName, def);
      void host;
    },
    exportData() {
      return {
        formatVersion: 1,
        exportedAt: new Date().toISOString(),
        note: "保险箱密文与 KDF 参数不进入备份；换机请重新输入口令（或等云同步），不要靠备份还原密文。",
        secrets: [],
        groups: [],
        bindings: [],
      };
    },
    importData() {
      return 0;
    },
  };
}
