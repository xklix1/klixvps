import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'اتصل بنا - KLIX',
  description: 'تواصل مع فريق KLIX للدعم الفني، المبيعات، أو أي استفسارات. نرد خلال ساعات العمل.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}