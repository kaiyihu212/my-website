import type { Product } from "./data";
import {showcasePrices} from "./showcase-prices";
const descriptions = [
  ["霁白", "奶白扁珠", "金", "clarity", "light", "奶白", "金色与细闪点缀"],
  ["暖曜", "蜜黄圆珠", "土", "confidence", "light", "蜜黄", "金色点缀"],
  ["沉山", "烟茶圆珠", "土", "grounding", "dark", "烟茶", "金色点缀"],
  ["汐序", "雾蓝扁珠", "水", "calm", "clear", "雾蓝", "银色点缀"],
  [
    "疏影",
    "白水晶圆珠与蜜蜡",
    "金",
    "clarity",
    "clear",
    "清透与蜜黄",
    "一颗蜜蜡主珠、金色花托及细小隔珠",
  ],
  [
    "半山",
    "白水晶圆珠与半圈沉香",
    "木",
    "balance",
    "earth",
    "清透与木色",
    "半圈沉香",
  ],
  ["初樱", "粉色圆珠", "火", "love", "light", "柔粉", "金色点缀"],
  ["紫暮", "紫色圆珠", "火", "calm", "dark", "浅紫", "金色点缀"],
  ["青禾", "绿色圆珠", "木", "growth", "light", "浅绿", "金色点缀"],
  ["绯云", "粉色扁珠", "火", "love", "light", "柔粉", "金色点缀"],
  ["紫岚", "紫色扁珠", "火", "calm", "light", "浅紫", "金色点缀"],
  ["金晞", "黄色扁珠", "土", "confidence", "earth", "浅黄", "金色点缀"],
  ["橙序", "低饱和橘色扁珠", "火", "confidence", "earth", "暖橘", "金色点缀"],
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
  sizes: ["标准款"],
  sizeLabel: "款式",
  sizeHelp: "",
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
    material: bead,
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
        ? "以清透与温暖相映：白水晶圆珠之间点缀细小金色隔珠，一颗蜜蜡置于中央，两侧以金色花托衔接。"
        : bead.includes("扁珠")
          ? "以更细小的直切扁珠组成纤细珠串，珠面平整，侧边平直，仅保留细微倒角。金属配件随珠串缩小，让色彩与自然纹理轻轻显现。"
          : `从${element}的设计主题出发，以同色系的自然变化表达细微层次。在疏密之间，留下一份自在的日常节奏。`,
    fields: [
      [
        "珠型",
        index === 4
          ? "透明白水晶中小号圆珠 · 一颗蜜蜡主珠"
          : bead.includes("扁珠")
            ? `${bead} · 细小直切、平直侧边`
            : bead,
      ],
      ["细节", additional],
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
  ["火", "暖曦", "热忱", "confidence", "light", "蜜黄与暖橘"],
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
      gardenSeries: "wuxing",
      material: "晶石组合 · 奶白竖纹高脚盆",
      intention,
      mainWuXing: element,
      intentionTags: [intention],
      aestheticTags: [aesthetic],
      mainColor: color,
      secondaryWuXing: [],
      image: `/v3/products/garden-0${index + 1}.webp`,
      description: `一座${color}的小型晶石花园。以高低与疏密的组合，让自然的形态在桌边停留。`,
      designStory: `${name}以「${theme}」为设计意向。以容器的曲线承接晶石的棱角，在高低与疏密之间，让自然成为日常的一部分。`,
      fields: [
        ["器皿", "奶白竖纹高脚盆"],
        ["陈列", "晶石与器物相映，适合书桌、边几与静坐角落"],
        ["色彩", color],
        ["组合", "主次晶石错落搭配，保留自然形态与纹理"],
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
    "深棕色天然木切面，保留起伏轮廓与细密年轮。白水晶、绿萤石、紫水晶与黄水晶分别落在十二、三、六、九点，纤细香槟金指针掠过木纹，留白间看见自然的生长。",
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
    material:
      id === "moon-decor"
        ? "月相造型 · 晶石点缀"
        : id === "clock-wood"
          ? "年轮木纹 · 水晶石刻度"
          : "不规则石纹 · 晶石时刻",
    intention: "balance",
    mainWuXing: element,
    intentionTags: ["balance"],
    aestheticTags: ["earth", "light"],
    image: `/v3/products/${id}.webp`,
    description: desc,
    designStory:
      id === "moon-decor"
        ? "将月的圆缺收进一方器物，让晶石与柔和轮廓相映，留住日常里的自然节奏。"
        : "以自然纹理记录时间的意象，让细微的光影与层次，成为桌边安静的一处风景。",
    fields:
      id === "moon-decor"
        ? [
            ["形态", "圆形月相与晶石装饰设计"],
            ["色调", "月白与青瓷色，搭配局部金色轮廓"],
            ["摆放", "请平放或使用稳固支架，勿悬挂于人或易碎物上方"],
          ]
        : [
            [
              "表盘",
              id === "clock-wood"
                ? "深棕色天然木切面，保留不规则轮廓与细密年轮"
                : "不规则石纹设计，无云纹",
            ],
            ["细节", id === "clock-wood" ? "四颗不规则水晶原石，对应十二、三、六、九点，搭配纤细香槟金指针" : "晶石时刻标记与纤细金色指针"],
            ["摆放", "置于稳定平面，远离桌面边缘"],
          ],
  });


// Approved garden collections. Display prices are assigned below; physical measurements remain omitted.
const yulanVariants = [
  {id:'garden-yulan-large',label:'大号',crop:[0,0,1000,1024] as [number,number,number,number],vessel:'宽口浅腹透润奶白盆',description:'透光温润的宽口浅腹器皿，承接错落的白水晶晶簇与浅青绿晶石。空气凤梨、米白花草与细碎晶砂，让一方小景丰盈而有序。'},
  {id:'garden-yulan-small',label:'小号',crop:[1012,280,524,650] as [number,number,number,number],vessel:'圆润深腹透润奶白碗',description:'温润微透的圆润深腹小碗，收拢白水晶、浅青绿晶石与小圆球。空气凤梨与米白花草轻轻穿插，将玉岚的层次浓缩于桌边。'},
];
for(const v of yulanVariants) conceptProducts.push({
  ...base,id:v.id,name:`玉岚 · 晶石盆景（${v.label}）`,category:'garden',gardenSeries:'yulan',
  material:'白水晶 · 浅青绿晶石 · 透润奶白器皿',intention:'balance',intentionTags:['balance','calm'],aestheticTags:['light','clear'],mainColor:'清透白与浅青绿',
  additionalMaterials:['空气凤梨','米白花草'],image:'/v3/gardens/yulan-pair.webp',photoCrop:v.crop,photoSourceSize:[1536,1024],
  sizes:[v.label],sizeLabel:'规格',description:v.description,
  designStory:'玉取器皿温润如玉之感，岚取山间薄雾之意。白水晶的通透与浅青绿晶石相映，在高低、圆缺与疏密之间，构成一座可亲近的晶石花园。',
  fields:[['系列','玉岚'],['规格',v.label],['器皿',v.vessel],['色彩','清透白与浅青绿'],['点缀','空气凤梨、米白花草与小圆球']],
});
const youhuaVariants = [
  {id:'charcoal',label:'墨褐',palette:'金黄、浅紫与青绿',materials:'金黄晶簇 · 紫色小晶石 · 青绿原石',plants:'空气凤梨、小花',tags:['earth','dark'],description:'墨褐渐变釉花口茶盏，托起金黄晶簇。浅紫与青绿小晶石在前景相映，空气凤梨为饱满的晶石层次添一点舒展。'},
  {id:'blue',label:'青蓝',palette:'蜜黄、暖橘与清透白',materials:'黄橘晶石 · 透明晶石',plants:'空气凤梨、淡黄色小花',tags:['earth','clear'],description:'青蓝与暖褐渐变的花口茶盏，映衬黄橘与透明晶石。冷暖之间，空气凤梨和小花连接晶石的高低层次。'},
  {id:'amber',label:'琥珀棕',palette:'浅柠檬黄与烟茶',materials:'浅柠檬黄原石 · 茶晶 · 白水晶',plants:'麦秆菊干花、黄色花穗',tags:['earth','light'],description:'琥珀棕釉茶盏中，浅柠檬黄原石与茶晶高低相依。黄白色麦秆菊干花落于前景，以纸质花瓣的细腻衬托晶石的棱面。'},
  {id:'burgundy',label:'酒红',palette:'粉橘、柔粉与暖黄',materials:'粉橘晶簇 · 粉色原石 · 白水晶',plants:'橙色干花、黄色花穗与米白花朵',tags:['light','earth'],description:'酒红釉色承接粉橘晶簇与柔粉原石。橙色干花、黄色花穗和米白小花穿插其间，构成温暖而繁盛的茶盏小景。'},
];
for(const v of youhuaVariants) conceptProducts.push({
  ...base,id:`garden-youhua-${v.id}`,name:`釉华 · 茶盏晶石盆景（${v.label}）`,category:'garden',gardenSeries:'youhua',
  material:v.materials,intention:v.id==='burgundy'?'love':'confidence',intentionTags:v.id==='burgundy'?['love','balance']:['confidence','balance'],aestheticTags:v.tags,mainColor:v.palette,
  additionalMaterials:v.plants.split('、'),image:`/v3/gardens/youhua-${v.id}.webp`,sceneImage:`/v3/gardens/scenes/youhua-${v.id}.webp`,sizes:[`${v.label}釉`],sizeLabel:'釉色',description:v.description,
  designStory:'以釉色留住光，以花口承接晶石与草木。釉华用四种茶盏釉色，呈现四种紧凑而丰盛的自然小景。',
  fields:[['系列','釉华'],['器皿',`${v.label}釉花口低圈足茶盏`],['色彩',v.palette],['晶石组合',v.materials],['花草点缀',v.plants]],
});


for (const product of conceptProducts) {
  const price = showcasePrices[product.id];
  if (price === undefined) throw new Error(`Missing approved showcase price: ${product.id}`);
  product.price = price;
  product.status = 'showcase';
  product.maxQuantity = 12;
}
