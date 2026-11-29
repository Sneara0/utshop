import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CategoryBanner from "@/components/CategoryBanner";
import CategoryProductCard from "@/components/CategoryProductCard";
import { categoryProductGroups } from "@/data/categoryProductGroups";
import { getProductBySlug } from "@/data/products";

export default function CategoryProductShowcase() {
  return (
    <section
      aria-labelledby="ut-category-showcase-title"
      className="ut-category-showcase"
    >
      <div className="ut-category-showcase-heading">
        <h2 id="ut-category-showcase-title">Shop by category</h2>
      </div>

      <div className="ut-category-showcase-list">
        {categoryProductGroups.map((category) => (
          <div className="ut-category-showcase-row" key={category.slug}>
            <CategoryBanner category={category} />
            <div className="ut-category-showcase-products">
              <div className="ut-category-product-grid">
                {category.productSlugs.slice(0, 6).map((slug) => {
                  const product = getProductBySlug(slug);

                  if (!product) {
                    throw new Error(
                      `Category showcase product "${slug}" was not found in the catalog.`,
                    );
                  }

                  return <CategoryProductCard key={slug} product={product} />;
                })}
              </div>
              <Link
                className="ut-category-showcase-view-all"
                href={`/products?category=${category.slug}`}
              >
                View all products
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
