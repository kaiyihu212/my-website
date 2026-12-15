import type { Metadata } from 'next';
import StyleComparison from '@/components/StyleComparison';

export const metadata: Metadata = { title: 'DIY Studio · 两种风格', robots: { index: false, follow: true } };

export default function Page() {
  return <StyleComparison />;
}
