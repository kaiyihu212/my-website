'use client';
import {useEffect,useReducer,useRef,useState} from 'react';
import {Check,Download,RotateCcw,Undo2,Redo2,ZoomIn,ZoomOut} from 'lucide-react';
import {CLOCK_SAVE_KEY,clockBoards,clockCrystals,clockFinishes,clockHands,clockStoneShapes,clockHistory,clockMarkerIndices,defaultClock,editClockMarkers,readClockDesign,writeClockDesign,type ClockDesign,type EditScope} from '@/lib/clock-studio';
import ClockArtwork,{ClockBoardArtwork,CrystalArtwork,HandsArtwork} from './ClockArtwork';
import styles from './ClockStudio.module.css';

type Part='board'|'markers'|'hands';
const parts=[{id:'board',number:'01',name:'底板'},{id:'markers',number:'02',name:'晶石刻度'},{id:'hands',number:'03',name:'指针'}] as const;

async function downloadArtwork(svg:SVGSVGElement){
  const copy=svg.cloneNode(true) as SVGSVGElement;
  copy.querySelectorAll('[data-editor-only]').forEach(node=>node.remove());
  copy.querySelectorAll('[tabindex]').forEach(node=>node.removeAttribute('tabindex'));
  const sources=new Map<string,Promise<string>>();
  for(const node of copy.querySelectorAll('image')){
    const href=node.getAttribute('href');if(!href)continue;
    if(!sources.has(href))sources.set(href,fetch(href).then(response=>{if(!response.ok)throw new Error('asset');return response.blob();}).then(blob=>new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(new Error('read'));reader.readAsDataURL(blob);})));
    node.setAttribute('href',await sources.get(href)!);
  }
  copy.setAttribute('width','1800');copy.setAttribute('height','1800');
  const blob=new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml;charset=utf-8'}),source=URL.createObjectURL(blob);
  try {
    const image=new Image();image.src=source;await image.decode();
    const canvas=document.createElement('canvas');canvas.width=1800;canvas.height=1800;
    const context=canvas.getContext('2d');if(!context)throw new Error('canvas');context.drawImage(image,0,0);
    const png=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error('png')),'image/png'));
    const url=URL.createObjectURL(png),link=document.createElement('a');link.href=url;link.download='月序-我的年轮时钟.png';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  } finally {URL.revokeObjectURL(source);}
}

export default function ClockStudio(){
  const [history,dispatch]=useReducer(clockHistory,{past:[],present:defaultClock(),future:[]});
  const design=history.present;
  const [part,setPart]=useState<Part>('markers'),[scope,setScope]=useState<EditScope>('set'),[selected,setSelected]=useState(0),[zoom,setZoom]=useState(100);
  const [message,setMessage]=useState(''),[saved,setSaved]=useState(''),[exporting,setExporting]=useState(false),[ready,setReady]=useState(false);
  const artRef=useRef<SVGSVGElement>(null);
  useEffect(()=>{try{const raw=localStorage.getItem(CLOCK_SAVE_KEY),stored=readClockDesign(raw);if(stored){dispatch({type:'load',design:stored});setSaved(writeClockDesign(stored));setMessage('已载入上次保存的设计。');}}catch{/* Storage may be unavailable in private browsing. */}finally{setReady(true);}},[]);
  const edit=(next:ClockDesign)=>{dispatch({type:'edit',design:next});setMessage('');};
  const indices=clockMarkerIndices(design),selectedIndex=indices.includes(selected)?selected:indices[0];
  const marker=design.markers[selectedIndex],visibleMarkers=indices.map(i=>design.markers[i]),targets=scope==='set'?visibleMarkers:[marker];
  const mixedActive=scope==='set'&&indices.every(i=>design.markers[i].material===defaultClock().markers[i].material);
  const currentPart=parts.find(p=>p.id===part)!;
  function save(){try{const raw=writeClockDesign(design);localStorage.setItem(CLOCK_SAVE_KEY,raw);setSaved(raw);setMessage('设计已保存到此设备，下次打开可继续搭配。');}catch{setMessage('此浏览器无法保存，请下载效果图留存。');}}
  async function download(){if(!artRef.current)return;setExporting(true);setMessage('');try{await downloadArtwork(artRef.current);setMessage('效果图已下载。');}catch{setMessage('效果图下载未完成，请稍后再试。');}finally{setExporting(false);}}
  const isSaved=saved===writeClockDesign(design);
  return <div className={styles.studio}>
    <div className={styles.workspace} inert={!ready}>
      <nav className={styles.parts} aria-label="设计部件"><p className={styles.kicker}>设计部件</p>{parts.map(item=><button key={item.id} aria-pressed={part===item.id} className={part===item.id?styles.activePart:''} onClick={()=>setPart(item.id)}>
        <svg viewBox="0 0 120 100" aria-hidden="true">{item.id==='board'?<ClockBoardArtwork index={clockBoards.find(b=>b.id===design.board)!.sprite} finish={design.finish} width={120} height={100}/>:item.id==='markers'?<>{(['clear','citrine','amethyst','fluorite'] as const).map((material,i)=><CrystalArtwork key={i} marker={{material,shape:'raw'}} x={42+i%2*36} y={32+Math.floor(i/2)*35} size={52}/>)}</>:<HandsArtwork hands={design.hands} id="part-hands" x={60} y={70} scale={.32}/>}</svg>
        <span><small>{item.number}</small>{item.name}</span>
      </button>)}<p className={styles.partNote}>从一片木纹开始，<br/>搭配属于你的日常。</p></nav>

      <section className={styles.preview} aria-label="设计预览">
        <div className={styles.previewHeading}><p className={styles.kicker}>年轮 · MY OWN TIME</p><h2>我的时钟</h2><span>{isSaved?'已保存':'自由搭配，自然成趣'}</span></div>
        <div className={styles.artViewport}><div className={styles.artScale} style={{transform:`scale(${zoom/100})`}}><ClockArtwork artRef={artRef} design={design} selected={part==='markers'&&scope==='single'?selectedIndex:undefined} onSelect={ready?index=>{setPart('markers');setScope('single');setSelected(index);}:undefined}/></div></div>
        <p className={styles.previewNote}>天然木纹与晶石纹理各有差异，效果图呈现搭配与色彩。</p>
        <div className={styles.toolbar} aria-label="设计工具">
          <button aria-label="撤销" disabled={!history.past.length} onClick={()=>{dispatch({type:'undo'});setMessage('');}}><Undo2 size={16}/><span>撤销</span></button>
          <button aria-label="重做" disabled={!history.future.length} onClick={()=>{dispatch({type:'redo'});setMessage('');}}><Redo2 size={16}/><span>重做</span></button>
          <div className={styles.zoom}><button aria-label="缩小预览" disabled={zoom<=75} onClick={()=>setZoom(z=>z-25)}><ZoomOut size={16}/></button><output aria-label="预览比例">{zoom}%</output><button aria-label="放大预览" disabled={zoom>=125} onClick={()=>setZoom(z=>z+25)}><ZoomIn size={16}/></button></div>
          <button aria-label="恢复基础款" onClick={()=>{edit(defaultClock());setZoom(100);}}><RotateCcw size={16}/><span>恢复基础款</span></button>
        </div>
      </section>

      <section className={styles.materials} aria-label="材料选择">
        <div className={styles.materialHeading}><span>{currentPart.number} / MATERIALS</span><h2>{currentPart.name}</h2></div>
        {part==='board'&&<>
          <p className={styles.controlLabel}>底板形状</p><div className={styles.cards}>{clockBoards.map(board=><button key={board.id} aria-pressed={design.board===board.id} onClick={()=>edit({...design,board:board.id})} className={design.board===board.id?styles.chosen:''}><svg viewBox="0 0 160 104" aria-hidden="true"><ClockBoardArtwork index={board.sprite} finish={design.finish} width={160} height={104}/></svg><span>{board.name}</span>{design.board===board.id&&<Check className={styles.check} size={15}/>}</button>)}</div>
          <p className={styles.controlLabel}>表面颜色</p><div className={styles.finishes}>{clockFinishes.map(finish=><button key={finish.id} aria-pressed={design.finish===finish.id} className={design.finish===finish.id?styles.chosen:''} onClick={()=>edit({...design,finish:finish.id})}><svg viewBox="0 0 76 64" aria-hidden="true"><ClockBoardArtwork index={clockBoards.find(b=>b.id===design.board)!.sprite} finish={finish.id} width={76} height={64}/></svg><span>{finish.name}</span></button>)}</div>
          <p className={styles.materialNote}>保留木纹的色彩预览。木切面的轮廓与年轮，每一片都有自己的生长痕迹。</p>
        </>}
        {part==='markers'&&<>
          <fieldset className={styles.countChoice}><legend>晶石数量</legend><div>{([4,12] as const).map(count=><button key={count} aria-pressed={design.markerCount===count} onClick={()=>edit({...design,markerCount:count})}>{count} 颗</button>)}</div><p>{design.markerCount===4?'对应 12、3、6、9 点，留白见木纹。':'十二个整点，各有一颗晶石。'}</p></fieldset>
          <div className={styles.scope} aria-label="刻度调整范围"><button aria-pressed={scope==='set'} onClick={()=>setScope('set')}>整套搭配</button><button aria-pressed={scope==='single'} onClick={()=>setScope('single')}>单颗调整</button></div>
          {scope==='single'&&<div className={styles.single}><label htmlFor="clock-hour">当前刻度</label><select id="clock-hour" value={selectedIndex} onChange={e=>setSelected(Number(e.target.value))}>{indices.map(i=><option key={i} value={i}>{i===0?12:i} 点钟方向</option>)}</select><p>也可以直接点选时钟上的晶石。</p></div>}
          <div className={styles.cards} aria-label="晶石材料">
            <button aria-pressed={mixedActive} disabled={scope==='single'} onClick={()=>edit(editClockMarkers(design,'mixed',scope,selectedIndex))} className={mixedActive?styles.chosen:''}><svg viewBox="0 0 160 104" aria-hidden="true">{(['clear','citrine','amethyst','fluorite'] as const).map((material,i)=><CrystalArtwork key={material} marker={{material,shape:'raw'}} x={60+i%2*41} y={30+Math.floor(i/2)*36} size={60}/>)}</svg><span>混色</span>{mixedActive&&<Check className={styles.check} size={15}/>}</button>
            {clockCrystals.map(crystal=>{const active=targets.every(m=>m.material===crystal.id);return <button key={crystal.id} aria-pressed={active} onClick={()=>edit(editClockMarkers(design,{material:crystal.id},scope,selectedIndex))} className={active?styles.chosen:''}><svg viewBox="0 0 160 104" aria-hidden="true"><CrystalArtwork marker={{material:crystal.id,shape:targets.every(m=>m.shape===marker.shape)?marker.shape:'raw'}} x={80} y={48} size={116}/></svg><span>{crystal.name}</span>{active&&<Check className={styles.check} size={15}/>}</button>;})}
          </div>
          <p className={styles.controlLabel}>晶石形状</p><div className={styles.shapes} aria-label="晶石形状">{clockStoneShapes.map(shape=><button key={shape.id} aria-pressed={targets.every(m=>m.shape===shape.id)} onClick={()=>edit(editClockMarkers(design,{shape:shape.id},scope,selectedIndex))}>{shape.name}</button>)}</div>
        </>}
        {part==='hands'&&<><p className={styles.controlLabel}>材质与颜色</p><div className={styles.cards}>{clockHands.map(hands=><button key={hands.id} aria-pressed={design.hands===hands.id} onClick={()=>edit({...design,hands:hands.id})} className={design.hands===hands.id?styles.chosen:''}><svg viewBox="0 0 160 104" aria-hidden="true"><HandsArtwork hands={hands.id} id={`card-${hands.id}`} x={80} y={75} scale={.36}/></svg><span>{hands.name}</span>{design.hands===hands.id&&<Check className={styles.check} size={15}/>}</button>)}</div><p className={styles.materialNote}>满天星花饰以纤细指针为骨架，点缀少量干花，保留轻盈的线条。</p></>}
        <div className={styles.saveActions}><button className={styles.save} onClick={save}>{isSaved?<><Check size={17}/>已保存设计</>:'保存我的设计'}</button><button className={styles.download} onClick={download} disabled={exporting}><Download size={15}/>{exporting?'正在生成效果图…':'下载效果图'}</button><p className={styles.status} role="status" aria-label="设计状态">{message}</p><p className={styles.deviceNote}>设计保存在当前浏览器，可随时回来继续搭配。</p></div>
      </section>
    </div>
    <div className={styles.summary} aria-label="当前设计材料"><span>我的搭配</span><p>{clockBoards.find(b=>b.id===design.board)!.name} · {clockFinishes.find(f=>f.id===design.finish)!.name} / {design.markerCount} 颗{new Set(visibleMarkers.map(m=>m.material)).size===1?clockCrystals.find(c=>c.id===marker.material)!.name:'混色晶石'} / {clockHands.find(h=>h.id===design.hands)!.name}</p></div>
  </div>;
}
