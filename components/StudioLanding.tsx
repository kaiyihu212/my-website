'use client';
import Link from 'next/link';
import {useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {ArrowDown,ArrowRight,ArrowUpRight} from 'lucide-react';
import {products,money} from '@/lib/data';
import {customizationHref,readStudioCustomization,studioPrices} from '@/lib/studio-commerce';
import ProductPhoto from './ProductPhoto';
import styles from './StudioLanding.module.css';

const works=[
  {id:'clock-wood',number:'01',theme:'木纹 · 时间',href:'/studio/clock',label:'年轮',story:'一片自然木纹，留住自己的时间。',options:['木板形状与颜色','晶石颜色、形状与数量','指针搭配'],price:studioPrices.clock},
  {id:'clock-stone',number:'02',theme:'石色 · 时刻',href:'/studio/stone',label:'石间',story:'让天然石纹，承托你喜欢的色彩。',options:['米白、黑、灰天然石板','晶石颜色、形状与数量','指针搭配'],price:studioPrices.stone},
  {id:'moon-decor',number:'03',theme:'月相 · 日常',href:'/studio/moon',label:'月映',story:'把一轮月色，搭配成自己的模样。',options:['盘子颜色','晶石颜色','小号 16 cm / 大号 22 cm'],price:studioPrices.moon.small},
] as const;
const steps=[
  {number:'01',title:'选一件喜欢的作品',text:'从年轮、石间与月映中，找到你的起点。可以先看详情，再进入工作台。'},
  {number:'02',title:'搭配自己的色彩与材质',text:'按作品选择可调整的部件。每一次更换，都会在效果图中呈现。'},
  {number:'03',title:'留下这份专属设计',text:'满意后保存设计、下载效果图，或带着完整搭配加入购物袋。'},
];

export default function StudioLanding(){
  const router=useRouter();
  useEffect(()=>{
    // Keep previously shared /studio?design=… configurations usable.
    const saved=readStudioCustomization(new URLSearchParams(window.location.search).get('design'));
    if(saved)router.replace(customizationHref(saved));
  },[router]);
  return <div className={`section ${styles.landing}`}>
    <section className={styles.intro} aria-labelledby="studio-intro-title">
      <div><p className={styles.eyebrow}>月序 · DIY STUDIO</p><h1 id="studio-intro-title">把喜欢，设计成日常。</h1><a className={styles.introLink} href="#studio-how">了解定制方式<ArrowDown size={14}/></a></div>
      <p className={styles.introCopy}>从一件喜欢的作品出发，选择材质、晶石与色彩。<br className={styles.desktopBreak}/>让自然的纹理与自己的审美相遇，<br className={styles.desktopBreak}/>留下一件更像你的日常之物。</p>
    </section>

    <section className={styles.philosophy} aria-labelledby="studio-philosophy-title">
      <figure className={styles.materialImage}><img src="/studio/materials-story.webp" alt="木纹、天然石纹、原石晶石、陶瓷与金色指针组成的材质静物" width="1536" height="1024" loading="lazy"/><figcaption>材质灵感 / 木纹、石色与晶石</figcaption></figure>
      <div className={styles.philosophyCopy}><p className={styles.eyebrow}>自然为底，你来表达</p><h2 id="studio-philosophy-title">天然纹理，各有不同。<br/>把心意，融入每一处细节。</h2><p>一圈木纹、一块晶石、一抹喜欢的釉色，都是设计的起点。我们留好作品的轮廓，把材质与色彩的选择交给你。</p><p>为自己挑一件每天相伴的器物，或为在意的人留下一份心意。在细节里，找到独一无二的表达。</p></div>
    </section>

    <section id="studio-how" className={styles.how} aria-labelledby="studio-how-title"><div className={styles.sectionHeading}><div><p className={styles.eyebrow}>从喜欢，到专属</p><h2 id="studio-how-title">三步，开始你的设计</h2></div><a className={styles.introLink} href="#studio-works-title">选择作品<ArrowRight size={15}/></a></div><ol className={styles.steps}>{steps.map(step=><li key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol><p className={styles.naturalNote}>每款作品的可选项有所不同，请以工作台为准。天然木纹、石纹与晶石的形态各有差异，效果图用于呈现搭配与色彩。</p></section>

    <section className={styles.works} aria-labelledby="studio-works-title">
      <div className={styles.sectionHeading}><h2 id="studio-works-title">从这三款作品开始</h2><span>选择作品 · 自由搭配 · 实时预览</span></div>
      <div className={styles.productGrid} aria-label="可定制的三款作品">{works.map(work=>{
        const product=products.find(p=>p.id===work.id)!;
        return <article className={styles.product} key={work.id} aria-labelledby={`studio-${work.id}`}>
          <Link href={`/product/${product.id}`} className={styles.productImage} aria-label={`查看${product.name}`}><ProductPhoto product={product} eager/><span className={styles.number}>{work.number} / {work.theme}</span></Link>
          <div className={styles.productHeading}><h3 id={`studio-${work.id}`}>{product.name}</h3><p className={styles.price}><small>定制价</small>{money(work.price)}{work.id==='moon-decor'&&<small>起</small>}</p></div>
          <p className={styles.story}>{work.story}</p>
          <p className={styles.optionLabel}>你可以搭配</p><ul className={styles.options}>{work.options.map(option=><li key={option}>{option}</li>)}</ul>
          <div className={styles.actions}><Link className={styles.start} href={work.href} aria-label={`开始 DIY · ${work.label}`}>开始 DIY<ArrowRight size={15}/></Link><Link className={styles.detail} href={`/product/${product.id}`} aria-label={`查看详情 · ${work.label}`}>查看详情 <ArrowUpRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></Link></div>
        </article>;
      })}</div>
    </section>
  </div>;
}
