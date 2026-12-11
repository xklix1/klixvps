import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { createServerClient, createAdminClient } from '@/lib/supabase';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AdminPanelClient } from './AdminPanelClient';
import type { OrderWithProfile } from '@/types/database';
import { logger } from '@/lib/logger';

export const metadata: Metadata = {
  title: 'لوحة الإدارة',
  description: 'إدارة الطلبات والمستخدمين في KLIX',
};

async function getAdminData() {
  const supabase = createServerClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { user: null, isAdmin: false, orders: [] };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'admin') {
    return { user, isAdmin: false, orders: [] };
  }

  const adminSupabase = createAdminClient();
  const { data: orders, error } = await adminSupabase
    .from('orders')
    .select('*, plans:plan_id(*), profiles:user_id(email, full_name)')
    .order('created_at', { ascending: false });

  if (error) {
    logger.error('Admin orders fetch error', { error });
    return { user, isAdmin: true, orders: [] };
  }

  return { user, isAdmin: true, orders: orders as OrderWithProfile[] };
}

export default async function AdminPage() {
  const { user, isAdmin, orders } = await getAdminData();

  if (!user) {
    redirect('/login?redirect=/admin');
  }

  if (!isAdmin) {
    redirect('/dashboard');
  }

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <AdminPanelClient initialOrders={orders} />
      </main>
      <Footer />
    </>
  );
}
