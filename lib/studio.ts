import type { Product } from "./data";
export const containers = [
  { id: "ivory", name: "奶白陶瓷", color: "#e7ddcc", capacity: 5 },
  { id: "celadon", name: "青瓷绿", color: "#a4b49c", capacity: 5 },
  { id: "sand", name: "暖沙色", color: "#c8b299", capacity: 4 },
  { id: "stone", name: "浅灰石纹", color: "#b1b0a6", capacity: 4 },
] as const;
export const crystals = [
  { id: "clear", name: "透明白", color: "#e9e6da" },
  { id: "green", name: "浅绿", color: "#9cae95" },
  { id: "yellow", name: "暖黄", color: "#ceb46c" },
  { id: "smoky", name: "烟茶", color: "#88715e" },
  { id: "blue", name: "雾蓝", color: "#9ab9bd" },
  { id: "pink", name: "柔粉", color: "#d2b0ac" },
  { id: "purple", name: "浅紫", color: "#ada0b6" },
] as const;
export const decorations = [
  { id: "none", name: "无植物" },
  { id: "air", name: "空气凤梨" },
  { id: "flowers", name: "干花" },
  { id: "gravel", name: "自然碎石" },
] as const;
export type StudioConfig = {
  version: 1;
  template: string;
  container: string;
  main: string;
  auxiliary: string[];
  decoration: string;
};
export const templates = [
  {
    id: "木",
    name: "木 · 生长",
    container: "celadon",
    main: "green",
    auxiliary: ["clear"],
    decoration: "air",
  },
  {
    id: "火",
    name: "火 · 热忱",
    container: "ivory",
    main: "pink",
    auxiliary: ["purple"],
    decoration: "flowers",
  },
  {
    id: "土",
    name: "土 · 安定",
    container: "sand",
    main: "smoky",
    auxiliary: ["yellow"],
    decoration: "gravel",
  },
  {
    id: "金",
    name: "金 · 澄澈",
    container: "ivory",
    main: "clear",
    auxiliary: [],
    decoration: "none",
  },
  {
    id: "水",
    name: "水 · 流动",
    container: "stone",
    main: "blue",
    auxiliary: ["clear"],
    decoration: "none",
  },
  {
    id: "空白",
    name: "空白模板",
    container: "ivory",
    main: "clear",
    auxiliary: [],
    decoration: "none",
  },
];
export const initialStudio: StudioConfig = {
  version: 1,
  template: "木",
  container: "celadon",
  main: "green",
  auxiliary: ["clear"],
  decoration: "air",
};
export function studioProblem(c: StudioConfig): string | null {
  if (
    !c ||
    c.version !== 1 ||
    !templates.some((t) => t.id === c.template) ||
    !containers.some((t) => t.id === c.container) ||
    !crystals.some((t) => t.id === c.main) ||
    !decorations.some((t) => t.id === c.decoration) ||
    !Array.isArray(c.auxiliary)
  )
    return "配置中包含无效选项，请重新选择。";
  if (
    c.auxiliary.length > 2 ||
    new Set(c.auxiliary).size !== c.auxiliary.length ||
    c.auxiliary.some((x) => x === c.main || !crystals.some((t) => t.id === x))
  )
    return "辅助晶石最多两种，且应与主晶石不同。";
  if (c.decoration === "air" && !["ivory", "celadon"].includes(c.container))
    return "空气凤梨组合请选用较宽的奶白或青瓷容器。";
  const cost = 2 + c.auxiliary.length + (c.decoration === "none" ? 0 : 1);
  if (cost > containers.find((x) => x.id === c.container)!.capacity)
    return "组合超过此容器的搭配容量，请减少辅助晶石或装饰。";
  return null;
}
export function parseStudio(v: unknown): StudioConfig | null {
  if (!v || typeof v !== "object") return null;
  const x = v as StudioConfig;
  const clean: StudioConfig = {
    version: x.version,
    template: x.template,
    container: x.container,
    main: x.main,
    auxiliary: Array.isArray(x.auxiliary) ? [...x.auxiliary] : [],
    decoration: x.decoration,
  };
  return studioProblem(clean) ? null : clean;
}
export function studioSummary(c: StudioConfig) {
  return [
    templates.find((t) => t.id === c.template)?.name,
    containers.find((t) => t.id === c.container)?.name,
    `主晶石：${crystals.find((t) => t.id === c.main)?.name}`,
    `辅助：${c.auxiliary.map((id) => crystals.find((t) => t.id === id)?.name).join("、") || "无"}`,
    decorations.find((t) => t.id === c.decoration)?.name,
  ].join(" · ");
}
export function studioKey(c: StudioConfig) {
  return [
    c.template,
    c.container,
    c.main,
    [...c.auxiliary].sort().join("+"),
    c.decoration,
  ].join("/");
}
export const diyProduct: Product = {
  id: "diy-garden",
  name: "我的晶石花园 · DIY 组合",
  price: null,
  material: "自由搭配晶石与器物",
  category: "garden",
  status: "concept",
  intention: "balance",
  chakra: "",
  color: "#a4b49c",
  image: "/v3/products/garden-01.webp",
  photoIndex: 0,
  photoColumns: 1,
  sizes: [],
  sizeLabel: "配置",
  sizeHelp: "自由配置，尚未开放购买",
  maxQuantity: 12,
  description: "你自由搭配的晶石花园，配置仅保存在当前浏览器。",
};
