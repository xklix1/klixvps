'use client';

import Link from 'next/link';
import { ChevronLeft, Home, Server, Settings, CreditCard, FileText } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ElementType;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav
      aria-label='مسار التنقل'
      className={`flex flex-wrap items-center gap-2 text-sm ${className}`}
    >
      <ol className='flex items-center gap-2'>
        {items.map((item, index) => (
          <li key={item.label} className='flex items-center gap-2'>
            {index > 0 && (
              <ChevronLeft
                className='h-4 w-4 text-muted-foreground flex-shrink-0'
                aria-hidden='true'
              />
            )}
            {item.href ? (
              <Link
                href={item.href}
                className='flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors'
              >
                {item.icon && <item.icon className='h-3.5 w-3.5' aria-hidden='true' />}
                <span>{item.label}</span>
              </Link>
            ) : (
              <span className='flex items-center gap-1.5 text-foreground font-medium'>
                {item.icon && <item.icon className='h-3.5 w-3.5' aria-hidden='true' />}
                <span>{item.label}</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CheckoutBreadcrumbs({ planName }: { planName: string }) {
  return (
    <Breadcrumbs
      items={[
        { label: 'الرئيسية', href: '/', icon: Home },
        { label: 'الباقات', href: '/#pricing', icon: Server },
        { label: 'الدفع', icon: CreditCard },
      ]}
    />
  );
}

export function DashboardServerBreadcrumbs({ serverName }: { serverName: string }) {
  return (
    <Breadcrumbs
      items={[
        { label: 'الرئيسية', href: '/', icon: Home },
        { label: 'لوحة التحكم', href: '/dashboard', icon: Server },
        { label: serverName, icon: Settings },
      ]}
    />
  );
}

export function OrderBreadcrumbs({ orderId }: { orderId: string }) {
  return (
    <Breadcrumbs
      items={[
        { label: 'الرئيسية', href: '/', icon: Home },
        { label: 'لوحة التحكم', href: '/dashboard', icon: Server },
        { label: 'الطلبات', href: '/dashboard', icon: FileText },
        { label: `طلب ${orderId.slice(0, 8)}`, icon: CreditCard },
      ]}
    />
  );
}