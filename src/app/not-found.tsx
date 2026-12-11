import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen flex items-center justify-center px-4 py-20'>
        <div className='w-full max-w-md text-center'>
          <div className='mb-8'>
            <div className='inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-slate-900 border border-slate-800 mb-6'>
              <Search className='h-10 w-10 text-slate-500' aria-hidden='true' />
            </div>
            <h1 className='text-4xl font-bold text-white mb-3'>الصفحة غير موجودة</h1>
            <p className='text-slate-400 text-lg leading-relaxed'>
              عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
            </p>
          </div>

          <div className='space-y-4'>
            <Link
              href='/'
              className='inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 transition-colors'
            >
              <Home className='h-5 w-5' aria-hidden='true' />
              العودة للرئيسية
            </Link>

            <Link
              href='/#features'
              className='inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl border border-slate-700 text-slate-300 font-semibold hover:bg-slate-800 hover:border-slate-600 hover:text-white transition-colors'
            >
              <ArrowLeft className='h-5 w-5' aria-hidden='true' />
              تصفح المميزات
            </Link>
          </div>

          <div className='mt-12 pt-8 border-t border-slate-800'>
            <p className='text-slate-500 text-sm mb-4'>قد تكون مهتماً بـ:</p>
            <div className='flex flex-wrap justify-center gap-3'>
              <Link href='/about' className='px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors text-sm'>
                من نحن
              </Link>
              <Link href='/blog' className='px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors text-sm'>
                المدونة
              </Link>
              <Link href='/contact' className='px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors text-sm'>
                تواصل معنا
              </Link>
              <Link href='/help' className='px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors text-sm'>
                مركز المساعدة
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';