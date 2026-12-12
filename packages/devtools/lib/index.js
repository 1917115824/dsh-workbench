/**
 * 开发者工具：宿主侧入口。
 *
 * 这个插件是纯前端工具集：没有数据表、没有 action、没有 Agent 能力，
 * 注册业务域只是为了进「个人工作台」的模块清单与首页卡片；
 * 所有功能都在 client.js 里本地完成（不联网、不落盘），
 * 因此这里不声明 capability / toolActions，也不配置同步与事件。
 * 当前版本：0.4.0（以 package.json 为准）。
 * 版本历史见 CHANGELOG.md。
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pkg = require("../package.json");

export const inject = ["workbench"];

export function apply(ctx) {
  ctx.effect(() => {
    const host = ctx.workbench;
    if (!host || typeof host.registerDomain !== "function") {
      throw new Error("workbench 宿主未就绪：无法注册开发者工具业务域");
    }
    return host.registerDomain({
      id: "wb-addon-devtools",
      title: "开发者工具",
      description: "本地纯前端的开发者小工具：JSON 校验与格式化、编码转换、时间戳换算。",
      // 版本号必须来自 package.json：scripts/audit/audit-addon-version.mjs 会拦住字面量。
      version: pkg.version,
      update: { source: "npm", package: pkg.name },
      category: "other",
      tables: [],
      views: [{ id: "tools", title: { zh: "开发者工具", en: "Dev Tools" } }],
    });
  }, "devtools-domain");
}
