'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import styles from './StyleComparison.module.css';

const directions = [
  { id: 'photo', title: '实物摄影风格', subtitle: '通透晶石 · 自然光影 · 真实肌理', description: '以摄影般的细节呈现晶石与盆器，直观感受每一种材料的质感。', image: '/studio-styles/photographic.webp' },
  { id: 'painting', title: '写实绘画风格', subtitle: '细腻笔触 · 矿物写生 · 温润纸感', description: '以精细写实绘画呈现晶石花园，在平面画布上自由搭配。', image: '/studio-styles/illustrated.webp' },
];

export default function StyleComparison() {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const active = directions[selected];
  return <div className={styles.page}>
    <header className={styles.header}>
      <Link className={styles.brand} href="/">月序 <span>LUNAMOON</span></Link>
      <Link href="/shop">返回商店 ↗</Link>
    </header>
    <main id="main" className={styles.main}>
      <p className={styles.eyebrow}>DIY STUDIO</p>
      <h1>同一座花园，两种表达</h1>
      <p className={styles.intro}>选择一种风格，细看属于你的晶石花园。</p>
      <div className={styles.switcher} role="group" aria-label="选择设计台风格">
        {directions.map((direction, index) => <button key={direction.id} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{direction.title}</button>)}
      </div>
      <section aria-label={active.title} className={styles.presentation}>
        <div className={styles.caption} aria-live="polite"><div><h2>{active.title}</h2><p>{active.subtitle}</p></div><button type="button" onClick={() => dialog.current?.showModal()}>放大查看 ↗</button></div>
        <button type="button" className={styles.imageButton} aria-label={`放大查看${active.title}图稿`} onClick={() => dialog.current?.showModal()}>
          {/* Full interface artwork must remain uncropped and legible. */}
          <img src={active.image} alt={`${active.title}设计台图稿：左侧选择材料，中央搭配盆景，右侧查看材料包`} width="1536" height="1024" fetchPriority="high" />
        </button>
        <p className={styles.description}>{active.description}</p>
      </section>
      <p className={styles.note}>当前展示为风格图稿，图中的材料与按钮用于展示设计布局。</p>
      <div className={styles.originals}>{directions.map(direction => <a key={direction.id} href={direction.image} target="_blank" rel="noopener noreferrer">打开{direction.title}原图 ↗</a>)}</div>
    </main>
    <dialog ref={dialog} className={styles.dialog} aria-label={`${active.title}大图`} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className={styles.dialogBar}><span>{active.title}</span><button type="button" onClick={() => dialog.current?.close()} aria-label="关闭大图">关闭 ×</button></div>
      <div className={styles.zoomScroll}>
        <img src={active.image} alt={`${active.title}完整大图，可滚动查看细节`} width="1536" height="1024" />
      </div>
      <p className={styles.zoomHint}>左右、上下滑动查看细节，也可用 Esc 关闭。</p>
    </dialog>
  </div>;
}
