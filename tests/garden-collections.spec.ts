import {test,expect} from '@playwright/test';
import {products} from '../lib/data';
import {gardenSeries} from '../lib/garden-series';
import {productElement} from '../lib/catalogue';

test('三系列十一款，五行原名原链接保留，新系列不冒用五行主题',()=>{
 expect(products.filter(p=>p.category==='garden')).toHaveLength(11);
 const names=['木 · 青屿 — 生长','火 · 暖曦 — 热忱','土 · 沉境 — 安定','金 · 霁光 — 澄澈','水 · 汐澜 — 流动'];
 for(let i=0;i<5;i++){const p=products.find(p=>p.id===`garden-${i+1}`)!;expect(p.name).toBe(names[i]);expect(p.image).toBe(`/v3/products/garden-0${i+1}.webp`);expect(p.fields).toContainEqual(['器皿','奶白竖纹高脚盆']);}
 for(const s of gardenSeries)expect(products.filter(p=>p.gardenSeries===s.id)).toHaveLength(s.count);
 for(const p of products.filter(p=>['yulan','youhua'].includes(p.gardenSeries||''))){expect(productElement(p)).toBe('');expect(p.price).toBeGreaterThan(0);}
});

test('三个系列入口、全部商品图片及详情可用，盆景不恢复DIY',async({page,request})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/gardens');await expect(page.getByRole('heading',{name:'晶石盆景',exact:true})).toBeVisible();
 await expect(page.locator('.product-card')).toHaveCount(11);
 for(const s of gardenSeries)await expect(page.getByRole('region',{name:s.name,exact:true}).locator('.product-card')).toHaveCount(s.count);
 for(const p of products.filter(p=>p.category==='garden')){
  expect((await request.get(p.image)).status()).toBe(200);await page.goto(`/product/${p.id}`);
  await expect(page.getByRole('heading',{name:p.name,exact:true})).toBeVisible();await expect(page.locator('.detail-copy')).toContainText(p.material);
  await expect(page.getByRole('button',{name:/重新搭配/})).toHaveCount(0);await expect(page.getByRole('button',{name:'加入购物袋',exact:true})).toBeEnabled();
  await expect(page.locator('main')).not.toContainText(/待定|待打样|待确认|设计材料待/);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
 await page.goto('/shop?category=garden');await expect(page.locator('.product-card')).toHaveCount(11);
 await page.getByRole('navigation',{name:'盆景系列',exact:true}).getByRole('link',{name:/釉华/}).click();await expect(page).toHaveURL(/gardens\/?#youhua/);
 await page.goto('/');await expect(page.getByRole('region',{name:'盆景三个系列'})).toContainText('玉岚');
 expect(errors).toEqual([]);
});

test('玉岚双规格按定稿图片取景且能切换，釉华四釉色分别展示',async({page})=>{
 for(const [id,box] of [['garden-yulan-large','0 0 1000 1024'],['garden-yulan-small','1012 280 524 650']]){
  await page.goto(`/product/${id}`);const photo=page.locator('.detail-image .catalogue-photo svg');await expect(photo).toHaveAttribute('viewBox',box);
  const loaded=await page.locator('.detail-image svg image').evaluate(async node=>{const im=new Image();im.src=node.getAttribute('href')!;await im.decode();return [im.naturalWidth,im.naturalHeight];});expect(loaded).toEqual([1536,1024]);
  const fills=await photo.evaluate(node=>{const a=node.getBoundingClientRect(),b=node.parentElement!.getBoundingClientRect();return Math.abs(a.width-b.width)<1&&Math.abs(a.height-b.height)<1;});expect(fills).toBe(true);
 }
 await page.getByRole('link',{name:'大号',exact:true}).click();await expect(page).toHaveURL(/garden-yulan-large/);
 for(const [id,label] of [['charcoal','墨褐'],['blue','青蓝'],['amber','琥珀棕'],['burgundy','酒红']]){
  await page.goto(`/product/garden-youhua-${id}`);await expect(page.locator('h1')).toContainText(label);await expect(page.locator('.detail-image [data-image-view="product"] img')).toHaveAttribute('src',`/v3/gardens/youhua-${id}.webp`);
 }
});
