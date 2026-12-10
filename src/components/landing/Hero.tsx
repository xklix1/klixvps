'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Server, Shield, Zap, Globe, Lock, Download, Monitor, Database, Users, Star, CheckCircle, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, MessageSquare, Code, Terminal, Layers } from 'lucide-react';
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

const testimonials = [
  {
    name: 'أحمد محمد',
    role: 'مطور Full Stack',
    content: 'نقلت مشاريعي من استضافة مشتركة إلى KLIX والفرق واضح جداً. السرعة، الاستقرار، والدعم بالعربي جعلني لا أفكر في بديل.',
    avatar: 'أح',
  },
  {
    name: 'سارة علي',
    role: 'صاحبة متجر إلكتروني',
    content: 'الدفع عبر InstaPay وفر عليا كتير. مكنتش محتاجة بطاقة ائتمان دولية. السيرفر شغال من غير أي مشاكل من 3 شهور.',
    avatar: 'سع',
  },
  {
    name: 'كريم حسن',
    role: 'مطور ألعاب',
    content: 'أحتاج موارد عالية لسيرفرات الألعاب. باقات KLIX تعطيني الأداء اللي محتاجه بسعر معقول. النسخ الاحتياطية اليومية مطمئنة.',
    avatar: 'كر',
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
    answer: 'نعم، يمكنك ترقية الباقة في أي وقت من لوحة التحكم. سيتم احتساب الفرق وتنفيذه فوراً.',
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
    answer: 'جميع السيرفرات في مراكز بيانات OVHcloud في أوروبا (فرنسا، ألمانيا، بريطانيا) مع زمن انتقال منخفض للشرق الأوسط.',
  },
];

const osTemplates = [
  { id: 'ubuntu-22.04', name: 'Ubuntu 22.04 LTS', icon: Terminal, desc: 'الأكثر شيوعاً للتطوير' },
  { id: 'ubuntu-24.04', name: 'Ubuntu 24.04 LTS', icon: Terminal, desc: 'أحدث إصدار طويل الدعم' },
  { id: 'debian-12', name: 'Debian 12', icon: Code, desc: 'خفيف ومستقر للخوادم' },
  { id: 'centos-stream-9', name: 'CentOS Stream 9', icon: Layers, desc: 'للتطبيقات المؤسسية' },
  { id: 'windows-2022', name: 'Windows Server 2022', icon: Monitor, desc: 'للتطبيقات التي تتطلب Windows' },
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
              className='group hover:border-brand-500/30 transition-all duration-300 h-full hover:shadow-lg hover:shadow-brand-500/5'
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

export function OSTemplates() {
  return (
    <section id='os-templates' className='py-20 lg:py-28' aria-labelledby='os-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 id='os-title' className='text-3xl sm:text-4xl font-bold text-white mb-4'>
            أنظمة تشغيل <span className='text-brand-400'>جاهزة للنشر</span>
          </h2>
          <p className='text-lg text-slate-400'>
            اختر نظام التشغيل المفضل لديك — يتم تثبيته تلقائياً عند إنشاء السيرفر
          </p>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4'>
          {osTemplates.map((os) => (
            <Card
              key={os.id}
              className='group hover:border-brand-500/30 transition-all duration-300 text-center p-6'
              padding='none'
            >
              <div className='w-14 h-14 rounded-xl bg-brand-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500/20 transition-colors'>
                <os.icon className='h-7 w-7 text-brand-400' aria-hidden='true' />
              </div>
              <h3 className='font-semibold text-white mb-1'>{os.name}</h3>
              <p className='text-sm text-slate-500'>{os.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section id='testimonials' className='py-20 lg:py-28 bg-slate-950/50' aria-labelledby='testimonials-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 id='testimonials-title' className='text-3xl sm:text-4xl font-bold text-white mb-4'>
            يثق بنا <span className='text-brand-400'>آلاف المطورين</span>
          </h2>
          <p className='text-lg text-slate-400'>
            آراء حقيقية من عملاء يستخدمون KLIX يومياً
          </p>
        </div>

        <div className='relative max-w-4xl mx-auto'>
          <div className='overflow-hidden'>
            <div
              className='flex transition-transform duration-500 ease-out'
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className='w-full flex-shrink-0 px-4'>
                  <Card className='bg-slate-900/50 border-slate-800 h-full' padding='lg'>
                    <div className='flex items-center gap-2 mb-4'>
                      <Star className='h-5 w-5 text-yellow-400 fill-current' aria-hidden='true' />
                      <Star className='h-5 w-5 text-yellow-400 fill-current' aria-hidden='true' />
                      <Star className='h-5 w-5 text-yellow-400 fill-current' aria-hidden='true' />
                      <Star className='h-5 w-5 text-yellow-400 fill-current' aria-hidden='true' />
                      <Star className='h-5 w-5 text-yellow-400 fill-current' aria-hidden='true' />
                    </div>
                    <p className='text-lg text-slate-300 leading-relaxed mb-6'>&ldquo;{testimonial.content}&rdquo;</p>
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400 font-bold'>
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className='font-medium text-white'>{testimonial.name}</p>
                        <p className='text-sm text-slate-500'>{testimonial.role}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <div className='flex justify-center gap-2 mt-8'>
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-brand-500 w-8'
                    : 'bg-slate-600 hover:bg-slate-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <div className='flex justify-center gap-4 mt-6'>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => setCurrentIndex((currentIndex - 1 + testimonials.length) % testimonials.length)}
              aria-label='Previous testimonial'
            >
              <ChevronLeft className='h-5 w-5' />
            </Button>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => setCurrentIndex((currentIndex + 1) % testimonials.length)}
              aria-label='Next testimonial'
            >
              <ChevronRight className='h-5 w-5' />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id='faq' className='py-20 lg:py-28' aria-labelledby='faq-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 id='faq-title' className='text-3xl sm:text-4xl font-bold text-white mb-4'>
            الأسئلة <span className='text-brand-400'>الشائعة</span>
          </h2>
          <p className='text-lg text-slate-400'>
            كل ما تحتاج معرفته قبل البدء
          </p>
        </div>

        <div className='max-w-3xl mx-auto space-y-4'>
          {faqs.map((faq, index) => (
            <Card
              key={faq.question}
              className='group overflow-hidden'
              padding='none'
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className='w-full text-right p-6 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-slate-950'
                aria-expanded={openIndex === index}
              >
                <span className='font-medium text-white text-lg pr-4'>{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 text-slate-400 transition-transform flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  aria-hidden='true'
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className='px-6 pb-6 border-t border-slate-800 text-slate-400 leading-relaxed'>
                  {faq.answer}
                </div>
              </div>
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