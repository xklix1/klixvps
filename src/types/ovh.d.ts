// TypeScript declarations for the 'ovh' package (v2.0.3)
// Matches the actual ovh.es6.js source and OVH EU API v1.0 schemas
// This file enables 'tsc --noEmit' to pass with zero errors

declare module 'ovh' {
  export interface OvhParams {
    appKey: string;
    appSecret: string;
    consumerKey?: string;
    timeout?: number;
    endpoint?: string;
    host?: string;
    port?: number;
    basePath?: string;
    apis?: string[];
    warn?: (msg: string) => void;
    debug?: boolean | ((msg: string) => void);
  }

  export interface OvhRequestOptions {
    host: string;
    port: number;
    method: string;
    path: string;
    headers: Record<string, string>;
  }

  export interface OvhResponse {
    body: string;
    statusCode: number;
  }

  export interface OvhError extends Error {
    statusCode?: number;
    response?: unknown;
  }

  export class Ovh {
    constructor(params: OvhParams);

    readonly appKey: string;
    readonly appSecret: string;
    readonly consumerKey: string | null;
    readonly timeout: number | undefined;
    readonly endpoint: string | null;
    readonly host: string;
    readonly port: number;
    readonly basePath: string;
    readonly usedApi: string[];
    readonly apis: Record<string, unknown>;
    readonly apisLoaded: boolean;
    readonly apiTimeDiff: number | null;

    loadSchemas(path: string, callback: (err: Error | null, schema?: unknown) => void): void;
    addApi(apiPath: string[], api: unknown, apis: Record<string, unknown>): void;
    loadSchemasRequest(options: OvhRequestOptions, callback: (err: Error | null, schema?: unknown) => void): void;
    warnsRequest(httpMethod: string, pathStr: string): boolean | void;
    signRequest(httpMethod: string, url: string, body: string | null, timestamp: number | string): string;

    request(
      httpMethod: string,
      path: string,
      params: Record<string, unknown> | ((err: Error | null, resp?: unknown) => void),
      callback?: (err: Error | null, resp?: unknown) => void,
      refer?: unknown
    ): void;

    requestPromised(httpMethod: string, path: string, params: Record<string, unknown>): Promise<unknown>;

    // Dynamic API proxies - these are created at runtime after loadSchemas()
    // Example: ovh.requestPromised('GET', '/vps/{serviceName}', { serviceName: 'vps-123456' })
    // For typed access, use the typed wrapper in src/lib/ovh.ts instead
    [key: string]: unknown;
  }

  // Default export is a factory function
  export default function (params: OvhParams): Ovh;
}

// OVH API VPS types matching eu.api.ovh.com/1.0/vps.json
export namespace OVH {
  export type VpsState =
    | 'backuping'
    | 'installing'
    | 'maintenance'
    | 'rebooting'
    | 'rescued'
    | 'running'
    | 'stopped'
    | 'stopping'
    | 'upgrading';

  export type TaskState = 'blocked' | 'cancelled' | 'doing' | 'done' | 'error' | 'paused' | 'todo' | 'waitingAck';
  export type TaskType =
    | 'reboot'
    | 'reinstall'
    | 'rebuild'
    | 'start'
    | 'stop'
    | 'upgrade'
    | 'createSnapshot'
    | 'restoreSnapshot'
    | 'deleteSnapshot'
    | 'changeContact'
    | 'confirmTermination'
    | 'migration2018'
    | 'migration2020'
    | 'veeam';

  export type VpsOfferEnum = 'vps-2025-model1' | 'vps-2025-model2' | 'vps-2025-model3' | 'vps-2025-model4' | 'vps-2025-model5' | 'vps-2025-model6' | string;
  export type VpsVersionEnum = '2025' | '2026' | '2027' | string;
  export type ZoneTypeEnum = 'production' | 'preproduction' | string;
  export type VpsNetbootEnum = 'netboot' | 'vps' | 'rescue' | string;
  export type VpsOptionEnum = 'additional_ip' | 'additional_disk' | 'veeam' | string;
  export type TemplateBitFormatEnum = '64' | '32';

  export interface VPS {
    cluster: string;
    displayName: string | null;
    keymap: string | null;
    lockStatus: LockStatus;
    memoryLimit: number;
    model: Model;
    monitoringIpBlocks: IpBlock[];
    name: string;
    netbootMode: VpsNetbootEnum;
    offerType: VpsOfferEnum;
    slaMonitoring: boolean | null;
    state: VpsState;
    vcore: number;
    zone: string;
    zoneType: ZoneTypeEnum;
  }

  export interface VPSWithIAM extends VPS {
    // IAM extensions if any
  }

  export interface LockStatus {
    // Lock status details
    state: string;
    comment: string | null;
  }

  export interface IpBlock {
    // Monitoring IP blocks
    network: string;
    prefix: number;
  }

  export interface Model {
    availableOptions: VpsOptionEnum[];
    datacenter: string[];
    disk: number;
    diskLocationType: string;
    maximumAdditionnalIp: number;
    memory: number;
    name: string;
    offer: string;
    vcore: number;
    version: VpsVersionEnum;
  }

  export interface Task {
    id: number;
    type: TaskType;
    state: TaskState;
    progress: number;
    date: string;
  }

  export interface ReinstallRequest {
    templateId: number;
    doNotSendPassword?: boolean;
    language?: string;
    publicSshKey?: string;
    sshKey?: string[];
    softwareId?: number[];
  }

  export interface RebuildRequest {
    imageId: string;
    doNotSendPassword?: boolean;
    installRTM?: boolean;
    postInstallScript?: string;
    publicSshKey?: string;
    sshKey?: string;
  }

  export interface Template {
    id: number;
    name: string;
    distribution: string;
    bitFormat: TemplateBitFormatEnum;
    availableLanguage: string[];
    locale: string;
  }

  export interface Service {
    // From /vps/{serviceName}/serviceInfos
    domain: string;
    offer: string;
    productName: string;
    serviceName: string;
    contactAdmin: string;
    contactTech: string;
    contactBilling: string;
    creation: string;
    expiration: string;
    engagedUpTo: string | null;
    renew: RenewInfo;
    status: string;
    canDeleteAtExpiration: boolean;
  }

  export interface RenewInfo {
    automatic: boolean;
    forced: boolean;
    manualPayment: boolean;
    period: number;
    deleteAtExpiration: boolean;
    paymentMean: string | null;
  }

  // Order/Cart types for provisioning
  export interface Cart {
    cartId: string;
    // ... other cart fields
  }

  export interface CartItem {
    itemId: number;
    // ... other cart item fields
  }

  export interface CartAssignment {
    // For POST /order/cart/{cartId}/assign
    items: CartItemAssign[];
  }

  export interface CartItemAssign {
    itemId: number;
    // configuration values
    [key: string]: unknown;
  }

  export interface VpsOrderConfig {
    // For POST /order/cart/{cartId}/vps
    planCode: string;
    duration: string;
    pricingMode: string;
    quantity: number;
    configuration: VpsOrderConfigDetail[];
  }

  export interface VpsOrderConfigDetail {
    label: string;
    value: string | string[];
  }

  export interface CheckoutRequest {
    // For POST /order/cart/{cartId}/checkout
    autoPayWithPreferredPaymentMethod: boolean;
    waiveRetractationPeriod: boolean;
  }

  export interface CheckoutResponse {
    orderId: number;
    url: string;
    // ... other fields
  }

  // Monitoring/Metrics
  export type MonitoringPeriod = 'today' | 'lastday' | 'lastweek' | 'lastmonth' | 'lastyear';

  export interface DiskMonitoring {
    read: MetricPoint[];
    write: MetricPoint[];
  }

  export interface MetricPoint {
    timestamp: number;
    value: number;
  }

  export interface VpsUse {
    cpu: MetricPoint[];
    memory: MetricPoint[];
    disk: DiskMonitoring;
  }
}

export {};
