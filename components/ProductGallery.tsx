'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeftRight, ArrowUpRight } from 'lucide-react';
import type { Product } from '@/lib/data';
import ProductPhoto from './ProductPhoto';
import SceneProductGallery from './SceneProductGallery';

export default function ProductGallery({ product, href, tag, eager = false }: { product: Product; href?: string; tag?: string; eager?: boolean }) {
  return product.sceneImage
    ? <SceneProductGallery key={product.id} product={product} href={href} tag={tag} eager={eager}/>
    : <StandardProductGallery product={product} href={href} tag={tag} eager={eager}/>;
}

function StandardProductGallery({ product, href, tag, eager = false }: { product: Product; href?: string; tag?: string; eager?: boolean }) {
  const [worn, setWorn] = useState(false);
  const [failed, setFailed] = useState(false);
  const available = Boolean(product.wornImage) && !failed;
  const images = <>
    <div className="gallery-still"><ProductPhoto product={product} eager={eager}/></div>
    {available && <div className="gallery-worn" onError={() => setFailed(true)}><ProductPhoto product={product} worn/></div>}
    {tag && <span className="product-tag">{tag}</span>}
    {href && <span className="image-arrow"><ArrowUpRight size={19}/></span>}
  </>;
  return <div className={`product-gallery ${available ? 'has-worn' : ''} ${worn && available ? 'show-worn' : ''}`}>
    {href ? <Link href={href} className="product-image gallery-frame" aria-label={`查看${product.name}`}>{images}</Link> : <div className="gallery-frame">{images}</div>}
    {available && <button className="gallery-toggle" type="button" aria-label={`${product.name}：${worn ? '查看静物' : '查看佩戴'}`} aria-pressed={worn} onClick={() => setWorn(value => !value)}>{worn ? '查看静物' : '查看佩戴'}<ArrowLeftRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></button>}
  </div>;
}
