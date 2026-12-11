import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Shield, CheckCircle, BarChart3, Palette, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'سياسة ملفات تعريف الارتباط - KLIX',
  description: 'سياسة ملفات تعريف الارتباط (Cookies) لمنصة KLIX - ما هي الكوكيز التي نستخدمها، ولماذا، وكيف يمكنك إدارتها.',
};

const lastUpdated = '20 يناير 2025';

export default function CookiesPolicyPage() {
  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12 text-center'>
            <h1 className='text-3xl sm:text-4xl font-bold text-white mb-4'>سياسة ملفات تعريف الارتباط (Cookies)</h1>
            <p className='text-slate-400'>آخر تحديث: {lastUpdated}</p>
          </div>

          <Card className='mb-8' padding='lg'>
            <p className='text-slate-300 leading-relaxed mb-4'>
              توضح هذه السياسة كيف تستخدم KLIX (&quot;نحن&quot;، &quot;لنا&quot;) ملفات تعريف الارتباط (Cookies) والتقنيات المشابهة عند زيارتك لمنصتنا واستخدامك لخدماتنا.
            </p>
            <p className='text-slate-300 leading-relaxed'>
              باستخدام خدماتنا، فإنك توافق على استخدام ملفات تعريف الارتباط وفقاً لهذه السياسة.
            </p>
          </Card>

          <div className='space-y-8'>
            <section>
              <h2 className='text-xl font-bold text-white mb-4'>1. ما هي ملفات تعريف الارتباط (Cookies)؟</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>ملفات تعريف الارتباط هي ملفات نصية صغيرة يتم تخزينها على جهازك (حاسوب، هاتف، جهاز لوحي) عند زيارة موقع ويب. تُستخدم على نطاق واسع لجعل المواقع تعمل بكفاءة أكبر، وتوفير معلومات لأصحاب المواقع، وتحسين تجربة المستخدم.</p>
                <p>يمكن أن تكون &quot;كوكيز الجلسة&quot; (تحذف عند إغلاق المتصفح) أو &quot;كوكيز دائمة&quot; (تبقى على جهازك حتى تنتهي صلاحيتها أو يتم حذفها يدوياً).</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>2. أنواع الكوكيز التي نستخدمها</h2>
              <div className='space-y-4'>
                <Card className='border-green-500/30 bg-green-500/5' padding='lg'>
                  <div className='flex items-center gap-3 mb-3'>
                    <div className='w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center'>
                      <Shield className='h-5 w-5 text-green-400' />
                    </div>
                    <div>
                      <h3 className='font-semibold text-white'>كوكيز أساسية (ضرورية)</h3>
                      <p className='text-sm text-slate-400'>لا يمكن تعطيلها — مطلوبة لعمل المنصة</p>
                    </div>
                  </div>
                  <ul className='space-y-2 text-slate-400 ml-4'>
                    <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-green-400' /> جلسة المصادقة (Supabase Auth Session) — تحفظ حالة تسجيل الدخول</li>
                    <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-green-400' /> حماية CSRF — تمنع هجمات تزوير الطلبات</li>
                    <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-green-400' /> تفضيلات اللغة والوضع (Dark/Light) — تحفظ تفضيلات الواجهة</li>
                    <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-green-400' /> سلة الدفع / نموذج الطلب — تحفظ بيانات نموذج الدفع مؤقتاً</li>
                    <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-green-400' /> توازن الحمل والأمان — توزيع الحمل ومنع الهجمات</li>
                  </ul>
                  <p className='text-sm text-amber-400 mt-3'><AlertCircle className='h-4 w-4 mr-1' /> تعطيل هذه الكوكيز سيكسر وظائف المنصة الأساسية (تسجيل الدخول، الدفع، الأمان).</p>
                </Card>

                <Card className='border-blue-500/30 bg-blue-500/5' padding='lg'>
                  <div className='flex items-center gap-3 mb-3'>
                    <div className='w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center'>
                      <BarChart3 className='h-5 w-5 text-blue-400' />
                    </div>
                    <div>
                      <h3 className='font-semibold text-white'>كوكيز تحليلية (اختيارية)</h3>
                      <p className='text-sm text-slate-400'>تساعدنا على فهم كيفية استخدام المنصة — قابلة للتعطيل</p>
                    </div>
                  </div>
                  <ul className='space-y-2 text-slate-400 ml-4'>
                    <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-blue-400' /> Google Analytics (مجهول الهوية) — إحصائيات استخدام مجهولة الهوية</li>
                    <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-blue-400' /> مؤشرات الأداء — أوقات التحميل، الأخطاء، مسارات التنقل</li>
                  </ul>
                  <p className='text-sm text-slate-500 mt-3'>يمكنك تعطيل هذه الكوكيز من إعدادات المتصفح أو عبر Banner الموافقة دون التأثير على وظائف المنصة الأساسية.</p>
                </Card>

                <Card className='border-purple-500/30 bg-purple-500/5' padding='lg'>
                  <div className='flex items-center gap-3 mb-3'>
                    <div className='w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center'>
                      <Palette className='h-5 w-5 text-purple-400' />
                    </div>
                    <div>
                      <h3 className='font-semibold text-white'>كوكيز وظيفية / تفضيلات</h3>
                      <p className='text-sm text-slate-400'>تحسين تجربة المستخدم — قابلة للتعطيل</p>
                    </div>
                  </div>
                  <ul className='space-y-2 text-slate-400 ml-4'>
                    <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-purple-400' /> تذكير تفضيلات الواجهة (الوضع الداكن/الفاتح، اللغة)</li>
                    <li className='flex items-center gap-2'><CheckCircle className='h-4 w-4 text-purple-400' /> تذكير البيانات المدخلة في النماذج (hostname، OS template)</li>
                  </ul>
                </Card>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>3. لا كوكيز إعلانية أو تتبع طرف ثالث</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>لا نستخدم كوكيز إعلانية، كوكيز إعادة استهداف (Retargeting)، أو بكسلات تتبع من شبكات إعلانية (Facebook Pixel، Google Ads، TikTok Pixel، إلخ).</p>
                <p>لا نبيع بيانات التصفح لشبكات إعلانية أو وسطاء بيانات. خصوصيتك أولوية.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>4. مدة الاحتفاظ بالكوكيز</h2>
              <div className='space-y-2 text-slate-400'>
                <ul className='list-disc list-inside space-y-1 ml-4'>
                  <li><strong>كوكيز الجلسة:</strong> تحذف تلقائياً عند إغلاق المتصفح</li>
                  <li><strong>كوكيز دائمة (ضرورية):</strong> حتى 12 شهراً (جلسة الدخول، تفضيلات الواجهة)</li>
                  <li><strong>كوكيز تحليلية:</strong> حتى 13 شهراً (حسب إعدادات Google Analytics)</li>
                  <li><strong>كوكيز تفضيلات:</strong> حتى 12 شهراً</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>5. إدارة تفضيلات الكوكيز</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>يمكنك إدارة تفضيلات الكوكيز بعدة طرق:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li><strong>إعدادات المتصفح:</strong> جميع المتصفحات الحديثة تتيح حظر/حذف الكوكيز (Chrome: الإعدادات &gt; الخصوصية والأمان &gt; ملفات تعريف الارتباط، Firefox: الخيارات &gt; الخصوصية والأمان، Safari: التفضيلات &gt; الخصوصية).</li>
                  <li><strong>Banner الموافقة:</strong> عند زيارتك الأولى، يظهر Banner يتيح قبول/رفض الكوكيز الاختيارية.</li>
                  <li><strong>إعدادات المنصة:</strong> في لوحة التحكم &gt; الإعدادات &gt; الخصوصية، يمكنك تبديل الكوكيز التحليلية.</li>
                </ul>
                <p className='mt-3'><strong>ملاحظة:</strong> تعطيل الكوكيز الأساسية سيكسر وظائف المنصة (تسجيل الدخول، الدفع، حفظ التفضيلات).</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>6. ملفات تعريف ارتباط الطرف الثالث</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>قد نستخدم خدمات طرف ثالث تضع كوكيزها الخاصة:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li><strong>Supabase:</strong> كوكيز جلسة المصادقة (sb-*)، CSRF — ضرورية للمصادقة</li>
                  <li><strong>Vercel:</strong> كوكيز تحليلية مجهولة الهوية، أداء الموقع — قابلة للتعطيل</li>
                  <li><strong>Google Analytics:</strong> تحليلات مجهولة الهوية — اختيارية، قابلة للتعطيل</li>
                </ul>
                <p>نحن لا نتحكم في كوكيز هذه الأطراف الثالثة مباشرة. نوصي بمراجعة سياسات الخصوصية الخاصة بهم.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>7. موافقتك</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>باستخدامك خدمات KLIX، فإنك توافق على استخدام ملفات تعريف الارتباط الأساسية (الضرورية) كما هو موضح أعلاه.</p>
                <p>للكوكيز الاختيارية (التحليلية، الوظيفية)، يتم طلب موافقتك الصريحة عبر Banner الموافقة عند الزيارة الأولى، ويمكنك سحبها في أي وقت.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>8. التغييرات في هذه السياسة</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>قد نحدث هذه السياسة دورياً لتعكس تغييرات في ممارساتنا أو المتطلبات القانونية. سنُخطرك بالتغييرات الجوهرية عبر البريد الإلكتروني أو إشعار في المنصة قبل 30 يوماً. استمرار الاستخدام يشكل قبولاً للسياسة المحدثة.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>9. اتصل بنا</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>لأي استفسارات حول ملفات تعريف الارتباط أو لممارسة حقوقك:</p>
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
              باستخدام خدمات KLIX، فإنك تقر بأنك قرأت وفهمت سياسة ملفات تعريف الارتباط هذه.
            </p>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}