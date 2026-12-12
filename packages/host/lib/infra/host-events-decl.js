/** 宿主在事件里的「来源」标识，也是队列页宿主卡片的 domain。 */
export const HOST_DOMAIN = "host";
/** 系统就绪：所有已注册域（含异步 setup）落定后广播一次。 */
export const HOST_READY_TYPE = "host.ready";
export const HOST_EVENT_DECLS = [
    {
        type: HOST_READY_TYPE,
        description: "系统就绪：已安装的业务域全部注册完毕、异步基础流程也落定后由宿主广播一次（一个进程只有一次）；载荷带已注册域 id、宿主版本与发出时间。",
        mode: "broadcast",
    },
];
/** 配置变更：宿主统一推送，只投给被改动的那一个域。 */
export const CONFIG_CHANGED_TYPE = "host.config-changed";
/**
 * 配置变更事件的定向声明：收件人白名单 = 当前所有声明了配置的域。
 *
 * 队列的 `validateTargets` 只做静态白名单子集校验（不支持通配），所以宿主每登记一份
 * 新的配置声明就重新 declare 一次，白名单跟着已注册的域走，不在代码里硬编码插件 id。
 */
export function configChangedDecl(targets) {
    return {
        type: CONFIG_CHANGED_TYPE,
        description: "配置变更：宿主统一配置中心保存了某个域的配置、恢复了默认值或切换了方案后，只向该域推送一次；载荷带原因、真正变化了的项和当前方案。插件用它刷新内存缓存。",
        mode: "targeted",
        targets: [...new Set(targets.map(String))],
    };
}
