import styles from "./PackagingVisual.module.css";

const parts = ["首饰盒", "首饰收纳袋", "材质说明卡", "产品护理卡", "运输包装"];

export default function PackagingVisual() {
  return (
    <figure className={styles.figure} aria-label="月序包装系统" data-responsibility-visual="packaging">
      <div className={styles.scene}>
        <img className={styles.photograph} src="/responsibility/packaging-system.webp" width="1440" height="1080" alt="奶油白首饰盒、织物收纳袋、两张说明卡与带纸质缓冲结构的运输盒平铺展示" loading="lazy" />
        <div className={styles.imprints} aria-hidden="true">
          <img className={`${styles.brandMark} ${styles.boxMark}`} src="/logos/horizontal.svg" alt="" width="300" height="105" />
          <img className={`${styles.brandMark} ${styles.pouchMark}`} src="/logos/horizontal.svg" alt="" width="300" height="105" />
          <img className={`${styles.brandMark} ${styles.shippingMark}`} src="/logos/horizontal.svg" alt="" width="300" height="105" />
          <div className={`${styles.printedCard} ${styles.materialCard}`}>
            <img src="/logos/icon.svg" alt="" width="48" height="48" />
            <strong>材质说明</strong>
            <span>天然晶石 · 月序作品</span>
            <span>自然色泽与纹理<br />珍惜每一份不同</span>
          </div>
          <div className={`${styles.printedCard} ${styles.careCard}`}>
            <img src="/logos/icon.svg" alt="" width="48" height="48" />
            <strong>产品护理</strong>
            <span>轻柔擦拭 · 分开收纳</span>
            <span>按材质妥善保存<br />让喜爱长久相伴</span>
          </div>
        </div>
      </div>
      <figcaption>
        <p>月序包装系统设计</p>
        <ul aria-label="五种包装组件">{parts.map(part => <li key={part}>{part}</li>)}</ul>
      </figcaption>
    </figure>
  );
}
