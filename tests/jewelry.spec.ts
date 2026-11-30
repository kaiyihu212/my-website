import { test, expect } from '@playwright/test';

test('新耳饰和项链分类、详情及购物袋', async ({ page }) => {
  await page.goto('/shop');
  await page.getByRole('button', {name:'水晶耳饰', exact:true}).click();
  await expect(page.locator('.product-card')).toHaveCount(2);
  await expect(page.locator('.product-card')).toContainText(['柔语','浅汐']);
  await page.getByRole('button', {name:'水晶项链', exact:true}).click();
  await expect(page.locator('.product-card')).toHaveCount(1);
  for(const [id,name,amount] of [['rose-studs','柔语 · 粉晶耳钉','196.00'],['aquamarine-earrings','浅汐 · 海蓝宝耳环','260.00'],['quartz-necklace','映月 · 白水晶项链','296.00']]){
    await page.goto(`/product/${id}`);
    await expect(page.getByRole('heading',{name,exact:true})).toBeVisible();
    await expect(page.locator('.detail-price')).toContainText(amount);
    await page.getByRole('button',{name:'加入购物袋',exact:true}).click();
  }
  await page.goto('/bag');
  await expect(page.locator('.bag-item')).toHaveCount(3);
  await expect(page.locator('.total')).toContainText('752.00');
  await page.reload();await expect(page.locator('.bag-item')).toHaveCount(3);
});

test('静物与佩戴双图不影响商品跳转', async ({page,isMobile}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/shop?category=bracelet');
  const card=page.locator('.product-card').filter({hasText:'清语 · 海蓝宝手链'});
  const worn=card.locator('.gallery-worn');
  await expect(worn).toHaveCSS('opacity','0');
  if(isMobile){
    await card.getByRole('button',{name:'清语 · 海蓝宝手链：查看佩戴'}).click();
    await expect(worn).toHaveCSS('opacity','1');
    await card.getByRole('button',{name:'清语 · 海蓝宝手链：查看静物'}).click();
    await expect(worn).toHaveCSS('opacity','0');
  }else{
    await card.locator('.gallery-frame').hover();await expect(worn).toHaveCSS('opacity','1');
    await page.mouse.move(0,0);await expect(worn).toHaveCSS('opacity','0');
    await card.locator('.gallery-frame').focus();await expect(worn).toHaveCSS('opacity','1');
  }
  await expect(card.locator('.gallery-worn img')).toHaveAttribute('src','/photos/aquamarine-worn.webp');
  await card.getByRole('link',{name:'查看清语 · 海蓝宝手链',exact:true}).click();
  await expect(page).toHaveURL(/\/product\/aquamarine/);
  await expect(page.locator('.detail-image .gallery-worn')).toHaveCount(1);
});

test('首页摆件图文及新品入口', async ({page}) => {
  await page.goto('/');
  const ornament=page.locator('.collection-story').filter({hasText:'水晶摆件'});
  await expect(ornament).toContainText('收藏自然纹理，点缀日常一隅。');
  await expect(ornament.locator('img')).toHaveAttribute('src','/photos/ornament-editorial.webp');
  for(const name of ['柔语 · 粉晶耳钉','浅汐 · 海蓝宝耳环','映月 · 白水晶项链']) await expect(page.locator('.home-products')).toContainText(name);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
