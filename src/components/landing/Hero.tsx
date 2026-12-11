'use client';

import Link from 'next/link';
import { ArrowRight, Server, Shield, Zap, Globe, Lock, Download, Monitor, Database, Users, Code, Terminal, Layers, CheckCircle, Sparkles, Zap as ZapIcon, Globe as GlobeIcon, Lock as LockIcon, Shield as ShieldIcon, HardDrive, Cpu, Activity, ArrowRight as ArrowRightIcon, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const useCases = [
  {
    icon: Code,
    title: 'استضافة تطبيقات الويب و API',
    description: 'نشر تطبيقات Node.js, Python, Go, PHP، أو .NET مع أداء مستقر وزمن انتقال منخفض للمستخدمين في مصر والشرق الأوسط.',
    features: ['دعم Docker و Kubernetes', 'قواعد بيانات مدارة (PostgreSQL, Redis)', 'شهادات SSL مجانية', 'تكامل CI/CD'],
  },
  {
    icon: Server,
    title: 'خوادم الألعاب والمجتمعات',
    description: 'خوادم مخصصة للألعاب (Minecraft, CS, Valheim, Rust) مع حماية DDoS مدمجة وزمن انتقال منخفض للاعبين في المنطقة.',
    features: ['حماية DDoS متقدمة', 'نسخ احتياطية تلقائية', 'لوحة تحكم سهلة', 'دعم Mods/Plugins'],
  },
  {
    icon: Database,
    title: 'قواعد البيانات والتخزين السحابي',
    description: 'تشغيل PostgreSQL, MySQL, MongoDB, Redis مع أداء NVMe عالي وموثوقية مستوى المؤسسات.',
    features: ['تخزين NVMe SSD', 'نسخ احتياطية يومية مشفرة', 'توسع أفقي/رأسي', 'مراقبة أداء مباشرة'],
  },
  {
    icon: GlobeIcon,
    title: 'مواقع التجارة الإلكترونية',
    description: 'استضافة متاجر WooCommerce, Shopify Headless, Magento مع سرعة تحميل فائقة وأمان PCI DSS.',
    features: ['شهادات SSL مجانية', 'CDN عالمي', 'دفع محلي (InstaPay/Vodafone Cash)', 'امتثال PCI DSS'],
  },
];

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
    icon: ShieldIcon,
    title: 'حماية DDoS مدمجة (Layer 3/4/7)',
    description: 'حماية تلقائية متعددة الطبقات ضد هجمات حجب الخدمة الموزعة، مع قواعد مخصصة للتطبيقات الحرجة.',
  },
  {
    icon: LockIcon,
    title: 'عزل كامل وأمان مستوى المؤسسات',
    description: 'عزل كامل على مستوى Kernel مع KVM، مفاتيح SSH افتراضية، وجدران حماية قابلة للتكوين لكل VPS.',
  },
];

const faqs = [
  {
    question: 'ما طرق الدفع المتاحة؟',
    answer: 'نقبل الدفع عبر InstaPay و Vodafone Cash بالجنيه المصري. لا حاجة لبطاقات ائتمان دولية أو تحويلات بنكية معقدة.',
  },
  {
    question: 'كم يستغرق تفعيل السيرفر بعد الدفع؟',
    answer: 'بعد موافقة الإدارة على الطلب (خلال دقائق إلى ساعات العمل)، يتم تفعيل السيرفر تلقائياً خلال 5-15 دقيقة.',
  },
  {
    question: 'هل يمكنني ترقية الباقة لاحقاً؟',
    answer: 'نعم، يمكنك ترقية الباقة في أي وقت من لوحة التحكم. سيتم احتساب الفرق تناسبياً وتنفيذه فوراً.',
  },
  {
    question: 'ماذا لو احتجت مساعدة تقنية؟',
    answer: 'فريق الدعم متاح 24/7 باللغة العربية عبر نظام التذاكر. وقت الاستجابة المتوسط أقل من 30 دقيقة.',
  },
  {
    question: 'هل توجد فترة تجريبية مجانية؟',
    answer: 'لا توجد فترة تجريبية، لكن يمكنك إلغاء الخدمة خلال 48 ساعة لاسترداد المبلغ الكامل (حسب سياسة الاسترداد).',
  },
  {
    question: 'أين تقع مراكز البيانات؟',
    answer: 'جميع السيرفرات في مراكز بيانات أوروبية (فرنسا، ألمانيا، بريطانيا) مع زمن انتقال منخفض للشرق الأوسط.',
  },
];

export function Hero() {
  return (
    <section className='relative pt-20 pb-16 lg:pt-28 lg:pb-24' aria-labelledby='hero-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='grid lg:grid-cols-2 gap-12 lg:gap-16 items-center'>
          {/* Right column (Text) - RTL aligned */}
          <div className='text-right'>
            <div className='inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6'>
              <span className='relative flex h-2 w-2'>
                <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75' />
                <span className='relative inline-flex rounded-full h-2 w-2 bg-primary' />
              </span>
              متاح الآن في مصر — دفع بالجنيه المصري عبر InstaPay و Vodafone Cash
            </div>

            <h1 id='hero-title' className='text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6'>
              سيرفرات <span className='text-primary'>VPS أوروبية</span> فورية
              <br />
              <span className='text-muted-foreground font-normal'>مصممة للسوق المصري</span>
            </h1>

            <p className='text-base sm:text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed'>
              انشر تطبيقاتك على خوادم سحابية أوروبية عالية الأداء (OVHcloud) مع دفع محلي فوري.
              تخزين NVMe SSD، معالجات AMD EPYC، حماية DDoS مدمجة، ووصول جذر كامل.
              لا بطاقات ائتمان، لا تحويلات دولية، لا تعقيدات.
            </p>

            <div className='flex flex-col sm:flex-row items-start justify-end gap-4'>
              <Link href='#pricing'>
                <Button size='lg' className='w-full sm:w-auto'>
                  استعرض الباقات
                  <ArrowRight className='h-5 w-5' aria-hidden='true' />
                </Button>
              </Link>
              <Link href='/register'>
                <Button variant='outline' size='lg' className='w-full sm:w-auto'>
                  اطلب سيرفرك الآن
                </Button>
              </Link>
            </div>

            <div className='mt-10 flex flex-wrap items-center justify-end gap-6 text-sm text-muted-foreground'>
              <div className='flex items-center gap-2'>
                <Shield className='h-5 w-5 text-primary' />
                <span>حماية DDoS</span>
              </div>
              <div className='flex items-center gap-2'>
                <Monitor className='h-5 w-5 text-primary' />
                <span>سعة 99.9%</span>
              </div>
              <div className='flex items-center gap-2'>
                <Download className='h-5 w-5 text-primary' />
                <span>نسخ احتياطية يومية</span>
              </div>
              <div className='flex items-center gap-2'>
                <Server className='h-5 w-5 text-primary' />
                <span>مراكز بيانات EU</span>
              </div>
            </div>
          </div>

          {/* Left column (Product Proof) - Server Control Panel Preview */}
          <div className='relative'>
            <Card className='border-border bg-card/50 backdrop-blur-sm'>
              <div className='mb-4 flex items-center gap-2 border-b border-border pb-3'>
                <div className='flex gap-1.5'>
                  <div className='w-3 h-3 rounded-full bg-red-500' />
                  <div className='w-3 h-3 rounded-full bg-yellow-500' />
                  <div className='w-3 h-3 rounded-full bg-green-500' />
                </div>
                <div className='flex-1 text-center text-sm text-muted-foreground font-mono'>
                  panel.klix.eg
                </div>
              </div>
              <div className='space-y-4'>
                <div className='grid grid-cols-2 gap-4'>
                  <div className='p-3 bg-muted/50 rounded-md'>
                    <p className='text-xs text-muted-foreground uppercase tracking-wider'>Hostname</p>
                    <p className='text-sm font-mono text-foreground tabular-nums dir-ltr'>web-prod-01</p>
                  </div>
                  <div className='p-3 bg-muted/50 rounded-md'>
                    <p className='text-xs text-muted-foreground uppercase tracking-wider'>IPv4</p>
                    <p className='text-sm font-mono text-foreground tabular-nums dir-ltr'>185.224.138.xxx</p>
                  </div>
                  <div className='p-3 bg-muted/50 rounded-md'>
                    <p className='text-xs text-muted-foreground uppercase tracking-wider'>OS</p>
                    <p className='text-sm font-medium text-foreground'>Ubuntu 24.04 LTS</p>
                  </div>
                  <div className='p-3 bg-muted/50 rounded-md'>
                    <p className='text-xs text-muted-foreground uppercase tracking-wider'>Status</p>
                    <p className='text-sm font-medium text-green-400 flex items-center gap-1'>
                      <span className='h-2 w-2 rounded-full bg-green-400' aria-hidden='true' />
                      Active
                    </p>
                  </div>
                </div>
                <div className='p-3 bg-muted/50 rounded-md'>
                  <p className='text-xs text-muted-foreground uppercase tracking-wider mb-2'>Resources</p>
                  <div className='grid grid-cols-4 gap-3 text-center'>
                    <div>
                      <p className='text-lg font-bold text-foreground tabular-nums dir-ltr'>4</p>
                      <p className='text-xs text-muted-foreground'>vCPU</p>
                    </div>
                    <div>
                      <p className='text-lg font-bold text-foreground tabular-nums dir-ltr'>8</p>
                      <p className='text-xs text-muted-foreground'>GB RAM</p>
                    </div>
                    <div>
                      <p className='text-lg font-bold text-foreground tabular-nums dir-ltr'>160</p>
                      <p className='text-xs text-muted-foreground'>GB NVMe</p>
                    </div>
                    <div>
                      <p className='text-lg font-bold text-foreground tabular-nums dir-ltr'>1</p>
                      <p className='text-xs text-muted-foreground'>Gbps</p>
                    </div>
                  </div>
                </div>
                <div className='flex items-center gap-3 pt-2 border-t border-border'>
                  <Button variant='outline' size='sm' className='flex-1'>
                    إعادة تشغيل
                  </Button>
                  <Button variant='outline' size='sm' className='flex-1'>
                    إعادة تثبيت
                  </Button>
                  <Button variant='secondary' size='sm' className='flex-1'>
                    Console
                  </Button>
                </div>
              </div>
            </Card>
            <p className='mt-4 text-center text-sm text-muted-foreground'>
              معاينة حقيقية للوحة تحكم KLIX
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}