import {test,expect} from '@playwright/test';

test('Studio 与旧链接直接进入时钟设计台，保留时钟和摆件作品',async({page,request})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const path of ['/studio','/studio/garden','/studio/styles']){
  await page.goto(path);await expect(page.getByRole('heading',{name:'时钟与摆件 Studio'})).toBeVisible();
  await expect(page.getByLabel('时钟设计效果图',{exact:true})).toHaveAttribute('data-board','natural-a');
  await expect(page.getByLabel('时钟设计效果图',{exact:true}).locator('[data-marker]')).toHaveCount(12);
  const cards=page.getByLabel('Studio 作品',{exact:true}).locator('article');await expect(cards).toHaveCount(3);
  expect(await page.locator('main').innerText()).not.toMatch(/盆栽|盆景|晶石花园|重新搭配|材料架|选择盆器/);
  await page.getByLabel('Studio 作品类别').getByRole('button',{name:'时钟',exact:true}).click();await expect(cards).toHaveCount(2);
  await page.getByLabel('Studio 作品类别').getByRole('button',{name:'摆件',exact:true}).click();await expect(cards).toHaveCount(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
 for(const path of ['/garden-photo/pots.webp','/studio-styles/photographic.webp','/studio-styles/illustrated.webp'])expect((await request.get(path)).status()).toBe(404);
 expect(errors).toEqual([]);
});

test('五款盆景保留成品图片，撤除重新搭配和自由设计入口',async({page})=>{
 for(let i=1;i<=5;i++){
  await page.goto(`/product/garden-${i}`);await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.detail-image img').first()).toBeVisible();
  await expect(page.getByRole('button',{name:/重新搭配/})).toHaveCount(0);
  await expect(page.locator('.detail-copy a[href="/studio"]')).toHaveCount(0);
  expect(await page.locator('.detail-copy').textContent()).not.toMatch(/自由设计|重新搭配/);
 }
 await page.goto('/');await expect(page.locator('.studio-invite')).toContainText('时钟与月相摆件');
 await expect(page.locator('.studio-invite')).not.toContainText(/容器|晶石花园|微景观/);
 await page.goto('/shop');await page.locator('.category-tabs').getByRole('link',{name:'DIY Studio · 时钟与摆件',exact:true}).click();
 await expect(page.getByRole('heading',{name:'时钟与摆件 Studio'})).toBeVisible();
});
