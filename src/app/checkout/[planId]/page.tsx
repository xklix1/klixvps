'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createBrowserClient } from '@supabase/ssr';
import { Loader2, Copy, Check, Eye, EyeOff, Upload, FileImage, AlertCircle, CheckCircle, Server, HardDrive, Cpu, Activity, CreditCard, FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select, type SelectOption } from '@/components/ui/Select';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Separator } from '@/components/ui/Separator';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { checkoutSchema, type CheckoutInput } from '@/lib/validations';
import { validateSchema } from '@/lib/validations';
import { OS_TEMPLATES, PAYMENT_METHODS } from '@/lib/constants';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { formatPriceEGP } from '@/lib/utils';
import { copyToClipboard } from '@/lib/clipboard';
import type { Plan } from '@/types/database';
import { Breadcrumbs, CheckoutBreadcrumbs } from '@/components/layout/Breadcrumbs';
import { useParams } from 'next/navigation';

export default function CheckoutPage() {
  const params = useParams();
  const planId = params.planId as string;
  const router = useRouter();
  const { toast } = useToast();

  const [plan, setPlan] = useState<Plan | null>(null);
  const [loadingPlan, setLoadingPlan] = useState(true);
  const [planError, setPlanError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState<Partial<CheckoutInput>>({
    planId,
    osTemplate: OS_TEMPLATES[0],
    hostname: '',
    paymentMethod: PAYMENT_METHODS[0].value,
    termsAccepted: false,
  });
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const supabase = createBrowserClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        );

        const { data, error } = await supabase
          .from('plans')
          .select('*')
          .eq('id', planId)
          .eq('is_active', true)
          .single();

        if (error || !data) {
          throw new Error('الباقة غير موجودة أو غير متاحة');
        }
        setPlan(data);
      } catch (err) {
        setPlanError(err instanceof Error ? err.message : 'فشل تحميل الباقة');
      } finally {
        setLoadingPlan(false);
      }
    };

    fetchPlan();
  }, [planId]);

  const validateField = (name: keyof CheckoutInput, value: unknown) => {
    const fieldSchema = checkoutSchema.shape[name];
    const result = fieldSchema.safeParse(value);
    setErrors((prev) => {
      const next = { ...prev };
      if (result.success) delete next[name];
      else next[name] = result.error.issues[0]?.message ?? 'قيمة غير صالحة';
      return next;
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'hostname' || name === 'osTemplate' || name === 'paymentMethod' || name === 'planId') {
      validateField(name, value);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const name = e.target.name;
    if (name === 'hostname' || name === 'osTemplate' || name === 'paymentMethod' || name === 'planId') {
      validateField(name, e.target.value);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const maxSize = 5 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({ ...prev, receiptFile: 'نوع الملف غير مدعوم. المسموح: JPEG, PNG, WebP' }));
      return;
    }
    if (file.size > maxSize) {
      setErrors((prev) => ({ ...prev, receiptFile: 'حجم الملف يتجاوز 5 ميجابايت' }));
      return;
    }

    setErrors((prev) => {
      const next = { ...prev };
      delete next.receiptFile;
      return next;
    });
    setReceiptFile(file);
    setReceiptPreview(URL.createObjectURL(file));
  };

  const handleRemoveReceipt = () => {
    setReceiptFile(null);
    setReceiptPreview(null);
    setErrors((prev) => ({ ...prev, receiptFile: 'ملف الإيصال مطلوب' }));
  };

  const handleCopyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        type: 'success',
        title: 'تم النسخ',
        message: 'تم نسخ ' + label + ' إلى الحافظة',
      });
    } catch {
      toast({
        type: 'error',
        title: 'فشل النسخ',
        message: 'يرجى النسخ يدوياً',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateSchema(checkoutSchema, {
      ...formData,
      receiptFile: receiptFile,
    });

    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);

    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login?redirect=/checkout/' + planId);
        return;
      }

      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login?redirect=/checkout/' + planId);
        return;
      }

      const submitData = new FormData();
      submitData.append('planId', planId);
      submitData.append('osTemplate', formData.osTemplate!);
      submitData.append('hostname', formData.hostname!);
      submitData.append('paymentMethod', formData.paymentMethod!);
      if (receiptFile) {
        submitData.append('receiptFile', receiptFile);
      }

      const response = await fetch('/api/orders', {
        method: 'POST',
        body: submitData,
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.details) {
          setErrors(result.details);
        }
        throw new Error(result.error || 'فشل إنشاء الطلب');
      }

      toast({
        type: 'success',
        title: 'تم إنشاء الطلب بنجاح',
        message: 'سيتم مراجعة طلبك من قبل الإدارة وتفعيل السيرفر.',
      });

      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      console.error('Checkout error:', err);
      if (!errors.receiptFile) {
        toast({
          type: 'error',
          title: 'فشل إنشاء الطلب',
          message: err instanceof Error ? err.message : 'حدث خطأ غير متوقع',
        });
      }
      setSubmitting(false);
    }
  };

  if (loadingPlan) {
    return (
      <>
        <Navbar />
        <main className='pt-16 min-h-screen py-12 px-4'>
          <div className='mx-auto max-w-3xl'>
            <div className='space-y-6'>
              <div className='flex items-center gap-4'>
                <Server className='h-10 w-10 text-brand-500' />
                <div>
                  <h1 className='text-2xl font-bold text-white'>الدفع</h1>
                  <p className='text-slate-400'>جاري تحميل تفاصيل الباقة...</p>
                </div>
              </div>
              <Card padding='lg'>
                <div className='space-y-4'>
                  <Skeleton className='h-8 w-48' variant='text' />
                  <Skeleton className='h-4 w-full' variant='text' lines={3} />
                </div>
              </Card>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (planError || !plan) {
    return (
      <>
        <Navbar />
        <main className='pt-16 min-h-screen py-12 px-4'>
          <div className='mx-auto max-w-3xl text-center'>
            <Card className='py-12 px-8' variant='outlined'>
              <AlertCircle className='h-12 w-12 text-red-400 mx-auto mb-4' />
              <h2 className='text-xl font-semibold text-white mb-2'>الباقة غير متاحة</h2>
              <p className='text-slate-400 mb-6'>{planError || 'الباقة المحددة غير موجودة أو غير نشطة'}</p>
              <Link href='/'>
                <Button variant='outline'>العودة للرئيسية</Button>
              </Link>
            </Card>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const osOptions: SelectOption[] = OS_TEMPLATES.map((os) => ({ value: os, label: os }));
  const paymentOptions: SelectOption[] = PAYMENT_METHODS.map((pm) => ({
    value: pm.value,
    label: pm.value === 'instapay' ? 'InstaPay' : 'Vodafone Cash',
  }));

  const selectedPayment = PAYMENT_METHODS.find((pm) => pm.value === formData.paymentMethod);

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen py-12 px-4'>
        <div className='mx-auto max-w-3xl'>
          <CheckoutBreadcrumbs planName={plan.name} />
          
          <div className='mb-8'>
            <div className='flex items-center gap-4'>
              <div className='w-14 h-14 rounded-xl bg-brand-500/10 flex items-center justify-center'>
                <Server className='h-7 w-7 text-brand-400' />
              </div>
              <div>
                <h1 className='text-2xl font-bold text-white'>{plan.name}</h1>
                <p className='text-slate-400'>
                  <span className='font-mono tabular-nums dir-ltr'>{formatPriceEGP(plan.price_egp)}</span> / شهر
                </p>
              </div>
            </div>
          </div>

          <Card className='mb-6' padding='md'>
            <div className='grid grid-cols-2 gap-4'>
              <div className='flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg'>
                <Cpu className='h-5 w-5 text-brand-400' />
                <div>
                  <p className='text-xs text-slate-400'>المعالج</p>
                  <p className='font-medium text-white dir-ltr font-mono tabular-nums'>{plan.vcpu} vCPU</p>
                </div>
              </div>
              <div className='flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg'>
                <Server className='h-5 w-5 text-green-400' />
                <div>
                  <p className='text-xs text-slate-400'>الذاكرة</p>
                  <p className='font-medium text-white dir-ltr font-mono tabular-nums'>{plan.ram_gb} GB RAM</p>
                </div>
              </div>
              <div className='flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg'>
                <HardDrive className='h-5 w-5 text-yellow-400' />
                <div>
                  <p className='text-xs text-slate-400'>التخزين</p>
                  <p className='font-medium text-white dir-ltr font-mono tabular-nums'>{plan.storage_gb} GB NVMe</p>
                </div>
              </div>
              <div className='flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg'>
                <Activity className='h-5 w-5 text-blue-400' />
                <div>
                  <p className='text-xs text-slate-400'>النطاق الترددي</p>
                  <p className='font-medium text-white dir-ltr font-mono tabular-nums text-xs'>{plan.bandwidth}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className='mb-6' padding='lg'>
            <form onSubmit={handleSubmit} className='space-y-6' noValidate>
              <h2 className='text-lg font-semibold text-white flex items-center gap-2'>
                <FileText className='h-5 w-5' />
                تفاصيل الطلب
              </h2>

              <Select
                label='نظام التشغيل'
                name='osTemplate'
                value={formData.osTemplate || ''}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.osTemplate}
                options={osOptions}
                placeholder='اختر نظام التشغيل'
              />

              <Input
                label='اسم المضيف (Hostname)'
                name='hostname'
                type='text'
                value={formData.hostname || ''}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.hostname}
                placeholder='server.example.com'
                hint='يجب أن يكون RFC 1123 صالحاً (أحرف، أرقام، شرطات، نقاط)'
              />

              <Separator />

              <h2 className='text-lg font-semibold text-white flex items-center gap-2'>
                <CreditCard className='h-5 w-5' />
                اختر طريقة الدفع
              </h2>

              <Select
                label='اختر طريقة الدفع'
                name='paymentMethod'
                value={formData.paymentMethod || ''}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.paymentMethod}
                options={paymentOptions}
                placeholder='اختر طريقة الدفع'
              />

              {selectedPayment && (
                <div className='p-4 bg-slate-800/50 rounded-lg border border-slate-700'>
                  <div className='flex items-center justify-between mb-2'>
                    <span className='font-medium text-white'>{selectedPayment.label}</span>
                    <Badge variant='outline' size='sm'>انسخ وادفع</Badge>
                  </div>
                  <div className='flex items-center gap-3 flex-wrap'>
                    <div className='flex-1 min-w-[200px] flex items-center gap-2 p-3 bg-slate-900 rounded-lg border border-slate-700'>
                      <span className='text-sm text-slate-400'>{selectedPayment.value === 'instapay' ? 'InstaPay:' : 'الرقم:'}</span>
                      <code className='font-mono tabular-nums text-white dir-ltr flex-1 break-all'>
                        {selectedPayment.value === 'instapay'
                          ? process.env.NEXT_PUBLIC_INSTAPAY_HANDLE
                          : process.env.NEXT_PUBLIC_VODAFONE_NUMBER}
                      </code>
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={(e) => {
                          e.preventDefault();
                          handleCopyToClipboard(
                            selectedPayment.value === 'instapay'
                              ? process.env.NEXT_PUBLIC_INSTAPAY_HANDLE!
                              : process.env.NEXT_PUBLIC_VODAFONE_NUMBER!,
                            selectedPayment.label
                          );
                        }}
                      >
                        <Copy className='h-4 w-4' />
                      </Button>
                    </div>
                  </div>
                  <p className='text-xs text-slate-500 mt-2'>
                    ادفع المبلغ بالضبط: <span className='font-mono tabular-nums dir-ltr'>{formatPriceEGP(plan.price_egp)}</span>
                  </p>
                </div>
              )}

              <Separator />

              <h2 className='text-lg font-semibold text-white flex items-center gap-2'>
                <Upload className='h-5 w-5' />
                رفع إيصال الدفع
              </h2>

              <div className='space-y-3'>
                <div
                  className={receiptFile
                    ? 'relative border-2 border-dashed border-green-500 bg-green-500/5 rounded-xl p-6 text-center transition-colors'
                    : 'relative border-2 border-dashed border-slate-700 hover:border-brand-500 rounded-xl p-6 text-center transition-colors'}
                  onClick={() => document.getElementById('receipt-input')?.click()}
                  onDragOver={(e) => { e.preventDefault(); }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files[0];
                    if (file) handleFileChange({ target: { files: [file] } } as unknown as React.ChangeEvent<HTMLInputElement>);
                  }}
                >
                  <input
                    id='receipt-input'
                    type='file'
                    accept='image/jpeg,image/png,image/webp'
                    onChange={handleFileChange}
                    className='hidden'
                    disabled={submitting}
                  />
                  {receiptPreview ? (
                    <div className='relative max-w-xs mx-auto'>
                      <img src={receiptPreview} alt='معاينة الإيصال' className='rounded-lg max-h-48 w-auto mx-auto' />
                      <button
                        type='button'
                        onClick={(e) => { e.stopPropagation(); handleRemoveReceipt(); }}
                        className='absolute top-2 right-2 p-1 rounded-full bg-red-500/80 text-white hover:bg-red-500 transition-colors'
                        aria-label='إزالة الإيصال'
                      >
                        <AlertCircle className='h-4 w-4' />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className='h-10 w-10 text-slate-400 mx-auto mb-3' />
                      <p className='text-slate-300 mb-1'>اسحب وأسقط صورة الإيصال هنا، أو اضغط للاختيار</p>
                      <p className='text-sm text-slate-500'>JPG, PNG, WebP — بحد أقصى 5 ميجابايت</p>
                    </>
                  )}
                </div>
                {errors.receiptFile && (
                  <p className='text-sm text-red-400 flex items-center gap-1' role='alert'>
                    <AlertCircle className='h-4 w-4' />
                    {errors.receiptFile}
                  </p>
                )}
              </div>

              <div className='flex items-start gap-3'>
                <input
                  type='checkbox'
                  id='termsAccepted'
                  name='termsAccepted'
                  checked={formData.termsAccepted}
                  onChange={(e) => setFormData((prev) => ({ ...prev, termsAccepted: e.target.checked }))}
                  required
                  className='mt-2 w-4 h-4 rounded border-slate-600 text-brand-500 focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-slate-950'
                  aria-describedby='checkout-terms-description'
                />
                <label htmlFor='termsAccepted' className='text-sm text-slate-300 leading-relaxed'>
                  أوافق على <Link href='/terms' className='text-brand-400 hover:underline underline'>الشروط والأحكام</Link>،
                  <Link href='/privacy' className='text-brand-400 hover:underline underline'>سياسة الخصوصية</Link>،
                  و <Link href='/refund' className='text-brand-400 hover:underline underline'>سياسة الاسترداد</Link>
                  <span id='checkout-terms-description' className='sr-only'>يجب الموافقة على الشروط والأحكام وسياسة الخصوصية والاسترجاع للمتابعة</span>
                </label>
              </div>
              {errors.termsAccepted && (
                <p className='text-sm text-red-400 flex items-center gap-1' role='alert'>
                  <AlertCircle className='h-4 w-4' />
                  {errors.termsAccepted}
                </p>
              )}

              <Button type='submit' className='w-full' size='lg' loading={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className='h-5 w-5 animate-spin' />
                    جاري الإرسال...
                  </>
                ) : (
                  'إرسال الطلب للمراجعة'
                )}
              </Button>
            </form>
          </Card>

          <div className='text-center text-sm text-slate-500 space-y-1'>
            <p>بعد الإرسال، سيتم مراجعة طلبك خلال دقائق قليلة.</p>
            <p>ستصلك رسالة تأكيد عند تفعيل السيرفر.</p>
            <Link href='/login' className='text-brand-400 hover:underline'>
              لديك حساب بالفعل؟ سجل دخولك
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}