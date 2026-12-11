import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { createServerClient, createAdminClient } from '@/lib/supabase';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ServerControlClient } from './ServerControlClient';
import type { ServerWithPlan } from '@/types/database';
import { Breadcrumbs, DashboardServerBreadcrumbs } from '@/components/layout/Breadcrumbs';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const supabase = createServerClient();
  const { data: server } = await supabase
    .from('servers')
    .select('hostname, plan_id, plans:plan_id(name)')
    .eq('id', id)
    .single();

  const planRelation = server?.plans as unknown;
  const planName = Array.isArray(planRelation)
    ? (planRelation[0] as { name?: string } | undefined)?.name
    : (planRelation as { name?: string } | null | undefined)?.name;

  return {
    title: server?.hostname ?? 'سيرفر',
    description: 'لوحة تحكم السيرفر - ' + (planName ?? ''),
    robots: { index: false, follow: false },
  };
}

async function getServerData(id: string) {
  const supabase = createServerClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { user: null, server: null };
  }

  const { data: server, error } = await supabase
    .from('servers')
    .select('*, plans:plan_id(*)')
    .eq('id', id)
    .single();

  if (error || !server) {
    return { user, server: null };
  }

  if (server.user_id !== user.id) {
    return { user, server: null };
  }

  return { user, server: server as ServerWithPlan };
}

export default async function ServerPage({ params }: PageProps) {
  const { id } = await params;
  const { user, server } = await getServerData(id);

  if (!user) {
    redirect('/login?redirect=/dashboard/servers/' + id);
  }

  if (!server) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8'>
          <DashboardServerBreadcrumbs serverName={server.os_name} />
        </div>
        <ServerControlClient initialServer={server} />
      </main>
      <Footer />
    </>
  );
}