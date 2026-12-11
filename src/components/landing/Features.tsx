'use client';

import { Shield, Zap, Globe, Lock, Database, Users, HardDrive, Cpu, Activity } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const specs = [
  {
    category: 'الأداء والموثوقية',
    items: [
      { icon: Cpu, label: 'معالجات KVM مخصصة', detail: 'AMD EPYC / Intel Xeon — نوى كاملة غير مشتركة' },
      { icon: HardDrive, label: 'تخزين NVMe SSD', detail: 'أقراص مؤسساتية RAID-10، IOPS عالي، زمن وصول <1ms' },
      { icon: Activity, label: 'شبكة 10+ Gbps', detail: 'Peering محسّن لمصر/الشرق الأوسط، زمن انتقال <60ms' },
      { icon: Globe, label: 'مراكز بيانات أوروبية', detail: 'OVHcloud فرنسا/ألمانيا/بريطانيا — سيادة بيانات EU' },
    ],
  },
  {
    category: 'الأمان والحماية',
    items: [
      { icon: Shield, label: 'حماية DDoS Layer 3/4/7', detail: 'تلقائية، متعددة الطبقات، قواعد مخصصة للتطبيقات الحرجة' },
      { icon: Lock, label: 'عزل KVM كامل', detail: 'عزل مستوى Kernel، مفاتيح SSH افتراضية، جدران حماية لكل VPS' },
      { icon: Database, label: 'نسخ احتياطية يومية', detail: 'مشفرة، استعادة بنقرة واحدة، احتفاظ 7 أيام' },
    ],
  },
  {
    category: 'التشغيل والدعم',
    items: [
      { icon: Users, label: 'دعم عربي 24/7', detail: 'نظام تذاكر، وقت استجابة متوسط <30 دقيقة' },
      { icon: Zap, label: 'تفعيل سريع', detail: '5-15 دقيقة بعد موافقة الإدارة على الإيصال' },
      { icon: Globe, label: 'حركة مرور غير محدودة', detail: 'بدون قيود على النطاق الترددي الشهري' },
    ],
  },
];

export function Features() {
  return (
    <section id='features' className='py-16 lg:py-24' aria-labelledby='features-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mb-16'>
          <h2 id='features-title' className='text-3xl sm:text-4xl font-bold text-foreground mb-4'>
            مواصفات <span className='text-primary'>تقنية</span> حقيقية
          </h2>
          <p className='text-lg text-muted-foreground'>
            كل ما تحتاجه لتشغيل تطبيقاتك الإنتاجية — لا وعود تسويقية، مواصفات قابلة للتحقق
          </p>
        </div>

        <div className='space-y-12'>
          {specs.map((category, catIndex) => (
            <div key={category.category} className='space-y-6'>
              <h3 className='text-lg font-semibold text-foreground uppercase tracking-wider text-right'>
                {category.category}
              </h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {category.items.map((item, itemIndex) => (
                  <Card key={item.label} variant='outlined' padding='md' className='hover:border-primary/30 transition-colors'>
                    <div className='flex items-start gap-3'>
                      <div className='flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center'>
                        <item.icon className='h-5 w-5 text-primary' aria-hidden='true' />
                      </div>
                      <div className='flex-1 text-right min-w-0'>
                        <h4 className='font-medium text-foreground'>{item.label}</h4>
                        <p className='text-sm text-muted-foreground mt-0.5'>{item.detail}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}