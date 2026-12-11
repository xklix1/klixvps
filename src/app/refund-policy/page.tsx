import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AlertCircle, CheckCircle, Clock, CreditCard, RefreshCw, XCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'سياسة الاسترداد - KLIX',
  description: 'سياسة استرداد الأموال لخدمات KLIX الاستضافة السحابية. تعرف على شروط وإجراءات استرداد المدفوعات.',
};

const lastUpdated = '20 يناير 2025';

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12 text-center'>
            <h1 className='text-3xl sm:text-4xl font-bold text-white mb-4'>سياسة الاسترداد</h1>
            <p className='text-slate-400'>آخر تحديث: {lastUpdated}</p>
          </div>

          <Card className='mb-8' padding='lg'>
            <p className='text-slate-300 leading-relaxed mb-4'>
              في KLIX، نسعى لرضاك التام. إذا لم تكن راضياً عن خدمتنا، توضح هذه السياسة شروط وإجراءات استرداد المبالغ المدفوعة.
            </p>
            <p className='text-slate-300 leading-relaxed'>
              ندعوك لقراءة السياسة بعناية قبل الشراء. إنشاء طلب ودفع الفاتورة يشكل قبولاً لهذه السياسة.
            </p>
          </Card>

          <div className='space-y-8'>
            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <AlertCircle className='h-6 w-6 text-amber-400' />
                المبادئ العامة
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>جميع المبالغ بالجنيه المصري (EGP).</li>
                  <li>الاسترداد يتم بنفس طريقة الدفع الأصلية (InstaPay/Vodafone Cash).</li>
                  <li>رسوم التحويل البنكي (إن وجدت) تتحملها العميل وتخصم من المبلغ المسترد.</li>
                  <li>الطلبات الاحتيالية أو المخالفة لشروط الاستخدام غير مؤهلة للاسترداد.</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <CheckCircle className='h-6 w-6 text-green-400' />
                الحالات المؤهلة للاسترداد الكامل (100%)
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <div className='grid md:grid-cols-2 gap-4'>
                  <Card className='border-green-500/30 bg-green-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <CheckCircle className='h-5 w-5 text-green-400' />
                      خلال 48 ساعة من التفعيل
                    </h3>
                    <p className='text-slate-300 text-sm'>إذا تم تفعيل السيرفر ولم تكن راضياً، يمكنك طلب الاسترداد الكامل خلال 48 ساعة من تاريخ التفعيل.</p>
                  </Card>
                  <Card className='border-green-500/30 bg-green-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <CheckCircle className='h-5 w-5 text-green-400' />
                      فشل التوفير التقني
                    </h3>
                    <p className='text-slate-300 text-sm'>إذا تعذر توفير السيرفر لأسباب تقنية من جانبنا خلال 5 أيام عمل من الدفع.</p>
                  </Card>
                  <Card className='border-green-500/30 bg-green-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <CheckCircle className='h-5 w-5 text-green-400' />
                      عدم مطابقة المواصفات
                    </h3>
                    <p className='text-slate-300 text-sm'>إذا كانت مواصفات السيرفر المفعّل تختلف جوهرياً عن المعلن (vCPU، RAM، تخزين).</p>
                  </Card>
                  <Card className='border-green-500/30 bg-green-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <CheckCircle className='h-5 w-5 text-green-400' />
                      تعطل مطول غير مخطط
                    </h3>
                    <p className='text-slate-300 text-sm'>توقف الخدمة لأكثر من 72 ساعة متواصلة بسبب البنية التحتية (باستثناء الصيانة المعلنة).</p>
                  </Card>
                </div>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <Clock className='h-6 w-6 text-blue-400' />
                الاسترداد الجزئي (تناسبي)
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>في الحالات التالية، يحق لك استرداد المبلغ المتبقي تناسبياً (للأيام غير المستخدمة):</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>إلغاء الخدمة طواعية بعد فترة الـ 48 ساعة، مع إشعار مسبق 7 أيام.</li>
                  <li>ترقية/تخفيض الباقة في منتصف الدورة — يُحتسب الفرق تناسبياً.</li>
                  <li>انتهاء الخدمة لعدم التجديد — لا استرداد، ولكن لا تجديد تلقائي.</li>
                </ul>
                <p className='text-sm text-slate-500'>الصيغة: (المبلغ المدفوع ÷ أيام الدورة) × الأيام المتبقية.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <XCircle className='h-6 w-6 text-red-400' />
                الحالات غير المؤهلة للاسترداد
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <div className='grid md:grid-cols-2 gap-4'>
                  <Card className='border-red-500/30 bg-red-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <XCircle className='h-5 w-5 text-red-400' />
                      مخالفة الاستخدام المقبول
                    </h3>
                    <p className='text-slate-300 text-sm'>أنشطة غير قانونية، سبام، تعدين غير مصرح، اختراق، أو أي مخالفة لشروط الخدمة.</p>
                  </Card>
                  <Card className='border-red-500/30 bg-red-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <XCircle className='h-5 w-5 text-red-400' />
                      طلبات مخصصة/مشتراة
                    </h3>
                    <p className='text-slate-300 text-sm'>سيرفرات بتكوينات مخصصة، عناوين IP إضافية، أو تراخيص برامج طرف ثالث مشتراة نيابة عنك.</p>
                  </Card>
                  <Card className='border-red-500/30 bg-red-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <XCircle className='h-5 w-5 text-red-400' />
                      بعد 48 ساعة بدون سبب تقني
                    </h3>
                    <p className='text-slate-300 text-sm'>تغيير الرأي، عدم الحاجة للخدمة، أو تأخر في نشر مشروعك — لا تستحق استرداداً.</p>
                  </Card>
                  <Card className='border-red-500/30 bg-red-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <XCircle className='h-5 w-5 text-red-400' />
                      رسوم الإعداد والتحويل
                    </h3>
                    <p className='text-slate-300 text-sm'>أي رسوم دفعتها لطرف ثالث (بنوك، بوابات دفع) غير قابلة للاسترداد.</p>
                  </Card>
                </div>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <RefreshCw className='h-6 w-6 text-purple-400' />
                إجراءات طلب الاسترداد
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <ol className='list-decimal list-inside space-y-3 ml-4'>
                  <li>افتح تذكرة دعم من لوحة التحكم واختر "طلب استرداد".</li>
                  <li>أذكر رقم الطلب، تاريخ الدفع، والسبب بالتفصيل.</li>
                  <li>أرفق إيصال الدفع إن أمكن.</li>
                  <li>فريقنا يراجع الطلب خلال 2-3 أيام عمل.</li>
                  <li>إذا وافق: يُعاد المبلغ خلال 7-14 يوم عمل بنفس طريقة الدفع.</li>
                  <li>إذا رُفض: نرسل توضيحاً بالسبب مع خيار الاستئناف.</li>
                </ol>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <CreditCard className='h-6 w-6 text-orange-400' />
                مواعيد استلام المبلغ المسترد
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <div className='grid md:grid-cols-2 gap-4'>
                  <Card padding='md'>
                    <h4 className='font-semibold text-white mb-2'>InstaPay</h4>
                    <p className='text-slate-300 text-sm'>فوري إلى 24 ساعة بعد الموافقة. يظهر في تطبيق البنك المرسل.</p>
                  </Card>
                  <Card padding='md'>
                    <h4 className='font-semibold text-white mb-2'>Vodafone Cash</h4>
                    <p className='text-slate-300 text-sm'>فوري إلى ساعات قليلة. تصلك رسالة تأكيد على رقم المحفظة.</p>
                  </Card>
                </div>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>الاستئناف والشكاوى</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>إذا رُفض طلبك وتعتقد أنه قرار خاطئ، يمكنك:</p>
                <ol className='list-decimal list-inside space-y-2 ml-4'>
                  <li>الرد على تذكرة الرفض بطلب مراجعة خلال 7 أيام.</li>
                  <li>تزويد أدلة إضافية (لقطات شاشة، مراسلات، تقارير تقنية).</li>
                  <li>يراجع مدير الدعم الطلب خلال 5 أيام عمل.</li>
                  <li>القرار النهائي مرسل كتابياً.</li>
                </ol>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>استثناءات قانونية</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>تخضع هذه السياسة لقانون حماية المستهلك المصري رقم 181 لسنة 2018 والقرارات الوزارية ذات الصلة. في حال تعارض أي بند مع القانون، يسري النص القانوني.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>اتصل بنا</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>لأي استفسارات حول الاسترداد:</p>
                <ul className='list-disc list-inside space-y-1 ml-4'>
                  <li>البريد: <a href='mailto:billing@klix.eg' className='text-brand-400 hover:underline'>billing@klix.eg</a></li>
                  <li>الدعم: <a href='mailto:support@klix.eg' className='text-brand-400 hover:underline'>support@klix.eg</a></li>
                </ul>
              </div>
            </section>
          </div>

          <Card className='mt-12 bg-brand-500/10 border-brand-500/20' padding='lg'>
            <p className='text-slate-300 text-center'>
              هذه السياسة جزء لا يتجزأ من <a href='/terms' className='text-brand-400 hover:underline'>شروط الخدمة</a>. باستخدام خدمات KLIX، فإنك توافق عليها.
            </p>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}