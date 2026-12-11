import { Metadata } from 'next';
import { createServerClient } from '@/lib/supabase';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { UseCases } from '@/components/landing/UseCases';
import { Infrastructure } from '@/components/landing/Infrastructure';
import { FAQ } from '@/components/landing/FAQ';
import { CTA } from '@/components/landing/CTA';
import { Pricing } from '@/components/landing/Pricing';
import type { Plan } from '@/types/database';
import { logger } from '@/lib/logger';

export const metadata: Metadata = {
  title: 'استضافة سحابية فائقة السرعة في مصر',
  description: 'خوادم VPS أوروبية فورية مع دفع محلي بالجنيه المصري (InstaPay، Vodafone Cash). حركة مرور غير محدودة، نسخ احتياطية يومية، حماية Anti-DDoS.',
};

async function getPlans(): Promise<Plan[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('plans')
    .select('*')
    .eq('is_active', true)
    .order('price_egp', { ascending: true });

  if (error) {
    logger.error('Failed to fetch plans', { error });
    return [];
  }
  return data ?? [];
}

function generateJsonLd(plans: Plan[]) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://klixvps.vercel.app';

  const organization = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    name: 'KLIX',
    alternateName: 'KLIX Cloud VPS',
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    description: 'European cloud VPS hosting platform for Egypt with local payment methods (InstaPay, Vodafone Cash). High-performance VPS hosted in OVHcloud EU data centers.',
    telephone: '+20-2-XXXX-XXXX',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'EG',
      addressLocality: 'Cairo',
      addressRegion: 'Cairo Governorate',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Egypt',
    },
    currenciesAccepted: 'EGP',
    paymentAccepted: 'InstaPay, Vodafone Cash',
    priceRange: 'EGP 499 - EGP 2100',
    foundingDate: '2025',
    knowsLanguage: ['Arabic', 'English'],
    sameAs: [
      'https://twitter.com/klix_eg',
      'https://linkedin.com/company/klix-cloud',
    ],
  };

  const productOffers = plans.map((plan) => ({
    '@type': 'Offer',
    name: plan.name,
    description: `${plan.vcpu} vCPU, ${plan.ram_gb} GB RAM, ${plan.storage_gb} GB NVMe, ${plan.bandwidth}`,
    url: `${siteUrl}/checkout/${plan.id}`,
    priceCurrency: 'EGP',
    price: plan.price_egp,
    availability: 'https://schema.org/InStock',
    seller: {
      '@type': 'Organization',
      name: 'KLIX',
    },
    category: 'Cloud VPS Hosting',
    operatingSystem: 'Linux, Windows',
    processorType: `${plan.vcpu} vCPU`,
    memory: `${plan.ram_gb} GB`,
    storage: `${plan.storage_gb} GB NVMe`,
  }));

  const faqItems = [
    {
      '@type': 'Question',
      name: 'ما طرق الدفع المتاحة؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'نقبل الدفع عبر InstaPay و Vodafone Cash بالجنيه المصري. لا حاجة لبطاقات ائتمان دولية أو تحويلات بنكية معقدة.',
      },
    },
    {
      '@type': 'Question',
      name: 'كم يستغرق تفعيل السيرفر بعد الدفع؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'بعد موافقة الإدارة على الطلب (خلال دقائق إلى ساعات العمل)، يتم تفعيل السيرفر تلقائياً خلال 5-15 دقيقة.',
      },
    },
    {
      '@type': 'Question',
      name: 'هل يمكنني ترقية الباقة لاحقاً؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'نعم، يمكنك ترقية الباقة في أي وقت من لوحة التحكم. سيتم احتساب الفرق تناسبياً وتنفيذه فوراً.',
      },
    },
    {
      '@type': 'Question',
      name: 'ماذا لو احتجت مساعدة تقنية؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'فريق الدعم متاح 24/7 باللغة العربية عبر نظام التذاكر. وقت الاستجابة المتوسط أقل من 30 دقيقة.',
      },
    },
    {
      '@type': 'Question',
      name: 'هل توجد فترة تجريبية مجانية؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'لا توجد فترة تجريبية، لكن يمكنك إلغاء الخدمة خلال 48 ساعة لاسترداد المبلغ الكامل (حسب سياسة الاسترداد).',
      },
    },
    {
      '@type': 'Question',
      name: 'أين تقع مراكز البيانات؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'جميع السيرفرات في مراكز بيانات OVHcloud في أوروبا (فرنسا، ألمانيا، بريطانيا) مع زمن انتقال منخفض للشرق الأوسط.',
      },
    },
  ];

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems,
  };

  const productCatalog = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'KLIX VPS Plans',
    description: 'European VPS hosting plans available in Egypt with local payment methods',
    numberOfItems: plans.length,
    itemListElement: plans.map((plan, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': ['Product', 'Service'],
        name: plan.name,
        description: `${plan.vcpu} vCPU, ${plan.ram_gb} GB RAM, ${plan.storage_gb} GB NVMe SSD, ${plan.bandwidth} bandwidth`,
        url: `${siteUrl}/checkout/${plan.id}`,
        brand: { '@type': 'Brand', name: 'KLIX' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'EGP',
          price: plan.price_egp,
          availability: 'https://schema.org/InStock',
          seller: { '@type': 'Organization', name: 'KLIX' },
        },
      },
    })),
  };

  return [organization, productCatalog, faqPage];
}

export default async function HomePage() {
  const plans = await getPlans();
  const jsonLd = generateJsonLd(plans);

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd[0]) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd[1]) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd[2]) }}
      />
      <Navbar />
      <main className='pt-16 min-h-screen'>
        <Hero />
        <Features />
        <UseCases />
        <Infrastructure />
        <Pricing initialPlans={plans} />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}