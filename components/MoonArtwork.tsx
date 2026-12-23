'use client';
import {useId} from 'react';
import {moonCrystals,moonPlateColors,moonSizes,type MoonDesign} from '@/lib/moon-studio';

const sheets={
  plates:{file:'plates.webp',width:1448,height:1086,rects:[[135,16,499,507],[793,17,497,507],[133,560,500,508],[791,560,499,508]]},
  crystals:{file:'crystals.webp',width:1536,height:1024,rects:[[89,71,350,372],[572,70,359,373],[1059,70,365,373],[89,561,354,376],[573,561,359,378],[1056,559,369,376]]},
  stand:{file:'stand.webp',width:2172,height:724,rects:[[266,83,1637,571]]},
};
export function MoonSprite({kind,index=0,x=0,y=0,width=100,height=100}:{kind:keyof typeof sheets;index?:number;x?:number;y?:number;width?:number;height?:number}){
  const sheet=sheets[kind];
  return <svg x={x} y={y} width={width} height={height} viewBox={sheet.rects[index].join(' ')} preserveAspectRatio="xMidYMid meet" overflow="hidden"><image href={`/moon-studio/${sheet.file}`} width={sheet.width} height={sheet.height}/></svg>;
}
export function MoonObject({design,x=0,y=0,size=600}:{design:MoonDesign;x?:number;y?:number;size?:number}){
  const plate=moonPlateColors.find(c=>c.id===design.plate)!,crystal=moonCrystals.find(c=>c.id===design.crystal)!;
  return <g data-moon-object="true" transform={`translate(${x} ${y}) scale(${size/600})`}>
    <MoonSprite kind="plates" index={plate.sprite} x={70} y={45} width={460} height={460}/>
    <MoonSprite kind="crystals" index={crystal.sprite} x={104} y={255} width={155} height={185}/>
    <MoonSprite kind="stand" x={140} y={435} width={320} height={135}/>
  </g>;
}
export default function MoonArtwork({design,artRef,compact=false}:{design:MoonDesign;artRef?:React.Ref<SVGSVGElement>;compact?:boolean}){
  const id=useId().replace(/:/g,''),diameter=moonSizes.find(s=>s.id===design.size)!.diameter,scale=diameter/22;
  const x=300-300*scale,y=555-555*scale;
  return <svg ref={artRef} xmlns="http://www.w3.org/2000/svg" viewBox={compact?(design.size==='small'?'95 165 410 410':'20 20 560 560'):'0 0 600 600'} role="img" aria-label="月映设计效果图" data-size={design.size} data-diameter={diameter} data-plate={design.plate} data-crystal={design.crystal} data-layout="moon-cloud-crescent">
    <defs><radialGradient id={`${id}-ground`}><stop stopColor="#745c3e" stopOpacity=".17"/><stop offset="1" stopColor="#745c3e" stopOpacity="0"/></radialGradient></defs>
    <rect width="600" height="600" fill="#f6f1e9"/>
    <ellipse cx="300" cy="554" rx={205*scale} ry="20" fill={`url(#${id}-ground)`}/>
    <MoonObject design={design} x={x} y={y} size={600*scale}/>
    <g data-editor-only="true" fill="#907c64" stroke="#b9a58b" strokeWidth=".8"><path d={`M${300-230*scale} 581 H${300+230*scale} M${300-230*scale} 576 V586 M${300+230*scale} 576 V586`}/><rect x="257" y="570" width="86" height="24" fill="#f6f1e9" stroke="none"/><text x="300" y="586" textAnchor="middle" stroke="none" fontSize="12" fontFamily="sans-serif">直径 {diameter} cm</text></g>
  </svg>;
}
