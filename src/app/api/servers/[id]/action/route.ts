import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { serversRateLimiter, applyRateLimit } from '@/lib/rate-limit';
import { serverActionSchema } from '@/lib/validations';
import { validateSchema } from '@/lib/validations';
import { controlVps, reinstallVps, getVpsDetails, OvhApiError } from '@/lib/ovh';
import { logger } from '@/lib/logger';

export async function POST(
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
    .select('id, user_id, ovh_service_name, status')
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'جسم الطلب غير صالح' },
      { status: 400 }
    );
  }

  const validation = validateSchema(serverActionSchema, body);
  if (!validation.success) {
    return NextResponse.json(
      { error: 'بيانات غير صالحة', details: validation.errors },
      { status: 400 }
    );
  }

  const { action, templateId } = validation.data;

  if (action === 'reinstall' && !templateId) {
    return NextResponse.json(
      { error: 'معرف القالب مطلوب لإعادة التثبيت' },
      { status: 400 }
    );
  }

  const invalidStates: Record<string, string[]> = {
    start: ['running', 'rebooting', 'installing', 'upgrading'],
    stop: ['stopped', 'stopping', 'installing', 'rebooting'],
    reboot: ['stopped', 'stopping', 'installing', 'rebooting', 'rescued'],
    reinstall: ['installing', 'rebooting'],
  };

  if (invalidStates[action]?.includes(server.status)) {
    return NextResponse.json(
      { error: 'لا يمكن تنفيذ ' + action + ' أثناء حالة ' + server.status },
      { status: 409 }
    );
  }

  try {
    let task;
    let newStatus: string;

    switch (action) {
      case 'start':
        task = await controlVps(server.ovh_service_name, 'start');
        newStatus = 'rebooting';
        break;
      case 'stop':
        task = await controlVps(server.ovh_service_name, 'stop');
        newStatus = 'stopping';
        break;
      case 'reboot':
        task = await controlVps(server.ovh_service_name, 'reboot');
        newStatus = 'rebooting';
        break;
      case 'reinstall':
        task = await reinstallVps(server.ovh_service_name, templateId!);
        newStatus = 'installing';
        break;
      default:
        return NextResponse.json(
          { error: 'إجراء غير معروف' },
          { status: 400 }
        );
    }

    await supabase
      .from('servers')
      .update({ status: newStatus })
      .eq('id', id);

    return NextResponse.json({
      message: 'تم بدء ' + action + ' بنجاح',
      task: {
        id: task.id,
        type: task.type,
        state: task.state,
        progress: task.progress,
        date: task.date,
      },
      newStatus,
    });
  } catch (error) {
    if (error instanceof OvhApiError) {
      logger.error('OVH action error', { error: error.message, action, serverId: id });
      return NextResponse.json(
        { error: 'فشل ' + action + ': ' + error.message },
        { status: error.statusCode >= 400 && error.statusCode < 500 ? error.statusCode : 500 }
      );
    }
    logger.error('Unexpected action error', { error, action, serverId: id });
    return NextResponse.json(
      { error: 'حدث خطأ غير متوقع' },
      { status: 500 }
    );
  }
}