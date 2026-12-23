export const moonSizes = [
  {id:'small',name:'小号',diameter:16,description:'书桌与床头的一方月色'},
  {id:'large',name:'大号',diameter:22,description:'玄关与边柜的完整月景'},
] as const;
export const moonPlateColors = [
  {id:'moon-white',name:'月白',sprite:0},
  {id:'celadon',name:'青瓷绿',sprite:1},
  {id:'ivory',name:'暖米色',sprite:2},
  {id:'mist-gray',name:'雾灰色',sprite:3},
] as const;
export const moonCrystals = [
  {id:'clear',name:'白水晶',color:'清透白',sprite:0},
  {id:'citrine',name:'黄水晶',color:'蜜黄色',sprite:1},
  {id:'amethyst',name:'紫水晶',color:'浅紫色',sprite:2},
  {id:'rose',name:'粉晶',color:'柔粉色',sprite:3},
  {id:'fluorite',name:'绿萤石',color:'青绿色',sprite:4},
  {id:'smoky',name:'茶晶',color:'烟茶色',sprite:5},
] as const;
export type MoonDesign={size:typeof moonSizes[number]['id'];plate:typeof moonPlateColors[number]['id'];crystal:typeof moonCrystals[number]['id']};
export const MOON_SAVE_KEY='lunamoon-moon-design-v1';
export function defaultMoon():MoonDesign{return {size:'large',plate:'moon-white',crystal:'citrine'};}
export function readMoonDesign(raw:string|null):MoonDesign|null {
  if(!raw||raw.length>2000)return null;
  try{
    const saved=JSON.parse(raw),d=saved?.version===1?saved.design:null;
    if(!d||!moonSizes.some(s=>s.id===d.size)||!moonPlateColors.some(c=>c.id===d.plate)||!moonCrystals.some(c=>c.id===d.crystal))return null;
    return {size:d.size,plate:d.plate,crystal:d.crystal};
  }catch{return null;}
}
export function writeMoonDesign(design:MoonDesign){return JSON.stringify({version:1,design});}
export type MoonHistory={past:MoonDesign[];present:MoonDesign;future:MoonDesign[]};
export type MoonAction={type:'edit'|'load';design:MoonDesign}|{type:'undo'}|{type:'redo'};
export function moonHistory(state:MoonHistory,action:MoonAction):MoonHistory {
  if(action.type==='load')return {past:[],present:action.design,future:[]};
  if(action.type==='edit')return JSON.stringify(state.present)===JSON.stringify(action.design)?state:{past:[...state.past,state.present].slice(-60),present:action.design,future:[]};
  if(action.type==='undo'&&state.past.length)return {past:state.past.slice(0,-1),present:state.past[state.past.length-1],future:[state.present,...state.future]};
  if(action.type==='redo'&&state.future.length)return {past:[...state.past,state.present],present:state.future[0],future:state.future.slice(1)};
  return state;
}
