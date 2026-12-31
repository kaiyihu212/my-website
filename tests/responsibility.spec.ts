import { test, expect } from '@playwright/test';

test('可持续发展为统一的一级导航入口，主视觉位于责任宣言之前', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.getByRole('button', { name: '打开导航', exact: true }).click();
  const nav = page.getByRole('navigation', { name: isMobile ? '移动导航' : '主导航', exact: true });
  const primaryLinks = nav.locator(isMobile ? ':scope > div > a' : ':scope > .nav-group > a');
  await expect(primaryLinks).toHaveText(['探索饰品', '五行系列', '探索心意', '东方灵感', '月序手记', '可持续发展', '关于月序']);
  await nav.getByRole('link', { name: '可持续发展', exact: true }).click();
  await expect(page).toHaveURL(/\/responsibility\/?$/);
  await expect(page).toHaveTitle(/我们的责任/);
  const title = page.getByRole('heading', { name: '珍视自然之美，也珍惜自然之源。', exact: true, level: 1 });
  await expect(title).toBeVisible();
  await expect(page.locator('[data-page="responsibility"] header')).toContainText('月序支持可持续发展。自然赋予我们设计灵感，也提供作品所需的资源');
  expect(await title.evaluate(node => {
    const hero = document.querySelector('[data-responsibility-visual="hero"]')!;
    return hero.getBoundingClientRect().bottom <= node.getBoundingClientRect().top;
  })).toBe(true);
});

test('责任专题聚焦选材、循环包装与合作管理，保留材料展示和减少闲置的实践', async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/responsibility');
  const ids = ['responsibility-principles-title', 'responsibility-materials-title', 'responsibility-reuse-title', 'responsibility-packaging-title', 'responsibility-craft-title', 'responsibility-choices-title'];
  expect(await page.evaluate(chapterIds => chapterIds.every((id, index) => {
    const current = document.getElementById(id);
    const previous = index ? document.getElementById(chapterIds[index - 1]) : null;
    return Boolean(current && (!previous || previous.compareDocumentPosition(current) & Node.DOCUMENT_POSITION_FOLLOWING));
  }), ids)).toBe(true);
  const principles = page.getByRole('list', { name: '三项可持续设计原则', exact: true });
  await expect(principles.locator('li')).toHaveCount(3);
  await expect(principles.getByRole('heading')).toHaveText(['审慎选材', '循环包装', '责任合作']);
  const materials = page.getByRole('list', { name: '自然材料与特性', exact: true });
  await expect(materials.locator('li')).toHaveCount(6);
  await expect(materials.getByRole('heading')).toHaveText(['黑胡桃木', '天然晶石', '大理石', '满天星花束', '麦秆菊花束', '空气凤梨']);
  expect(await materials.locator('img').evaluateAll(images => images.map(image => image.getAttribute('src')))).toEqual(['walnut', 'crystal', 'marble', 'babys-breath', 'strawflower', 'air-plant'].map(name => `/story/materials/${name}.webp`));
  await expect(materials).not.toContainText('产自');
  await expect(page.locator('[data-responsibility-visual]')).toHaveCount(3);
  await expect(page.getByRole('list', { name: '五种包装组件', exact: true }).locator('li')).toHaveText(['首饰盒', '首饰收纳袋', '材质说明卡', '产品护理卡', '运输包装']);
  await expect(page.locator('[aria-label="月序包装系统"] img[src="/logos/horizontal.svg"]')).toHaveCount(3);
  await expect(page.getByRole('region', { name: '取材自然，珍惜各自的本真。', exact: true })).toContainText('重视木材及其他天然材料合法、负责任的来源');
  await expect(page.locator('main')).toContainText('工作安全、公平待遇与产品质量');
  const selection = page.getByRole('region', { name: '取材自然，珍惜各自的本真。', exact: true });
  await expect(selection.getByRole('heading', { name: '养护与重组，减少闲置', exact: true, level: 3 })).toBeVisible();
  await expect(page.getByRole('heading', { name: '为长久陪伴而设计', exact: true })).toHaveCount(0);
  const packaging = page.getByRole('region', { name: '包装更轻，信息更清晰', exact: true });
  await expect(packaging).toContainText('月序的包装材料均可回收');
  await expect(packaging).toContainText('依当地回收规则妥善处理');
  await expect(packaging.getByRole('heading', { level: 3 })).toHaveText(['可回收材料', '重复使用与养护', '分类回收与改进']);
  await expect(packaging).toContainText('材质与来源记录');
  await expect(page.locator('#responsibility-transparency-title')).toHaveCount(0);
  await expect(page.getByRole('region', { name: '尊重每一双创造作品的手', exact: true })).toContainText('供应商资质与采购记录');
  for (const width of isMobile ? [390, 320] : [1440, 1100, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  for (const image of await page.locator('main img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await page.setViewportSize({ width: isMobile ? 390 : 1440, height: 900 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `/workspace/artifacts/responsibility-${isMobile ? 'mobile' : 'desktop'}.png`, fullPage: true });
  expect(errors).toEqual([]);
});

test('关于月序仅保留可持续简述，专题结尾与定制入口均可进入原有页面', async ({ page }) => {
  await page.goto('/story');
  await expect(page.locator('main img[src^="/story/materials/"]')).toHaveCount(0);
  await expect(page.locator('[aria-labelledby="story-responsibility-title"]')).toContainText('自然，是月序灵感的起点');
  await page.getByRole('link', { name: '探索我们的可持续理念', exact: true }).click();
  await expect(page).toHaveURL(/\/responsibility\/?$/);
  await page.getByRole('link', { name: '了解 DIY Studio', exact: true }).click();
  await expect(page).toHaveURL(/\/studio\/?$/);
  await expect(page.getByRole('heading', { name: '从这三款作品开始', exact: true })).toBeVisible();
  const destinations = [
    { name: '探索月序的设计理念', route: 'story', heading: '以东方意趣，与日常相伴。' },
    { name: '探索我们的作品', route: 'shop', heading: '水晶商店' },
    { name: '走进 DIY Studio', route: 'studio', heading: '从这三款作品开始' },
  ];
  for (const destination of destinations) {
    await page.goto('/responsibility');
    await page.getByRole('navigation', { name: '继续了解月序', exact: true }).getByRole('link', { name: destination.name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/${destination.route}/?$`));
    await expect(page.getByRole('heading', { name: destination.heading, exact: true })).toBeVisible();
  }
});
