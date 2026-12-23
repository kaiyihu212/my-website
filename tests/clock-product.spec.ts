import {test,expect} from '@playwright/test';

test('年轮成品使用不规则木切面和四颗原石的商品图及说明',async({page})=>{
  await page.goto('/product/clock-wood');
  await expect(page.getByRole('heading',{name:'年轮 · 木纹时钟',exact:true})).toBeVisible();
  await expect(page.locator('.detail-copy')).toContainText('深棕色天然木切面');
  await expect(page.locator('.product-fields')).toContainText('四颗不规则水晶原石');
  await expect(page.locator('.detail-copy')).not.toContainText(/方形年轮|十二颗/);
  await expect(page.locator('.detail-price')).toHaveText('¥628.00');
  const image=page.locator('.detail-image img').first();await expect(image).toHaveAttribute('src','/v3/products/clock-wood.webp');
  expect(await image.evaluate((img:HTMLImageElement)=>img.complete&&img.naturalWidth>0)).toBe(true);
  await page.goto('/shop?category=home-decor');
  const card=page.locator('.product-card').filter({has:page.getByRole('heading',{name:'年轮 · 木纹时钟',exact:true})});
  await expect(card.locator('img').first()).toHaveAttribute('src','/v3/products/clock-wood.webp');
  await page.goto('/');await expect(page.locator('.studio-invite img')).toHaveAttribute('alt',/四颗原石/);
});
