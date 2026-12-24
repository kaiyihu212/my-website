import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {CLOCK_SAVE_KEY,STONE_CLOCK_SAVE_KEY,defaultClock,readClockDesign,writeClockDesign} from '../lib/clock-studio';
import {customizationHref,customizationKey,customizationProductId,type StudioCustomization} from '../lib/studio-commerce';
import {normalizeBag,priceCart,productForItem} from '../lib/cart';

const stone:StudioCustomization={version:1,kind:'clock',design:defaultClock('stone')};
const wood:StudioCustomization={version:1,kind:'clock',design:defaultClock()};
const bagItem=(c:StudioCustomization)=>({id:customizationProductId(c),size:customizationKey(c),quantity:1,customization:c});

test('石间配置校验、旧年轮兼容及购物袋价格按款式区分',()=>{
  expect(readClockDesign(writeClockDesign(stone.design))).toEqual(stone.design);
  const {model:legacyModel,...legacy}=defaultClock();expect(legacyModel).toBe('wood');
  expect(readClockDesign(JSON.stringify({version:1,design:legacy}))?.model).toBe('wood');
  for(const design of [{...stone.design,model:'wood'},{...wood.design,model:'stone'},{...stone.design,finish:'wood'},{...wood.design,finish:'grey'},{...stone.design,model:'bad'}])expect(readClockDesign(JSON.stringify({version:1,design}))).toBeNull();
  for(const finish of ['black','grey'] as const){
    const variant:StudioCustomization={...stone,design:{...stone.design,finish}};
    expect(readClockDesign(writeClockDesign(variant.design))).toEqual(variant.design);
    expect(normalizeBag([bagItem(stone),bagItem(variant)])).toHaveLength(2);
    expect(priceCart([bagItem(stone),bagItem(variant)]).total).toBe(1376);
  }
  expect(customizationHref(stone)).toMatch(/^\/studio\/stone\?design=/);
  expect(customizationProductId(stone)).toBe('custom-stone');
  const items=normalizeBag([bagItem(stone),bagItem(wood)]);expect(items).toHaveLength(2);
  expect(productForItem(items[0])?.price).toBe(688);expect(productForItem(items[1])?.price).toBe(628);
  expect(priceCart(items)).toMatchObject({total:1316,quantity:2,giftQuantity:0});
  expect(normalizeBag([{...bagItem(stone),id:'custom-clock'},{...bagItem(wood),id:'custom-stone'}])).toEqual([]);
});

test('石间支持逐颗搭配、数量与指针，独立保存并导出效果图',async({page,request})=>{
  await page.goto('/product/clock-stone');await page.getByRole('link',{name:'定制这款石间时钟',exact:true}).click();
  const art=page.getByLabel('石间设计效果图',{exact:true}),materials=page.getByLabel('石间材料选择',{exact:true}),workspace=page.locator('#stone-workspace');
  await expect(page.getByRole('button',{name:'设计石间时钟',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(art).toHaveAttribute('data-model','stone');await expect(art.locator('[data-marker]')).toHaveCount(12);
  const response=await request.get('/clock-studio/stone-face.webp');expect(response.status()).toBe(200);expect(response.headers()['content-type']).toContain('image/webp');
  await materials.getByRole('button',{name:'4 颗',exact:true}).click();await materials.getByRole('button',{name:'黄水晶',exact:true}).click();await expect(art.locator('[data-material="citrine"]')).toHaveCount(4);
  await art.getByRole('button',{name:'选择3点刻度',exact:true}).click();await materials.getByRole('button',{name:'粉晶',exact:true}).click();await materials.getByRole('button',{name:'三角形',exact:true}).click();
  await page.getByRole('button',{name:'石间撤销',exact:true}).click();await expect(art.locator('[data-marker="3"]')).toHaveAttribute('data-shape','raw');await page.getByRole('button',{name:'石间重做',exact:true}).click();
  await expect(art.locator('[data-marker="3"]')).toHaveAttribute('data-shape','triangle');
  await page.getByLabel('石间设计部件',{exact:true}).getByRole('button',{name:/表盘与底座/}).click();await expect(materials.getByRole('img',{name:'石间天然石纹表盘与木底座'})).toBeVisible();await expect(materials.getByRole('button',{name:'方形',exact:true})).toHaveCount(0);await materials.getByRole('button',{name:'天然黑石',exact:true}).click();
  await page.getByLabel('石间设计部件',{exact:true}).getByRole('button',{name:/指针/}).click();await materials.getByRole('button',{name:'银色金属',exact:true}).click();
  await workspace.getByRole('button',{name:'保存我的设计',exact:true}).click();await expect(page.getByRole('status',{name:'石间设计状态'})).toContainText('已保存到此设备');
  await page.reload();await expect(art).toHaveAttribute('data-marker-count','4');await expect(art).toHaveAttribute('data-hands','silver');await expect(art).toHaveAttribute('data-finish','black');await expect(art.locator('[data-marker="3"]')).toHaveAttribute('data-material','rose');
  const event=page.waitForEvent('download');await workspace.getByRole('button',{name:'下载效果图',exact:true}).click();const download=await event;
  expect(download.suggestedFilename()).toBe('月序-我的石间时钟.png');const bytes=await readFile((await download.path())!);expect(bytes.readUInt32BE(16)).toBe(1800);expect(bytes.length).toBeGreaterThan(100000);
  const saved=await page.evaluate(({stoneKey,woodKey})=>({stone:localStorage.getItem(stoneKey),wood:localStorage.getItem(woodKey)}),{stoneKey:STONE_CLOCK_SAVE_KEY,woodKey:CLOCK_SAVE_KEY});expect(saved.stone).toContain('"model":"stone"');expect(saved.wood).toBeNull();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('三款切换保留各自草稿，石间定制可加入购物袋并重新查看',async({page})=>{
  await page.goto('/studio/stone');const materials=page.getByLabel('石间材料选择',{exact:true});await materials.getByRole('button',{name:'黄水晶',exact:true}).click();
  await page.getByRole('button',{name:'设计年轮时钟',exact:true}).click();await page.getByLabel('材料选择',{exact:true}).getByRole('button',{name:'紫水晶',exact:true}).click();
  await page.getByRole('button',{name:'设计月映装饰',exact:true}).click();await page.getByLabel('月映材料选择',{exact:true}).getByRole('button',{name:'青瓷绿',exact:true}).click();
  await page.getByRole('button',{name:'设计石间时钟',exact:true}).click();const art=page.getByLabel('石间设计效果图',{exact:true});await expect(art.locator('[data-material="citrine"]')).toHaveCount(12);
  await page.getByRole('button',{name:'设计年轮时钟',exact:true}).click();await expect(page.getByLabel('时钟设计效果图',{exact:true}).locator('[data-material="amethyst"]')).toHaveCount(4);
  await page.getByRole('button',{name:'设计石间时钟',exact:true}).click();const purchase=page.getByRole('region',{name:'石间定制选购'});await expect(purchase.getByLabel('石间定制价格')).toHaveText('¥688.00');
  await purchase.getByRole('button',{name:'加入购物袋',exact:true}).click();await purchase.getByRole('link',{name:'查看购物袋 →',exact:true}).click();
  const item=page.locator('.bag-item');await expect(item).toHaveCount(1);await expect(item.getByRole('heading',{name:'石间 · 专属定制桌面时钟',exact:true})).toBeVisible();await expect(item.getByLabel('石间设计效果图',{exact:true}).locator('[data-material="citrine"]')).toHaveCount(12);await expect(page.locator('.total')).toContainText('688.00');
  await item.locator('summary').click();await item.getByRole('link',{name:'查看这份设计 ↗',exact:true}).click();await expect(page).toHaveURL(/\/studio\/stone\/?\?design=/);await expect(art.locator('[data-material="citrine"]')).toHaveCount(12);
  await materials.getByRole('button',{name:'4 颗',exact:true}).click();await purchase.getByRole('button',{name:'加入购物袋',exact:true}).click();await purchase.getByRole('link',{name:'查看购物袋 →',exact:true}).click();await expect(page.locator('.bag-item')).toHaveCount(2);await expect(page.locator('.total')).toContainText('1,376.00');
  await page.getByRole('link',{name:'去结算',exact:true}).click();await expect(page.getByRole('button',{name:'确认并支付',exact:true})).toBeDisabled();
});


test('天然灰石与黑石切换保留晶石，撤销、保存和购物袋恢复石板材质',async({page,request})=>{
  await page.goto('/studio/stone');const art=page.getByLabel('石间设计效果图',{exact:true}),materials=page.getByLabel('石间材料选择',{exact:true}),workspace=page.locator('#stone-workspace'),purchase=page.getByRole('region',{name:'石间定制选购'});
  await materials.getByRole('button',{name:'4 颗',exact:true}).click();await materials.getByRole('button',{name:'黄水晶',exact:true}).click();
  await page.getByLabel('石间设计部件',{exact:true}).getByRole('button',{name:/表盘与底座/}).click();
  await materials.getByRole('button',{name:'天然灰石',exact:true}).click();await expect(art.locator('image[href="/clock-studio/stone-grey.webp"]')).toHaveCount(1);
  await expect(art.locator('[data-material="citrine"]')).toHaveCount(4);
  await page.getByRole('button',{name:'石间撤销',exact:true}).click();await expect(art).toHaveAttribute('data-finish','ivory');await page.getByRole('button',{name:'石间重做',exact:true}).click();await expect(art).toHaveAttribute('data-finish','grey');
  await workspace.getByRole('button',{name:'保存我的设计',exact:true}).click();await page.reload();await expect(art).toHaveAttribute('data-finish','grey');await expect(art.locator('[data-material="citrine"]')).toHaveCount(4);
  await purchase.getByRole('button',{name:'加入购物袋',exact:true}).click();
  await page.getByLabel('石间设计部件',{exact:true}).getByRole('button',{name:/表盘与底座/}).click();await materials.getByRole('button',{name:'天然黑石',exact:true}).click();await expect(art.locator('image[href="/clock-studio/stone-black.webp"]')).toHaveCount(1);await purchase.getByRole('button',{name:'加入购物袋',exact:true}).click();await purchase.getByRole('link',{name:'查看购物袋 →',exact:true}).click();
  await expect(page.locator('.bag-item')).toHaveCount(2);await expect(page.locator('.total')).toContainText('1,376.00');
  const black=page.locator('.bag-item').filter({hasText:'天然黑石'}),grey=page.locator('.bag-item').filter({hasText:'天然灰石'});
  await expect(grey.getByLabel('石间设计效果图',{exact:true})).toHaveAttribute('data-finish','grey');await expect(black.getByLabel('石间设计效果图',{exact:true})).toHaveAttribute('data-finish','black');
  await black.locator('summary').click();await expect(black.locator('.product-fields')).toContainText('石板材质');await expect(black.locator('.product-fields')).toContainText('天然黑石');await black.getByRole('link',{name:'查看这份设计 ↗',exact:true}).click();await expect(art).toHaveAttribute('data-finish','black');await expect(art.locator('[data-material="citrine"]')).toHaveCount(4);
  for(const file of ['stone-black','stone-grey']){const r=await request.get(`/clock-studio/${file}.webp`);expect(r.status()).toBe(200);expect(r.headers()['content-type']).toContain('image/webp');}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
