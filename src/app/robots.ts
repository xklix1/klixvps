import { MetadataRoute } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://klixvps.vercel.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
        disallow: ['/admin', '/dashboard', '/api', '/checkout'],
      },
      {
        userAgent: 'GPTBot',
        allow: ['/'],
        disallow: ['/admin', '/dashboard', '/api', '/checkout'],
      },
      {
        userAgent: 'ChatGPT-User',
        allow: ['/'],
        disallow: ['/admin', '/dashboard', '/api', '/checkout'],
      },
      {
        userAgent: 'Google-Extended',
        allow: ['/'],
        disallow: ['/admin', '/dashboard', '/api', '/checkout'],
      },
      {
        userAgent: 'CCBot',
        disallow: ['/'],
      },
      {
        userAgent: 'anthropic-ai',
        disallow: ['/admin', '/dashboard', '/api', '/checkout'],
      },
      {
        userAgent: 'Claude-Web',
        disallow: ['/admin', '/dashboard', '/api', '/checkout'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}