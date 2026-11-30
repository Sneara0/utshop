import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CategoryProductCarousel from "@/components/CategoryProductCarousel";
import { categoryProductGroups } from "@/data/categoryProductGroups";
import { getProductBySlug } from "@/data/products";

export default function CategoryProductShowcase() {
  return (
    <section
      aria-label="Shop by category"
      className="ut-category-showcase"
    >
      <div className="ut-category-showcase-list">
        {categoryProductGroups.map((category) => (
          <article className="ut-category-showcase-row" key={category.slug}>
            <div className="ut-category-showcase-card-heading">
              <div>
                <span>Explore category</span>
                <h3>{category.name}</h3>
              </div>
              <Link
                className="ut-category-showcase-view-all"
                href={`/products?category=${category.slug}`}
              >
                View All Products
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
            <CategoryProductCarousel
              categoryName={category.name}
              categorySlug={category.slug}
              products={category.productSlugs.map((slug) => {
                const product = getProductBySlug(slug);

                if (!product) {
                  throw new Error(
                    `Category showcase product "${slug}" was not found in the catalog.`,
                  );
                }

                return product;
              })}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
