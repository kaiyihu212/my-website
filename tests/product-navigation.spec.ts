import {test,expect} from '@playwright/test';

test('首页天然晶石入口将所有盆栽置于默认列表最前，刷新与搜索保留顺序',async({page})=>{
  const gardenIds=['garden-1','garden-2','garden-3','garden-4','garden-5','garden-yulan-large','garden-yulan-small','garden-youhua-charcoal','garden-youhua-blue','garden-youhua-amber','garden-youhua-burgundy'];
  const productLinks=page.locator('.product-card .product-info > a');
  async function expectGardensFirst(){
    await expect.poll(async()=>{
      return productLinks.evaluateAll(links=>links.slice(0,11).map(link=>link.getAttribute('href')));
    }).toEqual(gardenIds.map(id=>`/product/${id}`));
  }
  await page.goto('/');
  const naturalEntry=page.locator('.product-worlds .world').nth(1);
  await expect(naturalEntry).toContainText('一方自然，安放身边。');
  await naturalEntry.click();
  await expect(page).toHaveURL(/\/shop\?category=natural/);
  await expect(page.locator('.product-card')).toHaveCount(23);
  await expectGardensFirst();
  await expect(page.locator('.product-card h3').nth(11)).toHaveText('留白 · 白水晶球');
  await page.reload();await expectGardensFirst();
  await page.getByLabel('搜索商品').fill('晶石');await expectGardensFirst();
  await page.getByLabel('搜索商品').fill('');
  await page.getByRole('combobox',{name:/排序/}).selectOption('asc');
  await expect(page.locator('.product-card h3').first()).toHaveText('柔光 · 粉晶球');
  await page.getByRole('combobox',{name:/排序/}).selectOption('featured');await expectGardensFirst();
});

test('商品目录保留四项，摆件支持悬停、键盘和手机展开，分类可连续切换',async({page,isMobile})=>{
  await page.goto('/');
  async function openProducts(){
    if(isMobile){await page.getByRole('button',{name:'打开导航',exact:true}).click();}
    const nav=page.getByRole('navigation',{name:isMobile?'移动导航':'主导航',exact:true});
    if(!isMobile)await nav.getByRole('link',{name:'探索饰品',exact:true}).hover();
    return nav.getByLabel('商品目录',{exact:true});
  }
  let menu=await openProducts();
  await expect(menu.locator(':scope > a')).toHaveText(['全部商品','水晶首饰','DIY Studio']);
  await expect(menu.locator('summary')).toHaveText('水晶摆件');
  await expect(menu.getByRole('link',{name:'水晶家居摆件',exact:true})).not.toBeVisible();
  if(isMobile){await menu.locator('summary').click();}
  else{
    await menu.locator('summary').hover();
    await expect(menu.getByRole('link',{name:'晶石盆栽',exact:true})).toBeVisible();
    await page.mouse.move(0,0);
    await page.getByRole('navigation',{name:'主导航',exact:true}).getByRole('link',{name:'探索饰品',exact:true}).focus();
    await menu.locator('summary').focus();await page.keyboard.press('Enter');
    await expect(menu.getByRole('link',{name:'水晶球',exact:true})).toBeVisible();
    await page.keyboard.press('Escape');await expect(menu.locator('details')).not.toHaveAttribute('open');
    await page.keyboard.press('Enter');
  }
  await expect(menu.locator('details a')).toHaveText(['晶石盆栽','水晶球','水晶家居摆件']);
  await menu.getByRole('link',{name:'水晶家居摆件',exact:true}).click();
  await expect(page).toHaveURL(/category=home-decor/);await expect(page.locator('h1')).toHaveText('水晶家居摆件');
  await expect(page.locator('.product-card h3')).toHaveText(['石间 · 晶石桌面时钟','年轮 · 木纹时钟','月映 · 月相磁吸装饰','山间 · 紫晶簇摆件','拾光 · 粉晶首饰盘','清屿 · 白水晶首饰盘']);
  menu=await openProducts();await menu.getByRole('link',{name:'水晶首饰',exact:true}).click();
  await expect(page.locator('.product-card')).toHaveCount(16);
  menu=await openProducts();
  if(isMobile)await menu.locator('summary').click();else await menu.locator('summary').hover();
  await menu.getByRole('link',{name:'水晶球',exact:true}).click();await expect(page.locator('.product-card')).toHaveCount(6);
  menu=await openProducts();
  if(isMobile)await menu.locator('summary').click();else await menu.locator('summary').hover();
  await menu.getByRole('link',{name:'晶石盆栽',exact:true}).click();await expect(page).toHaveURL(/\/gardens/);await expect(page.locator('.product-card')).toHaveCount(11);
});

test('家居摆件默认顺序在刷新和搜索后保留，价格排序仍有效，旧链接可用',async({page})=>{
  await page.goto('/shop?category=home-decor');await page.reload();
  await expect(page.locator('.product-card h3').first()).toHaveText('石间 · 晶石桌面时钟');
  await page.getByLabel('搜索商品').fill('时钟');await expect(page.locator('.product-card')).toHaveCount(2);
  await page.getByLabel('搜索商品').fill('');await page.getByRole('combobox',{name:/排序/}).selectOption('asc');
  await expect(page.locator('.product-card h3').first()).toHaveText('山间 · 紫晶簇摆件');
  await page.getByRole('combobox',{name:/排序/}).selectOption('featured');await expect(page.locator('.product-card h3').first()).toHaveText('石间 · 晶石桌面时钟');
  await page.goto('/shop?category=creative');await expect(page.locator('.product-card')).toHaveCount(6);await expect(page.locator('h1')).toHaveText('水晶家居摆件');
  await page.goto('/product/clock-wood');await expect(page.locator('.detail-copy')).toContainText('水晶石刻度');await expect(page.locator('.detail-copy')).not.toContainText('自然小物');
});
