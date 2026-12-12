/**
 * 自动化引擎（宿主内置模块）统一出口。
 *
 * 原先由 packages/addons/automation 插件提供的服务端能力现在归宿主：
 * 规则表仍由 core schema 建，action 调用与宿主 schedule 服务由调用方注入。
 */
export { createAutomation, } from "./engine.js";
export { registerAutomationActions, AUTOMATION_DOMAIN, } from "./actions.js";
export { setClock, bindClock, now, newId, parseJson, tx, ruleRow, runRow, metaGet, metaSet, } from "./db.js";
export { zoneParts, weekdayOf, nextDailyAt, validTimeZone, localTimeText, } from "./time.js";
export { DENIED, DENIED_PATTERNS, isDenied, validActionName, normalizeAllowedList, checkAction, } from "./whitelist.js";
export { pickPath, render, conditionPass, normalizeTrigger, normalizeCondition, normalizeAction, nextAt, bad, plainObject, } from "./rule.js";
export { createActionExecutor, } from "./exec-action.js";
export { MAX_PROMPT, MAX_TITLE, recordSummary, createAgentBridge, } from "./agent-bridge.js";
export { TIMING_KINDS, TARGET_KINDS, normalizeTiming, normalizeTarget, normalizeAgent, createAgentRules, } from "./exec-agent.js";
