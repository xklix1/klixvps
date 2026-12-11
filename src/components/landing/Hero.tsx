'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Server, Shield, Zap, Globe, Lock, CheckCircle, Monitor, Cpu, HardDrive, Activity, Terminal, Box, Layers } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { Plan } from '@/types/database';
import { formatPriceEGP } from '@/lib/utils';

const osOptions = [
  { id: 'ubuntu-24', label: 'Ubuntu 24.04 LTS', icon: Terminal },
  { id: 'ubuntu-22', label: 'Ubuntu 22.04 LTS', icon: Terminal },
  { id: 'debian-12', label: 'Debian 12', icon: Box },
  { id: 'almalinux-9', label: 'AlmaLinux 9', icon: Server },
  { id: 'docker', label: 'Docker Ready', icon: Layers },
];

const trustItems = [
  { icon: Cpu, label: 'معالجات KVM مخصصة', detail: 'AMD EPYC / Intel Xeon' },
  { icon: HardDrive, label: 'أقراص NVMe فائقة السرعة', detail: 'RAID-10، IOPS عالي' },
  { icon: Shield, label: 'حماية Anti-DDoS مدمجة', detail: 'Layer 3/4/7 تلقائية' },
  { icon: Globe, label: 'دفع بالجنيه المصري', detail: 'عبر InstaPay وفودافون كاش' },
];

export function Hero({ plans }: { plans: Plan[] }) {
  const [selectedOS, setSelectedOS] = useState(0);

  const minPrice = plans.length > 0
    ? Math.min(...plans.map((p) => p.price_egp))
    : 0;

  return (
    <>
      {/* Hero Section */}
      <section className='relative pt-20 pb-16 lg:pt-28 lg:pb-24' aria-labelledby='hero-title'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-2 gap-12 lg:gap-16 items-start'>
            {/* Right Column - Copy */}
            <div className='w-full max-w-full min-w-0 text-right'>
              <span className='inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6'>
                <span className='relative flex h-2 w-2'>
                  <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75' />
                  <span className='relative inline-flex rounded-full h-2 w-2 bg-primary' />
                </span>
                سيرفرات VPS أوروبية مدارة ذاتياً
              </span>

              <h1 id='hero-title' className='text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.2] tracking-tight mb-8'>
                قوة السيرفرات الأوروبية،<br />
                <span className='text-primary'>بدفع محلي سهل في مصر</span>
              </h1>

              {/* 3 Value Rows */}
              <div className='space-y-4 mb-8'>
                {[
                  'تخزين NVMe SSD فائق السرعة وموارد KVM مخصصة',
                  'حماية DDoS تلقائية على شبكة أوروبية بسرعة عالية',
                  'تفعيل سريع بعد التحويل عبر InstaPay أو فودافون كاش',
                ].map((value, index) => (
                  <div key={index} className='flex items-start gap-3 text-right'>
                    <div className='flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center mt-0.5'>
                      <CheckCircle className='h-4 w-4 text-white' aria-hidden='true' />
                    </div>
                    <p className='text-lg text-muted-foreground leading-relaxed'>{value}</p>
                  </div>
                ))}
              </div>

              {/* Price Anchor */}
              <div className='mb-6 w-full sm:w-fit text-center sm:text-right'>
                <span className='inline-flex items-baseline gap-1 bg-primary/5 border border-primary/20 rounded-lg px-4 py-3'>
                  <span className='text-sm text-muted-foreground'>تبدأ الباقات من</span>
                  <span className='text-3xl font-bold text-foreground tabular-nums dir-ltr'>
                    {minPrice > 0 ? minPrice.toLocaleString('en-US') : '—'}
                  </span>
                  <span className='text-sm text-muted-foreground'>ج.م / شهرياً</span>
                </span>
              </div>

              {/* CTAs */}
              <div className='flex flex-col sm:flex-row items-stretch justify-end gap-3 mb-10'>
                <Link href='#pricing'>
                  <Button size='lg' className='w-full sm:w-auto gap-2 h-12 justify-center'>
                    اختر باقتك الآن
                    <ArrowLeft className='h-5 w-5' aria-hidden='true' />
                  </Button>
                </Link>
                <Link href='/contact' className='w-full sm:w-auto'>
                  <Button variant='outline' size='lg' className='w-full h-12 justify-center'>
                    تواصل مع الدعم
                  </Button>
                </Link>
              </div>
            </div>

            {/* Left Column - Interactive Infrastructure Preview */}
            <div className='w-full max-w-full min-w-0'>
              <Card className='border-border bg-card shadow-xl w-full max-w-full min-w-0'>
                {/* OS Tabs */}
                <div className='mb-4 border-b border-border'>
                  <div className='flex gap-1 p-1 bg-muted/50 rounded-t-lg overflow-x-auto pb-1 no-scrollbar w-full max-w-full min-w-0' role='tablist'>
                    {osOptions.map((os, index) => (
                      <button
                        key={os.id}
                        onClick={() => setSelectedOS(index)}
                        role='tab'
                        aria-selected={selectedOS === index}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                          selectedOS === index
                            ? 'bg-background text-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <os.icon className='h-4 w-4' aria-hidden='true' />
                        <span>{os.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Server Preview Content */}
                <div className='space-y-4 p-4'>
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5 min-w-0'>
                    <div className='p-3 bg-muted/50 rounded-lg min-w-0 break-words'>
                      <p className='text-xs text-muted-foreground uppercase tracking-wider mb-1'>منطقة الاستضافة</p>
                      <p className='text-sm font-medium text-foreground truncate'>فرنسا — Gravelines</p>
                    </div>
                    <div className='p-3 bg-muted/50 rounded-lg min-w-0 break-words'>
                      <p className='text-xs text-muted-foreground uppercase tracking-wider mb-1'>النوع</p>
                      <p className='text-sm font-medium text-foreground truncate'>KVM Virtualization</p>
                    </div>
                    <div className='p-3 bg-muted/50 rounded-lg min-w-0 break-words'>
                      <p className='text-xs text-muted-foreground uppercase tracking-wider mb-1'>نظام التشغيل</p>
                      <p className='text-sm font-medium text-foreground truncate'>{osOptions[selectedOS]?.label ?? 'Ubuntu 24.04 LTS'}</p>
                    </div>
                    <div className='p-3 bg-muted/50 rounded-lg min-w-0 break-words'>
                      <p className='text-xs text-muted-foreground uppercase tracking-wider mb-1'>حماية DDoS</p>
                      <p className='text-sm font-medium text-emerald-500 flex items-center gap-1'>
                        <span className='h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0' aria-hidden='true' />
                        نشط
                      </p>
                    </div>
                  </div>

                  <div className='p-3 bg-muted/50 rounded-lg border-t border-border'>
                    <p className='text-xs text-muted-foreground uppercase tracking-wider mb-3'>موارد السيرفر</p>
                    <div className='grid grid-cols-2 sm:grid-cols-4 gap-3 text-center min-w-0'>
                      <div className='min-w-0'>
                        <p className='text-xl font-bold text-foreground tabular-nums dir-ltr'>4</p>
                        <p className='text-xs text-muted-foreground truncate'>vCPU</p>
                      </div>
                      <div className='min-w-0'>
                        <p className='text-xl font-bold text-foreground tabular-nums dir-ltr'>8</p>
                        <p className='text-xs text-muted-foreground truncate'>GB RAM</p>
                      </div>
                      <div className='min-w-0'>
                        <p className='text-xl font-bold text-foreground tabular-nums dir-ltr'>160</p>
                        <p className='text-xs text-muted-foreground truncate'>GB NVMe</p>
                      </div>
                      <div className='min-w-0'>
                        <p className='text-xl font-bold text-foreground tabular-nums dir-ltr'>1</p>
                        <p className='text-xs text-muted-foreground truncate'><span dir="ltr" className="inline-block">Gbps</span></p>
                      </div>
                    </div>
                  </div>

                  <div className='grid grid-cols-3 gap-2 min-w-0'>
                    <Button variant='outline' size='sm' className='text-xs sm:text-sm px-2 whitespace-nowrap'>
                      إعادة تشغيل
                    </Button>
                    <Button variant='outline' size='sm' className='text-xs sm:text-sm px-2 whitespace-nowrap'>
                      إعادة تثبيت
                    </Button>
                    <Button variant='secondary' size='sm' className='text-xs sm:text-sm px-2 whitespace-nowrap'>
                      Console
                    </Button>
                  </div>
                </div>
              </Card>

              <p className='mt-4 text-center text-sm text-muted-foreground'>
                معاينة تفاعلية للوحة تحكم KLIX
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip - Hardware & Payment */}
      <section className='py-6 border-y border-border bg-background'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-6 min-w-0 max-w-full'>
            {trustItems.map((item, index) => (
              <div key={index} className='flex items-center gap-3 p-4 lg:p-6 bg-card rounded-lg border border-border transition-smooth hover:border-primary/30 min-w-0'>
                <div className='flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center'>
                  <item.icon className='h-5 w-5 text-primary' aria-hidden='true' />
                </div>
                <div className='text-right min-w-0'>
                  <p className='font-medium text-foreground truncate'>{item.label}</p>
                  <p className='text-sm text-muted-foreground truncate'>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}