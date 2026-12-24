import { test, expect } from '@playwright/test';

test('品牌故事图片完整，品牌定位在电脑端保持一行，手机端可顺畅阅读', async ({ page, isMobile }) => {
  await page.goto('/story');
  await expect(page.getByRole('heading', { name: '取意东方，融入日常。', exact: true })).toBeVisible();
  await expect(page.locator('main')).not.toContainText('以上是月序的品牌设计语言');
  await expect(page.locator('main')).not.toContainText('东方取意，日常成形');
  const positioning = page.getByText('以中国传统自然哲学为灵感，融合现代饰品设计、天然晶石美学与个性化数字体验的生活方式品牌。', { exact: true });
  for (const width of isMobile ? [390, 320] : [1440, 1100, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (!isMobile) {
      expect(await positioning.evaluate(node => {
        const range = document.createRange();
        range.selectNodeContents(node);
        return range.getClientRects().length;
      })).toBe(1);
    }
  }
  const symbols = page.getByRole('region', { name: '以月为形，以序为意。', exact: true });
  await expect(symbols.locator('article')).toHaveCount(4);
  for (const image of await page.locator('main img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toBeVisible();
    await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await page.setViewportSize({ width: isMobile ? 390 : 1440, height: 900 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `/workspace/artifacts/brand-story-${isMobile ? 'mobile' : 'desktop'}.png`, fullPage: true });
});

test('品牌理念可继续探索商品与定制', async ({ page }) => {
  await page.goto('/story');
  await page.getByRole('link', { name: '探索五行系列', exact: true }).click();
  await expect(page).toHaveURL(/\/wuxing\/?$/);
  await page.goto('/story');
  await page.getByRole('link', { name: '走进 DIY Studio', exact: true }).click();
  await expect(page).toHaveURL(/\/studio\/?$/);
  await expect(page.getByRole('heading', { name: '从这三款作品开始', exact: true })).toBeVisible();
});
