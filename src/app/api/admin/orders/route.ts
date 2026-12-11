import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { logger } from '@/lib/logger';

export async function GET(request: NextRequest) {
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

  const { data: orders, error } = await supabase
    .from('orders')
    .select('*, plans:plan_id(*), profiles:user_id(email, full_name)')
    .order('created_at', { ascending: false });

  if (error) {
    logger.error('Admin orders fetch error', { error });
    return NextResponse.json(
      { error: 'فشل جلب الطلبات' },
      { status: 500 }
    );
  }

  return NextResponse.json({ orders: orders ?? [] });
}