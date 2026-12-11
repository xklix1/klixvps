'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select, type SelectOption } from '@/components/ui/Select';
import { useState } from 'react';
import { useToast } from '@/components/ui/Toast';
import { Mail, MapPin, Phone, MessageSquare, Send, Loader2, CheckCircle } from 'lucide-react';

const contactReasons: SelectOption[] = [
  { value: 'general', label: 'استفسار عام' },
  { value: 'sales', label: 'المبيعات والشراكات' },
  { value: 'technical', label: 'دعم تقني' },
  { value: 'billing', label: 'الفوترة والمدفوعات' },
  { value: 'careers', label: 'الوظائف والتوظيف' },
  { value: 'abuse', label: 'إبلاغ عن سوء استخدام' },
  { value: 'other', label: 'أخرى' },
];

const contactInfo = [
  { icon: Mail, title: 'البريد الإلكتروني', items: ['support@klix.eg (الدعم الفني)', 'sales@klix.eg (المبيعات)', 'abuse@klix.eg (إبلاغ سوء استخدام)', 'careers@klix.eg (الوظائف)'] },
  { icon: MapPin, title: 'المقر', items: ['القاهرة، مصر', 'العمل: عن بعد / هجين'] },
  { icon: Phone, title: 'ساعات العمل', items: ['الأحد - الخميس: 9ص - 6م', 'الجمعة - السبت: مغلق', 'الدعم الفني: 24/7 عبر التذاكر'] },
];

export default function ContactPage() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'الاسم مطلوب';
    if (!formData.email.trim()) newErrors.email = 'البريد الإلكتروني مطلوب';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'بريد إلكتروني غير صالح';
    if (!formData.message.trim()) newErrors.message = 'الرسالة مطلوبة';
    else if (formData.message.trim().length < 20) newErrors.message = 'الرسالة قصيرة جداً (20 حرف على الأقل)';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        type: 'success',
        title: 'تم الإرسال بنجاح',
        message: 'سيرد فريقنا خلال 24 ساعة. رقم التذكرة: TKT-' + Date.now().toString(36).toUpperCase(),
      });
      
      setFormData({ name: '', email: '', subject: 'general', message: '' });
    } catch {
      toast({ type: 'error', title: 'فشل الإرسال', message: 'يرجى المحاولة مرة أخرى أو راسلنا مباشرة' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen bg-slate-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12'>
          <div className='mb-12 text-center'>
            <h1 className='text-3xl sm:text-4xl font-bold text-white mb-4'>اتصل بنا</h1>
            <p className='text-lg text-slate-400 max-w-2xl mx-auto'>
              فريقنا جاهز للمساعدة. اختر الطريقة الأنسب لك أدناه.
            </p>
          </div>

          <div className='grid lg:grid-cols-3 gap-8'>
            {/* Contact Info */}
            <div className='lg:col-span-1 space-y-8'>
              {contactInfo.map((info) => (
                <Card key={info.title} className='h-full' padding='lg'>
                  <div className='flex items-center gap-3 mb-4'>
                    <div className='w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center'>
                      <info.icon className='h-5 w-5 text-brand-400' />
                    </div>
                    <h3 className='font-semibold text-white'>{info.title}</h3>
                  </div>
                  <ul className='space-y-2 text-slate-400 text-sm'>
                    {info.items.map((item, i) => (
                      <li key={i} className='flex items-center gap-2'>{item}</li>
                    ))}
                  </ul>
                </Card>
              ))}

              {/* Quick Links */}
              <Card padding='lg'>
                <h3 className='font-semibold text-white mb-4 flex items-center gap-2'>
                  <MessageSquare className='h-5 w-5 text-brand-400' />
                  طرق تواصل أسرع
                </h3>
                <div className='space-y-3'>
                  <a href='https://t.me/klix_support' target='_blank' rel='noopener noreferrer' className='flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors'>
                    <MessageSquare className='h-5 w-5 text-blue-500' />
                    <span className='text-slate-300'>Telegram Support</span>
                  </a>
                  <a href='https://twitter.com/klix_eg' target='_blank' rel='noopener noreferrer' className='flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors'>
                    <svg className='h-5 w-5 text-sky-500' fill='currentColor' viewBox='0 0 24 24'><path d='M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z'/></svg>
                    <span className='text-slate-300'>Twitter / X</span>
                  </a>
                  <a href='mailto:support@klix.eg' className='flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors'>
                    <Mail className='h-5 w-5 text-green-500' />
                    <span className='text-slate-300'>support@klix.eg</span>
                  </a>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className='lg:col-span-2'>
              <Card padding="lg">
                <h2 className='text-2xl font-bold text-white mb-6'>أرسل رسالة</h2>
                <form onSubmit={handleSubmit} className='space-y-6' noValidate>
                  <div className='grid md:grid-cols-2 gap-6'>
                    <Input
                      label='الاسم الكامل'
                      name='name'
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onBlur={() => { const err = !formData.name.trim() ? 'الاسم مطلوب' : ''; setErrors(p => ({ ...p, name: err })); }}
                      error={errors.name}
                      placeholder='أحمد محمد'
                      disabled={submitting}
                    />
                    <Input
                      label='البريد الإلكتروني'
                      type='email'
                      name='email'
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onBlur={() => { const err = !formData.email.trim() ? 'البريد مطلوب' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ? 'بريد غير صالح' : ''; setErrors(p => ({ ...p, email: err })); }}
                      error={errors.email}
                      placeholder='you@example.com'
                      disabled={submitting}
                    />
                  </div>

                  <Select
                    label='موضوع الرسالة'
                    name='subject'
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    options={contactReasons}
                    placeholder='اختر الموضوع'
                    error={errors.subject}
                    disabled={submitting}
                  />

                  <div>
                    <label className='block text-sm font-medium text-slate-300 mb-1.5'>الرسالة</label>
                    <textarea
                      name='message'
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      onBlur={() => { const err = !formData.message.trim() ? 'الرسالة مطلوبة' : formData.message.trim().length < 20 ? '20 حرف على الأقل' : ''; setErrors(p => ({ ...p, message: err })); }}
                      rows={6}
                      className={`w-full px-4 py-2.5 bg-slate-900 border rounded-lg text-white transition-all resize-none ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-slate-700 focus:ring-brand-500 focus:border-transparent'} focus:outline-none focus:ring-2`}
                      placeholder='اكتب رسالتك هنا...'
                      disabled={submitting}
                    />
                    {errors.message && <p className='mt-1.5 text-sm text-red-400' role='alert'>{errors.message}</p>}
                  </div>

                  <Button type='submit' className='w-full sm:w-auto' size='lg' loading={submitting}>
                    {submitting ? (
                      <>
                        <Loader2 className='h-5 w-5 animate-spin' />
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <Send className='h-5 w-5' />
                        إرسال الرسالة
                      </>
                    )}
                  </Button>
                </form>
              </Card>
            </div>
          </div>

          {/* FAQ Quick */}
          <section className='mt-16' aria-labelledby='contact-faq-title'>
            <h2 id='contact-faq-title' className='text-2xl font-bold text-white mb-6 text-center'>إجابات سريعة</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
              {[
                { q: 'كم يستغرق الرد؟', a: 'عادة خلال 2-4 ساعات للعمل، 24 ساعة للاستفسارات العامة.' },
                { q: 'أين أجد تذكرة الدعم؟', a: 'سجل دخولك في لوحة التحكم ثم اذهب لقسم "التذاكر".' },
                { q: 'هل تدعمون اللغة العربية؟', a: 'نعم، فريق الدعم بالكامل ناطق بالعربية.' },
                { q: 'كيف أبلغ عن مشكلة أمنية؟', a: 'راسل abuse@klix.eg أو استخدم نموذج الإبلاغ أعلاه.' },
              ].map((faq, i) => (
                <Card key={i} padding='lg' className='hover:border-brand-500/30 transition-colors'>
                  <h3 className='font-semibold text-white mb-2'>{faq.q}</h3>
                  <p className='text-slate-400 text-sm'>{faq.a}</p>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}