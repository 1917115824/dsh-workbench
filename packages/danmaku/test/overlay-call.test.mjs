// 弹幕界面层的 action 调用契约：宿主 /domains/:id/actions/:action 的 action 段必须是
// 完整 action 名（danmaku.theme）。配置读取已改走宿主 wb.configCenterGet（wb-shell 域），
// 不再经过 danmaku.configGet；本测试只守住仍在用的主题上报路径。
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const overlay = require("../client/overlay/mount.cjs");

test("界面层调用 action 时使用完整 action 名", async () => {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = (url, options) => {
    calls.push({ url, options });
    return Promise.resolve({
      status: 200,
      json: () => Promise.resolve({ ok: true, result: {} }),
    });
  };
  try {
    await overlay.call("theme", { colors: {} });
  } finally {
    globalThis.fetch = original;
  }

  assert.equal(calls.length, 1);
  assert.equal(
    calls[0].url,
    "/workbench/api/domains/wb-addon-danmaku/actions/danmaku.theme",
  );
  assert.equal(calls[0].options.method, "POST");
  assert.equal(calls[0].options.headers["content-type"], "application/json");
});

test("SSE 过滤仍用插件 id，而不是 action 名前缀", () => {
  assert.equal(overlay.DOMAIN, "wb-addon-danmaku");
});
