import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { ordersRateLimiter, applyRateLimit } from '@/lib/rate-limit';
import { checkoutSchema } from '@/lib/validations';
import { validateSchema } from '@/lib/validations';
import { RECEIPT_MAX_SIZE } from '@/lib/constants';
import { logger } from '@/lib/logger';

export async function POST(request: NextRequest) {
  const rateLimitResponse = await applyRateLimit(request, ordersRateLimiter);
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

  const contentType = request.headers.get('content-type') ?? '';
  let body: unknown;

  if (contentType.includes('multipart/form-data')) {
    const formData = await request.formData();
    body = {
      planId: formData.get('planId'),
      osTemplate: formData.get('osTemplate'),
      hostname: formData.get('hostname'),
      paymentMethod: formData.get('paymentMethod'),
      receiptFile: formData.get('receiptFile'),
    };
  } else {
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'جسم الطلب غير صالح' },
        { status: 400 }
      );
    }
  }

  const validation = validateSchema(checkoutSchema, body);
  if (!validation.success) {
    return NextResponse.json(
      { error: 'بيانات غير صالحة', details: validation.errors },
      { status: 400 }
    );
  }

  const { planId, osTemplate, hostname, paymentMethod, receiptFile } = validation.data;

  const { data: plan, error: planError } = await supabase
    .from('plans')
    .select('id, name, ovh_plan_code, price_egp')
    .eq('id', planId)
    .eq('is_active', true)
    .single();

  if (planError || !plan) {
    return NextResponse.json(
      { error: 'الباقة غير موجودة أو غير متاحة' },
      { status: 404 }
    );
  }

  let receiptUrl: string | null = null;
  if (receiptFile instanceof File) {
    if (receiptFile.size > RECEIPT_MAX_SIZE) {
      return NextResponse.json(
        { error: 'حجم الملف يتجاوز الحد المسموح' },
        { status: 400 }
      );
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(receiptFile.type)) {
      return NextResponse.json(
        { error: 'نوع الملف غير مدعوم' },
        { status: 400 }
      );
    }

    const fileExt = receiptFile.type.split('/')[1];
    const fileName = Date.now() + '.' + fileExt;
    const filePath = user.id + '/' + fileName;

    const { error: uploadError } = await supabase.storage
      .from('receipts')
      .upload(filePath, receiptFile, {
        contentType: receiptFile.type,
        upsert: false,
      });

    if (uploadError) {
      logger.error('Receipt upload failed', { uploadError, userId: user.id });
      return NextResponse.json(
        { error: 'فشل رفع الإيصال. يرجى المحاولة مرة أخرى.' },
        { status: 500 }
      );
    }

    receiptUrl = filePath;
  }

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: user.id,
      plan_id: planId,
      os_template: osTemplate,
      hostname,
      payment_method: paymentMethod,
      receipt_url: receiptUrl,
      status: 'pending_approval',
    })
    .select('id, created_at')
    .single();

  if (orderError) {
    logger.error('Order creation failed', { orderError, userId: user.id, planId });
    if (receiptUrl) {
      await supabase.storage.from('receipts').remove([receiptUrl]);
    }
    return NextResponse.json(
      { error: 'فشل إنشاء الطلب. يرجى المحاولة مرة أخرى.' },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      message: 'تم إنشاء الطلب بنجاح. سيتم مراجعته من قبل الإدارة.',
      order: {
        id: order.id,
        createdAt: order.created_at,
      },
    },
    { status: 201 }
  );
}