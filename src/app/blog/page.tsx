import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Calendar, Clock, ArrowRight, Tag, User } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'مدونة KLIX - أخبار، دروس، وتحديثات',
  description: 'أحدث الأخبار، دروس تقنية، وتحديثات المنصة من فريق KLIX. تعلم كيفية تحسين سيرفراتك VPS.',
};

const posts = [
  {
    slug: 'launch-klix-egypt',
    title: 'إطلاق KLIX رسمياً في مصر: استضافة أوروبية بدفع محلي',
    excerpt: 'نعلن اليوم عن إطلاق منصة KLIX لتوفير خوادم VPS أوروبية عالية الأداء مع دفع بالجنيه المصري عبر InstaPay و Vodafone Cash.',
    category: 'إعلان',
    date: '2025-01-20',
    readTime: '5 دقائق',
    author: 'فريق KLIX',
  },
  {
    slug: 'vps-optimization-guide',
    title: 'دليل تحسين أداء VPS: 10 نصائح للمطورين',
    excerpt: 'تعلم كيفية تحسين أداء سيرفراتك VPS من إعداد Nginx إلى تحسين قواعد البيانات والمراقبة.',
    category: 'دروس',
    date: '2025-01-15',
    readTime: '12 دقيقة',
    author: 'كريم حسن',
  },
  {
    slug: 'ddos-protection-explained',
    title: 'حماية Anti-DDoS: كيف تحمي KLIX تطبيقاتك تلقائياً',
    excerpt: 'شرح مفصل لكيفية عمل حماية DDoS المدمجة في KLIX ولماذا لا تحتاج لإعدادات إضافية.',
    category: 'أمان',
    date: '2025-01-10',
    readTime: '8 دقائق',
    author: 'أحمد خالد',
  },
  {
    slug: 'payment-methods-egypt',
    title: 'طرق الدفع المحلية في مصر: InstaPay مقابل Vodafone Cash',
    excerpt: 'مقارنة شاملة بين خيارات الدفع المحلية المتاحة على KLIX وكيفية اختيار الأنسب لك.',
    category: 'دليل',
    date: '2025-01-05',
    readTime: '6 دقائق',
    author: 'سارة محمد',
  },
  {
    slug: 'ubuntu-2404-lts-review',
    title: 'مراجعة Ubuntu 24.04 LTS على KLIX VPS',
    excerpt: 'اختبرنا أحدث إصدار LTS من Ubuntu على سيرفراتنا — إليك النتائج والأداء.',
    category: 'مراجعات',
    date: '2024-12-28',
    readTime: '10 دقائق',
    author: 'كريم حسن',
  },
  {
    slug: 'backup-strategy-vps',
    title: 'استراتيجية النسخ الاحتياطي المثالية لسيرفرات VPS',
    excerpt: 'كيف تستفيد من النسخ الاحتياطية اليومية التلقائية في KLIX وتضع خطة استعادة كوارث فعالة.',
    category: 'دروس',
    date: '2024-12-20',
    readTime: '9 دقائق',
    author: 'أحمد خالد',
  },
];

const categories = ['الكل', 'إعلان', 'دروس', 'أمان', 'دليل', 'مراجعات'];

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12 text-center'>
            <h1 className='text-3xl sm:text-4xl font-bold text-white mb-4'>مدونة KLIX</h1>
            <p className='text-lg text-slate-400 max-w-2xl mx-auto'>
              أخبار المنصة، دروس تقنية، وأفضل الممارسات لإدارة سيرفراتك VPS
            </p>
          </div>

          {/* Categories Filter */}
          <div className='flex flex-wrap gap-2 justify-center mb-10'>
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={cat === 'الكل' ? 'primary' : 'outline'}
                size='sm'
                className='border-slate-700 hover:border-brand-500'
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {posts.map((post) => (
              <Card key={post.slug} className='h-full hover:border-brand-500/30 transition-colors' padding='lg'>
                <div className='flex items-center gap-2 mb-3'>
                  <Badge variant='outline' className='text-xs'>{post.category}</Badge>
                  <span className='text-xs text-slate-500 flex items-center gap-1'>
                    <Calendar className='h-3 w-3' />
                    {post.date}
                  </span>
                  <span className='text-xs text-slate-500 flex items-center gap-1'>
                    <Clock className='h-3 w-3' />
                    {post.readTime}
                  </span>
                </div>
                <h2 className='text-xl font-bold text-white mb-3 line-clamp-2'>{post.title}</h2>
                <p className='text-slate-400 leading-relaxed mb-4 line-clamp-3'>{post.excerpt}</p>
                <div className='flex items-center justify-between pt-4 border-t border-slate-800'>
                  <span className='flex items-center gap-1 text-sm text-slate-500'>
                    <User className='h-3 w-3' />
                    {post.author}
                  </span>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant='ghost' size='sm'>
                      قراءة المزيد
                      <ArrowRight className='h-4 w-4' />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className='flex items-center justify-center gap-2 mt-12'>
            <Button variant='outline' size='sm' disabled>
              <svg className='h-4 w-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
              </svg>
            </Button>
            <Button variant="secondary" size='sm'>1</Button>
            <Button variant='outline' size='sm'>2</Button>
            <Button variant='outline' size='sm'>3</Button>
            <Button variant='outline' size='sm'>
              <svg className='h-4 w-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
              </svg>
            </Button>
          </div>

          {/* Newsletter */}
          <Card className='mt-16 bg-gradient-to-br from-brand-900/30 to-slate-950 border-brand-500/20 text-center' padding="lg">
            <h2 className='text-2xl font-bold text-white mb-4'>ابق على اطلاع</h2>
            <p className='text-slate-400 mb-6 max-w-xl mx-auto'>
              اشترك في نشرتنا البريدية لتصلك أحدث المقالات والتحديثات مباشرة في صندوق الوارد.
            </p>
            <form className='flex flex-col sm:flex-row gap-3 max-w-md mx-auto'>
              <input
                type='email'
                placeholder='بريدك الإلكتروني'
                className='flex-1 px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent'
              />
              <Button>اشتراك</Button>
            </form>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}