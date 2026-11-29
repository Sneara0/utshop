import Link from "next/link";
import { ArrowRight } from "lucide-react";
import NewArrivalProductCard from "@/components/NewArrivalProductCard";
import { newArrivals } from "@/data/products";

export default function NewArrivals() {
  return (
    <section className="ut-popular ut-arrivals" aria-labelledby="ut-arrivals-title">
      <div className="ut-popular-heading">
        <div>
          <span className="ut-popular-eyebrow">Just added to the collection</span>
          <h2 id="ut-arrivals-title">New arrivals</h2>
          <p>Take a look at the latest additions to our tech range.</p>
        </div>
        <Link className="ut-popular-view-all" href="/products">
          Shop latest
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="ut-popular-grid ut-arrival-products-grid">
        {newArrivals.map((product) => (
          <NewArrivalProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
