'use client';

import { createBrowserClient } from '@supabase/ssr';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, Server, HardDrive, Cpu, Activity, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatPriceEGP } from '@/lib/utils';
import type { Plan } from '@/types/database';

interface PricingProps {
  initialPlans?: Plan[];
}

export function Pricing({ initialPlans }: PricingProps) {
  const [plans, setPlans] = useState<Plan[] | null>(initialPlans ?? null);
  const [loading, setLoading] = useState(!initialPlans);
  const [error, setError] = useState<string | null>(null);
  const [tableScroll, setTableScroll] = useState(0);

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
    { icon: Cpu, key: 'vcpu', label: 'vCPU', getValue: (p: Plan) => p.vcpu + ' أنوية' },
    { icon: Server, key: 'ram', label: 'RAM', getValue: (p: Plan) => p.ram_gb + ' جيجابايت' },
    { icon: HardDrive, key: 'storage', label: 'NVMe SSD', getValue: (p: Plan) => p.storage_gb + ' جيجابايت' },
    { icon: Activity, key: 'bandwidth', label: 'النطاق الترددي', getValue: (p: Plan) => p.bandwidth },
  ];

  const includedFeatures = [
    { icon: Check, label: 'حماية Anti-DDoS' },
    { icon: Check, label: 'وصول جذر كامل' },
    { icon: Check, label: 'نسخ احتياطية يومية' },
    { icon: Check, label: 'سعة 99.9%' },
    { icon: Check, label: 'IPv4 مخصص' },
    { icon: Check, label: 'إعادة تثبيت OS' },
  ];

  const comparisonHeaders = [
    { key: 'name', label: 'الباقة', width: 'w-40' },
    { key: 'vcpu', label: 'vCPU', width: 'w-20' },
    { key: 'ram', label: 'RAM', width: 'w-24' },
    { key: 'storage', label: 'NVMe', width: 'w-24' },
    { key: 'bandwidth', label: 'النطاق الترددي', width: 'w-32' },
    { key: 'ipv4', label: 'IPv4', width: 'w-20' },
    { key: 'root', label: 'Root Access', width: 'w-28' },
    { key: 'reinstall', label: 'إعادة تثبيت', width: 'w-28' },
    { key: 'support', label: 'الدعم', width: 'w-28' },
    { key: 'price', label: 'السعر/شهر', width: 'w-28' },
  ];

  if (loading) {
    return (
      <section id='pricing' className='py-16 lg:py-24' aria-labelledby='pricing-title'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <Skeleton className='h-8 w-48 mx-auto' variant='text' />
            <Skeleton className='h-6 w-64 mx-auto mt-4' variant='text' />
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className='h-full' padding='lg'>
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
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16'>
          {plans.map((plan, index) => {
            const isRecommended = index === recommendedIndex;
            return (
              <Card
                key={plan.id}
                className={`relative flex flex-col h-full transition-all duration-200 ${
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
                  <p className='text-muted-foreground text-sm mt-1'>الباقة المثالية للمشاريع المتوسطة</p>
                </div>

                {/* Price & CTA - Hostinger Style: CTA ABOVE specs */}
                <div className='mb-6'>
                  <div className='mb-4 flex items-baseline gap-1 justify-end'>
                    <span className='text-4xl sm:text-5xl font-bold text-foreground dir-ltr tabular-nums'>
                      {formatPriceEGP(plan.price_egp).replace('EGP', '').replace('ج.م', '').trim()}
                    </span>
                    <span className='text-muted-foreground text-sm self-end mb-1'>/ شهرياً</span>
                  </div>

                  <Link href={'/checkout/' + plan.id} className='block'>
                    <Button
                      className={`w-full ${
                        isRecommended ? 'bg-primary hover:bg-primary/90' : 'bg-primary hover:bg-primary/90'
                      }`}
                      size='lg'
                    >
                      اطلب هذه الباقة
                      <ArrowRight className='h-4 w-4' />
                    </Button>
                  </Link>
                </div>

                {/* Specs List */}
                <ul className='space-y-3 mb-6 flex-1' role='list'>
                  {planFeatures.map((feature) => (
                    <li key={feature.key} className='flex items-center gap-3'>
                      <feature.icon className='h-5 w-5 text-primary flex-shrink-0' aria-hidden='true' />
                      <div className='text-right'>
                        <span className='text-sm text-muted-foreground'>{feature.label}</span>
                        <div className='text-sm font-medium text-foreground dir-ltr tabular-nums'>
                          {feature.getValue(plan)}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Included Features */}
                <div className='border-t border-border pt-4'>
                  <ul className='space-y-2 mb-6 text-sm text-muted-foreground' role='list'>
                    {includedFeatures.map((feature) => (
                      <li key={feature.label} className='flex items-center gap-2 justify-end'>
                        <feature.icon className='h-4 w-4 text-emerald-500 flex-shrink-0' />
                        <span>{feature.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Full Comparison Table */}
        <div className='mb-12'>
          <h3 className='text-2xl font-bold text-foreground text-center mb-8'>
            مقارنة تفصيلية بين الباقات
          </h3>
          <div className='comparison-table-wrapper overflow-x-auto rounded-lg border border-border'>
            <table className='w-full min-w-[900px] text-right' role='table'>
              <thead>
                <tr className='bg-muted/50 border-b border-border'>
                  {comparisonHeaders.map((header) => (
                    <th
                      key={header.key}
                      className={`px-4 py-3 text-sm font-semibold text-foreground ${header.width} whitespace-nowrap`}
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
                      index === recommendedIndex ? 'bg-primary/5' : 'hover:bg-muted/30'
                    }`}
                  >
                    <td className='px-4 py-4 font-medium text-foreground whitespace-nowrap'>
                      <div className='flex items-center gap-2'>
                        <span>{plan.name}</span>
                        {index === recommendedIndex && (
                          <Badge variant='primary' className='px-2 py-0.5 text-xs'>
                            موصى بها
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className='px-4 py-4 text-center font-mono tabular-nums text-foreground'>{plan.vcpu}</td>
                    <td className='px-4 py-4 text-center font-mono tabular-nums text-foreground'>{plan.ram_gb} GB</td>
                    <td className='px-4 py-4 text-center font-mono tabular-nums text-foreground'>{plan.storage_gb} GB</td>
                    <td className='px-4 py-4 text-center font-mono tabular-nums text-foreground'>{plan.bandwidth}</td>
                    <td className='px-4 py-4 text-center text-foreground'>
                      <Check className='h-4 w-4 text-emerald-500 mx-auto' aria-hidden='true' />
                    </td>
                    <td className='px-4 py-4 text-center text-foreground'>
                      <Check className='h-4 w-4 text-emerald-500 mx-auto' aria-hidden='true' />
                    </td>
                    <td className='px-4 py-4 text-center text-foreground'>
                      <Check className='h-4 w-4 text-emerald-500 mx-auto' aria-hidden='true' />
                    </td>
                    <td className='px-4 py-4 text-center text-foreground'>24/7 عربي</td>
                    <td className='px-4 py-4 text-center font-bold text-foreground tabular-nums'>
                      {formatPriceEGP(plan.price_egp).replace('EGP', '').replace('ج.م', '').trim()} ج.م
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