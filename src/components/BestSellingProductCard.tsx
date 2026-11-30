"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import ProductDetailsLink from "@/components/ProductDetailsLink";
import ProductOfferBadge from "@/components/ProductOfferBadge";
import ProductPrice from "@/components/ProductPrice";
import { useWishlist } from "@/components/WishlistProvider";
import type { StoreProduct } from "@/data/products";

export default function BestSellingProductCard({
  product,
  image,
  inStock,
}: {
  product: StoreProduct;
  image: string;
  inStock: boolean;
}) {
  const { addItem } = useCart();
  const { items, toggleItem } = useWishlist();
  const [added, setAdded] = useState(false);
  const isWishlisted = items.includes(product.slug);

  return (
    <article className="ut-best-selling-card">
      <div className="ut-best-selling-image">
        <Link
          className="ut-best-selling-image-link"
          style={{ position: "absolute", inset: 0 }}
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name} details`}
        >
          <Image
            alt={product.name}
            fill
            sizes="(max-width: 560px) 44vw, (max-width: 900px) 28vw, (max-width: 1100px) 22vw, 230px"
            src={image}
          />
        </Link>
        {product.images.length > 1 && (
          <span className="ut-best-selling-secondary-image">
            <Image
              alt={`${product.name}, alternate view`}
              fill
              sizes="58px"
              src={product.images[1]}
            />
          </span>
        )}
        <span className="ut-best-selling-badge">Best seller</span>
        <ProductOfferBadge
          className="ut-product-offer-badge--best-selling"
          product={product}
        />
        <button
          className={`ut-best-selling-wishlist-button${isWishlisted ? " ut-best-selling-wishlist-active" : ""}`}
          type="button"
          aria-label={`${isWishlisted ? "Remove" : "Add"} ${product.name} ${isWishlisted ? "from" : "to"} wishlist`}
          aria-pressed={isWishlisted}
          onClick={() => toggleItem(product.slug)}
        >
          <Heart
            size={17}
            fill={isWishlisted ? "currentColor" : "none"}
            aria-hidden="true"
          />
        </button>
      </div>
      <div className="ut-best-selling-copy">
        <span>{product.category}</span>
        <h3>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <ProductDetailsLink product={product} />
        <div className="ut-best-selling-actions">
          <div className="ut-best-selling-product-info">
            <ProductPrice
              className="ut-best-selling-price"
              product={product}
            />
            <span
              className={`ut-best-selling-stock${inStock ? " ut-best-selling-stock-in" : " ut-best-selling-stock-out"}`}
            >
              {inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>
          <button
            className="ut-best-selling-add-button"
            type="button"
            aria-label={
              !inStock
                ? `${product.name} is out of stock`
                : added
                  ? `${product.name} added to cart`
                  : `Add ${product.name} to cart`
            }
            title={!inStock ? "Out of stock" : added ? "Added to cart" : "Add to cart"}
            disabled={!inStock}
            onClick={() => {
              addItem(product.slug);
              setAdded(true);
            }}
          >
            {added ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <ShoppingCart size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
