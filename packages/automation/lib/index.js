/**
 * 自动化兼容保留包（dsh-workbench-automation）。
 *
 * 自动化引擎自宿主 dsh-workbench-host 0.17.0 起已内化，本包不提供任何独立能力，
 * 只保留市场条目与安装入口，避免老配置、老链接 404。
 *
 * 约束：不 registerDomain、不建表、不注册 action、不带 client——带 client 会让插件数
 * 从 12 变 13，并牵连共享控件覆盖断言与文档口径；0.5.1 起 cordis.patch.yml 保持空
 * insert，否则桌面端移除插件时会永远报 `bundle-in-use`。
 *
 * 当前版本：0.5.2（以 package.json 为准）。
 * 版本历史见 CHANGELOG.md。
 */

import { createRequire } from "node:module";

const HERE = createRequire(import.meta.url)("../package.json");
// 源码树里宿主包名是 dsh-workbench，发布树会被 stage-release 改写成 dsh-workbench-host；
// 两个名字都试一次，避免日志里出现「未知」版本。
const HOST_VERSION = (() => {
  const require = createRequire(import.meta.url);
  for (const name of ["dsh-workbench-host", "dsh-workbench"]) {
    try {
      return require(name + "/package.json").version;
    } catch {
      /* 换下一个包名 */
    }
  }
  return "未知";
})();

export const inject = ["workbench"];

export function apply(ctx) {
  const host = ctx?.workbench;
  if (!host) throw new Error("dsh-workbench 未加载：缺少 workbench 服务");
  // 这里只写日志，不注册任何域。宿主侧的「双跑防护」检测的是 wb-addon-automation 域，
  // 本包不注册该域，因此不会误停用宿主内置引擎。
  const since = HOST_VERSION === "未知" ? "" : " " + HOST_VERSION;
  console.info(
    "[automation] 自动化引擎自 dsh-workbench-host" +
      since +
      " 起已内置于宿主，本包（兼容保留包 " +
      HERE.version +
      "）不提供独立能力、不插入任何插件行；宿主需已安装，本包可安全卸载。",
  );
}
