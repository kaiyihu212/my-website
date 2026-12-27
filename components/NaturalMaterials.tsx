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
    <div className={styles.materials} data-responsibility-visual="materials">
      <ul className={styles.materialGrid} aria-label="自然材料与特性">
        {materials.map(material => (
          <li className={styles.materialCard} key={material.image}>
            <figure>
              <div className={styles.materialMedia}><img src={`/story/materials/${material.image}.webp`} width="640" height="640" alt={material.alt} loading="lazy" /></div>
              <figcaption><h3>{material.name}</h3><p>{material.feature}</p></figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
