import type { StoreProduct } from "@/data/products";

export default function ProductPrice({
  product,
  className = "",
}: {
  product: StoreProduct;
  className?: string;
}) {
  const formattedPrice = new Intl.NumberFormat("en-BD", {
    maximumFractionDigits: 0,
  }).format(product.priceBdt);

  return (
    <span className={`ut-product-price ${className}`.trim()}>
      {product.priceIsEstimated ? "Approx. " : ""}৳{formattedPrice}
    </span>
  );
}
