'use client';

import Link from 'next/link';
import {useId,useState} from 'react';
import {ArrowLeftRight,ArrowUpRight} from 'lucide-react';
import type {Product} from '@/lib/data';
import ProductPhoto from './ProductPhoto';
import styles from './SceneProductGallery.module.css';

export default function SceneProductGallery({product,href,tag,eager=false}:{product:Product;href?:string;tag?:string;eager?:boolean}) {
  const [showProduct,setShowProduct]=useState(false);
  const [sceneFailed,setSceneFailed]=useState(false);
  const frameId=useId();
  const available=Boolean(product.sceneImage)&&!sceneFailed;
  const images=<>
    {available&&<div className={styles.scene} data-image-view="scene"><img ref={node=>{if(node?.complete&&node.naturalWidth===0)setSceneFailed(true);}} src={product.sceneImage} width="1254" height="1254" alt={`${product.name}，木桌、枝影与自然光中的意境展示`} loading={eager?'eager':'lazy'} onError={()=>setSceneFailed(true)}/></div>}
    <div className={available?styles.product:styles.fallback} data-image-view="product"><ProductPhoto product={product} eager={eager}/></div>
    {tag&&<span className="product-tag">{tag}</span>}
    {href&&<span className="image-arrow"><ArrowUpRight size={19} aria-hidden="true"/></span>}
  </>;
  const frameClass=`product-image gallery-frame ${styles.frame}`;
  return <div className={`product-gallery ${styles.gallery} ${available&&showProduct?styles.showProduct:''}`} data-scene-gallery={product.id}>
    {href?<Link href={href} id={frameId} className={frameClass} aria-label={`查看${product.name}`}>{images}</Link>:<div id={frameId} className={frameClass} tabIndex={0} role="group" aria-label={`${product.name}图片`}>{images}</div>}
    {available&&<button className={styles.toggle} type="button" aria-controls={frameId} aria-pressed={showProduct} aria-label={`${product.name}：${showProduct?'查看意境':'查看产品'}`} onClick={()=>setShowProduct(value=>!value)}>{showProduct?'查看意境':'查看产品'}<ArrowLeftRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></button>}
  </div>;
}
