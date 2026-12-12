"use strict";
// 内容窄档（≤519）：单列内容卡 + 底面板筛选 + push 详情，具体正文在 frame.cjs。
var frame = require("./frame.cjs");

module.exports = function ItemsNarrow(props) {
  return frame(props, "single");
};
