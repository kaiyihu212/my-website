import Link from "next/link";
import type { Product } from "@/lib/data";
import { elements, productElement } from "@/lib/catalogue";
export default function ProductInformation({
  product: p,
}: {
  product: Product;
}) {
  const wearable = ["bracelet", "necklace", "earrings"].includes(p.category);
  const e = elements.find((e) => e.name === productElement(p))!;
  const fields =
    p.fields ||
    (p.category === "bracelet"
      ? [
          ["珠型", "圆珠款式，实际珠径待确认"],
          ["手围与尺寸", p.sizes.join(" / ")],
          ["配件", "以款式参考图为准，金属与镀层待确认"],
        ]
      : p.category === "earrings" || p.category === "necklace"
        ? [
            ["主要材质", p.material],
            ["长度与尺寸", p.sizeHelp],
            ["佩戴方式", p.earringType || "项链"],
            ["金属及耳针材质", "尚未核实，开售前确认，不作纯金或防过敏承诺"],
          ]
        : p.category === "sphere"
          ? [
              ["直径", p.sizes.join(" / ")],
              ["重量", "待实物测量"],
              ["底座是否包含", "水晶球单独选购，支架另售或依活动条件赠送"],
              ["自然纹理", "颜色与纹理以最终实物信息为准"],
            ]
          : [
              ["主要材质", p.material],
              ["规格", p.sizes.join(" / ")],
              ["随附物品", "仅含选购作品，不含场景中的搭配物"],
            ]);
  const care = wearable
    ? "佩戴后以柔软干布轻拭，单独收纳。洗澡、游泳与运动前取下，避免香水、清洁剂、碰撞和长期暴晒。不同配件的护理以确认后的材质说明为准。"
    : p.category === "garden"
      ? "晶石与容器分开轻拭，避免浸泡、碰撞与暴晒。植物需独立养护，晾干后陈列；不在晶石容器中直接浇水。具体植物品种与养护要求待确认。"
      : "以柔软干布轻拭，放置于稳定平面，远离边缘、儿童与宠物。水晶球请避开阳光直射，防止聚光产生高温。";
  return (
    <div className="product-information">
      <Link className="series-link" href={`/wuxing/${e.id}`}>
        五行灵感：{e.name} · {e.theme} ↗
      </Link>
      {p.designStory && (
        <details open>
          <summary>设计故事</summary>
          <p>{p.designStory}</p>
        </details>
      )}
      <details open>
        <summary>作品信息</summary>
        <dl className="product-fields">
          {fields.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </details>
      <details>
        <summary>{wearable ? "佩戴与日常护理" : "摆放与日常护理"}</summary>
        <p>{care}</p>
      </details>
      <details>
        <summary>图片与产品状态</summary>
        <p>
          {p.status === "concept"
            ? "设计概念图用于呈现产品方向，非实物、材质或可生产性证明。价格、规格与库存待确认，尚未开放购买。"
            : "商品图片用于款式与色彩参考；原有价格及规格保留，实物信息、服务与库存需在开售前确认。当前不创建真实订单。"}
        </p>
      </details>
      <details>
        <summary>关于文化灵感</summary>
        <p>
          五行标签为月序的文化与设计诠释，不代表矿物具有经证实的五行能量或治疗作用。
          {p.chakra &&
            `原有${p.chakra}灵感另属七脉轮文化，与中国五行不建立固定对应。`}
        </p>
      </details>
      {p.category === "garden" && (
        <Link className="text-link" href="/studio">
          也可以自由设计你的晶石花园 ↗
        </Link>
      )}
    </div>
  );
}
