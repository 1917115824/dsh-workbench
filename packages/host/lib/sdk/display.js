/**
 * 多端形态契约：设备能力描述符、视图变体声明与解析结果。
 *
 * 这里只有**类型**，没有实现。运行时实现放在 `packages/addons/lib/display-variants.cjs`：
 * 宿主客户端与各插件客户端都是 esbuild 打出的 CJS 单文件产物，本包是 ESM + TypeScript，
 * CJS 侧无法同步 require 它；写两份必然漂移，所以实现只保留一份，两边共用这里的字段名。
 * 规则与算法说明见 docs/specs/61-多端布局与交互适配方案.md §5.2.1。
 */
export {};
