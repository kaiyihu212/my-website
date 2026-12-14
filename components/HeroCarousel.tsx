'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';

export const heroScenes = [
 {id:'jewelry',name:'随身心意',category:'水晶首饰',image:'/v3/refined/hero-white.webp',alt:'亚麻衣袖与木桌之间，奶白扁珠手链的佩戴场景',lines:['循自然之序，','寻内在之衡。'],description:'以东方自然哲学为灵感，\n让天然晶石与现代设计融入日常生活。',href:'/shop',action:'探索月序作品',note:'月序 LUNAMOON · 自然，随心，安静。'},
 {id:'home',name:'自然居所',category:'天然晶石',image:'/v3/products/garden-01.webp',alt:'青屿晶石微景观设计概念',lines:['一方自然，','安放身边。'],description:'从晶石的色泽与形态出发，\n为熟悉的空间留一处自然。',href:'/shop?category=natural',action:'探索天然晶石',note:'从自然取意，为日常而作。'},
 {id:'meditation',name:'静坐时光',category:'月相与日常',image:'/v3/meditation.webp',alt:'亚麻新中式服装的人面对素墙静坐，身下为藤编圆垫',lines:['月有盈亏，','人有自己的节奏。'],description:'留意自然的流转，\n也把片刻安静留给自己。',href:'/inspiration/moon',action:'探索月相灵感',note:'在变化中，循自己的节奏。'},
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);
  const [inView, setInView] = useState(true);
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion = () => setReduced(media.matches);
    const visibility = () => setVisible(!document.hidden);
    motion(); visibility(); setReady(true);
    media.addEventListener('change', motion);
    document.addEventListener('visibilitychange', visibility);
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 }) : null;
    if (root.current) observer?.observe(root.current);
    return () => { media.removeEventListener('change', motion); document.removeEventListener('visibilitychange', visibility); observer?.disconnect(); };
  }, []);

  const rotating = ready && !paused && !hovered && !reduced && visible && inView;
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % heroScenes.length), 7000);
    return () => window.clearInterval(timer);
  }, [rotating, active]);

  function select(index: number) {
    setPaused(true);
    setActive((index + heroScenes.length) % heroScenes.length);
  }
  const scene = heroScenes[active];
  return <section ref={root} className="hero editorial-hero" role="region" aria-roledescription="轮播" aria-label="品牌生活场景" data-scene={scene.id}
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocusCapture={event => { if (!(event.target as HTMLElement).closest('[data-rotation-toggle]')) setPaused(true); }}
    onKeyDown={event => { if (event.key === 'ArrowRight') { event.preventDefault(); select(active + 1); } if (event.key === 'ArrowLeft') { event.preventDefault(); select(active - 1); } }}>
    <div className="hero-copy">
      <div className="hero-scene-copy" key={scene.id} aria-live={paused ? 'polite' : 'off'}>
        <p className="eyebrow">自然水晶 · {scene.category} · 日常仪式</p>
        <h1>{scene.lines.map((line, index) => <span key={line} style={{ animationDelay: `${index * 90}ms` }}>{line}</span>)}</h1>
        <p className="hero-description">{scene.description.split('\n').map(line => <span key={line}>{line}</span>)}</p>
        <div className="hero-buttons">
          <Link className="button" href={scene.href}>{scene.action}<ArrowRight size={17}/></Link>

          <div className="hero-intention-link"><Link className="text-link" href="/intentions">探索你的心意<ArrowUpRight size={16}/></Link></div>
        </div>
      </div>
      <div className="hero-carousel-footer">
        <span className="scene-number" aria-hidden="true">0{active + 1}<span>/ 03</span></span>
        <div className="scene-tabs" aria-label="选择场景">{heroScenes.map((item, index) => <button key={item.id} type="button" aria-label={`切换到${item.name}`} aria-pressed={index === active} onClick={() => select(index)}><span className="scene-tab-line"/>{item.name}</button>)}</div>
        <button className="rotation-toggle" type="button" data-rotation-toggle aria-label={paused || reduced ? '播放轮播' : '暂停轮播'} aria-pressed={paused || reduced} disabled={reduced} onClick={() => setPaused(value => !value)}>{paused || reduced ? <Play size={14}/> : <Pause size={14}/>}</button>
      </div>
    </div>
    <div className="hero-art photographic-hero"
      onTouchStart={event => { touch.current = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY }; }}
      onTouchEnd={event => { if (!touch.current) return; const dx = event.changedTouches[0].clientX - touch.current.x; const dy = event.changedTouches[0].clientY - touch.current.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) select(active + (dx < 0 ? 1 : -1)); touch.current = null; }}>
      {heroScenes.map((item, index) => <div key={item.id} className={`hero-photograph ${index === active ? 'is-active' : ''}`} aria-hidden={index !== active}><img src={item.image} alt={index === active ? item.alt : ''} width="1448" height="1086" fetchPriority={index === 0 ? 'high' : 'low'} loading={index === 0 ? 'eager' : 'lazy'}/></div>)}
      <div className="photograph-shade"/>
      <span className="photo-caption">{scene.note}</span>
      <div className="photo-arrows"><button type="button" aria-label="上一张场景" onClick={() => select(active - 1)}><ArrowLeft size={18}/></button><button type="button" aria-label="下一张场景" onClick={() => select(active + 1)}><ArrowRight size={18}/></button></div>
    </div>
    <span className="sr-only" role="status" aria-live={rotating ? 'off' : 'polite'}>场景 {active + 1}，共 3 张：{scene.name}</span>
  </section>;
}
