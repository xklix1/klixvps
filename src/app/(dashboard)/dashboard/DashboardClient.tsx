'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Server, Copy, CheckCircle, Clock, AlertCircle, XCircle, Loader2, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { Separator } from '@/components/ui/Separator';
import { useToast } from '@/components/ui/Toast';
import { formatPriceEGP, formatDateArabic, getTimeUntilExpiration } from '@/lib/utils';
import { copyToClipboard } from '@/lib/clipboard';
import type { ServerWithPlan, OrderWithPlan } from '@/types/database';
import { createBrowserClient } from '@supabase/ssr';

const statusConfig: Record<string, { variant: 'default' | 'success' | 'warning' | 'danger' | 'info'; label: string; dot: boolean }> = {
  running: { variant: 'success', label: 'يعمل', dot: true },
  installing: { variant: 'warning', label: 'جاري التثبيت', dot: true },
  rebooting: { variant: 'warning', label: 'إعادة تشغيل', dot: true },
  stopped: { variant: 'default', label: 'متوقف', dot: true },
  stopping: { variant: 'warning', label: 'جاري الإيقاف', dot: true },
  maintenance: { variant: 'info', label: 'صيانة', dot: true },
  backuping: { variant: 'info', label: 'نسخ احتياطي', dot: true },
  upgrading: { variant: 'warning', label: 'ترقية', dot: true },
  rescued: { variant: 'danger', label: 'وضع الإنقاذ', dot: true },
};

const orderStatusConfig: Record<string, { variant: 'default' | 'success' | 'warning' | 'danger' | 'info'; label: string }> = {
  pending_approval: { variant: 'warning', label: 'قيد المراجعة' },
  provisioning: { variant: 'info', label: 'جاري التفعيل' },
  active: { variant: 'success', label: 'مفعل' },
  rejected: { variant: 'danger', label: 'مرفوض' },
};

interface DashboardClientProps {
  initialServers: ServerWithPlan[];
  initialOrders: OrderWithPlan[];
}

function ServerSkeleton() {
  return (
    <Card className='h-full' padding='lg'>
      <Skeleton className='h-4 w-3/4' />
      <Skeleton className='h-3 w-1/2 mt-2' />
      <div className='mt-4 space-y-3'>
        <Skeleton className='h-10 w-full' />
        <Skeleton className='h-10 w-full' />
        <Skeleton className='h-10 w-full' />
        <Skeleton className='h-10 w-full' />
      </div>
      <Skeleton className='h-10 w-full mt-4' />
    </Card>
  );
}

function OrderSkeleton() {
  return (
    <Card padding='none'>
      <div className='p-6'>
        <Skeleton className='h-6 w-48' />
        <div className='mt-4 grid grid-cols-2 gap-4'>
          <Skeleton className='h-16 w-full' />
          <Skeleton className='h-16 w-full' />
        </div>
      </div>
    </Card>
  );
}

export function DashboardClient({ initialServers, initialOrders }: DashboardClientProps) {
  const { toast } = useToast();
  const [servers, setServers] = useState<ServerWithPlan[]>(initialServers);
  const [orders, setOrders] = useState<OrderWithPlan[]>(initialOrders);
  const [loading, setLoading] = useState(false);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    setIsInitialLoad(false);
  }, []);

  const handleCopyIpv4 = useCallback((ipv4: string, serverName: string) => {
    copyToClipboard(ipv4);
    toast({
      type: 'success',
      title: 'تم النسخ',
      message: 'تم نسخ عنوان IP للسيرفر ' + serverName,
    });
  }, [toast]);

  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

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

      if (serversRes.data) setServers(serversRes.data as ServerWithPlan[]);
      if (ordersRes.data) setOrders(ordersRes.data as OrderWithPlan[]);
    } catch (err) {
      console.error('Refresh error:', err);
      toast({ type: 'error', title: 'فشل التحديث', message: 'تعذر تحديث البيانات' });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const renderEmptyState = (
    icon: React.ReactNode,
    title: string,
    description: string,
    ctaText: string,
    ctaHref: string
  ) => (
    <Card className='text-center py-12 px-8' variant='outlined'>
      <div className='text-slate-500 mb-4'>{icon}</div>
      <h3 className='text-lg font-semibold text-white mb-2'>{title}</h3>
      <p className='text-slate-400 mb-6'>{description}</p>
      <Link
        href={ctaHref}
        onClick={(e) => { e.preventDefault(); window.location.href = ctaHref; }}
      >
        <Button>{ctaText}</Button>
      </Link>
    </Card>
  );

  return (
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8'>
      <div className='mb-8'>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
          <div>
            <h1 className='text-2xl font-bold text-white'>لوحة التحكم</h1>
            <p className='text-slate-400 mt-1'>إدارة سيرفراتك وطلباتك</p>
          </div>
          <Link href='#pricing' onClick={(e) => { e.preventDefault(); window.location.href = '/#pricing'; }}>
            <Button>
              <Plus className='h-4 w-4' />
              طلب VPS جديد
            </Button>
          </Link>
        </div>
      </div>

      <section aria-labelledby='servers-title' className='mb-10'>
        <div className='flex items-center justify-between mb-6'>
          <h2 id='servers-title' className='text-xl font-semibold text-white flex items-center gap-2'>
            <Server className='h-5 w-5 text-brand-400' />
            سيرفراتك النشطة
            {servers.length > 0 && (
              <Badge variant='success' size='sm'>{servers.length}</Badge>
            )}
          </h2>
          <Button variant='ghost' size='sm' onClick={refreshData} loading={loading}>
            <Loader2 className='h-4 w-4' />
            تحديث
          </Button>
        </div>

        {(isInitialLoad || loading) && servers.length === 0 ? (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            <ServerSkeleton />
            <ServerSkeleton />
            <ServerSkeleton />
          </div>
        ) : servers.length === 0 ? (
          renderEmptyState(
            <Server className='h-16 w-16 text-slate-500 mx-auto' />,
            'لا توجد سيرفرات نشطة',
            'ابدأ بطلب أول VPS أوروبي الآن',
            'استعرض الباقات',
            '/#pricing'
          )
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {servers.map((server) => {
              const status = statusConfig[server.status] ?? { variant: 'default', label: server.status, dot: false };
              const timeLeft = getTimeUntilExpiration(server.expires_at);
              return (
                <Card key={server.id} className='h-full group hover:border-brand-500/30 transition-colors' padding='lg'>
                  <div className='flex items-start justify-between mb-4'>
                    <div>
                      <h3 className='font-semibold text-white'>{server.os_name}</h3>
                      <p className='text-sm text-slate-400 mt-1'>{server.plan?.name}</p>
                    </div>
                    <Badge variant={status.variant} dot={status.dot}>{status.label}</Badge>
                  </div>

                  <div className='space-y-3 mb-4'>
                    <div className='flex items-center justify-between p-3 bg-slate-800/50 rounded-lg'>
                      <span className='text-sm text-slate-400'>عنوان IP</span>
                      <div className='flex items-center gap-2'>
                        {server.ipv4 ? (
                          <>
                            <code className='font-mono tabular-nums text-white dir-ltr'>{server.ipv4}</code>
                            <Button
                              variant='ghost'
                              size='sm'
                              onClick={() => handleCopyIpv4(server.ipv4 ?? '', server.os_name)}
                              className='h-8 w-8 p-0'
                              aria-label='نسخ عنوان IP'
                            >
                              <Copy className='h-4 w-4' />
                            </Button>
                          </>
                        ) : (
                          <Badge variant='outline' size='sm'>في انتظار التعيين</Badge>
                        )}
                      </div>
                    </div>

                    <div className='flex items-center justify-between p-3 bg-slate-800/50 rounded-lg'>
                      <span className='text-sm text-slate-400'>نظام التشغيل</span>
                      <span className='font-mono text-sm text-white dir-ltr'>{server.os_name}</span>
                    </div>

                    <div className='flex items-center justify-between p-3 bg-slate-800/50 rounded-lg'>
                      <span className='text-sm text-slate-400'>ينتهي في</span>
                      <span className='font-mono text-sm text-white dir-ltr'>{timeLeft.text}</span>
                    </div>

                    <div className='flex items-center justify-between p-3 bg-slate-800/50 rounded-lg'>
                      <span className='text-sm text-slate-400'>معرف OVH</span>
                      <code className='font-mono text-xs text-slate-300 dir-ltr break-all max-w-[150px]'>{server.ovh_service_name}</code>
                    </div>
                  </div>

                  <Link href={'/dashboard/servers/' + server.id}>
                    <Button className='w-full' variant='outline'>
                      عرض لوحة التحكم
                      <ChevronDown className='h-4 w-4' />
                    </Button>
                  </Link>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      <Separator />

      <section aria-labelledby='orders-title'>
        <h2 id='orders-title' className='text-xl font-semibold text-white flex items-center gap-2 mb-6'>
          <Clock className='h-5 w-5 text-brand-400' />
          الطلبات قيد المراجعة
          {orders.length > 0 && <Badge variant='info' size='sm'>{orders.length}</Badge>}
        </h2>

        {(isInitialLoad || loading) && orders.length === 0 ? (
          <div className='space-y-4'>
            <OrderSkeleton />
            <OrderSkeleton />
          </div>
        ) : orders.length === 0 ? (
          renderEmptyState(
            <Clock className='h-16 w-16 text-slate-500 mx-auto' />,
            'لا توجد طلبات',
            'لم تقم بإنشاء أي طلبات بعد',
            'طلب VPS جديد',
            '/#pricing'
          )
        ) : (
          <div className='space-y-4'>
            {orders.map((order) => {
              const status = orderStatusConfig[order.status] ?? { variant: 'default', label: order.status };
              const isExpanded = expandedOrderId === order.id;
              return (
                <Card key={order.id} className='overflow-hidden' padding='none'>
                  <div className='p-6'>
                    <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
                      <div className='flex items-center gap-4'>
                        <div className='w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center'>
                          <Server className='h-6 w-6 text-brand-400' />
                        </div>
                        <div>
                          <h3 className='font-semibold text-white'>{order.plan?.name}</h3>
                          <p className='text-sm text-slate-400'>
                            <span className='font-mono tabular-nums dir-ltr'>{formatPriceEGP(order.plan?.price_egp ?? 0)}</span> / شهر
                          </p>
                        </div>
                      </div>
                      <div className='flex items-center gap-4'>
                        <Badge variant={status.variant}>{status.label}</Badge>
                        <span className='text-sm text-slate-400'>{formatDateArabic(order.created_at)}</span>
                        <button
                          onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                          className='p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors'
                          aria-expanded={isExpanded}
                          aria-controls={'order-details-' + order.id}
                        >
                          {isExpanded ? <ChevronUp className='h-5 w-5' /> : <ChevronDown className='h-5 w-5' />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div id={'order-details-' + order.id} className='border-t border-slate-800 bg-slate-900/50 p-6 animate-in'>
                      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4'>
                        <div>
                          <p className='text-xs text-slate-400'>نظام التشغيل</p>
                          <p className='font-mono text-sm text-white dir-ltr'>{order.os_template}</p>
                        </div>
                        <div>
                          <p className='text-xs text-slate-400'>اسم المضيف</p>
                          <p className='font-mono text-sm text-white dir-ltr'>{order.hostname}</p>
                        </div>
                        <div>
                          <p className='text-xs text-slate-400'>طريقة الدفع</p>
                          <p className='text-sm text-white capitalize'>{order.payment_method.replace('_', ' ')}</p>
                        </div>
                        <div>
                          <p className='text-xs text-slate-400'>معرف الطلب</p>
                          <p className='font-mono text-xs text-slate-300 dir-ltr break-all'>{order.id}</p>
                        </div>
                      </div>

                      {order.receipt_url && (
                        <div className='mb-4 p-3 bg-slate-800/50 rounded-lg'>
                          <p className='text-xs text-slate-400 mb-2'>إيصال الدفع</p>
                          <Button variant='outline' size='sm' onClick={() => window.open('/api/storage' + order.receipt_url, '_blank')}>
                            معاينة الإيصال
                          </Button>
                        </div>
                      )}

                      {order.admin_note && (
                        <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                          <p className='text-xs text-slate-400 mb-1 flex items-center gap-1'>
                            <AlertCircle className='h-3 w-3' />
                            ملاحظة الإدارة
                          </p>
                          <p className='text-sm text-red-300'>{order.admin_note}</p>
                        </div>
                      )}

                      {order.status === 'rejected' && order.admin_note && (
                        <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
                          <p className='text-xs text-slate-400 mb-1 flex items-center gap-1'>
                            <XCircle className='h-3 w-3' />
                            سبب الرفض
                          </p>
                          <p className='text-sm text-red-300'>{order.admin_note}</p>
                        </div>
                      )}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}