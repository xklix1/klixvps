import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Server, Users, Shield, Globe, Target, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'من نحن - KLIX',
  description: 'تعرف على فريق KLIX ورؤيتنا لتوفير استضافة سحابية أوروبية عالية الجودة للسوق المصري مع دفع محلي.',
};

const values = [
  { icon: Target, title: 'التركيز على العميل', desc: 'كل قرار نتخذه يهدف لتحسين تجربة المطورين والشركات في مصر' },
  { icon: Shield, title: 'الأمان أولاً', desc: 'حماية مستوى المؤسسات مدمجة في كل خدمة نقدمها' },
  { icon: Zap, title: 'الأداء العالي', desc: 'خوادم NVMe في أوروبا مع زمن انتقال منخفض للشرق الأوسط' },
  { icon: Globe, title: 'شفافية كاملة', desc: 'أسعار واضحة، لا رسوم خفية، لا عقود مجحفة' },
];

const team = [
  { name: 'أحمد خالد', role: 'المؤسس والرئيس التنفيذي', desc: 'خبرة 10+ سنوات في البنية السحابية وDevOps' },
  { name: 'سارة محمد', role: 'مدير العمليات', desc: 'متخصصة في عمليات الاستضافة ودعم العملاء' },
  { name: 'كريم حسن', role: 'مهندس أنظمة أول', desc: 'خبير في Linux، الافتراضية، والأتمتة' },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        {/* Hero */}
        <section className='relative py-20 lg:py-28 overflow-hidden' aria-labelledby='about-hero'>
          <div className='absolute inset-0 -z-10'>
            <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl' />
            <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl' />
          </div>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='text-center max-w-4xl mx-auto'>
              <h1 id='about-hero' className='text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6'>
                نبني <span className='text-brand-400'>الاستضافة</span> التي يستحقها المطورون المصريون
              </h1>
              <p className='text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10'>
                انطلقنا من معاناة حقيقية: دفع دولي معقد، دعم غير ناطق بالعربية، وسيرفرات بعيدة.
                بنينا KLIX لنقدم بديلاً أوروبياً قوياً مع دفع محلي ودعم عربي 24/7.
              </p>
              <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
                <Link href='/register'>
                  <Button size='lg'>
                    ابدأ الآن
                    <ArrowRight className='h-5 w-5' />
                  </Button>
                </Link>
                <Link href='/contact'>
                  <Button variant='outline' size='lg'>تواصل معنا</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className='py-20 lg:py-28 bg-slate-950/50' aria-labelledby='mission-title'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 id='mission-title' className='text-3xl sm:text-4xl font-bold text-white mb-6'>
                  مهمتنا: <span className='text-brand-400'>تمكين المطورين</span> في مصر
                </h2>
                <p className='text-lg text-slate-400 leading-relaxed mb-6'>
                  نؤمن أن المطورين في مصر يستحقون نفس جودة الاستضافة العالمية دون تعقيدات الدفع الدولي
                  أو حواجز اللغة. لهذا اخترنا OVHcloud الأوروبية لنقدم أداءً عالمياً مع تجربة محلية سلسة.
                </p>
                <p className='text-lg text-slate-400 leading-relaxed mb-8'>
                  كل سيرفر ننشئه، وكل تذكرة ندعمها، وكل ميزة نطورها — تصب في هدف واحد:
                  جعلك تركز على كودك، ونحن نهتم بالبنية التحتية.
                </p>
                <ul className='space-y-4'>
                  {['دفع بالجنيه المصري عبر InstaPay و Vodafone Cash', 'دعم فني عربي 24/7 عبر التذاكر', 'سيرفرات أوروبية NVMe بوقت انتقال < 60ms للشرق الأوسط', 'لا عقود سنوية إجبارية — ادفع شهرياً وألغِ 언제ما'].map((item, i) => (
                    <li key={i} className='flex items-center gap-3 text-slate-300'>
                      <span className='w-2 h-2 rounded-full bg-brand-500 flex-shrink-0 mt-1.5' />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className='relative'>
                <Card className='bg-gradient-to-br from-brand-900/30 to-slate-950 border-brand-500/20' padding="lg">
                  <div className='text-center'>
                    <Server className='h-24 w-24 text-brand-500 mx-auto mb-6' />
                    <h3 className='text-2xl font-bold text-white mb-4'>بنية تحتية عالمية</h3>
                    <p className='text-slate-400 mb-6'>
                      مراكز بيانات في فرنسا وألمانيا وبريطانيا مع حماية DDoS مدمجة
                    </p>
                    <div className='grid grid-cols-3 gap-4 text-center'>
                      <div>
                        <p className='text-3xl font-bold text-brand-400'>99.9%</p>
                        <p className='text-sm text-slate-500'>وقت تشغيل</p>
                      </div>
                      <div>
                        <p className='text-3xl font-bold text-brand-400'>&lt; 60ms</p>
                        <p className='text-sm text-slate-500'>زمن انتقال</p>
                      </div>
                      <div>
                        <p className='text-3xl font-bold text-brand-400'>24/7</p>
                        <p className='text-sm text-slate-500'>دعم عربي</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className='py-20 lg:py-28' aria-labelledby='values-title'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='text-center max-w-3xl mx-auto mb-16'>
              <h2 id='values-title' className='text-3xl sm:text-4xl font-bold text-white mb-4'>
                قيمنا <span className='text-brand-400'>الراسخة</span>
              </h2>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
              {values.map((value) => (
                <Card key={value.title} className='h-full hover:border-brand-500/30 transition-colors' padding='lg'>
                  <div className='w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mb-4'>
                    <value.icon className='h-6 w-6 text-brand-400' />
                  </div>
                  <h3 className='text-lg font-semibold text-white mb-2'>{value.title}</h3>
                  <p className='text-slate-400 leading-relaxed'>{value.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className='py-20 lg:py-28 bg-slate-950/50' aria-labelledby='team-title'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='text-center max-w-3xl mx-auto mb-16'>
              <h2 id='team-title' className='text-3xl sm:text-4xl font-bold text-white mb-4'>
                فريق <span className='text-brand-400'>KLIX</span>
              </h2>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
              {team.map((member) => (
                <Card key={member.name} className='text-center' padding='lg'>
                  <div className='w-24 h-24 rounded-full bg-brand-500/20 flex items-center justify-center mx-auto mb-4 text-brand-400 font-bold text-2xl'>
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className='text-lg font-bold text-white'>{member.name}</h3>
                  <p className='text-brand-400 text-sm mb-2'>{member.role}</p>
                  <p className='text-slate-400 text-sm'>{member.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className='py-20 lg:py-28' aria-labelledby='cta-title'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <Card className='relative overflow-hidden bg-gradient-to-br from-brand-900/30 to-slate-950 border-brand-500/20 text-center' padding="lg">
              <h2 id='cta-title' className='text-3xl sm:text-4xl font-bold text-white mb-4'>
                انضم لرحلة تبسيط الاستضافة في مصر
              </h2>
              <p className='text-lg text-slate-300 mb-8 max-w-2xl mx-auto'>
                سواء كنت مطوراً مستقلاً، شركة ناشئة، أو مؤسسة — KLIX صُمم لك.
              </p>
              <Link href='/register'>
                <Button size='lg'>
                  إنشاء حساب مجاني
                  <ArrowRight className='h-5 w-5' />
                </Button>
              </Link>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}