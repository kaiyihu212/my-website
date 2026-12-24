import {test,expect} from '@playwright/test';
import {products} from '../lib/data';
import {normalizeBag,priceCart,productForItem,type CartItem} from '../lib/cart';
import {defaultClock} from '../lib/clock-studio';
import {defaultMoon} from '../lib/moon-studio';
import {customizationKey,parseStudioCustomization,readStudioCustomization,STUDIO_IDS,type StudioCustomization} from '../lib/studio-commerce';

const moon:StudioCustomization={version:1,kind:'moon',design:{...defaultMoon(),size:'small',plate:'celadon',crystal:'rose'}};
const clock:StudioCustomization={version:1,kind:'clock',design:defaultClock()};
const item=(customization:StudioCustomization,quantity=1):CartItem=>({id:STUDIO_IDS[customization.kind],size:customizationKey(customization),quantity,customization});

test('定制购物袋校验配置、派生价格、区分搭配，并保留普通商品赠礼规则',()=>{
  const forged={...item(moon),size:'forged',price:1};
  const clean=normalizeBag([forged])[0];expect(clean).toEqual(item(moon));expect(productForItem(clean)?.price).toBe(398);
  const large:StudioCustomization={...moon,design:{...moon.design,size:'large'}};
  expect(productForItem(item(large))?.price).toBe(598);expect(productForItem(item(clock))?.price).toBe(628);
  const merged=normalizeBag([item(moon),item(moon),item(large),item(clock)]);
  expect(merged).toHaveLength(3);expect(merged[0].quantity).toBe(2);
  expect(priceCart(merged)).toMatchObject({total:2022,quantity:4,unpricedQuantity:0,sphereQuantity:0,giftQuantity:0});
  const invalid=[{...item(moon),quantity:13},{...item(moon),quantity:0},{...item(moon),quantity:1.1},{...item(moon),id:STUDIO_IDS.clock},{...item(moon),customization:{...moon,design:{...moon.design,size:'bad'}}}];
  expect(normalizeBag(invalid)).toEqual([]);expect(normalizeBag([item(moon,12),item(moon,12)])[0].quantity).toBe(12);
  expect(normalizeBag(JSON.parse(JSON.stringify(merged)))).toEqual(merged);
  const hidden={...clock,design:{...clock.design,markers:clock.design.markers.map((m,i)=>i===1?{...m,material:'rose' as const}:m)}};
  expect(customizationKey(hidden)).toBe(customizationKey(clock));
  expect(normalizeBag([item(hidden),item(clock)])).toHaveLength(1);
  const sphere=products.find(p=>p.id==='clear-sphere')!;
  expect(priceCart([...merged,{id:sphere.id,size:sphere.sizes[0],quantity:2}])).toMatchObject({total:2734,sphereQuantity:2,giftQuantity:1,discount:96});
  for(const value of [null,{}, {version:2,kind:'moon',design:defaultMoon()}, {version:1,kind:'clock',design:{...defaultClock(),markerCount:8}}])expect(parseStudioCustomization(value)).toBeNull();
  expect(readStudioCustomization('broken')).toBeNull();
});

test('月映显示尺寸价格，加入相同和不同搭配，购物袋与结算保留预览和配置',async({page})=>{
  await page.goto('/studio/moon');const purchase=page.getByRole('region',{name:'月映定制选购'});
  await expect(purchase.getByLabel('月映定制价格')).toHaveText('¥598.00');
  await page.getByLabel('月映材料选择',{exact:true}).getByRole('button',{name:'青瓷绿',exact:true}).click();
  await page.getByLabel('月映设计部件').getByRole('button',{name:/盘子大小/}).click();await page.getByRole('button',{name:'小号 · 直径 16 cm',exact:true}).click();
  await expect(purchase.getByLabel('月映定制价格')).toHaveText('¥398.00');
  await page.getByLabel('月映设计部件').getByRole('button',{name:/晶石颜色/}).click();await page.getByRole('button',{name:/粉晶 · 柔粉色/}).click();
  await purchase.getByRole('button',{name:'加入购物袋',exact:true}).click();await purchase.getByRole('button',{name:'加入购物袋',exact:true}).click();
  await expect(purchase.getByRole('status',{name:'月映选购状态'})).toContainText('已加入购物袋');
  await page.getByLabel('月映设计部件').getByRole('button',{name:/盘子颜色/}).click();await page.getByRole('button',{name:'雾灰色',exact:true}).click();await purchase.getByRole('button',{name:'加入购物袋',exact:true}).click();
  await purchase.getByRole('link',{name:'查看购物袋 →',exact:true}).click();
  await expect(page.locator('.bag-item')).toHaveCount(2);await expect(page.locator('.total')).toContainText('1,194.00');
  const celadon=page.locator('.bag-item').filter({hasText:'青瓷绿盘'});await expect(celadon.locator('.quantity span')).toHaveText('2');
  await expect(celadon.getByRole('img',{name:'月映设计效果图',exact:true})).toHaveAttribute('data-plate','celadon');
  await expect(celadon.getByRole('img',{name:'月映设计效果图',exact:true})).toHaveAttribute('data-crystal','rose');
  await celadon.locator('summary').click();await expect(celadon.locator('.product-fields')).toContainText('小号 · 直径 16 cm');await expect(celadon.locator('.product-fields')).toContainText('粉晶');
  await page.reload();await expect(page.locator('.bag-item')).toHaveCount(2);await expect(page.locator('.total')).toContainText('1,194.00');
  await celadon.getByRole('button',{name:'减少月映 · 专属定制装饰数量',exact:true}).click();await expect(page.locator('.total')).toContainText('796.00');
  await page.getByRole('link',{name:'去结算',exact:true}).click();await expect(page.locator('.bag-item')).toHaveCount(2);await expect(page.locator('.total')).toContainText('796.00');
  await expect(page.getByRole('button',{name:'确认并支付',exact:true})).toBeDisabled();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('年轮成品与定制分开，逐颗配置可在购物袋核对和重新查看',async({page})=>{
  await page.goto('/product/clock-wood');await page.getByRole('button',{name:'加入购物袋',exact:true}).click();
  await page.goto('/studio/clock');const materials=page.getByLabel('材料选择',{exact:true}),purchase=page.getByRole('region',{name:'年轮定制选购'});
  await materials.getByRole('button',{name:'12 颗',exact:true}).click();await materials.getByRole('button',{name:'黄水晶',exact:true}).click();
  await page.getByLabel('时钟设计效果图',{exact:true}).getByRole('button',{name:'选择3点刻度',exact:true}).click();await materials.getByRole('button',{name:'粉晶',exact:true}).click();await materials.getByRole('button',{name:'三角形',exact:true}).click();
  await page.getByLabel('设计部件',{exact:true}).getByRole('button',{name:/指针/}).click();await materials.getByRole('button',{name:'银色金属',exact:true}).click();
  await expect(purchase.getByLabel('年轮定制价格')).toHaveText('¥628.00');await purchase.getByRole('button',{name:'加入购物袋',exact:true}).click();await purchase.getByRole('link',{name:'查看购物袋 →',exact:true}).click();
  await expect(page.locator('.bag-item')).toHaveCount(2);await expect(page.locator('.total')).toContainText('1,256.00');
  const custom=page.locator('.bag-item').filter({has:page.getByRole('heading',{name:'年轮 · 专属定制时钟',exact:true})});
  await expect(custom.getByLabel('时钟设计效果图',{exact:true}).locator('[data-marker]')).toHaveCount(12);
  await custom.locator('summary').click();await expect(custom.locator('.product-fields')).toContainText('粉晶 · 三角形');await expect(custom.locator('.product-fields')).toContainText('银色金属');
  await custom.getByRole('link',{name:'查看这份设计 ↗',exact:true}).click();await expect(page).toHaveURL(/design=/);
  const art=page.getByLabel('时钟设计效果图',{exact:true});await expect(art).toHaveAttribute('data-hands','silver');await expect(art.locator('[data-marker="3"]')).toHaveAttribute('data-material','rose');await expect(art.locator('[data-marker="3"]')).toHaveAttribute('data-shape','triangle');
  await materials.getByRole('button',{name:'4 颗',exact:true}).click();await purchase.getByRole('button',{name:'加入购物袋',exact:true}).click();await purchase.getByRole('link',{name:'查看购物袋 →',exact:true}).click();
  await expect(page.locator('.bag-item')).toHaveCount(3);await expect(page.locator('.total')).toContainText('1,884.00');
  const twelve=page.locator('.bag-item').filter({hasText:'12 颗'});await twelve.getByRole('button',{name:'移除年轮 · 专属定制时钟',exact:true}).click();await page.reload();await expect(page.locator('.bag-item')).toHaveCount(2);await expect(page.locator('.total')).toContainText('1,256.00');
});

test('同一搭配数量上限有效，伪造金额和无效定制记录不会影响结算',async({page})=>{
  await page.addInitScript(({good})=>localStorage.setItem('lunamoon-bag',JSON.stringify([{...good,size:'forged',price:0},{...good,id:'custom-clock'},{...good,customization:{version:1,kind:'moon',design:{size:'bad'}}} ])),{good:item(moon)});
  await page.goto('/bag');await expect(page.locator('.bag-item')).toHaveCount(1);await expect(page.locator('.total')).toContainText('398.00');
  await page.goto('/studio/moon');await page.getByLabel('月映设计部件').getByRole('button',{name:/盘子大小/}).click();await page.getByRole('button',{name:'小号 · 直径 16 cm',exact:true}).click();
  const purchase=page.getByRole('region',{name:'月映定制选购'});for(let i=0;i<13;i++)await purchase.getByRole('button',{name:'加入购物袋',exact:true}).click();
  await expect(purchase.getByRole('status',{name:'月映选购状态'})).toContainText('最多可选 12 件');
  await purchase.getByRole('link',{name:'查看购物袋 →',exact:true}).click();const white=page.locator('.bag-item').filter({hasText:'月白盘'});await expect(white.locator('.quantity span')).toHaveText('12');await expect(white.getByRole('button',{name:'增加月映 · 专属定制装饰数量',exact:true})).toBeDisabled();
});
