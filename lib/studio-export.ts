/** Export same-origin layered SVG artwork, omitting editor controls and selection rings. */
export async function downloadStudioArtwork(svg:SVGSVGElement,filename:string){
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
    const url=URL.createObjectURL(png),link=document.createElement('a');link.href=url;link.download=filename;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  } finally {URL.revokeObjectURL(source);}
}
