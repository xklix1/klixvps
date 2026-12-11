import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowRight, Users, Code, Globe, Zap, Heart, Mail } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'وظائف - KLIX',
  description: 'انضم لفريق KLIX. نبحث عن مطورين، مهندسي أنظمة، ومتخصصي دعم لبناء أفضل منصة استضافة في مصر.',
};

const jobs = [
  {
    id: 'senior-backend',
    title: 'مطور Backend أول (Node.js/Go)',
    department: 'الهندسة',
    location: 'عن بعد / القاهرة',
    type: 'دوام كامل',
    description: 'بناء وتطوير APIs عالية الأداء، خدمات الفوترة، وأنظمة التوفير التلقائي للسيرفرات.',
    requirements: ['خبرة 4+ سنوات في Node.js أو Go', 'إتقان PostgreSQL و Redis', 'خبرة في Docker/Kubernetes', 'فهم قوي لأنظمة الموزعة'],
    preferred: ['خبرة في استضافة السحابة', 'مساهمات في مشاريع مفتوحة المصدر'],
  },
  {
    id: 'devops-engineer',
    title: 'مهندس DevOps / SRE',
    department: 'الهندسة',
    location: 'عن بعد / القاهرة',
    type: 'دوام كامل',
    description: 'إدارة البنية التحتية، CI/CD، المراقبة، وأتمتة عمليات النشر والتوسع.',
    requirements: ['خبرة 3+ سنوات في DevOps', 'إتقان Terraform، Ansible', 'Kubernetes production experience', 'Prometheus/Grafana/Loki'],
    preferred: ['شهادة CKA/CKAD', 'خبرة في OVHcloud/AWS'],
  },
  {
    id: 'support-engineer',
    title: 'مهندس دعم فني (عربي/إنجليزي)',
    department: 'الدعم',
    location: 'القاهرة / هجين',
    type: 'دوام كامل',
    description: 'تقديم دعم تقني متميز للعملاء عبر التذاكر، الدردشة، والهاتف. استكشاف أخطاء Linux، الشبكات، والتطبيقات.',
    requirements: ['إتقان Linux CLI', 'فهم الشبكات (DNS، TCP/IP، HTTP)', 'مهارات تواصل ممتازة بالعربية', 'خبرة في WHMCS أو أنظمة تذاكر مشابهة'],
    preferred: ['شهادات Linux (RHCE/LFCS)', 'خبرة في استضافة VPS'],
  },
  {
    id: 'frontend-developer',
    title: 'مطور Frontend (React/Next.js)',
    department: 'الهندسة',
    location: 'عن بعد / القاهرة',
    type: 'دوام كامل',
    description: 'تطوير واجهات مستخدم حديثة للوحة التحكم، صفحة الهبوط، ولوحة الإدارة باستخدام Next.js و Tailwind.',
    requirements: ['خبرة 3+ سنوات في React/Next.js', 'إتقان TypeScript و Tailwind CSS', 'خبرة في RTL و i18n', 'فهم الأداء و Core Web Vitals'],
    preferred: ['خبرة في لوحة تحكم SaaS', 'معرفة بـ shadcn/ui أو Radix'],
  },
];

const benefits = [
  { icon: Heart, title: 'صحة ورفاهية', desc: 'تأمين طبي شامل لك ولعائلتك، إجازة سنوية 21 يوم + إجازات رسمية' },
  { icon: Zap, title: 'تطوير مستمر', desc: 'ميزانية سنوية 15,000 ج.م للتدريب، مؤتمرات، وكتب. وقت مخصص للتعلم أسبوعياً' },
  { icon: Globe, title: 'مرونة العمل', desc: 'عمل عن بعد كامل أو هجين، ساعات مرنة، تركيز على المخرجات لا الساعات' },
  { icon: Code, title: 'أدوات مميزة', desc: 'MacBook Pro أو ThinkPad، شاشات 4K، رخص JetBrains، GitHub Copilot' },
  { icon: Users, title: 'فريق متميز', desc: 'فريق صغير، تأثير كبير، ثقافة شفافة، قرارات بتوافق الآراء' },
  { icon: Mail, title: 'تواصل مباشر', desc: 'لا بيروقراطية — تواصل مباشر مع المؤسسين، اجتماعات أسبوعية قصيرة' },
];

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        {/* Hero */}
        <section className='relative py-20 lg:py-28 overflow-hidden' aria-labelledby='careers-hero'>
          <div className='absolute inset-0 -z-10'>
            <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl' />
            <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl' />
          </div>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='text-center max-w-4xl mx-auto'>
              <h1 id='careers-hero' className='text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6'>
                ابني <span className='text-brand-400'>مستقبل الاستضافة</span> معنا
              </h1>
              <p className='text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10'>
                نبحث عن مهندسين شغوفين لتبسيط الاستضافة السحابية للمطورين في مصر.
                فريق صغير، تأثير كبير، تقنيات حديثة.
              </p>
              <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
                <Link href='#open-positions'>
                  <Button size='lg'>
                    عرض الوظائف الشاغرة
                    <ArrowRight className='h-5 w-5' />
                  </Button>
                </Link>
                <Link href='/contact'>
                  <Button variant='outline' size='lg'>أرسل سيرتك الذاتية</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className='py-20 lg:py-28 bg-slate-950/50' aria-labelledby='benefits-title'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='text-center max-w-3xl mx-auto mb-16'>
              <h2 id='benefits-title' className='text-3xl sm:text-4xl font-bold text-white mb-4'>
                لماذا <span className='text-brand-400'>تعمل في KLIX</span>؟
              </h2>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {benefits.map((benefit) => (
                <Card key={benefit.title} className='h-full hover:border-brand-500/30 transition-colors' padding='lg'>
                  <div className='w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mb-4'>
                    <benefit.icon className='h-6 w-6 text-brand-400' />
                  </div>
                  <h3 className='text-lg font-semibold text-white mb-2'>{benefit.title}</h3>
                  <p className='text-slate-400 leading-relaxed'>{benefit.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section id='open-positions' className='py-20 lg:py-28' aria-labelledby='jobs-title'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='text-center max-w-3xl mx-auto mb-16'>
              <h2 id='jobs-title' className='text-3xl sm:text-4xl font-bold text-white mb-4'>
                الوظائف <span className='text-brand-400'>الشاغرة</span>
              </h2>
              <p className='text-lg text-slate-400'>
                لم تجد ما يناسبك؟ <Link href='/contact' className='text-brand-400 hover:underline'>أرسل لنا سيرتك</Link> — نحن دائماً نبحث عن المواهب.
              </p>
            </div>

            <div className='space-y-6'>
              {jobs.map((job) => (
                <Card key={job.id} className='hover:border-brand-500/30 transition-colors' padding="lg">
                  <div className='flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6'>
                    <div className='flex-1'>
                      <div className='flex flex-wrap gap-2 mb-4'>
                        <Badge variant='outline' className='text-xs'>{job.department}</Badge>
                        <Badge variant="outline" className='text-xs'>{job.location}</Badge>
                        <Badge variant='outline' className='text-xs'>{job.type}</Badge>
                      </div>
                      <h3 className='text-2xl font-bold text-white mb-3'>{job.title}</h3>
                      <p className='text-slate-400 leading-relaxed mb-6'>{job.description}</p>

                      <div className='grid md:grid-cols-2 gap-6'>
                        <div>
                          <h4 className='font-semibold text-white mb-3 flex items-center gap-2'>
                            <Code className='h-5 w-5 text-brand-400' />
                            المتطلبات
                          </h4>
                          <ul className='space-y-2 text-slate-300'>
                            {job.requirements.map((req, i) => (
                              <li key={i} className='flex items-center gap-2'>
                                <span className='w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0 mt-1.5' />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className='font-semibold text-white mb-3 flex items-center gap-2'>
                            <Zap className='h-5 w-5 text-brand-400' />
                            مفضل
                          </h4>
                          <ul className='space-y-2 text-slate-300'>
                            {job.preferred.map((pref, i) => (
                              <li key={i} className='flex items-center gap-2'>
                                <span className='w-1.5 h-1.5 rounded-full bg-brand-500/50 flex-shrink-0 mt-1.5' />
                                {pref}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className='lg:w-48 flex-shrink-0'>
                      <Link href={`/contact?job=${job.id}`}>
                        <Button className='w-full h-12 text-lg' size='lg'>
                          تقدم الآن
                          <ArrowRight className='h-5 w-5' />
                        </Button>
                      </Link>
                    </div>
                  </div>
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
                لم تجد الوظيفة المناسبة؟
              </h2>
              <p className='text-lg text-slate-300 mb-8 max-w-2xl mx-auto'>
                نحن دائماً نبحث عن مواهب استثنائية. أرسل سيرتك الذاتية وسنتواصل معك عند توفر فرصة مناسبة.
              </p>
              <Link href='/contact'>
                <Button size='lg'>
                  أرسل سيرتك الذاتية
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