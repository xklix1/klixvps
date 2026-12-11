import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  variable: '--font-ibm-plex-arabic',
  display: 'swap',
  preload: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://klixvps.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'KLIX | استضافة سحابية وسيرفرات VPS أوروبية في مصر',
    template: '%s | KLIX',
  },
  description: 'خوادم VPS أوروبية فورية مع دفع محلي بالجنيه المصري (InstaPay، Vodafone Cash). حركة مرور غير محدودة، نسخ احتياطية يومية، حماية Anti-DDoS.',
  keywords: ['VPS مصر', 'استضافة سحابية', 'InstaPay', 'Vodafone Cash', 'خوادم افتراضية', 'KLIX', 'سيرفرات VPS أوروبا', 'استضافة مصر'],
  authors: [{ name: 'KLIX' }],
  creator: 'KLIX',
  publisher: 'KLIX',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    url: siteUrl,
    siteName: 'KLIX',
    title: 'KLIX | استضافة سحابية وسيرفرات VPS أوروبية في مصر',
    description: 'خوادم VPS أوروبية فورية مع دفع محلي بالجنيه المصري (InstaPay، Vodafone Cash). حركة مرور غير محدودة، نسخ احتياطية يومية، حماية Anti-DDoS.',
    images: [
      {
        url: '/og-image',
        width: 1200,
        height: 630,
        alt: 'KLIX Cloud VPS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KLIX | استضافة سحابية وسيرفرات VPS أوروبية في مصر',
    description: 'خوادم VPS أوروبية فورية مع دفع محلي بالجنيه المصري.',
    images: ['/og-image'],
  },
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='ar' dir='rtl' className={ibmPlexSansArabic.variable + ' dark'}>
      <head>
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />
        <link rel='icon' href='/icon.svg' type='image/svg+xml' />
        <link rel='apple-touch-icon' href='/apple-touch-icon.png' />
        <link rel='manifest' href='/manifest.json' />
      </head>
      <body className={ibmPlexSansArabic.className + ' antialiased bg-slate-950 text-slate-100 min-h-screen'}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}