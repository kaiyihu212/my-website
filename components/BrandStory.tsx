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
  { title: "月牙 · 流转", image: "painted-moon-garden", alt: "古画笔触描绘的庭园松枝、远山与一弯月牙", text: "以一弯月，记下自然的变化，也为生活保留感受与调整的空间。" },
  { title: "圆环 · 关联", image: "painted-circle-garden", alt: "古画中的园林月洞门，石径穿过门洞通向竹庭", text: "相连的轮廓，回应人与自然、物件与生活之间的联系，也寄托周而复始的相伴。" },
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
          <p className={styles.overline}>月序 · 品牌理念</p>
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
            <p className={styles.overline}>设计灵感</p>
            <h2 id="story-nature-title">在关联与变化中，感受自然的协调。</h2>
            <p>自然有生长与收敛，有明暗与圆缺。万物各有其性，也在相互关联中不断变化。</p>
            <p>循自然之序，是珍惜材质本来的样子，也是从变化之中感受协调。一块木纹的生长痕迹、一颗晶石的天然纹理，都值得被保留。在色彩、比例与留白之间，让每一种材质各得其所。</p>
          </div>
          <div className={styles.themes}>
            {themes.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className={styles.materials} aria-labelledby="story-materials-title">
        <div className={styles.materialCopy}>
          <p className={styles.overline}>材质甄选</p>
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
          <p className={styles.overline}>五行与晶石</p>
          <h2 id="story-balance-title">在变化的生活里，寻找属于自己的平衡。</h2>
          <p>平衡，是找到适合自己的状态。或求一份安定，或添一份勇气，循着此刻的感受与心愿，选择与自己相契的晶石。</p>
        </div>
        <div className={styles.crystalCopy}>
          <h3>以晶石为助缘，寄托调和之心。</h3>
          <p>水晶由自然孕育，古人称其为“水玉”“水精”，珍赏其澄澈之美。月序从天然晶石的色彩与质地出发，以五行为灵感，赋予作品不同的主题与寓意。</p>
          <p>木、火、土、金、水各有特性，也在彼此关联中寻求调和。我们相信，选择与自身相契的晶石，可以成为关照自己、寻找内在平衡的助缘。</p>
          <p>从生辰五行寻找相应的晶石与搭配，也从此刻的心愿出发，留意自己更向往安定、勇气，还是清明。让喜欢的色彩与珍视的寓意，共同融入日常相伴的作品。</p>
          <div className={styles.exploreActions}><StoryLink href="/wuxing">探索五行</StoryLink><StoryLink href="/intentions">探索心意</StoryLink></div>
        </div>
      </section>

      <section className={styles.chakra} aria-labelledby="story-chakra-title">
        <img className={styles.chakraArt} src="/story/chakra-meditation-line.webp" width="700" height="700" alt="简笔线描的打坐人物与沿身体中线排列的七色脉轮标记" loading="lazy" />
        <div className={styles.chakraCopy}>
          <div className={styles.chakraHeading}><p className={styles.overline}>脉轮探索</p><h2 id="story-chakra-title">不同的路径，相通的心意。</h2></div>
          <p className={styles.chakraDescription}>月序怀着开放的心，探索源自南亚宗教与瑜伽传统的脉轮观念。借七种色彩与晶石寓意，关照身心的不同需要，寻找适合自己的平衡。</p>
          <StoryLink href="/chakras">探索七脉轮</StoryLink>
        </div>
      </section>

      <section className={styles.symbols} aria-labelledby="story-symbol-title">
        <div className={styles.symbolHeading}>
          <div><p className={styles.overline}>品牌标识</p><h2 id="story-symbol-title">以月为形，以序为意。</h2></div>
          <p>月，是自然流转的印记；序，是变化之中的协调。<br />一弯月牙、一圈圆环、一条中轴与一点星芒，共同写下月序对自然、秩序与内在平衡的理解。</p>
        </div>
        <div className={styles.symbolGrid}>
          {symbols.map(item => <article key={item.title}><img src={`/story/${item.image}.webp`} alt={item.alt} width="800" height="800" loading="lazy" /><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="story-closing-title">
        <div className={styles.closingIntro}>
          <p className={styles.overline}>继续探索</p>
          <h2 id="story-closing-title">让心意，<span className={styles.titlePhrase}>有一处日常的安放。</span></h2>
          <p>从自然中获得启发，在日常里关照自己。愿月序与你相伴，慢慢寻找属于自己的平衡。</p>
          <div className={styles.closingActions}><StoryLink href="/shop">探索全部作品</StoryLink><StoryLink href="/wuxing">开始五行探索</StoryLink></div>
        </div>
        <section className={styles.diy} aria-labelledby="story-diy-title">
          <p className={styles.overline}>DIY · 自由定制</p>
          <h3 id="story-diy-title">把心意，<span className={styles.titlePhrase}>融入每一处细节。</span></h3>
          <div className={styles.diyCopy}>
            <p>一块木纹、一颗晶石、一抹喜欢的颜色，都是设计的起点。</p>
            <p>以精心设计的器形为基础，材质、色彩与晶石搭配，都可依心意定制。将喜欢的细节与珍视的寓意，搭配成一件愿意日日相伴的作品。</p>
            <p>为自己留一份喜欢，也为在意的人寄一份心意。</p>
            <StoryLink href="/studio">走进 DIY Studio</StoryLink>
          </div>
        </section>
      </section>
    </div>
  );
}
