'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select, type SelectOption } from '@/components/ui/Select';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { useState } from 'react';
import { useToast } from '@/components/ui/Toast';
import { MessageSquare, Send, Loader2, Filter, Search, ChevronRight, AlertCircle, Clock, CheckCircle, XCircle, FileText, User, Settings, Heart, Eye, Paperclip, MoreHorizontal, ArrowRight, CreditCard, Zap, LifeBuoy, Info } from 'lucide-react';
import Link from 'next/link';

function CategoryIcon({ category, className }: { category: string; className?: string }) {
  const icons: Record<string, React.ElementType> = {
    technical: Settings,
    billing: CreditCard,
    sales: Heart,
    abuse: AlertCircle,
    feature: Zap,
    general: MessageSquare,
  };
  const Icon = icons[category] ?? MessageSquare;
  return <Icon className={className} aria-hidden="true" />;
}

const ticketStatusOptions: SelectOption[] = [
  { value: '', label: 'جميع الحالات' },
  { value: 'open', label: 'مفتوحة' },
  { value: 'in_progress', label: 'قيد المعالجة' },
  { value: 'waiting_customer', label: 'بانتظار ردك' },
  { value: 'resolved', label: 'محلولة' },
  { value: 'closed', label: 'مغلقة' },
];

const priorityOptions: SelectOption[] = [
  { value: '', label: 'جميع الأولويات' },
  { value: 'critical', label: 'حرجة (P1)' },
  { value: 'high', label: 'عالية (P2)' },
  { value: 'medium', label: 'متوسطة (P3)' },
  { value: 'low', label: 'منخفضة (P4)' },
];

const categoryOptions: SelectOption[] = [
  { value: '', label: 'جميع الأقسام' },
  { value: 'technical', label: 'دعم تقني' },
  { value: 'billing', label: 'فوترة ومدفوعات' },
  { value: 'sales', label: 'مبيعات' },
  { value: 'abuse', label: 'إبلاغ سوء استخدام' },
  { value: 'feature', label: 'طلب ميزة' },
  { value: 'general', label: 'استفسار عام' },
];

const mockTickets = [
  {
    id: 'TKT-20250120-ABC123',
    subject: 'السيرفر لا يستجيب بعد إعادة التشغيل',
    status: 'in_progress',
    priority: 'high',
    category: 'technical',
    createdAt: '2025-01-20T10:30:00Z',
    updatedAt: '2025-01-20T11:15:00Z',
    assignee: 'مهندس الدعم - أحمد',
    lastMessage: 'نحن نحقق في المشكلة...',
    unread: true,
  },
  {
    id: 'TKT-20250119-XYZ789',
    subject: 'استفسار عن ترقية الباقة VPS-2 إلى VPS-3',
    status: 'resolved',
    priority: 'medium',
    category: 'sales',
    createdAt: '2025-01-19T14:20:00Z',
    updatedAt: '2025-01-19T15:45:00Z',
    assignee: 'فريق المبيعات - سارة',
    lastMessage: 'تمت الترقية بنجاح...',
    unread: false,
  },
  {
    id: 'TKT-20250118-DEF456',
    subject: 'إيصال الدفع غير مقبول - InstaPay',
    status: 'waiting_customer',
    priority: 'high',
    category: 'billing',
    createdAt: '2025-01-18T09:15:00Z',
    updatedAt: '2025-01-18T16:30:00Z',
    assignee: 'الفوترة - كريم',
    lastMessage: 'يرجى إعادة رفع الإيصال بوضوح...',
    unread: true,
  },
  {
    id: 'TKT-20250117-GHI789',
    subject: 'طلب إضافة دعم IPv6',
    status: 'open',
    priority: 'low',
    category: 'feature',
    createdAt: '2025-01-17T11:00:00Z',
    updatedAt: '2025-01-17T11:00:00Z',
    assignee: 'غير معين',
    lastMessage: 'شكراً لاقتراحك، سندرسه...',
    unread: false,
  },
  {
    id: 'TKT-20250115-JKL012',
    subject: 'مشكلة في النسخ الاحتياطي اليومي',
    status: 'closed',
    priority: 'critical',
    category: 'technical',
    createdAt: '2025-01-15T08:30:00Z',
    updatedAt: '2025-01-16T10:00:00Z',
    assignee: 'مهندس الدعم - أحمد',
    lastMessage: 'تم إصلاح المشكلة...',
    unread: false,
  },
];

const statusConfig = {
  open: { variant: 'info' as const, label: 'مفتوحة', dot: true },
  in_progress: { variant: 'warning' as const, label: 'قيد المعالجة', dot: true },
  waiting_customer: { variant: 'warning' as const, label: 'بانتظار ردك', dot: true },
  resolved: { variant: 'success' as const, label: 'محلولة', dot: true },
  closed: { variant: 'default' as const, label: 'مغلقة', dot: false },
};

const priorityConfig = {
  critical: { variant: 'danger' as const, label: 'حرجة (P1)', sla: '15 دقيقة' },
  high: { variant: 'danger' as const, label: 'عالية (P2)', sla: '1 ساعة' },
  medium: { variant: 'warning' as const, label: 'متوسطة (P3)', sla: '4 ساعات' },
  low: { variant: 'info' as const, label: 'منخفضة (P4)', sla: '8 ساعات' },
};

const categoryConfig = {
  technical: { label: 'تقني', icon: Settings },
  billing: { label: 'فوترة', icon: CreditCard },
  sales: { label: 'مبيعات', icon: Heart },
  abuse: { label: 'سوء استخدام', icon: AlertCircle },
  feature: { label: 'ميزة', icon: Zap },
  general: { label: 'عام', icon: MessageSquare },
};

export default function TicketsPage() {
  const { toast } = useToast();
  const [tickets, setTickets] = useState(mockTickets);
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [newTicketOpen, setNewTicketOpen] = useState(false);
  const [viewTicketId, setViewTicketId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // New ticket form state
  const [formData, setFormData] = useState({
    subject: '',
    category: 'technical',
    priority: 'medium',
    message: '',
    serverId: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const filteredTickets = tickets.filter(t => {
    const matchesStatus = !statusFilter || t.status === statusFilter;
    const matchesPriority = !priorityFilter || t.priority === priorityFilter;
    const matchesCategory = !categoryFilter || t.category === categoryFilter;
    const matchesSearch = !searchQuery || 
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesPriority && matchesCategory && matchesSearch;
  });

  const selectedTicket = tickets.find(t => t.id === viewTicketId);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.subject.trim()) errors.subject = 'الموضوع مطلوب';
    else if (formData.subject.trim().length < 10) errors.subject = 'الموضوع قصير جداً (10 أحرف على الأقل)';
    if (!formData.message.trim()) errors.message = 'الوصف مطلوب';
    else if (formData.message.trim().length < 20) errors.message = 'الوصف قصير جداً (20 حرف على الأقل)';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newTicket = {
        id: 'TKT-' + Date.now().toString(36).toUpperCase(),
        subject: formData.subject,
        status: 'open',
        priority: formData.priority,
        category: formData.category,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        assignee: 'غير معين',
        lastMessage: formData.message.slice(0, 100) + '...',
        unread: true,
      };
      
      setTickets([newTicket, ...tickets]);
      setFormData({ subject: '', category: 'technical', priority: 'medium', message: '', serverId: '' });
      setNewTicketOpen(false);
      
      toast({
        type: 'success',
        title: 'تم إنشاء التذكرة',
        message: 'رقم التذكرة: ' + newTicket.id + ' - سيرد فريقنا خلال ' + priorityConfig[formData.priority as keyof typeof priorityConfig].sla,
      });
    } catch {
      toast({ type: 'error', title: 'فشل الإنشاء', message: 'يرجى المحاولة مرة أخرى' });
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (iso: string) => {
    const date = new Date(iso);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'الآن';
    if (diffMins < 60) return `منذ ${diffMins} دقيقة`;
    if (diffHours < 24) return `منذ ${diffHours} ساعة`;
    if (diffDays < 7) return `منذ ${diffDays} يوم`;
    return date.toLocaleDateString('ar-EG');
  };

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
            <div>
              <h1 className='text-3xl font-bold text-white flex items-center gap-3'>
                <MessageSquare className='h-8 w-8 text-brand-400' />
                نظام التذاكر
              </h1>
              <p className='text-slate-400 mt-1'>إدارة طلبات الدعم الفني وتتبع حالتها</p>
            </div>
            <Button onClick={() => setNewTicketOpen(true)} size='lg'>
              <MessageSquare className='h-5 w-5 mr-2' />
              تذكرة جديدة
            </Button>
          </div>

          {/* Stats Cards */}
          <div className='grid grid-cols-2 md:grid-cols-5 gap-4 mb-8'>
            <StatCard title='مفتوحة' count={tickets.filter(t => t.status === 'open').length} icon={MessageSquare} color='text-blue-400' />
            <StatCard title='قيد المعالجة' count={tickets.filter(t => t.status === 'in_progress').length} icon={Clock} color='text-amber-400' />
            <StatCard title='بانتظار ردك' count={tickets.filter(t => t.status === 'waiting_customer').length} icon={AlertCircle} color='text-orange-400' />
            <StatCard title='محلولة' count={tickets.filter(t => t.status === 'resolved').length} icon={CheckCircle} color='text-green-400' />
            <StatCard title='الإجمالي' count={tickets.length} icon={FileText} color='text-brand-400' />
          </div>

          {/* Filters */}
          <Card className='mb-6' padding='md'>
            <div className='flex flex-col lg:flex-row gap-4 items-stretch lg:items-center'>
              <div className='relative flex-1 max-w-md'>
                <Search className='absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500' />
                <Input
                  placeholder='بحث بالتذكرة، الموضوع، الفئة...'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className='pr-10'
                />
              </div>
              <div className='flex flex-wrap gap-3'>
                <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} options={ticketStatusOptions} placeholder='الحالة' className='w-40' />
                <Select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} options={priorityOptions} placeholder='الأولوية' className='w-40' />
                <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} options={categoryOptions} placeholder='القسم' className='w-40' />
              </div>
            </div>
          </Card>

          {/* Tickets Table */}
          <Card padding='none'>
            {filteredTickets.length === 0 ? (
              <div className='text-center py-12'>
                <MessageSquare className='h-16 w-16 text-slate-500 mx-auto mb-4' />
                <h3 className='text-lg font-semibold text-white mb-2'>لا توجد تذاكر</h3>
                <p className='text-slate-400 mb-6'>{searchQuery || statusFilter || priorityFilter || categoryFilter ? 'لا توجد نتائج للبحث الحالي' : 'لم تقم بإنشاء أي تذاكر بعد'}</p>
                {(!searchQuery && !statusFilter && !priorityFilter && !categoryFilter) && (
                  <Button onClick={() => setNewTicketOpen(true)}>إنشاء أول تذكرة</Button>
                )}
              </div>
            ) : (
              <div className='overflow-x-auto'>
                <table className='w-full' role='table'>
                  <thead>
                    <tr className='border-b border-slate-800'>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>التذكرة</th>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>الموضوع</th>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>الحالة</th>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>الأولوية</th>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>القسم</th>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>آخر تحديث</th>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-slate-800'>
                    {filteredTickets.map((ticket) => (
                      <tr key={ticket.id} className={`hover:bg-slate-900/50 ${ticket.unread ? 'bg-blue-500/5' : ''}`}>
                        <td className='p-4 text-right'>
                          <div className='flex items-center gap-2'>
                            <code className='font-mono text-brand-400 text-sm'>{ticket.id}</code>
                            {ticket.unread && <span className='w-2 h-2 rounded-full bg-blue-400' title='غير مقروء' />}
                          </div>
                        </td>
                        <td className='p-4 text-right'>
                          <div>
                            <p className='font-medium text-white hover:text-brand-400 cursor-pointer'>{ticket.subject}</p>
                            <p className='text-xs text-slate-500'>{categoryConfig[ticket.category as keyof typeof categoryConfig]?.label}</p>
                          </div>
                        </td>
                        <td className='p-4 text-right'>
                          <Badge variant={statusConfig[ticket.status as keyof typeof statusConfig].variant} dot={statusConfig[ticket.status as keyof typeof statusConfig].dot}>
                            {statusConfig[ticket.status as keyof typeof statusConfig].label}
                          </Badge>
                        </td>
                        <td className='p-4 text-right'>
                          <Badge variant={priorityConfig[ticket.priority as keyof typeof priorityConfig].variant}>
                            {priorityConfig[ticket.priority as keyof typeof priorityConfig].label}
                          </Badge>
                        </td>
                        <td className='p-4 text-right'>
                          <span className='flex items-center gap-1 text-sm text-slate-400'>
                            <CategoryIcon category={ticket.category} className='h-3 w-3' />
                            {categoryConfig[ticket.category as keyof typeof categoryConfig]?.label}
                          </span>
                        </td>
                        <td className='p-4 text-right text-sm text-slate-500'>{formatTime(ticket.updatedAt)}</td>
                        <td className='p-4 text-right'>
                          <div className='flex items-center justify-end gap-2'>
                            <Button variant='ghost' size='sm' onClick={() => setViewTicketId(ticket.id)}>
                              <Eye className='h-4 w-4' />
                            </Button>
                            {ticket.status !== 'closed' && ticket.status !== 'resolved' && (
                              <Button variant='ghost' size='sm' onClick={() => { /* reply */ }}>
                                <Send className='h-4 w-4' />
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          {/* Quick Actions */}
          <div className='mt-8 grid grid-cols-1 md:grid-cols-3 gap-4'>
            <Link href='/help'>
              <Card className='h-full hover:border-brand-500/30 transition-colors text-center' padding='lg'>
                <LifeBuoy className='h-10 w-10 text-brand-400 mx-auto mb-3' />
                <h3 className='font-semibold text-white mb-1'>مركز المساعدة</h3>
                <p className='text-sm text-slate-400'>ابحث عن إجابات سريعة</p>
              </Card>
            </Link>
            <Link href='/docs'>
              <Card className='h-full hover:border-brand-500/30 transition-colors text-center' padding='lg'>
                <FileText className='h-10 w-10 text-green-400 mx-auto mb-3' />
                <h3 className='font-semibold text-white mb-1'>توثيق API</h3>
                <p className='text-sm text-slate-400'>للمطورين والتكامل</p>
              </Card>
            </Link>
            <Link href='/contact'>
              <Card className='h-full hover:border-brand-500/30 transition-colors text-center' padding='lg'>
                <Send className='h-10 w-10 text-orange-400 mx-auto mb-3' />
                <h3 className='font-semibold text-white mb-1'>تواصل مباشر</h3>
                <p className='text-sm text-slate-400'>support@klix.eg</p>
              </Card>
            </Link>
          </div>
        </div>
      </main>

      {/* New Ticket Modal */}
      <Modal
        isOpen={newTicketOpen}
        onClose={() => setNewTicketOpen(false)}
        title='إنشاء تذكرة دعم جديدة'
        description='املأ النموذج أدناه وسيتواصل معك فريق الدعم في أقرب وقت.'
        size='lg'
      >
        <form onSubmit={handleSubmit} className='space-y-6' noValidate>
          <Input
            label='الموضوع'
            name='subject'
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            onBlur={() => { const err = !formData.subject.trim() ? 'مطلوب' : formData.subject.trim().length < 10 ? '10 أحرف على الأقل' : ''; setFormErrors(p => ({ ...p, subject: err })); }}
            error={formErrors.subject}
            placeholder='مثال: السيرفر لا يستجيب بعد إعادة التشغيل'
            disabled={loading}
          />

          <div className='grid md:grid-cols-2 gap-4'>
            <Select
              label='القسم'
              name='category'
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              options={categoryOptions.filter(o => o.value)}
              placeholder='اختر القسم'
              disabled={loading}
            />
            <Select
              label='الأولوية'
              name='priority'
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              options={priorityOptions.filter(o => o.value)}
              placeholder='اختر الأولوية'
              disabled={loading}
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-slate-300 mb-1.5'>السيرفر المرتبط (اختياري)</label>
            <Select
              name='serverId'
              value={formData.serverId}
              onChange={(e) => setFormData({ ...formData, serverId: e.target.value })}
              options={[
                { value: '', label: 'لا يوجد سيرفر مرتبط' },
                { value: 'srv_abc123', label: 'VPS-2 - Ubuntu 22.04 (srv_abc123)' },
                { value: 'srv_def456', label: 'VPS-3 - Debian 12 (srv_def456)' },
              ]}
              placeholder='اختر السيرفر'
              disabled={loading}
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-slate-300 mb-1.5'>وصف المشكلة بالتفصيل</label>
            <textarea
              name='message'
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              onBlur={() => { const err = !formData.message.trim() ? 'مطلوب' : formData.message.trim().length < 20 ? '20 حرف على الأقل' : ''; setFormErrors(p => ({ ...p, message: err })); }}
              rows={6}
              className={`w-full px-4 py-2.5 bg-slate-900 border rounded-lg text-white transition-all resize-none ${formErrors.message ? 'border-red-500 focus:ring-red-500' : 'border-slate-700 focus:ring-brand-500 focus:border-transparent'} focus:outline-none focus:ring-2`}
              placeholder='صف المشكلة بوضوح: ما الذي حدث؟ متى بدأ؟ ما الخطوات التي جربتها؟ أي رسائل خطأ؟'
              disabled={loading}
            />
            {formErrors.message && <p className='mt-1.5 text-sm text-red-400' role='alert'>{formErrors.message}</p>}
          </div>

          <div className='p-4 bg-slate-800/50 rounded-lg border border-slate-700'>
            <p className='text-sm text-slate-400 mb-2 flex items-center gap-2'>
              <Info className='h-4 w-4' />
              <strong>أوقات الاستجابة المتوقعة:</strong>
            </p>
            <ul className='space-y-1 text-xs text-slate-500'>
              <li>حرجة (P1): 15 دقيقة - 24/7</li>
              <li>عالية (P2): 1 ساعة - ساعات العمل</li>
              <li>متوسطة (P3): 4 ساعات - ساعات العمل</li>
              <li>منخفضة (P4): 8 ساعات - ساعات العمل</li>
            </ul>
          </div>

          <div className='flex gap-3 pt-4'>
            <Button type='button' variant='outline' className='flex-1' onClick={() => setNewTicketOpen(false)} disabled={loading}>
              إلغاء
            </Button>
            <Button type='submit' className='flex-1' loading={loading} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className='h-5 w-5 animate-spin mr-2' />
                  جاري الإرسال...
                </>
              ) : (
                <>
                  <Send className='h-5 w-5 mr-2' />
                  إنشاء التذكرة
                </>
              )}
            </Button>
          </div>
        </form>
      </Modal>

      {/* View Ticket Modal */}
      {selectedTicket && (
        <Modal
          isOpen={!!viewTicketId}
          onClose={() => setViewTicketId(null)}
          title={selectedTicket.subject}
          size='xl'
        >
          <div className='space-y-6'>
            <div className='flex flex-wrap gap-3'>
              <Badge variant={statusConfig[selectedTicket.status as keyof typeof statusConfig].variant} dot={statusConfig[selectedTicket.status as keyof typeof statusConfig].dot}>
                {statusConfig[selectedTicket.status as keyof typeof statusConfig].label}
              </Badge>
              <Badge variant={priorityConfig[selectedTicket.priority as keyof typeof priorityConfig].variant}>
                {priorityConfig[selectedTicket.priority as keyof typeof priorityConfig].label}
              </Badge>
              <Badge variant='outline'>
                {categoryConfig[selectedTicket.category as keyof typeof categoryConfig]?.label}
              </Badge>
              <span className='px-3 py-1 bg-slate-800 rounded-lg text-sm text-slate-400'>
                {selectedTicket.id}
              </span>
            </div>

            <div className='grid md:grid-cols-3 gap-4 text-sm'>
              <div className='p-3 bg-slate-800/50 rounded-lg'>
                <p className='text-slate-500'>المسؤول</p>
                <p className='font-medium text-white'>{selectedTicket.assignee}</p>
              </div>
              <div className='p-3 bg-slate-800/50 rounded-lg'>
                <p className='text-slate-500'>تاريخ الإنشاء</p>
                <p className='font-medium text-white'>{formatTime(selectedTicket.createdAt)}</p>
              </div>
              <div className='p-3 bg-slate-800/50 rounded-lg'>
                <p className='text-slate-500'>آخر تحديث</p>
                <p className='font-medium text-white'>{formatTime(selectedTicket.updatedAt)}</p>
              </div>
            </div>

            <div className='border-t border-slate-800 pt-6'>
              <h3 className='font-semibold text-white mb-4'>الرسائل</h3>
              <div className='space-y-4'>
                <MessageBubble
                  author={selectedTicket.assignee}
                  time={formatTime(selectedTicket.updatedAt)}
                  message={selectedTicket.lastMessage}
                  isStaff={true}
                />
              </div>
            </div>

            <div className='border-t border-slate-800 pt-6'>
              <h3 className='font-semibold text-white mb-4'>رد على التذكرة</h3>
              <textarea
                rows={4}
                className='w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none'
                placeholder='اكتب ردك هنا...'
              />
              <div className='flex justify-end gap-3 mt-4'>
                <Button variant='outline'>إلغاء</Button>
                <Button>
                  <Send className='h-4 w-4 mr-2' />
                  إرسال الرد
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
      <Footer />
    </>
  );
}

function StatCard({ title, count, icon: Icon, color }: { title: string; count: number; icon: React.ElementType; color: string }) {
  return (
    <Card padding='md' className='text-center'>
      <Icon className={`${color} h-6 w-6 mx-auto mb-2`} />
      <p className='text-2xl font-bold text-white'>{count}</p>
      <p className='text-xs text-slate-500'>{title}</p>
    </Card>
  );
}

function MessageBubble({ author, time, message, isStaff }: { author: string; time: string; message: string; isStaff: boolean }) {
  return (
    <div className={`flex gap-3 ${isStaff ? '' : 'flex-row-reverse'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isStaff ? 'bg-brand-500/20 text-brand-400' : 'bg-slate-700 text-slate-400'}`}>
        {author.charAt(0)}
      </div>
      <div className={`flex-1 max-w-3xl ${isStaff ? 'bg-brand-500/10 border border-brand-500/20' : 'bg-slate-800/50'} rounded-xl p-4`}>
        <div className='flex items-center gap-2 mb-2'>
          <span className='font-medium text-sm text-white'>{author}</span>
          <span className='text-xs text-slate-500'>{time}</span>
          {isStaff && <Badge variant="outline" className='text-xs'>فريق الدعم</Badge>}
        </div>
        <p className='text-slate-300 text-sm'>{message}</p>
      </div>
    </div>
  );
}