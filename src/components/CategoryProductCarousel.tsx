"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import CategoryProductCard from "@/components/CategoryProductCard";
import type { StoreProduct } from "@/data/products";

export default function CategoryProductCarousel({
  categoryName,
  categorySlug,
  products,
}: {
  categoryName: string;
  categorySlug: string;
  products: StoreProduct[];
}) {
  const productListRef = useRef<HTMLDivElement>(null);
  const productListId = `category-products-${categorySlug}`;

  function scrollProducts(direction: -1 | 1) {
    const productList = productListRef.current;
    const firstCard = productList?.firstElementChild;

    if (!productList || !(firstCard instanceof HTMLElement)) {
      return;
    }

    const gap = Number.parseFloat(
      window.getComputedStyle(productList).columnGap,
    );

    productList.scrollBy({
      left: (firstCard.offsetWidth + (Number.isNaN(gap) ? 0 : gap)) * direction,
      behavior: "smooth",
    });
  }

  return (
    <div className="ut-category-showcase-content">
      <div className="ut-category-showcase-toolbar">
        <span className="ut-category-showcase-picks">
          Popular picks
          <span aria-hidden="true" className="ut-category-showcase-picks-dot" />
        </span>
        {products.length > 3 && (
          <div className="ut-category-showcase-controls">
            <button
              aria-controls={productListId}
              aria-label={`Previous ${categoryName} products`}
              onClick={() => scrollProducts(-1)}
              type="button"
            >
              <ArrowLeft aria-hidden="true" size={18} />
            </button>
            <button
              aria-controls={productListId}
              aria-label={`Next ${categoryName} products`}
              onClick={() => scrollProducts(1)}
              type="button"
            >
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          </div>
        )}
      </div>
      <div
        aria-label={`Popular picks for ${categoryName}`}
        className="ut-category-product-grid"
        data-product-count={products.length}
        id={productListId}
        ref={productListRef}
        role="region"
        tabIndex={0}
      >
        {products.map((product) => (
          <CategoryProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
