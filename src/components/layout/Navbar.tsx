'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Server, LayoutDashboard, LogOut, User, Sun, Moon, ChevronLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState<{ email: string; full_name: string | null } | null>(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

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
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUser({
          email: user.email ?? '',
          full_name: (user.user_metadata?.full_name as string | undefined) ?? null,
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

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme ?? (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const handleSignOut = async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setUserMenuOpen(false);
    router.push('/');
    router.refresh();
  };

  const navLinks = [
    { href: '/#pricing', label: 'باقات VPS' },
    { href: '/#features', label: 'مقارنة المواصفات' },
    { href: '/#infrastructure', label: 'الأنظمة والمراكز' },
    { href: '/faq', label: 'الأسئلة الشائعة' },
  ];

  return (
    <>
      {/* Top Announcement Bar - Normal block element, not sticky */}
      <div className="announcement-bar border-b border-navy-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-10 text-sm font-medium">
            <span className="flex items-center gap-2 hidden sm:inline-flex">
              <Server className="h-4 w-4" aria-hidden="true" />
              بنية KLIX السحابية الأوروبية | دفع محلي فوري عبر InstaPay وفودافون كاش — بدون بطاقات دولية
            </span>
            <span className="flex items-center gap-2 sm:hidden">
              <Server className="h-4 w-4" aria-hidden="true" />
              بنية KLIX الأوروبية • دفع عبر InstaPay وفودافون كاش
            </span>
            <Link
              href="#pricing"
              className="flex items-center gap-1 text-primary hover:underline font-semibold transition-colors hidden sm:inline-flex"
            >
              استعرض الباقات
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar - Sticky top-0, snaps to viewport top when scrolling past announcement bar */}
      <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-border transition-colors duration-150">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="التنقل الرئيسي">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-3" aria-label="KLIX - الصفحة الرئيسية">
                <Server className="h-8 w-8 text-primary" aria-hidden="true" />
                <span className="text-xl font-bold text-foreground">KLIX</span>
              </Link>
            </div>

            <div className="hidden md:flex md:items-center md:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex md:items-center md:gap-4">
              {!loading && user ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                    aria-haspopup="menu"
                    aria-expanded={userMenuOpen}
                  >
                    <User className="h-4 w-4" />
                    <span className="max-w-[180px] truncate">{user.full_name || user.email}</span>
                  </button>
                  {userMenuOpen && (
                    <div className="absolute left-0 mt-2 w-48 rounded-md border border-border bg-popover p-1 shadow-xl" role="menu">
                      <Link href="/dashboard" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground" onClick={() => setUserMenuOpen(false)}>
                        <LayoutDashboard className="h-4 w-4" />
                        لوحة التحكم
                      </Link>
                      <button type="button" onClick={handleSignOut} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-accent">
                        <LogOut className="h-4 w-4" />
                        تسجيل الخروج
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/register" className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                  ابدأ الآن
                </Link>
              )}

              <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:inline-block">
                تسجيل الدخول
              </Link>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                aria-label={theme === 'dark' ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن'}
              >
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>
            </div>

            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-border py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {!loading && user ? (
                <>
                  <Link href="/dashboard" className="block rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>لوحة التحكم</Link>
                  <button type="button" onClick={handleSignOut} className="block w-full text-right rounded-md px-3 py-2 text-destructive hover:bg-accent">تسجيل الخروج</button>
                </>
              ) : (
                <>
                  <Link href="/login" className="block rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>تسجيل الدخول</Link>
                  <Link href="/register" className="block rounded-md bg-primary px-3 py-2 text-primary-foreground hover:bg-primary/90" onClick={() => setMobileMenuOpen(false)}>ابدأ الآن</Link>
                </>
              )}
            </div>
          )}
        </nav>
      </header>
    </>
  );
}