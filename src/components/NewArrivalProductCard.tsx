"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import ProductDetailsLink from "@/components/ProductDetailsLink";
import ProductOfferBadge from "@/components/ProductOfferBadge";
import ProductPrice from "@/components/ProductPrice";
import { useWishlist } from "@/components/WishlistProvider";
import type { StoreProduct } from "@/data/products";

export default function NewArrivalProductCard({
  product,
  badgeText = "New",
}: {
  product: StoreProduct;
  badgeText?: string;
}) {
  const { addItem } = useCart();
  const { items, toggleItem } = useWishlist();
  const [added, setAdded] = useState(false);
  const isWishlisted = items.includes(product.slug);

  return (
    <article className="ut-arrival-product-card">
      <div className="ut-arrival-product-image">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name} details`}
        >
          <Image
            alt={product.name}
            fill
            sizes="(max-width: 560px) 44vw, (max-width: 900px) 28vw, (max-width: 1100px) 22vw, 230px"
            src={product.images[0]}
          />
        </Link>
        <span className="ut-arrival-product-badge">{badgeText}</span>
        <ProductOfferBadge
          className="ut-product-offer-badge--arrival"
          product={product}
        />
      </div>
      <div className="ut-arrival-product-copy">
        <span>{product.category}</span>
        <h3>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <ProductDetailsLink product={product} />
        <ProductPrice
          className="ut-arrival-product-price"
          product={product}
        />
        <div className="ut-arrival-product-actions">
          <button
            className="ut-arrival-add-button"
            type="button"
            aria-label={`Add ${product.name} to cart`}
            onClick={() => {
              addItem(product.slug);
              setAdded(true);
            }}
          >
            {added ? "Added" : "Add to Cart"}
            <ShoppingCart size={15} aria-hidden="true" />
          </button>
          <button
            className={`ut-arrival-wishlist-button${isWishlisted ? " ut-arrival-wishlist-active" : ""}`}
            type="button"
            aria-label={`${isWishlisted ? "Remove" : "Add"} ${product.name} ${isWishlisted ? "from" : "to"} wishlist`}
            aria-pressed={isWishlisted}
            onClick={() => toggleItem(product.slug)}
          >
            <Heart
              size={18}
              fill={isWishlisted ? "currentColor" : "none"}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
