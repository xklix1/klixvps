import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AlertCircle, CheckCircle, Clock, CreditCard, RefreshCw, XCircle, Shield, Gavel } from 'lucide-react';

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
              في KLIX، نلتزم بتقديم خدمة عالية الجودة مطابقة للمواصفات المعلنة. توضح هذه السياسة شروط وإجراءات استرداد المبالغ المدفوعة.
            </p>
            <p className='text-slate-300 leading-relaxed'>
              إنشاء طلب ودفع الفاتورة يشكل قبولاً لهذه السياسة. يحق لأي عميل تقديم طلب استرداد، ويتم البت فيه بعد المراجعة من قبل فريق KLIX.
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
                  <li>الاسترداد يتم بنفس طريقة الدفع الأصلية (InstaPay / Vodafone Cash).</li>
                  <li>رسوم التحويل البنكي أو بوابات الدفع (إن وجدت) يتحملها العميل وتخصم من المبلغ المسترد.</li>
                  <li>الطلبات الاحتيالية أو المخالفة لشروط الاستخدام غير مؤهلة للاسترداد.</li>
                  <li>يحق لأي عميل تقديم طلب استرداد في أي وقت؛ يتم البت في الطلب بعد المراجعة من قبل فريق KLIX.</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <Shield className='h-6 w-6 text-green-400' />
                الحالات المؤهلة للاسترداد الكامل (100%)
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p className='font-medium text-white'>يتم الموافقة على الاسترداد الكامل فقط في الحالات التالية:</p>
                
                <div className='grid md:grid-cols-2 gap-4'>
                  <Card className='border-green-500/30 bg-green-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <CheckCircle className='h-5 w-5 text-green-400' />
                      عدم مطابقة المواصفات للخطة المشتراة
                    </h3>
                    <p className='text-slate-300 text-sm'>
                      إذا كانت مواصفات السيرفر المفعّل (vCPU، RAM، تخزين NVMe، النطاق الترددي) تختلف جوهرياً عن المعلن في صفحة الباقة
                      وقت الشراء. يجب الإبلاغ خلال 48 ساعة من التفعيل مع تقديم أدلة (لقطات شاشة من لوحة التحكم / أوامر التحقق).
                    </p>
                  </Card>
                  <Card className='border-green-500/30 bg-green-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <CheckCircle className='h-5 w-5 text-green-400' />
                      فشل التوفير التقني من جانب KLIX
                    </h3>
                    <p className='text-slate-300 text-sm'>
                      إذا تعذر توفير السيرفر وتفعيله لأسباب تقنية من جانب KLIX خلال 5 أيام عمل من تاريخ الدفع،
                      ولم يكن التأخير بسبب انتظار موافقة العميل أو مستندات مفقودة.
                    </p>
                  </Card>
                </div>
                
                <div className='mt-4 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg'>
                  <p className='text-sm text-amber-300 flex items-center gap-2'>
                    <AlertCircle className='h-4 w-4' />
                    <strong>ملاحظة:</strong> "عدم الرضا" أو "تغيير الرأي" أو "عدم الحاجة للخدمة" لا تعتبر أسباباً للاسترداد الكامل.
                    الاسترداد الكامل مقتصر على عدم المطابقة الفعلية للمواصفات أو فشل التوفير التقني.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <Clock className='h-6 w-6 text-blue-400' />
                الاسترداد الجزئي (تناسبي)
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>في الحالات التالية، قد يُوافق على استرداد المبلغ المتبقي تناسبياً (للأيام غير المستخدمة) بعد المراجعة والموافقة:</p>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>إلغاء الخدمة طواعية بعد فترة الـ 48 ساعة، مع إشعار مسبق 7 أيام، وفي حالة عدم وجود مخالفة لشروط الاستخدام.</li>
                  <li>ترقية/تخفيض الباقة في منتصف الدورة — يُحتسب الفرق تناسبياً ويُطبق كرصيد في الحساب.</li>
                  <li>انتهاء الخدمة لعدم التجديد — لا استرداد، ولكن لا تجديد تلقائي.</li>
                </ul>
                <p className='text-sm text-slate-500'>الصيغة: (المبلغ المدفوع ÷ أيام الدورة) × الأيام المتبقية = الرصيد المسترد.</p>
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
                      مخالفة شروط الاستخدام المقبول
                    </h3>
                    <p className='text-slate-300 text-sm'>
                      أنشطة غير قانونية، سبام، تعدين عملات غير مصرح، اختراق، إساءة استخدام الموارد،
                      أو أي مخالفة لشروط الخدمة وسياسة الاستخدام المقبول.
                    </p>
                  </Card>
                  <Card className='border-red-500/30 bg-red-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <XCircle className='h-5 w-5 text-red-400' />
                      طلبات مخصصة/مشتراة طرف ثالث
                    </h3>
                    <p className='text-slate-300 text-sm'>
                      سيرفرات بتكوينات مخصصة، عناوين IP إضافية، تراخيص برامج طرف ثالث (cPanel، Plesk، إلخ)
                      مشتراة نيابة عنك، أو خدمات مدفوعة مسبقاً لموردين خارجيين.
                    </p>
                  </Card>
                  <Card className='border-red-500/30 bg-red-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <XCircle className='h-5 w-5 text-red-400' />
                      بعد 48 ساعة بدون سبب تقني مقبول
                    </h3>
                    <p className='text-slate-300 text-sm'>
                      تغيير الرأي، عدم الحاجة للخدمة، تأخر في نشر المشروع، انتقال لمزود آخر،
                      أو أي سبب شخصي لا يتعلق بجودة الخدمة أو مطابقة المواصفات.
                    </p>
                  </Card>
                  <Card className='border-red-500/30 bg-red-500/5' padding='lg'>
                    <h3 className='font-semibold text-white mb-2 flex items-center gap-2'>
                      <XCircle className='h-5 w-5 text-red-400' />
                      رسوم بوابات الدفع والتحويل
                    </h3>
                    <p className='text-slate-300 text-sm'>
                      أي رسوم دفعتها لطرف ثالث (بنوك، بوابات InstaPay/Vodafone Cash، رسوم تحويل)
                      غير قابلة للاسترداد وتخصم من أي مبلغ مسترد.
                    </p>
                  </Card>
                </div>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <Gavel className='h-6 w-6 text-purple-400' />
                آلية المراجعة والبت في طلبات الاسترداد
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p className='font-medium text-white'>آلية البت في طلبات الاسترداد:</p>
                <ol className='list-decimal list-inside space-y-3 ml-4'>
                  <li><strong>تقديم الطلب:</strong> يفتح العميل تذكرة دعم من لوحة التحكم ويختار "طلب استرداد"، مع ذكر رقم الطلب، تاريخ الدفع، والسبب بالتفصيل مع إرفاق أدلة (لقطات شاشة، أوامر تحقق، مراسلات).</li>
                  <li><strong>المراجعة الأولية (24-48 ساعة):</strong> يتحقق فريق الدعم من اكتمال البيانات والأدلة. قد يُطلب معلومات إضافية.</li>
                  <li><strong>التحقق الفني (عند الادعاء بعدم مطابقة المواصفات):</strong> يفحص فريق الهندسة السيرفر ويتأكد من المواصفات الفعلية مقابل الخطة المشتراة عبر لوحة التحكم وسجلات التوفير.</li>
                  <li><strong>القرار (خلال 3-5 أيام عمل):</strong> بناءً على المراجعة، يصدر القرار:<br/>
                    <span className='ml-4 text-green-400'>• موافقة كاملة: استرداد 100%</span><br/>
                    <span className='ml-4 text-blue-400'>• موافقة جزئية: استرداد تناسبي</span><br/>
                    <span className='ml-4 text-red-400'>• رفض: توضيح السبب كتابةً</span>
                  </li>
                  <li><strong>التنفيذ:</strong> عند الموافقة، يُعاد المبلغ خلال 7-14 يوم عمل بنفس طريقة الدفع الأصلية.</li>
                </ol>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <RefreshCw className='h-6 w-6 text-purple-400' />
                إجراءات تقديم طلب الاسترداد
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <ol className='list-decimal list-inside space-y-3 ml-4'>
                  <li>سجل دخولك في لوحة التحكم، اذهب إلى قسم "التذاكر"، اختر "طلب استرداد".</li>
                  <li>املأ النموذج: رقم الطلب، تاريخ الدفع، السبب بالتفصيل.</li>
                  <li>أرفق الأدلة: لقطات شاشة من لوحة التحكم توضح المواصفات الفعلية، أوامر التحقق (مثل <code className='bg-slate-900 px-1.5 py-0.5 rounded text-brand-400'>lscpu</code>، <code className='bg-slate-900 px-1.5 py-0.5 rounded text-brand-400'>free -h</code>، <code className='bg-slate-900 px-1.5 py-0.5 rounded text-brand-400'>df -h</code>)، صورة من إيصال الدفع.</li>
                  <li>أرسل التذكرة. ستحصل على رقم تتبع (مثال: RFD-20250120-ABC123).</li>
                  <li>فريقنا يراجع الطلب خلال 2-3 أيام عمل وقد يتواصل معك لمعلومات إضافية.</li>
                  <li>يتم إشعار بالقرار: موافقة كاملة / جزئية / رفض مع التوضيح.</li>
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
                <p className='text-sm text-slate-500'>ملاحظة: تُخصم رسوم بوابة الدفع (إن وجدت) من المبلغ المسترد.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <RefreshCw className='h-6 w-6 text-purple-400' />
                الاستئناف على قرار الرفض
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>إذا رُفض طلبك وتعتقد أن القرار خاطئ، يمكنك:</p>
                <ol className='list-decimal list-inside space-y-2 ml-4'>
                  <li>الرد على تذكرة الرفض بطلب مراجعة خلال <strong>7 أيام</strong> من تاريخ القرار.</li>
                  <li>تزويد أدلة إضافية قوية (تقارير تقنية مستقلة، مراسلات سابقة، لقطات شاشة جديدة).</li>
                  <li>يراجع مدير الدعم / الإدارة الطلب خلال <strong>5 أيام عمل</strong>.</li>
                  <li>القرار النهائي مرسل كتابياً وملزم للطرفين.</li>
                </ol>
                <p className='text-sm text-slate-500'>الاستئناف متاح مرة واحدة فقط لكل طلب استرداد.</p>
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