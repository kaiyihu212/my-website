import { elementStories, type ElementName } from './bazi';
import { products, type Product } from './data';

/** Colour and styling associations, not a full-chart suitability calculation. */
export function recommendationsFor(element: ElementName) {
  const matches = products.filter(product => product.mainWuXing ? product.mainWuXing===element : elementStories[element].materials.includes(product.material.split(' · ')[0]));
  return {
    wearable: matches.filter(product => ['bracelet', 'necklace', 'earrings'].includes(product.category)),
    home: matches.filter(product => ['sphere', 'ornament', 'garden', 'clock', 'moon-decor'].includes(product.category)),
  };
}

export function wearingReason(product: Product, element: ElementName) {
  const styles: Record<string, string> = {
    bracelet: '适合单独佩戴，也可与简洁腕表搭配。',
    necklace: '细链搭配晶石，为领口与日常穿搭增添细节。',
    earrings: product.earringType === '耳钉' ? '小巧贴耳，适合偏爱简洁风格的日常佩戴。' : '轻盈垂坠，为耳畔留下一抹自然色泽。',
  };
  return `${product.material.split(' · ')[0]}的色泽呼应${element}行色彩主题，${styles[product.category] || '为生活空间添一份自然。'}`;
}
