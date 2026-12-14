import type { Product } from "@/lib/data";

/** A shared photography contact sheet, framed in CSS; original images are retained. */
export default function ProductPhoto({
  product,
  eager = false,
  worn = false,
}: {
  product: Product;
  eager?: boolean;
  worn?: boolean;
}) {
  const columns = worn
    ? (product.wornPhotoColumns ?? 1)
    : (product.photoColumns ?? 3);
  const index = worn ? (product.wornPhotoIndex ?? 0) : product.photoIndex;
  return (
    <div className="catalogue-photo">
      <img
        src={worn ? product.wornImage : product.image}
        alt={`${product.name}${worn ? "佩戴" : "款式"}参考图`}
        width="1254"
        height="1254"
        loading={eager ? "eager" : "lazy"}
        style={{
          width: `${columns * 100}%`,
          height: `${columns * 100}%`,
          maxWidth: "none",
          objectFit: columns === 1 ? "cover" : "fill",
          left: `${-(index % columns) * 100}%`,
          top: `${-Math.floor(index / columns) * 100}%`,
        }}
      />
    </div>
  );
}
