'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { 
  Server, Copy, CheckCircle, Clock, AlertCircle, XCircle, Loader2, 
  ArrowLeft, Play, StopCircle, RotateCcw, HardDrive, Cpu, Activity,
  Shield, Terminal, Download
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { Modal } from '@/components/ui/Modal';
import { Select, type SelectOption } from '@/components/ui/Select';
import { Skeleton } from '@/components/ui/Skeleton';
import { Separator } from '@/components/ui/Separator';
import { useToast } from '@/components/ui/Toast';
import { formatPriceEGP, formatDateArabic, getTimeUntilExpiration } from '@/lib/utils';
import { copyToClipboard } from '@/lib/clipboard';
import type { ServerWithPlan } from '@/types/database';
import { OS_TEMPLATES } from '@/lib/constants';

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

interface ServerControlClientProps {
  initialServer: ServerWithPlan;
}

export function ServerControlClient({ initialServer }: ServerControlClientProps) {
  const { toast } = useToast();
  const [server, setServer] = useState<ServerWithPlan>(initialServer);
  const [metrics, setMetrics] = useState<{
    cpu: { current: number; history: Array<{ timestamp: number; value: number }> };
    memory: { current: number; history: Array<{ timestamp: number; value: number }> };
    disk: {
      read: { current: number; history: Array<{ timestamp: number; value: number }> };
      write: { current: number; history: Array<{ timestamp: number; value: number }> };
    };
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [reinstallOpen, setReinstallOpen] = useState(false);
  const [reinstallTemplate, setReinstallTemplate] = useState<(typeof OS_TEMPLATES)[number]>(OS_TEMPLATES[0]);
  const [pollingInterval, setPollingInterval] = useState<ReturnType<typeof setInterval> | null>(null);

  const fetchMetrics = useCallback(async () => {
    try {
      const response = await fetch('/api/servers/' + server.id + '/metrics');
      if (!response.ok) throw new Error('Failed to fetch metrics');
      const data = await response.json();
      setMetrics(data.metrics);
      if (data.server) {
        setServer((prev) => ({ ...prev, status: data.server.status, ipv4: data.server.ipv4 }));
      }
    } catch (err) {
      console.error('Metrics fetch error:', err);
    }
  }, [server.id]);

  const shouldPoll = server.status === 'installing' || server.status === 'rebooting' || !server.ipv4;

  useEffect(() => {
    fetchMetrics();
    
    if (shouldPoll) {
      const interval = setInterval(fetchMetrics, 10000);
      setPollingInterval(interval);
      return () => clearInterval(interval);
    }
    
    if (pollingInterval) {
      clearInterval(pollingInterval);
      setPollingInterval(null);
    }
  }, [fetchMetrics, shouldPoll]);

  const handleAction = async (action: 'start' | 'stop' | 'reboot') => {
    setActionLoading(action);
    try {
      const response = await fetch('/api/servers/' + server.id + '/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'فشل الإجراء');
      }
      
      setServer((prev) => ({ ...prev, status: data.newStatus }));
      toast({ type: 'success', title: 'تم', message: data.message });
    } catch (err) {
      toast({ type: 'error', title: 'فشل', message: err instanceof Error ? err.message : 'حدث خطأ' });
    } finally {
      setActionLoading(null);
      fetchMetrics();
    }
  };

  const handleReinstall = async () => {
    setActionLoading('reinstall');
    try {
      const templateId = OS_TEMPLATES.indexOf(reinstallTemplate) + 1;
      const response = await fetch('/api/servers/' + server.id + '/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reinstall', templateId }),
      });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'فشل إعادة التثبيت');
      }
      
      setServer((prev) => ({ ...prev, status: data.newStatus }));
      toast({ type: 'success', title: 'تم', message: 'بدأ إعادة تثبيت النظام' });
      setReinstallOpen(false);
    } catch (err) {
      toast({ type: 'error', title: 'فشل', message: err instanceof Error ? err.message : 'حدث خطأ' });
    } finally {
      setActionLoading(null);
      fetchMetrics();
    }
  };

  const handleCopyIp = () => {
    if (server.ipv4) {
      void copyToClipboard(server.ipv4);
      toast({ type: 'success', title: 'تم النسخ', message: 'تم نسخ عنوان IP' });
    }
  };

  const timeLeft = getTimeUntilExpiration(server.expires_at);

  return (
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8'>
      <div className='mb-8'>
        <Link href='/dashboard' className='inline-flex items-center gap-2 text-slate-400 hover:text-white mb-4 transition-colors'>
          <ArrowLeft className='h-5 w-5' />
          العودة للوحة التحكم
        </Link>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
          <div>
            <h1 className='text-2xl font-bold text-white'>{server.ovh_service_name}</h1>
            <p className='text-slate-400 mt-1'>{server.plan?.name} • <span dir='ltr' className='font-mono'>{server.os_name}</span></p>
          </div>
          <div className='flex items-center gap-3'>
            <Badge variant={statusConfig[server.status]?.variant ?? 'default'} dot={statusConfig[server.status]?.dot ?? false} className='text-sm'>
              {statusConfig[server.status]?.label ?? server.status}
            </Badge>
            {shouldPoll && (
              <Badge variant='info' className='text-sm animate-pulse'>
                <Loader2 className='h-3 w-3 mr-1 animate-spin' />
                تحديث تلقائي
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        <div className='lg:col-span-2 space-y-6'>
          <Card padding='lg'>
            <h2 className='text-lg font-semibold text-white mb-6 flex items-center gap-2'>
              <Server className='h-5 w-5 text-brand-400' />
              معلومات السيرفر
            </h2>
            
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='p-4 bg-slate-800/50 rounded-lg'>
                <p className='text-xs text-slate-400 mb-1'>عنوان IP</p>
                <div className='flex items-center gap-2'>
                  {server.ipv4 ? (
                    <>
                      <code className='font-mono tabular-nums text-white dir-ltr break-all'>{server.ipv4}</code>
                      <Button variant='ghost' size='sm' onClick={handleCopyIp} aria-label='نسخ IP'>
                        <Copy className='h-4 w-4' />
                      </Button>
                    </>
                  ) : (
                    <Badge variant='outline' size='sm'>في انتظار التعيين</Badge>
                  )}
                </div>
              </div>

              <div className='p-4 bg-slate-800/50 rounded-lg'>
                <p className='text-xs text-slate-400 mb-1'>نظام التشغيل</p>
                <p className='font-mono text-sm text-white dir-ltr'>{server.os_name}</p>
              </div>

              <div className='p-4 bg-slate-800/50 rounded-lg'>
                <p className='text-xs text-slate-400 mb-1'>ينتهي في</p>
                <p className='font-mono text-sm text-white dir-ltr'>{timeLeft.text}</p>
              </div>

              <div className='p-4 bg-slate-800/50 rounded-lg'>
                <p className='text-xs text-slate-400 mb-1'>معرف OVH</p>
                <code className='font-mono text-xs text-slate-300 dir-ltr break-all'>{server.ovh_service_name}</code>
              </div>

              <div className='p-4 bg-slate-800/50 rounded-lg'>
                <p className='text-xs text-slate-400 mb-1'>الباقة</p>
                <p className='font-medium text-white'>{server.plan?.name}</p>
              </div>

              <div className='p-4 bg-slate-800/50 rounded-lg'>
                <p className='text-xs text-slate-400 mb-1'>السعر الشهري</p>
                <p className='font-mono tabular-nums text-white dir-ltr'>{formatPriceEGP(server.plan?.price_egp ?? 0)}</p>
              </div>
            </div>
          </Card>

          <Card padding='lg'>
            <div className='flex items-center justify-between mb-6'>
              <h2 className='text-lg font-semibold text-white flex items-center gap-2'>
                <Activity className='h-5 w-5 text-brand-400' />
                موارد النظام (آخر 24 ساعة)
              </h2>
              <Button variant='ghost' size='sm' onClick={fetchMetrics} loading={loading}>
                <RotateCcw className='h-4 w-4' />
                تحديث
              </Button>
            </div>

            {metrics ? (
              <div className='space-y-6'>
                <div>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='flex items-center gap-2'>
                      <Cpu className='h-5 w-5 text-blue-400' />
                      <span className='font-medium text-white'>استخدام المعالج (CPU)</span>
                    </div>
                    <span className='font-mono tabular-nums text-white dir-ltr'>{metrics.cpu.current.toFixed(1)}%</span>
                  </div>
                  <Progress value={metrics.cpu.current} max={100} size='md' variant={metrics.cpu.current > 80 ? 'danger' : metrics.cpu.current > 60 ? 'warning' : 'default'} showLabel />
                </div>

                <div>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='flex items-center gap-2'>
                      <HardDrive className='h-5 w-5 text-green-400' />
                      <span className='font-medium text-white'>استخدام الذاكرة (RAM)</span>
                    </div>
                    <span className='font-mono tabular-nums text-white dir-ltr'>{metrics.memory.current.toFixed(1)}%</span>
                  </div>
                  <Progress value={metrics.memory.current} max={100} size='md' variant={metrics.memory.current > 80 ? 'danger' : metrics.memory.current > 60 ? 'warning' : 'success'} showLabel />
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <div>
                    <div className='flex items-center justify-between mb-2'>
                      <div className='flex items-center gap-2'>
                        <Download className='h-5 w-5 text-yellow-400' />
                        <span className='font-medium text-white'>قراءة القرص</span>
                      </div>
                      <span className='font-mono tabular-nums text-white dir-ltr text-xs'>{metrics.disk.read.current.toFixed(0)} KB/s</span>
                    </div>
                    <Progress value={Math.min(metrics.disk.read.current / 10000, 100)} max={100} size='sm' variant='default' />
                  </div>
                  <div>
                    <div className='flex items-center justify-between mb-2'>
                      <div className='flex items-center gap-2'>
                        <Download className='h-5 w-5 text-orange-400' />
                        <span className='font-medium text-white'>كتابة القرص</span>
                      </div>
                      <span className='font-mono tabular-nums text-white dir-ltr text-xs'>{metrics.disk.write.current.toFixed(0)} KB/s</span>
                    </div>
                    <Progress value={Math.min(metrics.disk.write.current / 10000, 100)} max={100} size='sm' variant='default' />
                  </div>
                </div>
              </div>
            ) : (
              <div className='space-y-4'>
                <Skeleton className='h-20 w-full' variant='rectangular' />
                <Skeleton className='h-20 w-full' variant='rectangular' />
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <Skeleton className='h-20 w-full' variant='rectangular' />
                  <Skeleton className='h-20 w-full' variant='rectangular' />
                </div>
              </div>
            )}
          </Card>
        </div>

        <div className='space-y-6'>
          <Card padding='lg'>
            <h2 className='text-lg font-semibold text-white mb-6 flex items-center gap-2'>
              <Terminal className='h-5 w-5 text-brand-400' />
              إجراءات الطاقة
            </h2>
            
            <div className='space-y-3'>
              <Button
                className='w-full justify-start gap-3'
                variant={server.status === 'stopped' ? 'primary' : 'outline'}
                size='lg'
                onClick={() => handleAction('start')}
                disabled={actionLoading !== null || server.status === 'installing' || server.status === 'rebooting' || server.status === 'running'}
              >
                <Play className='h-5 w-5' />
                <div className='text-right'>
                  <p className='font-medium'>تشغيل السيرفر</p>
                  <p className='text-xs text-slate-400'>يبدأ تشغيل السيرفر المتوقف</p>
                </div>
              </Button>

              <Button
                className='w-full justify-start gap-3'
                variant='outline'
                size='lg'
                onClick={() => handleAction('reboot')}
                disabled={actionLoading !== null || server.status !== 'running'}
              >
                <RotateCcw className='h-5 w-5' />
                <div className='text-right'>
                  <p className='font-medium'>إعادة تشغيل</p>
                  <p className='text-xs text-slate-400'>إعادة تشغيل نظيفة للسيرفر</p>
                </div>
              </Button>

              <Button
                className='w-full justify-start gap-3'
                variant='outline'
                size='lg'
                onClick={() => handleAction('stop')}
                disabled={actionLoading !== null || server.status !== 'running'}
              >
                <StopCircle className='h-5 w-5' />
                <div className='text-right'>
                  <p className='font-medium'>إيقاف السيرفر</p>
                  <p className='text-xs text-slate-400'>يوقف السيرفر بأمان</p>
                </div>
              </Button>
            </div>

            {actionLoading && (
              <div className='mt-4 p-3 bg-brand-500/10 border border-brand-500/20 rounded-lg flex items-center gap-3'>
                <Loader2 className='h-5 w-5 animate-spin text-brand-400' />
                <span className='text-sm text-brand-300'>جاري تنفيذ ' + actionLoading + '...</span>
              </div>
            )}
          </Card>

          <Card padding='lg'>
            <h2 className='text-lg font-semibold text-white mb-6 flex items-center gap-2'>
              <Shield className='h-5 w-5 text-red-400' />
              إعادة تثبيت النظام
            </h2>
            
            <div className='space-y-3'>
              <p className='text-sm text-slate-400'>
                <AlertCircle className='h-4 w-4 inline mr-1' />
                هذا الإجراء سيحذف جميع البيانات على السيرفر ولا يمكن التراجع عنه.
              </p>
              <Button
                className='w-full justify-start gap-3'
                variant='destructive'
                size='lg'
                onClick={() => setReinstallOpen(true)}
                disabled={actionLoading !== null}
              >
                <AlertCircle className='h-5 w-5' />
                <div className='text-right'>
                  <p className='font-medium'>إعادة تثبيت النظام</p>
                  <p className='text-xs text-slate-300'>اختيار قالب نظام تشغيل جديد</p>
                </div>
              </Button>
            </div>
          </Card>

          <Card padding='lg' variant='outlined'>
            <h2 className='text-lg font-semibold text-white mb-4 flex items-center gap-2'>
              <Download className='h-5 w-5 text-brand-400' />
              روابط سريعة
            </h2>
            <div className='space-y-2'>
              <a href={'ssh://root@' + server.ipv4} className='flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors'>
                <Terminal className='h-5 w-5 text-slate-400' />
                <span className='text-sm text-white'>SSH Connection</span>
              </a>
              <a href={'https://' + server.ipv4} target='_blank' rel='noopener' className='flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors'>
                <Shield className='h-5 w-5 text-slate-400' />
                <span className='text-sm text-white'>OVH Manager</span>
              </a>
            </div>
          </Card>
        </div>
      </div>

      <Modal
        isOpen={reinstallOpen}
        onClose={() => setReinstallOpen(false)}
        title='إعادة تثبيت النظام'
        description='اختر قالب نظام التشغيل الجديد. سيتم مسح جميع البيانات على السيرفر.'
        size='md'
      >
        <div className='space-y-4'>
          <Select
            label='نظام التشغيل'
            name='reinstallTemplate'
            value={reinstallTemplate}
            onChange={(e) => setReinstallTemplate(e.target.value as (typeof OS_TEMPLATES)[number])}
            options={OS_TEMPLATES.map((os) => ({ value: os, label: os }))}
            placeholder='اختر نظام التشغيل'
          />
          <p className='text-sm text-red-400 flex items-center gap-1'>
            <AlertCircle className='h-4 w-4' />
            تأكيد: أنا أفهم أن هذا سيحذف جميع البيانات نهائياً
          </p>
          <div className='flex gap-3 pt-4'>
            <Button variant='outline' className='flex-1' onClick={() => setReinstallOpen(false)}>
              إلغاء
            </Button>
            <Button variant='destructive' className='flex-1' onClick={handleReinstall} loading={actionLoading === 'reinstall'}>
              تأكيد إعادة التثبيت
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}