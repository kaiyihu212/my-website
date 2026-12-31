'use client';
import Link from 'next/link';
import {useState} from 'react';
import {ArrowRight,ShoppingBag} from 'lucide-react';
import {money} from '@/lib/data';
import {customizationPrice,type AddStudioToBag,type StudioCustomization} from '@/lib/studio-commerce';
import styles from './StudioPurchase.module.css';

export default function StudioPurchase({customization,onAdd,ready}:{customization:StudioCustomization;onAdd:AddStudioToBag;ready:boolean}){
  const [feedback,setFeedback]=useState<{key:string;message:string}|null>(null);
  const title=customization.kind==='clock'?(customization.design.model==='stone'?'石间':'年轮'):'月映',key=JSON.stringify(customization);
  return <section className={styles.purchase} aria-label={`${title}定制选购`}>
    <div className={styles.price}><span>这份专属搭配</span><strong aria-label={`${title}定制价格`}>{money(customizationPrice(customization))}</strong></div>
    <p>含所选{customization.kind==='clock'?(customization.design.model==='stone'?'石纹表盘、木底座、晶石与指针':'底板、晶石与指针'):'盘色、晶石与木托'}，选色不另加价。</p>
    <button disabled={!ready} onClick={()=>{const result=onAdd(customization);setFeedback({key,message:result.message});}}><ShoppingBag size={17}/>加入购物袋</button>
    <Link href="/bag">查看购物袋 <ArrowRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></Link>
    <p className={styles.feedback} role="status" aria-label={`${title}选购状态`}>{feedback?.key===key?feedback.message:''}</p>
  </section>;
}
