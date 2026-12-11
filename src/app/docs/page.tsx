'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Code, Copy, ChevronRight, ExternalLink, Terminal, Globe, Key, Server, Shield, Database, Zap, AlertTriangle, Bell, Package, Eye, Users } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const apiSections = [
  {
    title: 'المصادقة',
    icon: Key,
    slug: 'authentication',
    desc: 'إدارة الرموز، نطاقات الوصول، وتجديد الرموز',
    endpoints: [
      { method: 'POST', path: '/auth/token', desc: 'الحصول على رمز وصول' },
      { method: 'POST', path: '/auth/refresh', desc: 'تجديد رمز الوصول' },
      { method: 'DELETE', path: '/auth/token', desc: 'إلغاء رمز الوصول' },
    ],
  },
  {
    title: 'السيرفرات',
    icon: Server,
    slug: 'servers',
    desc: 'إدارة دورة حياة السيرفرات VPS',
    endpoints: [
      { method: 'GET', path: '/servers', desc: 'قائمة السيرفرات' },
      { method: 'GET', path: '/servers/{id}', desc: 'تفاصيل سيرفر' },
      { method: 'POST', path: '/servers/{id}/action', desc: 'إجراء (start/stop/reboot)' },
      { method: 'POST', path: '/servers/{id}/reinstall', desc: 'إعادة تثبيت OS' },
      { method: 'GET', path: '/servers/{id}/metrics', desc: 'مقاييس الأداء' },
      { method: 'GET', path: '/servers/{id}/backups', desc: 'النسخ الاحتياطية' },
      { method: 'POST', path: '/servers/{id}/backups/restore', desc: 'استعادة نسخة احتياطية' },
    ],
  },
  {
    title: 'الطلبات',
    icon: Globe,
    slug: 'orders',
    desc: 'إدارة طلبات VPS الجديدة',
    endpoints: [
      { method: 'GET', path: '/orders', desc: 'قائمة الطلبات' },
      { method: 'GET', path: '/orders/{id}', desc: 'تفاصيل طلب' },
      { method: 'POST', path: '/orders', desc: 'إنشاء طلب جديد' },
      { method: 'GET', path: '/orders/{id}/receipt', desc: 'إيصال الدفع' },
    ],
  },
  {
    title: 'الفوترة',
    icon: Database,
    slug: 'billing',
    desc: 'الفواتير، المدفوعات، والرصيد',
    endpoints: [
      { method: 'GET', path: '/billing/invoices', desc: 'قائمة الفواتير' },
      { method: 'GET', path: '/billing/invoices/{id}', desc: 'تفاصيل فاتورة' },
      { method: 'GET', path: '/billing/balance', desc: 'الرصيد الحالي' },
      { method: 'GET', path: '/billing/payment-methods', desc: 'طرق الدفع المحفوظة' },
    ],
  },
  {
    title: 'الخطط',
    icon: Zap,
    slug: 'plans',
    desc: 'معلومات الباقات والأسعار',
    endpoints: [
      { method: 'GET', path: '/plans', desc: 'جميع الباقات النشطة' },
      { method: 'GET', path: '/plans/{id}', desc: 'تفاصيل باقة' },
    ],
  },
];

const codeExamples: Record<'curl' | 'js' | 'python', string> = {
  curl: `curl -X GET "https://api.klix.eg/v1/servers" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Accept: application/json"`,
  js: `const response = await fetch('https://api.klix.eg/v1/servers', {
  headers: {
    'Authorization': 'Bearer ' + accessToken,
    'Accept': 'application/json'
  }
});
const servers = await response.json();`,
  python: `import requests

headers = {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    'Accept': 'application/json'
}

response = requests.get('https://api.klix.eg/v1/servers', headers=headers)
servers = response.json()`,
};

const baseUrl = 'https://api.klix.eg/v1';
const rateLimit = '60 requests/minute per IP';

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState('curl');

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12'>
            <div className='flex items-center gap-3 mb-4'>
              <Code className='h-8 w-8 text-brand-400' />
              <div>
                <h1 className='text-3xl sm:text-4xl font-bold text-white'>توثيق API</h1>
                <p className='text-slate-400'>الإصدار 1.0 • Base URL: <code className='font-mono text-brand-400 bg-slate-900 px-1.5 py-0.5 rounded'>{baseUrl}</code></p>
              </div>
            </div>
            <div className='flex flex-wrap gap-3'>
              <Badge variant='outline' className='text-sm'>REST API</Badge>
              <Badge variant='outline' className='text-sm'>JSON</Badge>
              <Badge variant='outline' className='text-sm'>Bearer Token</Badge>
              <Badge variant="outline" className='text-sm'>{rateLimit}</Badge>
            </div>
          </div>

          <div className='grid lg:grid-cols-4 gap-8'>
            {/* Sidebar */}
            <aside className='lg:col-span-1'>
              <Card className='sticky top-24' padding='lg'>
                <nav aria-label='API Navigation'>
                  <ul className='space-y-1'>
                    {apiSections.map((section) => (
                      <li key={section.slug}>
                        <Link
                          href={`#${section.slug}`}
                          className='flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors'
                        >
                          <section.icon className='h-5 w-5' />
                          <span className='font-medium'>{section.title}</span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href='#errors'
                        className='flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors'
                      >
                        <AlertTriangle className='h-5 w-5' />
                        <span className='font-medium'>أكواد الأخطاء</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href='#webhooks'
                        className='flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors'
                      >
                        <Bell className='h-5 w-5' />
                        <span className='font-medium'>Webhooks</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href='#sdks'
                        className='flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors'
                      >
                        <Package className='h-5 w-5' />
                        <span className='font-medium'>SDKs ومكتبات</span>
                      </Link>
                    </li>
                  </ul>
                </nav>
              </Card>
            </aside>

            {/* Main Content */}
            <div className='lg:col-span-3 space-y-12'>
              {/* Authentication Quick Start */}
              <section id='quickstart' className='space-y-6'>
                <h2 className='text-2xl font-bold text-white'>البدء السريع</h2>
                <Card padding='lg'>
                  <p className='text-slate-400 mb-6'>الحصول على رمز وصول وبدء أول طلب:</p>
                  <div className='space-y-4'>
                    <div>
                      <label className='block text-sm font-medium text-slate-300 mb-2'>1. احصل على Client ID و Secret من لوحة التحكم → API Keys</label>
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-slate-300 mb-2'>2. طلب رمز الوصول:</label>
                      <div className='relative bg-slate-950 border border-slate-800 rounded-lg p-4 mt-2'>
                        <Code className='absolute left-3 top-3 h-4 w-4 text-slate-500' />
                        <pre className='text-sm text-slate-300 overflow-x-auto'><code>{`curl -X POST "${baseUrl}/auth/token" \\
  -H "Content-Type: application/json" \\
  -d '{"client_id": "YOUR_CLIENT_ID", "client_secret": "YOUR_CLIENT_SECRET"}'`}</code></pre>
                        <Button variant='ghost' size='sm' className='absolute right-3 top-3' onClick={() => navigator.clipboard.writeText(`curl -X POST "${baseUrl}/auth/token" -H "Content-Type: application/json" -d '{"client_id": "YOUR_CLIENT_ID", "client_secret": "YOUR_CLIENT_SECRET"}'`)}>نسخ</Button>
                      </div>
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-slate-300 mb-2'>3. استخدم الرمز في الطلبات:</label>
                      <div className='relative bg-slate-950 border border-slate-800 rounded-lg p-4 mt-2'>
                        <pre className='text-sm text-slate-300 overflow-x-auto'><code>{`curl -X GET "${baseUrl}/servers" \\
  -H "Authorization: Bearer ACCESS_TOKEN" \\
  -H "Accept: application/json"`}</code></pre>
                        <Button variant='ghost' size='sm' className='absolute right-3 top-3' onClick={() => navigator.clipboard.writeText(`curl -X GET "${baseUrl}/servers" -H "Authorization: Bearer ACCESS_TOKEN" -H "Accept: application/json"`)}>نسخ</Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </section>

              {/* API Sections */}
              {apiSections.map((section) => (
                <section key={section.slug} id={section.slug} className='space-y-6'>
                  <div className='flex items-center gap-3'>
                    <div className='w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center'>
                      <section.icon className='h-6 w-6 text-brand-400' />
                    </div>
                    <div>
                      <h2 className='text-2xl font-bold text-white'>{section.title}</h2>
                      <p className='text-slate-400'>{section.desc}</p>
                    </div>
                  </div>

                  <div className='space-y-3'>
                    {section.endpoints.map((ep) => (
                      <Card key={ep.path} className='hover:border-brand-500/20 transition-colors' padding='md'>
                        <div className='flex items-center gap-4'>
                          <Badge variant={ep.method === 'GET' ? 'success' : ep.method === 'POST' ? 'default' : ep.method === 'DELETE' ? 'danger' : 'info'} className='text-xs font-mono w-20 text-center'>
                            {ep.method}
                          </Badge>
                          <code className='font-mono text-brand-400 flex-1 bg-slate-900 px-3 py-1.5 rounded'>{ep.path}</code>
                          <span className='text-slate-400'>{ep.desc}</span>
                          <Button variant='ghost' size='sm' className='flex-shrink-0'>
                            <ExternalLink className='h-4 w-4' />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </section>
              ))}

              {/* Error Codes */}
              <section id='errors' className='space-y-6'>
                <h2 className='text-2xl font-bold text-white flex items-center gap-3'>
                  <AlertTriangle className='h-7 w-7 text-amber-400' />
                  أكواد الأخطاء
                </h2>
                <Card padding='lg'>
                  <div className='overflow-x-auto'>
                    <table className='w-full' role='table'>
                      <thead>
                        <tr className='border-b border-slate-700'>
                          <th className='p-4 text-right text-sm font-medium text-slate-400'>كود HTTP</th>
                          <th className='p-4 text-right text-sm font-medium text-slate-400'>كود الخطأ</th>
                          <th className='p-4 text-right text-sm font-medium text-slate-400'>الوصف</th>
                          <th className='p-4 text-right text-sm font-medium text-slate-400'>الحل</th>
                        </tr>
                      </thead>
                      <tbody className='divide-y divide-slate-800'>
                        {[
                          { http: 400, code: 'VALIDATION_ERROR', desc: 'بيانات الطلب غير صالحة', fix: 'تحقق من الحقول المطلوبة والأنواع' },
                          { http: 401, code: 'UNAUTHORIZED', desc: 'رمز وصول مفقود أو منتهي', fix: 'أعد المصادقة أو جدّد الرمز' },
                          { http: 403, code: 'FORBIDDEN', desc: 'صلاحية غير كافية', fix: 'تحقق من نطاقات الرمز (scopes)' },
                          { http: 404, code: 'NOT_FOUND', desc: 'المورد غير موجود', fix: 'تحقق من المعرف (ID)' },
                          { http: 409, code: 'CONFLICT', desc: 'تعارض في الحالة', fix: 'العملية جارية أو المورد محجوز' },
                          { http: 422, code: 'UNPROCESSABLE', desc: 'فشل في منطق العمل', fix: 'راجع رسالة الخطأ التفصيلية' },
                          { http: 429, code: 'RATE_LIMITED', desc: 'تجاوز حد المعدل', fix: 'انتظر وأعد المحاولة مع Retry-After' },
                          { http: 500, code: 'INTERNAL_ERROR', desc: 'خطأ خادم داخلي', fix: 'أعد المحاولة أو تواصل مع الدعم' },
                          { http: 503, code: 'SERVICE_UNAVAILABLE', desc: 'الخدمة غير متاحة مؤقتاً', fix: 'أعد المحاولة بعد فترة' },
                        ].map((err) => (
                          <tr key={err.http} className='hover:bg-slate-900/50'>
                            <td className='p-4 text-right'><code className='font-mono text-red-400'>{err.http}</code></td>
                            <td className='p-4 text-right'><code className='font-mono text-amber-400'>{err.code}</code></td>
                            <td className='p-4 text-right text-slate-300'>{err.desc}</td>
                            <td className='p-4 text-right text-slate-400 text-sm'>{err.fix}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className='mt-4 p-4 bg-slate-900/50 rounded-lg'>
                    <p className='text-sm text-slate-400'>جميع الاستجابات الخاطئة تتبع تنسيق موحد:</p>
                    <pre className='mt-2 text-sm text-slate-300 overflow-x-auto'><code>{`{
  "error": "VALIDATION_ERROR",
  "message": "البيانات غير صالحة",
  "details": {
    "field_name": "رسالة الخطأ الخاصة بالحقل"
  }
}`}</code></pre>
                  </div>
                </Card>
              </section>

              {/* Webhooks */}
              <section id='webhooks' className='space-y-6'>
                <h2 className='text-2xl font-bold text-white flex items-center gap-3'>
                  <Bell className='h-7 w-7 text-purple-400' />
                  Webhooks
                </h2>
                <Card padding='lg'>
                  <p className='text-slate-400 mb-6'>استقبل أحداثاً فورية عند حدوث تغييرات في مواردك:</p>
                  <div className='space-y-4'>
                    <div className='bg-slate-950 border border-slate-800 rounded-lg p-4'>
                      <h4 className='font-semibold text-white mb-2'>الأحداث المتاحة</h4>
                      <div className='flex flex-wrap gap-2'>
                        {['server.created', 'server.updated', 'server.deleted', 'server.action_completed', 'order.created', 'order.updated', 'order.approved', 'order.rejected', 'invoice.created', 'invoice.paid', 'backup.completed'].map(e => (
                          <Badge key={e} variant='outline' className='text-xs font-mono'>{e}</Badge>
                        ))}
                      </div>
                    </div>
                    <div className='bg-slate-950 border border-slate-800 rounded-lg p-4'>
                      <h4 className='font-semibold text-white mb-2'>مثال الاستجابة (Payload)</h4>
                      <pre className='text-sm text-slate-300 overflow-x-auto'><code>{`{
  "event": "server.action_completed",
  "timestamp": "2025-01-20T10:30:00Z",
  "data": {
    "server_id": "srv_abc123",
    "action": "reboot",
    "status": "completed",
    "duration_seconds": 45
  },
  "signature": "sha256=..." 
}`}</code></pre>
                    </div>
                    <div className='bg-slate-950 border border-slate-800 rounded-lg p-4'>
                      <h4 className='font-semibold text-white mb-2'>التحقق من التوقيع</h4>
                      <pre className='text-sm text-slate-300 overflow-x-auto'><code>{`const crypto = require('crypto');

function verifyWebhook(payload, signature, secret) {
  const expected = 'sha256=' + crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expected)
  );
}`}</code></pre>
                    </div>
                  </div>
                </Card>
              </section>

              {/* SDKs */}
              <section id='sdks' className='space-y-6'>
                <h2 className='text-2xl font-bold text-white flex items-center gap-3'>
                  <Package className='h-7 w-7 text-green-400' />
                  SDKs ومكتبات العميل
                </h2>
                <div className='grid md:grid-cols-3 gap-6'>
                  {[
                    { name: 'JavaScript/TypeScript', lang: 'npm', badge: 'رسمي', color: 'text-red-400', icon: '📦', desc: 'مكتبة كاملة مع Types، دعم Node/Browser، إعادة محاولة تلقائية' },
                    { name: 'Python', lang: 'pip', badge: 'مجتمع', color: 'text-blue-400', icon: '🐍', desc: 'عميل متزامن/غير متزامن، نماذج Pydantic، توثيق تلقائي' },
                    { name: 'Go', lang: 'go get', badge: 'مجتمع', color: 'text-cyan-400', icon: '🐹', desc: 'مكتبة خفيفة، صفر تبعيات، دعم Context' },
                  ].map((sdk) => (
                    <Card key={sdk.name} className='h-full' padding='lg'>
                      <div className='flex items-center gap-3 mb-4'>
                        <span className='text-3xl'>{sdk.icon}</span>
                        <div>
                          <h3 className='font-bold text-white'>{sdk.name}</h3>
                          <Badge variant={sdk.badge === 'رسمي' ? 'success' : 'info'}>{sdk.badge}</Badge>
                        </div>
                      </div>
                      <p className='text-slate-400 text-sm mb-4'>{sdk.desc}</p>
                      <div className='bg-slate-950 border border-slate-800 rounded p-3 mb-4'>
                        <code className='text-sm text-brand-400 font-mono'>{sdk.lang} install klix-sdk</code>
                      </div>
                      <Button variant='outline' className='w-full' size='sm'>
                        <ExternalLink className='h-4 w-4 mr-2' />
                        عرض على GitHub
                      </Button>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Code Samples Tabs */}
              <section className='space-y-6 border-t border-slate-800 pt-8'>
                <h2 className='text-2xl font-bold text-white'>أمثلة كود جاهزة</h2>
                <div className='flex gap-2 mb-4'>
                  {['curl', 'js', 'python'].map((lang) => (
                    <Button
                      key={lang}
                      variant={activeTab === lang ? 'primary' : 'outline'}
                      size='sm'
                      onClick={() => setActiveTab(lang)}
                      className='text-sm'
                    >
                      {lang.toUpperCase()}
                    </Button>
                  ))}
                </div>
                <Card className='bg-slate-950 border-slate-800' padding='lg'>
                  <pre className='text-sm text-slate-300 overflow-x-auto'><code>{codeExamples[activeTab as keyof typeof codeExamples]}</code></pre>
                </Card>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}