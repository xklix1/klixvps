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
    timeout: 30_000,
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
  data?: Record<string, unknown>
): Promise<T> {
  try {
    const client = getClient();
    const result = await client.requestPromised(method, path, data ?? {});
    return result as T;
  } catch (error) {
    const ovhError = error as { message?: string; statusCode?: number; response?: { message?: string; statusCode?: number } };
    const message = ovhError.response?.message ?? ovhError.message ?? 'OVH API error';
    const statusCode = ovhError.response?.statusCode ?? ovhError.statusCode ?? 500;
    throw new OvhApiError(message, statusCode, ovhError.response);
  }
}

export async function getVpsDetails(serviceName: string): Promise<OVH.VPS> {
  return ovhRequest<OVH.VPS>('GET', '/vps/' + encodeURIComponent(serviceName));
}

export async function getVpsMetrics(
  serviceName: string,
  period: OVH.MonitoringPeriod = 'lastday'
): Promise<{ cpu: OVH.MetricPoint[]; memory: OVH.MetricPoint[]; disk: OVH.DiskMonitoring }> {
  const disks = await ovhRequest<number[]>('GET', '/vps/' + encodeURIComponent(serviceName) + '/disks');
  if (disks.length === 0) {
    throw new OvhApiError('No disks found for VPS', 404);
  }
  const diskId = disks[0];
  const monitoring = await ovhRequest<OVH.DiskMonitoring>(
    'GET',
    '/vps/' + encodeURIComponent(serviceName) + '/disks/' + diskId + '/monitoring',
    { period }
  );
  return { cpu: [], memory: [], disk: monitoring };
}

export async function controlVps(
  serviceName: string,
  action: 'start' | 'stop' | 'reboot'
): Promise<OVH.Task> {
  return ovhRequest<OVH.Task>('POST', '/vps/' + encodeURIComponent(serviceName) + '/' + action);
}

export async function reinstallVps(serviceName: string, templateId: number): Promise<OVH.Task> {
  const payload: OVH.ReinstallRequest = {
    templateId,
    doNotSendPassword: true,
    language: 'en',
  };
  return ovhRequest<OVH.Task>('POST', '/vps/' + encodeURIComponent(serviceName) + '/reinstall', payload as unknown as Record<string, unknown>);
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

export async function provisionNewVps(params: ProvisionVpsParams): Promise<ProvisionVpsResult> {
  const { ovhPlanCode, hostname, datacenter = 'GRA' } = params;

  const cart = await ovhRequest<{ cartId: string }>('POST', '/order/cart', { ovhSubsidiary: 'FR' });
  await ovhRequest('POST', '/order/cart/' + encodeURIComponent(cart.cartId) + '/assign', {});
  const item = await ovhRequest<{ itemId: number }>(
    'POST',
    '/order/cart/' + encodeURIComponent(cart.cartId) + '/vps',
    { planCode: ovhPlanCode, duration: 'P1M', pricingMode: 'default', quantity: 1 }
  );
  await ovhRequest('POST', '/order/cart/' + encodeURIComponent(cart.cartId) + '/item/' + item.itemId + '/configuration', { label: 'vps_datacenter', value: datacenter });
  await ovhRequest('POST', '/order/cart/' + encodeURIComponent(cart.cartId) + '/item/' + item.itemId + '/configuration', { label: 'vps_displayname', value: hostname });
  const checkout = await ovhRequest<{ orderId: number; url: string }>(
    'POST',
    '/order/cart/' + encodeURIComponent(cart.cartId) + '/checkout',
    { autoPayWithPreferredPaymentMethod: true, waiveRetractationPeriod: true }
  );
  return { serviceName: hostname, orderId: checkout.orderId, taskId: 0 };
}

export async function getVpsServiceInfo(serviceName: string): Promise<OVH.Service> {
  return ovhRequest<OVH.Service>('GET', '/vps/' + encodeURIComponent(serviceName) + '/serviceInfos');
}

export async function disableVpsAutoRenew(serviceName: string): Promise<void> {
  await ovhRequest('PUT', '/vps/' + encodeURIComponent(serviceName) + '/serviceInfos', {
    renew: { automatic: false },
  });
}

export async function listVps(): Promise<string[]> {
  return ovhRequest<string[]>('GET', '/vps');
}

export async function getVpsTemplates(serviceName: string): Promise<OVH.Template[]> {
  return ovhRequest<OVH.Template[]>('GET', '/vps/' + encodeURIComponent(serviceName) + '/templates');
}
