import type {Product} from './data';
export const gardenSeries = [
  {id:'wuxing',name:'五行系列',description:'木、火、土、金、水五种意境，统一以奶白竖纹高脚盆承接晶石的自然形态。',representative:'garden-1',count:5},
  {id:'yulan',name:'玉岚',description:'透光温润的奶白器皿与白、青绿晶石相映。宽口浅盆与圆润小碗，各成一景。',representative:'garden-yulan-large',count:2},
  {id:'youhua',name:'釉华',description:'墨褐、青蓝、琥珀棕、酒红四种花口茶盏，搭配晶簇、空气凤梨与干花。',representative:'garden-youhua-amber',count:4},
] as const;
export function seriesFor(p:Product){return gardenSeries.find(s=>s.id===p.gardenSeries);}
