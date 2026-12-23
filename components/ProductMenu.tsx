'use client';

import Link from 'next/link';
import {useState} from 'react';
import {ChevronRight} from 'lucide-react';
import styles from './ProductMenu.module.css';

export default function ProductMenu({mobile=false,onNavigate}:{mobile?:boolean;onNavigate:(href:string)=>void}) {
  const [expanded,setExpanded]=useState(false);
  const link=(href:string,label:string)=><Link href={href} onClick={()=>{setExpanded(false);onNavigate(href);}}>{label}</Link>;
  return <div className={`${mobile?'mobile-sub':'nav-sub'} ${styles.menu} ${mobile?styles.mobile:''}`} aria-label="商品目录">
    {link('/shop','全部商品')}
    {link('/shop?category=jewelry','水晶首饰')}
    {link('/studio','DIY Studio')}
    <details className={styles.branch} open={expanded}
      onMouseEnter={()=>{if(!mobile)setExpanded(true);}}
      onMouseLeave={()=>{if(!mobile)setExpanded(false);}}
      onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();setExpanded(false);event.currentTarget.querySelector('summary')?.focus();}}}>
      <summary onClick={event=>{event.preventDefault();setExpanded(!expanded);}}>水晶摆件<ChevronRight size={14} aria-hidden="true"/></summary>
      <div className={styles.children}>
        {link('/gardens','晶石盆栽')}
        {link('/shop?category=sphere','水晶球')}
        {link('/shop?category=home-decor','水晶家居摆件')}
      </div>
    </details>
  </div>;
}
