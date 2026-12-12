"use strict";
/**
 * 文件导入/导出：都在浏览器本地完成，不经过任何网络。
 * 导入走 FileReader（比 file.text() 兼容性更好，也便于拦超大文件）。
 */
var MAX_IMPORT_BYTES = 20 * 1024 * 1024;

var ACCEPT = [
  ".json",
  ".jsonc",
  ".json5",
  ".jsonl",
  ".ndjson",
  ".txt",
  ".log",
  ".csv",
  ".xml",
  ".yaml",
  ".yml",
].join(",");

function readTextFile(file, limitBytes) {
  var limit = typeof limitBytes === "number" ? limitBytes : MAX_IMPORT_BYTES;
  return new Promise(function (resolve, reject) {
    if (!file) {
      reject(new Error("no-file"));
      return;
    }
    if (typeof file.size === "number" && file.size > limit) {
      reject(new Error("too-big"));
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      resolve(String(reader.result == null ? "" : reader.result));
    };
    reader.onerror = function () {
      reject(new Error("read-failed"));
    };
    reader.readAsText(file);
  });
}

function downloadText(fileName, text, mime) {
  var name = String(fileName || "data.json");
  var blob = new Blob([String(text == null ? "" : text)], { type: mime || "application/json;charset=utf-8" });
  var url = URL.createObjectURL(blob);
  var anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.style.display = "none";
  (document.body || document.documentElement).appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(function () {
    URL.revokeObjectURL(url);
  }, 1000);
}

module.exports = {
  MAX_IMPORT_BYTES: MAX_IMPORT_BYTES,
  ACCEPT: ACCEPT,
  readTextFile: readTextFile,
  downloadText: downloadText,
};
