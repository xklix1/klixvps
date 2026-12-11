import { Metadata } from 'next';
import { createServerClient } from '@/lib/supabase';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero, Features, OSTemplates, Testimonials, FAQ, CTA } from '@/components/landing/Hero';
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

export default async function HomePage() {
  const plans = await getPlans();

  return (
    <>
      <Navbar />
      <main className='pt-16 min-h-screen'>
        <Hero />
        <Features />
        <OSTemplates />
        <Testimonials />
        <Pricing initialPlans={plans} />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
