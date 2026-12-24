import { products } from "./data";
import {customProduct,customizationProductId,customizationKey,parseStudioCustomization,STUDIO_IDS,type StudioCustomization} from './studio-commerce';
import {
  diyProduct,
  parseStudio,
  studioKey,
  type StudioConfig,
} from "./studio";
export type CartItem = {
  id: string;
  size: string;
  quantity: number;
  configuration?: StudioConfig;
  customization?: StudioCustomization;
};
export const standOffer = {
  minimumSpheres: 2,
  standId: "sphere-stand",
  maxGifts: 1,
  eligibleProductIds: [
    "clear-sphere",
    "rose-sphere",
    "amethyst-sphere",
    "smoky-sphere",
    "citrine-sphere",
    "aquamarine-sphere",
  ],
  title: "任选两颗指定水晶球，赠木质支架一只",
  terms: "指定六款水晶球可混选；每份清单限赠一只，赠品与付费支架分别保留。",
};
export function productForItem(item: CartItem) {
  if(item.id===STUDIO_IDS.clock||item.id===STUDIO_IDS.stone||item.id===STUDIO_IDS.moon){
    const c=parseStudioCustomization(item.customization);
    return c&&item.id===customizationProductId(c)?customProduct(c):undefined;
  }
  return item.id === diyProduct.id
    ? diyProduct
    : products.find((p) => p.id === item.id);
}
export function normalizeBag(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const result: CartItem[] = [];
  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as CartItem;
    const product = productForItem(item);
    if (
      !product ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > product.maxQuantity
    )
      continue;
    let clean: CartItem;
    if(item.id===STUDIO_IDS.clock||item.id===STUDIO_IDS.stone||item.id===STUDIO_IDS.moon){
      const c=parseStudioCustomization(item.customization);
      if(!c||item.id!==customizationProductId(c))continue;
      clean={id:item.id,size:customizationKey(c),quantity:item.quantity,customization:c};
    } else if (item.id === diyProduct.id) {
      const c = parseStudio(item.configuration);
      if (!c) continue;
      clean = {
        id: item.id,
        size: studioKey(c),
        quantity: item.quantity,
        configuration: c,
      };
    } else {
      if (product.status === "concept" || !product.sizes.includes(item.size))
        continue;
      clean = { id: item.id, size: item.size, quantity: item.quantity };
    }
    const old = result.find((i) => i.id === clean.id && i.size === clean.size);
    if (old)
      old.quantity = Math.min(
        product.maxQuantity,
        old.quantity + clean.quantity,
      );
    else result.push(clean);
  }
  return result;
}
export function priceCart(items: CartItem[]) {
  let subtotal = 0,
    sphereQuantity = 0,
    quantity = 0,
    unpricedQuantity = 0;
  const valid = normalizeBag(items);
  for (const item of valid) {
    const p = productForItem(item)!;
    quantity += item.quantity;
    if (p.price === null) unpricedQuantity += item.quantity;
    else subtotal += p.price * item.quantity;
    if (standOffer.eligibleProductIds.includes(item.id))
      sphereQuantity += item.quantity;
  }
  const eligible = sphereQuantity >= standOffer.minimumSpheres;
  const stand = products.find((p) => p.id === standOffer.standId)!;
  const giftValue = eligible ? (stand.price ?? 0) : 0;
  return {
    subtotal,
    total: subtotal,
    discount: giftValue,
    grossTotal: subtotal + giftValue,
    giftValue,
    quantity,
    unpricedQuantity,
    sphereQuantity,
    eligible,
    giftQuantity: eligible ? 1 : 0,
    remainingSpheres: Math.max(0, 2 - sphereQuantity),
    stand,
  };
}
