'use client';

import { createBrowserClient } from '@supabase/ssr';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, Server, HardDrive, Cpu, Activity, ArrowRight } from 'lucide-react';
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
    { icon: Cpu, label: 'vCPU', getValue: (p: Plan) => p.vcpu + ' أنوية' },
    { icon: Server, label: 'الذاكرة', getValue: (p: Plan) => p.ram_gb + ' جيجابايت' },
    { icon: HardDrive, label: 'التخزين', getValue: (p: Plan) => p.storage_gb + ' جيجابايت NVMe' },
    { icon: Activity, label: 'النطاق الترددي', getValue: (p: Plan) => p.bandwidth },
  ];

  const includedFeatures = [
    { icon: Check, label: 'حماية Anti-DDoS' },
    { icon: Check, label: 'وصول جذر كامل' },
    { icon: Check, label: 'نسخ احتياطية يومية' },
    { icon: Check, label: 'سعة 99.9%' },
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

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className='relative flex flex-col h-full group hover:border-primary/30 transition-colors'
              padding='lg'
            >
              <div className='mb-4'>
                <h3 className='text-xl font-bold text-foreground'>{plan.name}</h3>
                <p className='text-muted-foreground text-sm'>الباقة المثالية للمشاريع المتوسطة</p>
              </div>

              <div className='mb-6 flex items-baseline gap-1'>
                <span className='text-4xl font-bold text-foreground dir-ltr font-mono tabular-nums'>
                  {formatPriceEGP(plan.price_egp).replace('EGP', '').trim()}
                </span>
                <span className='text-muted-foreground text-sm self-end mb-1'>/ شهر</span>
              </div>

              <ul className='space-y-3 mb-6 flex-1' role='list'>
                {planFeatures.map((feature) => (
                  <li key={feature.label} className='flex items-center gap-3'>
                    <feature.icon className='h-5 w-5 text-primary flex-shrink-0' aria-hidden='true' />
                    <div>
                      <span className='text-sm text-muted-foreground'>{feature.label}</span>
                      <span className='ml-2 text-sm font-medium text-foreground dir-ltr font-mono tabular-nums'>
                        {feature.getValue(plan)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className='border-t border-border pt-4'>
                <ul className='space-y-2 mb-6 text-sm text-muted-foreground' role='list'>
                  {includedFeatures.map((feature) => (
                    <li key={feature.label} className='flex items-center gap-2'>
                      <feature.icon className='h-4 w-4 text-green-400 flex-shrink-0' />
                      {feature.label}
                    </li>
                  ))}
                </ul>

                <Link href={'/checkout/' + plan.id} className='block'>
                  <Button className='w-full' size='lg'>
                    اطلب الآن
                    <ArrowRight className='h-4 w-4' />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <div className='mt-12 text-center'>
          <p className='text-muted-foreground mb-4'>
            تحتاج موارد مخصصة؟ <Link href='/contact' className='text-primary hover:underline'>تواصل معنا</Link> لعرض أسعار المؤسسات.
          </p>
        </div>
      </div>
    </section>
  );
}