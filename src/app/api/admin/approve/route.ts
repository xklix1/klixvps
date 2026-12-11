import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { adminApproveSchema } from '@/lib/validations';
import { validateSchema } from '@/lib/validations';
import { provisionNewVps, disableVpsAutoRenew, getVpsDetails, OvhApiError, listVps } from '@/lib/ovh';
import { logger } from '@/lib/logger';

export async function POST(request: NextRequest) {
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

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'admin') {
    return NextResponse.json(
      { error: 'غير مصرح. صلاحيات مدير مطلوبة.' },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'جسم الطلب غير صالح' },
      { status: 400 }
    );
  }

  const validation = validateSchema(adminApproveSchema, body);
  if (!validation.success) {
    return NextResponse.json(
      { error: 'بيانات غير صالحة', details: validation.errors },
      { status: 400 }
    );
  }

  const { orderId, action, ovhServiceName: providedOvhServiceName, adminNote } = validation.data;

  const adminSupabase = createAdminClient();

  const { data: order, error: orderError } = await adminSupabase
    .from('orders')
    .select('id, user_id, plan_id, os_template, hostname, status, admin_note')
    .eq('id', orderId)
    .single();

  if (orderError || !order) {
    return NextResponse.json(
      { error: 'الطلب غير موجود' },
      { status: 404 }
    );
  }

  if (order.status !== 'pending_approval') {
    const actionText = action === 'approve' ? 'الموافقة على' : 'رفض';
    return NextResponse.json(
      { error: 'لا يمكن ' + actionText + ' طلب بحالة ' + order.status },
      { status: 409 }
    );
  }

  const { data: plan, error: planError } = await adminSupabase
    .from('plans')
    .select('id, name, ovh_plan_code, price_egp')
    .eq('id', order.plan_id)
    .single();

  if (planError || !plan) {
    return NextResponse.json(
      { error: 'الباقة المرتبطة غير موجودة' },
      { status: 404 }
    );
  }

  if (action === 'reject') {
    const { error: updateError } = await adminSupabase
      .from('orders')
      .update({
        status: 'rejected',
        admin_note: adminNote ?? null,
      })
      .eq('id', orderId)
      .eq('status', 'pending_approval');

    if (updateError) {
      logger.error('Order rejection failed', { updateError, orderId });
      return NextResponse.json(
        { error: 'فشل رفض الطلب' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'تم رفض الطلب',
      orderId,
    });
  }

  const { data: updatedOrder, error: updateError } = await adminSupabase
    .from('orders')
    .update({
      status: 'provisioning',
      admin_note: adminNote ?? null,
    })
    .eq('id', orderId)
    .eq('status', 'pending_approval')
    .select('id')
    .single();

  if (updateError || !updatedOrder) {
    return NextResponse.json(
      { error: 'تم معالجة هذا الطلب بالفعل' },
      { status: 409 }
    );
  }

  try {
    let ovhServiceName: string;
    let ipv4: string | null = null;
    let osName = order.os_template;
    let serverStatus = 'installing';

    if (providedOvhServiceName) {
      const vpsDetails = await getVpsDetails(providedOvhServiceName);
      ovhServiceName = providedOvhServiceName;
      serverStatus = vpsDetails.state;

      const ips = ((vpsDetails as unknown as { ips?: string[] }).ips ?? []);
      ipv4 = ips.find((ip: string) => /^\d+\.\d+\.\d+\.\d+$/.test(ip)) ?? null;

      await disableVpsAutoRenew(ovhServiceName);

      osName = vpsDetails.model?.offer ?? order.os_template;
    } else {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 120_000);

      try {
        const provisionResult = await provisionNewVps({
          ovhPlanCode: plan.ovh_plan_code,
          osTemplate: order.os_template,
          hostname: order.hostname,
          datacenter: 'GRA',
        }, controller.signal);

        await new Promise((resolve) => setTimeout(resolve, 5000));

        let detectedServiceName: string | null = null;
        let attempts = 0;
        const maxAttempts = 20;

        while (!detectedServiceName && attempts < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, 5000));
          attempts++;

          try {
            const allVps = await listVps();
            const matchingVps = allVps.find(name => name.includes(order.hostname));
            if (matchingVps) {
              detectedServiceName = matchingVps;
              break;
            }
          } catch {
            continue;
          }
        }

        if (!detectedServiceName) {
          throw new OvhApiError(
            'Auto-provisioned VPS not detected. Please manually attach using OVH serviceName.',
            501
          );
        }

        const vpsDetails = await getVpsDetails(detectedServiceName);
        ovhServiceName = detectedServiceName;
        serverStatus = vpsDetails.state;

        const ips = ((vpsDetails as unknown as { ips?: string[] }).ips ?? []);
        ipv4 = ips.find((ip: string) => /^\d+\.\d+\.\d+\.\d+$/.test(ip)) ?? null;

        await disableVpsAutoRenew(ovhServiceName);

        osName = vpsDetails.model?.offer ?? order.os_template;
      } finally {
        clearTimeout(timeout);
      }
    }

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    const { error: serverError } = await adminSupabase.from('servers').insert({
      user_id: order.user_id,
      order_id: orderId,
      plan_id: plan.id,
      ovh_service_name: ovhServiceName,
      ipv4,
      os_name: osName,
      status: serverStatus,
      expires_at: expiresAt.toISOString(),
    });

    if (serverError) {
      logger.error('Server insert failed', { serverError, orderId, ovhServiceName });
      await adminSupabase
        .from('orders')
        .update({ status: 'pending_approval' })
        .eq('id', orderId);
      return NextResponse.json(
        { error: 'فشل إنشاء سجل السيرفر' },
        { status: 500 }
      );
    }

    await adminSupabase
      .from('orders')
      .update({ status: 'active' })
      .eq('id', orderId);

    return NextResponse.json({
      message: 'تم الموافقة على الطلب وتفعيل السيرفر بنجاح',
      orderId,
      server: {
        ovhServiceName,
        ipv4,
        status: serverStatus,
      },
    });
  } catch (error) {
    logger.error('Approval error', { error, orderId });

    await adminSupabase
      .from('orders')
      .update({
        status: 'pending_approval',
        admin_note: error instanceof OvhApiError
          ? 'OVH Error: ' + error.message
          : 'حدث خطأ أثناء التفعيل',
      })
      .eq('id', orderId);

    if (error instanceof OvhApiError) {
      return NextResponse.json(
        { error: 'فشل التفعيل: ' + error.message },
        { status: error.statusCode >= 400 && error.statusCode < 500 ? error.statusCode : 500 }
      );
    }

    return NextResponse.json(
      { error: 'حدث خطأ غير متوقع أثناء التفعيل' },
      { status: 500 }
    );
  }
}