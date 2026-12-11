import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'منتدى المجتمع - KLIX',
  description: 'مجتمع مطوري KLIX - اسأل، شارك، وتعلّم. تواصل مع مطورين آخرين يستخدمون VPS الأوروبية في مصر.',
};

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return children;
}