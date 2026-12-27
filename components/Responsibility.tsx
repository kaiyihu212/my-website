import Link from "next/link";
import { ArrowUpRight, FileText, Gem, Package, RefreshCw, Repeat2, Wrench } from "lucide-react";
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

const principleIcons = [Gem, Package, RefreshCw];
const informationIcons = [
  { Icon: Package, title: "精简包装" },
  { Icon: Repeat2, title: "可重复使用" },
  { Icon: FileText, title: "材料信息" },
  { Icon: Wrench, title: "维护与保养" },
];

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

      <section className={`${styles.chapter} ${styles.splitChapter}`} aria-labelledby="responsibility-nature-title">
        <div className={styles.chapterLead}><p className={styles.overline}>自然与设计</p><h2 id="responsibility-nature-title">源于自然，也尊重自然</h2></div>
        <div className={styles.prose}><Paragraphs texts={copy.nature} /></div>
      </section>

      <section className={styles.materialChapter} aria-labelledby="responsibility-materials-title">
        <div className={`${styles.chapter} ${styles.materialContent}`}>
          <div className={styles.sectionHeading}><p className={styles.overline}>材料的选择</p><h2 id="responsibility-materials-title">审慎选择每一种材料</h2><Paragraphs texts={copy.materials.intro} /></div>
          <div className={styles.threeColumns}>{copy.materials.groups.map(group => <article key={group.title}><h3>{group.title}</h3><Paragraphs texts={group.paragraphs} /></article>)}</div>
          <p className={styles.pullQuote}>{copy.materials.quote}</p>
        </div>
        <NaturalMaterials />
      </section>

      <section className={styles.packagingChapter} aria-labelledby="responsibility-packaging-title">
        <div className={`${styles.chapter} ${styles.visualIntro}`}><p className={styles.overline}>包装与日常</p><h2 id="responsibility-packaging-title">让包装回归恰到好处</h2><Paragraphs texts={copy.packaging.intro} /></div>
        <PackagingVisual />
        <div className={`${styles.chapter} ${styles.visualFollowup}`}>
          <div className={styles.twoColumns}>{copy.packaging.principles.map(principle => <article key={principle.title}><h3>{principle.title}</h3><p>{principle.text}</p></article>)}</div>
          <p className={styles.pullQuote}>{copy.packaging.quote}</p>
        </div>
      </section>

      <section className={styles.chapter} aria-labelledby="responsibility-longevity-title">
        <div className={styles.sectionHeading}><p className={styles.overline}>作品与时间</p><h2 id="responsibility-longevity-title">为长久陪伴而设计</h2><Paragraphs texts={copy.longevity.intro} /></div>
        <div className={styles.threeColumns}>{copy.longevity.groups.map(group => <article key={group.title}><h3>{group.title}</h3><Paragraphs texts={group.paragraphs} /></article>)}</div>
        <p className={styles.pullQuote}>{copy.longevity.quote}</p>
        <ActionLink href="/studio">探索 DIY Studio</ActionLink>
      </section>

      <section className={`${styles.chapter} ${styles.splitChapter} ${styles.craftChapter}`} aria-labelledby="responsibility-craft-title">
        <div className={styles.chapterLead}><p className={styles.overline}>人与工艺</p><h2 id="responsibility-craft-title">尊重每一双创造作品的手</h2></div>
        <div className={styles.prose}><Paragraphs texts={copy.craft} /><p className={styles.statement}>尊重自然，也尊重创造美的人。</p></div>
      </section>

      <section className={styles.chapter} aria-labelledby="responsibility-transparency-title">
        <div className={styles.sectionHeading}><p className={styles.overline}>信息与责任</p><h2 id="responsibility-transparency-title">让责任有迹可循</h2><Paragraphs texts={copy.transparency.intro} /></div>
        <div className={styles.twoColumns}>{copy.transparency.groups.map(group => <article key={group.title}><h3>{group.title}</h3><p>{group.text}</p></article>)}</div>
        <p className={styles.pullQuote}>{copy.transparency.quote}</p>
        <ul className={styles.informationStrip} aria-label="品牌信息分类">
          {informationIcons.map(({ Icon, title }) => <li key={title}><Icon size={24} strokeWidth={1.15} aria-hidden="true" /><span>{title}</span></li>)}
        </ul>
      </section>

      <section className={styles.closing} aria-labelledby="responsibility-choices-title">
        <p className={styles.overline}>共同的日常选择</p>
        <h2 id="responsibility-choices-title">从每一个选择开始</h2>
        <div className={styles.closingCopy}><Paragraphs texts={copy.choices} /></div>
        <p className={styles.closingStatement}>{copy.title}</p>
        <nav className={styles.closingLinks} aria-label="继续了解月序">
          <ActionLink href="/story">探索月序的设计理念</ActionLink>
          <ActionLink href="/shop">探索我们的作品</ActionLink>
          <ActionLink href="/studio">走进 DIY Studio</ActionLink>
        </nav>
      </section>
    </div>
  );
}
