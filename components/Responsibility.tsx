import Link from "next/link";
import { ArrowUpRight, Gem, Handshake, Recycle } from "lucide-react";
import { responsibility as copy } from "@/lib/responsibility";
import NaturalMaterials from "./NaturalMaterials";
import PackagingVisual from "./PackagingVisual";
import styles from "./Responsibility.module.css";

function Paragraphs({ texts }: { texts: string[] }) {
  return <>{texts.map(text => <p key={text}>{text}</p>)}</>;
}

function ActionLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className={styles.button} href={href}>{children}<ArrowUpRight size={16} aria-hidden="true" /></Link>;
}

const principleIcons = [Gem, Recycle, Handshake];

export default function Responsibility() {
  return (
    <div className={styles.page} data-page="responsibility">
      <figure className={styles.hero} data-responsibility-visual="hero">
        <img src="/responsibility/hero.webp" width="1600" height="900" alt="粉晶月牙手链与天然晶簇、木质配件和浅色石材，在柔和自然光下的品牌静物" fetchPriority="high" />
      </figure>

      <header className={styles.declaration}>
        <div><p className={styles.overline}>我们的责任</p><h1 aria-label={copy.title}>珍视自然之美，<span>亦珍惜自然之源。</span></h1></div>
        <div className={styles.prose}><Paragraphs texts={copy.declaration} /><p className={styles.statement}>让美有形，让责任有迹可循。</p></div>
      </header>

      <section className={styles.principles} aria-labelledby="responsibility-principles-title">
        <div className={styles.sectionHeading}><h2 id="responsibility-principles-title">我们的可持续设计原则</h2><p>{copy.principlesIntro}</p></div>
        <ul className={styles.principleGrid} aria-label="三项可持续设计原则">
          {copy.principles.map((principle, index) => {
            const Icon = principleIcons[index];
            return <li key={principle.title}><Icon size={34} strokeWidth={1.15} aria-hidden="true" /><div><h3>{principle.title}</h3><p>{principle.text}</p></div></li>;
          })}
        </ul>
      </section>

      <section className={`${styles.chapter} ${styles.materialChapter}`} aria-labelledby="responsibility-materials-title">
        <div className={styles.sectionHeading}><p className={styles.overline}>审慎选材</p><h2 id="responsibility-materials-title">取材自然，珍惜各自的本真。</h2><Paragraphs texts={copy.materials.intro} /></div>
        <NaturalMaterials />
        <div className={styles.threeColumns}>{copy.materials.groups.map(group => <article key={group.title}><h3>{group.title}</h3><Paragraphs texts={group.paragraphs} /></article>)}</div>
        <div className={styles.reuse} aria-labelledby="responsibility-reuse-title">
          <h3 id="responsibility-reuse-title">{copy.reuse.title}</h3>
          <div><p>{copy.reuse.text}</p><Link className={styles.textLink} href="/studio">了解 DIY Studio<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className={styles.packagingChapter} aria-labelledby="responsibility-packaging-title">
        <div className={`${styles.chapter} ${styles.visualIntro}`}><p className={styles.overline}>循环包装</p><h2 id="responsibility-packaging-title">可回收的包装，恰到好处的保护</h2><Paragraphs texts={copy.packaging.intro} /><p className={styles.recyclingLabel}><Recycle size={23} strokeWidth={1.2} aria-hidden="true" /><span>可回收包装材料 · 分类整理，妥善回收</span></p></div>
        <PackagingVisual />
        <div className={`${styles.chapter} ${styles.visualFollowup}`}>
          <div className={styles.threeColumns}>{copy.packaging.principles.map(principle => <article key={principle.title}><h3>{principle.title}</h3><p>{principle.text}</p></article>)}</div>
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.splitChapter} ${styles.craftChapter}`} aria-labelledby="responsibility-craft-title">
        <div className={styles.chapterLead}><p className={styles.overline}>人与工艺</p><h2 id="responsibility-craft-title">尊重每一双创造作品的手</h2></div>
        <div className={styles.prose}><Paragraphs texts={copy.craft} /></div>
      </section>

      <section className={styles.chapter} aria-labelledby="responsibility-transparency-title">
        <div className={styles.sectionHeading}><p className={styles.overline}>透明与管理</p><h2 id="responsibility-transparency-title">信息透明，责任有据</h2><Paragraphs texts={copy.transparency.intro} /></div>
        <div className={styles.threeColumns}>{copy.transparency.groups.map(group => <article key={group.title}><h3>{group.title}</h3><p>{group.text}</p></article>)}</div>
      </section>

      <section className={styles.closing} aria-labelledby="responsibility-choices-title">
        <p className={styles.overline}>共同的日常选择</p>
        <h2 id="responsibility-choices-title">从每一个选择开始</h2>
        <div className={styles.closingCopy}><Paragraphs texts={copy.choices} /></div>
        <nav className={styles.closingLinks} aria-label="继续了解月序">
          <ActionLink href="/story">探索月序的设计理念</ActionLink>
          <ActionLink href="/shop">探索我们的作品</ActionLink>
          <ActionLink href="/studio">走进 DIY Studio</ActionLink>
        </nav>
      </section>
    </div>
  );
}
