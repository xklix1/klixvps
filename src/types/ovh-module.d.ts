declare module 'ovh' {
  export interface OvhParams {
    endpoint?: string;
    appKey: string;
    appSecret: string;
    consumerKey?: string;
    timeout?: number;
  }

  export interface OvhClient {
    requestPromised(method: string, path: string, params?: Record<string, unknown>): Promise<unknown>;
  }

  function ovh(params: OvhParams): OvhClient;
  export default ovh;
}
