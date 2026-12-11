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
              تحترم KLIX (&quot;نحن&quot;، &quot;لنا&quot;) خصوصيتك وتلتزم بحماية بياناتك الشخصية. تشرح هذه السياسة كيف نجمع ونستخدم ونكشف ونحمي معلوماتك عند استخدام خدماتنا.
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
                  <li>معلومات الحساب: الاسم، البريد الإلكتروني (ضروري)، رقم الهاتف (اختياري)</li>
                  <li>معلومات الفوترة: عنوان الفوترة، طريقة الدفع المفضلة (InstaPay/Vodafone Cash)</li>
                  <li>محتوى التذاكر: المراسلات مع الدعم الفني</li>
                  <li>إيصالات الدفع: الصور المرفقة عند الطلب (تخزن بأمان، تصل فقط لفريق الفوترة)</li>
                </ul>

                <h3 className='font-semibold text-white'>ب. البيانات المجمعة تلقائياً:</h3>
                <ul className='list-disc list-inside space-y-1 ml-4'>
                  <li>بيانات السجل: عنوان IP، نوع المتصفح، نظام التشغيل، صفحات الزيارة، وقت الوصول</li>
                  <li>بيانات الاستخدام: موارد السيرفر المستهلكة (CPU، RAM، شبكة، تخزين) — لغرض المراقبة والفوترة</li>
                  <li>ملفات تعريف الارتباط (Cookies): جلسة الدخول (ضرورية)، تفضيلات الواجهة (الوضع الداكن/اللغة)، تحليلات مجهولة الهوية (اختيارية)</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>2. كيف نستخدم بياناتك</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>تقديم وإدارة خدمات الاستضافة (توفير السيرفرات، الفوترة، الدعم)</li>
                  <li>التحقق من الهوية ومنع الاحتيال (مكافحة الغش، التحقق من ملكية الحساب)</li>
                  <li>إرسال إشعارات الخدمة، الفواتير، والتحديثات الأمنية الهامة</li>
                  <li>تحسين أداء المنصة وتجربة المستخدم (تحليلات مجهولة الهوية)</li>
                  <li>الامتثال للالتزامات القانونية والتنظيمية (متطلبات الضرائب المصرية، طلبات الجهات القضائية)</li>
                  <li>التواصل معك بخصوص حسابك، فواتيرك، أو استفساراتك</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>3. مشاركة البيانات</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>لا نبيع بياناتك الشخصية. قد نشارك البيانات فقط في الحالات التالية:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li><strong>مزودو البنية التحتية:</strong> شركاء البنية التحتية ومراكز البيانات الأوروبية المعتمدون (فرنسا/ألمانيا) — لتوفير وإدارة السيرفرات (اسم المضيف، IP، مواصفات السيرفر)</li>
                  <li><strong>مزودو الدفع:</strong> بوابات InstaPay/Vodafone Cash — لمعالجة المدفوعات (مبلغ، مرجع الدفع، معرف الطلب)</li>
                  <li><strong>المعالجون الفرعيون:</strong> Supabase (قاعدة البيانات، المصادقة، التخزين)، Vercel (الاستضافة، التحليلات مجهولة الهوية) — بموجب اتفاقيات معالجة بيانات (DPA)</li>
                  <li><strong>المتطلبات القانونية:</strong> عند طلب السلطات المختصة بأمر قضائي أو طلب رسمي بموجب القانون المصري</li>
                  <li><strong>نقل الأعمال:</strong> في حالة الاندماج أو الاستحواذ (مع إشعار مسبق 30 يوماً)</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>4. أمان البيانات</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>نطبق تدابير تقنية وتنظيمية مناسبة لحماية بياناتك:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>تشفير TLS 1.3 لجميع الاتصالات (HTTPS إجباري، HSTS مفعل)</li>
                  <li>تشفير البيانات الحساسة في قاعدة البيانات (AES-256 للحقول الحساسة)</li>
                  <li>مصادقة ثنائية العوامل (2FA) اختيارية للحسابات (TOTP عبر Supabase Auth)</li>
                  <li>وصول محدود للبيانات بناءً على مبدأ أقل امتياز (RBAC)</li>
                  <li>مراجعات أمنية دورية واختبارات اختراق سنوية</li>
                  <li>مراقبة الوصول المشبوه وتنبيهات فورية للفريق الأمني</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>5. الاحتفاظ بالبيانات</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li><strong>بيانات الحساب:</strong> طوال فترة النشاط + 3 سنوات بعد الإغلاق (للالتزامات القانونية والضريبية)</li>
                  <li><strong>سجلات الفوترة:</strong> 5 سنوات (متطلبات ضريبية مصرية — قانون الضريبة على الدخل 91/2005)</li>
                  <li><strong>سجلات السيرفر (Logs):</strong> 30 يوماً، ثم مجهولة الهوية (IP، User-Agent، مسارات الطلب)</li>
                  <li><strong>التذاكر والمراسلات:</strong> 3 سنوات بعد الإغلاق</li>
                  <li><strong>بيانات التحليلات:</strong> مجهولة الهوية، محفوظة 13 شهراً (Google Analytics)</li>
                  <li><strong>إيصالات الدفع:</strong> 5 سنوات (متطلبات مالية)</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>6. حقوقك (تحت القانون المصري و GDPR)</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>يحق لك:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li><strong>الوصول:</strong> طلب نسخة من بياناتك الشخصية (تصدير JSON/CSV)</li>
                  <li><strong>التصحيح:</strong> تصحيح بيانات غير دقيقة أو غير مكتملة</li>
                  <li><strong>الحذف (&quot;حق النسيان&quot;):</strong> طلب حذف بياناتك (مع استثناءات قانونية: سجلات الفوترة، الالتزامات القانونية)</li>
                  <li><strong>تقييد المعالجة:</strong> طلب تقييد استخدام بياناتك</li>
                  <li><strong>نقل البيانات:</strong> استلام بياناتك بصيغة مقروءة آلياً (JSON/CSV)</li>
                  <li><strong>الاعتراض:</strong> الاعتراض على المعالجة لأغراض التسويق المباشر</li>
                  <li><strong>سحب الموافقة:</strong> حيث تعتمد المعالجة على الموافقة (كوكيز اختيارية)</li>
                </ul>
                <p>للممارسة هذه الحقوق، راسلنا على: <a href='mailto:privacy@klix.eg' className='text-brand-400 hover:underline'>privacy@klix.eg</a> — نرد خلال 30 يوماً.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>7. ملفات تعريف الارتباط (Cookies)</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>نستخدم الكوكيز للأغراض التالية:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li><strong>أساسية (ضرورية):</strong> جلسة الدخول (Supabase Auth)، CSRF، تفضيلات اللغة/الوضع — لا يمكن تعطيلها</li>
                  <li><strong>تحليلية (اختيارية):</strong> Google Analytics مجهول الهوية — قابلة للتعطيل عبر Banner الموافقة</li>
                  <li><strong>وظيفية:</strong> تذكير تفضيلات الواجهة (الوضع الداكن/الفاتح، اللغة)، سلة الدفع</li>
                </ul>
                <p>يمكنك إدارة تفضيلات الكوكيز من إعدادات المتصفح. تعطيل الكوكيز الأساسية قد يكسر وظائف المنصة. راجع <Link href='/cookies' className='text-brand-400 hover:underline'>سياسة ملفات تعريف الارتباط</Link> للتفاصيل.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>8. خدمات الطرف الثالث</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>قد تحتوي خدماتنا على روابط لمواقع طرف ثالث (شركاء البنية التحتية، بوابات الدفع، وسائل التواصل). لسنا مسؤولين عن ممارسات الخصوصية لديهم. ننصح بمراجعة سياساتهم.</p>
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
                <p>بنية مراكز البيانات الأوروبية تقع في الاتحاد الأوروبي (فرنسا، ألمانيا، بريطانيا). نقل البيانات يتم بموجب بنود تعاقدية قياسية (SCCs) أو قرارات كفاية المفوضية الأوروبية.</p>
                <p>Supabase و Vercel قد يعالجون البيانات في مناطق متعددة؛ يتم تطبيق بنود تعاقدية قياسية (SCCs) وضمانات كافية بموجب GDPR.</p>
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