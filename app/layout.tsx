import type { Metadata } from 'next';
import './globals.css';
import { brand } from '@/lib/data';
export const metadata: Metadata = { title: {default: `${brand.chineseName} ${brand.name} · ${brand.slogan}`, template: `%s · ${brand.chineseName} ${brand.name}`}, description: '循自然之序，寻内在之衡。月序 LUNAMOON 融合东方自然哲学、当代饰品设计与天然晶石美学，探索五行系列、晶石微景观和 DIY Studio。', icons:{icon:'/favicon.svg'} };
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="zh-CN"><body>{children}</body></html>}
