import {test,expect} from '@playwright/test';
import {defaultClock} from '../lib/clock-studio';
import {customizationHref,type StudioCustomization} from '../lib/studio-commerce';

const cases=[
  {label:'年轮',id:'clock-wood',route:'clock',art:'时钟设计效果图',detailLink:'定制这款年轮时钟'},
  {label:'石间',id:'clock-stone',route:'stone',art:'石间设计效果图',detailLink:'定制这款石间时钟'},
  {label:'月映',id:'moon-decor',route:'moon',art:'月映设计效果图',detailLink:'定制这款月映装饰'},
];

test('从导航进入先看到三款产品、定制理念与步骤，详情和设计入口各自可用',async({page,isMobile,request})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/shop');
  if(isMobile){await page.getByRole('button',{name:'打开导航',exact:true}).click();await page.getByRole('navigation',{name:'移动导航'}).getByRole('link',{name:'DIY Studio',exact:true}).click();}
  else {await page.getByRole('navigation',{name:'主导航',exact:true}).getByRole('link',{name:'探索商品',exact:true}).hover();await page.getByRole('navigation',{name:'主导航',exact:true}).getByRole('link',{name:'DIY Studio',exact:true}).click();}
  await expect(page).toHaveURL(/\/studio\/?$/);await expect(page.locator('#clock-workspace')).toHaveCount(0);
  const cards=page.getByLabel('可定制的三款作品',{exact:true}).locator('article');await expect(cards).toHaveCount(3);
  await expect(page.getByRole('heading',{name:'三步，开始你的设计',exact:true})).toBeVisible();await expect(page.locator('#studio-how ol li')).toHaveCount(3);
  const photo=await request.get('/studio/materials-story.webp');expect(photo.status()).toBe(200);expect(photo.headers()['content-type']).toContain('image/webp');
  for(const item of cases){
    await page.getByRole('link',{name:`查看详情 · ${item.label}`,exact:true}).click();await expect(page).toHaveURL(new RegExp(`/product/${item.id}/?$`));await expect(page.locator('h1')).toBeVisible();
    await page.getByRole('link',{name:item.detailLink,exact:true}).click();await expect(page).toHaveURL(new RegExp(`/studio/${item.route}/?$`));await expect(page.getByLabel(item.art,{exact:true})).toBeVisible();
    await page.getByRole('link',{name:'← 返回 DIY Studio',exact:true}).click();await expect(cards).toHaveCount(3);await expect(page.locator('#clock-workspace')).toHaveCount(0);
    await page.getByRole('link',{name:`开始 DIY · ${item.label}`,exact:true}).click();await expect(page.getByLabel(item.art,{exact:true})).toBeVisible();await page.getByRole('link',{name:'← 返回 DIY Studio',exact:true}).click();
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
});

test('旧版年轮配置链接恢复指定设计，普通菜单与无效配置继续停留介绍页',async({page})=>{
  const custom:StudioCustomization={version:1,kind:'clock',design:{...defaultClock(),hands:'silver',markerCount:12,markers:defaultClock().markers.map(m=>({...m,material:'rose'}))}};
  expect(customizationHref(custom)).toMatch(/^\/studio\/clock\?design=/);
  await page.goto(`/studio?design=${encodeURIComponent(JSON.stringify(custom))}`);await expect(page).toHaveURL(/\/studio\/clock\/?\?design=/);
  const art=page.getByLabel('时钟设计效果图',{exact:true});await expect(art).toHaveAttribute('data-hands','silver');await expect(art.locator('[data-material="rose"]')).toHaveCount(12);
  await page.getByRole('link',{name:'← 返回 DIY Studio',exact:true}).click();await expect(page.locator('#clock-workspace')).toHaveCount(0);
  await page.goto('/studio?design=broken');await expect(page.getByRole('heading',{name:'把喜欢，设计成日常。',exact:true})).toBeVisible();await expect(page.locator('#clock-workspace')).toHaveCount(0);
});
