import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {products,money} from '@/lib/data';
import {gardenSeries} from '@/lib/garden-series';
import ProductGallery from './ProductGallery';

export function GardenSeriesLinks(){return <nav className="garden-series-links" aria-label="盆景系列">{gardenSeries.map(s=><Link key={s.id} href={`/gardens#${s.id}`}>{s.name}<small>{s.count}款</small></Link>)}</nav>;}

export function GardenSeriesShowcase(){return <section className="section garden-showcase" aria-label="盆景三个系列"><div className="section-heading"><div><p className="eyebrow">月序 · 晶石盆景</p><h2>一器一景，自有意境。</h2><p>五行、玉岚、釉华，三种器物语言，十一款自然小景。</p></div><Link className="text-link" href="/gardens">探索三个系列 <ArrowUpRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></Link></div><div className="garden-overview-grid">{gardenSeries.map(s=>{const p=products.find(p=>p.id===s.representative)!;return <article key={s.id}><ProductGallery product={p} href={`/gardens#${s.id}`}/><h3><Link href={`/gardens#${s.id}`}>{s.name} <small>{s.count}款</small></Link></h3><p>{s.description}</p></article>;})}</div></section>;}

export default function GardenCollections(){return <div className="section garden-collections"><div className="page-heading"><p className="eyebrow">月序 · 器物与晶石</p><h1>晶石盆景</h1><p>以器物承接自然，把喜欢的色彩与形态安放身边。</p></div><GardenSeriesLinks/>{gardenSeries.map(s=><section key={s.id} id={s.id} className="garden-collection" aria-label={s.name}><div className="section-heading"><div><p className="eyebrow">{s.count}款作品</p><h2>{s.name}</h2><p>{s.description}</p></div></div><div className="product-grid">{products.filter(p=>p.gardenSeries===s.id).map(p=><article className="product-card" key={p.id}><ProductGallery product={p} href={`/product/${p.id}`} tag={s.name}/><div className="product-info"><p className="eyebrow">{p.material}</p><Link href={`/product/${p.id}`}><h3>{p.name}</h3></Link><span>{money(p.price)}</span></div></article>)}</div></section>)}</div>;}
