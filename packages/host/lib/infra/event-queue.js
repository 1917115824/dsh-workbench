import { describeDomain } from "./event-queue/describe.js";
import { declarePublishes, declareSubscriptionQuery } from "./event-queue/subscriptions.js";
import { pushEvent } from "./event-queue/publish.js";
import { drain, prune, start, stats, stop } from "./event-queue/consume.js";
import { createState } from "./event-queue/types.js";
/**
 * 建事件队列。宿主只创建一份；测试里可以注入假的 invoke 与时钟。
 */
export function createEventQueue(options) {
    const state = createState(options);
    return {
        push(type, payload, source, publishes, pushOptions) {
            return pushEvent(state, type, payload, source, publishes, pushOptions);
        },
        declare(domain, publishes) {
            declarePublishes(state, domain, publishes);
        },
        /** 声明运行时订阅查询入口（DomainDef.events.subscriptionAction）；重复声明以后者为准。 */
        declareSubscriptionQuery(domain, action) {
            declareSubscriptionQuery(state, domain, action);
        },
        start() {
            start(state);
        },
        stop() {
            stop(state);
        },
        drain() {
            return drain(state);
        },
        prune() {
            prune(state);
        },
        stats() {
            return stats(state);
        },
        describe(domain, events) {
            return describeDomain(state, domain, events);
        },
    };
}
