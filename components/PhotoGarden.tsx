'use client';
import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react';
import Link from 'next/link';
import {initialGarden,key,materialList,palette,plants,pots,sizes,titleOf,validGarden,type Garden,type Piece,type Size,type Tone} from '@/lib/photo-garden';
import s from './PhotoGarden.module.css';

function Sprite({sheet,cell,style}:{sheet:'pots'|'minerals'|'plants'|'sands';cell:number;style?:CSSProperties}){
  const cols=sheet==='pots'||sheet==='sands'?3:4,rows=sheet==='pots'?2:3;
  return <span aria-hidden="true" className={s.sprite} style={{backgroundImage:`url(/garden-photo/${sheet}.webp)`,backgroundSize:`${cols*100}% ${rows*100}%`,backgroundPosition:`${cell%cols/(cols-1)*100}% ${Math.floor(cell/cols)/(rows-1)*100}%`,...style}}/>;
}
function Specimen({piece}:{piece:Piece}){
  const toneIndex=palette.findIndex(t=>t[0]===piece.tone);
  const cell=piece.kind==='point'?toneIndex:piece.tone==='purple'?10:piece.tone==='blue'?11:9;
  const tint:CSSProperties=piece.kind==='cluster'&&!['clear','purple','blue'].includes(piece.tone)?{filter:`sepia(.7) saturate(1.7) hue-rotate(${({milk:0,pink:310,green:65,yellow:0,orange:335,smoky:0} as Record<string,number>)[piece.tone]||0}deg) ${piece.tone==='smoky'?'brightness(.65)':''}`}:{};
  return <Sprite sheet={piece.kind==='plant'?'plants':'minerals'} cell={piece.kind==='plant'?piece.plant:cell} style={tint}/>;
}
const templatePiece:Piece={id:'sample',kind:'point',tone:'clear',plant:0,size:'m',x:50,y:0,rotation:0};
function download(name:string,content:string){const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);}
export default function PhotoGarden({product,onClose}:{product?:string;onClose?:()=>void}){
  const fixed=!!product;
  const [history,setHistory]=useState<Garden[]>([initialGarden(product)]),[cursor,setCursor]=useState(0);
  const garden=history[cursor];const [selected,setSelected]=useState('second'),[tab,setTab]=useState('crystal'),[shape,setShape]=useState<'point'|'cluster'>('point'),[tone,setTone]=useState<Tone>('purple'),[plant,setPlant]=useState(0),[itemSize,setItemSize]=useState<Size>('m'),[notice,setNotice]=useState('');
  const [drag,setDrag]=useState<{id:string;x:number;y:number}|null>(null);
  const stage=useRef<HTMLDivElement>(null),dragRef=useRef<typeof drag>(null);const dragOffset=useRef({x:0,y:0});
  const pot=pots.find(p=>p.id===garden.pot)!;const chosen=garden.items.find(p=>p.id===selected);
  const commit=(next:Garden)=>{setHistory(old=>[...old.slice(0,cursor+1),next].slice(-60));setCursor(Math.min(cursor+1,59));setNotice('');};
  useEffect(()=>{try{const raw=localStorage.getItem(key(product));if(raw){const saved=JSON.parse(raw);if(validGarden(saved)){// Fixed layouts always restore the canonical positions.
    const next=fixed?{...initialGarden(product),sand:saved.sand,items:initialGarden(product).items.map((p,i)=>({...p,tone:saved.items[i]?.tone||p.tone,plant:saved.items[i]?.plant??p.plant}))}:saved;
    setHistory([next]);setCursor(0);
  }}}catch{/* A new design remains available when browser storage is unavailable. */}},[product,fixed]);
  function updatePiece(patch:Partial<Piece>){if(!chosen)return;commit({...garden,items:garden.items.map(p=>p.id===chosen.id?{...p,...patch}:p)});}
  function addPiece(){if(garden.items.length>=30){setNotice('这一盆已放入30件材料，可以先移除一些再添加。');return;}
    const n=garden.items.length;const p:Piece={...templatePiece,id:crypto.randomUUID(),kind:tab==='plant'?'plant':shape,tone,plant,size:itemSize,x:34+(n%6)*6,y:-3+Math.floor(n/6)%3*3};commit({...garden,items:[...garden.items,p]});setSelected(p.id);
  }
  function pick(p:Piece){setSelected(p.id);setTab(p.kind==='plant'?'plant':'crystal');setShape(p.kind==='cluster'?'cluster':'point');setTone(p.tone);setPlant(p.plant);}
  function begin(event:PointerEvent<HTMLButtonElement>,p:Piece){pick(p);if(fixed)return;event.preventDefault();const rect=stage.current!.getBoundingClientRect();dragOffset.current={x:(event.clientX-rect.left)/rect.width*100-p.x,y:(event.clientY-rect.top)/rect.height*100-pot.level-p.y};stage.current?.setPointerCapture(event.pointerId);const d={id:p.id,x:p.x,y:p.y};dragRef.current=d;setDrag(d);}
  function move(event:PointerEvent<HTMLDivElement>){if(!dragRef.current||!stage.current)return;const rect=stage.current.getBoundingClientRect();let x=(event.clientX-rect.left)/rect.width*100-dragOffset.current.x;let y=(event.clientY-rect.top)/rect.height*100-pot.level-dragOffset.current.y;const radius=Math.sqrt(((x-50)/24)**2+(y/6)**2);if(radius>1){x=50+(x-50)/radius;y/=radius;}const d={id:dragRef.current.id,x,y};dragRef.current=d;setDrag(d);}
  function finish(){const d=dragRef.current;if(d&&garden.items.some(p=>p.id===d.id&&(Math.abs(p.x-d.x)>.01||Math.abs(p.y-d.y)>.01)))commit({...garden,items:garden.items.map(p=>p.id===d.id?{...p,x:d.x,y:d.y}:p)});dragRef.current=null;setDrag(null);}
  function save(){try{localStorage.setItem(key(product),JSON.stringify(garden));setNotice('搭配已保存在这台设备，下次打开会继续显示。');}catch{setNotice('浏览器无法保存，请下载搭配清单留存。');}}
  return <div className={`${s.root} ${fixed?s.fixed:''}`}>
    <div className={s.title}><div><p>月序 · {fixed?'专属搭配':'DIY STUDIO'}</p><h1>{fixed?'重新搭配这一款':'我的晶石花园'}</h1><span>{fixed?'点击材料，更换喜欢的配色。构图与摆放保持原样。':'挑选材料，亲手搭配。材料分装寄出，回家亲手制作。'}</span></div>{onClose?<button onClick={onClose}>关闭 ×</button>:<Link href="/shop?category=garden">浏览盆景 ↗</Link>}</div>
    <div className={s.layout}>
      <aside className={s.shelf} aria-label="材料选择">
        <h2>{fixed?'替换材料':'材料架'}</h2>
        <div className={s.tabs}>{(fixed?[['crystal','晶石'],['sand','晶砂'],['plant','花草']]:[['pot','盆器'],['sand','晶砂'],['crystal','晶石'],['plant','花草']]).map(([id,name])=><button key={id} aria-pressed={tab===id} onClick={()=>setTab(id)}>{name}</button>)}</div>
        {!fixed&&<fieldset className={s.sizes}><legend>盆景尺寸</legend>{sizes.map(z=><button key={z.id} aria-pressed={garden.size===z.id} onClick={()=>{const candidate=pots.find(p=>p.id===garden.pot&&p.sizes.includes(z.id))||pots.find(p=>p.sizes.includes(z.id))!;commit({...garden,size:z.id,pot:candidate.id});}}>{z.name}</button>)}</fieldset>}
        {tab==='pot'&&<div className={s.grid}>{pots.filter(p=>p.sizes.includes(garden.size)).map(p=><button key={p.id} aria-pressed={p.id===pot.id} onClick={()=>commit({...garden,pot:p.id})}><Sprite sheet="pots" cell={p.cell}/><span>{p.name}</span></button>)}</div>}
        {tab==='sand'&&<><p className={s.hint}>选择铺底晶砂的配色</p><div className={s.colors}>{palette.map(t=><button key={t[0]} aria-pressed={garden.sand===t[0]} onClick={()=>commit({...garden,sand:t[0]})}><i style={{background:t[2]}}/>{t[1]}</button>)}</div></>}
        {tab==='crystal'&&<>{!fixed&&<div className={s.tabs}><button aria-pressed={shape==='point'} onClick={()=>setShape('point')}>水晶柱</button><button aria-pressed={shape==='cluster'} onClick={()=>setShape('cluster')}>晶簇</button></div>}
          {fixed&&<p className={s.hint}>{chosen&&chosen.kind!=='plant'?`正在更换：${titleOf(chosen)}`:'先点击台上的一件晶石'}</p>}
          <div className={s.grid}>{palette.map(t=><button key={t[0]} aria-pressed={(fixed?chosen?.tone:tone)===t[0]} onClick={()=>{setTone(t[0]);if(fixed&&chosen&&chosen.kind!=='plant')updatePiece({tone:t[0]});}}><Specimen piece={{...templatePiece,kind:fixed&&chosen?.kind==='cluster'?'cluster':shape,tone:t[0]}}/><span>{t[1]}</span></button>)}</div>
        </>}
        {tab==='plant'&&<><p className={s.hint}>{fixed?'点击台上的花草，再选择替换材料。':'空气凤梨为活体植物；多肉与绣球为仿真材料。'}</p><div className={s.grid}>{plants.map((p,i)=><button key={p} aria-pressed={(fixed?chosen?.kind==='plant'?chosen.plant:-1:plant)===i} onClick={()=>{setPlant(i);if(fixed&&chosen?.kind==='plant')updatePiece({plant:i});}}><Sprite sheet="plants" cell={i}/><span>{p}</span></button>)}</div></>}
        {!fixed&&['crystal','plant'].includes(tab)&&<div className={s.add}><fieldset className={s.sizes}><legend>材料尺寸</legend>{sizes.map(z=><button key={z.id} aria-pressed={itemSize===z.id} onClick={()=>setItemSize(z.id)}>{z.name}</button>)}</fieldset><button className={s.primary} onClick={addPiece}>添加一件</button></div>}
      </aside>
      <section className={s.work} aria-label="盆景搭配台">
        <div className={s.tools}><label>台上材料 <select aria-label="选择台上材料" value={selected} onChange={e=>{const p=garden.items.find(p=>p.id===e.target.value);if(p)pick(p);}}><option value="">选择材料</option>{garden.items.map((p,i)=><option key={p.id} value={p.id}>{i+1}. {titleOf(p)}</option>)}</select></label><button disabled={cursor===0} onClick={()=>{setCursor(cursor-1);setSelected('');}}>↶ 撤回</button><button disabled={cursor===history.length-1} onClick={()=>{setCursor(cursor+1);setSelected('');}}>↷ 重做</button><button onClick={()=>{commit(initialGarden(product));setSelected('second');}}>恢复初始搭配</button></div>
        <div ref={stage} className={s.stage} onPointerMove={move} onPointerUp={finish} onPointerCancel={()=>{dragRef.current=null;setDrag(null);}}>
          <div className={s.bowl}><Sprite sheet="pots" cell={pot.cell}/></div>
          <div className={s.soil} style={{top:`${pot.level-7}%`}}><Sprite sheet="sands" cell={palette.findIndex(t=>t[0]===garden.sand)}/></div>
          {garden.items.map(p=>{const position=drag?.id===p.id?drag:p;const scale=p.size==='s'?.78:p.size==='l'?1.3:1;const width=(p.kind==='plant'?30:p.kind==='cluster'?27:21)*scale;
            return <button key={p.id} aria-label={`选择${titleOf(p)}`} aria-pressed={selected===p.id} className={s.piece} data-piece={p.id} style={{left:`${position.x}%`,top:`${pot.level+position.y}%`,width:`${width}%`,zIndex:selected===p.id?250:Math.round((position.y+10)*10),transform:`translate(-50%,-93%) rotate(${p.rotation}deg)`}} onPointerDown={e=>begin(e,p)} onClick={()=>pick(p)}><Specimen piece={p}/></button>;})}
          <div className={s.front} style={{clipPath:`inset(${pot.level+7}% 0 0 0)`}}><div className={s.bowl}><Sprite sheet="pots" cell={pot.cell}/></div></div>
        </div>
        {chosen&&<div className={s.selection}><strong>{titleOf(chosen)}</strong>{!fixed&&<><button aria-label="向左移动材料" onClick={()=>updatePiece({x:Math.max(29,chosen.x-2)})}>←</button><button aria-label="向前移动材料" onClick={()=>updatePiece({y:Math.min(5,chosen.y+1)})}>↓</button><button aria-label="向后移动材料" onClick={()=>updatePiece({y:Math.max(-5,chosen.y-1)})}>↑</button><button aria-label="向右移动材料" onClick={()=>updatePiece({x:Math.min(71,chosen.x+2)})}>→</button><select aria-label="所选材料尺寸" value={chosen.size} onChange={e=>updatePiece({size:e.target.value as Size})}>{sizes.map(z=><option key={z.id} value={z.id}>{z.name}</option>)}</select><button onClick={()=>updatePiece({rotation:Math.max(-25,chosen.rotation-5)})}>左转</button><button onClick={()=>updatePiece({rotation:Math.min(25,chosen.rotation+5)})}>右转</button><button onClick={()=>{commit({...garden,items:garden.items.filter(p=>p.id!==chosen.id)});setSelected('');}}>移除</button></>}</div>}
        <p className={s.hint}>{fixed?'选中一件材料，在左侧替换。':'拖动材料调整位置；点击材料后可旋转或移除。'}</p>
        <p className={s.hint}>天然晶石的纹理与形态各有不同。</p>
      </section>
      <aside className={s.bill} aria-label="搭配清单"><h2>{fixed?'我的搭配清单':'我的材料包'}</h2><ul>{materialList(garden).map(([name,quantity])=><li key={name}><span>{name}</span><b>{quantity}</b></li>)}</ul><p>{fixed?'按所选配色与花草制作成品。':'材料逐件分装，随附摆放示意与制作步骤。'}</p>{garden.items.some(p=>p.kind==='plant'&&p.plant===9)&&<p>空气凤梨无需埋根；保持通风，补水后充分沥干。</p>}<button className={s.primary} onClick={save}>保存我的搭配</button><button className={s.outline} onClick={()=>download('月序-搭配清单.json',JSON.stringify({garden,materials:materialList(garden),fulfillment:fixed?'成品盆景':'DIY材料包'},null,2))}>下载搭配清单</button><p role="status" className={s.notice}>{notice}</p></aside>
    </div>
  </div>;
}
export function RematchGarden({product}:{product:string}){
  const dialog=useRef<HTMLDialogElement>(null);const [open,setOpen]=useState(false);
  useEffect(()=>{if(open)dialog.current?.showModal();},[open]);
  return <><button className="button secondary" onClick={()=>setOpen(true)}>重新搭配这一款 ↗</button><dialog className={s.modal} ref={dialog} aria-label="重新搭配这一款" onClose={()=>setOpen(false)}>{open&&<PhotoGarden product={product} onClose={()=>{dialog.current?.close();setOpen(false);}}/>}</dialog></>;
}
