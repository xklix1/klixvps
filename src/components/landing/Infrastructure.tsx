'use client';

import { Sparkles, HardDrive, Cpu, Activity, Shield, Lock } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const infrastructure = [
  {
    icon: Sparkles,
    title: 'بنية تحتية OVHcloud KVM',
    description: 'خوادم افتراضية كاملة العزل (Full KVM Virtualization) على أحدث معالجات AMD EPYC / Intel Xeon في مراكز بيانات OVHcloud الأوروبية.',
  },
  {
    icon: HardDrive,
    title: 'تخزين NVMe SSD من فئة المؤسسات',
    description: 'أقراص NVMe من فئة المؤسسات مع IOPS عالي وزمن وصول أقل من 1ms، مدعومة بـ RAID-10 للحماية من فقدان البيانات.',
  },
  {
    icon: Cpu,
    title: 'معالجات AMD EPYC / Intel Xeon الحديثة',
    description: 'أحدث أجيال المعالجات مع نوى متعددة وترددات عالية، تضمن أداءً ثابتاً تحت الأحمال الثقيلة.',
  },
  {
    icon: Activity,
    title: 'شبكة 10+ Gbps مع Peering محسّن',
    description: 'اتصال مباشر بمزودي الإنترنت الرئيسيين في مصر والشرق الأوسط عبر Peering محسّن، مما يضمن زمن انتقال أقل من 60ms.',
  },
  {
    icon: Shield,
    title: 'حماية DDoS مدمجة (Layer 3/4/7)',
    description: 'حماية تلقائية متعددة الطبقات ضد هجمات حجب الخدمة الموزعة، مع قواعد مخصصة للتطبيقات الحرجة.',
  },
  {
    icon: Lock,
    title: 'عزل كامل وأمان مستوى المؤسسات',
    description: 'عزل كامل على مستوى Kernel مع KVM، مفاتيح SSH افتراضية، وجدران حماية قابلة للتكوين لكل VPS.',
  },
];

export function Infrastructure() {
  return (
    <section id='infrastructure' className='py-16 lg:py-24' aria-labelledby='infrastructure-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mb-16'>
          <h2 id='infrastructure-title' className='text-3xl sm:text-4xl font-bold text-foreground mb-4'>
            بنية <span className='text-primary'>KLIX</span> التحتية
          </h2>
          <p className='text-lg text-muted-foreground'>
            مبنية على أحدث تقنيات OVHcloud الأوروبية لضمان الأداء والموثوقية
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {infrastructure.map((item) => (
            <Card key={item.title} variant='outlined' padding='lg' className='hover:border-primary/30 transition-colors'>
              <div className='w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-4'>
                <item.icon className='h-5 w-5 text-primary' aria-hidden='true' />
              </div>
              <h3 className='text-lg font-semibold text-foreground mb-2'>{item.title}</h3>
              <p className='text-muted-foreground leading-relaxed'>{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}