import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'مركز المساعدة - KLIX',
  description: 'مركز مساعدة KLIX - ابحث عن إجابات لأسئلتك، تصفح الأدلة، أو تواصل مع الدعم الفني.',
};

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return children;
}