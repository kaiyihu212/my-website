"use client";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Minus,
  Plus,
  ShoppingBag as BagIcon,
} from "lucide-react";
import { money } from "@/lib/data";
import {
  priceCart,
  standOffer,
  productForItem,
  type CartItem,
} from "@/lib/cart";
import { studioSummary, containers, crystals, decorations } from "@/lib/studio";
import { GardenPreview } from "./Studio";
import ProductPhoto from "./ProductPhoto";
import CustomBagPreview from './CustomBagPreview';
import {customizationDetails,customizationHref,customizationSummary} from '@/lib/studio-commerce';
type Props = {
  bag: CartItem[];
  loaded: boolean;
  checkout: boolean;
  onChange: (id: string, size: string, delta: number) => void;
  onRemove: (id: string, size: string) => void;
};
export default function ShoppingBag({
  bag,
  loaded,
  checkout,
  onChange,
  onRemove,
}: Props) {
  const summary = priceCart(bag);
  return (
    <div className="section bag-page">
      <div className="page-heading">
        <p className="eyebrow">把喜欢的心意，留在身边</p>
        <h1>{checkout ? "确认订单" : "你的购物袋"}</h1>
        <p>
          {checkout
            ? "请核对作品、规格与数量。"
            : "每一件小小的喜欢，都值得认真挑选。"}
        </p>
      </div>
      {!loaded ? (
        <p role="status">正在读取购物袋…</p>
      ) : !bag.length ? (
        <div className="empty-state">
          <BagIcon size={40} />
          <h2>购物袋还留着一份空白。</h2>
          <p>去看看，哪一种水晶让你愿意停留。</p>
          <Link className="button" href="/shop">
            探索月序作品
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="bag-layout">
          <div>
            <aside className="bag-offer-status" aria-live="polite">
              <strong>
                {summary.eligible
                  ? "已享木质支架赠礼"
                  : `再选 ${summary.remainingSpheres} 颗指定水晶球，即可获赠木质支架`}
              </strong>
              <span>{standOffer.terms}</span>
            </aside>
            {bag.map((item) => {
              const p = productForItem(item);
              if (!p) return null;
              return (
                <article className="bag-item" key={item.id + item.size}>
                  {item.customization ? <CustomBagPreview customization={item.customization}/> : item.configuration ? (
                    <div className="bag-diy-preview">
                      <GardenPreview config={item.configuration} />
                    </div>
                  ) : (
                    <Link
                      className="bag-product-image"
                      href={`/product/${p.id}`}
                    >
                      <ProductPhoto product={p} />
                    </Link>
                  )}
                  <div>
                    <Link
                      href={item.customization?customizationHref(item.customization):item.configuration ? "/studio" : `/product/${p.id}`}
                    >
                      <h3>{p.name}</h3>
                    </Link>
                    <p>
                      {item.customization?customizationSummary(item.customization):item.configuration
                        ? studioSummary(item.configuration)
                        : item.size}
                    </p>
                    <p>
                      {p.price === null
                        ? "定制组合 · 暂不支持结算"
                        : money(p.price)}
                    </p>
                    {item.configuration && (
                      <details>
                        <summary>查看完整配置</summary>
                        <dl>
                          {Object.entries(item.configuration).map(([k, v]) => (
                            <div key={k}>
                              <dt>
                                {
                                  (
                                    {
                                      version: "配置版本",
                                      template: "主题",
                                      container: "容器",
                                      main: "主晶石",
                                      auxiliary: "辅助晶石",
                                      decoration: "装饰",
                                    } as Record<string, string>
                                  )[k]
                                }
                              </dt>
                              <dd>
                                {Array.isArray(v)
                                  ? v
                                      .map(
                                        (id) =>
                                          crystals.find((c) => c.id === id)
                                            ?.name || id,
                                      )
                                      .join("、") || "无"
                                  : k === "container"
                                    ? containers.find((c) => c.id === v)?.name
                                    : k === "main"
                                      ? crystals.find((c) => c.id === v)?.name
                                      : k === "decoration"
                                        ? decorations.find((c) => c.id === v)
                                            ?.name
                                        : String(v)}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </details>
                    )}
                    {item.customization&&<details className="custom-order-details"><summary>查看定制配置</summary><dl className="product-fields">{customizationDetails(item.customization).map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl><Link className="text-link" href={customizationHref(item.customization)}>查看这份设计 <ArrowUpRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/></Link></details>}
                    <div className="quantity">
                      <button
                        disabled={item.quantity <= 1}
                        aria-label={`减少${p.name}数量`}
                        onClick={() => onChange(p.id, item.size, -1)}
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        disabled={item.quantity >= p.maxQuantity}
                        aria-label={`增加${p.name}数量`}
                        onClick={() => onChange(p.id, item.size, 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="bag-item-end">
                    <b>
                      {p.price === null
                        ? "不计入金额"
                        : money(p.price * item.quantity)}
                    </b>
                    <button
                      aria-label={`移除${p.name}`}
                      onClick={() => onRemove(p.id, item.size)}
                    >
                      移除
                    </button>
                  </div>
                </article>
              );
            })}
            {summary.giftQuantity > 0 && (
              <article className="bag-item gift-item" aria-label="木质支架赠礼">
                <Link
                  className="bag-product-image"
                  href={`/product/${summary.stand.id}`}
                >
                  <ProductPhoto product={summary.stand} />
                </Link>
                <div>
                  <span className="gift-badge">自动赠礼 · 独立于付费支架</span>
                  <h3>{summary.stand.name}</h3>
                  <p>一只 · 根据指定水晶球数量自动调整</p>
                </div>
                <div className="bag-item-end">
                  <del>{money(summary.stand.price)}</del>
                  <b>{money(0)}</b>
                  <small>赠礼</small>
                </div>
              </article>
            )}
            <Link className="text-link" href="/shop">
              继续挑选
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <aside className="order-summary">
            <h2>心意清单</h2>
            <div>
              <span>商品小计</span>
              <span>{money(summary.subtotal)}</span>
            </div>
            {summary.giftQuantity > 0 && (
              <>
                <div>
                  <span>赠品原价 × 1</span>
                  <span>{money(summary.giftValue)}</span>
                </div>
                <div>
                  <span>商品与赠品原价合计</span>
                  <span>{money(summary.grossTotal)}</span>
                </div>
                <div className="stand-discount">
                  <span>支架赠礼优惠</span>
                  <span>− {money(summary.discount)}</span>
                </div>
              </>
            )}
            {summary.unpricedQuantity > 0 && (
              <div>
                <span>DIY 配置 × {summary.unpricedQuantity}</span>
                <span>未计入金额</span>
              </div>
            )}
            <div>
              <span>配送费用</span>
              <span>另计</span>
            </div>
            <div className="total">
              <b>{summary.unpricedQuantity ? "已定价部分金额" : "商品金额"}</b>
              <b>{money(summary.total)}</b>
            </div>
            <p>
              {summary.unpricedQuantity ? "部分组合未计入金额；商品金额不含运费。" : "商品金额不含运费。"}
            </p>
            {checkout ? (
              <>
                <button className="button" disabled>
                  确认并支付
                </button>
                <p className="checkout-availability">
                  本网站为展示站，未接入真实支付；不会创建订单或扣款。购物袋可在当前设备保存。
                </p>
                <Link className="text-link" href="/bag">
                  返回购物袋 <ArrowRight className="text-arrow" size={14} aria-hidden="true" focusable="false"/>
                </Link>
              </>
            ) : (
              <Link className="button" href="/checkout">
                去结算
                <ArrowRight size={16} />
              </Link>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
