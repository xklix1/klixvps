import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { serversRateLimiter, applyRateLimit } from '@/lib/rate-limit';
import { getVpsDetails, getVpsMetrics, OvhApiError } from '@/lib/ovh';
import { logger } from '@/lib/logger';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const rateLimitResponse = await applyRateLimit(request, serversRateLimiter);
  if (rateLimitResponse) return rateLimitResponse;

  const supabase = createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json(
      { error: 'غير مصرح. يرجى تسجيل الدخول.' },
      { status: 401 }
    );
  }

  const { data: server, error: serverError } = await supabase
    .from('servers')
    .select('id, user_id, ovh_service_name, ipv4, status, os_name')
    .eq('id', id)
    .single();

  if (serverError || !server) {
    return NextResponse.json(
      { error: 'السيرفر غير موجود' },
      { status: 404 }
    );
  }

  if (server.user_id !== user.id) {
    return NextResponse.json(
      { error: 'غير مصرح بالوصول لهذا السيرفر' },
      { status: 403 }
    );
  }

  let needsDbUpdate = false;
  let updatedStatus = server.status;
  let updatedIpv4 = server.ipv4;

  if (server.status === 'installing' || server.status === 'rebooting' || !server.ipv4) {
    try {
      const vpsDetails = await getVpsDetails(server.ovh_service_name);
      updatedStatus = vpsDetails.state;
      needsDbUpdate = true;

      if (vpsDetails.state === 'running' && !server.ipv4) {
        const ips = ((vpsDetails as unknown as { ips?: string[] }).ips ?? []);
        const ipv4 = ips.find((ip: string) => /^\d+\.\d+\.\d+\.\d+$/.test(ip));
        if (ipv4) {
          updatedIpv4 = ipv4;
        }
      }
    } catch (error) {
      if (error instanceof OvhApiError) {
        logger.error('OVH sync error', { error: error.message, serverId: id });
      } else {
        logger.error('Unexpected sync error', { error, serverId: id });
      }
    }
  }

  if (needsDbUpdate && (updatedStatus !== server.status || updatedIpv4 !== server.ipv4)) {
    await supabase
      .from('servers')
      .update({
        status: updatedStatus,
        ipv4: updatedIpv4,
      })
      .eq('id', id);
  }

  let metrics: { cpu: Array<{ timestamp: number; value: number }>; memory: Array<{ timestamp: number; value: number }>; disk: { read: Array<{ timestamp: number; value: number }>; write: Array<{ timestamp: number; value: number }> } };
  try {
    metrics = await getVpsMetrics(server.ovh_service_name, 'lastday');
  } catch (error) {
    if (error instanceof OvhApiError) {
      logger.error('Metrics fetch error', { error: error.message, serverId: id });
    }
    metrics = { cpu: [], memory: [], disk: { read: [], write: [] } };
  }

  const latestCpu = metrics.cpu.length > 0 ? (metrics.cpu[metrics.cpu.length - 1]?.value ?? 0) : 0;
  const latestMemory = metrics.memory.length > 0 ? (metrics.memory[metrics.memory.length - 1]?.value ?? 0) : 0;
  const latestDiskRead = metrics.disk.read.length > 0 ? (metrics.disk.read[metrics.disk.read.length - 1]?.value ?? 0) : 0;
  const latestDiskWrite = metrics.disk.write.length > 0 ? (metrics.disk.write[metrics.disk.write.length - 1]?.value ?? 0) : 0;

  return NextResponse.json({
    server: {
      id: server.id,
      status: updatedStatus,
      ipv4: updatedIpv4,
      osName: server.os_name,
    },
    metrics: {
      cpu: {
        current: Math.round(latestCpu * 100) / 100,
        history: metrics.cpu.slice(-60).map((p) => ({
          timestamp: p.timestamp,
          value: Math.round(p.value * 100) / 100,
        })),
      },
      memory: {
        current: Math.round(latestMemory * 100) / 100,
        history: metrics.memory.slice(-60).map((p) => ({
          timestamp: p.timestamp,
          value: Math.round(p.value * 100) / 100,
        })),
      },
      disk: {
        read: {
          current: latestDiskRead,
          history: metrics.disk.read.slice(-60).map((p) => ({
            timestamp: p.timestamp,
            value: p.value,
          })),
        },
        write: {
          current: latestDiskWrite,
          history: metrics.disk.write.slice(-60).map((p) => ({
            timestamp: p.timestamp,
            value: p.value,
          })),
        },
      },
    },
  });
}
