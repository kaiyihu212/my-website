import {products,type Product} from './data';
import {clockBoards,clockCrystals,clockFinishes,clockHands,clockMarkerIndices,clockStoneShapes,readClockDesign,type ClockDesign} from './clock-studio';
import {moonCrystals,moonPlateColors,moonSizes,readMoonDesign,type MoonDesign} from './moon-studio';

export type StudioCustomization={version:1;kind:'clock';design:ClockDesign}|{version:1;kind:'moon';design:MoonDesign};
export type StudioAddResult={ok:boolean;message:string};
export type AddStudioToBag=(customization:StudioCustomization)=>StudioAddResult;
export const STUDIO_IDS={clock:'custom-clock',stone:'custom-stone',moon:'custom-moon'} as const;
export const studioPrices={clock:628,stone:688,moon:{small:398,large:598}} as const;

export function parseStudioCustomization(value:unknown):StudioCustomization|null {
  if(!value||typeof value!=='object')return null;
  try{
    const raw=value as {version?:unknown;kind?:unknown;design?:unknown};
    if(raw.version!==1)return null;
    const json=JSON.stringify({version:1,design:raw.design});
    if(raw.kind==='clock'){const design=readClockDesign(json);return design?{version:1,kind:'clock',design}:null;}
    if(raw.kind==='moon'){const design=readMoonDesign(json);return design?{version:1,kind:'moon',design}:null;}
  }catch{}
  return null;
}
export function readStudioCustomization(raw:string|null):StudioCustomization|null {
  if(!raw||raw.length>20000)return null;
  try{return parseStudioCustomization(JSON.parse(raw));}catch{return null;}
}
export function customizationKey(c:StudioCustomization):string {
  if(c.kind==='moon')return JSON.stringify([c.kind,c.design.size,c.design.plate,c.design.crystal]);
  const d=c.design;
  return JSON.stringify([c.kind,d.board,d.finish,d.hands,d.markerCount,clockMarkerIndices(d).map(i=>[i,d.markers[i].material,d.markers[i].shape])]);
}
export function customizationProductId(c:StudioCustomization):string {
  return c.kind==='clock'&&c.design.model==='stone'?STUDIO_IDS.stone:STUDIO_IDS[c.kind];
}
export function customizationPrice(c:StudioCustomization):number {
  return c.kind==='clock'?(c.design.model==='stone'?studioPrices.stone:studioPrices.clock):studioPrices.moon[c.design.size];
}
export function customizationHref(c:StudioCustomization):string {
  return `${c.kind==='clock'?(c.design.model==='stone'?'/studio/stone':'/studio'):'/studio/moon'}?design=${encodeURIComponent(JSON.stringify(c))}`;
}
export function customProduct(c:StudioCustomization):Product {
  const base=products.find(p=>p.id===(c.kind==='clock'?(c.design.model==='stone'?'clock-stone':'clock-wood'):'moon-decor'))!;
  return {...base,id:customizationProductId(c),name:c.kind==='clock'?(c.design.model==='stone'?'石间 · 专属定制桌面时钟':'年轮 · 专属定制时钟'):'月映 · 专属定制装饰',price:customizationPrice(c),sizes:[customizationKey(c)]};
}
export function customizationSummary(c:StudioCustomization):string {
  if(c.kind==='moon'){
    const d=c.design,size=moonSizes.find(s=>s.id===d.size)!,plate=moonPlateColors.find(p=>p.id===d.plate)!,crystal=moonCrystals.find(s=>s.id===d.crystal)!;
    return `${size.name} · 直径 ${size.diameter} cm / ${plate.name}盘 / ${crystal.name}`;
  }
  const d=c.design,indices=clockMarkerIndices(d),materials=new Set(indices.map(i=>d.markers[i].material));
  const crystal=materials.size===1?clockCrystals.find(s=>s.id===d.markers[indices[0]].material)!.name:'混色晶石';
  return `${clockBoards.find(b=>b.id===d.board)!.name} / ${clockFinishes.find(f=>f.id===d.finish)!.name} / ${d.markerCount} 颗${crystal} / ${clockHands.find(h=>h.id===d.hands)!.name}`;
}
export function customizationDetails(c:StudioCustomization):[string,string][] {
  if(c.kind==='moon'){
    const d=c.design,size=moonSizes.find(s=>s.id===d.size)!;
    return [['尺寸',`${size.name} · 直径 ${size.diameter} cm`],['盘色',moonPlateColors.find(p=>p.id===d.plate)!.name],['晶石',moonCrystals.find(p=>p.id===d.crystal)!.name],['布局','经典月相、云纹与金色弧线']];
  }
  const d=c.design;
  return [['底板',clockBoards.find(b=>b.id===d.board)!.name],['表面颜色',clockFinishes.find(f=>f.id===d.finish)!.name],['晶石数量',`${d.markerCount} 颗`],...clockMarkerIndices(d).map((i):[string,string]=>[`${i===0?12:i} 点刻度`,`${clockCrystals.find(s=>s.id===d.markers[i].material)!.name} · ${clockStoneShapes.find(s=>s.id===d.markers[i].shape)!.name}`]),['指针',clockHands.find(h=>h.id===d.hands)!.name]];
}
