import type { StoreProduct } from "@/data/products";

export default function ProductOfferBadge({
  product,
  className = "",
}: {
  product: StoreProduct;
  className?: string;
}) {
  return (
    <span className={`ut-product-offer-badge ${className}`.trim()}>
      {product.demoOfferPercent}% off
    </span>
  );
}
