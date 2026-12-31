'use client';
import Link from 'next/link';
import {ArrowLeft,ArrowUpRight} from 'lucide-react';
import {useState} from 'react';
import {products,money} from '@/lib/data';
import ProductGallery from './ProductGallery';
import ClockStudio from './ClockStudio';
import MoonStudio from './MoonStudio';
import styles from './StudioScope.module.css';
import type {AddStudioToBag} from '@/lib/studio-commerce';

export default function StudioScope({initialWork='clock',onAddToBag}:{initialWork?:'clock'|'stone'|'moon';onAddToBag:AddStudioToBag}){
  const [category,setCategory]=useState('all');
  const [work,setWork]=useState(initialWork);
  const works=products.filter(p=>['clock','moon-decor'].includes(p.category)&&(category==='all'||p.category===category));
  return <section className={`section shop-page ${styles.collection}`} aria-label="时钟与摆件 Studio">
    <Link href="/studio" className={styles.back}><ArrowLeft className="text-arrow" size={14} aria-hidden="true" focusable="false"/> 返回 DIY Studio</Link>
    <div className={styles.heading}><div><p className="eyebrow">月序 · DIY Studio</p><h1>时钟与摆件 Studio</h1><p>以晶石点缀时间，用月色装点日常。</p></div><Link href="/shop?category=home-decor" className={`text-link ${styles.browse}`}>探索水晶家居摆件 <ArrowUpRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></Link></div>
    <nav className={styles.workPicker} aria-label="Studio 设计类型"><button aria-label="设计年轮时钟" aria-pressed={work==='clock'} aria-controls="clock-workspace" onClick={()=>setWork('clock')}><img src="/v3/products/clock-wood.webp" alt="" width="54" height="54"/><span>年轮时钟<small>搭配木纹与晶石时刻</small></span></button><button aria-label="设计石间时钟" aria-pressed={work==='stone'} aria-controls="stone-workspace" onClick={()=>setWork('stone')}><img src="/v3/products/clock-stone.webp" alt="" width="54" height="54"/><span>石间时钟<small>以天然石纹承托晶石</small></span></button><button aria-label="设计月映装饰" aria-pressed={work==='moon'} aria-controls="moon-workspace" onClick={()=>setWork('moon')}><img src="/v3/products/moon-decor.webp" alt="" width="54" height="54"/><span>月映装饰<small>选择盘色、尺寸与晶石</small></span></button></nav>
    <div id="clock-workspace" hidden={work!=='clock'}><ClockStudio onAddToBag={onAddToBag}/></div>
    <div id="stone-workspace" hidden={work!=='stone'}><ClockStudio model="stone" onAddToBag={onAddToBag}/></div>
    <div id="moon-workspace" hidden={work!=='moon'}><MoonStudio onAddToBag={onAddToBag}/></div>
    <div className={styles.moreHeading}><p className="eyebrow">更多日常灵感</p><h2>时钟与月相作品</h2><p>看看晶石与时间、月相的更多相遇。</p></div>
    <div className={`category-tabs ${styles.tabs}`} aria-label="Studio 作品类别">{[['all','全部作品'],['clock','时钟'],['moon-decor','摆件']].map(([id,name])=><button key={id} className={category===id?'selected':''} aria-pressed={category===id} onClick={()=>setCategory(id)}>{name}</button>)}</div>
    <div className={`product-grid ${styles.grid}`} aria-label="Studio 作品">{works.map(p=><article className={`product-card ${styles.card}`} key={p.id}>
      <ProductGallery product={p} href={`/product/${p.id}`}/><div className={`product-info ${styles.info}`}><p className="eyebrow">{p.category==='clock'?'时钟':'摆件'} · {p.material}</p><Link href={`/product/${p.id}`}><h2 className={styles.title}>{p.name}</h2></Link><p className={styles.price}>{money(p.price)}</p><p className={styles.description}>{p.description}</p><Link href={`/product/${p.id}`} className={`text-link ${styles.action}`}>查看作品 <ArrowUpRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></Link></div>
    </article>)}</div>
  </section>;
}
