"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import NewArrivalProductCard from "@/components/NewArrivalProductCard";
import { useWishlist } from "@/components/WishlistProvider";
import { getProductBySlug, newArrivals } from "@/data/products";

export default function WishlistContents() {
  const { items } = useWishlist();
  const newArrivalSlugs = new Set(newArrivals.map((product) => product.slug));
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
          <p>Keep track of the products you love.</p>
        </div>
      </header>
      {products.length === 0 ? (
        <section className="ut-shopping-cart-empty">
          <span className="ut-shopping-cart-empty-icon">
            <Heart size={30} aria-hidden="true" />
          </span>
          <h2>Your wishlist is empty</h2>
          <p>Save products here by selecting the heart on a product card.</p>
          <Link href="/products">Browse products</Link>
        </section>
      ) : (
        <div className="ut-popular-grid ut-arrival-products-grid">
          {products.map((product) => (
            <NewArrivalProductCard
              key={product.slug}
              product={product}
              badgeText={
                newArrivalSlugs.has(product.slug) ? "New" : "Best seller"
              }
            />
          ))}
        </div>
      )}
    </main>
  );
}
