"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import CatalogProductCard from "@/components/CatalogProductCard";
import { useWishlist } from "@/components/WishlistProvider";
import { getProductBySlug } from "@/data/products";

export default function WishlistContents() {
  const { items } = useWishlist();
  const products = items.flatMap((slug) => {
    const product = getProductBySlug(slug);
    return product ? [product] : [];
  });

  return (
    <main className="ut-wishlist-page">
      <header className="ut-shopping-cart-heading">
        <div>
          <span className="ut-popular-eyebrow">Saved for later</span>
          <h1>My wishlist</h1>
          <p>
            {products.length === 0
              ? "Keep track of the products you love."
              : `You have ${products.length} saved ${products.length === 1 ? "product" : "products"}.`}
          </p>
        </div>
        <div className="ut-wishlist-heading-actions">
          <span className="ut-shopping-cart-count">
            {products.length} {products.length === 1 ? "item" : "items"}
          </span>
          <Link className="ut-wishlist-browse-link" href="/products">
            Continue shopping
            <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </header>
      {products.length === 0 ? (
        <section className="ut-shopping-cart-empty ut-wishlist-empty">
          <span className="ut-shopping-cart-empty-icon">
            <Heart size={30} aria-hidden="true" />
          </span>
          <h2>Your wishlist is waiting</h2>
          <p>
            Tap the heart on any product to save it here and come back to it
            later.
          </p>
          <Link href="/products">
            Explore products
            <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </section>
      ) : (
        <div className="ut-catalog-grid ut-products-page-grid ut-wishlist-grid">
          {products.map((product) => (
            <CatalogProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
