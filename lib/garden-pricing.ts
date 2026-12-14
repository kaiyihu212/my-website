import {
  gardenPots,
  gardenSands,
  gardenMaterials,
  type GardenDocument,
  type GardenSize,
} from "./garden-designer";
export type GardenPriceBook = {
  potBase: Record<string, number | null>;
  sandSurcharge: Record<string, number | null>;
  materialUnit: Record<string, Record<GardenSize, number | null>>;
};
/** Base includes the pot, ordinary crystal sand, assembly and packaging. Only complete price books yield a quote. */
export const gardenPriceBook: GardenPriceBook = {
  potBase: Object.fromEntries(gardenPots.map((p) => [p.id, null])),
  sandSurcharge: Object.fromEntries(gardenSands.map((s) => [s.id, 0])),
  materialUnit: Object.fromEntries(
    gardenMaterials.map((m) => [m.id, { s: null, m: null, l: null }]),
  ),
};
export function quoteGarden(
  d: GardenDocument,
  book: GardenPriceBook = gardenPriceBook,
) {
  const valid = (n: unknown): n is number =>
    typeof n === "number" && Number.isFinite(n) && n >= 0;
  const base = book.potBase[d.pot],
    sand = book.sandSurcharge[d.sand],
    second = d.secondSand ? book.sandSurcharge[d.secondSand] : 0;
  if (!valid(base) || !valid(sand) || !valid(second)) return null;
  const lines = d.items.map((item) => ({
    id: item.id,
    material: item.material,
    size: item.size,
    price: book.materialUnit[item.material]?.[item.size],
  }));
  if (lines.some((line) => !valid(line.price))) return null;
  const sandTotal = d.secondSand
    ? (sand * d.mix + second * (100 - d.mix)) / 100
    : sand;
  const materials = lines.reduce((sum, line) => sum + line.price!, 0);
  return {
    base,
    sand: Math.round(sandTotal * 100) / 100,
    materials: Math.round(materials * 100) / 100,
    total: Math.round((base + sandTotal + materials) * 100) / 100,
    lines,
  };
}
