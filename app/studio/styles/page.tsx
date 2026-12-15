import type { Metadata } from 'next';
import Store from '@/components/Store';

export const metadata: Metadata = { title: 'DIY Studio · 时钟与摆件', robots: { index: false, follow: true } };

export default function Page() { return <Store path="studio"/>; }
