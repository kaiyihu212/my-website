import {test,expect} from '@playwright/test';

test('首页下滑发现八字互动，顶部直接进入七脉轮，撤下心意入口',async({page,isMobile})=>{
  await page.goto('/');
  await expect(page.locator('.editorial-hero a[href="/bazi"]')).toHaveCount(0);
  await expect(page.locator('a[href="/intentions"]')).toHaveCount(0);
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
  await expect(nav.getByRole('link',{name:'探索心意',exact:true})).toHaveCount(0);
  await nav.getByRole('link',{name:'七脉轮探索',exact:true}).click();
  await expect(page).toHaveURL(/\/chakras/);await expect(page.getByRole('heading',{name:'七脉轮探索',exact:true})).toBeVisible();
  await expect(page.locator('.chakra-guide-item')).toHaveCount(7);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
