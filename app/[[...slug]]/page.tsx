import { notFound } from 'next/navigation';
import Store from '@/components/Store';
import { products, articles } from '@/lib/data';
const titles:Record<string,string>={'':'循自然之序，寻内在之衡','gardens':'晶石盆景 · 五行、玉岚与釉华','shop':'水晶商店','intentions':'寻找专属心意','chakras':'七脉轮探索','bazi':'八字与水晶','journal':'月序手记','story':'品牌故事','responsibility':'我们的责任','bag':'购物袋','checkout':'确认选购清单','faq':'常见问题','wuxing':'五行系列','wuxing/mu':'木 · 生长','wuxing/huo':'火 · 热忱','wuxing/tu':'土 · 安定','wuxing/jin':'金 · 澄澈','wuxing/shui':'水 · 流动','studio/garden':'DIY Studio · 时钟与摆件','studio':'DIY Studio · 设计属于你的日常','studio/clock':'年轮 DIY · 木纹与晶石时钟','studio/stone':'石间 DIY · 晶石桌面时钟','studio/moon':'月映 DIY · 盘色、尺寸与晶石','inspiration':'东方灵感','inspiration/yinyang':'阴阳灵感','inspiration/moon':'月相灵感'};
export async function generateMetadata({params}:{params:Promise<{slug?:string[]}>}) {const {slug=[]}=await params; return {title:slug[0]==='product'?products.find(p=>p.id===slug[1])?.name:slug[0]==='journal'&&slug[1]?articles.find(a=>a.id===slug[1])?.title:titles[slug.join('/')]};}
export default async function Page({params}:{params:Promise<{slug?:string[]}>}) {const {slug=[]}=await params;const path=slug.join('/');if(!(path in titles)&&!(slug.length===2&&slug[0]==='product'&&products.some(p=>p.id===slug[1]))&&!(slug.length===2&&slug[0]==='journal'&&articles.some(a=>a.id===slug[1]))) notFound();return <Store path={path}/>;}
export function generateStaticParams() {return [...Object.keys(titles).map(key=>({slug:key?key.split('/'):[]})),...products.map(p=>({slug:['product',p.id]})),...articles.map(a=>({slug:['journal',a.id]}))];}

export const dynamicParams = false;
