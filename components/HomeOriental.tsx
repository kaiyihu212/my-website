import Link from 'next/link';
import type {ReactNode} from 'react';
import {ArrowUpRight} from 'lucide-react';
import styles from './HomeOriental.module.css';

export default function HomeOriental({children}:{children:ReactNode}){
  return <section className={`home-oriental ${styles.chapter}`} aria-labelledby="home-oriental-heading">
    <header className={`section ${styles.intro}`}>
      <div><p className="eyebrow">月序 · 设计之源</p><h2 id="home-oriental-heading">东方灵感</h2><p className={styles.motto}>以月为形，以序为意。</p></div>
      <div className={styles.statement}><h3>以东方意趣，与日常相伴。</h3><p>月序从自然的变化、循环与平衡中取意。让五行成为色彩，阴阳成为材质对照，月相成为器物轮廓；从佩戴到陈列，将东方审美融入日常。</p><nav aria-label="东方灵感主题" className={styles.topics}><a href="#home-wuxing">五行 · 色彩</a><a href="#home-bazi">八字 · 互动</a><a href="#home-yinyang">阴阳 · 对照</a><a href="#home-moon">月相 · 循环</a></nav><Link href="/story" className={`text-link ${styles.storyLink}`}>走近月序的设计主张<ArrowUpRight size={14}/></Link></div>
    </header>
    {children}
    <div className={styles.stories}>
      <article id="home-yinyang" className={`section ${styles.story}`} aria-labelledby="home-yinyang-heading">
        <Link href="/product/clock-wood" className={styles.imageLink} aria-label="查看年轮水晶石刻度时钟"><img src="/v3/products/clock-wood.webp" alt="深棕色天然木切面与四颗不规则水晶原石刻度相映的时钟" width="1254" height="1254" loading="lazy"/></Link>
        <div className={styles.storyCopy}><p className="eyebrow">03 / 阴阳 · 对照</p><h3 id="home-yinyang-heading">在相映之间，找到平衡。</h3><p>光与影、动与静，是我们观察自然的方式。深色木纹承接清透晶石，粗粝肌理映衬细腻光泽，让不同材质在一件作品里彼此成全。</p><div className={styles.links}><Link href="/inspiration/yinyang" className="text-link">了解阴阳灵感 <ArrowUpRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></Link><Link href="/product/clock-wood" className="text-link">看看年轮时钟 <ArrowUpRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></Link></div></div>
      </article>
      <article id="home-moon" className={`section ${styles.story}`} aria-labelledby="home-moon-heading">
        <Link href="/product/moon-decor" className={styles.imageLink} aria-label="查看月映月相磁吸装饰"><img src="/v3/products/moon-decor.webp" alt="月白与青瓷色圆盘上的月相轮廓和晶石点缀" width="1254" height="1254" loading="lazy"/></Link>
        <div className={styles.storyCopy}><p className="eyebrow">04 / 月相 · 循环</p><h3 id="home-moon-heading">把自然的圆缺，留在日常。</h3><p>月的盈亏，带来圆弧、留白与循环的设计语言。以柔和的器物轮廓、晶石点缀和纤细金线，将时间的节奏化作身边可见的小景。</p><div className={styles.links}><Link href="/inspiration/moon" className="text-link">了解月相灵感 <ArrowUpRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></Link><Link href="/product/moon-decor" className="text-link">看看月相摆件 <ArrowUpRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></Link></div></div>
      </article>
    </div>
  </section>;
}
