import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
import {elements} from '@/lib/catalogue';
import styles from './HomeBazi.module.css';

export default function HomeBazi(){
  return <section id="home-bazi" className={`section home-bazi ${styles.section}`} aria-labelledby="home-bazi-heading">
    <div className={styles.photograph}>
      <img src="/photos/water-study.webp" alt="清澈水面与石面上的自然光影" width="1448" height="1086" loading="lazy"/>
    </div>
    <div className={styles.copy}>
      <p className="eyebrow">02 / 八字 · 色彩与搭配</p>
      <h2 id="home-bazi-heading">八字与水晶</h2>
      <p className={styles.subtitle}>从出生时刻，探索五行色彩。</p>
      <p className={styles.description}>输入出生日期、时间与时区，了解四柱与日干五行，从色彩出发，发现与你呼应的月序作品。</p>
      <div className={styles.elements} aria-label="五行色彩">{elements.map(element=><span key={element.id}><i style={{backgroundColor:element.color}} aria-hidden="true"/>{element.name}</span>)}</div>
      <Link href="/bazi" className={`button ${styles.action}`}>开始八字探索<ArrowRight size={16}/></Link>
      <p className={styles.note}>出生信息仅在当前浏览器计算，不保存、不上传。</p>
    </div>
  </section>;
}
