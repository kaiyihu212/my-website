import { test, expect } from '@playwright/test';

test('品牌故事图片完整，品牌定位在电脑端保持一行，手机端可顺畅阅读', async ({ page, isMobile }) => {
  await page.goto('/story');
  await expect(page.getByRole('heading', { name: '以东方意趣，与日常相伴。', exact: true })).toBeVisible();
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
  await page.getByRole('link', { name: '探索全部作品', exact: true }).click();
  await expect(page).toHaveURL(/\/shop\/?$/);
  await page.goto('/story');
  await page.getByRole('link', { name: '走进 DIY Studio', exact: true }).click();
  await expect(page).toHaveURL(/\/studio\/?$/);
  await expect(page.getByRole('heading', { name: '从这三款作品开始', exact: true })).toBeVisible();
  await page.goto('/story');
  const balance = page.locator('[aria-labelledby="story-balance-title"]');
  await balance.getByRole('link', { name: '探索五行', exact: true }).click();
  await expect(page).toHaveURL(/\/wuxing\/?$/);
  await expect(page.getByRole('heading', { name: '五行灵感系列', exact: true })).toBeVisible();
  await page.goto('/story');
  await balance.getByRole('link', { name: '探索心意', exact: true }).click();
  await expect(page).toHaveURL(/\/intentions\/?$/);
  await expect(page.getByRole('heading', { name: '探索你的心意', exact: true })).toBeVisible();
});

test('自然取材与两层平衡叙事连续可读，脉轮入口进入详情页', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/story');
  const chapterIds = ['story-intro-title', 'story-nature-title', 'story-materials-title', 'story-balance-title', 'story-chakra-title', 'story-symbol-title', 'story-closing-title', 'story-diy-title'];
  const sections = page.locator('main section');
  expect(await sections.evaluateAll((nodes, ids) => {
    const chapters = ids.map(id => nodes.find(node => node.getAttribute('aria-labelledby') === id));
    return chapters.every((chapter, index) => chapter && (index === 0 || Boolean(chapters[index - 1]!.compareDocumentPosition(chapter) & Node.DOCUMENT_POSITION_FOLLOWING)));
  }, chapterIds)).toBe(true);
  const closing = page.locator('[aria-labelledby="story-closing-title"]');
  await expect(closing.locator('[aria-labelledby="story-diy-title"]')).toHaveCount(1);
  await expect(closing.getByRole('link')).toHaveCount(3);
  await expect(page.locator('main')).toContainText('以五行为灵感，赋予作品不同的主题与寓意');
  await expect(page.locator('main')).toContainText('寻找属于自己的平衡');
  await expect(page.locator('main')).not.toContainText('从一份灵感，到一件相伴的作品');
  const materials = page.getByRole('list', { name: '自然材料与产区', exact: true });
  await expect(materials.locator('li')).toHaveCount(6);
  await expect(materials).toContainText('满天星花束');
  await expect(materials).toContainText('麦秆菊花束');
  await expect(materials).toContainText('产自云南昆明');
  await expect(page.locator('main img[src="/story/materials-origins.webp"]')).toHaveCount(0);
  await expect(page.locator('main img[src*="materials-story"]')).toHaveCount(0);
  await page.getByRole('link', { name: '探索七脉轮', exact: true }).click();
  await expect(page).toHaveURL(/\/chakras\/?$/);
  await expect(page.getByRole('heading', { name: '七脉轮探索', exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});
