import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'توثيق API - KLIX',
  description: 'مرجع API الكامل لمنصة KLIX. إدارة السيرفرات، الطلبات، الفوترة، والمزيد عبر REST API.',
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return children;
}