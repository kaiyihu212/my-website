'use client';
import {useEffect,useReducer,useRef,useState} from 'react';
import {Check,Download,RotateCcw,Undo2,Redo2,ZoomIn,ZoomOut} from 'lucide-react';
import {CLOCK_SAVE_KEY,STONE_CLOCK_SAVE_KEY,clockBoards,clockStoneSurfaces,clockSurfaceName,clockCrystals,clockFinishes,clockHands,clockStoneShapes,clockHistory,clockMarkerIndices,defaultClock,editClockMarkers,readClockDesign,writeClockDesign,type ClockDesign,type ClockModel,type EditScope} from '@/lib/clock-studio';
import ClockArtwork,{ClockBoardArtwork,CrystalArtwork,HandsArtwork} from './ClockArtwork';
import styles from './ClockStudio.module.css';
import {downloadStudioArtwork} from '@/lib/studio-export';
import {readStudioCustomization,type AddStudioToBag} from '@/lib/studio-commerce';
import StudioPurchase from './StudioPurchase';

type Part='board'|'markers'|'hands';
const parts=[{id:'board',number:'01',name:'底板'},{id:'markers',number:'02',name:'晶石刻度'},{id:'hands',number:'03',name:'指针'}] as const;


export default function ClockStudio({onAddToBag,model='wood'}:{onAddToBag:AddStudioToBag;model?:ClockModel}){
  const stone=model==='stone',saveKey=stone?STONE_CLOCK_SAVE_KEY:CLOCK_SAVE_KEY;
  const label=(name:string)=>stone?`石间${name}`:name;
  const partItems=parts.map(p=>stone&&p.id==='board'?{...p,name:'表盘与底座'}:p);
  const [history,dispatch]=useReducer(clockHistory,{past:[],present:defaultClock(model),future:[]});
  const design=history.present;
  const [part,setPart]=useState<Part>('markers'),[scope,setScope]=useState<EditScope>('set'),[selected,setSelected]=useState(0),[zoom,setZoom]=useState(100);
  const [message,setMessage]=useState(''),[saved,setSaved]=useState(''),[exporting,setExporting]=useState(false),[ready,setReady]=useState(false);
  const artRef=useRef<SVGSVGElement>(null);
  useEffect(()=>{
    const incoming=readStudioCustomization(new URLSearchParams(window.location.search).get('design'));
    let stored:ClockDesign|null=null;
    try{stored=readClockDesign(localStorage.getItem(saveKey));if(stored?.model!==model)stored=null;if(stored)setSaved(writeClockDesign(stored));}catch{}
    if(incoming?.kind==='clock'&&incoming.design.model===model){dispatch({type:'load',design:incoming.design});setMessage('已载入这份定制设计。');}
    else if(stored){dispatch({type:'load',design:stored});setMessage('已载入上次保存的设计。');}
    setReady(true);
  },[model,saveKey]);
  const edit=(next:ClockDesign)=>{dispatch({type:'edit',design:next});setMessage('');};
  const indices=clockMarkerIndices(design),selectedIndex=indices.includes(selected)?selected:indices[0];
  const marker=design.markers[selectedIndex],visibleMarkers=indices.map(i=>design.markers[i]),targets=scope==='set'?visibleMarkers:[marker];
  const mixedActive=scope==='set'&&indices.every(i=>design.markers[i].material===defaultClock(model).markers[i].material);
  const currentPart=partItems.find(p=>p.id===part)!;
  function save(){try{const raw=writeClockDesign(design);localStorage.setItem(saveKey,raw);setSaved(raw);setMessage('设计已保存到此设备，下次打开可继续搭配。');}catch{setMessage('此浏览器无法保存，请下载效果图留存。');}}
  async function download(){if(!artRef.current)return;setExporting(true);setMessage('');try{await downloadStudioArtwork(artRef.current,stone?'月序-我的石间时钟.png':'月序-我的年轮时钟.png');setMessage('效果图已下载。');}catch{setMessage('效果图下载未完成，请稍后再试。');}finally{setExporting(false);}}
  const isSaved=saved===writeClockDesign(design);
  return <div className={styles.studio}>
    <div className={styles.workspace} inert={!ready}>
      <nav className={styles.parts} aria-label={label('设计部件')}><p className={styles.kicker}>设计部件</p>{partItems.map(item=><button key={item.id} aria-pressed={part===item.id} className={part===item.id?styles.activePart:''} onClick={()=>setPart(item.id)}>
        <svg viewBox="0 0 120 100" aria-hidden="true">{item.id==='board'?<ClockBoardArtwork index={clockBoards.find(b=>b.id===design.board)!.sprite} finish={design.finish} width={120} height={100}/>:item.id==='markers'?<>{(['clear','citrine','amethyst','fluorite'] as const).map((material,i)=><CrystalArtwork key={i} marker={{material,shape:'raw'}} x={42+i%2*36} y={32+Math.floor(i/2)*35} size={52}/>)}</>:<HandsArtwork hands={design.hands} id={`${model}-part-hands`} x={60} y={70} scale={.32}/>}</svg>
        <span><small>{item.number}</small>{item.name}</span>
      </button>)}<p className={styles.partNote}>{stone?'以石纹留住时间，':'从一片木纹开始，'}<br/>搭配属于你的日常。</p></nav>

      <section className={styles.preview} aria-label={label('设计预览')}>
        <div className={styles.previewHeading}><p className={styles.kicker}>{stone?'石间':'年轮'} · MY OWN TIME</p><h2>{stone?'我的石间':'我的时钟'}</h2><span>{isSaved?'已保存':'自由搭配，自然成趣'}</span></div>
        <div className={styles.artViewport}><div className={styles.artScale} style={{transform:`scale(${zoom/100})`}}><ClockArtwork artRef={artRef} design={design} selected={part==='markers'&&scope==='single'?selectedIndex:undefined} onSelect={ready?index=>{setPart('markers');setScope('single');setSelected(index);}:undefined}/></div></div>
        <p className={styles.previewNote}>{stone?'天然石纹与晶石纹理各有差异，效果图呈现搭配与色彩。':'天然木纹与晶石纹理各有差异，效果图呈现搭配与色彩。'}</p>
        <div className={styles.toolbar} aria-label={label('设计工具')}>
          <button aria-label={label('撤销')} disabled={!history.past.length} onClick={()=>{dispatch({type:'undo'});setMessage('');}}><Undo2 size={16}/><span>撤销</span></button>
          <button aria-label={label('重做')} disabled={!history.future.length} onClick={()=>{dispatch({type:'redo'});setMessage('');}}><Redo2 size={16}/><span>重做</span></button>
          <div className={styles.zoom}><button aria-label={label('缩小预览')} disabled={zoom<=75} onClick={()=>setZoom(z=>z-25)}><ZoomOut size={16}/></button><output aria-label={label('预览比例')}>{zoom}%</output><button aria-label={label('放大预览')} disabled={zoom>=125} onClick={()=>setZoom(z=>z+25)}><ZoomIn size={16}/></button></div>
          <button aria-label={label('恢复基础款')} onClick={()=>{edit(defaultClock(model));setZoom(100);}}><RotateCcw size={16}/><span>恢复基础款</span></button>
        </div>
      </section>

      <section className={styles.materials} aria-label={label('材料选择')}>
        <div className={styles.materialHeading}><span>{currentPart.number} / MATERIALS</span><h2>{currentPart.name}</h2></div>
        {part==='board'&&stone&&<><svg viewBox="0 0 160 140" role="img" aria-label="石间天然石纹表盘与木底座"><ClockBoardArtwork index={4} finish={design.finish} width={160} height={140}/></svg><p className={styles.controlLabel}>天然石板</p><div className={styles.cards} aria-label="石板材质">{clockStoneSurfaces.map(surface=><button key={surface.id} aria-pressed={design.finish===surface.id} onClick={()=>edit({...design,finish:surface.id})} className={design.finish===surface.id?styles.chosen:''}><svg viewBox="0 0 160 104" aria-hidden="true"><ClockBoardArtwork index={4} finish={surface.id} width={160} height={104}/></svg><span>{surface.name}</span>{design.finish===surface.id&&<Check className={styles.check} size={15}/>}</button>)}</div><p className={styles.materialNote}>三种天然石色，保留矿物颗粒、细微纹理与不规则边缘，搭配深色木底座。每一块石板的纹路各有不同。</p></>}
        {part==='board'&&!stone&&<>
          <p className={styles.controlLabel}>底板形状</p><div className={styles.cards}>{clockBoards.filter(b=>b.id!=='stone').map(board=><button key={board.id} aria-pressed={design.board===board.id} onClick={()=>edit({...design,board:board.id})} className={design.board===board.id?styles.chosen:''}><svg viewBox="0 0 160 104" aria-hidden="true"><ClockBoardArtwork index={board.sprite} finish={design.finish} width={160} height={104}/></svg><span>{board.name}</span>{design.board===board.id&&<Check className={styles.check} size={15}/>}</button>)}</div>
          <p className={styles.controlLabel}>表面颜色</p><div className={styles.finishes}>{clockFinishes.filter(f=>f.id!=='grey').map(finish=><button key={finish.id} aria-pressed={design.finish===finish.id} className={design.finish===finish.id?styles.chosen:''} onClick={()=>edit({...design,finish:finish.id})}><svg viewBox="0 0 76 64" aria-hidden="true"><ClockBoardArtwork index={clockBoards.find(b=>b.id===design.board)!.sprite} finish={finish.id} width={76} height={64}/></svg><span>{finish.name}</span></button>)}</div>
          <p className={styles.materialNote}>保留木纹的色彩预览。木切面的轮廓与年轮，每一片都有自己的生长痕迹。</p>
        </>}
        {part==='markers'&&<>
          <fieldset className={styles.countChoice}><legend>晶石数量</legend><div>{([4,12] as const).map(count=><button key={count} aria-pressed={design.markerCount===count} onClick={()=>edit({...design,markerCount:count})}>{count} 颗</button>)}</div><p>{design.markerCount===4?'对应 12、3、6、9 点，留白见纹理。':'十二个整点，各有一颗晶石。'}</p></fieldset>
          <div className={styles.scope} aria-label={label('刻度调整范围')}><button aria-pressed={scope==='set'} onClick={()=>setScope('set')}>整套搭配</button><button aria-pressed={scope==='single'} onClick={()=>setScope('single')}>单颗调整</button></div>
          {scope==='single'&&<div className={styles.single}><label htmlFor={`${model}-clock-hour`}>当前刻度</label><select id={`${model}-clock-hour`} value={selectedIndex} onChange={e=>setSelected(Number(e.target.value))}>{indices.map(i=><option key={i} value={i}>{i===0?12:i} 点钟方向</option>)}</select><p>也可以直接点选时钟上的晶石。</p></div>}
          <div className={styles.cards} aria-label={label('晶石材料')}>
            <button aria-pressed={mixedActive} disabled={scope==='single'} onClick={()=>edit(editClockMarkers(design,'mixed',scope,selectedIndex))} className={mixedActive?styles.chosen:''}><svg viewBox="0 0 160 104" aria-hidden="true">{(['clear','citrine','amethyst','fluorite'] as const).map((material,i)=><CrystalArtwork key={material} marker={{material,shape:'raw'}} x={60+i%2*41} y={30+Math.floor(i/2)*36} size={60}/>)}</svg><span>混色</span>{mixedActive&&<Check className={styles.check} size={15}/>}</button>
            {clockCrystals.map(crystal=>{const active=targets.every(m=>m.material===crystal.id);return <button key={crystal.id} aria-pressed={active} onClick={()=>edit(editClockMarkers(design,{material:crystal.id},scope,selectedIndex))} className={active?styles.chosen:''}><svg viewBox="0 0 160 104" aria-hidden="true"><CrystalArtwork marker={{material:crystal.id,shape:targets.every(m=>m.shape===marker.shape)?marker.shape:'raw'}} x={80} y={48} size={116}/></svg><span>{crystal.name}</span>{active&&<Check className={styles.check} size={15}/>}</button>;})}
          </div>
          <p className={styles.controlLabel}>晶石形状</p><div className={styles.shapes} aria-label={label('晶石形状')}>{clockStoneShapes.map(shape=><button key={shape.id} aria-pressed={targets.every(m=>m.shape===shape.id)} onClick={()=>edit(editClockMarkers(design,{shape:shape.id},scope,selectedIndex))}>{shape.name}</button>)}</div>
        </>}
        {part==='hands'&&<><p className={styles.controlLabel}>材质与颜色</p><div className={styles.cards}>{clockHands.map(hands=><button key={hands.id} aria-pressed={design.hands===hands.id} onClick={()=>edit({...design,hands:hands.id})} className={design.hands===hands.id?styles.chosen:''}><svg viewBox="0 0 160 104" aria-hidden="true"><HandsArtwork hands={hands.id} id={`${model}-card-${hands.id}`} x={80} y={75} scale={.36}/></svg><span>{hands.name}</span>{design.hands===hands.id&&<Check className={styles.check} size={15}/>}</button>)}</div><p className={styles.materialNote}>满天星花饰以纤细指针为骨架，点缀少量干花，保留轻盈的线条。</p></>}
        <StudioPurchase customization={{version:1,kind:'clock',design}} onAdd={onAddToBag} ready={ready}/>
        <div className={styles.saveActions}><button className={styles.save} onClick={save}>{isSaved?<><Check size={17}/>已保存设计</>:'保存我的设计'}</button><button className={styles.download} onClick={download} disabled={exporting}><Download size={15}/>{exporting?'正在生成效果图…':'下载效果图'}</button><p className={styles.status} role="status" aria-label={label('设计状态')}>{message}</p><p className={styles.deviceNote}>设计保存在当前浏览器，可随时回来继续搭配。</p></div>
      </section>
    </div>
    <div className={styles.summary} aria-label={label('当前设计材料')}><span>我的搭配</span><p>{clockBoards.find(b=>b.id===design.board)!.name} · {clockSurfaceName(design)} / {design.markerCount} 颗{new Set(visibleMarkers.map(m=>m.material)).size===1?clockCrystals.find(c=>c.id===marker.material)!.name:'混色晶石'} / {clockHands.find(h=>h.id===design.hands)!.name}</p></div>
  </div>;
}
