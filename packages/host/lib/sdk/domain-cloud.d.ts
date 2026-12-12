/**
 * 云端字节面句柄：业务域只拿「发请求」的能力，不接触令牌与地址。
 * 凭据、刷新与模式切换都由宿主维护，插件这里只看到是否可用与服务端 origin。
 */
export interface DomainCloudApi {
    /** mode !== "none" 且地址、凭据齐备 */
    available(): boolean;
    mode(): "none" | "private" | "shared";
    /** 已规范化的服务端 origin，可作相对路径的基 */
    baseUrl(): string;
    /** 带鉴权的原始 Response；path 必须以 /v1/ 开头，401 时宿主自动 refresh 一次 */
    fetch(path: string, init?: RequestInit): Promise<Response>;
}
