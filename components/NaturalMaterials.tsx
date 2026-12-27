import styles from "./NaturalMaterials.module.css";

const materials = [
  { image: "walnut", name: "黑胡桃木", feature: "天然木纹，温润触感", alt: "保留天然边缘与生长纹理的胡桃木切片" },
  { image: "crystal", name: "天然晶石", feature: "自然色泽，独特晶理", alt: "清透与淡绿色的不规则晶石原石" },
  { image: "marble", name: "大理石", feature: "纹理各异，细腻石质", alt: "带自然纹理的灰白大理石片" },
  { image: "babys-breath", name: "满天星花束", feature: "细枝小花，轻盈点缀", alt: "细枝与白色小花组成的满天星花束" },
  { image: "strawflower", name: "麦秆菊花束", feature: "花瓣层叠，柔和色彩", alt: "淡黄色纸质花瓣的麦秆菊花束" },
  { image: "air-plant", name: "空气凤梨", feature: "银绿叶色，舒展形态", alt: "银绿色叶片自然舒展的空气凤梨" },
];

export default function NaturalMaterials() {
  return (
    <section className={styles.materials} aria-labelledby="responsibility-material-gallery-title" data-responsibility-visual="materials">
      <div className={styles.materialCopy}>
        <p className={styles.overline}>材质甄选</p>
        <h3 id="responsibility-material-gallery-title">取材自然，珍惜各自的本真。</h3>
        <p>从晶石的天然纹理，到木材的生长痕迹，再到石材的色泽与肌理，每一种材料都承载着自然赋予的独特特征。</p>
        <p>月序珍视这些未经刻意复制的差异，也关注材料背后的来源与使用方式。我们以审慎的选择为起点，在尊重天然质感的同时，探索更透明、负责任的材料采购方式。</p>
      </div>
      <ul className={styles.materialGrid} aria-label="自然材料与特性">
        {materials.map(material => (
          <li className={styles.materialCard} key={material.image}>
            <figure>
              <div className={styles.materialMedia}><img src={`/story/materials/${material.image}.webp`} width="640" height="640" alt={material.alt} loading="lazy" /></div>
              <figcaption><h4>{material.name}</h4><p>{material.feature}</p></figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
