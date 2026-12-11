'use client';

import Link from 'next/link';
import { Shield, Zap, Globe, Lock, Database, Users, HardDrive, Cpu, Activity, Server, Monitor, Terminal, CreditCard, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const showcaseSections = [
  {
    id: 'control-panel',
    reverse: false,
    badge: 'لوحة التحكم',
    title: 'لوحة تحكم عربية كاملة للتحكم بسيرفرك',
    description: 'واجهة إدارة مصممة للمطورين والفرق التقنية في المنطقة العربية — لا حاجة لترجمة مصطلحات معقدة أو البحث في وثائق أجنبية.',
    visual: (
      <Card className='border-border bg-card shadow-lg'>
        <div className='mb-4 flex items-center gap-2 border-b border-border pb-3'>
          <div className='flex gap-1.5'>
            <div className='w-3 h-3 rounded-full bg-red-500' />
            <div className='w-3 h-3 rounded-full bg-yellow-500' />
            <div className='w-3 h-3 rounded-full bg-green-500' />
          </div>
          <div className='flex-1 text-center text-sm text-muted-foreground font-mono'>
            klixvps.vercel.app
          </div>
        </div>
        <div className='space-y-4'>
          <div className='grid grid-cols-3 gap-3'>
            {[
              { label: 'CPU', value: '12%', icon: Cpu, color: 'text-blue-500' },
              { label: 'RAM', value: '45%', icon: Server, color: 'text-emerald-500' },
              { label: 'Network', value: '234 Mbps', icon: Activity, color: 'text-purple-500' },
            ].map((metric, i) => (
              <div key={i} className='p-3 bg-muted/50 rounded-lg text-center'>
                <metric.icon className={`h-5 w-5 ${metric.color} mx-auto mb-1`} aria-hidden='true' />
                <p className='text-2xl font-bold text-foreground tabular-nums dir-ltr'>{metric.value}</p>
                <p className='text-xs text-muted-foreground'>{metric.label}</p>
              </div>
            ))}
          </div>
          <div className='p-3 bg-muted/50 rounded-lg'>
            <p className='text-xs text-muted-foreground uppercase tracking-wider mb-2'>إجراءات سريعة</p>
            <div className='flex gap-2'>
              <Button variant='outline' size='sm' className='flex-1 whitespace-nowrap'>
                إعادة تشغيل
              </Button>
              <Button variant='outline' size='sm' className='flex-1 whitespace-nowrap'>
                إعادة تثبيت النظام
              </Button>
              <Button variant='secondary' size='sm' className='flex-1 whitespace-nowrap'>
                Web KVM Console
              </Button>
            </div>
            <div className='flex gap-2 mt-2'>
              <Button variant='outline' size='sm' className='flex-1 whitespace-nowrap'>
                وضع الإنقاذ (Rescue Mode)
              </Button>
              <Button variant='outline' size='sm' className='flex-1 whitespace-nowrap'>
                IPv4 مخصص
              </Button>
              <Button variant='secondary' size='sm' className='flex-1 whitespace-nowrap'>
                مراقبة الموارد
              </Button>
            </div>
          </div>
        </div>
      </Card>
    ),
  },
  {
    id: 'provisioning-flow',
    reverse: true,
    badge: 'تفعيل سريع',
    title: 'كيف تحصل على سيرفرك في 3 خطوات (دفع محلي بدون تعقيد)',
    description: 'عملية طلب مبسطة من اختيار الباقة إلى استلام بيانات السيرفر — بدون عقود ورقية، بدون تحويلات SWIFT، بدون انتظار أيام.',
    visual: (
      <Card className='border-border bg-card shadow-lg'>
        <div className='space-y-6'>
          {[
            {
              step: '01',
              title: 'اختر الباقة',
              desc: 'قارن المواصفات واختر الخطة المناسبة — من 4 إلى 12 vCPU، NVMe من 75GB إلى 300GB',
              icon: Server,
            },
            {
              step: '02',
              title: 'ادفع محلياً',
              desc: 'حوّل عبر InstaPay أو فودافون كاش بالجنيه المصري، ارفع صورة الإيصال، وانتظر الموافقة (دقائق لساعات العمل)',
              icon: CreditCard,
            },
            {
              step: '03',
              title: 'استلم السيرفر',
              desc: 'التفعيل التلقائي خلال 5-15 دقيقة، بيانات الدخول تظهر في لوحة التحكم فوراً',
              icon: Monitor,
            },
          ].map((item, index) => (
            <div key={item.step} className='flex gap-4 items-start'>
              <div className='flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center'>
                <span className='text-xl font-bold text-primary'>{item.step}</span>
              </div>
              <div className='flex-1'>
                <div className='flex items-center gap-2 mb-1'>
                  <item.icon className='h-5 w-5 text-primary' aria-hidden='true' />
                  <h4 className='font-semibold text-foreground'>{item.title}</h4>
                </div>
                <p className='text-sm text-muted-foreground pr-14'>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    ),
  },
  {
    id: 'use-cases',
    reverse: false,
    badge: 'حالات استخدام',
    title: 'مصممة للمطورين، المتاجر، وسيرفرات الألعاب',
    description: 'بنية تحتية مرنة تلبي متطلبات أحمال العمل الحقيقية — من تطبيقات SaaS عالية التوفر إلى متاجر إلكترونية سريعة وسيرفرات ألعاب منخفضة التأخير.',
    visual: (
      <Card className='border-border bg-card shadow-lg'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {[
            { title: 'تطبيقات الويب و API', desc: 'استضافة Node.js و Python و Docker وواجهات API بصلاحية Root كاملة', icon: Globe },
            { title: 'متاجر إلكترونية', desc: 'أداء سريع لمتاجر WooCommerce و Magento و Next.js على أقراص NVMe', icon: CreditCard },
            { title: 'سيرفرات الألعاب', desc: 'موارد KVM مخصصة وحماية Anti-DDoS لاستضافة سيرفرات الألعاب والبوتات', icon: Server },
            { title: 'قواعد البيانات', desc: 'تشغيل PostgreSQL و MySQL و Redis و MongoDB بسرعة NVMe العالية', icon: Database },
          ].map((item, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border border-border/50 transition-smooth hover:border-primary/30 ${
                index % 2 === 0 ? 'bg-muted/30' : 'bg-background'
              }`}
            >
              <div className='flex items-center gap-3 mb-2'>
                <div className='w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center'>
                  <item.icon className='h-5 w-5 text-primary' aria-hidden='true' />
                </div>
                <h4 className='font-semibold text-foreground'>{item.title}</h4>
              </div>
              <p className='text-sm text-muted-foreground pr-13'>{item.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    ),
  },
];

export function Features() {
  return (
    <section id='features' className='py-16 lg:py-24' aria-labelledby='features-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mx-auto text-center mb-16'>
          <h2 id='features-title' className='text-3xl sm:text-4xl font-bold text-foreground mb-4'>
            تجربة <span className='text-primary'>استضافة</span> متكاملة
          </h2>
          <p className='text-lg text-muted-foreground'>
            كل ما تحتاجه لإطلاق وتوسيع مشاريعك — من لوحة تحكم عربية إلى تفعيل فوري بدفع محلي
          </p>
        </div>

        <div className='space-y-20'>
          {showcaseSections.map((section) => (
            <div
              key={section.id}
              className={`flex flex-col lg:flex-row gap-12 items-start ${
                section.reverse ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Text Column */}
              <div className={`w-full lg:w-1/2 min-w-0 ${section.reverse ? 'text-left' : 'text-right'}`}>
                <span className='inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4'>
                  {section.badge}
                </span>
                <h3 className='text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-6'>
                  {section.title}
                </h3>
                <p className='text-lg text-muted-foreground leading-relaxed mb-8'>
                  {section.description}
                </p>
                <div className='mt-8'>
                  <Link href='#pricing'>
                    <Button size='lg' className='gap-2'>
                      استعرض الباقات
                      <ArrowLeft className='h-5 w-5' aria-hidden='true' />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Visual Column */}
              <div className='w-full lg:w-1/2 min-w-0 flex justify-center'>
                {section.visual}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}