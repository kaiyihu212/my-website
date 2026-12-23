import {test,expect} from '@playwright/test';
import {products} from '../lib/data';
import {priceCart,normalizeBag} from '../lib/cart';
import {showcasePrices} from '../lib/showcase-prices';

test('全部在售展示商品有价格，27款新作采用对应展示价格且购物袋不丢失',()=>{
 expect(Object.keys(showcasePrices)).toHaveLength(27);
 for(const p of products){expect(p.price,p.id).toBeGreaterThan(0);expect(p.status).not.toBe('concept');}
 for(const [id,price] of Object.entries(showcasePrices)){
  const p=products.find(p=>p.id===id)!;expect(p.price,id).toBe(price);expect(p.status).toBe('showcase');
  const items=[{id,size:p.sizes[0],quantity:2}];expect(normalizeBag(items)).toEqual(items);expect(priceCart(items)).toMatchObject({total:price*2,quantity:2,unpricedQuantity:0,giftQuantity:0});
 }
});

test('玉岚、釉华与手链可加袋，刷新保留数量与最新价格，结算不发起真实支付',async({page})=>{
 for(const [id,count] of [['garden-yulan-large',2],['garden-youhua-amber',1],['v3-bracelet-05',1]] as const){
  await page.goto(`/product/${id}`);await expect(page.locator('.detail-price')).toContainText(`${showcasePrices[id]}.00`);
  for(let i=1;i<count;i++)await page.getByRole('button',{name:'增加购买数量',exact:true}).click();
  await page.getByRole('button',{name:'加入购物袋',exact:true}).click();
 }
 await page.goto('/bag');await expect(page.locator('.bag-item')).toHaveCount(3);await expect(page.locator('.total')).toContainText('2,882.00');
 await page.reload();await expect(page.locator('.bag-item')).toHaveCount(3);await expect(page.locator('.total')).toContainText('2,882.00');
 await page.getByRole('link',{name:'去结算',exact:true}).click();await expect(page.locator('h1')).toHaveText('确认订单');await expect(page.getByRole('button',{name:'确认并支付',exact:true})).toBeDisabled();await expect(page.locator('.checkout-availability')).toContainText('展示站');
 await page.goto('/gardens');await expect(page.locator('.product-card')).toHaveCount(11);await expect(page.locator('main')).not.toContainText(/暂未开放|待定|待确认/);
});
