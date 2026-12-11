import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'نظام التذاكر - KLIX',
  description: 'إدارة تذاكر الدعم الفني - أنشئ تذاكر جديدة، تتبع حالة التذاكر الحالية، وتواصل مع فريق الدعم.',
};

export default function TicketsLayout({ children }: { children: React.ReactNode }) {
  return children;
}