import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import CatalogProductCard from "@/components/CatalogProductCard";
import CategoryBanner from "@/components/CategoryBanner";
import CategoryProductCard from "@/components/CategoryProductCard";
import { categoryProductGroups } from "@/data/categoryProductGroups";
import { getCategorySlug, getProductBySlug, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products | Utshop",
  description: "Explore featured gadgets and smart home products at Utshop.",
};

type ProductsPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <>
      <Suspense fallback={<ProductsFallback />}>
        <ProductsContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function ProductsContent({ searchParams }: ProductsPageProps) {
  const { category } = await searchParams;
  const selectedCategory = typeof category === "string" ? category : undefined;
  const selectedGroup = categoryProductGroups.find(
    (group) => group.slug === selectedCategory,
  );
  const filteredProducts = selectedGroup
    ? selectedGroup.productSlugs.map((slug) => {
        const product = getProductBySlug(slug);

        if (!product) {
          throw new Error(
            `Category "${selectedGroup.name}" references unknown product "${slug}".`,
          );
        }

        return product;
      })
    : selectedCategory
      ? products.filter(
          (product) => getCategorySlug(product.category) === selectedCategory,
        )
      : products;
  const categoryName = selectedCategory
    ? selectedGroup?.name ?? filteredProducts[0]?.category
    : undefined;

  return (
    <main className="ut-catalog-page">
      <div className="ut-catalog-heading">
        {!selectedGroup && (
          <Link href="/" className="ut-catalog-breadcrumb">
            Home <ArrowRight size={14} /> Products
          </Link>
        )}
        <div className="ut-catalog-heading-content">
          <div>
            <span className="ut-featured-eyebrow">Explore the collection</span>
            <h1>{categoryName ?? "Products"}</h1>
            {!selectedGroup && (
              <p>Browse our gadgets, smart home picks, and everyday tech.</p>
            )}
          </div>
          {selectedGroup && (
            <Link className="ut-category-results-view-all" href="/products">
              View all products
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          )}
        </div>
      </div>
      <div className="ut-catalog-layout">
        <aside className="ut-catalog-sidebar">
          <div className="ut-catalog-sidebar-heading">
            <span className="ut-featured-eyebrow">Browse</span>
            <h2>Categories</h2>
          </div>
          <nav aria-label="Filter products by category" className="ut-catalog-filter-list">
            <Link
              aria-current={!selectedCategory ? "page" : undefined}
              className={`ut-catalog-filter-link${!selectedCategory ? " ut-catalog-filter-link-active" : ""}`}
              href="/products"
            >
              <span>All products</span>
              <span className="ut-catalog-filter-count">{products.length}</span>
            </Link>
            {categoryProductGroups.map((group) => {
              const isSelected = selectedCategory === group.slug;

              return (
                <Link
                  aria-current={isSelected ? "page" : undefined}
                  className={`ut-catalog-filter-link${isSelected ? " ut-catalog-filter-link-active" : ""}`}
                  href={`/products?category=${group.slug}`}
                  key={group.slug}
                >
                  <span>{group.name}</span>
                  <span className="ut-catalog-filter-count">
                    {group.productSlugs.length}
                  </span>
                </Link>
              );
            })}
          </nav>
        </aside>
        <section aria-label="Product results" className="ut-catalog-content">
          <div className="ut-catalog-results-toolbar">
            <span>
              Showing <strong>{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </span>
          </div>
          {selectedGroup ? (
            <>
              <div className="ut-category-results-layout">
                <CategoryBanner
                  category={selectedGroup}
                  className="ut-category-results-banner"
                  showCta
                />
                <div className="ut-category-results-grid">
                  {filteredProducts.slice(0, 4).map((product) => (
                    <CategoryProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </div>
              {filteredProducts.length > 4 && (
                <section className="ut-category-more">
                  <h2>More in {selectedGroup.name}</h2>
                  <div className="ut-catalog-grid">
                    {filteredProducts.slice(4).map((product) => (
                      <CatalogProductCard key={product.slug} product={product} />
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : filteredProducts.length > 0 ? (
            <div className="ut-catalog-grid">
              {filteredProducts.map((product) => (
                <CatalogProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="ut-catalog-empty">
              <p>No products were found in this category.</p>
              <Link href="/products">View all products</Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function ProductsFallback() {
  return (
    <main className="ut-catalog-page">
      <div className="ut-catalog-heading">
        <span className="ut-featured-eyebrow">Explore the collection</span>
        <h1>Products</h1>
        <p>Browse our gadgets, smart home picks, and everyday tech.</p>
      </div>
    </main>
  );
}
