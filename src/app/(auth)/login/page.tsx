'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { createBrowserClient } from '@supabase/ssr';
import { Eye, EyeOff, Mail, Lock, Server } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useToast } from '@/components/ui/Toast';
import { loginSchema, type LoginInput } from '@/lib/validations';
import { validateSchema } from '@/lib/validations';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/dashboard';
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = (name: keyof LoginInput, value: string) => {
    const fieldSchema = name === 'email' ? loginSchema.shape.email : loginSchema.shape.password;
    const result = fieldSchema.safeParse(value);
    setErrors((prev) => {
      const next = { ...prev };
      if (result.success) {
        delete next[name];
      } else {
        next[name] = result.error.issues[0]?.message ?? 'قيمة غير صالحة';
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateSchema(loginSchema, { email, password });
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

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          setErrors((prev) => ({ ...prev, email: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }));
        } else if (error.message.includes('Email not confirmed')) {
          toast({
            type: 'warning',
            title: 'البريد الإلكتروني غير مؤكد',
            message: 'يرجى التحقق من بريدك الإلكتروني لتأكيد الحساب.',
          });
        } else {
          toast({
            type: 'error',
            title: 'فشل تسجيل الدخول',
            message: error.message,
          });
        }
        setLoading(false);
        return;
      }

      toast({
        type: 'success',
        title: 'تم تسجيل الدخول',
        message: 'مرحباً بك مجدداً.',
      });

      router.push(redirect);
      router.refresh();
    } catch (err) {
      console.error('Login error:', err);
      toast({
        type: 'error',
        title: 'حدث خطأ غير متوقع',
        message: 'حدث خطأ أثناء تسجيل الدخول. يرجى المحاولة مرة أخرى.',
      });
      setLoading(false);
    }
  };

  return (
    <main className='pt-16 min-h-screen flex items-center justify-center py-12 px-4'>
      <div className='w-full max-w-md'>
        <div className='text-center mb-8'>
          <Link href='/' className='inline-flex items-center gap-3 mb-6'>
            <Server className='h-10 w-10 text-brand-500' />
            <span className='text-2xl font-bold text-white'>KLIX</span>
          </Link>
          <h1 className='text-2xl font-bold text-white mb-2'>تسجيل الدخول</h1>
          <p className='text-slate-400'>أدخل بياناتك للوصول إلى لوحة التحكم</p>
        </div>

        <Card className='p-6' padding='none'>
          <form onSubmit={handleSubmit} className='space-y-5' noValidate>
            <Input
              label='البريد الإلكتروني'
              type='email'
              autoComplete='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={(e) => validateField('email', e.target.value)}
              error={errors.email}
              placeholder='you@example.com'
              disabled={loading}
              leftIcon={<Mail className='h-5 w-5 text-slate-400' />}
            />

            <div className='relative'>
              <Input
                label='كلمة المرور'
                type={showPassword ? 'text' : 'password'}
                autoComplete='current-password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={(e) => validateField('password', e.target.value)}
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

            <Button type='submit' className='w-full' loading={loading}>
              تسجيل الدخول
            </Button>
          </form>

          <p className='mt-6 text-center text-sm text-slate-400'>
            ليس لديك حساب؟{' '}
            <Link href='/register' className='text-brand-400 hover:text-brand-300 font-medium'>
              إنشاء حساب
            </Link>
          </p>
        </Card>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<main className='pt-16 min-h-screen flex items-center justify-center'><p className='text-slate-400'>جاري التحميل...</p></main>}>
        <LoginForm />
      </Suspense>
      <Footer />
    </>
  );
}
