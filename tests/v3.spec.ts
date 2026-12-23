import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { products, retiredBracelets, chakras } from "../lib/data";
import { normalizeBag, priceCart } from "../lib/cart";
import {
  templates,
  initialStudio,
  studioProblem,
  parseStudio,
  studioKey,
} from "../lib/studio";
import { recommend } from "../lib/catalogue";

test("仅下架旧版6款手链，其他13款原商品保留；27款新作采用展示售价并保留库存来源状态", () => {
  const legacy = JSON.parse(
    readFileSync("docs/v3/legacy-inventory.json", "utf8"),
  );
  for (const product of legacy.products.filter(
    (p: { category: string }) => p.category !== "bracelet",
  ))
    expect(
      products.find((p) => p.id === product.id),
      product.id,
    ).toEqual(product);
  expect(products).toHaveLength(40);
  expect(new Set(products.map((p) => p.id)).size).toBe(40);
  const added = products.filter((p) => p.status === "showcase");
  expect(added).toHaveLength(27);
  for (const p of added) {
    expect(p.price).toBeGreaterThan(0);
    expect(p.inventoryStatus).toBe("unconfirmed");
    if(!p.gardenSeries || p.gardenSeries==="wuxing") expect(p.mainWuXing).toBeTruthy();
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
      { id: "garden-1", size: "图示款式", quantity: 1 },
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

test("V3全部新增页面、筛选与新作展示价", async ({ page, request }) => {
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
  for (const p of products.filter((p) => p.status === "showcase"))
    expect((await request.get("/product/" + p.id)).status(), p.id).toBe(200);
  await page.goto("/shop?category=garden");
  await expect(page.locator(".product-card")).toHaveCount(11);
  await page.getByLabel("五行主题").selectOption("jin");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(page.locator(".product-card")).toContainText("霁光");
  await page.goto("/product/v3-bracelet-01");
  await expect(
    page.getByRole("button", { name: "加入购物袋", exact:true }),
  ).toBeEnabled();
  await expect(page.locator(".detail-price")).toContainText("398.00");
  await expect(page.locator(".product-fields")).not.toContainText("耳针");
  expect(errors).toEqual([]);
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
    expect(p.wornPhotoIndex).toBeGreaterThanOrEqual(0);
    expect(p.wornPhotoIndex).toBeLessThan((p.wornPhotoColumns ?? 1) ** 2);
  }
});

test("旧款手链不再展示或进入购物袋，疏影使用圆珠蜜蜡结构", async ({
  page,
  request,
}) => {
  expect(retiredBracelets.map((p) => p.id)).toEqual([
    "rose",
    "amethyst",
    "smoky",
    "citrine",
    "aquamarine",
    "quartz",
  ]);
  for (const p of retiredBracelets) {
    expect(products.some((active) => active.id === p.id)).toBe(false);
    expect(normalizeBag([{ id: p.id, size: p.sizes[0], quantity: 1 }])).toEqual(
      [],
    );
    expect((await request.get(`/product/${p.id}`)).status()).toBe(404);
  }
  for (const chakra of chakras)
    expect(products.some((p) => p.id === chakra[5])).toBe(true);
  const shuying = products.find((p) => p.id === "v3-bracelet-05")!;
  expect(shuying.mainWuXing).toBe("金");
  expect(shuying.beadType).toBe("中小号圆珠");
  expect(JSON.stringify(shuying)).not.toMatch(/沉香|透明扁珠|银色/);
  expect(shuying.description).toContain("一颗蜜蜡");
  await page.addInitScript(() =>
    localStorage.setItem(
      "lunamoon-bag",
      JSON.stringify([
        { id: "rose", size: "16 厘米", quantity: 1 },
        { id: "rose-studs", size: "一对 · 椭圆款", quantity: 1 },
      ]),
    ),
  );
  await page.goto("/bag");
  await expect(page.locator(".bag-item")).toHaveCount(1);
  await expect(page.locator(".bag-item")).toContainText("柔语");
  await expect(page.locator(".total")).toContainText("196.00");
  await page.goto("/shop?category=bracelet");
  await expect(page.locator(".product-card")).toHaveCount(13);
  await expect(page.locator(".product-grid")).not.toContainText("六颗沉香");
  await page.goto("/product/v3-bracelet-05");
  await expect(page.locator("h1")).toContainText("白水晶圆珠与蜜蜡");
  await expect(page.locator(".product-fields")).toContainText(
    "透明白水晶中小号圆珠 · 一颗蜜蜡主珠",
  );
});
