import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brand } from "@/lib/data";
import styles from "./BrandStory.module.css";

const themes = [
  { title: "五行 · 关联与变化", text: "木的生长、火的明亮、土的承载、金的凝练、水的流动，化作不同的色彩与设计意象，也寄托不同的心意。" },
  { title: "阴阳 · 相映与协调", text: "清透与温厚、明亮与沉静、丰盈与留白，在彼此映照中，形成恰到好处的搭配。" },
  { title: "月相 · 流转与节奏", text: "月有圆缺，生活也有不同的阶段。循着自然的流转，给行动与停顿各留一份空间。" },
];
const naturalMaterials = [
  { image: "walnut", name: "黑胡桃木", origin: "北美", alt: "保留天然边缘与生长纹理的胡桃木切片" },
  { image: "crystal", name: "天然晶石", origin: "巴西", alt: "清透与淡绿色的不规则晶石原石" },
  { image: "marble", name: "大理石", origin: "意大利", alt: "带自然纹理的灰白大理石片" },
  { image: "babys-breath", name: "满天星花束", origin: "云南昆明", alt: "细枝与白色小花组成的满天星花束" },
  { image: "strawflower", name: "麦秆菊花束", origin: "云南昆明", alt: "淡黄色纸质花瓣的麦秆菊花束" },
  { image: "air-plant", name: "空气凤梨", origin: "中美洲", alt: "银绿色叶片自然舒展的空气凤梨" },
];
const symbols = [
  { title: "月牙 · 流转", image: "painted-moon", alt: "绢纸上淡月与舒展的松枝", text: "以一弯月，记下自然的变化，也为生活保留感受与调整的空间。" },
  { title: "圆环 · 关联", image: "painted-circle", alt: "圆形园林窗洞中的竹叶、山石与远山", text: "相连的轮廓，回应人与自然、物件与生活之间的联系，也寄托周而复始的相伴。" },
  { title: "中轴 · 秩序", image: "painted-window", alt: "深色圆形窗格与中央竖轴前的自然松影", text: "纤细的中轴，让形态有所依循，也寄托在变化中寻找自身重心的心意。" },
  { title: "星芒 · 自我", image: "painted-lantern", alt: "浅色纸屏与松枝前的一盏温暖纸灯", text: "一点微光，代表每个人独特的感受与选择。循着自己的心意，寻找属于自己的平衡。" },
];
function StoryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className={styles.button} href={href}>{children}<ArrowUpRight size={16} aria-hidden="true" /></Link>;
}
export default function BrandStory() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.overline}>关于月序</p>
        <img className={styles.logo} src="/logos/primary.svg" width="160" height="160" alt="月序 LUNAMOON" />
        <h1>{brand.slogan}</h1>
        <p className={styles.positioning}>{brand.positioning}</p>
        <span className={styles.heroRule} aria-hidden="true" />
      </header>

      <section className={styles.introduction} aria-labelledby="story-intro-title">
        <img className={styles.introArt} src="/story/intro-orchid.webp" width="1536" height="1024" alt="" aria-hidden="true" />
        <div className={styles.introVeil} />
        <div className={styles.introCopy}>
          <p className={styles.overline}>月序 · 日常相伴</p>
          <h2 id="story-intro-title">以东方意趣，与日常相伴。</h2>
          <p>我们相信，人与自然相互关联，每个人也有属于自己的节奏与平衡。</p>
          <p>从五行的关联、阴阳的相映，到月相的流转，东方自然观为月序带来灵感。我们将这些意趣融入晶石选择与日常设计，让天然材质的美，与心中珍视的寓意彼此相映。</p>
          <p>一件腕间的首饰，一处桌面的风景，都可以承载对生活的期许。在日常相伴中，留一份心意，也留一份对自己的关照。</p>
        </div>
      </section>

      <section className={styles.nature} aria-labelledby="story-nature-title">
        <img className={styles.landscape} src="/story/nature-scroll.webp" width="2172" height="724" alt="" aria-hidden="true" loading="lazy" />
        <div className={styles.natureVeil} />
        <div className={styles.natureContent}>
          <div className={styles.natureIntro}>
            <p className={styles.overline}>循自然之序</p>
            <h2 id="story-nature-title">在关联与变化中，<br className={styles.desktopBreak} />感受自然的协调。</h2>
            <p>自然有生长与收敛，有明暗与圆缺。万物各有其性，也在相互关联中不断变化。</p>
            <p>循自然之序，是珍惜材质本来的样子，也是从变化之中感受协调。一块木纹的生长痕迹、一颗晶石的天然纹理，都值得被保留。<span className={styles.keepTogether}>在色彩</span>、<span className={styles.keepTogether}>比例</span>与<span className={styles.keepTogether}>留白</span>之间，让每一种材质各得其所。</p>
          </div>
          <div className={styles.themes}>
            {themes.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className={styles.materials} aria-labelledby="story-materials-title">
        <div className={styles.materialCopy}>
          <p className={styles.overline}>自然取材</p>
          <h2 id="story-materials-title">取材自然，珍惜各自的本真。</h2>
          <p>从晶石的天然纹理，到木材的生长痕迹，再到石材的色泽与肌理，自然留下的差异，都是设计的一部分。</p>
          <p>我们以这些材质为起点，保留它们各自的特点，让每件作品拥有不同的细节。</p>
        </div>
        <ul className={styles.materialGrid} aria-label="自然材料与产区">
          {naturalMaterials.map(material => (
            <li className={styles.materialCard} key={material.image}>
              <figure>
                <div className={styles.materialMedia}><img src={`/story/materials/${material.image}.webp`} width="640" height="640" alt={material.alt} loading="lazy" /></div>
                <figcaption><h3>{material.name}</h3><p>产自{material.origin}</p></figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className={styles.materialsNote}>产区为选材方向</p>
      </section>

      <section className={styles.balance} aria-labelledby="story-balance-title">
        <div className={styles.balanceIntro}>
          <p className={styles.overline}>寻内在之衡</p>
          <h2 id="story-balance-title">在变化的生活里，<br />寻找属于自己的平衡。</h2>
          <p>有时需要向前的勇气，有时需要安静的片刻；有时愿意付出，也有时需要把关照留给自己。</p>
          <p>平衡随着生活变化，也因人而异。留意当下的感受，尊重真实的需要，在忙碌与休息、<span className={styles.keepTogether}>外界期待与自身意愿之间，</span><span className={styles.keepTogether}>慢慢找到适合自己的位置。</span></p>
        </div>
        <div className={styles.crystalCopy}>
          <h3>以晶石为助缘，寄托调和之心。</h3>
          <p>水晶在漫长的地质过程中结晶而成，凝结着自然生长的纹理与光泽。中国古代，人们曾以“水玉”“水精”称呼水晶，将其琢为<span className={styles.keepTogether}>佩饰与器物</span>，<span className={styles.keepTogether}>珍赏其澄澈之美。</span></p>
          <p>五行流转，相生相应。我们相信，晶石可以成为关照自身、寻求调和的助缘。不同的色彩、质地与寓意，<span className={styles.keepTogether}>回应不同的五行主题，</span><span className={styles.keepTogether}>也寄托此刻希望调整的状态。</span></p>
          <p>从生辰五行出发，结合当下的心意，寻找相应的晶石与搭配。带着一份调和的心愿，或从一颗心动的晶石开始，<span className={styles.keepTogether}>让自然之美与日常相伴。</span></p>
        </div>
      </section>

      <section className={styles.chakra} aria-labelledby="story-chakra-title">
        <img className={styles.chakraArt} src="/story/chakra-colours.webp" width="1122" height="1402" alt="" aria-hidden="true" loading="lazy" />
        <div className={styles.chakraCopy}>
          <div className={styles.chakraHeading}><p className={styles.overline}>相通的心意</p><h2 id="story-chakra-title">不同的路径，<br />相通的心意。</h2></div>
          <p>五行讲求关联与调和，脉轮也以身心的协调与平衡为追求。两者来自不同的文化传统，却都为认识自身、寻找内在之衡提供了启发。</p>
          <p>月序以中国传统自然观为根，也怀着开放的心，探索源自南亚宗教与瑜伽传统的脉轮观念。从安定、关怀到表达，借晶石的色彩与寓意，关照不同层面的感受与需要，寻找适合自己的平衡。</p>
          <p className={styles.chakraNote}>路径各有不同，关照自己的心意相通。</p>
          <StoryLink href="/chakras">探索七脉轮</StoryLink>
        </div>
      </section>

      <section className={styles.diy} aria-labelledby="story-diy-title">
        <div><p className={styles.overline}>由心选择 · 自由搭配</p><h2 id="story-diy-title">把心意，融入每一处细节。</h2></div>
        <div className={styles.diyCopy}>
          <p>一块木纹、一颗晶石、一抹喜欢的颜色，都是设计的起点。</p>
          <p>以精心设计的器形为基础，材质、色彩与晶石搭配，都可依心意定制。将喜欢的细节与珍视的寓意，搭配成一件愿意日日相伴的作品。</p>
          <p>为自己留一份喜欢，也为在意的人寄一份心意。</p>
          <StoryLink href="/studio">走进 DIY Studio</StoryLink>
        </div>
      </section>

      <section className={styles.symbols} aria-labelledby="story-symbol-title">
        <div className={styles.symbolHeading}>
          <div><p className={styles.overline}>月序的形与意</p><h2 id="story-symbol-title">以月为形，以序为意。</h2></div>
          <p>月，是自然流转的印记；序，是变化之中的协调。<br />一弯月牙、一圈圆环、一条中轴与一点星芒，共同写下月序对自然、秩序与内在平衡的理解。</p>
        </div>
        <div className={styles.symbolGrid}>
          {symbols.map(item => <article key={item.title}><img src={`/story/${item.image}.webp`} alt={item.alt} width="800" height="800" loading="lazy" /><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>

      <section className={styles.closing} aria-label="发现月序作品">
        <h2>让心意，有一处日常的安放。</h2>
        <p>从自然中获得启发，在日常里关照自己。<br />愿月序与你相伴，慢慢寻找属于自己的平衡。</p>
        <div><StoryLink href="/shop">探索全部作品</StoryLink><StoryLink href="/wuxing">开始五行探索</StoryLink></div>
      </section>
    </div>
  );
}
