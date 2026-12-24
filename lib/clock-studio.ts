export const clockBoards = [
  {id:'natural-a', name:'年轮 · 自然木切面', sprite:0},
  {id:'natural-b', name:'原生木切面 · 二', sprite:1},
  {id:'circle', name:'圆形', sprite:2},
  {id:'square', name:'方形', sprite:3},
  {id:'stone', name:'石间 · 天然石纹与木底座', sprite:4},
] as const;
export const clockFinishes = [
  {id:'wood', name:'原木色', color:'#79502f'},
  {id:'ivory', name:'米白色', color:'#e3d5b8'},
  {id:'white', name:'柔白色', color:'#f0ece3'},
  {id:'black', name:'墨黑色', color:'#36332f'},
  {id:'ochre', name:'赭石色', color:'#946445'},
  {id:'grey', name:'岩灰色', color:'#858581'},
] as const;
export const clockStoneSurfaces = [
  {id:'ivory',name:'天然米白石',file:'stone-face.webp'},
  {id:'black',name:'天然黑石',file:'stone-black.webp'},
  {id:'grey',name:'天然灰石',file:'stone-grey.webp'},
] as const;
export const clockCrystals = [
  {id:'clear', name:'白水晶', sprite:0},
  {id:'citrine', name:'黄水晶', sprite:1},
  {id:'amethyst', name:'紫水晶', sprite:2},
  {id:'rose', name:'粉晶', sprite:3},
  {id:'fluorite', name:'绿萤石', sprite:4},
  {id:'smoky', name:'茶晶', sprite:5},
] as const;
export const clockStoneShapes = [
  {id:'raw', name:'天然形', row:0}, {id:'round', name:'圆形', row:1},
  {id:'triangle', name:'三角形', row:2}, {id:'square', name:'方形', row:3},
] as const;
export const clockHands = [
  {id:'gold', name:'金色金属', color:'#bf9654'},
  {id:'silver', name:'银色金属', color:'#adb3b6'},
  {id:'black', name:'黑色金属', color:'#393633'},
  {id:'white', name:'白色金属', color:'#eee9df'},
  {id:'wood', name:'原木指针', color:'#ab7c4b'},
  {id:'flowers', name:'满天星花饰', color:'#d0bb8f'},
] as const;
export type BoardId = typeof clockBoards[number]['id'];
export type FinishId = typeof clockFinishes[number]['id'];
export type CrystalId = typeof clockCrystals[number]['id'];
export type StoneShape = typeof clockStoneShapes[number]['id'];
export type HandsId = typeof clockHands[number]['id'];
export type ClockMarker = {material:CrystalId;shape:StoneShape};
export type ClockModel = 'wood'|'stone';
export type ClockDesign = {model:ClockModel;board:BoardId;finish:FinishId;hands:HandsId;markerCount:4|12;markers:ClockMarker[]};
export type EditScope = 'set'|'single';
export const CLOCK_SAVE_KEY = 'lunamoon-clock-design-v1';
export const STONE_CLOCK_SAVE_KEY = 'lunamoon-stone-clock-design-v1';
const mixed:CrystalId[] = ['clear','citrine','amethyst','fluorite','clear','citrine','amethyst','fluorite','clear','citrine','amethyst','fluorite'];
export function defaultClock(model:ClockModel='wood'):ClockDesign {
  return {model,board:model==='stone'?'stone':'natural-a',finish:model==='stone'?'ivory':'wood',hands:'gold',markerCount:model==='stone'?12:4,markers:mixed.map(material=>({material,shape:'raw'}))};
}
export function clockMarkerIndices(design:ClockDesign):number[] {
  return design.markerCount===4?[0,3,6,9]:Array.from({length:12},(_,i)=>i);
}
export function editClockMarkers(design:ClockDesign,patch:Partial<ClockMarker>|'mixed',scope:EditScope,selected:number):ClockDesign {
  const active=clockMarkerIndices(design);
  return {...design,markers:design.markers.map((marker,i)=>active.includes(i)&&(scope==='set'||i===selected)?{...marker,...(patch==='mixed'?{material:mixed[i]}:patch)}:marker)};
}
export type ClockHistory={past:ClockDesign[];present:ClockDesign;future:ClockDesign[]};
export type ClockAction={type:'edit'|'load';design:ClockDesign}|{type:'undo'}|{type:'redo'};
export function clockHistory(state:ClockHistory,action:ClockAction):ClockHistory {
  if(action.type==='load')return {past:[],present:action.design,future:[]};
  if(action.type==='edit')return JSON.stringify(state.present)===JSON.stringify(action.design)?state:{past:[...state.past,state.present].slice(-60),present:action.design,future:[]};
  if(action.type==='undo'&&state.past.length)return {past:state.past.slice(0,-1),present:state.past[state.past.length-1],future:[state.present,...state.future]};
  if(action.type==='redo'&&state.future.length)return {past:[...state.past,state.present],present:state.future[0],future:state.future.slice(1)};
  return state;
}
const member=(items:readonly {id:string}[],value:unknown)=>items.some(item=>item.id===value);
export function readClockDesign(raw:string|null):ClockDesign|null {
  if(!raw||raw.length>20000)return null;
  try {
    const saved=JSON.parse(raw);
    const d=saved?.version===1?saved.design:null;
    if(!d||!member(clockBoards,d.board)||!member(clockFinishes,d.finish)||!member(clockHands,d.hands)||!Array.isArray(d.markers)||d.markers.length!==12)return null;
    const model=d.model===undefined?'wood':d.model;
    if(model!=='wood'&&model!=='stone')return null;
    if(model==='stone'?(d.board!=='stone'||!member(clockStoneSurfaces,d.finish)):(d.board==='stone'||d.finish==='grey'))return null;
    const markerCount=d.markerCount===undefined?12:d.markerCount;
    if(markerCount!==4&&markerCount!==12)return null;
    if(!d.markers.every((m:ClockMarker)=>m&&member(clockCrystals,m.material)&&member(clockStoneShapes,m.shape)))return null;
    return {model,board:d.board,finish:d.finish,hands:d.hands,markerCount,markers:d.markers.map((m:ClockMarker)=>({material:m.material,shape:m.shape}))};
  } catch {return null;}
}
export function writeClockDesign(design:ClockDesign):string {return JSON.stringify({version:1,design});}

export function clockSurfaceName(design:ClockDesign):string {
  return design.model==='stone'?clockStoneSurfaces.find(s=>s.id===design.finish)!.name:clockFinishes.find(f=>f.id===design.finish)!.name;
}
