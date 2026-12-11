'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Search, ChevronRight, LifeBuoy, BookOpen, MessageSquare, Send, Loader2, ArrowRight, Server, CreditCard, Shield, Users, Eye } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const categories = [
  { icon: Server, title: 'البدء', slug: 'getting-started', count: 8, desc: 'إنشاء الحساب، أول طلب، إعداد السيرفر' },
  { icon: CreditCard, title: 'الفوترة والدفع', slug: 'billing', count: 6, desc: 'InstaPay، Vodafone Cash، الفواتير، الاسترداد' },
  { icon: Server, title: 'إدارة السيرفرات', slug: 'servers', count: 12, desc: 'التحكم، المراقبة، النسخ الاحتياطي، إعادة التثبيت' },
  { icon: Shield, title: 'الأمان والشبكة', slug: 'security', count: 7, desc: 'DDoS، جدار الحماية، SSH، مفاتيح API' },
  { icon: MessageSquare, title: 'الدعم والتذاكر', slug: 'support', count: 5, desc: 'كيفية فتح تذكرة، أوقات الرد، التصعيد' },
  { icon: BookOpen, title: 'الأسئلة الشائعة', slug: 'faq', count: 15, desc: 'إجابات سريعة لأكثر الأسئلة تكراراً' },
];

const popularArticles = [
  { title: 'كيف أطلب أول VPS؟', category: 'البدء', reads: '2.4K' },
  { title: 'إعداد مفاتيح SSH للوصول الآمن', category: 'الأمان', reads: '1.8K' },
  { title: 'فهم الفواتير وطرق الدفع', category: 'الفوترة', reads: '1.5K' },
  { title: 'إعادة تثبيت نظام التشغيل', category: 'السيرفرات', reads: '1.2K' },
  { title: 'تكوين النسخ الاحتياطية اليومية', category: 'السيرفرات', reads: '980' },
  { title: 'استكشاف أخطاء الاتصال الشبكي', category: 'الشبكة', reads: '870' },
];

const faqs = [
  { q: 'كم يستغرق تفعيل السيرفر بعد الدفع؟', a: 'بعد موافقة الإدارة (دقائق إلى ساعات العمل)، التفعيل التلقائي يتم خلال 5-15 دقيقة.' },
  { q: 'هل يمكنني تغيير الباقة لاحقاً؟', a: 'نعم، من لوحة التحكم اختر "ترقية/تخفيض". يُحتسب الفرق تناسبياً ويطبق فوراً.' },
  { q: 'ماذا لو نسيت كلمة مرور الجذر (root)?', a: 'من لوحة التحكم → السيرفر → "إعادة تعيين كلمة مرور الجذر". يستغرق 2-3 دقائق.' },
  { q: 'هل تدعمون IPv6؟', a: 'حالياً نقدم IPv4 فقط. IPv6 قيد التخطيط للمرحلة القادمة.' },
  { q: 'كيف أتواصل مع الدعم الفني؟', a: 'من لوحة التحكم افتح تذكرة جديدة، أو راسل support@klix.eg. الرد خلال ساعات العمل.' },
  { q: 'ما سياسة النسخ الاحتياطي؟', a: 'نسخ احتياطي يومي تلقائي يُحفظ لـ 7 أيام. استعادة بنقرة واحدة من لوحة التحكم.' },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearching(true);
    setTimeout(() => {
      setSearching(false);
    }, 1000);
  };

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12 text-center'>
            <h1 className='text-3xl sm:text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3'>
              <LifeBuoy className='h-8 w-8 text-brand-400' />
              مركز المساعدة
            </h1>
            <p className='text-lg text-slate-400 max-w-2xl mx-auto mb-8'>
              ابحث عن إجابات، تصفح الأدلة، أو تواصل مع فريق الدعم
            </p>

            <form onSubmit={handleSearch} className='max-w-xl mx-auto'>
              <div className='relative'>
                <Search className='absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500' />
                <input
                  type='search'
                  placeholder='ابحث في مركز المساعدة... (مثال: "إعداد SSH", "استرداد", "نسخ احتياطي")'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className='w-full px-4 py-3 pr-12 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-base'
                />
              </div>
              {searching && <p className='mt-2 text-sm text-brand-400'>جاري البحث...</p>}
            </form>
          </div>

          {/* Quick Actions */}
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12'>
            <Link href='/contact'>
              <Card className='h-full hover:border-brand-500/30 transition-colors text-center' padding='lg'>
                <MessageSquare className='h-10 w-10 text-brand-400 mx-auto mb-3' />
                <h3 className='font-semibold text-white mb-1'>تواصل مع الدعم</h3>
                <p className='text-sm text-slate-400'>افتح تذكرة أو راسلنا مباشرة</p>
              </Card>
            </Link>
            <Link href='/docs'>
              <Card className='h-full hover:border-brand-500/30 transition-colors text-center' padding='lg'>
                <BookOpen className='h-10 w-10 text-green-400 mx-auto mb-3' />
                <h3 className='font-semibold text-white mb-1'>توثيق API</h3>
                <p className='text-sm text-slate-400'>مراجع المطورين والأمثلة</p>
              </Card>
            </Link>
            <Link href='/community'>
              <Card className='h-full hover:border-brand-500/30 transition-colors text-center' padding='lg'>
                <Users className='h-10 w-10 text-purple-400 mx-auto mb-3' />
                <h3 className='font-semibold text-white mb-1'>منتدى المجتمع</h3>
                <p className='text-sm text-slate-400'>شارك وتعلّم من المطورين</p>
              </Card>
            </Link>
            <Link href='/tickets'>
              <Card className='h-full hover:border-brand-500/30 transition-colors text-center' padding='lg'>
                <Send className='h-10 w-10 text-orange-400 mx-auto mb-3' />
                <h3 className='font-semibold text-white mb-1'>تذكرة جديدة</h3>
                <p className='text-sm text-slate-400'>أبلغ عن مشكلة أو اطرح سؤالاً</p>
              </Card>
            </Link>
          </div>

          {/* Categories */}
          <section aria-labelledby='categories-title' className='mb-12'>
            <h2 id='categories-title' className='text-2xl font-bold text-white mb-6'>تصفح حسب الفئة</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              {categories.map((cat) => (
                <Link key={cat.slug} href={`/help/${cat.slug}`}>
                  <Card className='h-full hover:border-brand-500/30 transition-colors group' padding='lg'>
                    <div className='flex items-start gap-4'>
                      <div className='w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center group-hover:bg-brand-500/20 transition-colors'>
                        <cat.icon className='h-6 w-6 text-brand-400' />
                      </div>
                      <div className='flex-1 min-w-0'>
                        <h3 className='font-semibold text-white group-hover:text-brand-400 transition-colors'>{cat.title}</h3>
                        <p className='text-sm text-slate-400 mb-2'>{cat.desc}</p>
                        <span className='text-xs text-slate-500'>{cat.count} مقالات</span>
                      </div>
                      <ChevronRight className='h-5 w-5 text-slate-500 group-hover:text-brand-400 transition-colors flex-shrink-0' />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          {/* Popular Articles */}
          <section aria-labelledby='popular-title' className='mb-12'>
            <div className='flex items-center justify-between mb-6'>
              <h2 id='popular-title' className='text-2xl font-bold text-white'>الأكثر قراءة</h2>
              <Link href='/help/all' className='text-sm text-brand-400 hover:underline'>عرض الكل →</Link>
            </div>
            <div className='space-y-3'>
              {popularArticles.map((article, i) => (
                <Link key={i} href={`/help/article/${article.title.toLowerCase().replace(/\s+/g, '-')}`} className='block'>
                  <Card className='hover:border-brand-500/30 transition-colors' padding='md'>
                    <div className='flex items-center justify-between'>
                      <div className='flex-1 min-w-0'>
                        <h3 className='font-semibold text-white hover:text-brand-400 transition-colors'>{article.title}</h3>
                        <div className='flex items-center gap-4 mt-1 text-sm text-slate-500'>
                          <span className='px-2 py-0.5 bg-slate-800 rounded'>{article.category}</span>
                          <span className='flex items-center gap-1'>
                            <Eye className='h-3 w-3' />
                            {article.reads} قراءة
                          </span>
                        </div>
                      </div>
                      <ChevronRight className='h-5 w-5 text-slate-500' />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          {/* FAQ Preview */}
          <section aria-labelledby='faq-title' className='mb-12'>
            <div className='flex items-center justify-between mb-6'>
              <h2 id='faq-title' className='text-2xl font-bold text-white'>أسئلة شائعة سريعة</h2>
              <Link href='/faq' className='text-sm text-brand-400 hover:underline'>عرض جميع الأسئلة →</Link>
            </div>
            <div className='space-y-3'>
              {faqs.map((faq, i) => (
                <details key={i} className='group'>
                  <summary className='flex items-center justify-between p-4 bg-slate-900/50 border border-slate-800 rounded-lg cursor-pointer list-none'>
                    <span className='font-medium text-white pr-4'>{faq.q}</span>
                    <ChevronRight className='h-5 w-5 text-slate-500 group-open:rotate-90 transition-transform flex-shrink-0' />
                  </summary>
                  <div className='p-4 border border-slate-800 border-t-0 rounded-b-lg bg-slate-950/50'>
                    <p className='text-slate-400'>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* Contact Support */}
          <section className='text-center'>
            <Card className='bg-gradient-to-br from-brand-900/30 to-slate-950 border-brand-500/20' padding="lg">
              <h2 className='text-2xl font-bold text-white mb-4'>لم تجد إجابتك؟</h2>
              <p className='text-lg text-slate-300 mb-8 max-w-xl mx-auto'>
                فريق الدعم جاهز للمساعدة. افتح تذكرة وسيرد عليك مهندس خلال ساعات العمل.
              </p>
              <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
                <Link href='/tickets'>
                  <Button size='lg'>
                    <Send className='h-5 w-5' />
                    فتح تذكرة دعم
                  </Button>
                </Link>
                <Link href='/contact' className='text-brand-400 hover:underline'>
                  أو راسلنا على support@klix.eg
                </Link>
              </div>
            </Card>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}