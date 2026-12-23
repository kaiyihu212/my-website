"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products, articles, money, brand, type Product } from "@/lib/data";
import {
  elements,
  intentionOptions,
  aesthetics,
  recommend,
  productElement,
} from "@/lib/catalogue";
import ProductGallery from "./ProductGallery";
import HeroCarousel from "./HeroCarousel";
import {GardenSeriesShowcase} from "./GardenCollections";
import {seriesFor} from "@/lib/garden-series";
export function V3Card({
  product: p,
  reason,
}: {
  product: Product;
  reason?: string;
}) {
  return (
    <article className="product-card">
      <ProductGallery
        product={p}
        href={`/product/${p.id}`}
        tag={p.status === "concept" ? "月序新作" : undefined}
      />
      <div className="product-info">
        <p className="eyebrow">
          {seriesFor(p)?.name || `${productElement(p)}行灵感`} ·{" "}
          {p.category === "garden"
            ? "晶石微景观"
            : p.category === "bracelet"
              ? "手链"
              : p.category === "earrings"
                ? "耳饰"
                : p.category === "necklace"
                  ? "项链"
                  : "自然物件"}
        </p>
        <Link href={`/product/${p.id}`}>
          <h3>{p.name}</h3>
        </Link>
        {reason && <p className="recommendation-reason">{reason}</p>}
        <span>
          {p.status === "concept" ? "暂未开放购买" : money(p.price)}
        </span>
      </div>
    </article>
  );
}
function Heading({
  over,
  title,
  text,
  href,
  label = "探索更多",
}: {
  over: string;
  title: string;
  text?: string;
  href?: string;
  label?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{over}</p>
        <h2>{title}</h2>
        {text && <p className="muted">{text}</p>}
      </div>
      {href && (
        <Link className="text-link" href={href}>
          {label}
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}
export function ElementTiles() {
  return (
    <div className="element-tiles">
      {elements.map((e, i) => (
        <Link key={e.id} href={`/wuxing/${e.id}`} className="element-tile">
          <img
            src={`/v3/products/garden-0${i + 1}.webp`}
            alt={`${e.name} · ${e.theme}系列`}
            loading="lazy"
            width="400"
            height="500"
          />
          <span className="element-tile-caption">
            <strong>{e.name}</strong>
            <span>{e.theme}</span>
            <ArrowUpRight size={16} />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function V3Home() {
  const featured = [
    "v3-bracelet-01",
    "rose-studs",
    "garden-1",
    "quartz-necklace",
    "clock-stone",
    "moon-decor",
  ].map((id) => products.find((p) => p.id === id)!);
  return (
    <>
      <HeroCarousel />
      <section className="section product-worlds">
        <Heading
          over="月序 · 两个产品世界"
          title="随身之物，身边之景。"
          text="从晶石的自然形态，到贴近日常的当代设计。"
        />
        <div className="world-grid">
          <Link href="/shop?category=jewelry" className="world">
            <div>
              <img
                src="/v3/refined/hero-white.webp"
                alt="亚麻衣袖间的霁白扁珠手链佩戴场景"
                width="1200"
                height="900"
                loading="lazy"
              />
            </div>
            <span>01 / 水晶首饰</span>
            <h3>
              把自然，戴进日常。
              <ArrowUpRight size={22} />
            </h3>
            <p>手链、项链与耳饰，留一份自己的表达。</p>
          </Link>
          <Link href="/shop?category=natural" className="world">
            <div>
              <img
                src="/v3/products/garden-01.webp"
                alt="奶白竖纹高脚盆中的青屿晶石盆景"
                width="1200"
                height="1400"
                loading="lazy"
              />
            </div>
            <span>02 / 天然晶石</span>
            <h3>
              一方自然，安放身边。
              <ArrowUpRight size={22} />
            </h3>
            <p>水晶球、晶簇、微景观与创意生活物件。</p>
          </Link>
        </div>
      </section>
      <section className="section">
        <Heading
          over="木 · 火 · 土 · 金 · 水"
          title="循五行，见自然。"
          text="五种设计主题，五种与日常相处的方式。"
          href="/wuxing"
          label="探索五行系列"
        />
        <ElementTiles />
      </section>
      <GardenSeriesShowcase/>
      <section className="section monthly-selection">
        <Heading
          over="月序甄选"
          title="本月精选"
          text="日常作品与新的设计构想，在这里相遇。"
          href="/shop"
          label="探索全部作品"
        />
        <div className="product-grid home-products">
          {featured.map((p) => (
            <V3Card key={p.id} product={p} />
          ))}
        </div>
      </section>
      <section className="intention-invite section">
        <div>
          <p className="eyebrow">从心意，到喜欢的样子</p>
          <h2>
            此刻的你，
            <br />
            想与什么相伴？
          </h2>
        </div>
        <div>
          <p>
            选一种心意，再选一份色彩偏好。
            <br />
            让我们陪你发现，与此刻呼应的月序作品。
          </p>
          <Link className="button" href="/intentions">
            探索你的心意
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="philosophy section">
        <div className="philosophy-mark">
          <img
            src="/logos/icon.svg"
            width="160"
            height="160"
            alt="月牙、圆环、中轴与星芒组成的月序标志"
          />
        </div>
        <div>
          <p className="eyebrow">月序 · 设计哲学</p>
          <h2>以月为形，以序为意。</h2>
          <p>月有盈亏，自然有序。</p>
          <p>
            月序从自然的流转中汲取灵感，以晶石的天然之美与当代设计，诠释日常生活中的平衡与诗意。
          </p>
          <Link href="/story" className="text-link">
            关于月序
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="studio-invite section">
        <div>
          <p className="eyebrow">月序 · DIY Studio</p>
          <h2>
            晶石与时间，
            <br />
            相映成趣。
          </h2>
          <p>
            从时钟与月相摆件中，
            <br />
            发现晶石、木纹与器物的自然之美。
          </p>
          <Link className="button" href="/studio">
            走进 Studio
            <ArrowRight size={16} />
          </Link>
          <Link className="text-link" href="/shop?category=home-decor">
            浏览时钟与摆件 ↗
          </Link>
        </div>
        <img
          src="/v3/products/clock-wood.webp"
          alt="木纹表盘与晶石点缀的年轮时钟"
          loading="lazy"
          width="900"
          height="1000"
        />
      </section>
      <section className="section ritual-feature">
        <div className="ritual-copy">
          <p className="eyebrow">月相与日常仪式</p>
          <h2>
            月有盈亏，
            <br />
            人有自己的节奏。
          </h2>
          <p>
            看一眼月亮，留意一次呼吸。
            <br />
            在自然的变化里，为日常留一点觉察。
          </p>
          <Link href="/inspiration/moon" className="text-link">
            走近月相灵感 ↗
          </Link>
        </div>
        <div className="ritual-visual ritual-photo">
          <img
            src="/v3/meditation.webp"
            alt="身穿亚麻新中式衣服的人，坐在圆形藤编垫上面对素墙静坐"
            width="1200"
            height="900"
            loading="lazy"
          />
        </div>
      </section>
      <section className="section">
        <Heading
          over="关于自然，也关于生活"
          title="月序手记"
          href="/journal"
          label="阅读全部手记"
        />
        <div className="journal-grid">
          {articles.slice(0, 3).map((a, i) => (
            <Link href={`/journal/${a.id}`} className="journal-card" key={a.id}>
              <div className="journal-art journal-photo">
                <img
                  src={
                    [
                      "/v3/refined/hero-white.webp",
                      "/v3/meditation.webp",
                      "/v3/products/garden-03.webp",
                    ][i]
                  }
                  alt={a.category + "生活灵感"}
                  width="900"
                  height="900"
                  loading="lazy"
                />
              </div>
              <p className="eyebrow">{a.category}</p>
              <h3>{a.title}</h3>
              <p>{a.intro}</p>
              <span className="text-link">阅读手记 ↗</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
export function WuxingPage({ slug }: { slug?: string }) {
  const e = elements.find((e) => e.id === slug);
  if (e)
    return (
      <div className="section wuxing-page">
        <Link className="text-link" href="/wuxing">
          ← 五行系列
        </Link>
        <div className="element-intro">
          <div>
            <p className="eyebrow">月序 · 五行设计主题</p>
            <h1>
              {e.name} · {e.theme}
            </h1>
            <p>{e.story}</p>
            <p className="small muted">
              色彩与象征为月序的设计诠释，不代表科学功效或唯一的传统对应。
            </p>
            <Link className="text-link" href={`/shop?element=${e.id}`}>
              在商店筛选此主题 ↗
            </Link>
          </div>
          <img
            src={`/v3/products/garden-0${elements.indexOf(e) + 1}.webp`}
            alt={`${e.name}行微景观设计`}
            width="900"
            height="1000"
          />
        </div>
        <div className="product-grid">
          {products
            .filter(
              (p) =>
                productElement(p) === e.name ||
                (p.secondaryWuXing || []).includes(e.name),
            )
            .map((p) => (
              <V3Card key={p.id} product={p} />
            ))}
        </div>
      </div>
    );
  return (
    <div className="section wuxing-page">
      <div className="page-heading">
        <p className="eyebrow">自然有序，万物各美</p>
        <h1>五行灵感系列</h1>
        <p>从东方自然哲学取意，以晶石、色彩与形态，呈现五种日常表达。</p>
      </div>
      <ElementTiles />
      <div className="culture-note">
        木、火、土、金、水在这里是文化与设计主题。以个人审美自由选择，不以「缺什么补什么」作为购买依据。
      </div>
    </div>
  );
}
export function IntentionExplorer() {
  const [step, setStep] = useState(0),
    [intention, setIntention] = useState(""),
    [aesthetic, setAesthetic] = useState("");
  const matches = intention && aesthetic ? recommend(intention, aesthetic) : [];
  return (
    <div className="section intention-explorer">
      <div className="page-heading">
        <p className="eyebrow">两个选择，一份自己的心意</p>
        <h1>探索你的心意</h1>
        <p>从当下的感受出发，再找到喜欢的色彩。</p>
      </div>
      <ol className="explorer-progress">
        <li aria-current={step === 0 ? "step" : undefined}>01 个人意向</li>
        <li aria-current={step === 1 ? "step" : undefined}>02 审美偏好</li>
        <li aria-current={step === 2 ? "step" : undefined}>03 发现作品</li>
      </ol>
      {step === 0 ? (
        <>
          <h2>此刻，你想与什么相伴？</h2>
          <div className="explorer-options">
            {intentionOptions.map((o) => (
              <button
                key={o.id}
                aria-pressed={intention === o.id}
                onClick={() => setIntention(o.id)}
              >
                {o.name}
              </button>
            ))}
          </div>
          <button
            className="button"
            disabled={!intention}
            onClick={() => setStep(1)}
          >
            下一步：选择审美偏好 →
          </button>
        </>
      ) : step === 1 ? (
        <>
          <h2>哪一种色彩，让你愿意停留？</h2>
          <div className="explorer-options">
            {aesthetics.map((o, i) => (
              <button
                key={o.id}
                aria-pressed={aesthetic === o.id}
                onClick={() => setAesthetic(o.id)}
              >
                <span className={`palette palette-${i}`} />
                {o.name}
              </button>
            ))}
          </div>
          <div className="explorer-actions">
            <button onClick={() => setStep(0)}>返回选择心意</button>
            <button
              className="button"
              disabled={!aesthetic}
              onClick={() => setStep(2)}
            >
              查看推荐作品 →
            </button>
          </div>
        </>
      ) : (
        <section aria-label="心意推荐结果" aria-live="polite">
          <h2>
            {intentionOptions.find((o) => o.id === intention)?.name}，与
            {aesthetics.find((o) => o.id === aesthetic)?.name}相遇。
          </h2>
          <p>
            {matches.some((m) => m.exact)
              ? "以下作品同时呼应你的心意与色彩偏好。"
              : "暂时没有完全匹配的作品，先看看这些呼应其中一种偏好的相近选择。"}
          </p>
          <p className="small muted">
            推荐依据商品的心意与审美标签匹配，不进行心理诊断或功效判断。
          </p>
          <div className="product-grid">
            {matches.map((m) => (
              <V3Card
                key={m.product.id}
                product={m.product}
                reason={
                  m.exact
                    ? "心意与审美均匹配"
                    : m.intentionMatch
                      ? "相近选择：心意相符，色彩可进一步探索"
                      : "相近选择：色彩相符，心意有所不同"
                }
              />
            ))}
          </div>
          {!matches.length && (
            <p>
              当前没有合适的标签匹配。<Link href="/shop">浏览全部作品</Link>
              ，或重新选择。
            </p>
          )}
          <div className="explorer-actions">
            <button onClick={() => setStep(1)}>修改审美偏好</button>
            <button
              onClick={() => {
                setStep(0);
                setIntention("");
                setAesthetic("");
              }}
            >
              重新探索
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
export function V3Story() {
  return (
    <>
      <div className="story-hero">
        <img
          className="full-brand"
          src="/logos/primary.svg"
          width="360"
          height="360"
          alt="月序 LUNAMOON 官方设计参考的矢量版本"
        />
        <h1>{brand.slogan}</h1>
        <p>{brand.positioning}</p>
      </div>
      <div className="section story-body">
        <p className="eyebrow">关于月序</p>
        <h2>东方取意，日常成形。</h2>
        <p>
          月序关注自然的变化、循环、秩序与平衡。从五行、阴阳与月相中汲取灵感，将晶石的色泽、形态与当代设计，融入首饰及日常生活物件。
        </p>
        <div className="story-values">
          {[
            [
              "东方文化内核",
              "五行 · 阴阳 · 月相。从自然的流转中，寻找当代生活的设计灵感。",
            ],
            [
              "现代饰品设计",
              "首饰与天然晶石并重，让佩戴之美与空间中的物件彼此呼应。",
            ],
            [
              "个性化数字体验",
              "通过心意探索、五行主题与 DIY Studio，让每个人参与发现与表达。",
            ],
          ].map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <h2>以月为形，以序为意。</h2>
        <p>月，是自然流转的印记；序，是变化之中的平衡。</p>
        <p>
          月序以月牙为形，以圆环象征自然的循环，以纤细的中轴线传递秩序与协调。点缀其间的星芒，代表每个人独特的心意。
        </p>
        <p className="small muted">
          以上是月序的品牌设计语言，并非对中国古代符号的固定释义。
        </p>
        <Link className="text-link" href="/wuxing">
          从五行系列开始探索 ↗
        </Link>
      </div>
    </>
  );
}
export function InspirationPage({ topic }: { topic?: string }) {
  const content =
    topic === "yinyang"
      ? {
          title: "阴阳 · 在变化中相处",
          intro:
            "阴阳是中国传统哲学中理解相对关系与变化的观念。光与影、动与静，在相互映照中构成不同的状态。",
          practice:
            "留意一天中让你感到忙碌与安静的时刻，问问自己：我想怎样安排下一段时间？",
        }
      : topic === "moon"
        ? {
            title: "月相 · 自然的节奏",
            intro:
              "月相随日月地之间的位置变化而呈现圆缺，也是人们观察自然时间的一种方式。月序借此寻找形态与日常仪式的设计灵感。",
            practice:
              "找一个方便的夜晚，留意月亮的形态，写下一件想开始或想回顾的小事。月相不决定人的情绪与境遇。",
          }
        : null;
  return (
    <div className="section inspiration-page">
      <div className="page-heading">
        <p className="eyebrow">文化为灵感，选择回到自己</p>
        <h1>{content?.title || "东方灵感"}</h1>
        <p>
          {content?.intro ||
            "从五行、阴阳与月相，走近自然的流转，也发现日常设计的另一种视角。"}
        </p>
      </div>
      {content ? (
        <>
          <img
            className="inspiration-photo"
            src="/v3/meditation.webp"
            alt="自然光下安静的东方居室"
            width="1200"
            height="800"
          />
          <div className="culture-reading">
            <h2>带进日常</h2>
            <p>{content.practice}</p>
            <Link className="text-link" href="/inspiration">
              返回东方灵感 ↗
            </Link>
          </div>
        </>
      ) : (
        <div className="inspiration-links">
          {[
            ["/wuxing", "五行", "五种色彩与设计主题"],
            ["/inspiration/yinyang", "阴阳", "看见相对与变化"],
            ["/inspiration/moon", "月相", "自然时间与日常仪式"],
            [
              "/bazi",
              "八字文化探索",
              "自愿使用的进阶文化体验，出生信息仅在浏览器中处理",
            ],
          ].map(([href, title, text]) => (
            <Link key={href} href={href}>
              <h2>{title}</h2>
              <p>{text}</p>
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      )}
      <p className="culture-note">
        文化内容提供设计与个人表达的灵感，不作健康、医学或命运结果保证。七脉轮属于另一文化传统，可在月序手记中独立了解。
      </p>
    </div>
  );
}
