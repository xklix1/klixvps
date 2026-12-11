import { Metadata } from 'next';

interface LayoutProps {
  params: Promise<{ planId: string }>;
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const resolvedParams = await params;
  const planId = resolvedParams.planId;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://klixvps.vercel.app';

  return {
    title: 'إتمام الدفع',
    description: 'أكمل طلبك واحصل على سيرفر VPS أوروبي فوري. دفع محلي عبر InstaPay و Vodafone Cash.',
    robots: { index: false, follow: false },
    alternates: {
      canonical: `/checkout/${planId}`,
    },
    openGraph: {
      title: 'إتمام الطلب - KLIX',
      description: 'أكمل طلبك واحصل على سيرفر VPS أوروبي فوري.',
      url: `${siteUrl}/checkout/${planId}`,
    },
  };
}

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}