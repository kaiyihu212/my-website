import {test,expect} from '@playwright/test';
import {products} from '../lib/data';

const variants=['charcoal','blue','amber','burgundy'];

test('仅釉华四款使用无字场景首图，悬停、键盘及触屏可查看原产品',async({page,isMobile})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  expect(products.filter(p=>p.sceneImage).map(p=>p.id)).toEqual(variants.map(name=>`garden-youhua-${name}`));
  await page.goto('/gardens');
  await expect(page.locator('[data-scene-gallery]')).toHaveCount(4);
  for(const name of variants){
    const product=products.find(p=>p.id===`garden-youhua-${name}`)!;
    const gallery=page.locator(`[data-scene-gallery="${product.id}"]`);
    const scene=gallery.locator('[data-image-view="scene"]');
    const original=gallery.locator('[data-image-view="product"]');
    const frame=gallery.locator('.gallery-frame');
    await gallery.scrollIntoViewIfNeeded();
    await expect(scene.locator('img')).toHaveAttribute('src',`/v3/gardens/scenes/youhua-${name}.webp`);
    await expect(original.locator('img')).toHaveAttribute('src',`/v3/gardens/youhua-${name}.webp`);
    for(const image of await gallery.locator('img').all())await expect.poll(()=>image.evaluate(node=>(node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(scene).toHaveCSS('opacity','1');await expect(original).toHaveCSS('opacity','0');
    await gallery.screenshot({path:`/workspace/artifacts/youhua/${name}-${isMobile?'mobile':'desktop'}-scene.png`});
    if(isMobile){
      await gallery.getByRole('button',{name:`${product.name}：查看产品`,exact:true}).click();
      await expect(original).toHaveCSS('opacity','1');await expect(scene).toHaveCSS('opacity','0');
      await gallery.getByRole('button',{name:`${product.name}：查看意境`,exact:true}).click();
    }else{
      await frame.hover();await expect(original).toHaveCSS('opacity','1');await expect(scene).toHaveCSS('opacity','0');
      if(name==='charcoal')await gallery.screenshot({path:'/workspace/artifacts/youhua/charcoal-desktop-product.png'});
      await page.mouse.move(0,0);await expect(original).toHaveCSS('opacity','0');
      await frame.focus();await expect(original).toHaveCSS('opacity','1');
      await page.keyboard.press('Tab');
    }
    await expect(scene).toHaveCSS('opacity','1');
  }
  await page.locator('[data-scene-gallery="garden-youhua-burgundy"] .gallery-frame').click();
  await expect(page).toHaveURL(/\/product\/garden-youhua-burgundy/);
  await page.mouse.move(0,0);
  await expect(page.locator('.detail-image [data-image-view="scene"] img')).toHaveAttribute('src','/v3/gardens/scenes/youhua-burgundy.webp');
  await expect(page.locator('.detail-image [data-image-view="product"] img')).toHaveAttribute('src','/v3/gardens/youhua-burgundy.webp');
  for(const category of ['decor','natural']){
    await page.goto(`/shop?category=${category}`);await expect(page.locator('[data-scene-gallery]')).toHaveCount(4);
  }
  await page.goto('/');
  await expect(page.locator('.garden-overview-grid [data-scene-gallery]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('场景图加载失败回退到原产品图，切换款式后恢复场景',async({page})=>{
  await page.route('**/v3/gardens/scenes/*',route=>route.abort());
  await page.goto('/product/garden-youhua-amber');
  const detail=page.locator('.detail-image');
  await expect(detail.locator('[data-image-view="scene"]')).toHaveCount(0);
  const original=detail.locator('[data-image-view="product"]');
  await expect(original).toHaveCSS('opacity','1');
  await expect(original.locator('img')).toHaveAttribute('src','/v3/gardens/youhua-amber.webp');
  await expect.poll(()=>original.locator('img').evaluate(node=>(node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(detail.locator('button')).toHaveCount(0);
  await page.unroute('**/v3/gardens/scenes/*');
  await page.goto('/product/garden-youhua-blue');
  await expect(detail.locator('[data-image-view="scene"] img')).toHaveAttribute('src','/v3/gardens/scenes/youhua-blue.webp');
});
