import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Server, Clock, AlertCircle, CheckCircle, Shield, Globe, BarChart, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'اتفاقية مستوى الخدمة (SLA) - KLIX',
  description: 'SLA منصة KLIX - ضمانات وقت التشغيل، أوقات الاستجابة، التعويضات، وإجراءات الإبلاغ عن الحوادث.',
};

const lastUpdated = '20 يناير 2025';
const version = '2.0';

export default function SLAPage() {
  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12 text-center'>
            <h1 className='text-3xl sm:text-4xl font-bold text-white mb-4'>اتفاقية مستوى الخدمة (SLA)</h1>
            <div className='flex items-center justify-center gap-4 text-slate-400 text-sm'>
              <span>الإصدار {version}</span>
              <span>•</span>
              <span>آخر تحديث: {lastUpdated}</span>
              <span>•</span>
              <span>ساري المفعول فوراً</span>
            </div>
          </div>

          <Card className='mb-8' padding='lg'>
            <p className='text-slate-300 leading-relaxed mb-4'>
              تحدد اتفاقية مستوى الخدمة هذه (SLA) التزامات KLIX تجاه توفر وأداء خدمات الاستضافة السحابية.
              هذه الاتفاقية جزء لا يتجزأ من <a href='/terms' className='text-brand-400 hover:underline'>شروط الخدمة</a>.
            </p>
            <p className='text-slate-300 leading-relaxed'>
              تطبق على جميع العملاء الذين لديهم خدمات نشطة ومدفوعة. العملاء في فترة تجريبية أو حسابات معلقة غير مشمولين.
            </p>
          </Card>

          <div className='space-y-8'>
            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <Server className='h-6 w-6 text-brand-400' />
                1. تعريفات الخدمة
              </h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <div className='grid md:grid-cols-2 gap-4'>
                  <Card padding='md'>
                    <h4 className='font-semibold text-white mb-2'>الخدمات المشمولة</h4>
                    <ul className='list-disc list-inside space-y-1 text-sm text-slate-400'>
                      <li>توفير وإدارة خوادم VPS</li>
                      <li>لوحة التحكم و APIs</li>
                      <li>الشبكة والنطاق الترددي</li>
                      <li>التخزين NVMe</li>
                      <li>حماية DDoS الأساسية</li>
                    </ul>
                  </Card>
                  <Card padding='md'>
                    <h4 className='font-semibold text-white mb-2'>الخدمات غير المشمولة</h4>
                    <ul className='list-disc list-inside space-y-1 text-sm text-slate-400'>
                      <li>تطبيقات العميل ومواقعه</li>
                      <li>إعدادات نظام التشغيل الداخلية</li>
                      <li>برامج وخدمات طرف ثالث</li>
                      <li>محتوى وبيانات العميل</li>
                      <li>عناوين IP إضافية (إضافية)</li>
                    </ul>
                  </Card>
                </div>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <Clock className='h-6 w-6 text-green-400' />
                2. ضمان وقت التشغيل (Uptime)
              </h2>
              <div className='space-y-4 text-slate-400 leading-relaxed'>
                <Card className='bg-green-500/10 border-green-500/20' padding='lg'>
                  <div className='flex items-center justify-between mb-4'>
                    <h3 className='text-lg font-semibold text-white'>ضمان 99.9% شهرياً</h3>
                    <Badge variant='success' dot className='text-lg'>الهدف</Badge>
                  </div>
                  <p>نلتزم بتوفر الخدمة بنسبة 99.9% على الأقل في كل شهر تقويمي، باستثناء الاستثناءات المذكورة أدناه.</p>
                </Card>

                <h4 className='font-semibold text-white'>حساب وقت التشغيل:</h4>
                <p className='text-sm'>وقت التشغيل (%) = (إجمالي دقائق الشهر - دقائق التوقف غير المخطط) ÷ إجمالي دقائق الشهر × 100</p>

                <h4 className='font-semibold text-white'>الاستثناءات (لا تحتسب توقفاً):</h4>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>الصيانة المجدولة (مع إشعار 48 ساعة مسبقاً، عادة الأحد 2-6 ص)</li>
                  <li>الصيانة الطارئة الأمنية (مع إشعار فوري قدر الإمكان)</li>
                  <li>أسباب القوة القاهرة (كوارث طبيعية، حروب، قرارات حكومية)</li>
                  <li>مشكلات مزود البنية التحتية (OVHcloud) خارجة عن سيطرتنا</li>
                  <li>إجراءات العميل الخاطئة (إيقاف السيرفر، إعدادات شبكة خاطئة)</li>
                  <li>هجمات DDoS تتجاوز الحماية الأساسية (اختيارية: حماية متقدمة)</li>
                  <li>فشل في تطبيقات/قواعد بيانات العميل</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <Shield className='h-6 w-6 text-blue-400' />
                3. التعويضات عن عدم تحقيق SLA
              </h2>
              <div className='space-y-4 text-slate-400 leading-relaxed'>
                <p>إذا انخفض وقت التشغيل عن 99.9% في شهر تقويمي (باستثناء الاستثناءات)، يحق للعميل رصيد خدمة:</p>

                <div className='overflow-x-auto'>
                  <table className='w-full' role='table'>
                    <thead>
                      <tr className='border-b border-slate-700'>
                        <th className='p-4 text-right text-sm font-medium text-slate-400'>نسبة وقت التشغيل</th>
                        <th className='p-4 text-right text-sm font-medium text-slate-400'>رصيد الخدمة</th>
                      </tr>
                    </thead>
                    <tbody className='divide-y divide-slate-800'>
                      <tr className='hover:bg-slate-900/50'>
                        <td className='p-4 text-right'><code className='font-mono'>99.9% - 99.0%</code></td>
                        <td className='p-4 text-right'>10% من الرسم الشهري</td>
                      </tr>
                      <tr className='hover:bg-slate-900/50'>
                        <td className='p-4 text-right'><code className='font-mono'>99.0% - 95.0%</code></td>
                        <td className='p-4 text-right'>25% من الرسم الشهري</td>
                      </tr>
                      <tr className='hover:bg-slate-900/50'>
                        <td className='p-4 text-right'><code className='font-mono'>95.0% - 90.0%</code></td>
                        <td className='p-4 text-right'>50% من الرسم الشهري</td>
                      </tr>
                      <tr className='hover:bg-slate-900/50'>
                        <td className='p-4 text-right'><code className='font-mono'>&lt; 90.0%</code></td>
                        <td className='p-4 text-right'>100% من الرسم الشهري</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className='space-y-2'>
                  <h4 className='font-semibold text-white'>شروط المطالبة:</h4>
                  <ul className='list-disc list-inside space-y-1 ml-4 text-sm'>
                    <li>يجب تقديم المطالبة كتابياً خلال 15 يوماً من نهاية الشهر المعني.</li>
                    <li>الرصيد يُطبق كخصم على الفاتورة التالية، لا يُدفع نقداً.</li>
                    <li>الحد الأقصى للتعويض: 100% من الرسم الشهري للخدمة المتأثرة.</li>
                    <li>الرصيد لا يشمل الخدمات الإضافية (IP إضافي، تراخيص، نسخ احتياطي ممتد).</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <Zap className='h-6 w-6 text-orange-400' />
                4. أوقات الاستجابة للدعم
              </h2>
              <div className='space-y-4 text-slate-400 leading-relaxed'>
                <div className='overflow-x-auto'>
                  <table className='w-full' role='table'>
                    <thead>
                      <tr className='border-b border-slate-700'>
                        <th className='p-4 text-right text-sm font-medium text-slate-400'>مستوى الخطورة</th>
                        <th className='p-4 text-right text-sm font-medium text-slate-400'>الوصف</th>
                        <th className='p-4 text-right text-sm font-medium text-slate-400'>الرد الأولي</th>
                        <th className='p-4 text-right text-sm font-medium text-slate-400'>الحل المستهدف</th>
                      </tr>
                    </thead>
                    <tbody className='divide-y divide-slate-800'>
                      <tr className='hover:bg-slate-900/50'>
                        <td className='p-4 text-right'><Badge variant='danger' dot>حرج (P1)</Badge></td>
                        <td className='p-4 text-right'>الخدمة متوقفة كلياً، تأثير على جميع العملاء</td>
                        <td className='p-4 text-right'><code className='font-mono'>15 دقيقة</code> (24/7)</td>
                        <td className='p-4 text-right'><code className='font-mono'>4 ساعات</code></td>
                      </tr>
                      <tr className='hover:bg-slate-900/50'>
                        <td className='p-4 text-right'><Badge variant='warning' dot>عالي (P2)</Badge></td>
                        <td className='p-4 text-right'>تدهور أداء جوهري، تأثير على خدمة واحدة</td>
                        <td className='p-4 text-right'><code className='font-mono'>1 ساعة</code> (ساعات العمل)</td>
                        <td className='p-4 text-right'><code className='font-mono'>8 ساعات</code></td>
                      </tr>
                      <tr className='hover:bg-slate-900/50'>
                        <td className='p-4 text-right'><Badge variant='info' dot>متوسط (P3)</Badge></td>
                        <td className='p-4 text-right'>مشكلة وظيفية، حل بديل متاح</td>
                        <td className='p-4 text-right'><code className='font-mono'>4 ساعات</code> (ساعات العمل)</td>
                        <td className='p-4 text-right'><code className='font-mono'>2 يوم عمل</code></td>
                      </tr>
                      <tr className='hover:bg-slate-900/50'>
                        <td className='p-4 text-right'><Badge variant='default' dot>منخفض (P4)</Badge></td>
                        <td className='p-4 text-right'>استفسار، طلب ميزة، مشكلة تجميلية</td>
                        <td className='p-4 text-right'><code className='font-mono'>8 ساعات</code> (ساعات العمل)</td>
                        <td className='p-4 text-right'><code className='font-mono'>5 أيام عمل</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className='text-sm'><strong>ساعات العمل:</strong> الأحد-الخميس 9ص-6م (توقيت القاهرة). حرجة (P1) مدعومة 24/7.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <Globe className='h-6 w-6 text-purple-400' />
                5. أداء الشبكة والتخزين
              </h2>
              <div className='space-y-4 text-slate-400 leading-relaxed'>
                <div className='grid md:grid-cols-2 gap-4'>
                  <Card padding='lg'>
                    <h3 className='font-semibold text-white mb-4 flex items-center gap-2'>
                      <Zap className='h-5 w-5 text-yellow-400' />
                      الشبكة
                    </h3>
                    <ul className='space-y-2 text-sm'>
                      <li className='flex justify-between'><span>زمن الانتقال (EU ↔ مصر)</span><code className='font-mono text-brand-400'>&lt; 60ms</code></li>
                      <li className='flex justify-between'><span>توفر الشبكة</span><code className='font-mono text-brand-400'>99.99%</code></li>
                      <li className='flex justify-between'><span>فقدان الحزم</span><code className='font-mono text-brand-400'>&lt; 0.1%</code></li>
                      <li className='flex justify-between'><span>النطاق الترددي المضمون</span><code className='font-mono text-brand-400'>كما في الباقة</code></li>
                    </ul>
                  </Card>
                  <Card padding='lg'>
                    <h3 className='font-semibold text-white mb-4 flex items-center gap-2'>
                      <BarChart className='h-5 w-5 text-green-400' />
                      التخزين NVMe
                    </h3>
                    <ul className='space-y-2 text-sm'>
                      <li className='flex justify-between'><span>IOPS مضمونة (قراءة/كتابة)</span><code className='font-mono text-brand-400'>كما في الباقة</code></li>
                      <li className='flex justify-between'><span>التوفر</span><code className='font-mono text-brand-400'>99.99%</code></li>
                      <li className='flex justify-between'><span>معدل الفشل السنوي (AFR)</span><code className='font-mono text-brand-400'>&lt; 0.5%</code></li>
                      <li className='flex justify-between'><span>استبدال القرص الفاشل</span><code className='font-mono text-brand-400'>&lt; 4 ساعات</code></li>
                    </ul>
                  </Card>
                </div>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <AlertCircle className='h-6 w-6 text-red-400' />
                6. إجراءات الإبلاغ عن الحوادث
              </h2>
              <div className='space-y-4 text-slate-400 leading-relaxed'>
                <h4 className='font-semibold text-white'>كيفية الإبلاغ:</h4>
                <ol className='list-decimal list-inside space-y-2 ml-4'>
                  <li>لوحة التحكم → التذاكر → "حادث حرج" (للخطورة P1/P2)</li>
                  <li>البريد: <a href='mailto:incidents@klix.eg' className='text-brand-400 hover:underline'>incidents@klix.eg</a> (متابعة 24/7)</li>
                  <li>للعملاء المؤسسيين: رقم هاتف الطوارئ المخصص</li>
                </ol>

                <h4 className='font-semibold text-white'>المعلومات المطلوبة:</h4>
                <ul className='list-disc list-inside space-y-1 ml-4'>
                  <li>رقم الحساب / معرف السيرفر المتأثر</li>
                  <li>وصف مختصر للمشكلة والأثر</li>
                  <li>وقت البدء، خطوات الاستنساخ، لقطات شاشة</li>
                  <li>أي تغييرات حديثة تم إجراؤها</li>
                </ul>

                <h4 className='font-semibold text-white'>الاتصال أثناء الحوادث:</h4>
                <ul className='list-disc list-inside space-y-1 ml-4'>
                  <li>تحديثات كل 30 دقيقة للحوادث P1/P2</li>
                  <li>صفحة الحالة: <a href='/status' className='text-brand-400 hover:underline'>status.klix.eg</a></li>
                  <li>إشعار عند الحل مع تقرير سبب جذري (RCA) خلال 5 أيام عمل للحوادث P1/P2</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
                <CheckCircle className='h-6 w-6 text-green-400' />
                7. الصيانة والتحديثات
              </h2>
              <div className='space-y-4 text-slate-400 leading-relaxed'>
                <div className='grid md:grid-cols-2 gap-4'>
                  <Card padding='lg' className='border-blue-500/30 bg-blue-500/5'>
                    <h3 className='font-semibold text-white mb-3'>صيانة مجدولة</h3>
                    <ul className='list-disc list-inside space-y-2 text-sm'>
                      <li>إشعار: 48 ساعة مسبقاً عبر البريد ولوحة التحكم</li>
                      <li>النافذة: الأحد 02:00-06:00 (توقيت القاهرة)</li>
                      <li>المدة القصوى: 4 ساعات</li>
                      <li>محاولة تجنب تأثير على الخدمات النشطة</li>
                    </ul>
                  </Card>
                  <Card padding='lg' className='border-red-500/30 bg-red-500/5'>
                    <h3 className='font-semibold text-white mb-3'>صيانة طارئة</h3>
                    <ul className='list-disc list-inside space-y-2 text-sm'>
                      <li>لثغرات أمنية حرجة (Zero-day)</li>
                      <li>إشعار: فوري قدر الإمكان</li>
                      <li>قد تتطلب إعادة تشغيل السيرفر</li>
                      <li>تقرير مفصل يرسل بعد الانتهاء</li>
                    </ul>
                  </Card>
                </div>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>8. مراقبة الخدمة وتقارير SLA</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <ul className='list-disc list-inside space-y-2 ml-4'>
                  <li>مراقبة 24/7 للبنية التحتية (Prometheus + Grafana + Alertmanager)</li>
                  <li>فحص صحة كل دقيقة للسيرفرات، الشبكة، التخزين</li>
                  <li>تقارير SLA شهرية متاحة في لوحة التحكم</li>
                  <li>صفحة الحالة العامة: <a href='/status' className='text-brand-400 hover:underline'>status.klix.eg</a></li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>9. قيود المسؤولية</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>التعويضات الواردة في هذه SLA هي <strong>الحل الحصري والوحيد</strong> لأي فشل في تحقيق مستويات الخدمة. لا توجد ضمانات أخرى صريحة أو ضمنية.</p>
              </div>
            </section>

            <section>
              <h2 className='text-xl font-bold text-white mb-4'>10. مراجعة وتعديل SLA</h2>
              <div className='space-y-3 text-slate-400 leading-relaxed'>
                <p>تراجع KLIX هذه الاتفاقية سنوياً أو عند تغييرات جوهرية في الخدمة. أي تعديلات تخدم مصلحة العميل تطبق فوراً. التعديلات المقيدة تُعلن قبل 30 يوماً.</p>
              </div>
            </section>
          </div>

          <Card className='mt-12 bg-brand-500/10 border-brand-500/20' padding='lg'>
            <p className='text-slate-300 text-center'>
              هذه SLA جزء من <a href='/terms' className='text-brand-400 hover:underline'>شروط الخدمة</a>. للاستفسارات: <a href='mailto:sla@klix.eg' className='text-brand-400 hover:underline'>sla@klix.eg</a>
            </p>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}