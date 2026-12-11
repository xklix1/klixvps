import Link from 'next/link';
import { Server, Mail, GitFork, X, CreditCard, Smartphone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
  const hasSupportEmail = !!supportEmail;

  const footerLinks = {
    quick: [
      { label: 'باقات VPS', href: '/#pricing' },
      { label: 'مقارنة المواصفات', href: '/#features' },
      { label: 'الأنظمة والمراكز', href: '/#infrastructure' },
      { label: 'الأسئلة الشائعة', href: '/faq' },
    ],
    legal: [
      { label: 'شروط الخدمة', href: '/terms' },
      { label: 'سياسة الخصوصية', href: '/privacy' },
      { label: 'سياسة الاسترداد', href: '/refund' },
      { label: 'سياسة الكوكيز', href: '/cookies' },
    ],
  };

  const paymentMethods = [
    { icon: CreditCard, label: 'InstaPay', color: 'text-purple-400' },
    { icon: Smartphone, label: 'فودافون كاش', color: 'text-red-400' },
  ];

  return (
    <footer className="bg-navy text-navy-foreground border-t border-navy-border" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-4 xl:gap-10">
          {/* Brand Column */}
          <div className="space-y-6 xl:col-span-1">
            <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse" aria-label="KLIX - الصفحة الرئيسية">
              <Server className="h-8 w-8 text-primary" aria-hidden="true" />
              <span className="text-xl font-bold text-navy-foreground">KLIX</span>
            </Link>
            <p className="text-navy-foreground/60 text-sm leading-relaxed max-w-xs">
              استضافة سحابية فائقة السرعة في مصر. خوادم VPS أوروبية مع دفع محلي بالجنيه المصري،
              حركة مرور غير محدودة، وحماية Anti-DDoS من مستوى المؤسسات.
            </p>
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((method) => (
                <span
                  key={method.label}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-navy-border/50 text-sm font-medium ${method.color}`}
                >
                  <method.icon className="h-4 w-4" aria-hidden="true" />
                  {method.label}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="روابط سريعة">
            <h3 className="text-sm font-semibold text-navy-foreground uppercase tracking-wider mb-4">
              روابط سريعة
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.quick.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-foreground/60 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="السياسات القانونية">
            <h3 className="text-sm font-semibold text-navy-foreground uppercase tracking-wider mb-4">
              السياسات القانونية
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-foreground/60 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support & Contact */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-navy-foreground uppercase tracking-wider mb-4">
                الدعم الفني
              </h3>
              <ul className="space-y-3" role="list">
                <li>
                  <Link
                    href="/login"
                    className="text-sm text-navy-foreground/60 hover:text-primary transition-colors"
                  >
                    تسجيل الدخول
                  </Link>
                </li>
                <li>
                  <Link
                    href="/register"
                    className="text-sm text-navy-foreground/60 hover:text-primary transition-colors"
                  >
                    إنشاء حساب
                  </Link>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-navy-border">
              <h3 className="text-sm font-semibold text-navy-foreground uppercase tracking-wider mb-3">
                تواصل معنا
              </h3>
              {hasSupportEmail ? (
                <div className="flex items-center gap-3 text-sm text-navy-foreground/70">
                  <Mail className="h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <a href={`mailto:${supportEmail}`} className="text-primary hover:underline">
                    {supportEmail}
                  </a>
                </div>
              ) : (
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  الدعم الفني عبر لوحة التحكم
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-navy-border pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-navy-foreground/50">
              © {currentYear} KLIX. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-4 text-sm text-navy-foreground/50">
              <span>مصنوع في مصر للاستضافة العالمية</span>
              <div className="flex space-x-4 rtl:space-x-reverse">
                <a href="https://github.com/klix" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="GitHub">
                  <GitFork className="h-5 w-5" aria-hidden="true" />
                </a>
                <a href="https://x.com/klix_eg" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="X">
                  <X className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}