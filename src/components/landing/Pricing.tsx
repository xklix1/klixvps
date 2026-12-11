'use client';

import { createBrowserClient } from '@supabase/ssr';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, Server, HardDrive, Cpu, Activity, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatPriceEGP } from '@/lib/utils';
import type { Plan } from '@/types/database';

interface PricingProps {
  initialPlans?: Plan[];
}

function getPlanDescription(planName: string): string {
  const name = planName.toLowerCase();
  if (name.includes('1') || name.includes('starter') || name.includes('basic')) {
    return 'مثالية للمواقع الصغيرة وبوتات التليجرام وبيئات التطوير';
  }
  if (name.includes('2') || name.includes('standard') || name.includes('pro')) {
    return 'مناسبة للمتاجر المتوسطة وتطبيقات الويب النشطة';
  }
  if (name.includes('3') || name.includes('advanced') || name.includes('business')) {
    return 'مصممة للمشاريع عالية الزيارات وسيرفرات الألعاب';
  }
  if (name.includes('4') || name.includes('enterprise') || name.includes('premium')) {
    return 'قوة قصوى للتطبيقات الثقيلة وقواعد البيانات الضخمة';
  }
  return 'باقة VPS أوروبية عالية الأداء';
}

function formatBandwidthLTR(bandwidth: string): string {
  // Ensure bandwidth displays correctly in LTR: "400 Mbps Unmetered", "1 Gbps Unmetered", etc.
  const bw = bandwidth.trim();
  if (bw.includes('Gbps')) {
    const num = bw.replace('Gbps', '').replace('Unmetered', '').trim();
    return `<span dir="ltr" class="inline-block unicode-bidi-isolate font-medium">${num} Gbps Unmetered</span>`;
  }
  if (bw.includes('Mbps')) {
    const num = bw.replace('Mbps', '').replace('Unmetered', '').trim();
    return `<span dir="ltr" class="inline-block unicode-bidi-isolate font-medium">${num} Mbps Unmetered</span>`;
  }
  return `<span dir="ltr" class="inline-block unicode-bidi-isolate font-medium">${bw}</span>`;
}

export function Pricing({ initialPlans }: PricingProps) {
  const [plans, setPlans] = useState<Plan[] | null>(initialPlans ?? null);
  const [loading, setLoading] = useState(!initialPlans);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialPlans) return;

    const fetchPlans = async () => {
      try {
        const supabase = createBrowserClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        );

        const { data, error } = await supabase
          .from('plans')
          .select('*')
          .eq('is_active', true)
          .order('price_egp', { ascending: true });

        if (error) throw error;
        setPlans(data ?? []);
      } catch (err) {
        setError('فشل تحميل الباقات. يرجى تحديث الصفحة.');
        console.error('Pricing fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, [initialPlans]);

  const planFeatures = [
    { icon: Cpu, key: 'vcpu', label: 'vCPU', getValue: (p: Plan) => p.vcpu.toString() },
    { icon: Server, key: 'ram', label: 'RAM', getValue: (p: Plan) => `${p.ram_gb} جيجابايت` },
    { icon: HardDrive, key: 'storage', label: 'NVMe', getValue: (p: Plan) => `${p.storage_gb} جيجابايت` },
    { icon: Activity, key: 'bandwidth', label: 'النطاق الترددي', getValue: (p: Plan) => p.bandwidth },
  ];

  const includedFeatures = [
    { icon: Check, label: 'حماية Anti-DDoS مدمجة' },
    { icon: Check, label: 'صلاحية Root كاملة' },
    { icon: Check, label: 'عنوان IPv4 مخصص (+ IPv6)' },
    { icon: Check, label: 'إعادة تثبيت النظام بنقرة واحدة' },
    { icon: Check, label: 'اتصال شبكي غير محدود (Unmetered)' },
    { icon: Check, label: 'وحدة تحكم KVM من المتصفح' },
  ];

  const comparisonHeaders = [
    { key: 'name', label: 'الباقة', width: 'w-40' },
    { key: 'vcpu', label: 'المعالج', width: 'w-24' },
    { key: 'ram', label: 'الذاكرة', width: 'w-24' },
    { key: 'storage', label: 'التخزين', width: 'w-24' },
    { key: 'bandwidth', label: 'الشبكة', width: 'w-32' },
    { key: 'price', label: 'السعر الشهري', width: 'w-28' },
  ];

  if (loading) {
    return (
      <section id='pricing' className='py-16 lg:py-24' aria-labelledby='pricing-title'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <Skeleton className='h-8 w-48 mx-auto' variant='text' />
            <Skeleton className='h-6 w-64 mx-auto mt-4' variant='text' />
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-w-0 max-w-full'>
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className='h-full min-w-0' padding='lg'>
                <Skeleton className='h-6 w-24' variant='text' />
                <Skeleton className='h-10 w-20 mt-4' variant='text' />
                <Skeleton className='h-4 w-full mt-6' variant='text' lines={4} />
                <Skeleton className='h-12 w-full mt-8' variant='rectangular' />
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || !plans || plans.length === 0) {
    return (
      <section id='pricing' className='py-16 lg:py-24' aria-labelledby='pricing-title'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <h2 id='pricing-title' className='text-3xl sm:text-4xl font-bold text-foreground mb-4'>
              باقات <span className='text-primary'>مرنة</span> لكل احتياج
            </h2>
            <p className='text-lg text-muted-foreground'>
              اختر الباقة المناسبة لمشروعك. جميع الأسعار بالجنيه المصري شاملة الضريبة.
            </p>
          </div>
          <Card className='text-center py-12 px-8' variant='outlined'>
            <Server className='h-12 w-12 text-muted-foreground mx-auto mb-4' />
            <h3 className='text-lg font-semibold text-foreground mb-2'>{error ? 'حدث خطأ' : 'لا توجد باقات متاحة حالياً'}</h3>
            <p className='text-muted-foreground mb-6'>
              {error ? 'تعذر تحميل الباقات. يرجى المحاولة مرة أخرى لاحقاً.' : 'تواصل مع فريق المبيعات للحصول على عرض مخصص.'}
            </p>
            <Button variant='outline' onClick={() => window.location.reload()}>
              تحديث الصفحة
            </Button>
          </Card>
        </div>
      </section>
    );
  }

  // Find recommended plan (middle one or second if even)
  const recommendedIndex = Math.floor(plans.length / 2);

  return (
    <section id='pricing' className='py-16 lg:py-24' aria-labelledby='pricing-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 id='pricing-title' className='text-3xl sm:text-4xl font-bold text-foreground mb-4'>
            باقات <span className='text-primary'>مرنة</span> لكل احتياج
          </h2>
          <p className='text-lg text-muted-foreground'>
            اختر الباقة المناسبة لمشروعك. جميع الأسعار بالجنيه المصري شاملة الضريبة.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 min-w-0 max-w-full'>
          {plans.map((plan, index) => {
            const isRecommended = index === recommendedIndex;
            return (
              <Card
                key={plan.id}
                className={`relative flex flex-col h-full transition-all duration-200 min-w-0 ${
                  isRecommended
                    ? 'border-2 border-primary shadow-xl bg-primary/5 pricing-card-hover ring-1 ring-primary/20'
                    : 'border-border hover:border-primary/30'
                }`}
                padding='lg'
              >
                {/* Recommended Badge */}
                {isRecommended && (
                  <div className='absolute -top-3 left-1/2 -translate-x-1/2'>
                    <Badge variant='primary' className='px-3 py-1 text-sm'>
                      الأكثر طلباً
                    </Badge>
                  </div>
                )}

                {/* Plan Name */}
                <div className='mb-4 text-right'>
                  <h3 className='text-xl font-bold text-foreground'>{plan.name}</h3>
                  <p className='text-muted-foreground text-sm mt-1'>{getPlanDescription(plan.name)}</p>
                </div>

                {/* Price & CTA - Hostinger Style: CTA ABOVE specs */}
                <div className='mb-6'>
                  <div className='mb-4 flex items-baseline gap-1 justify-end'>
                    <span className='text-4xl sm:text-5xl font-bold text-foreground dir-ltr tabular-nums'>
                      {formatPriceEGP(plan.price_egp).replace('ج.م / شهرياً', '').trim()}
                    </span>
                    <span className='text-muted-foreground text-sm self-end mb-1'>ج.م / شهرياً</span>
                  </div>

                  <Link href={'/checkout/' + plan.id} className='block'>
                    <Button
                      className={`w-full ${
                        isRecommended ? 'bg-primary hover:bg-primary/90' : 'bg-primary hover:bg-primary/90'
                      }`}
                      size='lg'
                    >
                      اطلب هذه الباقة
                      <ArrowLeft className='h-4 w-4' />
                    </Button>
                  </Link>
                </div>

                {/* Specs List - Compact horizontal rows */}
                <ul className='space-y-2.5 mb-6 flex-1 border-t border-border pt-4 min-w-0' role='list'>
                  {planFeatures.map((feature) => (
                    <li key={feature.key} className='flex items-center justify-between py-2.5 border-b border-border/50 last:border-0 min-w-0'>
                      <div className='flex items-center gap-3 text-right min-w-0'>
                        <feature.icon className='h-5 w-5 text-primary flex-shrink-0' aria-hidden='true' />
                        <span className='text-sm text-muted-foreground truncate'>{feature.label}</span>
                      </div>
                      <span className='text-sm font-semibold text-foreground dir-ltr tabular-nums flex-shrink-0'>{feature.getValue(plan)}</span>
                    </li>
                  ))}
                </ul>

                {/* Included Features - Fixed RTL alignment */}
                <div className='pt-4'>
                  <ul className='space-y-2.5 text-right' role='list'>
                    {includedFeatures.map((feature) => (
                      <li key={feature.label} className='flex items-center justify-start gap-2.5'>
                        <feature.icon className='h-4 w-4 text-emerald-500 flex-shrink-0' />
                        <span className='text-sm text-muted-foreground'>{feature.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Full Comparison Table */}
        <div className='mb-12 min-w-0 max-w-full'>
          <h3 className='text-2xl font-bold text-foreground text-center mb-6'>
            مقارنة تفصيلية بين الباقات
          </h3>
          <p className='text-sm text-muted-foreground text-center md:hidden mb-4'>
            اسحب الجدول أفقياً لمقارنة جميع المواصفات <ArrowLeft className='h-4 w-4 inline ml-1' aria-hidden='true' />
          </p>
          <div className='w-full max-w-full overflow-x-auto rounded-lg border border-border min-w-0'>
            <table className='w-full min-w-[680px] text-right border-collapse' role='table'>
              <thead>
                <tr className='bg-slate-surface/50 dark:bg-slate-800/50 border-b border-border'>
                  {comparisonHeaders.map((header) => (
                    <th
                      key={header.key}
                      className={`px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white ${header.width} whitespace-nowrap`}
                      style={{ minWidth: header.width.replace('w-', '') + 'rem' }}
                    >
                      {header.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans.map((plan, index) => (
                  <tr
                    key={plan.id}
                    className={`border-b border-border/50 last:border-b-0 transition-colors ${
                      index === recommendedIndex ? 'bg-primary/5' : 'hover:bg-slate-surface/50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <td className='px-4 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap'>
                      <div className='flex items-center gap-2 justify-end'>
                        <span>{plan.name}</span>
                        {index === recommendedIndex && (
                          <Badge variant='primary' className='px-2 py-0.5 text-xs'>
                            موصى بها
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className='px-4 py-4 text-center font-mono tabular-nums text-slate-900 dark:text-white'>{plan.vcpu}</td>
                    <td className='px-4 py-4 text-center font-mono tabular-nums text-slate-900 dark:text-white'>{plan.ram_gb} GB</td>
                    <td className='px-4 py-4 text-center font-mono tabular-nums text-slate-900 dark:text-white'>{plan.storage_gb} GB</td>
                    <td className='px-4 py-4 text-center font-mono tabular-nums text-slate-900 dark:text-white'>
                      {plan.bandwidth.includes('Gbps') 
                        ? <span dir="ltr" className="inline-block unicode-bidi-isolate font-medium">{plan.bandwidth.replace('Gbps', '').replace('Unmetered', '').trim()} Gbps Unmetered</span>
                        : <span dir="ltr" className="inline-block unicode-bidi-isolate font-medium">{plan.bandwidth.replace('Mbps', '').replace('Unmetered', '').trim()} Mbps Unmetered</span>
                      }
                    </td>
                    <td className='px-4 py-4 text-center font-bold text-slate-900 dark:text-white tabular-nums'>
                      {formatPriceEGP(plan.price_egp)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Enterprise Link */}
        <div className='text-center'>
          <p className='text-muted-foreground mb-4'>
            تحتاج موارد مخصصة؟ <Link href='/contact' className='text-primary hover:underline font-medium'>تواصل معنا</Link> لعرض أسعار المؤسسات.
          </p>
        </div>
      </div>
    </section>
  );
}