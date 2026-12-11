'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Search, MessageSquare, Heart, Share2, Bookmark, ChevronRight, ChevronLeft, User, Users, Clock, AlertCircle, CheckCircle, Trophy, Code, Server, Zap, Shield, XCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const categories = [
  { id: 'general', name: 'عام', icon: MessageSquare, color: 'text-brand-400', threads: 124, posts: 892 },
  { id: 'getting-started', name: 'البدء', icon: Zap, color: 'text-green-400', threads: 45, posts: 231 },
  { id: 'server-management', name: 'إدارة السيرفرات', icon: Server, color: 'text-blue-400', threads: 89, posts: 567 },
  { id: 'networking', name: 'الشبكات والأمان', icon: Shield, color: 'text-purple-400', threads: 67, posts: 423 },
  { id: 'applications', name: 'التطبيقات والنشر', icon: Code, color: 'text-orange-400', threads: 103, posts: 712 },
  { id: 'billing', name: 'الفوترة والدعم', icon: AlertCircle, color: 'text-red-400', threads: 34, posts: 189 },
  { id: 'showcase', name: 'مشاريعكم', icon: Trophy, color: 'text-yellow-400', threads: 56, posts: 345 },
  { id: 'off-topic', name: 'نقاشات عامة', icon: MessageSquare, color: 'text-slate-400', threads: 78, posts: 567 },
];

const recentThreads = [
  {
    id: 1,
    title: 'أفضل ممارسات لتأمين VPS جديد على KLIX',
    category: 'networking',
    author: { name: 'أحمد محمد', avatar: 'أح', role: 'مطور Backend', badges: ['مساهم مميز'] },
    stats: { replies: 23, views: 1450, likes: 67 },
    time: 'منذ ساعتان',
    pinned: true,
    solved: true,
  },
  {
    id: 2,
    title: 'دليل: إعداد Docker + Nginx + SSL تلقائي (Let\'s Encrypt)',
    category: 'applications',
    author: { name: 'سارة علي', avatar: 'سع', role: 'DevOps Engineer' },
    stats: { replies: 18, views: 2100, likes: 89 },
    time: 'منذ 5 ساعات',
    pinned: false,
    solved: false,
  },
  {
    id: 3,
    title: 'مشكلة: السيرفر لا يستجيب بعد إعادة التشغيل',
    category: 'server-management',
    author: { name: 'كريم حسن', avatar: 'كر', role: 'مطور Full Stack' },
    stats: { replies: 12, views: 567, likes: 15 },
    time: 'منذ يوم',
    pinned: false,
    solved: true,
  },
  {
    id: 4,
    title: 'مقارنة أداء: Ubuntu 22.04 vs 24.04 على KLIX VPS',
    category: 'general',
    author: { name: 'عمر أحمد', avatar: 'عأ', role: 'مهندس أنظمة' },
    stats: { replies: 34, views: 3200, likes: 145 },
    time: 'منذ 3 أيام',
    pinned: false,
    solved: false,
  },
  {
    id: 5,
    title: 'كيفية تحسين إعدادات MySQL/PostgreSQL على VPS بذاكرة 8GB؟',
    category: 'applications',
    author: { name: 'فاطمة محمود', avatar: 'فم', role: 'DBA' },
    stats: { replies: 28, views: 1890, likes: 78 },
    time: 'منذ 5 أيام',
    pinned: false,
    solved: false,
  },
  {
    id: 6,
    title: 'سؤال: هل يدعم KLIX عناوين IPv6 حالياً؟',
    category: 'networking',
    author: { name: 'محمد علي', avatar: 'مأ', role: 'مطور' },
    stats: { replies: 8, views: 445, likes: 12 },
    time: 'منذ أسبوع',
    pinned: false,
    solved: true,
  },
];

const topContributors = [
  { name: 'أحمد محمد', avatar: 'أح', posts: 234, solutions: 45, badge: 'خبير KLIX' },
  { name: 'سارة علي', avatar: 'سع', posts: 189, solutions: 38, badge: 'DevOps Star' },
  { name: 'كريم حسن', avatar: 'كر', posts: 156, solutions: 29, badge: 'مساهم مميز' },
  { name: 'عمر أحمد', avatar: 'عأ', posts: 134, solutions: 22, badge: 'مساهم مميز' },
  { name: 'فاطمة محمود', avatar: 'فم', posts: 98, solutions: 18, badge: 'خبير قواعد بيانات' },
];

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'solved' | 'unsolved'>('all');

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12'>
            <div className='flex items-center gap-3 mb-4'>
              <Users className='h-8 w-8 text-brand-400' />
              <div>
                <h1 className='text-3xl sm:text-4xl font-bold text-white'>منتدى مجتمع KLIX</h1>
                <p className='text-slate-400'>تواصل مع مطورين، شارك خبراتك، واحصل على المساعدة</p>
              </div>
            </div>
            <div className='flex flex-col sm:flex-row gap-4'>
              <div className='relative flex-1'>
                <Search className='absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500' />
                <input
                  type='search'
                  placeholder='ابحث في المناقشات...'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className='w-full px-4 py-3 pr-12 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent'
                />
              </div>
              <div className='flex gap-2'>
                <Button variant={filter === 'all' ? 'primary' : 'outline'} size='sm' onClick={() => setFilter('all')}>الكل</Button>
                <Button variant={filter === 'solved' ? 'primary' : 'outline'} size='sm' onClick={() => setFilter('solved')}>
                  <CheckCircle className='h-4 w-4 mr-1' /> محلولة
                </Button>
                <Button variant={filter === 'unsolved' ? 'primary' : 'outline'} size='sm' onClick={() => setFilter('unsolved')}>
                  <AlertCircle className='h-4 w-4 mr-1' /> غير محلولة
                </Button>
                <Link href='/community/new'>
                  <Button>
                    <MessageSquare className='h-4 w-4 mr-2' />
                    موضوع جديد
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className='grid lg:grid-cols-4 gap-8'>
            {/* Sidebar - Categories */}
            <aside className='lg:col-span-1'>
              <Card className='sticky top-24' padding='lg'>
                <h3 className='font-bold text-white mb-4 flex items-center gap-2'>
                  <Bookmark className='h-5 w-5' />
                  الأقسام
                </h3>
                <nav aria-label='Forum Categories'>
                  <ul className='space-y-2'>
                    {categories.map((cat) => (
                      <Link key={cat.id} href={`/community/${cat.id}`} className='block p-3 rounded-lg hover:bg-slate-800/50 transition-colors'>
                        <div className='flex items-center justify-between mb-1'>
                          <span className='flex items-center gap-2 font-medium text-white'>
                            <cat.icon className={`h-4 w-4 ${cat.color}`} />
                            {cat.name}
                          </span>
                          <Badge variant='outline' className='text-xs'>{cat.threads}</Badge>
                        </div>
                        <p className='text-xs text-slate-500'>{cat.posts} مشاركات</p>
                      </Link>
                    ))}
                  </ul>
                </nav>

                <div className='mt-8 pt-8 border-t border-slate-800'>
                  <h3 className='font-bold text-white mb-4'>أفضل المساهمين هذا الشهر</h3>
                  <ul className='space-y-3'>
                    {topContributors.map((user, i) => (
                      <li key={user.name} className='flex items-center gap-3'>
                        <div className='relative'>
                          <div className='w-9 h-9 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-sm'>
                            {user.avatar}
                          </div>
                          {user.badge && <Badge variant='outline' className='absolute -top-1 -right-1 text-xs'>{user.badge}</Badge>}
                        </div>
                        <div className='flex-1 min-w-0'>
                          <p className='font-medium text-white truncate'>{user.name}</p>
                          <p className='text-xs text-slate-500'>{user.posts} مشاركات • {user.solutions} حلول</p>
                        </div>
                        <span className='text-xl font-bold text-brand-400'>{i + 1}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </aside>

            {/* Main Content - Threads */}
            <div className='lg:col-span-3 space-y-6'>
              {/* Stats Bar */}
              <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                <Card padding='md' className='text-center'>
                  <p className='text-2xl font-bold text-brand-400'>1,247</p>
                  <p className='text-xs text-slate-500'>أعضاء</p>
                </Card>
                <Card padding='md' className='text-center'>
                  <p className='text-2xl font-bold text-green-400'>596</p>
                  <p className='text-xs text-slate-500'>موضوعات</p>
                </Card>
                <Card padding='md' className='text-center'>
                  <p className='text-2xl font-bold text-blue-400'>3,926</p>
                  <p className='text-xs text-slate-500'>مشاركات</p>
                </Card>
                <Card padding='md' className='text-center'>
                  <p className='text-2xl font-bold text-amber-400'>412</p>
                  <p className='text-xs text-slate-500'>حلول معتمدة</p>
                </Card>
              </div>

              {/* Pinned Threads */}
              <div>
                <h2 className='text-lg font-semibold text-white mb-4 flex items-center gap-2'>
                  <Bookmark className='h-5 w-5 text-amber-400' />
                  مواضيع مثبتة
                </h2>
                <div className='space-y-3'>
                  {recentThreads.filter(t => t.pinned).map((thread) => (
                    <ThreadCard key={thread.id} thread={thread} />
                  ))}
                </div>
              </div>

              {/* Recent Threads */}
              <div>
                <div className='flex items-center justify-between mb-4'>
                  <h2 className='text-lg font-semibold text-white flex items-center gap-2'>
                    <Clock className='h-5 w-5' />
                    أحدث المناقشات
                  </h2>
                  <Link href='/community/all' className='text-sm text-brand-400 hover:underline'>عرض الكل →</Link>
                </div>
                <div className='space-y-3'>
                  {recentThreads.filter(t => !t.pinned).map((thread) => (
                    <ThreadCard key={thread.id} thread={thread} />
                  ))}
                </div>
              </div>

              {/* Pagination */}
              <div className='flex items-center justify-center gap-2 pt-8'>
                <Button variant='outline' size='sm' disabled>
                  <ChevronRight className='h-4 w-4' />
                </Button>
                <Button variant="secondary" size='sm'>1</Button>
                <Button variant='outline' size='sm'>2</Button>
                <Button variant='outline' size='sm'>3</Button>
                <Button variant='outline' size='sm'>
                  <ChevronLeft className='h-4 w-4' />
                </Button>
              </div>
            </div>
          </div>

          {/* Guidelines */}
          <section className='mt-12'>
            <Card className='bg-brand-500/10 border-brand-500/20' padding='lg'>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <Shield className='h-6 w-6 text-brand-400' />
                إرشادات المجتمع
              </h2>
              <div className='grid md:grid-cols-2 gap-6 text-slate-400'>
                <ul className='space-y-2'>
                  <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-green-400' /> ابحث قبل السؤال — قد يكون له إجابة</li>
                  <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-green-400' /> استخدم عناوين واضحة ووصفية</li>
                  <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-green-400' /> ضع الكود في بلوكات <code className='bg-slate-900 px-1.5 py-0.5 rounded text-brand-400'>code</code></li>
                  <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-green-400' /> علّم الحل المقبول بـ ✓</li>
                </ul>
                <ul className='space-y-2'>
                  <li className='flex items-center gap-2'><XCircle className='h-4 w-4 text-red-400' /> لا تنشر معلومات حساسة (IP، كلمات مرور، مفاتيح)</li>
                  <li className='flex items-center gap-2'><XCircle className='h-4 w-4 text-red-400' /> لا تطلب اختراق أو تجاوز قيود</li>
                  <li className='flex items-center gap-2'><XCircle className='h-4 w-4 text-red-400' /> لا تروج خدمات منافسة</li>
                  <li className='flex items-center gap-2'><XCircle className='h-4 w-4 text-red-400' /> لا تسب أو تتعدى على الأعضاء</li>
                </ul>
              </div>
              <p className='mt-4 text-sm text-slate-500 text-center'>
                المخالفات قد تؤدي لإزالة المحتوى أو الحظر المؤقت/الدائم. <Link href='/terms' className='text-brand-400 hover:underline'>شروط الاستخدام الكاملة</Link>
              </p>
            </Card>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function ThreadCard({ thread }: { thread: typeof recentThreads[0] }) {
  return (
    <Link href={`/community/thread/${thread.id}`} className='block'>
      <Card className={`hover:border-brand-500/30 transition-colors ${thread.pinned ? 'bg-amber-500/5 border-amber-500/20' : ''}`} padding='lg'>
        <div className='flex items-start gap-4'>
          <div className='flex-shrink-0 w-12 text-center'>
            <div className='flex flex-col items-center gap-1 text-slate-500 text-sm'>
              <span className='font-bold text-white'>{thread.stats.replies}</span>
              <span>ردود</span>
              <span className='font-bold text-white'>{thread.stats.views}</span>
              <span>مشاهدات</span>
              <span className='font-bold text-white'>{thread.stats.likes}</span>
              <span>إعجاب</span>
            </div>
          </div>
          <div className='flex-1 min-w-0'>
            <div className='flex items-center gap-2 mb-2'>
              {thread.pinned && <Badge variant="outline" className='text-xs'><Bookmark className='h-3 w-3 mr-1' /> مثبت</Badge>}
              {thread.solved && <Badge variant='success' className='text-xs'>{thread.solved ? '✓ محلولة' : ''}</Badge>}
              <Link href={`/community/${thread.category}`} className='text-xs text-slate-500 hover:text-brand-400'>
                {categories.find(c => c.id === thread.category)?.name}
              </Link>
            </div>
            <h3 className='font-semibold text-white mb-1 hover:text-brand-400 transition-colors'>{thread.title}</h3>
            <div className='flex items-center gap-4 text-sm text-slate-500'>
              <div className='flex items-center gap-1'>
                <div className='w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400 text-xs font-bold'>{thread.author.avatar}</div>
                <span className='font-medium text-white'>{thread.author.name}</span>
                {thread.author.badges?.map(b => <Badge key={b} variant='outline' className='text-xs'>{b}</Badge>)}
              </div>
              <span>{thread.time}</span>
            </div>
          </div>
          <ChevronRight className='h-5 w-5 text-slate-500 flex-shrink-0' />
        </div>
      </Card>
    </Link>
  );
}