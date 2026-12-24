import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brand } from "@/lib/data";
import styles from "./BrandStory.module.css";

const expressions = [
  { title: "从自然，读懂色彩", label: "01 / 东方取意", image: "/v3/gardens/youhua-blue.webp", text: "五行的色彩、阴阳的相映、月相的圆缺，是我们观察自然的方式。将这些灵感化作晶石、器形与细节，让传统的意趣走入今天。", href: "/wuxing", link: "探索五行系列" },
  { title: "让喜欢，融入日常", label: "02 / 日常相伴", image: "/v3/refined/hero-white.webp", text: "从腕间的一抹光，到桌面的一处小景，我们在意材质的触感，也在意它与你相处的样子。让佩戴与陈设，都成为自然的表达。", href: "/shop", link: "探索月序作品" },
  { title: "把选择，留给自己", label: "03 / 由你表达", image: "/studio/materials-story.webp", text: "每一块木纹、每一颗晶石，都有自己的纹理。在 DIY Studio 中选择颜色、材质与细节，让一件日常器物，也留有属于你的心意。", href: "/studio", link: "走进 DIY Studio" },
];
const symbols = [
  { title: "月牙 · 流转", image: "moon-eaves", alt: "暮色中弯月与传统屋檐的弧线", text: "取月牙的轻盈，记下自然的流转。标志中的一弯月，也是一份留给日常的诗意。" },
  { title: "圆环 · 循环", image: "moon-gate", alt: "竹影与园林圆门相映", text: "圆门框住一处风景，圆环收拢一段流动。我们以完整的轮廓，回应周而复始的自然节奏。" },
  { title: "中轴 · 秩序", image: "lattice", alt: "光线穿过对称的传统木窗", text: "借木窗的疏密与对称，感受秩序中的留白。标志里纤细的中轴，让变化有一处安定的支点。" },
  { title: "星芒 · 心意", image: "lantern", alt: "庭院中透出温暖微光的竹骨纸灯", text: "一盏灯留住微光，一点星芒点亮细节。对月序而言，这一点光，代表每个人独特的心意。" },
];
export default function BrandStory() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.overline}>THE STORY OF LUNAMOON</p>
        <img className={styles.logo} src="/logos/primary.svg" width="230" height="230" alt="月序 LUNAMOON" />
        <h1>{brand.slogan}</h1>
        <p className={styles.positioning}>{brand.positioning}</p>
        <span className={styles.heroRule} aria-hidden="true" />
      </header>
      <section className={styles.introduction} aria-labelledby="story-intro-title">
        <figure className={styles.introImage}>
          <img src="/story/natural-still-life.webp" width="1536" height="1024" alt="竹影下的木纹、通透晶石与素色兰花" />
          <figcaption>竹影、木纹与晶石 / 自然，是设计的起点</figcaption>
        </figure>
        <div className={styles.introCopy}>
          <p className={styles.overline}>关于月序 / OUR PHILOSOPHY</p>
          <h2 id="story-intro-title">取意东方，融入日常。</h2>
          <p>月序关注自然的变化、循环、秩序与平衡。从五行、阴阳与月相中汲取灵感，将晶石的色泽、形态与当代设计，融入首饰及日常生活物件。</p>
          <p>我们喜欢竹影的疏朗、月色的温润，也珍惜天然材质各不相同的纹理。让东方的意趣，成为可以佩戴、触摸与相伴的日常。</p>
          <p className={styles.signature}>以月为形，以序为意。</p>
        </div>
      </section>
      <section className={styles.expressions} aria-labelledby="story-expression-title">
        <div className={styles.sectionHeading}>
          <p className={styles.overline}>灵感，落在生活里 / OUR EXPRESSION</p>
          <h2 id="story-expression-title">从一份灵感，到一件相伴的作品。</h2>
        </div>
        <div className={styles.expressionGrid}>
          {expressions.map(item => (
            <article className={styles.expression} key={item.title}>
              <Link className={styles.imageLink} href={item.href} tabIndex={-1} aria-hidden="true"><img src={item.image} alt="" width="800" height="800" loading="lazy" /></Link>
              <p className={styles.overline}>{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link className={styles.link} href={item.href}>{item.link}<ArrowUpRight size={17} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>
      <section className={styles.symbols} aria-labelledby="story-symbol-title">
        <div className={styles.symbolHeading}>
          <div><p className={styles.overline}>月序的形与意 / OUR VISUAL LANGUAGE</p><h2 id="story-symbol-title">以月为形，以序为意。</h2></div>
          <p>从自然与东方生活美学中取意，<br />用月牙、圆环、中轴与星芒，写下月序的表达。</p>
        </div>
        <div className={styles.symbolGrid}>
          {symbols.map(item => (
            <article key={item.title}>
              <img src={`/story/${item.image}.webp`} alt={item.alt} width="1050" height="700" loading="lazy" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={styles.closing} aria-label="发现月序作品">
        <p className={styles.overline}>循自然之序，寻内在之衡。</p>
        <h2>让心意，有一处日常的安放。</h2>
        <div><Link className={styles.link} href="/shop">探索全部作品<ArrowUpRight size={17} aria-hidden="true" /></Link><Link className={styles.link} href="/studio">设计属于你的作品<ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      </section>
    </div>
  );
}
