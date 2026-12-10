'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import { 
  FileImage, Copy, CheckCircle, Clock, AlertCircle, XCircle, Loader2, 
  Eye, EyeOff, Shield, User, CreditCard, MoreHorizontal, ChevronDown, ChevronUp,
  Search, Filter, ChevronLeft, ChevronRight, Download, Mail
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { Separator } from '@/components/ui/Separator';
import { Select, type SelectOption } from '@/components/ui/Select';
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

const statusOptions: SelectOption[] = [
  { value: '', label: 'جميع الحالات' },
  { value: 'pending_approval', label: 'قيد المراجعة' },
  { value: 'provisioning', label: 'جاري التفعيل' },
  { value: 'active', label: 'مفعل' },
  { value: 'rejected', label: 'مرفوض' },
];

const paymentOptions: SelectOption[] = [
  { value: '', label: 'جميع طرق الدفع' },
  { value: 'instapay', label: 'InstaPay' },
  { value: 'vodafone_cash', label: 'Vodafone Cash' },
];

interface AdminPanelClientProps {
  initialOrders: OrderWithProfile[];
}

export function AdminPanelClient({ initialOrders }: AdminPanelClientProps) {
  const { toast } = useToast();
  const [orders, setOrders] = useState<OrderWithProfile[]>(initialOrders);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  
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
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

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
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('غير مصرح');
      
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('جلسة منتهية');
      
      const response = await fetch('/api/admin/approve', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + session.access_token,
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
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('غير مصرح');
      
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('جلسة منتهية');
      
      const response = await fetch('/api/admin/approve', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + session.access_token,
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

  // Filter and paginate orders
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch = !searchQuery || 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.hostname.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.profiles?.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.plan?.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = !statusFilter || order.status === statusFilter;
      const matchesPayment = !paymentFilter || order.payment_method === paymentFilter;
      
      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [orders, searchQuery, statusFilter, paymentFilter]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const pendingOrders = paginatedOrders.filter(o => o.status === 'pending_approval');
  const processedOrders = paginatedOrders.filter(o => o.status !== 'pending_approval');

  const stats = useMemo(() => ({
    pending: orders.filter(o => o.status === 'pending_approval').length,
    active: orders.filter(o => o.status === 'active').length,
    rejected: orders.filter(o => o.status === 'rejected').length,
    total: orders.length,
  }), [orders]);

  return (
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8'>
      <div className='mb-8'>
        <h1 className='text-2xl font-bold text-white'>لوحة الإدارة</h1>
        <p className='text-slate-400 mt-1'>إدارة الطلبات والموافقة على السيرفرات</p>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
        <Card padding='md' className='border-l-4 border-brand-500'>
          <p className='text-sm text-slate-400'>قيد المراجعة</p>
          <p className='text-3xl font-bold text-brand-400'>{stats.pending}</p>
        </Card>
        <Card padding='md' className='border-l-4 border-green-500'>
          <p className='text-sm text-slate-400'>مفعل</p>
          <p className='text-3xl font-bold text-green-400'>{stats.active}</p>
        </Card>
        <Card padding='md' className='border-l-4 border-red-500'>
          <p className='text-sm text-slate-400'>مرفوض</p>
          <p className='text-3xl font-bold text-red-400'>{stats.rejected}</p>
        </Card>
        <Card padding='md' className='border-l-4 border-slate-500'>
          <p className='text-sm text-slate-400'>إجمالي الطلبات</p>
          <p className='text-3xl font-bold text-white'>{stats.total}</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className='mb-6' padding='md'>
        <div className='flex flex-col lg:flex-row gap-4 items-stretch lg:items-center'>
          <div className='relative flex-1 max-w-md'>
            <Search className='absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500' />
            <Input
              placeholder='بحث بالـ ID، اسم المضيف، الإيميل، الباقة...'
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className='pr-10'
            />
          </div>
          <div className='flex flex-wrap gap-3'>
            <Select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              options={statusOptions}
              placeholder='تصفية حسب الحالة'
              className='w-48'
            />
            <Select
              value={paymentFilter}
              onChange={(e) => { setPaymentFilter(e.target.value); setCurrentPage(1); }}
              options={paymentOptions}
              placeholder='تصفية حسب الدفع'
              className='w-48'
            />
            <Button variant='ghost' size='sm' onClick={fetchOrders} loading={loading}>
              <Loader2 className='h-4 w-4' />
              تحديث
            </Button>
          </div>
        </div>
      </Card>

      {/* Pending Orders Section */}
      <section aria-labelledby='pending-title' className='mb-10'>
        <div className='flex items-center justify-between mb-6'>
          <h2 id='pending-title' className='text-xl font-semibold text-white flex items-center gap-2'>
            <Clock className='h-5 w-5 text-brand-400' />
            طلبات بانتظار المراجعة
            {pendingOrders.length > 0 && <Badge variant='warning' size='sm'>{pendingOrders.length}</Badge>}
          </h2>
        </div>

        {(loading || orders.length === 0) && filteredOrders.length === 0 ? (
          <div className='space-y-4'>
            <OrderCardSkeleton />
            <OrderCardSkeleton />
          </div>
        ) : pendingOrders.length === 0 ? (
          <Card className='text-center py-12 px-8' variant='outlined'>
            <Clock className='h-16 w-16 text-slate-500 mx-auto mb-4' />
            <h3 className='text-lg font-semibold text-white mb-2'>لا توجد طلبات معلقة</h3>
            <p className='text-slate-400'>جميع الطلبات تمت معالجتها</p>
          </Card>
        ) : (
          <>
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
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className='flex items-center justify-center gap-2 mt-6'>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronRight className='h-4 w-4' />
                </Button>
                <span className='text-sm text-slate-400'>
                  صفحة {currentPage} من {totalPages} ({filteredOrders.length} طلب)
                </span>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronLeft className='h-4 w-4' />
                </Button>
              </div>
            )}
          </>
        )}
      </section>

      <Separator />

      {/* Processed Orders Section */}
      <section aria-labelledby='processed-title'>
        <div className='flex items-center justify-between mb-6'>
          <h2 id='processed-title' className='text-xl font-semibold text-white flex items-center gap-2'>
            <Shield className='h-5 w-5 text-brand-400' />
            سجل الطلبات السابقة
            <Badge variant='info' size='sm'>{processedOrders.length}</Badge>
          </h2>
        </div>

        {processedOrders.length === 0 ? (
          <Card className='text-center py-12 px-8' variant='outlined'>
            <Shield className='h-16 w-16 text-slate-500 mx-auto mb-4' />
            <h3 className='text-lg font-semibold text-white mb-2'>لا توجد طلبات معالجة</h3>
          </Card>
        ) : (
          <>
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
            
            {totalPages > 1 && (
              <div className='flex items-center justify-center gap-2 mt-6'>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronRight className='h-4 w-4' />
                </Button>
                <span className='text-sm text-slate-400'>
                  صفحة {currentPage} من {totalPages} ({filteredOrders.length} طلب)
                </span>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronLeft className='h-4 w-4' />
                </Button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Modals */}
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
        description='أدخل معرف خدمة OVH (vps-xxxxxxx.ovh.net) لربط السيرفر الموجود، أو اتركه فارغاً للتوفير التلقائي.'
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

function OrderCardSkeleton() {
  return (
    <Card padding='none'>
      <Skeleton className='p-6 h-48' />
    </Card>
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
    <Card className='overflow-hidden hover:border-brand-500/20 transition-colors' padding='none'>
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
            <p className='font-mono text-sm text-white dir-ltr truncate'>{order.profiles?.email}</p>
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