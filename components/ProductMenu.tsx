'use client';

import Link from 'next/link';
import {useId,useState} from 'react';
import {ChevronRight} from 'lucide-react';
import styles from './ProductMenu.module.css';

export default function ProductMenu({mobile=false,onNavigate}:{mobile?:boolean;onNavigate:(href:string)=>void}) {
  const [expanded,setExpanded]=useState(false);
  const childrenId=useId();
  const link=(href:string,label:string)=><Link href={href} onClick={()=>{setExpanded(false);onNavigate(href);}}>{label}</Link>;
  return <div className={`${mobile?'mobile-sub':'nav-sub'} ${styles.menu} ${mobile?styles.mobile:''}`} aria-label="商品目录">
    {link('/shop','全部商品')}
    {link('/shop?category=jewelry','水晶首饰')}
    {link('/studio','DIY Studio')}
    <div className={styles.branch}
      onMouseEnter={()=>{if(!mobile)setExpanded(true);}}
      onMouseLeave={()=>{if(!mobile)setExpanded(false);}}
      onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setExpanded(false);}}
      onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();setExpanded(false);event.currentTarget.querySelector('button')?.focus();}}}>
      <div className={styles.branchRow}>
        {link('/shop?category=decor','水晶摆件')}
        <button className={styles.toggle} type="button" aria-label={expanded?'收起水晶摆件分类':'展开水晶摆件分类'} aria-expanded={expanded} aria-controls={childrenId} onClick={()=>setExpanded(!expanded)}><ChevronRight size={14} aria-hidden="true"/></button>
      </div>
      <div className={styles.children} id={childrenId} role="group" aria-label="水晶摆件分类" hidden={!expanded}>
        {link('/gardens','晶石盆栽')}
        {link('/shop?category=sphere','水晶球')}
        {link('/shop?category=home-decor','水晶家居摆件')}
      </div>
    </div>
  </div>;
}
