import Link from 'next/link';
import { ArrowRight, Server, Shield, Zap, Globe, Lock, Download, Monitor, Database, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const features = [
  {
    icon: Shield,
    title: 'حماية Anti-DDoS من مستوى المؤسسات',
    description: 'حماية تلقائية ضد هجمات حجب الخدمة الموزعة (DDoS) مع مراقبة على مدار الساعة.',
  },
  {
    icon: Zap,
    title: 'أداء NVMe فائق السرعة',
    description: 'تخزين NVMe SSD عالي الأداء مع زمن وصول منخفض جداً لتطبيقاتك الحرجة.',
  },
  {
    icon: Globe,
    title: 'حركة مرور غير محدودة',
    description: 'عرض نطاق ترددي غير محدود في مراكز بيانات أوروبية مع زمن انتقال منخفض للشرق الأوسط.',
  },
  {
    icon: Lock,
    title: 'وصول جذر كامل (Root Access)',
    description: 'تحكم كامل في خادمك مع وصول SSH/RDP وجذر النظام لتنصيب أي برامج تحتاجها.',
  },
  {
    icon: Database,
    title: 'نسخ احتياطية يومية آلية',
    description: 'نسخ احتياطية يومية مشفرة مع استعادة بنقرة واحدة وراحتها لمدة 7 أيام.',
  },
  {
    icon: Users,
    title: 'دعم تقني عربي 24/7',
    description: 'فريق دعم ناطق بالعربية متاح على مدار الساعة عبر التذاكر والدردشة المباشرة.',
  },
];

export function Hero() {
  return (
    <section className='relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden' aria-labelledby='hero-title'>
      <div className='absolute inset-0 -z-10'>
        <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse' />
        <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse' style={{ animationDelay: '1s' }} />
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-3xl' />
      </div>

      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-4xl mx-auto'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-8 animate-in'>
            <span className='relative flex h-2 w-2'>
              <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75' />
              <span className='relative inline-flex rounded-full h-2 w-2 bg-brand-500' />
            </span>
            متاح الآن في مصر — دفع بالجنيه المصري
          </div>

          <h1 id='hero-title' className='text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-in'>
            خوادم <span className='text-brand-400'>VPS أوروبية</span> فورية
            <br />
            <span className='text-slate-300 font-normal'>مصممة للسوق المصري</span>
          </h1>

          <p className='text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 animate-in' style={{ animationDelay: '100ms' }}>
            انشر تطبيقاتك على خوادم سحابية أوروبية عالية الأداء مع دفع محلي عبر
            <span className='font-medium text-brand-400'>InstaPay</span> و
            <span className='font-medium text-brand-400'>Vodafone Cash</span>.
            لا بطاقات ائتمان، لا تحويلات دولية، لا تعقيدات.
          </p>

          <div className='flex flex-col sm:flex-row items-center justify-center gap-4 animate-in' style={{ animationDelay: '200ms' }}>
            <Link href='#pricing'>
              <Button size='lg' className='w-full sm:w-auto'>
                استعرض الباقات
                <ArrowRight className='h-5 w-5' aria-hidden='true' />
              </Button>
            </Link>
            <Link href='/register'>
              <Button variant='outline' size='lg' className='w-full sm:w-auto'>
                ابدأ مجاناً
              </Button>
            </Link>
          </div>

          <div className='mt-16 flex flex-wrap items-center justify-center gap-8 text-slate-500 animate-in' style={{ animationDelay: '300ms' }}>
            <div className='flex items-center gap-2'>
              <Shield className='h-5 w-5 text-brand-500' />
              <span className='text-sm'>حماية DDoS</span>
            </div>
            <div className='flex items-center gap-2'>
              <Monitor className='h-5 w-5 text-brand-500' />
              <span className='text-sm'>سعة 99.9%</span>
            </div>
            <div className='flex items-center gap-2'>
              <Download className='h-5 w-5 text-brand-500' />
              <span className='text-sm'>نسخ احتياطية يومية</span>
            </div>
            <div className='flex items-center gap-2'>
              <Server className='h-5 w-5 text-brand-500' />
              <span className='text-sm'>مراكز بيانات EU</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section id='features' className='py-20 lg:py-28 bg-slate-950/50' aria-labelledby='features-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 id='features-title' className='text-3xl sm:text-4xl font-bold text-white mb-4'>
            لماذا تختار <span className='text-brand-400'>KLIX</span>؟
          </h2>
          <p className='text-lg text-slate-400'>
            ميزات من مستوى المؤسسات مصممة خصيصاً للمطورين والشركات في مصر
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className='group hover:border-brand-500/30 transition-colors h-full'
              padding='lg'
            >
              <div className='w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mb-4 group-hover:bg-brand-500/20 transition-colors'>
                <feature.icon className='h-6 w-6 text-brand-400' aria-hidden='true' />
              </div>
              <h3 className='text-lg font-semibold text-white mb-2'>{feature.title}</h3>
              <p className='text-slate-400 leading-relaxed'>{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className='py-20 lg:py-28' aria-labelledby='cta-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <Card className='relative overflow-hidden bg-gradient-to-br from-brand-900/30 to-slate-950 border-brand-500/20' padding='lg'>
          <div className='absolute inset-0 -z-10'>
            <div className='absolute top-0 right-0 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl' />
            <div className='absolute bottom-0 left-0 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl' />
          </div>

          <div className='text-center max-w-2xl mx-auto'>
            <h2 id='cta-title' className='text-3xl sm:text-4xl font-bold text-white mb-4'>
              جاهز للبدء؟ انشر أول خادم في دقائق
            </h2>
            <p className='text-lg text-slate-300 mb-8'>
              اختر باقتك، ادفع محلياً، واحصل على خادم VPS أوروبي جاهز للعمل فوراً.
              لا عقود طويلة، لا رسوم خفية.
            </p>
            <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
              <Link href='/register'>
                <Button size='lg' className='w-full sm:w-auto'>
                  إنشاء حساب مجاني
                  <ArrowRight className='h-5 w-5' />
                </Button>
              </Link>
              <Link href='#pricing'>
                <Button variant='outline' size='lg' className='w-full sm:w-auto border-slate-600 hover:border-brand-500'>
                  مشاهدة الباقات
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}



