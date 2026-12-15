export const palette = [
  ['clear','清透白','#eee8dc'],['milk','奶白','#ece1cc'],['pink','柔粉','#e7b5af'],['purple','浅紫','#ac80bd'],['green','浅绿','#a0b6a3'],['blue','雾蓝','#9cb9cb'],['yellow','蜜黄','#dbb262'],['orange','暖橘','#cf9373'],['smoky','烟茶','#857061'],
] as const;
export type Tone = typeof palette[number][0];
export type Size = 's'|'m'|'l';
export const sizes: {id:Size;name:string}[]=[{id:'s',name:'小号'},{id:'m',name:'中号'},{id:'l',name:'大号'}];
export const pots = [
  {id:'tea',name:'花鸟茶盏',cell:0,sizes:['s'],level:54},
  {id:'rustic',name:'粗陶小花盆',cell:1,sizes:['s','m'],level:54},
  {id:'plain',name:'素釉小钵',cell:2,sizes:['s'],level:54},
  {id:'wave',name:'曲线浅钵',cell:3,sizes:['m','l'],level:60},
  {id:'footed',name:'竖纹高脚钵',cell:4,sizes:['m','l'],level:55},
  {id:'black',name:'波口高足盘',cell:5,sizes:['m','l'],level:60},
];
export const plants = ['芒草','蒲苇','永生满天星','仿真绣球花','仿真多肉 · 虹之玉','仿真多肉 · 钱串','仿真多肉 · 洛神','仿真多肉 · 蓝石莲','仿真多肉 · 麦杆','空气凤梨'];
export type Piece = {id:string;kind:'point'|'cluster'|'plant';tone:Tone;plant:number;size:Size;x:number;y:number;rotation:number};
export type Garden = {version:1;size:Size;pot:string;sand:Tone;items:Piece[]};
export const key = (product?:string)=>`lunamoon-photo-garden-${product||'studio'}`;
export function initialGarden(product?:string):Garden {
  const tone:Tone=product==='garden-1'?'green':product==='garden-2'?'pink':product==='garden-3'?'smoky':product==='garden-4'?'clear':'blue';
  return {version:1,size:'m',pot:product==='garden-3'?'black':product==='garden-4'?'footed':'wave',sand:'clear',items:[
    {id:'main',kind:'point',tone:'clear',plant:0,size:'l',x:43,y:-1,rotation:0},
    {id:'second',kind:'point',tone,plant:0,size:'m',x:57,y:1,rotation:0},
    {id:'cluster',kind:'cluster',tone,plant:0,size:'m',x:36,y:4,rotation:0},
    {id:'plant',kind:'plant',tone:'clear',plant:0,size:'m',x:65,y:-1,rotation:0},
  ]};
}
export function titleOf(p:Piece){return p.kind==='plant'?plants[p.plant]:`${palette.find(t=>t[0]===p.tone)?.[1]}${p.kind==='point'?'水晶柱':'晶簇'}`;}
export function validGarden(raw:unknown):raw is Garden {
  if(!raw || typeof raw!=='object')return false;
  const g=raw as Garden;const tones=palette.map(t=>t[0]);
  return g.version===1&&sizes.some(s=>s.id===g.size)&&pots.some(p=>p.id===g.pot&&p.sizes.includes(g.size))&&tones.includes(g.sand)&&Array.isArray(g.items)&&g.items.length<=30&&g.items.every(p=>p&&typeof p.id==='string'&&p.id.length<100&&['point','cluster','plant'].includes(p.kind)&&tones.includes(p.tone)&&Number.isInteger(p.plant)&&p.plant>=0&&p.plant<plants.length&&sizes.some(s=>s.id===p.size)&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Math.abs(p.x-50)<=25&&Math.abs(p.y)<=6&&Number.isFinite(p.rotation)&&Math.abs(p.rotation)<=25)&&new Set(g.items.map(p=>p.id)).size===g.items.length;
}
export function materialList(g:Garden) {
  const tally=new Map<string,number>();g.items.forEach(p=>{const name=`${titleOf(p)} · ${sizes.find(s=>s.id===p.size)?.name}`;tally.set(name,(tally.get(name)||0)+1)});
  return [[`${pots.find(p=>p.id===g.pot)?.name} · ${sizes.find(s=>s.id===g.size)?.name}`,'1件'],[`${palette.find(t=>t[0]===g.sand)?.[1]}晶砂`,'1份'],...Array.from(tally,([name,n])=>[name,`${n}件`])];
}
