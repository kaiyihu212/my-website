import { products, type Product } from "./data";
// Keep every garden together before spheres and other natural-crystal objects.
export function naturalCrystalOrder(product: Product): number {
  return product.category === "garden" ? 0 : 1;
}
// All decorative objects: gardens and homeware, followed by spheres and trays.
export function crystalDecorOrder(product: Product): number {
  if (product.category === "garden") return 0;
  if (product.category === "clock") return 1;
  if (product.category === "moon-decor") return 2;
  if (product.id === "rose-tray" || product.id === "clear-tray") return 5;
  if (product.category === "sphere") return 4;
  return 3;
}
// Curated homeware sequence: clocks, lunar decor, clusters, then jewelry trays.
export function homeDecorOrder(product: Product): number {
  if (product.category === "clock") return 0;
  if (product.category === "moon-decor") return 1;
  if (product.id === "amethyst-cluster") return 2;
  return 3;
}
export const elements = [
  {
    id: "mu",
    name: "木",
    theme: "生长",
    color: "#81917b",
    story: "枝叶舒展，生长有时。在青绿、木色与轻盈的形态里，留一份向前的余地。",
    garden: "garden-1",
  },
  {
    id: "huo",
    name: "火",
    theme: "热忱",
    color: "#ad7f72",
    story:
      "不必耀眼，也可以有自己的光。从柔粉、暖色与紫色的层次，发现日常的热爱。",
    garden: "garden-2",
  },
  {
    id: "tu",
    name: "土",
    theme: "安定",
    color: "#b39b72",
    story:
      "石材与大地的色泽，带来朴素的视觉重心。在熟悉的物件中，找到自己的节奏。",
    garden: "garden-3",
  },
  {
    id: "jin",
    name: "金",
    theme: "澄澈",
    color: "#b3ada0",
    story: "以简洁的轮廓回应清透的色泽。留白之中，看见细微而清楚的美。",
    garden: "garden-4",
  },
  {
    id: "shui",
    name: "水",
    theme: "流动",
    color: "#7d969b",
    story: "深浅流转，随形而生。从雾蓝与沉静的色彩出发，感受自然的变化。",
    garden: "garden-5",
  },
] as const;
export const aesthetics = [
  { id: "light", name: "柔和浅色" },
  { id: "earth", name: "自然大地色" },
  { id: "dark", name: "沉稳深色" },
  { id: "clear", name: "通透晶莹" },
];
export const intentionOptions = [
  { id: "calm", name: "平静" },
  { id: "growth", name: "成长" },
  { id: "love", name: "爱与关怀" },
  { id: "confidence", name: "自信" },
  { id: "clarity", name: "澄明" },
  { id: "balance", name: "平衡" },
  { id: "grounding", name: "安定" },
];
export function productElement(p: Product) {
  if(p.gardenSeries && p.gardenSeries!=="wuxing") return "";
  if (p.mainWuXing) return p.mainWuXing;
  const m = p.material;
  return m.includes("粉晶") || m.includes("紫水晶")
    ? "火"
    : m.includes("烟晶") || m.includes("黄水晶")
      ? "土"
      : m.includes("海蓝宝")
        ? "水"
        : m.includes("木质")
          ? "木"
          : "金";
}
export function productAesthetics(p: Product): string[] {
  if (p.aestheticTags) return p.aestheticTags;
  return p.material.includes("烟晶")
    ? ["dark", "earth"]
    : p.material.includes("黄水晶")
      ? ["earth", "clear"]
      : p.material.includes("白水晶")
        ? ["clear", "light"]
        : ["light"];
}
export function recommend(intention: string, aesthetic: string) {
  return products
    .filter((p) => p.category !== "accessory")
    .map((p) => {
      const intentionMatch = (p.intentionTags || [p.intention]).includes(
        intention,
      );
      const aestheticMatch = productAesthetics(p).includes(aesthetic);
      return {
        product: p,
        score: Number(intentionMatch) * 2 + Number(aestheticMatch),
        exact: intentionMatch && aestheticMatch,
        intentionMatch,
        aestheticMatch,
      };
    })
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
}
