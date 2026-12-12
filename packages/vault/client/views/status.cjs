"use strict";
/**
 * 兜底壳：宿主没有下发 display（旧版宿主或自建预览器）时按宽档渲染。
 *
 * 真正的宽档壳在 views/status/wide.cjs，三档（wide / compact / narrow）各自独立的壳
 * 由 client.src.cjs 的 display 声明挑；这里是「没有任何尺寸信息」时的唯一入口，
 * 不复刻第二份版面，直接复用宽档实现，行为与宽档完全一致。
 */
module.exports = require("./status/wide.cjs");
