import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'سياسة الخصوصية - KLIX',
  description: 'سياسة خصوصية KLIX - كيف نجمع ونستخدم ونحمي بياناتك الشخصية عند استخدام خدمات الاستضافة السحابية.',
};

const lastUpdated = '20 يناير 2025';

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12 text-center'>
            <h1 className='text-3xl sm:text-4xl font-bold text-white mb-4'>سياسة الخصوصية</h1>
            <p className='text-slate-400'>آخر تحديث: {lastUpdated}</p>
          </div>

          <Card className='mb-8' padding='lg'>
            <p className='text-slate-300 leading-relaxed mb-4'>
              تحترم KLIX ("نحن"، "لنا") خصوصيتك وتلتزم بحماية بياناتك الشخصية. تشرح هذه السياسة كيف نجمع ونستخدم ونكشف ونحمي معلوماتك عند استخدام خدماتنا.
            </p>
            <p className='text-slate-300 leading-relaxed'>
              باستخدام خدماتنا، فإنك توافق على جمع واستخدام المعلومات وفقاً لهذه السياسة.
            </p>
          </Card>

          <div className='space-y-8'>
            <section>
              <h2 className='text-xl font-bold text-white mb-4'>1. البيانات التي نجمعها</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <h3 className='font-semibold text-white'>أ. البيانات التي تقدمها طوعاً:</h3>
                <ul className='list-disc list-inside space-y-1 ml-4'>
                  <li>معلومات الحساب: الاسم، البريد الإلكتروني، رقم الهاتف (اختياري)</li>
                  <li>معلومات الفوترة: عنوان الفوترة، طريقة الدفع المفضلة</li>
                  <li>محتوى التذاكر: المراسلات مع الدعم الفني</li>
                  <li>إيصالات الدفع: الصور المرفقة عند الطلب</li>
                </ul>

                <h3 className='font-semibold text-white'>ب. البيانات المجمعة تلقائياً:</h3>
                <ul className='list-disc list-inside space-y-1 ml-4'>
                  <li>بيانات السجل: عنوان IP، نوع المتصفح، نظام التشغيل، صفحات الزيارة، وقت الوصول</li>
                  <li>بيانات الاستخدام: موارد السيرفر المستهلكة (CPU، RAM، شبكة، تخزين)</li>
                  <li>ملفات تعريف الارتباط (Cookies): جلسة الدخول، تفضيلات الواجهة، التحليلات</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>2. كيف نستخدم بياناتك</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>تقديم وإدارة خدمات الاستضافة (توفير السيرفرات، الفوترة، الدعم)</li>
                  <li>التحقق من الهوية ومنع الاحتيال</li>
                  <li>إرسال إشعارات الخدمة، الفواتير، والتحديثات الأمنية</li>
                  <li>تحسين أداء المنصة وتجربة المستخدم</li>
                  <li>الامتثال للالتزامات القانونية والتنظيمية</li>
                  <li>التواصل معك بخصوص حسابك أو استفساراتك</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>3. مشاركة البيانات</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>لا نبيع بياناتك الشخصية. قد نشارك البيانات فقط في الحالات التالية:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li><strong>مزودو البنية التحتية:</strong> مراكز بيانات أوروبية (فرنسا/ألمانيا) لتوفير السيرفرات</li>
                  <li><strong>مزودو الدفع:</strong> لمعالجة مدفوعات InstaPay/Vodafone Cash</li>
                  <li><strong>المعالجون الفرعيون:</strong> خدمات البريد الإلكتروني، التحليلات (مجهولة الهوية)</li>
                  <li><strong>المتطلبات القانونية:</strong> عند طلب السلطات المختصة بأمر قضائي</li>
                  <li><strong>نقل الأعمال:</strong> في حالة الاندماج أو الاستحواذ (مع إشعار مسبق)</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>4. أمان البيانات</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>نطبق تدابير تقنية وتنظيمية مناسبة لحماية بياناتك:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>تشفير TLS 1.3 لجميع الاتصالات</li>
                  <li>تشفير البيانات الحساسة في قاعدة البيانات</li>
                  <li>مصادقة ثنائية العوامل (2FA) اختيارية للحسابات</li>
                  <li>وصول محدود للبيانات بناءً على مبدأ أقل امتياز</li>
                  <li>مراجعات أمنية دورية واختبارات اختراق</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>5. الاحتفاظ بالبيانات</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>بيانات الحساب: طوال فترة النشاط + 3 سنوات بعد الإغلاق (للالتزامات القانونية)</li>
                  <li>سجلات الفوترة: 5 سنوات (متطلبات ضريبية مصرية)</li>
                  <li>سجلات السيرفر (Logs): 30 يوماً، ثم مجهولة الهوية</li>
                  <li>التذاكر والمراسلات: 3 سنوات بعد الإغلاق</li>
                  <li>بيانات التحليلات: مجهولة الهوية، محفوظة 13 شهراً</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>6. حقوقك (تحت القانون المصري و GDPR)</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>يحق لك:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li><strong>الوصول:</strong> طلب نسخة من بياناتك الشخصية</li>
                  <li><strong>التصحيح:</strong> تصحيح بيانات غير دقيقة أو غير مكتملة</li>
                  <li><strong>الحذف ("حق النسيان"):</strong> طلب حذف بياناتك (مع استثناءات قانونية)</li>
                  <li><strong>تقييد المعالجة:</strong> طلب تقييد استخدام بياناتك</li>
                  <li><strong>نقل البيانات:</strong> استلام بياناتك بصيغة مقروءة آلياً</li>
                  <li><strong>الاعتراض:</strong> الاعتراض على المعالجة لأغراض التسويق المباشر</li>
                  <li><strong>سحب الموافقة:</strong> حيث تعتمد المعالجة على الموافقة</li>
                </ul>
                <p>للممارسة هذه الحقوق، راسلنا على: <a href='mailto:privacy@klix.eg' className='text-brand-400 hover:underline'>privacy@klix.eg</a></p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>7. ملفات تعريف الارتباط (Cookies)</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>نستخدم الكوكيز للأغراض التالية:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li><strong>أساسية:</strong> جلسة الدخول، CSRF، تفضيلات اللغة/الوضع (ضرورية)</li>
                  <li><strong>تحليلية:</strong> Google Analytics مجهول الهوية (اختياري، قابل للتعطيل)</li>
                  <li><strong>وظيفية:</strong> تذكير تفضيلات الواجهة، سلة الدفع</li>
                </ul>
                <p>يمكنك إدارة تفضيلات الكوكيز من إعدادات المتصفح. تعطيل الكوكيز الأساسية قد يكسر وظائف المنصة.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>8. خدمات الطرف الثالث</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>قد تحتوي خدماتنا على روابط لمواقع طرف ثالث (مراكز البيانات الأوروبية، بوابات الدفع، وسائل التواصل). لسنا مسؤولين عن ممارسات الخصوصية لديهم. ننصح بمراجعة سياساتهم.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>9. خصوصية الأطفال</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>خدماتنا غير موجهة للأطفال تحت 18 عاماً. لا نجمع بيانات الأطفال عمداً. إذا علمت بتسجيل طفل، يرجى إخطارنا للحذف الفوري.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>10. نقل البيانات دولياً</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>بنية مراكز البيانات الأوروبية تقع في الاتحاد الأوروبي (فرنسا، ألمانيا، بريطانيا). نقل البيانات يتم بموجب بنود تعاقدية قياسية أو قرارات كفاية المفوضية الأوروبية.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>11. التغييرات في هذه السياسة</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>قد نحدث هذه السياسة دورياً. سنُخطرك بالتغييرات الجوهرية عبر البريد الإلكتروني أو إشعار في المنصة قبل 30 يوماً. استمرار الاستخدام يشكل قبولاً.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>12. اتصل بنا</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>لأي استفسارات حول الخصوصية أو لممارسة حقوقك:</p>
                <ul className='list-disc list-inside space-y-1 ml-4'>
                  <li>مسؤول حماية البيانات: <a href='mailto:privacy@klix.eg' className='text-brand-400 hover:underline'>privacy@klix.eg</a></li>
                  <li>البريد العام: <a href='mailto:support@klix.eg' className='text-brand-400 hover:underline'>support@klix.eg</a></li>
                  <li>العنوان: القاهرة، مصر</li>
                </ul>
              </div>
            </section>
          </div>

          <Card className='mt-12 bg-brand-500/10 border-brand-500/20' padding='lg'>
            <p className='text-slate-300 text-center'>
              باستخدام خدمات KLIX، فإنك تقر بأنك قرأت وفهمت سياسة الخصوصية هذه.
            </p>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}