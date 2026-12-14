import type { Product } from "./data";
const descriptions = [
  [
    "霁白",
    "奶白扁珠",
    "金",
    "clarity",
    "light",
    "奶白",
    "金色及锆石配件设计方向",
  ],
  ["暖曜", "蜜黄圆珠", "土", "confidence", "light", "蜜黄", "金色配件设计方向"],
  ["沉山", "烟茶圆珠", "土", "grounding", "dark", "烟茶", "金色配件设计方向"],
  ["汐序", "雾蓝扁珠", "水", "calm", "clear", "雾蓝", "银色配件设计方向"],
  [
    "疏影",
    "白水晶圆珠与蜜蜡",
    "金",
    "clarity",
    "clear",
    "清透与蜜黄",
    "一颗蜜蜡主珠、金色花托及细小隔珠设计方向",
  ],
  [
    "半山",
    "白水晶圆珠与半圈沉香",
    "木",
    "balance",
    "earth",
    "清透与木色",
    "半圈沉香设计方向",
  ],
  ["初樱", "粉色圆珠", "火", "love", "light", "柔粉", "配件待确认"],
  ["紫暮", "紫色圆珠", "火", "calm", "dark", "浅紫", "配件待确认"],
  ["青禾", "绿色圆珠", "木", "growth", "light", "浅绿", "配件待确认"],
  ["绯云", "粉色扁珠", "火", "love", "light", "柔粉", "配件待确认"],
  ["紫岚", "紫色扁珠", "火", "calm", "light", "浅紫", "配件待确认"],
  ["金晞", "黄色扁珠", "土", "confidence", "earth", "浅黄", "配件待确认"],
  ["橙序", "低饱和橘色扁珠", "火", "confidence", "earth", "暖橘", "配件待确认"],
] as const;
const base = {
  price: null,
  status: "concept" as const,
  inventoryStatus: "unconfirmed" as const,
  chakra: "",
  color: "#c6b49d",
  photoIndex: 0,
  photoColumns: 1,
  maxQuantity: 1,
  sizes: ["设计概念 · 规格待确认"],
  sizeLabel: "产品状态",
  sizeHelp: "尚未开放购买；材质、尺寸及库存待打样确认",
};
// Square photo sheets are framed in CSS without modifying the generated originals.
const refinedPhotos: Record<
  number,
  { sheet: string; cell: number; wornSheet: string; wornCell: number }
> = {
  0: {
    sheet: "flat-products-a",
    cell: 0,
    wornSheet: "flat-worn-a",
    wornCell: 0,
  },
  3: {
    sheet: "flat-products-a",
    cell: 1,
    wornSheet: "flat-worn-a",
    wornCell: 1,
  },
  4: {
    sheet: "flat-products-b",
    cell: 2,
    wornSheet: "flat-products-b",
    wornCell: 3,
  },
  9: {
    sheet: "flat-products-a",
    cell: 2,
    wornSheet: "flat-worn-a",
    wornCell: 2,
  },
  10: {
    sheet: "flat-products-a",
    cell: 3,
    wornSheet: "flat-worn-a",
    wornCell: 3,
  },
  11: {
    sheet: "flat-products-b",
    cell: 0,
    wornSheet: "flat-worn-b",
    wornCell: 0,
  },
  12: {
    sheet: "flat-products-b",
    cell: 1,
    wornSheet: "flat-worn-b",
    wornCell: 1,
  },
};
export const conceptProducts: Product[] = descriptions.map(
  ([name, bead, element, intention, aesthetic, color, additional], index) => ({
    ...base,
    id: `v3-bracelet-${String(index + 1).padStart(2, "0")}`,
    name: `${name} · ${bead}手链`,
    category: "bracelet",
    wornImage:
      index === 0
        ? "/v3/worn-01.webp"
        : `/v3/bracelets-worn-${Math.floor((index - 1) / 4)}.webp`,
    wornPhotoColumns: index === 0 ? 1 : 2,
    wornPhotoIndex: index === 0 ? 0 : (index - 1) % 4,
    material: `${bead}设计方向（待打样确认）`,
    intention,
    mainWuXing: element,
    intentionTags: [intention],
    aestheticTags: [aesthetic],
    secondaryWuXing: index === 4 ? ["土"] : index === 5 ? ["金"] : [],
    mainColor: color,
    beadType: bead.includes("扁珠")
      ? "细小直切扁珠"
      : index === 4
        ? "中小号圆珠"
        : "圆珠",
    additionalMaterials: [additional],
    image: `/v3/products/bracelet-${String(index + 1).padStart(2, "0")}.webp`,
    description:
      index === 4
        ? "清透的白水晶中小圆珠，围绕一颗蜜蜡主珠展开。金色花托与细小隔珠串起轻盈层次，在腕间留一点温暖。"
        : `以${color}为主色，保留${bead}的轻盈节奏。与日常衣着相伴，也为自己的选择留一份余地。`,
    designStory:
      index === 4
        ? "以清透与温暖相映：白水晶圆珠之间点缀细小金色隔珠，一颗蜜蜡置于中央，两侧以金色花托衔接。具体珠径、材质与结构待打样复核。"
        : bead.includes("扁珠")
          ? "以更细小的直切扁珠组成纤细珠串，珠面平整，侧边平直，仅保留细微倒角。金属配件随珠串缩小，让色彩与自然纹理轻轻显现。具体珠径与结构待打样复核。"
          : `从${element}的设计主题出发，以同色系的自然变化表达细微层次。图中排列为已确认的设计方向，材料与结构待打样复核。`,
    fields: [
      [
        "珠型",
        index === 4
          ? "透明白水晶中小号圆珠 · 一颗蜜蜡主珠"
          : bead.includes("扁珠")
            ? `${bead} · 细小直切、平直侧边`
            : bead,
      ],
      ["珠径与手围", "待打样确认"],
      ["辅助材料", additional],
      ["矿物与金属", "具体材质、镀层与成分待确认"],
    ],
    ...(refinedPhotos[index]
      ? {
          image: `/v3/refined/${refinedPhotos[index].sheet}.webp`,
          photoColumns: 2,
          photoIndex: refinedPhotos[index].cell,
          wornImage: `/v3/refined/${refinedPhotos[index].wornSheet}.webp`,
          wornPhotoColumns: 2,
          wornPhotoIndex: refinedPhotos[index].wornCell,
        }
      : {}),
  }),
);
const gardens = [
  ["木", "青屿", "生长", "growth", "light", "青绿"],
  ["火", "暖曦", "热忱", "confidence", "light", "柔粉与暖色"],
  ["土", "沉境", "安定", "grounding", "earth", "大地色"],
  ["金", "霁光", "澄澈", "clarity", "clear", "白与清透色"],
  ["水", "汐澜", "流动", "balance", "dark", "雾蓝与深色"],
] as const;
conceptProducts.push(
  ...gardens.map(
    ([element, name, theme, intention, aesthetic, color], index): Product => ({
      ...base,
      id: `garden-${index + 1}`,
      name: `${element} · ${name} — ${theme}`,
      category: "garden",
      material: "晶石与容器（具体材质待确认）",
      intention,
      mainWuXing: element,
      intentionTags: [intention],
      aestheticTags: [aesthetic],
      mainColor: color,
      secondaryWuXing: [],
      image: `/v3/products/garden-0${index + 1}.webp`,
      description: `一座${color}的小型晶石花园。以高低与疏密的组合，让自然的形态在桌边停留。`,
      designStory: `${name}以「${theme}」为设计意向。容器轮廓、晶石布局与色彩沿用确认概念图，不以图片代替实际材料或结构验证。`,
      fields: [
        ["容器", "以图片所示设计为准，材质与尺寸待确认"],
        ["主晶石与辅助晶石", "种类、数量与结构待打样确认"],
        ["装饰材料", "以概念图为参考，植物品种与养护待确认"],
        ["状态", "品牌设计概念，非现货"],
      ],
    }),
  ),
);
for (const [id, name, desc, element] of [
  [
    "clock-stone",
    "石间 · 晶石桌面时钟",
    "不规则石纹表盘、晶石时刻标记与纤细金色指针，落在简洁的木色底座上。",
    "土",
  ],
  [
    "clock-wood",
    "年轮 · 木纹时钟",
    "方形年轮板面，搭配自然小物时刻标记与金色指针。记录木纹，也让时间成为一处日常风景。",
    "木",
  ],
  [
    "moon-decor",
    "月映 · 月相磁吸装饰",
    "月白与青瓷色圆形器物，结合月相、局部晶石与克制的金色轮廓。",
    "金",
  ],
] as const)
  conceptProducts.push({
    ...base,
    id,
    name,
    category: id === "moon-decor" ? "moon-decor" : "clock",
    material: "设计材料待确认",
    intention: "balance",
    mainWuXing: element,
    intentionTags: ["balance"],
    aestheticTags: ["earth", "light"],
    image: `/v3/products/${id}.webp`,
    description: desc,
    designStory:
      "基于已确认的创意方向整理。图片为方案示意；实际材料、尺寸及结构尚需打样验证。",
    fields:
      id === "moon-decor"
        ? [
            ["形态", "圆形月相与晶石装饰设计"],
            ["安装方式", "磁吸结构、吸附能力及承重未验证，不作承诺"],
            ["使用限制", "未确认安装结构前请平放展示，勿悬挂于人或易碎物上方"],
          ]
        : [
            [
              "表盘",
              id === "clock-wood"
                ? "方形年轮木纹设计"
                : "不规则石纹设计，无云纹",
            ],
            ["实际功能", "目前为设计概念，是否配置真实计时机芯待确认"],
            ["底座与安装", "支撑结构及稳定性待验证"],
            ["尺寸、材质与电池", "均待打样确认"],
          ],
  });
