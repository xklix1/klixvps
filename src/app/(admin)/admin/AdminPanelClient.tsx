'use client';

import { useState, useCallback, useEffect } from 'react';
import { 
  FileImage, Copy, CheckCircle, Clock, AlertCircle, XCircle, Loader2, 
  Eye, EyeOff, Shield, User, CreditCard, MoreHorizontal, ChevronDown, ChevronUp
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { Separator } from '@/components/ui/Separator';
import { useToast } from '@/components/ui/Toast';
import { formatPriceEGP, formatDateArabic } from '@/lib/utils';
import { copyToClipboard } from '@/lib/clipboard';
import type { OrderWithProfile } from '@/types/database';
import { createBrowserClient } from '@supabase/ssr';

const orderStatusConfig: Record<string, { variant: 'default' | 'success' | 'warning' | 'danger' | 'info'; label: string }> = {
  pending_approval: { variant: 'warning', label: 'قيد المراجعة' },
  provisioning: { variant: 'info', label: 'جاري التفعيل' },
  active: { variant: 'success', label: 'مفعل' },
  rejected: { variant: 'danger', label: 'مرفوض' },
};

interface AdminPanelClientProps {
  initialOrders: OrderWithProfile[];
}

export function AdminPanelClient({ initialOrders }: AdminPanelClientProps) {
  const { toast } = useToast();
  const [orders, setOrders] = useState<OrderWithProfile[]>(initialOrders);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [receiptUrl, setReceiptUrl] = useState<string | null>(null);
  
  const [approveModalOpen, setApproveModalOpen] = useState(false);
  const [approveOrderId, setApproveOrderId] = useState<string | null>(null);
  const [ovhServiceName, setOvhServiceName] = useState('');
  
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectOrderId, setRejectOrderId] = useState<string | null>(null);
  const [rejectNote, setRejectNote] = useState('');

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch('/api/admin/orders', {
        headers: { Authorization: 'Bearer ' + session.access_token },
      });
      if (!response.ok) throw new Error('Failed to fetch orders');
      const data = await response.json();
      if (data.orders) setOrders(data.orders);
    } catch (err) {
      console.error('Fetch orders error:', err);
      toast({ type: 'error', title: 'فشل التحديث', message: 'تعذر تحديث الطلبات' });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const generateReceiptUrl = async (path: string) => {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      const { data, error } = await supabase.storage
        .from('receipts')
        .createSignedUrl(path, 300);
      
      if (error) throw error;
      return data.signedUrl;
    } catch (err) {
      console.error('Signed URL error:', err);
      toast({ type: 'error', title: 'فشل', message: 'تعذر إنشاء رابط المعاينة' });
      return null;
    }
  };

  const handleViewReceipt = async (path: string | null) => {
    if (!path) return;
    const url = await generateReceiptUrl(path);
    if (url) {
      setReceiptUrl(url);
      setReceiptModalOpen(true);
    }
  };

  const handleApproveOpen = (orderId: string) => {
    setApproveOrderId(orderId);
    setOvhServiceName('');
    setApproveModalOpen(true);
  };

  const handleRejectOpen = (orderId: string) => {
    setRejectOrderId(orderId);
    setRejectNote('');
    setRejectModalOpen(true);
  };

  const handleApprove = async () => {
    if (!approveOrderId) return;
    setActionLoading('approve');
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      const { data: { session } } = await supabase.auth.getSession();
      
      const response = await fetch('/api/admin/approve', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + session?.access_token,
        },
        body: JSON.stringify({
          orderId: approveOrderId,
          action: 'approve',
          ovhServiceName: ovhServiceName || undefined,
        }),
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'فشل الموافقة');
      
      toast({ type: 'success', title: 'تم', message: data.message });
      setApproveModalOpen(false);
      fetchOrders();
    } catch (err) {
      toast({ type: 'error', title: 'فشل', message: err instanceof Error ? err.message : 'حدث خطأ' });
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async () => {
    if (!rejectOrderId) return;
    setActionLoading('reject');
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      const { data: { session } } = await supabase.auth.getSession();
      
      const response = await fetch('/api/admin/approve', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + session?.access_token,
        },
        body: JSON.stringify({
          orderId: rejectOrderId,
          action: 'reject',
          adminNote: rejectNote || undefined,
        }),
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'فشل الرفض');
      
      toast({ type: 'success', title: 'تم', message: data.message });
      setRejectModalOpen(false);
      fetchOrders();
    } catch (err) {
      toast({ type: 'error', title: 'فشل', message: err instanceof Error ? err.message : 'حدث خطأ' });
    } finally {
      setActionLoading(null);
    }
  };

  const pendingOrders = orders.filter(o => o.status === 'pending_approval');
  const processedOrders = orders.filter(o => o.status !== 'pending_approval');

  return (
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8'>
      <div className='mb-8'>
        <h1 className='text-2xl font-bold text-white'>لوحة الإدارة</h1>
        <p className='text-slate-400 mt-1'>إدارة الطلبات والموافقة على السيرفرات</p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
        <Card padding='md'>
          <p className='text-sm text-slate-400'>قيد المراجعة</p>
          <p className='text-3xl font-bold text-white'>{pendingOrders.length}</p>
        </Card>
        <Card padding='md'>
          <p className='text-sm text-slate-400'>مفعل</p>
          <p className='text-3xl font-bold text-green-400'>
            {orders.filter(o => o.status === 'active').length}
          </p>
        </Card>
        <Card padding='md'>
          <p className='text-sm text-slate-400'>مرفوض</p>
          <p className='text-3xl font-bold text-red-400'>
            {orders.filter(o => o.status === 'rejected').length}
          </p>
        </Card>
        <Card padding='md'>
          <p className='text-sm text-slate-400'>إجمالي الطلبات</p>
          <p className='text-3xl font-bold text-white'>{orders.length}</p>
        </Card>
      </div>

      <section aria-labelledby='pending-title' className='mb-10'>
        <div className='flex items-center justify-between mb-6'>
          <h2 id='pending-title' className='text-xl font-semibold text-white flex items-center gap-2'>
            <Clock className='h-5 w-5 text-brand-400' />
            طلبات بانتظار المراجعة
            {pendingOrders.length > 0 && <Badge variant='warning' size='sm'>{pendingOrders.length}</Badge>}
          </h2>
          <Button variant='ghost' size='sm' onClick={fetchOrders} loading={loading}>
            <Loader2 className='h-4 w-4' />
            تحديث
          </Button>
        </div>

        {pendingOrders.length === 0 ? (
          <Card className='text-center py-12 px-8' variant='outlined'>
            <Clock className='h-16 w-16 text-slate-500 mx-auto mb-4' />
            <h3 className='text-lg font-semibold text-white mb-2'>لا توجد طلبات معلقة</h3>
            <p className='text-slate-400'>جميع الطلبات تمت معالجتها</p>
          </Card>
        ) : (
          <div className='space-y-4'>
            {pendingOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onViewReceipt={() => handleViewReceipt(order.receipt_url)}
                onApprove={() => handleApproveOpen(order.id)}
                onReject={() => handleRejectOpen(order.id)}
                actionLoading={actionLoading}
              />
            ))}
          </div>
        )}
      </section>

      <Separator />

      <section aria-labelledby='processed-title'>
        <h2 id='processed-title' className='text-xl font-semibold text-white flex items-center gap-2 mb-6'>
          <Shield className='h-5 w-5 text-brand-400' />
          سجل الطلبات السابقة
        </h2>

        {processedOrders.length === 0 ? (
          <Card className='text-center py-12 px-8' variant='outlined'>
            <Shield className='h-16 w-16 text-slate-500 mx-auto mb-4' />
            <h3 className='text-lg font-semibold text-white mb-2'>لا توجد طلبات معالجة</h3>
          </Card>
        ) : (
          <div className='space-y-4'>
            {processedOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onViewReceipt={() => order.receipt_url && handleViewReceipt(order.receipt_url)}
                showActions={false}
              />
            ))}
          </div>
        )}
      </section>

      <Modal
        isOpen={receiptModalOpen}
        onClose={() => setReceiptModalOpen(false)}
        title='معاينة إيصال الدفع'
        size='lg'
      >
        {receiptUrl ? (
          <div className='text-center'>
            <img 
              src={receiptUrl} 
              alt='إيصال الدفع' 
              className='max-h-[60vh] w-auto mx-auto rounded-lg shadow-lg'
            />
          </div>
        ) : (
          <div className='text-center py-8'>
            <Loader2 className='h-8 w-8 animate-spin mx-auto text-brand-400 mb-4' />
            <p className='text-slate-400'>جاري تحميل الإيصال...</p>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={approveModalOpen}
        onClose={() => setApproveModalOpen(false)}
        title='الموافقة وتفعيل السيرفر'
        description='أدخل معرف خدمة OVH (vps-xxxxxxx.ovh.net) لربط السيرفر الموجود، أو اتركه فارغاً للتوفير التلقائي (غير متاح حالياً).'
        size='md'
      >
        <div className='space-y-4'>
          <Input
            label='معرف خدمة OVH'
            name='ovhServiceName'
            value={ovhServiceName}
            onChange={(e) => setOvhServiceName(e.target.value)}
            placeholder='vps-xxxxxxx.ovh.net'
            
            hint='مطلوب للربط اليدوي. اتركه فارغاً للتوفير التلقائي.'
          />
          <p className='text-sm text-slate-400'>
            سيتم تعطيل التجديد التلقائي للسيرفر بعد التفعيل.
          </p>
          <div className='flex gap-3 pt-4'>
            <Button variant='outline' className='flex-1' onClick={() => setApproveModalOpen(false)} disabled={actionLoading === 'approve'}>
              إلغاء
            </Button>
            <Button variant='primary' className='flex-1' onClick={handleApprove} loading={actionLoading === 'approve'}>
              الموافقة وتفعيل السيرفر
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title='رفض الطلب'
        description='أدخل سبب الرفض (اختياري) وسيتم إرساله للمستخدم.'
        size='md'
      >
        <div className='space-y-4'>
          <Input
            label='ملاحظة الإدارة (سبب الرفض)'
            name='rejectNote'
            value={rejectNote}
            onChange={(e) => setRejectNote(e.target.value)}
            placeholder='مثال: إيصال الدفع غير واضح، المبلغ غير صحيح، إلخ...'
          />
          <div className='flex gap-3 pt-4'>
            <Button variant='outline' className='flex-1' onClick={() => setRejectModalOpen(false)} disabled={actionLoading === 'reject'}>
              إلغاء
            </Button>
            <Button variant='destructive' className='flex-1' onClick={handleReject} loading={actionLoading === 'reject'}>
              رفض الطلب
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function OrderCard({ order, onViewReceipt, onApprove, onReject, showActions = true, actionLoading }: {
  order: OrderWithProfile;
  onViewReceipt?: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  showActions?: boolean;
  actionLoading?: string | null;
}) {
  const status = orderStatusConfig[order.status] ?? { variant: 'default', label: order.status };
  const isActionLoading = actionLoading === 'approve' || actionLoading === 'reject';

  return (
    <Card className='overflow-hidden' padding='none'>
      <div className='p-6'>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
          <div className='flex items-center gap-4'>
            <div className='w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center'>
              <Shield className='h-6 w-6 text-brand-400' />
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
            {onViewReceipt && (
              <Button variant='ghost' size='sm' onClick={onViewReceipt}>
                <Eye className='h-4 w-4' />
                معاينة الإيصال
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className='border-t border-slate-800 bg-slate-900/50 p-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4'>
          <div>
            <p className='text-xs text-slate-400'>العميل</p>
            <p className='font-mono text-sm text-white dir-ltr'>{order.profiles?.email}</p>
          </div>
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
        </div>

        {order.receipt_url && onViewReceipt && (
          <div className='mb-4 p-3 bg-slate-800/50 rounded-lg'>
            <Button variant='outline' size='sm' onClick={onViewReceipt}>
              <Eye className='h-4 w-4 mr-2' />
              معاينة إيصال الدفع
            </Button>
          </div>
        )}

        {order.admin_note && (
          <div className='mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
            <p className='text-xs text-slate-400 mb-1 flex items-center gap-1'>
              <AlertCircle className='h-3 w-3' />
              ملاحظة الإدارة
            </p>
            <p className='text-sm text-red-300'>{order.admin_note}</p>
          </div>
        )}

        {order.status === 'rejected' && order.admin_note && (
          <div className='mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg'>
            <p className='text-xs text-slate-400 mb-1 flex items-center gap-1'>
              <XCircle className='h-3 w-3' />
              سبب الرفض
            </p>
            <p className='text-sm text-red-300'>{order.admin_note}</p>
          </div>
        )}

        {showActions && onApprove && onReject && order.status === 'pending_approval' && (
          <div className='flex gap-3 pt-4'>
            <Button variant='outline' className='flex-1' onClick={onReject} disabled={isActionLoading}>
              <XCircle className='h-4 w-4 mr-2' />
              رفض
            </Button>
            <Button variant='primary' className='flex-1' onClick={onApprove} loading={actionLoading === 'approve'} disabled={isActionLoading}>
              <CheckCircle className='h-4 w-4 mr-2' />
              الموافقة وتفعيل
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}