'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createBrowserClient } from '@supabase/ssr';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useToast } from '@/components/ui/Toast';
import { registerSchema, type RegisterInput } from '@/lib/validations';
import { validateSchema } from '@/lib/validations';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Server } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [formData, setFormData] = useState<RegisterInput>({
    full_name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = (name: keyof RegisterInput, value: string) => {
    const validators: Record<keyof RegisterInput, (v: string) => string | null> = {
      full_name: (v) => {
        if (v.trim().length < 2) return 'الاسم الكامل يجب أن يكون حرفين على الأقل';
        if (v.length > 100) return 'الاسم الكامل طويل جداً';
        if (!/^[\p{L}\p{M}\s'.-]+$/u.test(v)) return 'الاسم يحتوي على حروف غير مسموحة';
        return null;
      },
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'بريد إلكتروني غير صالح'),
      password: (v) => {
        if (v.length < 8) return 'كلمة المرور يجب أن تكون 8 أحرف على الأقل';
        if (v.length > 128) return 'كلمة المرور طويلة جداً';
        if (!/[A-Z]/.test(v)) return 'يجب أن تحتوي على حرف كبير واحد على الأقل';
        if (!/[a-z]/.test(v)) return 'يجب أن تحتوي على حرف صغير واحد على الأقل';
        if (!/[0-9]/.test(v)) return 'يجب أن تحتوي على رقم واحد على الأقل';
        return null;
      },
      confirmPassword: (v) => (v ? null : 'تأكيد كلمة المرور مطلوب'),
    };

    const msg = validators[name](value);
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[name] = msg;
      else delete next[name];
      const pw = name === 'password' ? value : formData.password;
      const cpw = name === 'confirmPassword' ? value : formData.confirmPassword;
      if ((name === 'password' || name === 'confirmPassword') && cpw && pw !== cpw) {
        next.confirmPassword = 'كلمتا المرور غير متطابقتين';
      } else if ((name === 'password' || name === 'confirmPassword') && cpw && pw === cpw) {
        delete next.confirmPassword;
      }
      return next;
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value } as RegisterInput));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const name = e.target.name as keyof RegisterInput;
    validateField(name, e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateSchema(registerSchema, formData);
    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.full_name,
          },
          emailRedirectTo: window.location.origin + '/auth/callback',
        },
      });

      if (error) {
        if (error.message.includes('User already registered')) {
          setErrors((prev) => ({ ...prev, email: 'هذا البريد الإلكتروني مسجل بالفعل' }));
        } else if (error.message.toLowerCase().includes('password')) {
          setErrors((prev) => ({ ...prev, password: 'كلمة المرور لا تستوفي المتطلبات' }));
        } else {
          toast({
            type: 'error',
            title: 'فشل إنشاء الحساب',
            message: error.message,
          });
        }
        setLoading(false);
        return;
      }

      toast({
        type: 'success',
        title: 'تم إنشاء الحساب بنجاح',
        message: 'تم إرسال رابط تأكيد إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد.',
      });

      router.push('/login?registered=true');
      router.refresh();
    } catch (err) {
      console.error('Register error:', err);
      toast({
        type: 'error',
        title: 'حدث خطأ غير متوقع',
        message: 'حدث خطأ أثناء إنشاء الحساب. يرجى المحاولة مرة أخرى.',
      });
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen flex items-center justify-center py-12 px-4'>
        <div className='w-full max-w-md'>
          <div className='text-center mb-8'>
            <Link href='/' className='inline-flex items-center gap-3 mb-6'>
              <Server className='h-10 w-10 text-brand-500' />
              <span className='text-2xl font-bold text-white'>KLIX</span>
            </Link>
            <h1 className='text-2xl font-bold text-white mb-2'>إنشاء حساب جديد</h1>
            <p className='text-slate-400'>انضم إلى KLIX وابدأ بإدارة سيرفرك السحابي</p>
          </div>

          <Card className='p-6' padding='none'>
            <form onSubmit={handleSubmit} className='space-y-5' noValidate>
              <Input
                label='الاسم الكامل'
                type='text'
                name='full_name'
                autoComplete='name'
                value={formData.full_name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.full_name}
                placeholder='محمد أحمد علي'
                disabled={loading}
                leftIcon={<User className='h-5 w-5 text-slate-400' />}
              />

              <Input
                label='البريد الإلكتروني'
                type='email'
                name='email'
                autoComplete='email'
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.email}
                placeholder='you@example.com'
                disabled={loading}
                leftIcon={<Mail className='h-5 w-5 text-slate-400' />}
              />

              <div className='relative'>
                <Input
                  label='كلمة المرور'
                  type={showPassword ? 'text' : 'password'}
                  name='password'
                  autoComplete='new-password'
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.password}
                  placeholder='••••••••'
                  disabled={loading}
                  leftIcon={<Lock className='h-5 w-5 text-slate-400' />}
                />
                <button
                  type='button'
                  onClick={() => setShowPassword((v) => !v)}
                  className='absolute left-3 top-10 text-slate-400 hover:text-white'
                  aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                >
                  {showPassword ? <EyeOff className='h-5 w-5' /> : <Eye className='h-5 w-5' />}
                </button>
              </div>

              <Input
                label='تأكيد كلمة المرور'
                type={showPassword ? 'text' : 'password'}
                name='confirmPassword'
                autoComplete='new-password'
                value={formData.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.confirmPassword}
                placeholder='••••••••'
                disabled={loading}
                leftIcon={<Lock className='h-5 w-5 text-slate-400' />}
              />

              <Button type='submit' className='w-full' loading={loading}>
                إنشاء حساب
              </Button>
            </form>

            <p className='mt-6 text-center text-sm text-slate-400'>
              لديك حساب بالفعل؟{' '}
              <Link href='/login' className='text-brand-400 hover:text-brand-300 font-medium'>
                تسجيل الدخول
              </Link>
            </p>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}
