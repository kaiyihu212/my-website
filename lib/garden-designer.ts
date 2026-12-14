export const gardenPots = [
  {
    id: "celadon",
    name: "青屿浅盆",
    color: "#a6b8a0",
    form: "bowl",
    surface: 0.57,
  },
  {
    id: "ivory",
    name: "霁光高脚盆",
    color: "#eee3cd",
    form: "pedestal",
    surface: 1.12,
  },
  {
    id: "charcoal",
    name: "墨色浅盘",
    color: "#45413b",
    form: "dish",
    surface: 0.39,
  },
  {
    id: "stone",
    name: "山石肌理盆",
    color: "#c5b29c",
    form: "organic",
    surface: 0.66,
  },
] as const;
export const gardenSands = [
  { id: "clear", name: "清透晶砂", color: "#ece8dc" },
  { id: "honey", name: "蜜黄晶砂", color: "#d6b46a" },
  { id: "pink", name: "柔粉晶砂", color: "#d9b0b0" },
  { id: "purple", name: "浅紫晶砂", color: "#b4a0c4" },
  { id: "smoky", name: "烟茶晶砂", color: "#938575" },
  { id: "green", name: "浅绿晶砂", color: "#b1bea3" },
] as const;
export type GardenKind =
  | "point"
  | "cluster"
  | "rough"
  | "sphere"
  | "moss"
  | "flowers"
  | "grass"
  | "branch";
export type GardenMaterial = {
  id: string;
  name: string;
  kind: GardenKind;
  color: string;
  radius: number;
  height: number;
  group: "crystal" | "botanical";
};
export const gardenMaterials: GardenMaterial[] = [
  {
    id: "clear-point",
    name: "白水晶柱",
    kind: "point",
    color: "#edf1e9",
    radius: 0.19,
    height: 1.48,
    group: "crystal",
  },
  {
    id: "green-point",
    name: "青绿晶柱",
    kind: "point",
    color: "#95b399",
    radius: 0.21,
    height: 1.45,
    group: "crystal",
  },
  {
    id: "purple-point",
    name: "紫色晶柱",
    kind: "point",
    color: "#9670ad",
    radius: 0.19,
    height: 1.28,
    group: "crystal",
  },
  {
    id: "smoky-point",
    name: "烟茶晶柱",
    kind: "point",
    color: "#9b8167",
    radius: 0.21,
    height: 1.17,
    group: "crystal",
  },
  {
    id: "honey-point",
    name: "蜜黄晶柱",
    kind: "point",
    color: "#d9b45b",
    radius: 0.2,
    height: 1.18,
    group: "crystal",
  },
  {
    id: "clear-cluster",
    name: "白水晶簇",
    kind: "cluster",
    color: "#e7ede6",
    radius: 0.43,
    height: 0.88,
    group: "crystal",
  },
  {
    id: "purple-cluster",
    name: "紫色晶簇",
    kind: "cluster",
    color: "#a78cb6",
    radius: 0.39,
    height: 0.79,
    group: "crystal",
  },
  {
    id: "blue-cluster",
    name: "雾蓝晶簇",
    kind: "cluster",
    color: "#a9c9d4",
    radius: 0.38,
    height: 0.72,
    group: "crystal",
  },
  {
    id: "clear-rough",
    name: "清透原石",
    kind: "rough",
    color: "#dde9dd",
    radius: 0.31,
    height: 0.56,
    group: "crystal",
  },
  {
    id: "pink-rough",
    name: "柔粉原石",
    kind: "rough",
    color: "#e1b6b9",
    radius: 0.29,
    height: 0.59,
    group: "crystal",
  },
  {
    id: "clear-sphere",
    name: "白水晶球",
    kind: "sphere",
    color: "#e4ece5",
    radius: 0.27,
    height: 0.54,
    group: "crystal",
  },
  {
    id: "pink-sphere",
    name: "粉色晶球",
    kind: "sphere",
    color: "#d9afb3",
    radius: 0.27,
    height: 0.54,
    group: "crystal",
  },
  {
    id: "moss",
    name: "永生苔藓",
    kind: "moss",
    color: "#7e8654",
    radius: 0.34,
    height: 0.17,
    group: "botanical",
  },
  {
    id: "flowers",
    name: "永生小花",
    kind: "flowers",
    color: "#e4d5b5",
    radius: 0.23,
    height: 0.83,
    group: "botanical",
  },
  {
    id: "grass",
    name: "仿真细叶草",
    kind: "grass",
    color: "#768661",
    radius: 0.29,
    height: 0.88,
    group: "botanical",
  },
  {
    id: "branch",
    name: "永生枝叶",
    kind: "branch",
    color: "#9ca58b",
    radius: 0.24,
    height: 0.79,
    group: "botanical",
  },
];
export const gardenSizes = [
  { id: "s", name: "小号", scale: 0.72 },
  { id: "m", name: "中号", scale: 1 },
  { id: "l", name: "大号", scale: 1.24 },
] as const;
export type GardenSize = (typeof gardenSizes)[number]["id"];
export type PlacedMaterial = {
  id: string;
  material: string;
  size: GardenSize;
  x: number;
  z: number;
  rotation: number;
};
export type GardenDocument = {
  version: 1;
  name: string;
  pot: string;
  sand: string;
  secondSand: string | null;
  mix: number;
  items: PlacedMaterial[];
};
export const gardenStorageKey = "lunamoon-garden-designer-v1";
export const emptyGarden: GardenDocument = {
  version: 1,
  name: "我的晶石花园",
  pot: "celadon",
  sand: "clear",
  secondSand: null,
  mix: 50,
  items: [],
};
export const gardenTemplates: {
  id: string;
  name: string;
  document: GardenDocument;
}[] = [
  {
    id: "green",
    name: "青屿 · 自然相伴",
    document: {
      ...emptyGarden,
      name: "青屿 · 我的自然一隅",
      items: [
        {
          id: "a",
          material: "green-point",
          size: "l",
          x: -0.3,
          z: -0.4,
          rotation: 0.2,
        },
        {
          id: "b",
          material: "clear-point",
          size: "s",
          x: 0.18,
          z: -0.62,
          rotation: -0.25,
        },
        {
          id: "c",
          material: "clear-cluster",
          size: "m",
          x: 0.44,
          z: 0.24,
          rotation: 0.4,
        },
        {
          id: "d",
          material: "moss",
          size: "m",
          x: -0.65,
          z: 0.42,
          rotation: 0,
        },
        {
          id: "e",
          material: "flowers",
          size: "s",
          x: 0.81,
          z: -0.46,
          rotation: 0.6,
        },
      ],
    },
  },
  {
    id: "white",
    name: "霁光 · 一方留白",
    document: {
      ...emptyGarden,
      name: "霁光 · 我的自然一隅",
      pot: "ivory",
      items: [
        {
          id: "a",
          material: "clear-point",
          size: "l",
          x: -0.18,
          z: -0.42,
          rotation: 0.2,
        },
        {
          id: "b",
          material: "clear-cluster",
          size: "m",
          x: 0.48,
          z: 0.13,
          rotation: 0.4,
        },
        {
          id: "c",
          material: "clear-sphere",
          size: "s",
          x: -0.54,
          z: 0.46,
          rotation: 0,
        },
        {
          id: "d",
          material: "flowers",
          size: "m",
          x: -0.82,
          z: -0.28,
          rotation: 0.7,
        },
      ],
    },
  },
  {
    id: "purple",
    name: "紫暮 · 安静生长",
    document: {
      ...emptyGarden,
      name: "紫暮 · 我的自然一隅",
      pot: "stone",
      sand: "purple",
      items: [
        {
          id: "a",
          material: "purple-point",
          size: "m",
          x: -0.35,
          z: -0.4,
          rotation: 0.2,
        },
        {
          id: "b",
          material: "purple-cluster",
          size: "s",
          x: 0.4,
          z: 0.2,
          rotation: 0.5,
        },
        {
          id: "c",
          material: "branch",
          size: "s",
          x: 0.69,
          z: -0.57,
          rotation: -0.6,
        },
      ],
    },
  },
  { id: "empty", name: "从空盆开始", document: emptyGarden },
];
export function materialRadius(item: PlacedMaterial) {
  return (
    (gardenMaterials.find((m) => m.id === item.material)?.radius ?? 0.2) *
    (gardenSizes.find((s) => s.id === item.size)?.scale ?? 1)
  );
}
export function placementProblem(
  document: GardenDocument,
  item: PlacedMaterial,
): string | null {
  if (Math.hypot(item.x, item.z) + materialRadius(item) > 1.36)
    return "靠近盆沿了，试着向里移动一点。";
  for (const other of document.items) {
    if (other.id === item.id) continue;
    const botanical =
      gardenMaterials.find((m) => m.id === item.material)?.group ===
        "botanical" ||
      gardenMaterials.find((m) => m.id === other.material)?.group ===
        "botanical";
    if (
      Math.hypot(item.x - other.x, item.z - other.z) <
      (materialRadius(item) + materialRadius(other)) * (botanical ? 0.44 : 0.7)
    )
      return "这里已有材料，换一个位置试试。";
  }
  return null;
}
export function parseGarden(value: unknown): GardenDocument | null {
  if (!value || typeof value !== "object") return null;
  const d = value as GardenDocument;
  if (
    d.version !== 1 ||
    !gardenPots.some((p) => p.id === d.pot) ||
    !gardenSands.some((s) => s.id === d.sand) ||
    (d.secondSand !== null &&
      !gardenSands.some((s) => s.id === d.secondSand)) ||
    !Number.isFinite(d.mix) ||
    d.mix < 10 ||
    d.mix > 90 ||
    !Array.isArray(d.items) ||
    d.items.length > 60
  )
    return null;
  const ids = new Set<string>();
  const items: PlacedMaterial[] = [];
  for (const v of d.items) {
    if (
      !v ||
      typeof v.id !== "string" ||
      v.id.length > 80 ||
      ids.has(v.id) ||
      !gardenMaterials.some((m) => m.id === v.material) ||
      !gardenSizes.some((s) => s.id === v.size) ||
      ![v.x, v.z, v.rotation].every(Number.isFinite)
    )
      return null;
    const item = {
      id: v.id,
      material: v.material,
      size: v.size,
      x: v.x,
      z: v.z,
      rotation: ((v.rotation % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2),
    };
    if (placementProblem({ ...d, items }, item)) return null;
    ids.add(v.id);
    items.push(item);
  }
  return {
    version: 1,
    name: typeof d.name === "string" ? d.name.slice(0, 48) : emptyGarden.name,
    pot: d.pot,
    sand: d.sand,
    secondSand: d.secondSand,
    mix: d.mix,
    items,
  };
}
export function findGardenSpace(
  document: GardenDocument,
  material: string,
  size: GardenSize,
): PlacedMaterial | null {
  const item = {
    id: globalThis.crypto.randomUUID(),
    material,
    size,
    x: 0,
    z: 0,
    rotation: 0,
  };
  for (let ring = 0; ring < 10; ring++)
    for (let i = 0; i < Math.max(1, ring * 8); i++) {
      item.x =
        Math.cos((i / Math.max(1, ring * 8)) * Math.PI * 2) * ring * 0.13;
      item.z =
        Math.sin((i / Math.max(1, ring * 8)) * Math.PI * 2) * ring * 0.13;
      if (!placementProblem(document, item)) return { ...item };
    }
  return null;
}
export function gardenManifest(d: GardenDocument) {
  return {
    version: d.version,
    name: d.name,
    container: gardenPots.find((p) => p.id === d.pot)?.name,
    sand: gardenSands.find((s) => s.id === d.sand)?.name,
    secondSand: gardenSands.find((s) => s.id === d.secondSand)?.name ?? null,
    mix: d.secondSand ? d.mix : null,
    materials: d.items.map((i) => ({
      ...i,
      name: gardenMaterials.find((m) => m.id === i.material)?.name,
      sizeLabel: gardenSizes.find((s) => s.id === i.size)?.name,
    })),
    design: d,
  };
}
