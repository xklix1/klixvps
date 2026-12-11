import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'شروط الخدمة - KLIX',
  description: 'شروط وأحكام استخدام خدمات KLIX للاستضافة السحابية. يرجى قراءتها بعناية قبل استخدام خدماتنا.',
};

const lastUpdated = '20 يناير 2025';
const effectiveDate = '20 يناير 2025';

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12 text-center'>
            <h1 className='text-3xl sm:text-4xl font-bold text-white mb-4'>شروط الخدمة</h1>
            <p className='text-slate-400'>آخر تحديث: {lastUpdated} | تاريخ السريان: {effectiveDate}</p>
          </div>

          <Card className='mb-8' padding='lg'>
            <p className='text-slate-300 leading-relaxed mb-4'>
              مرحباً بك في KLIX ("نحن"، "لنا"، "الخاصة بنا"). تحكم شروط الخدمة هذه ("الشروط") وصولك إلى واستخدامك
              لمنصة KLIX وخدماتها، بما في ذلك على سبيل المثال لا الحصر توفير خوادم VPS، لوحة التحكم، APIs، وجميع الخدمات ذات الصلة ("الخدمات").
            </p>
            <p className='text-slate-300 leading-relaxed'>
              بالوصول إلى خدماتنا أو استخدامها، فإنك توافق على الالتزام بهذه الشروط. إذا كنت لا توافق على أي جزء من الشروط، فلا يجوز لك الوصول إلى الخدمات.
            </p>
          </Card>

          <div className='space-y-8'>
            <section>
              <h2 className='text-xl font-bold text-white mb-4'>1. القبول والتعديلات</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>تحتفظ KLIX بالحق في تعديل هذه الشروط في أي وقت. سنقوم بإخطاركم بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار في لوحة التحكم قبل 30 يوماً على الأقل من سريانها.</p>
                <p>استمرار استخدامك للخدمات بعد سريان التعديلات يشكل قبولاً للشروط المعدلة.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>2. الحسابات والتسجيل</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>يجب أن تكون 18 عاماً أو أكثر، أو تحصل على موافقة ولي الأمر، لإنشاء حساب.</p>
                <p>أنت مسؤول عن الحفاظ على سرية بيانات حسابك وكلمة المرور، وعن جميع الأنشطة التي تتم تحت حسابك.</p>
                <p>يجب تقديم معلومات دقيقة وكاملة ومحدثة أثناء التسجيل وفي جميع الأوقات.</p>
                <p>نحتفظ بالحق في رفض الخدمة، إغلاق الحسابات، أو إزالة المحتوى حسب تقديرنا.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>3. الخدمات والخطط</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>توفر KLIX خوادم VPS مستضافة على البنية التحتية لـ OVHcloud في أوروبا. المواصفات (vCPU، RAM، التخزين، النطاق الترددي) موضحة في صفحة الباقات.</p>
                <p>نحن نبذل جهوداً معقولة تجارياً للحفاظ على توفر الخدمات بنسبة 99.9% شهرياً (SLA متاح في صفحة SLA).</p>
                <p>قد تخضع المواصفات والأسعار للتغيير مع إشعار مسبق 30 يوماً للخدمات الحالية.</p>
                <p>النسخ الاحتياطية اليومية مقدمة كخدمة مجانية؛ لا نضمن استعادة كاملة في جميع الحالات. نوصي بالحفاظ على نسخ احتياطية مستقلة.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>4. الفوترة والدفع</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>الدفع يتم شهرياً مقدماً بالجنيه المصري (EGP) عبر InstaPay أو Vodafone Cash.</p>
                <p>الطلبات تتطلب موافقة الإدارة قبل التفعيل. سيرفرات غير مدفوعة قد تُعلّق بعد 7 أيام من تاريخ الاستحقاق.</p>
                <p>المبالغ المدفوعة غير قابلة للاسترداد إلا وفق سياسة الاسترداد (صفحة منفصلة).</p>
                <p>نحتفظ بالحق في تعديل الأسعار مع إشعار 30 يوماً مسبقاً.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>5. الاستخدام المقبول</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>أنت توافق على عدم استخدام خدماتنا لـ:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>أنشطة غير قانونية أو تنتهك حقوق الغير</li>
                  <li>استضافة محتوى غير قانوني، ضار، أو مسيء</li>
                  <li>أنشطة تجسس، اختراق، أو توزيع برامج ضارة</li>
                  <li>إرسال رسائل بريد عشوائي (Spam) أو احتيالية</li>
                  <li>تعدين عملات رقمية بدون خطة مخصصة</li>
                  <li>إساءة استخدام الموارد (CPU، شبكة، تخزين) بشكل يؤثر على الآخرين</li>
                </ul>
                <p>انتهاك هذه السياسة قد يؤدي لتعليق فوري للخدمة دون استرداد.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>6. الملكية الفكرية</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>جميع حقوق الملكية الفكرية للخدمات، البرمجيات، العلامات التجارية، والشعارات تخص KLIX أو مرخصيها.</p>
                <p>أنت تحتفظ بملكية بياناتك ومحتواك. بمنحنا ترخيصاً غير حصري، عالمي، خالٍ من حقوق الملكية لاستضافة ومعالجة بياناتك لغرض تقديم الخدمات.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>7. الخصوصية والبيانات</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>معالجة البيانات الشخصية تخضع لـ <Link href='/privacy' className='text-brand-400 hover:underline'>سياسة الخصوصية</Link>.</p>
                <p>نحن لا نبيع بياناتك لأطراف ثالثة. قد نشارك بيانات محدودة مع مزودي البنية التحتية (OVHcloud) ومزودي الدفع حسب الضرورة.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>8. التعليق والإنهاء</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>يجوز لنا تعليق أو إنهاء وصولك للخدمات فوراً، مع أو دون إشعار، في حال:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>انتهاك هذه الشروط أو سياسة الاستخدام المقبول</li>
                  <li>عدم الدفع في الموعد المحدد</li>
                  <li>طلبات قانونية أو حكومية</li>
                  <li>مخاطر أمنية أو تشغيلية</li>
                </ul>
                <p>عند الإنهاء، يتوقف حقك في استخدام الخدمات فوراً. البيانات قد تُحذف بعد 30 يوماً من الإنهاء.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>9. إخلاء المسؤولية وحدودها</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>الخدمات مقدمة "كما هي" و"حسب التوفر" دون ضمانات صريحة أو ضمنية.</p>
                <p>لا نضمن أن الخدمات ستكون غير منقطعة، آمنة، أو خالية من الأخطاء.</p>
                <p>مسؤوليتنا الإجمالية لا تتجاوز المبلغ المدفوع من قبلك خلال الـ 3 أشهر السابقة للمطالبة.</p>
                <p>لست مسؤولين عن الأضرار غير المباشرة، العرضية، التبعية، أو العقابية.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>10. التعويض</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>أنت توافق على تعويض KLIX ومديريها، موظفيها، ووكلائها من وضد أي مطالبات، أضرار، خسائر، ومسؤوليات (بما في ذلك أتعاب المحاماة) الناشئة عن استخدامك للخدمات، انتهاكك لهذه الشروط، أو انتهاك حقوق الغير.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>11. القانون الحاكم وحل النزاعات</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>تخضع هذه الشروط لقوانين جمهورية مصر العربية. أي نزاع يُحل ودياً أولاً، فإن تعذر يُحال لمحاكم القاهرة المختصة.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>12. أحكام عامة</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>إذا تبين أن أي بند غير قابل للتنفيذ، تبقى البنود المتبقية سارية المفعول.</p>
                <p>عدم ممارستنا لأي حق لا يشكل تنازلاً عنه.</p>
                <p>هذه الشروط (مع سياسة الخصوصية، SLA، وسياسة الاسترداد) تشكل الاتفاقية الكاملة بينك وبين KLIX.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>13. اتصل بنا</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>لأي أسئلة حول هذه الشروط، يرجى التواصل:</p>
                <ul className='list-disc list-inside space-y-1 ml-4'>
                  <li>البريد: legal@klix.eg</li>
                  <li>العنوان: القاهرة، مصر</li>
                </ul>
              </div>
            </section>
          </div>

          <Card className='mt-12 bg-brand-500/10 border-brand-500/20' padding='lg'>
            <p className='text-slate-300 text-center'>
              باستخدام خدمات KLIX، فإنك تقر بأنك قرأت وفهمت ووافقت على شروط الخدمة هذه.
            </p>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}