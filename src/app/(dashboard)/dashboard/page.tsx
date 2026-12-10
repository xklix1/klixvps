import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { createServerClient } from '@/lib/supabase';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DashboardClient } from './DashboardClient';
import type { ServerWithPlan, OrderWithPlan } from '@/types/database';

export const metadata: Metadata = {
  title: 'لوحة التحكم',
  description: 'إدارة سيرفراتك وطلباتك في KLIX',
};

async function getUserData() {
  const supabase = createServerClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { user: null, servers: [], orders: [] };
  }

  const [serversRes, ordersRes] = await Promise.all([
    supabase
      .from('servers')
      .select('*, plans:plan_id(*)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('orders')
      .select('*, plans:plan_id(*)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false }),
  ]);

  const servers = (serversRes.data ?? []) as ServerWithPlan[];
  const orders = (ordersRes.data ?? []) as OrderWithPlan[];

  return { user, servers, orders };
}

export default async function DashboardPage() {
  const { user, servers, orders } = await getUserData();

  if (!user) {
    redirect('/login?redirect=/dashboard');
  }

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <DashboardClient initialServers={servers} initialOrders={orders} />
      </main>
      <Footer />
    </>
  );
}
