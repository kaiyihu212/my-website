'use client';
import {useEffect,useReducer,useRef,useState} from 'react';
import {Check,Download,RotateCcw,Undo2,Redo2,ZoomIn,ZoomOut} from 'lucide-react';
import {MOON_SAVE_KEY,defaultMoon,moonCrystals,moonHistory,moonPlateColors,moonSizes,readMoonDesign,writeMoonDesign,type MoonDesign} from '@/lib/moon-studio';
import {downloadStudioArtwork} from '@/lib/studio-export';
import MoonArtwork,{MoonObject,MoonSprite} from './MoonArtwork';
import styles from './ClockStudio.module.css';
import {readStudioCustomization,type AddStudioToBag} from '@/lib/studio-commerce';
import StudioPurchase from './StudioPurchase';

type Part='size'|'plate'|'crystal';
const parts=[{id:'size',number:'01',name:'盘子大小'},{id:'plate',number:'02',name:'盘子颜色'},{id:'crystal',number:'03',name:'晶石颜色'}] as const;

export default function MoonStudio({onAddToBag}:{onAddToBag:AddStudioToBag}){
  const [history,dispatch]=useReducer(moonHistory,{past:[],present:defaultMoon(),future:[]});
  const design=history.present;
  const [part,setPart]=useState<Part>('plate'),[zoom,setZoom]=useState(100),[saved,setSaved]=useState(''),[message,setMessage]=useState(''),[ready,setReady]=useState(false),[exporting,setExporting]=useState(false);
  const artRef=useRef<SVGSVGElement>(null);
  useEffect(()=>{
    const incoming=readStudioCustomization(new URLSearchParams(window.location.search).get('design'));
    let stored:MoonDesign|null=null;
    try{stored=readMoonDesign(localStorage.getItem(MOON_SAVE_KEY));if(stored)setSaved(writeMoonDesign(stored));}catch{}
    if(incoming?.kind==='moon'){dispatch({type:'load',design:incoming.design});setMessage('已载入这份定制设计。');}
    else if(stored){dispatch({type:'load',design:stored});setMessage('已载入上次保存的月映设计。');}
    setReady(true);
  },[]);
  const edit=(next:MoonDesign)=>{dispatch({type:'edit',design:next});setMessage('');};
  const isSaved=saved===writeMoonDesign(design),current=parts.find(p=>p.id===part)!;
  const size=moonSizes.find(s=>s.id===design.size)!,plate=moonPlateColors.find(c=>c.id===design.plate)!,crystal=moonCrystals.find(c=>c.id===design.crystal)!;
  function save(){try{const raw=writeMoonDesign(design);localStorage.setItem(MOON_SAVE_KEY,raw);setSaved(raw);setMessage('月映设计已保存到此设备，下次打开可继续搭配。');}catch{setMessage('此浏览器无法保存，请下载效果图留存。');}}
  async function download(){if(!artRef.current)return;setExporting(true);setMessage('');try{await downloadStudioArtwork(artRef.current,`月序-我的月映-${size.diameter}cm.png`);setMessage('月映效果图已下载。');}catch{setMessage('效果图下载未完成，请稍后再试。');}finally{setExporting(false);}}
  return <div className={styles.studio}>
    <div className={styles.workspace} inert={!ready}>
      <nav className={styles.parts} aria-label="月映设计部件"><p className={styles.kicker}>设计部件</p>{parts.map(item=><button key={item.id} aria-pressed={part===item.id} className={part===item.id?styles.activePart:''} onClick={()=>setPart(item.id)}><svg viewBox="0 0 120 100" aria-hidden="true">{item.id==='crystal'?<MoonSprite kind="crystals" index={crystal.sprite} x={18} y={3} width={84} height={90}/>:item.id==='size'?<><MoonSprite kind="plates" index={plate.sprite} x={5} y={12} width={63} height={63}/><MoonSprite kind="plates" index={plate.sprite} x={67} y={32} width={46} height={46}/></>:<MoonSprite kind="plates" index={plate.sprite} x={12} y={5} width={96} height={90}/>}</svg><span><small>{item.number}</small>{item.name}</span></button>)}<p className={styles.partNote}>把月的圆缺，<br/>留在自己的日常。</p></nav>

      <section className={styles.preview} aria-label="月映设计预览">
        <div className={styles.previewHeading}><p className={styles.kicker}>月映 · A LITTLE MOONLIGHT</p><h2>我的月映</h2><span>{isSaved?'已保存':`${size.name} · 直径 ${size.diameter} cm`}</span></div>
        <div className={styles.artViewport}><div className={styles.artScale} style={{transform:`scale(${zoom/100})`}}><MoonArtwork artRef={artRef} design={design}/></div></div>
        <p className={styles.previewNote}>釉色与晶石纹理各有差异。月相、云纹与金线沿用经典布局。</p>
        <div className={styles.toolbar} aria-label="月映设计工具">
          <button aria-label="撤销月映修改" disabled={!history.past.length} onClick={()=>{dispatch({type:'undo'});setMessage('');}}><Undo2 size={16}/><span>撤销</span></button>
          <button aria-label="重做月映修改" disabled={!history.future.length} onClick={()=>{dispatch({type:'redo'});setMessage('');}}><Redo2 size={16}/><span>重做</span></button>
          <div className={styles.zoom}><button aria-label="缩小月映预览" disabled={zoom<=75} onClick={()=>setZoom(z=>z-25)}><ZoomOut size={16}/></button><output aria-label="月映预览比例">{zoom}%</output><button aria-label="放大月映预览" disabled={zoom>=125} onClick={()=>setZoom(z=>z+25)}><ZoomIn size={16}/></button></div>
          <button aria-label="恢复月映基础款" onClick={()=>{edit(defaultMoon());setZoom(100);}}><RotateCcw size={16}/><span>恢复基础款</span></button>
        </div>
      </section>

      <section className={styles.materials} aria-label="月映材料选择"><div className={styles.materialHeading}><span>{current.number} / MATERIALS</span><h2>{current.name}</h2></div>
        {part==='size'&&<><div className={styles.cards} aria-label="月映尺寸">{moonSizes.map(option=>{const active=design.size===option.id;return <button key={option.id} aria-pressed={active} className={active?styles.chosen:''} onClick={()=>edit({...design,size:option.id})}><svg viewBox="0 0 160 124" aria-hidden="true"><MoonObject design={design} x={80-60*option.diameter/22} y={116-114*option.diameter/22} size={120*option.diameter/22}/></svg><span>{option.name} · 直径 {option.diameter} cm</span>{active&&<Check className={styles.check} size={15}/>}</button>;})}</div><p className={styles.materialNote}>小号适合书桌与床头，大号适合玄关与边柜。中心预览以相同比例展示大小差别。</p></>}
        {part==='plate'&&<><div className={styles.cards} aria-label="月映盘色">{moonPlateColors.map(option=>{const active=design.plate===option.id;return <button key={option.id} aria-pressed={active} className={active?styles.chosen:''} onClick={()=>edit({...design,plate:option.id})}><svg viewBox="0 0 160 110" aria-hidden="true"><MoonSprite kind="plates" index={option.sprite} x={30} y={0} width={100} height={100}/></svg><span>{option.name}</span>{active&&<Check className={styles.check} size={15}/>}</button>;})}</div><p className={styles.materialNote}>月白温润，青瓷清雅，暖米柔和，雾灰安静。金线与浅色月相、云纹相映。</p></>}
        {part==='crystal'&&<><div className={styles.cards} aria-label="月映晶石">{moonCrystals.map(option=>{const active=design.crystal===option.id;return <button key={option.id} aria-pressed={active} className={active?styles.chosen:''} onClick={()=>edit({...design,crystal:option.id})}><svg viewBox="0 0 160 110" aria-hidden="true"><MoonSprite kind="crystals" index={option.sprite} x={37} y={0} width={86} height={100}/></svg><span>{option.name} · {option.color}</span>{active&&<Check className={styles.check} size={15}/>}</button>;})}</div><p className={styles.materialNote}>晶石沿金色弧线点缀。更换颜色，保留月映的疏密与留白。</p></>}
        <StudioPurchase customization={{version:1,kind:'moon',design}} onAdd={onAddToBag} ready={ready}/>
        <div className={styles.saveActions}><button className={styles.save} onClick={save}>{isSaved?<><Check size={17}/>已保存月映设计</>:'保存月映设计'}</button><button className={styles.download} onClick={download} disabled={exporting}><Download size={15}/>{exporting?'正在生成效果图…':'下载月映效果图'}</button><p className={styles.status} role="status" aria-label="月映设计状态">{message}</p><p className={styles.deviceNote}>设计保存在当前浏览器，可随时回来继续搭配。</p></div>
      </section>
    </div>
    <div className={styles.summary} aria-label="月映当前搭配"><span>我的搭配</span><p>{size.name} · 直径 {size.diameter} cm / {plate.name}盘 / {crystal.name} · {crystal.color}</p></div>
  </div>;
}
