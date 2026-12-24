'use client';
import {useId} from 'react';
import {clockBoards,clockStoneSurfaces,clockCrystals,clockFinishes,clockHands,clockStoneShapes,clockMarkerIndices,type ClockDesign,type ClockMarker,type HandsId,type FinishId} from '@/lib/clock-studio';

const atlases={boards:{file:'boards.webp',cols:2,rows:2,width:1536,height:1024},stones:{file:'stones.webp',cols:6,rows:4,width:1536,height:1024},flowers:{file:'flowerhands.webp',cols:2,rows:1,width:1254,height:1254}};
const boardRects=[[160,0,512,512],[848,0,512,512],[160,512,512,512],[848,512,512,512]];
const flowerRects=[[205,400,250,854],[767,0,250,1254]];
function markerPosition(design:ClockDesign,index:number){
  // Keep each marker on its hour ray while allowing for the natural slab's narrow shoulders.
  const radii=[197,180,140,190,185,200,197,185,190,190,130,115];
  const radius=design.model==='stone'?168:design.board==='natural-a'&&design.markerCount===12?radii[index]:197;
  const angle=index*Math.PI/6;
  return {x:300+Math.sin(angle)*radius,y:(design.model==='stone'?252:285)-Math.cos(angle)*radius};
}
export function ClockSprite({kind,index,finish='ivory',x=0,y=0,width=100,height=100}:{kind:keyof typeof atlases;finish?:FinishId;index:number;x?:number;y?:number;width?:number;height?:number}){
  if(kind==='boards'&&index===4)return <svg x={x} y={y} width={width} height={height} viewBox="0 0 1024 1024" preserveAspectRatio="xMidYMid meet" overflow="hidden"><image href={`/clock-studio/${clockStoneSurfaces.find(s=>s.id===finish)?.file??'stone-face.webp'}`} width="1024" height="1024"/></svg>;
  if(kind==='boards'&&index===0)return <svg x={x} y={y} width={width} height={height} viewBox="0 0 1254 1254" preserveAspectRatio="xMidYMid meet" overflow="hidden"><image href="/clock-studio/natural-walnut.webp" width="1254" height="1254"/></svg>;
  const a=atlases[kind],cw=a.width/a.cols,ch=a.height/a.rows;
  const rect=kind==='boards'?boardRects[index]:kind==='flowers'?flowerRects[index]:[index%a.cols*cw,Math.floor(index/a.cols)*ch,cw,ch];
  return <svg x={x} y={y} width={width} height={height} viewBox={rect.join(' ')} preserveAspectRatio="xMidYMid meet" overflow="hidden"><image href={`/clock-studio/${a.file}`} width={a.width} height={a.height}/></svg>;
}
export function CrystalArtwork({marker,x=0,y=0,size=100,rotation=0}:{marker:ClockMarker;x?:number;y?:number;size?:number;rotation?:number}){
  const col=clockCrystals.find(c=>c.id===marker.material)!.sprite,row=clockStoneShapes.find(s=>s.id===marker.shape)!.row;
  return <g transform={`translate(${x} ${y}) rotate(${rotation})`}><ClockSprite kind="stones" index={row*6+col} x={-size/2} y={-size/2} width={size} height={size}/></g>;
}
export function ClockBoardArtwork({index,finish,x=0,y=0,width=100,height=100}:{index:number;finish:FinishId;x?:number;y?:number;width?:number;height?:number}){
  const id=useId().replace(/:/g,''),color=clockFinishes.find(f=>f.id===finish)!.color;
  const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255),strength=finish==='black'?.24:.28;
  const matrix=rgb.flatMap((channel)=>[.2126*strength,.7152*strength,.0722*strength,0,channel-.63*strength]).concat([0,0,0,1,0]).join(' ');
  if(index===4)return <ClockSprite kind="boards" index={index} finish={finish} x={x} y={y} width={width} height={height}/>;
  return <><defs><filter id={`${id}-finish`} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values={matrix}/></filter></defs><g filter={finish==='wood'?undefined:`url(#${id}-finish)`}><ClockSprite kind="boards" index={index} x={x} y={y} width={width} height={height}/></g></>;
}
export function HandsArtwork({hands,id,x=300,y=300,scale=1}:{hands:HandsId;id:string;x?:number;y?:number;scale?:number}){
  const color=clockHands.find(h=>h.id===hands)!.color;
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <defs><linearGradient id={`${id}-metal`} x1="0" x2="1"><stop stopColor={color}/><stop offset=".45" stopColor={hands==='black'?'#67635d':'#fff6dc'}/><stop offset=".65" stopColor={color}/><stop offset="1" stopColor={hands==='white'?'#bbb4a7':'#6d583d'}/></linearGradient><radialGradient id={`${id}-cap`} cx=".35" cy=".25"><stop stopColor={hands==='black'?'#706b61':'#f5e6be'}/><stop offset="1" stopColor={color}/></radialGradient></defs>
    {hands==='flowers'?<><g transform="rotate(-55)"><ClockSprite kind="flowers" index={0} x={-47} y={-150} width={94} height={167}/></g><g transform="rotate(60)"><ClockSprite kind="flowers" index={1} x={-47} y={-192} width={94} height={213}/></g></>:<>
      <path transform="rotate(-55)" d="M-3 12 L-6 -32 L-4 -120 L0 -151 L4 -120 L6 -32 L3 12 Z" fill={`url(#${id}-metal)`} stroke={color} strokeWidth=".6"/>
      <path transform="rotate(60)" d="M-2 13 L-4 -35 L-2.5 -175 L0 -199 L2.5 -175 L4 -35 L2 13 Z" fill={`url(#${id}-metal)`} stroke={color} strokeWidth=".5"/>
    </>}
    <circle r="10" fill={`url(#${id}-cap)`} stroke={color} strokeWidth="1.3"/><circle r="6.7" fill="none" stroke="#fff9e2" strokeOpacity=".35"/>
  </g>;
}
export default function ClockArtwork({design,selected,onSelect,artRef}:{design:ClockDesign;selected?:number;onSelect?:(index:number)=>void;artRef?:React.Ref<SVGSVGElement>}){
  const id=useId().replace(/:/g,''),board=clockBoards.find(b=>b.id===design.board)!,indices=clockMarkerIndices(design);
  return <svg ref={artRef} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" role="group" aria-label={design.model==='stone'?'石间设计效果图':'时钟设计效果图'} data-model={design.model} data-board={design.board} data-finish={design.finish} data-hands={design.hands} data-marker-count={design.markerCount}>
    <defs><filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#4e321c" floodOpacity=".26"/></filter><radialGradient id={`${id}-ground`}><stop stopColor="#856a4c" stopOpacity=".19"/><stop offset="1" stopColor="#856a4c" stopOpacity="0"/></radialGradient></defs>
    <rect width="600" height="600" fill="#f6f1e9"/>
    <ellipse cx="300" cy="556" rx="229" ry="26" fill={`url(#${id}-ground)`}/>
    <g filter={`url(#${id}-shadow)`}><ClockBoardArtwork index={board.sprite} finish={design.finish} x={10} y={0} width={580} height={580}/></g>
    {indices.map(i=>{
      const marker=design.markers[i],{x,y}=markerPosition(design,i);
      return <g key={i} transform={`translate(${x} ${y})`} data-marker={i} data-material={marker.material} data-shape={marker.shape}>
        <g filter={`url(#${id}-shadow)`}><CrystalArtwork marker={marker} size={62} rotation={marker.shape==='raw'?[-12,17,-6,24,5,-20,10,-13,21,-4,12,-18][i]:0}/></g>
        {selected===i&&<circle data-editor-only="true" r="31" fill="none" stroke="#8b6841" strokeWidth="1.6" strokeDasharray="3 3"/>}
      </g>;
    })}
    <g filter={`url(#${id}-shadow)`}><HandsArtwork hands={design.hands} id={id} x={300} y={design.model==='stone'?252:285} scale={design.model==='stone'?.76:design.board==='natural-a'?.82:1}/></g>
    {onSelect&&indices.map(i=>{const {x,y}=markerPosition(design,i);return <circle key={i} data-editor-only="true" cx={x} cy={y} r="49" fill="transparent" className="clock-marker-target" role="button" tabIndex={0} aria-label={`选择${i===0?12:i}点刻度`} aria-pressed={selected===i} onClick={()=>onSelect(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(i);}}} style={{cursor:'pointer',outline:'none'}}/>;})}
  </svg>;
}
