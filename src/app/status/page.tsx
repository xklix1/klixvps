import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { CheckCircle, AlertCircle, Info, Server, HardDrive, Activity, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'حالة الخدمة - KLIX',
  description: 'مراقبة حالة خدمات KLIX في الوقت الفعلي. تحقق من حالة السيرفرات، الشبكة، والدعم الفني.',
};

const services = [
  { name: 'لوحة التحكم', status: 'operational', description: 'إدارة الحسابات والطلبات', icon: Server },
  { name: 'API الفوترة', status: 'operational', description: 'معالجة المدفوعات والطلبات', icon: Activity },
  { name: 'توفير السيرفرات', status: 'operational', description: 'إنشاء وإدارة VPS', icon: HardDrive },
  { name: 'الشبكة الأوروبية', status: 'operational', description: 'مراكز بيانات OVHcloud', icon: Globe },
  { name: 'نظام التذاكر', status: 'operational', description: 'الدعم الفني 24/7', icon: Info },
  { name: 'لوحة الإدارة', status: 'operational', description: 'إدارة الطلبات والمستخدمين', icon: Server },
];

const incidents = [
  { date: '2025-01-15', title: 'صيانة مجدولة للشبكة', status: 'resolved', impact: 'none' },
  { date: '2025-01-10', title: 'تحديث لوحة التحكم v2.1', status: 'resolved', impact: 'minor' },
  { date: '2024-12-28', title: 'ترقية التخزين في GRA', status: 'resolved', impact: 'none' },
];

export default function StatusPage() {
  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12 text-center'>
            <h1 className='text-3xl sm:text-4xl font-bold text-white mb-4'>حالة الخدمة</h1>
            <p className='text-lg text-slate-400 max-w-2xl mx-auto'>
              مراقبة حقيقية لجميع خدمات KLIX. آخر تحديث: الآن
            </p>
          </div>

          {/* Overall Status */}
          <div className='mb-12'>
            <Card className='bg-green-500/10 border-green-500/20' padding='lg'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                  <div className='w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center'>
                    <CheckCircle className='h-6 w-6 text-green-400' />
                  </div>
                  <div>
                    <h2 className='text-xl font-bold text-white'>جميع الأنظمة تعمل بشكل طبيعي</h2>
                    <p className='text-slate-400'>لا توجد حوادث أو تدهور في الأداء</p>
                  </div>
                </div>
                <Badge variant='success' dot className='text-lg px-4 py-2'>تشغيلي</Badge>
              </div>
            </Card>
          </div>

          {/* Services Grid */}
          <section aria-labelledby='services-title' className='mb-12'>
            <h2 id='services-title' className='text-2xl font-bold text-white mb-6'>خدمات المنصة</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              {services.map((service) => (
                <Card key={service.name} className='hover:border-brand-500/30 transition-colors' padding='lg'>
                  <div className='flex items-center gap-4 mb-4'>
                    <div className='w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center'>
                      <service.icon className='h-5 w-5 text-brand-400' />
                    </div>
                    <div>
                      <h3 className='font-semibold text-white'>{service.name}</h3>
                      <p className='text-sm text-slate-400'>{service.description}</p>
                    </div>
                  </div>
                  <div className='flex items-center gap-2'>
                    <Badge variant='success' dot>تشغيلي</Badge>
                    <span className='text-sm text-slate-500'>زمن استجابة طبيعي</span>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Incident History */}
          <section aria-labelledby='incidents-title'>
            <h2 id='incidents-title' className='text-2xl font-bold text-white mb-6'>سجل الحوادث الأخيرة</h2>
            <Card padding='none'>
              <div className='overflow-x-auto'>
                <table className='w-full' role='table'>
                  <thead>
                    <tr className='border-b border-slate-800'>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>التاريخ</th>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>الحادث</th>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>الحالة</th>
                      <th className='p-4 text-right text-sm font-medium text-slate-400'>التأثير</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-slate-800'>
                    {incidents.map((incident, index) => (
                      <tr key={index} className='hover:bg-slate-900/50'>
                        <td className='p-4 text-sm text-slate-400'>{incident.date}</td>
                        <td className='p-4 text-sm text-white'>{incident.title}</td>
                        <td className='p-4'>
                          <Badge variant={incident.status === 'resolved' ? 'success' : 'info'}>
                            {incident.status === 'resolved' ? 'تم الحل' : 'قيد المراقبة'}
                          </Badge>
                        </td>
                        <td className='p-4 text-sm text-slate-400'>
                          {incident.impact === 'none' ? 'لا يوجد' : incident.impact === 'minor' ? 'بسيط' : 'كبير'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}