/**
 * createTask 的实现已搬到 ../kernel.js（幂等写入口，按 dedupeKey 复用已有任务）。
 * 保留本文件的导出面，历史调用点（含测试脚本）不需要跟着改。
 */
export { createTask } from "../kernel.js";
