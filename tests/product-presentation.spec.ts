import { test, expect } from "@playwright/test";
import { products } from "../lib/data";

test("全站商品信息省略阶段占位文案，新作显示价格与选购入口", async ({ page }) => {
  const placeholders = /待打样|待确认|待复核|待实物|未核实|开售前确认|设计材料|设计概念|方案示意/;
  const routes = ["/", "/shop", "/studio", "/bag", "/intentions", "/wuxing", ...["mu", "huo", "tu", "jin", "shui"].map(e => `/wuxing/${e}`), ...products.map(p => `/product/${p.id}`)];
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("h1"), route).toBeVisible();
    expect(await page.locator("body").innerText(), route).not.toMatch(placeholders);
    // Include collapsed information sections as well as visible copy.
    if (await page.locator(".product-information").count())
      await expect(page.locator(".product-information"), route).not.toContainText(placeholders);
  }
  await page.goto("/product/v3-bracelet-02");
  await expect(page.getByRole("button", { name: "加入购物袋", exact: true })).toBeEnabled();
  await expect(page.locator(".size-options")).toHaveCount(1);
  await expect(page.locator(".product-fields")).not.toContainText(/珠径与手围|矿物与金属|重量/);
});

test("独立图片铺满相框，拼图保留准确单元格与佩戴切换", async ({ page, isMobile }) => {
  for (const id of ["v3-bracelet-02", "v3-bracelet-07", "v3-bracelet-08", "garden-1", "garden-2", "garden-3", "garden-4", "garden-5", "clock-wood"]) {
    await page.goto(`/product/${id}`);
    const frame = page.locator(".detail-image .gallery-still .catalogue-photo");
    const img = frame.locator("img");
    await expect(img).toHaveCSS("object-fit", "cover");
    const fillsFrame = await frame.evaluate(node => {
      const bounds = node.getBoundingClientRect();
      const photo = node.querySelector("img")!;
      const actual = photo.getBoundingClientRect();
      return Math.abs(actual.width - bounds.width) < 1 && Math.abs(actual.height - bounds.height) < 1;
    });
    expect(fillsFrame, id).toBe(true);
  }
  await page.goto("/product/v3-bracelet-05");
  const gallery = page.locator(".detail-image .product-gallery");
  await expect(gallery.locator(".gallery-still img")).toHaveCSS("object-fit", "fill");
  if (isMobile) await gallery.getByRole("button", { name: /查看佩戴/ }).click();
  else await gallery.hover();
  await expect(gallery.locator(".gallery-worn")).toHaveCSS("opacity", "1");
});
