import { test, expect } from "@playwright/test";
import {
  gardenTemplates,
  parseGarden,
  placementProblem,
  gardenStorageKey,
  emptyGarden,
} from "../lib/garden-designer";

test("三维花园配置校验、碰撞与天然形态模板", () => {
  for (const t of gardenTemplates)
    expect(parseGarden(t.document), t.id).toBeTruthy();
  expect(
    parseGarden({
      ...emptyGarden,
      items: [
        { id: "a", material: "unknown", size: "m", x: 0, z: 0, rotation: 0 },
      ],
    }),
  ).toBeNull();
  expect(parseGarden({ ...emptyGarden, mix: Infinity })).toBeNull();
  const item = {
    id: "a",
    material: "clear-point",
    size: "m" as const,
    x: 2,
    z: 0,
    rotation: 0,
  };
  expect(placementProblem(emptyGarden, item)).toContain("盆沿");
  expect(
    parseGarden({
      ...emptyGarden,
      items: [
        { ...item, x: 0 },
        { ...item, id: "b", x: 0 },
      ],
    }),
  ).toBeNull();
  expect(
    parseGarden({ ...emptyGarden, items: [{ ...item, x: 0, rotation: NaN }] }),
  ).toBeNull();
});

test("材料逐件添加、撤回重做、旋转尺寸、保存导入与方案导出", async ({
  page,
  isMobile,
  context,
}, testInfo) => {
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/studio/garden");
  await expect(page.locator("h1")).toContainText("晶石花园");
  await expect(page.locator(".gd-scene")).toHaveAttribute(
    "data-ready",
    "true",
    { timeout: 60000 },
  );
  await expect(page.locator(".gd-material img").first()).toBeVisible({
    timeout: 60000,
  });
  await page.screenshot({
    path: testInfo.outputPath("initial-designer.png"),
    fullPage: true,
  });
  await page.getByRole("button", { name: "从空盆开始", exact: true }).click();
  await page.getByRole("button", { name: "使用这份灵感", exact: true }).click();
  const count = page.locator(".gd-history b");
  await expect(count).toHaveText("0");
  await page.getByRole("button", { name: "白水晶柱", exact: true }).click();
  await page.getByRole("button", { name: /放在盆中/ }).click();
  await expect(count).toHaveText("1");
  await page.getByRole("button", { name: "向右旋转材料" }).click();
  await page.getByRole("button", { name: "将所选材料改为小号" }).click();
  await page.getByRole("button", { name: "撤回上一步" }).click();
  await page.getByRole("button", { name: "重做上一步" }).click();
  await expect(count).toHaveText("1");
  await page.getByRole("button", { name: "保存作品", exact: true }).click();
  const doc = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!),
    gardenStorageKey,
  );
  expect(doc.items[0]).toMatchObject({ material: "clear-point", size: "s" });
  expect(doc.items[0].rotation).toBeCloseTo(Math.PI / 12);
  await page.reload();
  await expect(count).toHaveText("1");
  await page.getByRole("button", { name: "俯视", exact: true }).click();
  await page.getByRole("button", { name: "白水晶柱", exact: true }).click();
  const canvas = page.locator(".gd-scene canvas");
  const box = (await canvas.boundingBox())!;
  const x = box.x + box.width / 2 + box.height * 0.19,
    y = box.y + box.height / 2;
  if (isMobile) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
  await expect(count).toHaveText("2");
  await page.getByRole("button", { name: "保存作品", exact: true }).click();
  const beforeDrag = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!).items[1].x,
    gardenStorageKey,
  );
  await canvas.scrollIntoViewIfNeeded();
  const dragBox = (await canvas.boundingBox())!;
  const dragX = dragBox.x + dragBox.width / 2 + dragBox.height * 0.19,
    dragY = dragBox.y + dragBox.height / 2;
  if (isMobile) {
    const cdp = await context.newCDPSession(page);
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: dragX, y: dragY }],
    });
    for (let i = 1; i <= 5; i++)
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: dragX - (dragBox.height * 0.05 * i) / 5, y: dragY }],
      });
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await cdp.detach();
  } else {
    await page.mouse.move(dragX, dragY);
    await page.mouse.down();
    await page.mouse.move(dragX - dragBox.height * 0.05, dragY, { steps: 5 });
    await page.mouse.up();
  }
  await page.getByRole("button", { name: "保存作品", exact: true }).click();
  const afterDrag = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!).items[1].x,
    gardenStorageKey,
  );
  expect(Math.abs(afterDrag - beforeDrag)).toBeGreaterThan(0.05);
  await page.getByRole("button", { name: "撤回上一步" }).click();
  await expect(count).toHaveText("2");
  await page.getByRole("button", { name: "重做上一步" }).click();
  await page.screenshot({
    path: testInfo.outputPath("canvas-placement.png"),
    fullPage: true,
  });
  await page.getByRole("tab", { name: "盆器", exact: true }).click();
  await page.getByRole("button", { name: "霁光高脚盆", exact: true }).click();
  await page.getByRole("tab", { name: "晶砂", exact: true }).click();
  await page.getByRole("button", { name: "柔粉晶砂", exact: true }).click();
  await page.getByLabel("双色铺砂").check();
  await page.getByLabel("搭配晶砂").selectOption("purple");
  await page.getByRole("button", { name: "保存作品", exact: true }).click();
  expect(
    await page.evaluate(
      (key) => JSON.parse(localStorage.getItem(key)!),
      gardenStorageKey,
    ),
  ).toMatchObject({ pot: "ivory", sand: "pink", secondSand: "purple" });
  await page.getByRole("button", { name: /设计清单/ }).click();
  await expect(page.getByRole("region", { name: "设计清单" })).toContainText(
    "白水晶柱",
  );
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "导出设计", exact: true }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/\.json$/);
  const [image] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "导出三视图", exact: true }).click(),
  ]);
  expect(image.suggestedFilename()).toMatch(/\.png$/);
  await image.saveAs(testInfo.outputPath("three-views.png"));
  await page.getByLabel("导入作品文件").setInputFiles({
    name: "garden.json",
    mimeType: "application/json",
    buffer: Buffer.from(
      JSON.stringify({ design: gardenTemplates[2].document }),
    ),
  });
  await expect(count).toHaveText("3");
  await expect(page.locator(".gd-status")).toContainText("已导入");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await expect(page.locator("body")).not.toContainText(
    /待定|待确认|待打样|设计概念|测试版本/,
  );
  expect(errors).toEqual([]);
});

import { quoteGarden, gardenPriceBook } from "../lib/garden-pricing";
test("逐件计价包含基础套装，未知单价不生成虚假报价", () => {
  const d = {
    ...emptyGarden,
    items: [
      {
        id: "a",
        material: "clear-point",
        size: "m" as const,
        x: 0,
        z: 0,
        rotation: 0,
      },
      {
        id: "b",
        material: "clear-cluster",
        size: "m" as const,
        x: 0.8,
        z: 0,
        rotation: 0,
      },
      {
        id: "c",
        material: "flowers",
        size: "s" as const,
        x: -0.7,
        z: 0,
        rotation: 0,
      },
    ],
  };
  expect(quoteGarden(d)).toBeNull();
  const book = structuredClone(gardenPriceBook);
  book.potBase.celadon = 149;
  book.materialUnit["clear-point"].m = 69;
  book.materialUnit["clear-cluster"].m = 99;
  book.materialUnit.flowers.s = 19;
  expect(quoteGarden(d, book)?.total).toBe(336);
  expect(
    quoteGarden(
      { ...d, items: [...d.items, { ...d.items[0], id: "duplicate-unit" }] },
      book,
    )?.total,
  ).toBe(405);
  book.materialUnit.flowers.s = null;
  expect(quoteGarden(d, book)).toBeNull();
});
