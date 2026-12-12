/**
 * 多端形态契约：设备能力描述符、视图变体声明与解析结果。
 *
 * 这里只有**类型**，没有实现。运行时实现放在 `packages/addons/lib/display-variants.cjs`：
 * 宿主客户端与各插件客户端都是 esbuild 打出的 CJS 单文件产物，本包是 ESM + TypeScript，
 * CJS 侧无法同步 require 它；写两份必然漂移，所以实现只保留一份，两边共用这里的字段名。
 * 规则与算法说明见 docs/specs/61-多端布局与交互适配方案.md §5.2.1。
 */
/** 宿主按「视图容器盒」量出来并下发给插件的设备能力事实。 */
export interface DisplayDescriptor {
    /** 视图容器宽度（CSS 像素，取整） */
    width: number;
    /** 视图容器高度（CSS 像素，取整） */
    height: number;
    /** 宽高比，两位小数；高度为 0 时为 0 */
    aspect: number;
    orientation: "landscape" | "portrait" | "square";
    pointer: "fine" | "coarse" | "none";
    hover: boolean;
    /** "web" | "android" | "ios" | "darwin" | "win32" 等，宿主探测 */
    platform: string;
    /** 安全区内边距（CSS 像素） */
    safe: {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
}
/** 谓词里单个叶子键能写的取值。 */
export interface DisplayWhenLeaf {
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    minAspect?: number;
    maxAspect?: number;
    orientation?: DisplayDescriptor["orientation"];
    pointer?: DisplayDescriptor["pointer"];
    hover?: boolean;
    /** 单值或数组（数组表示「这几种平台都算命中」，只算一个叶子） */
    platform?: string | readonly string[];
}
/**
 * 一个变体的命中条件。叶子键之间是「且」；`all` 全中、`any` 至少一条命中。
 * 省略整个 `when` 表示无条件命中（兜底变体）。
 */
export type DisplayWhen = DisplayWhenLeaf & {
    all?: readonly DisplayWhen[];
    any?: readonly DisplayWhen[];
};
/** 视图声明的一种形态：满足 when 时用 component 渲染。 */
export interface ViewVariantDecl {
    /** 形态标识，同一视图内唯一；会写到 `data-wb-variant` 上（`<viewId>.<variantId>`） */
    id: string;
    when?: DisplayWhen;
    component: any;
    /** 该形态只是占位提示（例如「建议在宽屏使用」），仍会被渲染，供总览页与市场提示用 */
    unsupported?: boolean;
}
/** 密度档：只改控件尺寸映射，不改结构。 */
export type ViewDensity = "compact" | "comfortable" | "spacious";
/** 变体裁决结果的来源说明，给总览页的解析模拟器看。 */
export type DisplayResolveReason = "matched" | "no-variants" | "no-display" | "no-match";
/** `resolveVariant()` 的返回值。 */
export interface DisplayResolveResult {
    /** 命中的变体 id；回落视图自身组件时为 "default" */
    id: string;
    component: any;
    variant: ViewVariantDecl | null;
    /** 命中路径上的叶子数；回落时为 0 */
    specificity: number;
    /** 在声明数组里的下标；回落时为 -1 */
    index: number;
    unsupported: boolean;
    reason: DisplayResolveReason;
}
