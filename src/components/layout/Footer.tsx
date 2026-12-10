import Link from 'next/link';
import { Server, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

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
      { label: 'وظائف', href: '/careers' },
      { label: 'اتصل بنا', href: '/contact' },
    ],
    legal: [
      { label: 'شروط الخدمة', href: '/terms' },
      { label: 'سياسة الخصوصية', href: '/privacy' },
      { label: 'سياسة الاسترداد', href: '/refund-policy' },
      { label: 'SLA', href: '/sla' },
    ],
    support: [
      { label: 'مركز المساعدة', href: '/help' },
      { label: 'توثيق API', href: '/docs' },
      { label: 'منتدى المجتمع', href: '/community' },
      { label: 'نظام التذاكر', href: '/tickets' },
    ],
  };

  const socialLinks = [
            { icon: Mail, href: 'mailto:support@klix.eg', label: 'البريد الإلكتروني' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Brand & Description */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse" aria-label="KLIX - الصفحة الرئيسية">
              <Server className="h-8 w-8 text-brand-500" aria-hidden="true" />
              <span className="text-xl font-bold text-white">KLIX</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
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
                  className="text-slate-400 hover:text-brand-500 transition-colors"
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
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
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
                        className="text-sm text-slate-400 hover:text-white transition-colors"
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

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-slate-500">
              © {currentYear} KLIX. جميع الحقوق محفوظة.
            </p>
            <p className="text-sm text-slate-500">
              صُنع بـ ❤ في مصر للاستضافة العالمية
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
