import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CatalogProductCard from "@/components/CatalogProductCard";
import { popularProducts } from "@/data/products";

export default function PopularProducts() {
  return (
    <section className="ut-popular" aria-labelledby="ut-popular-title">
      <div className="ut-popular-heading">
        <div>
          <span className="ut-popular-eyebrow">Explore the collection</span>
          <h2 id="ut-popular-title">Popular products</h2>
          <p>Find everyday favorites across our tech collections.</p>
        </div>
        <Link className="ut-popular-view-all" href="/products">
          View all products
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="ut-catalog-grid ut-popular-products-grid">
        {popularProducts.map((product) => (
          <CatalogProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
