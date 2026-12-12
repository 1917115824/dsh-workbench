"use strict";
/**
 * 客户端公共件：实现见 packages/addons/lib/client-common.cjs，仅注入本插件 CSS 前缀。
 * 这里只补工资插件自己的东西：把宿主解析出的形态变体收口成一档档级。
 */

var base = require("../../../lib/client-common.cjs")("wbsal");

/**
 * 形态判定的唯一入口。
 *
 * 量容器盒、按 views[].display 裁决变体是宿主的责任（packages/shell/client/view-outlet.cjs
 * 与 packages/addons/lib/display-variants.cjs）；插件侧只读宿主下发的 props.variant，
 * 不再自己 getBoundingClientRect + ResizeObserver 测宽，也不留第二套数字阈值。
 *
 * 一个尺寸段一个独立壳：narrow（≤519）、compact（≤759）、mid（≤899）、short（矮屏）
 * 各有自己的壳文件与类名；其余（含没命中变体的 "default"）就是宽档。
 */
function levelOf(variant) {
  if (variant === "narrow") return "narrow";
  if (variant === "compact") return "compact";
  if (variant === "mid") return "mid";
  if (variant === "short") return "short";
  return "wide";
}

module.exports = Object.assign({}, base, { levelOf: levelOf });
