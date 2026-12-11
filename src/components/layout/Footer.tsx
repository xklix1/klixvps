import Link from 'next/link';
import { Server, Mail, GitFork, X } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@klix.eg';
  const supportContact = process.env.NEXT_PUBLIC_SUPPORT_CONTACT || 'الدعم عبر لوحة التحكم';

  const footerLinks = {
    product: [
      { label: 'الباقات', href: '/#pricing' },
      { label: 'المميزات', href: '/#features' },
      { label: 'الأسئلة الشائعة', href: '/faq' },
      { label: 'حالة الخدمة', href: '/status' },
    ],
    company: [
      { label: 'من نحن', href: '/about' },
      { label: 'مدونة', href: '/blog' },
      { label: 'اتصل بنا', href: '/contact' },
    ],
    legal: [
      { label: 'شروط الخدمة', href: '/terms' },
      { label: 'سياسة الخصوصية', href: '/privacy' },
      { label: 'سياسة الاسترداد', href: '/refund' },
      { label: 'سياسة الكوكيز', href: '/cookies' },
      { label: 'SLA', href: '/sla' },
      { label: 'سياسة الاستخدام المقبول', href: '/terms#5-سياسة-الاستخدام-المقبول-aup' },
    ],
    support: [
      { label: 'مركز المساعدة', href: '/help' },
      { label: 'نظام التذاكر', href: '/tickets' },
      { label: 'توثيق API', href: '/docs' },
    ],
  };

  const socialLinks = [
    { icon: Mail, href: `mailto:${supportEmail}`, label: 'البريد الإلكتروني' },
    { icon: GitFork, href: 'https://github.com/klix', label: 'GitHub' },
    { icon: X, href: 'https://x.com/klix_eg', label: 'X (Twitter)' },
  ];

  return (
    <footer className="bg-card border-t border-border" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Brand & Description */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse" aria-label="KLIX - الصفحة الرئيسية">
              <Server className="h-8 w-8 text-primary" aria-hidden="true" />
              <span className="text-xl font-bold text-foreground">KLIX</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              استضافة سحابية فائقة السرعة في مصر. خوادم VPS أوروبية مع دفع محلي بالجنيه المصري،
              حركة مرور غير محدودة، وحماية Anti-DDoS من مستوى المؤسسات.
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="mt-10 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            {Object.entries(footerLinks).map(([category, links]) => (
              <nav key={category} aria-label={category}>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                  {category === 'product' && 'المنتج'}
                  {category === 'company' && 'الشركة'}
                  {category === 'legal' && 'القانونية'}
                  {category === 'support' && 'الدعم'}
                </h3>
                <ul className="space-y-3" role="list">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Contact Bar */}
        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Mail className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
              <span>للدعم الفني: <a href={`mailto:${supportEmail}`} className="text-primary hover:underline">{supportEmail}</a></span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {currentYear} KLIX. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}