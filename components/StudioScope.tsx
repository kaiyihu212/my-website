'use client';
import Link from 'next/link';
import {useState} from 'react';
import {products} from '@/lib/data';
import ProductGallery from './ProductGallery';

export default function StudioScope(){
  const [category,setCategory]=useState('all');
  const works=products.filter(p=>['clock','moon-decor'].includes(p.category)&&(category==='all'||p.category===category));
  return <section className="section shop-page" aria-label="时钟与摆件 Studio">
    <div className="page-heading"><p className="eyebrow">月序 · DIY Studio</p><h1>时钟与摆件 Studio</h1><p>以晶石点缀时间，以月相装点日常。</p></div>
    <div className="category-tabs" aria-label="Studio 作品类别">{[['all','全部作品'],['clock','时钟'],['moon-decor','摆件']].map(([id,name])=><button key={id} className={category===id?'selected':''} aria-pressed={category===id} onClick={()=>setCategory(id)}>{name}</button>)}</div>
    <div className="product-grid" aria-label="Studio 作品">{works.map(p=><article className="product-card" key={p.id}>
      <ProductGallery product={p} href={`/product/${p.id}`}/><div className="product-info"><p className="eyebrow">{p.category==='clock'?'时钟':'摆件'} · {p.material}</p><Link href={`/product/${p.id}`}><h2>{p.name}</h2></Link><p>{p.description}</p><Link href={`/product/${p.id}`} className="text-link">查看作品 ↗</Link></div>
    </article>)}</div>
  </section>;
}
