import {test,expect} from '@playwright/test';

test('首页保留八字互动，导航提供心意与手记下的七脉轮入口',async({page,isMobile})=>{
  await page.goto('/');
  await expect(page.locator('.editorial-hero a[href="/bazi"]')).toHaveCount(0);
  await expect(page.locator('.editorial-hero a[href="/intentions"]')).toHaveCount(0);
  const bazi=page.getByRole('region',{name:'八字与水晶',exact:true});
  expect(await bazi.evaluate(node=>node.getBoundingClientRect().top>=innerHeight)).toBe(true);
  expect(await bazi.evaluate(node=>{
    const fiveElements=document.querySelector('.element-tiles')?.closest('section');
    const gardens=document.querySelector('.garden-showcase');
    return Boolean(fiveElements&&(fiveElements.compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING))&&Boolean(gardens&&(node.compareDocumentPosition(gardens)&Node.DOCUMENT_POSITION_FOLLOWING));
  })).toBe(true);
  await bazi.getByRole('link',{name:'开始八字探索',exact:true}).click();
  await expect(page).toHaveURL(/\/bazi/);await expect(page.getByLabel('公历出生日期')).toBeVisible();
  await page.goto('/');
  if(isMobile)await page.getByRole('button',{name:'打开导航',exact:true}).click();
  const nav=page.getByRole('navigation',{name:isMobile?'移动导航':'主导航',exact:true});
  await expect(nav.getByRole('link',{name:'探索心意',exact:true})).toHaveAttribute('href',/^\/intentions\/?$/);
  if(!isMobile)await nav.getByRole('link',{name:'月序手记',exact:true}).hover();
  await nav.getByRole('link',{name:'七脉轮文化专题',exact:true}).click();
  await expect(page).toHaveURL(/\/chakras/);await expect(page.getByRole('heading',{name:'七脉轮探索',exact:true})).toBeVisible();
  await expect(page.locator('.chakra-guide-item')).toHaveCount(7);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('东方灵感连续呈现品牌主张、五行互动和设计作品，精选位于整个板块之后',async({page})=>{
  await page.goto('/');
  const chapter=page.getByRole('region',{name:'东方灵感',exact:true});
  await expect(chapter.getByRole('heading',{name:'以东方意趣，与日常相伴。',exact:true})).toBeVisible();
  await expect(chapter.locator('.element-tiles a')).toHaveCount(5);
  await expect(chapter.getByRole('link',{name:'开始八字探索',exact:true})).toHaveAttribute('href',/^\/bazi\/?$/);
  await expect(chapter.locator('.garden-overview-grid article')).toHaveCount(0);
  await expect(page.locator('.garden-overview-grid article')).toHaveCount(3);
  await expect(chapter.getByRole('navigation',{name:'东方灵感主题',exact:true}).locator('a')).toHaveText(['五行 · 色彩','八字 · 互动','阴阳 · 对照','月相 · 循环']);
  expect(await chapter.evaluate(node=>{
    const parts=['home-wuxing','home-bazi','home-yinyang','home-moon'].map(id=>node.querySelector(`#${id}`)!.getBoundingClientRect());
    return parts.every((part,index)=>index===0||part.top>=parts[index-1].bottom-1);
  })).toBe(true);
  await expect(page.locator('.product-worlds .world').nth(1).locator('img')).toHaveAttribute('src','/v3/gardens/scenes/youhua-burgundy.webp');
  await expect(chapter.locator('.monthly-selection')).toHaveCount(0);
  expect(await page.locator('.monthly-selection').evaluate(node=>{
    const chapter=document.querySelector('.home-oriental');
    return Boolean(chapter&&(chapter.compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING))&&!chapter?.contains(node);
  })).toBe(true);
  await chapter.getByRole('navigation',{name:'东方灵感主题',exact:true}).getByRole('link',{name:'阴阳 · 对照',exact:true}).click();
  await expect(page).toHaveURL(/#home-yinyang$/);await expect(page.getByRole('heading',{name:'在相映之间，找到平衡。',exact:true})).toBeInViewport();
  await chapter.getByRole('link',{name:'了解阴阳灵感',exact:true}).click();await expect(page.locator('h1')).toHaveText('阴阳 · 在变化中相处');
  await page.goto('/');await page.getByRole('region',{name:'东方灵感',exact:true}).getByRole('link',{name:'看看月相摆件',exact:true}).click();
  await expect(page).toHaveURL(/\/product\/moon-decor/);await expect(page.locator('h1')).toHaveText('月映 · 月相磁吸装饰');
});
