'use client';

import { Code, Server, Database, Globe } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const useCases = [
  {
    icon: Code,
    title: 'استضافة تطبيقات الويب و API',
    description: 'نشر تطبيقات Node.js, Python, Go, PHP، أو .NET مع أداء مستقر وزمن انتقال منخفض للمستخدمين في مصر والشرق الأوسط.',
    tags: ['Docker/K8s', 'PostgreSQL/Redis', 'SSL مجاني', 'CI/CD'],
  },
  {
    icon: Server,
    title: 'خوادم الألعاب والمجتمعات',
    description: 'خوادم مخصصة للألعاب (Minecraft, CS, Valheim, Rust) مع حماية DDoS مدمجة وزمن انتقال منخفض للاعبين في المنطقة.',
    tags: ['DDoS متقدم', 'نسخ احتياطية', 'لوحة تحكم', 'Mods/Plugins'],
  },
  {
    icon: Database,
    title: 'قواعد البيانات والتخزين السحابي',
    description: 'تشغيل PostgreSQL, MySQL, MongoDB, Redis مع أداء NVMe عالي وموثوقية مستوى المؤسسات.',
    tags: ['NVMe SSD', 'نسخ مشفرة', 'توسع مرن', 'مراقبة مباشرة'],
  },
  {
    icon: Globe,
    title: 'مواقع التجارة الإلكترونية',
    description: 'استضافة متاجر WooCommerce, Shopify Headless, Magento مع سرعة تحميل فائقة وأمان PCI DSS.',
    tags: ['SSL مجاني', 'CDN عالمي', 'دفع محلي', 'PCI DSS'],
  },
];

export function UseCases() {
  return (
    <section id='use-cases' className='py-16 lg:py-24 bg-muted/30' aria-labelledby='use-cases-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mb-16'>
          <h2 id='use-cases-title' className='text-3xl sm:text-4xl font-bold text-foreground mb-4'>
            حالات <span className='text-primary'>استخدام</span> مثالية
          </h2>
          <p className='text-lg text-muted-foreground'>
            حلول مصممة لتلبية احتياجات المطورين والشركات في مصر والمنطقة
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {useCases.map((useCase) => (
            <Card key={useCase.title} variant='default' padding='lg' className='hover:border-primary/30 transition-colors'>
              <div className='flex items-start gap-4'>
                <div className='flex-shrink-0 w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center'>
                  <useCase.icon className='h-6 w-6 text-primary' aria-hidden='true' />
                </div>
                <div className='flex-1 min-w-0'>
                  <h3 className='text-lg font-semibold text-foreground'>{useCase.title}</h3>
                  <p className='text-muted-foreground mt-2 leading-relaxed'>{useCase.description}</p>
                  <div className='mt-4 flex flex-wrap gap-2'>
                    {useCase.tags.map((tag) => (
                      <Badge key={tag} variant='outline' size='sm'>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}