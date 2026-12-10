// Server-only OVHcloud EU typed wrapper
// Throws if imported in client context

import ovh from 'ovh';
import type { OVH } from '@/types/ovh';

if (typeof window !== 'undefined') {
  throw new Error('OVH client is server-only. Import only in API routes, server actions, or middleware.');
}

const requiredEnv = [
  'OVH_ENDPOINT',
  'OVH_APP_KEY',
  'OVH_APP_SECRET',
  'OVH_CONSUMER_KEY',
] as const;

let cachedClient: ReturnType<typeof ovh> | null = null;

function getClient() {
  if (cachedClient) return cachedClient;
  for (const key of requiredEnv) {
    if (!process.env[key]) {
      throw new Error('Missing required environment variable: ' + key);
    }
  }
  cachedClient = ovh({
    endpoint: process.env.OVH_ENDPOINT as string,
    appKey: process.env.OVH_APP_KEY as string,
    appSecret: process.env.OVH_APP_SECRET as string,
    consumerKey: process.env.OVH_CONSUMER_KEY as string,
    timeout: 15_000,
  });
  return cachedClient;
}

export class OvhApiError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
    public readonly response?: unknown
  ) {
    super(message);
    this.name = 'OvhApiError';
  }
}

async function ovhRequest<T>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  path: string,
  data?: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  try {
    const client = getClient();
    const promise = client.requestPromised(method, path, data ?? {}) as Promise<T>;

    if (!signal) return promise;

    return Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        const abortHandler = () => reject(new OvhApiError('OVH request aborted', 499));
        signal.addEventListener('abort', abortHandler, { once: true });
        promise.finally(() => signal.removeEventListener('abort', abortHandler));
      }),
    ]);
  } catch (error) {
    const ovhError = error as { message?: string; statusCode?: number; response?: { message?: string; statusCode?: number } };
    const message = ovhError.response?.message ?? ovhError.message ?? 'OVH API error';
    const statusCode = ovhError.response?.statusCode ?? ovhError.statusCode ?? 500;
    throw new OvhApiError(message, statusCode, ovhError.response);
  }
}

export async function getVpsDetails(serviceName: string, signal?: AbortSignal): Promise<OVH.VPS> {
  return ovhRequest<OVH.VPS>('GET', '/vps/' + encodeURIComponent(serviceName), undefined, signal);
}

export async function getVpsMetrics(
  serviceName: string,
  period: OVH.MonitoringPeriod = 'lastday',
  signal?: AbortSignal
): Promise<{ cpu: OVH.MetricPoint[]; memory: OVH.MetricPoint[]; disk: OVH.DiskMonitoring }> {
  const disks = await ovhRequest<number[]>('GET', '/vps/' + encodeURIComponent(serviceName) + '/disks', undefined, signal);
  if (disks.length === 0) {
    throw new OvhApiError('No disks found for VPS', 404);
  }
  const diskId = disks[0];
  const monitoring = await ovhRequest<OVH.DiskMonitoring>(
    'GET',
    '/vps/' + encodeURIComponent(serviceName) + '/disks/' + diskId + '/monitoring',
    { period },
    signal
  );
  return { cpu: [], memory: [], disk: monitoring };
}

export async function controlVps(
  serviceName: string,
  action: 'start' | 'stop' | 'reboot',
  signal?: AbortSignal
): Promise<OVH.Task> {
  return ovhRequest<OVH.Task>('POST', '/vps/' + encodeURIComponent(serviceName) + '/' + action, undefined, signal);
}

export async function reinstallVps(serviceName: string, templateId: number, signal?: AbortSignal): Promise<OVH.Task> {
  const payload: OVH.ReinstallRequest = {
    templateId,
    doNotSendPassword: true,
    language: 'en',
  };
  return ovhRequest<OVH.Task>('POST', '/vps/' + encodeURIComponent(serviceName) + '/reinstall', payload as unknown as Record<string, unknown>, signal);
}

export interface ProvisionVpsParams {
  ovhPlanCode: string;
  osTemplate: string;
  hostname: string;
  datacenter?: string;
}

export interface ProvisionVpsResult {
  serviceName: string;
  orderId: number;
  taskId: number;
}

export async function provisionNewVps(params: ProvisionVpsParams, signal?: AbortSignal): Promise<ProvisionVpsResult> {
  const { ovhPlanCode, hostname, datacenter = 'GRA' } = params;

  const cart = await ovhRequest<{ cartId: string }>('POST', '/order/cart', { ovhSubsidiary: 'FR' }, signal);
  await ovhRequest('POST', '/order/cart/' + encodeURIComponent(cart.cartId) + '/assign', {}, signal);
  const item = await ovhRequest<{ itemId: number }>(
    'POST',
    '/order/cart/' + encodeURIComponent(cart.cartId) + '/vps',
    { planCode: ovhPlanCode, duration: 'P1M', pricingMode: 'default', quantity: 1 },
    signal
  );
  await ovhRequest('POST', '/order/cart/' + encodeURIComponent(cart.cartId) + '/item/' + item.itemId + '/configuration', { label: 'vps_datacenter', value: datacenter }, signal);
  await ovhRequest('POST', '/order/cart/' + encodeURIComponent(cart.cartId) + '/item/' + item.itemId + '/configuration', { label: 'vps_displayname', value: hostname }, signal);
  const checkout = await ovhRequest<{ orderId: number; url: string }>(
    'POST',
    '/order/cart/' + encodeURIComponent(cart.cartId) + '/checkout',
    { autoPayWithPreferredPaymentMethod: true, waiveRetractationPeriod: true },
    signal
  );
  return { serviceName: hostname, orderId: checkout.orderId, taskId: 0 };
}

export async function getVpsServiceInfo(serviceName: string, signal?: AbortSignal): Promise<OVH.Service> {
  return ovhRequest<OVH.Service>('GET', '/vps/' + encodeURIComponent(serviceName) + '/serviceInfos', undefined, signal);
}

export async function disableVpsAutoRenew(serviceName: string, signal?: AbortSignal): Promise<void> {
  await ovhRequest('PUT', '/vps/' + encodeURIComponent(serviceName) + '/serviceInfos', {
    renew: { automatic: false },
  }, signal);
}

export async function listVps(signal?: AbortSignal): Promise<string[]> {
  return ovhRequest<string[]>('GET', '/vps', undefined, signal);
}

export async function getVpsTemplates(serviceName: string, signal?: AbortSignal): Promise<OVH.Template[]> {
  return ovhRequest<OVH.Template[]>('GET', '/vps/' + encodeURIComponent(serviceName) + '/templates', undefined, signal);
}