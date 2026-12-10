'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Server, LayoutDashboard, LogOut, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createBrowserClient } from '@supabase/ssr';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState<{ email: string; full_name: string | null } | null>(null);
  const [loading, setLoading] = useState(true);

  const getSupabase = () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return null;
    return createBrowserClient(url, key);
  };

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser({
          email: session.user.email ?? '',
          full_name: (session.user.user_metadata?.full_name as string | undefined) ?? null,
        });
      }
      setLoading(false);
    };

    void init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          email: session.user.email ?? '',
          full_name: (session.user.user_metadata?.full_name as string | undefined) ?? null,
        });
      } else {
        setUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setUserMenuOpen(false);
    router.push('/');
    router.refresh();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="التنقل الرئيسي">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3" aria-label="KLIX - الصفحة الرئيسية">
              <Server className="h-8 w-8 text-brand-500" aria-hidden="true" />
              <span className="text-xl font-bold text-white">KLIX</span>
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:gap-8">
            <Link href="/#features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">المميزات</Link>
            <Link href="/#pricing" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">الباقات</Link>
            {!loading && !user && (
              <Link href="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">تسجيل الدخول</Link>
            )}
          </div>

          <div className="hidden md:flex md:items-center md:gap-4">
            {!loading && user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
                  aria-haspopup="menu"
                  aria-expanded={userMenuOpen}
                >
                  <User className="h-4 w-4" />
                  <span className="max-w-[180px] truncate">{user.full_name || user.email}</span>
                </button>
                {userMenuOpen && (
                  <div className="absolute left-0 mt-2 w-48 rounded-lg border border-slate-800 bg-slate-900 p-1 shadow-xl" role="menu">
                    <Link href="/dashboard" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-800" onClick={() => setUserMenuOpen(false)}>
                      <LayoutDashboard className="h-4 w-4" />
                      لوحة التحكم
                    </Link>
                    <button type="button" onClick={handleSignOut} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-300 hover:bg-slate-800">
                      <LogOut className="h-4 w-4" />
                      تسجيل الخروج
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/register" className="inline-flex items-center rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 transition-colors">
                ابدأ الآن
              </Link>
            )}
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-slate-800"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 py-4 space-y-2">
            <Link href="/#features" className="block rounded-lg px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white" onClick={() => setMobileMenuOpen(false)}>المميزات</Link>
            <Link href="/#pricing" className="block rounded-lg px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white" onClick={() => setMobileMenuOpen(false)}>الباقات</Link>
            {!loading && user ? (
              <>
                <Link href="/dashboard" className="block rounded-lg px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white" onClick={() => setMobileMenuOpen(false)}>لوحة التحكم</Link>
                <button type="button" onClick={handleSignOut} className="block w-full text-right rounded-lg px-3 py-2 text-red-300 hover:bg-slate-800">تسجيل الخروج</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block rounded-lg px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white" onClick={() => setMobileMenuOpen(false)}>تسجيل الدخول</Link>
                <Link href="/register" className="block rounded-lg bg-brand-500 px-3 py-2 text-white hover:bg-brand-600" onClick={() => setMobileMenuOpen(false)}>ابدأ الآن</Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
