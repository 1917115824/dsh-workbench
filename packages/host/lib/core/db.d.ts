import { DatabaseSync } from "node:sqlite";
/**
 * 打开（或创建）工作台本地库并跑基线 schema。单进程权威，WAL。
 *
 * `log` 可选：宿主在打开库时自己的日志函数还没构造出来，不传就静默；测试传进来可以直接断言迁移日志。
 */
export declare function openDb(file: string, version?: string, log?: (message: string) => void): DatabaseSync;
/** UUIDv7：时间有序主键。demo 简化实现（48bit ms + rand）。 */
export declare function uuidv7(): string;
export declare function monoNow(): number;
