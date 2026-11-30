"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import ProductDetailsLink from "@/components/ProductDetailsLink";
import ProductOfferBadge from "@/components/ProductOfferBadge";
import ProductPrice from "@/components/ProductPrice";
import { useWishlist } from "@/components/WishlistProvider";
import type { StoreProduct } from "@/data/products";

export default function CategoryProductCard({
  product,
  showSampleRating = false,
}: {
  product: StoreProduct;
  showSampleRating?: boolean;
}) {
  const { addItem } = useCart();
  const { items, toggleItem } = useWishlist();
  const [added, setAdded] = useState(false);
  const isWishlisted = items.includes(product.slug);

  return (
    <article className="ut-category-product-card">
      <div className="ut-category-product-media">
        <Link
          aria-label={`View ${product.name} details`}
          className="ut-category-product-image"
          href={`/products/${product.slug}`}
          style={{ position: "relative" }}
        >
          <Image
            alt={product.name}
            fill
            sizes="(max-width: 560px) 46vw, (max-width: 900px) 30vw, 240px"
            src={product.images[0]}
          />
        </Link>
        <ProductOfferBadge product={product} />
        <button
          aria-label={`${isWishlisted ? "Remove" : "Add"} ${product.name} ${isWishlisted ? "from" : "to"} wishlist`}
          aria-pressed={isWishlisted}
          className={`ut-category-wishlist-button${isWishlisted ? " ut-category-wishlist-active" : ""}`}
          onClick={() => toggleItem(product.slug)}
          type="button"
        >
          <Heart
            aria-hidden="true"
            fill={isWishlisted ? "currentColor" : "none"}
            size={15}
          />
        </button>
      </div>
      <div className="ut-category-product-copy">
        <h3>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <ProductDetailsLink product={product} />
        {showSampleRating && (
          <div className="ut-catalog-rating ut-category-product-rating">
            <Star aria-hidden="true" fill="currentColor" size={13} />
            <span>{product.sampleRating.toFixed(1)}</span>
            <span className="ut-catalog-rating-label">Sample rating</span>
          </div>
        )}
        <div className="ut-category-product-actions">
          <ProductPrice
            className="ut-category-product-price"
            product={product}
          />
          <button
            aria-label={
              added
                ? `${product.name} added to cart`
                : `Add ${product.name} to cart`
            }
            className="ut-category-cart-button"
            onClick={() => {
              addItem(product.slug);
              setAdded(true);
            }}
            title={added ? "Added to cart" : "Add to cart"}
            type="button"
          >
            {added ? (
              <Check size={15} aria-hidden="true" />
            ) : (
              <ShoppingCart size={15} aria-hidden="true" />
            )}
            <span className="ut-category-cart-label">
              {added ? "Added" : "Add to Cart"}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
