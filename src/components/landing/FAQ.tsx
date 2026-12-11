'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';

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
    answer: 'جميع السيرفرات في مراكز بيانات أوروبية معتمدة (Tier-4) في فرنسا، ألمانيا، وبولندا مع زمن انتقال منخفض للشرق الأوسط.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id='faq' className='py-16 lg:py-24 bg-slate-surface border-y border-slate-border' aria-labelledby='faq-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mx-auto text-center mb-16'>
          <h2 id='faq-title' className='text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4'>
            الأسئلة <span className='text-primary'>الشائعة</span>
          </h2>
          <p className='text-lg text-slate-600 dark:text-slate-400'>
            كل ما تحتاج معرفته قبل البدء
          </p>
        </div>

        <div className='max-w-3xl mx-auto space-y-4'>
          {faqs.map((faq, index) => (
            <Card
              key={faq.question}
              variant='outlined'
              padding='none'
              className='overflow-hidden border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className='w-full text-right p-6 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-800'
                aria-expanded={openIndex === index}
              >
                <span className='font-medium text-slate-900 dark:text-white text-lg pr-4'>{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 text-slate-500 dark:text-slate-400 transition-transform flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  aria-hidden='true'
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className='px-6 pb-6 border-t border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 leading-relaxed'>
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