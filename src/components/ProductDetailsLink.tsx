import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { StoreProduct } from "@/data/products";

export default function ProductDetailsLink({
  product,
}: {
  product: StoreProduct;
}) {
  return (
    <Link
      className="ut-product-details-link"
      href={`/products/${product.slug}`}
    >
      View details
      <ArrowRight aria-hidden="true" size={14} />
    </Link>
  );
}
