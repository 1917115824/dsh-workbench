# 开发者工具插件 CHANGELOG

> 包名：`dsh-workbench-devtools`；当前版本：0.5.1（以 `package.json` 为准）。
> 源码入口 `lib/index.js` 只保留用途与当前版本，版本历史统一记录在这里；此后发版只追加本文件，不再往源码写版本史。

## 0.5.1 — 2026-12-10

随宿主 0.35.23 全量发版统一升一个补丁版本，无功能变更。

## 0.5.0 — 2026-12-09

- 窄屏 v2 重做 tools 视图（按 `docs/specs/narrow/devtools.md`）：首屏改成工具清单（单列/两列
  工具卡 + 顶栏搜索），点工具进单工具全屏（返回 + 工具名 +「⋯」更多菜单，不再桌面双栏硬压）。
- 壳内宽度分档清零：拆成 wide/mid/compact/narrow 四个独立壳（`client/views/tools/shell-*.cjs`），
  结构切换只靠 `display` 变体声明（最窄档写最后）；壳里不再出现任何视口判断，像素细节只用
  `[data-wb-lt*]` 属性与容器查询。
- ≤519 单列卡 + 贴底执行条；520–759 两列卡 + 贴顶执行条（分屏窄窗离底边远）；760–899 保留
  rail 双栏但输入/结果改上下堆叠；≥900 桌面双栏并排。
- 状态分层：当前工具、输入草稿、执行状态、滚动位置全在壳之上（`client/ui/session.cjs` 会话层），
  换档不重发工具清单、不丢草稿；执行中/失败统一用共享 `state-panel` 表达（三件套文案 + 重试）。
- 新增共享垫片改动配套的窄屏真渲染测试 `test/narrow-render.test.mjs`；四档截图存
  `docs/验收截图/narrow/devtools/`。

## 0.4.4 — 2026-12-07

- 客户端产物改用宿主共享层：开发工具各单元 import 的共享控件（`packages/addons/lib/*.cjs`）不再
  各打一份，构建期换成读 `window.__WB_SHARED__` 的小壳（缺表/缺模块/版本不匹配都显式报错）。
  行为不变，体积明显下降；本轮改动只发生在产物侧，源码视图没有语义变化。
## 0.4.3 — 2026-12-07

- 下拉控件收口：bcrypt/rsa/xml/json/convert 各单元的参数下拉改用共享下拉 `lib/dropdown-select.cjs`。
  选项列表统一由 `packages/addons/lib/dropdown-select.cjs` 绘制（主题 token、键盘可达、
  窄档弹层不溢出），`onChange` 仍收原生形状事件，调用方无需改读值方式。

## 0.4.2 — 2026-12-06

- 侧栏与双栏在窄档改由宿主宽度阶梯属性驱动：把 `@media(max-width:Npx)` 换成宿主编译出的 `[data-wb-ltN]`，
  阈值只在宿主 `packages/shell/client/display.cjs` 的宽度阶梯里出现一次，插件不再自己判断视口。

## 0.4.1 — 2026-12-06

- 输入框、下拉与编辑器焦点统一走 `:focus-visible`，共享基类补上 2px accent 描边，键盘聚焦时看得见落点。

## 0.4.0 — 2026-12-06
- 把 CSV、TSV、TXT 三个独立单元与「格式互转」合并成一个「格式互转」单元：左侧选源格式，右侧列出全部可转换目标，点选即出结果。
- 新增 `units/convert/model.cjs` 统一模型层（value / table 两种模型），六种格式两两可达；TXT 分隔符、首行表头等选项在合并后仍然保留。
- 删除 `units/csv`、`units/tsv`、`units/txt` 三个菜单，侧栏顺序调整为 JSON、格式互转、XML 格式化、编码转换、加密工具、时间戳。
- JSON → XML 在顶层不是单键对象时自动套 `<root>` 元素，避免常见对象无法转换。
- 新增 `test/convert.test.mjs` 8 个用例，覆盖六格式两两、往返、自动套根、表格选项与错误分支。

## 0.3.0 — 2026-12-06
- 新增 CSV ↔ JSON、TSV ↔ JSON / CSV、TXT ↔ JSON 三个表格互转单元，共用 `units/shared/table.cjs` 内核。
- 表格内核支持 RFC 4180 引号（含换行单元格）、多字符分隔符、首行表头开关与单元格类型还原（数字/布尔/null/嵌套 JSON）。
- TXT 单元支持预设分隔符与自定义分隔符（最多 3 个字符，默认英文逗号），符合「每行一条 JSON 对象、字段可指定分隔符」的口径。
- 新增 `test/table.test.mjs` 7 个用例，覆盖引号往返、TSV⇄CSV、键并集、类型还原与异常输入。

## 0.2.0 — 2026-12-06
- 新增加密工具分组：哈希 / HMAC、AES/DES 加解密、RSA 密钥对、bcrypt 哈希、密码生成器五个单元。
- 哈希单元自研 MD5、SHA-1、SHA-224/256、SHA-384/512、SHA-3（Keccak-512）与 RIPEMD-160，支持 Hex/Base64/Base64url/Binary 四种输出与 HMAC。
- AES/DES 沿用 CryptoJS 的 OpenSSL 带盐格式（MD5 版 EVP_BytesToKey），与 `openssl enc -md md5` 互通；3DES 自研 BigInt 实现。
- RSA 用 WebCrypto 生成，私钥输出 PKCS#1、公钥输出 SPKI，可直接交给 node/openssl 使用。
- bcrypt 引入运行时依赖 `bcryptjs`；密码生成器用 `crypto.getRandomValues` 并给出熵与强度分级。

## 0.1.2 — 2026-12-06

- 新增「XML 格式化」单元：`client/units/xml/xml.cjs` 零依赖解析（声明、DOCTYPE、注释、CDATA、PI、属性、实体），支持按缩进重排与压缩，错误定位到行/列；配套视图 `client/units/xml/index.cjs`。
- 新增「格式互转」单元：`client/units/convert/yaml.cjs` 的 YAML 子集解析与输出（块映射/序列、流式写法、块标量、注释、类型推断，锚点与标签明确报不支持），支持 YAML→JSON、JSON→YAML、XML→JSON、JSON→XML 四个方向，并可用「结果转回左侧」来回核对。
- 侧栏「数据格式」分组新增两个单元入口，补充中英文案与 `code` 图标；结构图登记 4 个新文件。

## 0.1.1 — 2026-12-06

- 按新的仓库规范补齐：新增 `CHANGELOG.md` 并把版本史写在文件头；`lib/index.js` 只保留用途与当前版本。
- 拆分 JSON 引擎：`client/units/json/syntax.cjs`（语法基元）、`parser.cjs`（解析器）、`engine.cjs`（序列化与格式化），单文件从 705 行降到 422 行，满足手写源 ≤600 行。
- 在 `scripts/structure-map.json` 登记 `devtools/lib`、`devtools/client` 两个作用域及全部源文件，`pnpm test:structure` / `pnpm audit:structure` 覆盖本插件。

## 0.1.0 — 2026-12-06

- 首个版本：本地 JSON 校验与格式化、编码转换（base64/url）、时间戳换算；纯前端、不联网、不写库、不留历史。
