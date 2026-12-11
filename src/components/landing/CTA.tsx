'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function CTA() {
  return (
    <section className='py-16 lg:py-24' aria-labelledby='cta-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <Card variant='outlined' padding='lg' className='border-primary/20 bg-primary/5'>
          <div className='text-center max-w-2xl mx-auto'>
            <h2 id='cta-title' className='text-3xl sm:text-4xl font-bold text-foreground mb-4'>
              جاهز للبدء؟ انشر أول خادم في دقائق
            </h2>
            <p className='text-lg text-muted-foreground mb-8'>
              اختر باقتك، ادفع محلياً عبر InstaPay أو فودافون كاش، واحصل على خادم VPS أوروبي جاهز للعمل فوراً.
              لا عقود طويلة، لا رسوم خفية.
            </p>
            <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
              <Link href='/register'>
                <Button size='lg' className='w-full sm:w-auto gap-2'>
                  إنشاء حساب مجاني
                  <ArrowLeft className='h-5 w-5' aria-hidden='true' />
                </Button>
              </Link>
              <Link href='#pricing'>
                <Button variant='outline' size='lg' className='w-full sm:w-auto border-border hover:border-primary'>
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