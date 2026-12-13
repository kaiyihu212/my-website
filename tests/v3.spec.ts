import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { products } from "../lib/data";
import { normalizeBag, priceCart } from "../lib/cart";
import {
  templates,
  initialStudio,
  studioProblem,
  parseStudio,
  studioKey,
} from "../lib/studio";
import { recommend } from "../lib/catalogue";

test("原有19款商品完整保留；21款新概念不虚构价格与库存", () => {
  const legacy = JSON.parse(
    readFileSync("docs/v3/legacy-inventory.json", "utf8"),
  );
  for (const product of legacy.products)
    expect(
      products.find((p) => p.id === product.id),
      product.id,
    ).toEqual(product);
  expect(products).toHaveLength(40);
  expect(new Set(products.map((p) => p.id)).size).toBe(40);
  const added = products.filter((p) => p.status === "concept");
  expect(added).toHaveLength(21);
  for (const p of added) {
    expect(p.price).toBeNull();
    expect(p.inventoryStatus).toBe("unconfirmed");
    expect(p.mainWuXing).toBeTruthy();
    expect(readFileSync("public" + p.image).length).toBeGreaterThan(0);
  }
  expect(
    recommend("love", "light").filter((x) => x.exact).length,
  ).toBeGreaterThan(1);
  expect(recommend("growth", "dark").some((x) => !x.exact)).toBeTruthy();
});

test("DIY规则、畸形配置、重复添加与球类赠品互不混淆", () => {
  for (const t of templates)
    expect(
      studioProblem({
        version: 1,
        template: t.id,
        container: t.container,
        main: t.main,
        auxiliary: [...t.auxiliary],
        decoration: t.decoration,
      }),
    ).toBeNull();
  expect(parseStudio({})).toBeNull();
  expect(studioProblem({ ...initialStudio, auxiliary: ["green"] })).toContain(
    "辅助",
  );
  expect(studioProblem({ ...initialStudio, container: "stone" })).toContain(
    "空气凤梨",
  );
  expect(
    studioProblem({
      ...initialStudio,
      container: "stone",
      auxiliary: ["clear", "purple"],
      decoration: "flowers",
    }),
  ).toContain("容量");
  const item = {
    id: "diy-garden",
    size: studioKey(initialStudio),
    quantity: 1,
    configuration: initialStudio,
  };
  expect(normalizeBag([item, item])).toHaveLength(1);
  expect(normalizeBag([item, item])[0].quantity).toBe(2);
  expect(priceCart([item])).toMatchObject({
    total: 0,
    unpricedQuantity: 1,
    sphereQuantity: 0,
    giftQuantity: 0,
  });
  expect(
    normalizeBag([
      { ...item, configuration: { ...initialStudio, main: "fake" } },
      { id: "garden-1", size: "设计概念 · 规格待确认", quantity: 1 },
    ]),
  ).toEqual([]);
  const sphere = products.find((p) => p.id === "clear-sphere")!,
    stand = products.find((p) => p.id === "sphere-stand")!;
  expect(
    priceCart([
      { id: sphere.id, size: sphere.sizes[0], quantity: 2 },
      { id: stand.id, size: stand.sizes[0], quantity: 1 },
      item,
    ]),
  ).toMatchObject({
    giftQuantity: 1,
    total: 808,
    discount: 96,
    unpricedQuantity: 1,
  });
});

test("V3全部新增页面、筛选与概念商品关闭购买", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of [
    "/wuxing",
    "/wuxing/mu",
    "/wuxing/huo",
    "/wuxing/tu",
    "/wuxing/jin",
    "/wuxing/shui",
    "/studio",
    "/inspiration",
    "/inspiration/yinyang",
    "/inspiration/moon",
    "/product/clock-wood",
  ]) {
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      route,
    ).toBe(true);
  }
  for (const p of products.filter((p) => p.status === "concept"))
    expect((await request.get("/product/" + p.id)).status(), p.id).toBe(200);
  await page.goto("/shop?category=garden");
  await expect(page.locator(".product-card")).toHaveCount(5);
  await page.getByLabel("五行主题").selectOption("jin");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(page.locator(".product-card")).toContainText("霁光");
  await page.goto("/product/v3-bracelet-01");
  await expect(
    page.getByRole("button", { name: "暂未开放购买" }),
  ).toBeDisabled();
  await expect(page.locator(".detail-price")).not.toContainText("¥");
  await expect(page.locator(".product-fields")).not.toContainText("耳针");
  expect(errors).toEqual([]);
});

test("DIY六步、错误反馈、保存刷新和完整配置购物袋", async ({ page }) => {
  await page.goto("/studio");
  await expect(page.getByRole("img", { name: /概念组合示意/ })).toBeVisible();
  await page.getByRole("button", { name: "下一步 →" }).click();
  await page.getByRole("button", { name: /暖沙色/ }).click();
  await expect(page.getByRole("status")).toContainText("空气凤梨");
  await page.getByRole("button", { name: /奶白陶瓷/ }).click();
  await page.getByRole("button", { name: "下一步 →" }).click();
  await page.getByRole("button", { name: "柔粉", exact: true }).click();
  await page.getByRole("button", { name: "下一步 →" }).click();
  await page.getByRole("button", { name: "浅紫", exact: true }).click();
  await page.getByRole("button", { name: "下一步 →" }).click();
  await page.getByRole("button", { name: "干花", exact: true }).click();
  await page.getByRole("button", { name: "下一步 →" }).click();
  await expect(page.locator(".studio-confirm")).toContainText("柔粉");
  await expect(page.locator(".studio-confirm")).toContainText("浅紫");
  await page.getByRole("button", { name: "保存本地配置" }).click();
  await page.reload();
  await page.getByRole("button", { name: "06 预览确认" }).click();
  await expect(page.locator(".studio-confirm")).toContainText("柔粉");
  await page.getByRole("button", { name: "将概念组合加入购物袋" }).click();
  await page.goto("/bag");
  await expect(page.locator(".bag-item")).toContainText("柔粉");
  await expect(page.locator(".bag-item")).toContainText("干花");
  await expect(page.locator(".order-summary")).toContainText("未计入金额");
  await page.reload();
  await expect(page.locator(".bag-item")).toContainText("浅紫");
  await page.goto("/checkout");
  await expect(
    page.getByRole("button", { name: "在线支付暂未开放", exact: true }),
  ).toBeDisabled();
});

test("两步推荐可回退、相近匹配和重新选择", async ({ page }) => {
  await page.goto("/intentions");
  await expect(
    page.getByRole("button", { name: "下一步：选择审美偏好 →" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "成长", exact: true }).click();
  await page.getByRole("button", { name: "下一步：选择审美偏好 →" }).click();
  await page.getByRole("button", { name: "沉稳深色", exact: true }).click();
  await page.getByRole("button", { name: "查看推荐作品 →" }).click();
  await expect(
    page.getByRole("region", { name: "心意推荐结果" }),
  ).toContainText("相近选择");
  await expect(page.locator(".product-card")).not.toHaveCount(0);
  await page.getByRole("button", { name: "重新探索" }).click();
  await page.getByRole("button", { name: "爱与关怀", exact: true }).click();
  await page.getByRole("button", { name: "下一步：选择审美偏好 →" }).click();
  await page.getByRole("button", { name: "柔和浅色", exact: true }).click();
  await page.getByRole("button", { name: "查看推荐作品 →" }).click();
  await expect(
    page.getByRole("region", { name: "心意推荐结果" }),
  ).toContainText("粉晶");
});

test("13款新手链均提供对应佩戴图且可交互切换", async ({ page, isMobile }) => {
  const bracelets = products.filter((p) => p.id.startsWith("v3-bracelet-"));
  expect(bracelets).toHaveLength(13);
  for (const p of bracelets) {
    expect(p.wornImage).toBeTruthy();
    expect(readFileSync("public" + p.wornImage).length).toBeGreaterThan(0);
  }
  for (const id of [
    "v3-bracelet-02",
    "v3-bracelet-05",
    "v3-bracelet-06",
    "v3-bracelet-09",
    "v3-bracelet-10",
    "v3-bracelet-13",
  ]) {
    const p = products.find((p) => p.id === id)!;
    await page.goto("/product/" + id);
    const gallery = page.locator(".detail-image .product-gallery");
    if (isMobile)
      await gallery
        .getByRole("button", { name: p.name + "：查看佩戴", exact: true })
        .click();
    else await gallery.hover();
    await expect(gallery.locator(".gallery-worn")).toHaveCSS("opacity", "1");
    await expect(gallery.locator(".gallery-worn img")).toHaveAttribute(
      "src",
      p.wornImage!,
    );
    const n = Number(id.slice(-2)) - 1;
    expect(p.wornPhotoIndex).toBe((n - 1) % 4);
  }
});
