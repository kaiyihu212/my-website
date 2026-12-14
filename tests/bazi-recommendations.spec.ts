import { test, expect } from '@playwright/test';
import { recommendationsFor } from '../lib/baziRecommendations';

test('新品按材质进入色彩推荐，佩戴与居家分组', () => {
  const gold = recommendationsFor('金');
  expect(gold.wearable.map(p=>p.id)).toEqual(expect.arrayContaining(['v3-bracelet-05','quartz-necklace','v3-bracelet-01']));
  expect(gold.home.map(p=>p.id)).toEqual(expect.arrayContaining(['clear-sphere','clear-tray','garden-4']));
  expect(recommendationsFor('火').wearable.map(p=>p.id)).toContain('rose-studs');
  for(const element of ['木','水'] as const) expect(recommendationsFor(element).wearable.map(p=>p.id)).toContain('aquamarine-earrings');
  for(const element of ['木','火','土','金','水'] as const){
    expect(recommendationsFor(element).wearable.every(p=>['bracelet','necklace','earrings'].includes(p.category))).toBe(true);
    expect(recommendationsFor(element).home.every(p=>['sphere','ornament','garden','clock','moon-decor'].includes(p.category))).toBe(true);
  }
});

test('属金结果展示白水晶项链、理由与单独摆件区，探索不更改个人结果', async ({page}) => {
  await page.goto('/bazi');
  await page.getByLabel('公历出生日期').fill('2000-01-13');
  await page.getByLabel('出生时间',{exact:true}).fill('12:00');
  await page.getByRole('button',{name:'查看八字与水晶灵感'}).click();
  await expect(page.getByRole('heading',{name:'你的日干五行属金',exact:true})).toBeVisible();
  const personal=page.locator('.personal-recommendations');
  const wearable=personal.locator('.wearable-recommendations');
  await expect(wearable.locator('.product-card')).toHaveCount(3);
  await expect(wearable).toContainText('映月 · 白水晶项链');
  await expect(wearable.locator('.recommendation-reason')).toHaveCount(3);
  await expect(wearable).not.toContainText('水晶球');
  await expect(personal.locator('.home-recommendations')).toContainText('清屿 · 白水晶首饰盘');
  await expect(page.locator('.bazi-result')).not.toContainText('喜用');
  await page.getByRole('button',{name:'火',exact:true}).click();
  await expect(page.locator('.alternative-recommendations .wearable-recommendations')).toContainText('柔语 · 粉晶耳钉');
  await expect(page.getByRole('heading',{name:'你的日干五行属金',exact:true})).toBeVisible();
  await expect(wearable).toContainText('映月 · 白水晶项链');
  await wearable.getByRole('link',{name:'映月 · 白水晶项链',exact:true}).click();
  await expect(page).toHaveURL(/\/product\/quartz-necklace/);
  await page.getByRole('button',{name:'加入购物袋',exact:true}).click();
  await page.goto('/bag');await expect(page.locator('.bag-item')).toContainText('映月 · 白水晶项链');
});
