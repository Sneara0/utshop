import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import CatalogProductCard from "@/components/CatalogProductCard";
import CategoryBanner from "@/components/CategoryBanner";
import CategoryProductCard from "@/components/CategoryProductCard";
import PriceRangeFilter from "@/components/PriceRangeFilter";
import { categoryProductGroups } from "@/data/categoryProductGroups";
import { getCategorySlug, getProductBySlug, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products | Utshop",
  description: "Explore featured gadgets and smart home products at Utshop.",
};

type ProductsPageProps = {
  searchParams: Promise<{
    category?: string | string[];
    brand?: string | string[];
    minPrice?: string | string[];
    maxPrice?: string | string[];
    rating?: string | string[];
  }>;
};

const MIN_PRICE = 0;
const MAX_PRICE = 500_000;
const PRICE_STEP = 1_000;

const RATING_FILTERS = [
  { value: "4.5", label: "4.5+ stars", minimum: 4.5 },
  { value: "4", label: "4+ stars", minimum: 4 },
  { value: "3", label: "3+ stars", minimum: 3 },
] as const;

const productBrands = [...new Set(products.map((product) => product.brand))].sort(
  (first, second) => first.localeCompare(second),
);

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
  const { category, brand, minPrice, maxPrice, rating } = await searchParams;
  const selectedCategory =
    typeof category === "string" && category.length > 0 ? category : undefined;
  const selectedBrands = (
    typeof brand === "string" ? [brand] : (brand ?? [])
  ).filter((value) => productBrands.includes(value));
  const requestedMinPrice = parsePriceParam(
    typeof minPrice === "string" ? minPrice : undefined,
    MIN_PRICE,
  );
  const requestedMaxPrice = parsePriceParam(
    typeof maxPrice === "string" ? maxPrice : undefined,
    MAX_PRICE,
  );
  const selectedMinPrice =
    requestedMinPrice < requestedMaxPrice
      ? requestedMinPrice
      : Math.max(MIN_PRICE, requestedMaxPrice - PRICE_STEP);
  const selectedMaxPrice =
    requestedMinPrice < requestedMaxPrice
      ? requestedMaxPrice
      : Math.min(MAX_PRICE, selectedMinPrice + PRICE_STEP);
  const selectedRating = typeof rating === "string" ? rating : undefined;
  const selectedRatingFilter = RATING_FILTERS.find(
    (filter) => filter.value === selectedRating,
  );
  const selectedGroup = categoryProductGroups.find(
    (group) => group.slug === selectedCategory,
  );
  const categoryProducts = selectedGroup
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
  const filteredProducts = categoryProducts.filter((product) => {
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
      return false;
    }

    if (
      product.priceBdt < selectedMinPrice ||
      product.priceBdt > selectedMaxPrice
    ) {
      return false;
    }

    return (
      !selectedRatingFilter ||
      product.sampleRating >= selectedRatingFilter.minimum
    );
  });
  const categoryName = selectedCategory
    ? selectedGroup?.name ?? categoryProducts[0]?.category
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
            <span className="ut-featured-eyebrow">Refine your search</span>
            <h2>Product filters</h2>
          </div>
          <form action="/products" className="ut-catalog-filter-form" method="get">
            <fieldset className="ut-catalog-filter-group">
              <legend>Category</legend>
              <div className="ut-catalog-filter-options">
                <label className="ut-catalog-filter-option">
                  <input
                    defaultChecked={!selectedCategory}
                    name="category"
                    type="radio"
                    value=""
                  />
                  <span>All products</span>
                  <span className="ut-catalog-filter-count">{products.length}</span>
                </label>
                {categoryProductGroups.map((group) => (
                  <label className="ut-catalog-filter-option" key={group.slug}>
                    <input
                      defaultChecked={selectedCategory === group.slug}
                      name="category"
                      type="radio"
                      value={group.slug}
                    />
                    <span>{group.name}</span>
                    <span className="ut-catalog-filter-count">
                      {group.productSlugs.length}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <details
              className="ut-catalog-filter-details"
              open={selectedBrands.length > 0}
            >
              <summary>
                Brand
                {selectedBrands.length > 0 && (
                  <span className="ut-catalog-filter-selected-count">
                    {selectedBrands.length}
                  </span>
                )}
              </summary>
              <div className="ut-catalog-filter-options">
                {productBrands.map((productBrand) => (
                  <label
                    className="ut-catalog-filter-option"
                    key={productBrand}
                  >
                    <input
                      defaultChecked={selectedBrands.includes(productBrand)}
                      name="brand"
                      type="checkbox"
                      value={productBrand}
                    />
                    <span>{productBrand}</span>
                    <span className="ut-catalog-filter-count">
                      {
                        products.filter(
                          (product) => product.brand === productBrand,
                        ).length
                      }
                    </span>
                  </label>
                ))}
              </div>
            </details>
            <fieldset className="ut-catalog-filter-group ut-price-range-group">
              <legend>Price Range</legend>
              <PriceRangeFilter
                initialMax={selectedMaxPrice}
                initialMin={selectedMinPrice}
              />
              <p className="ut-catalog-filter-note">
                Uses the approximate BDT prices shown on the cards.
              </p>
            </fieldset>
            <details
              className="ut-catalog-filter-details"
              open={Boolean(selectedRatingFilter)}
            >
              <summary>Rating</summary>
              <div className="ut-catalog-filter-options">
                <label className="ut-catalog-filter-option">
                  <input
                    defaultChecked={!selectedRatingFilter}
                    name="rating"
                    type="radio"
                    value=""
                  />
                  <span>Any rating</span>
                </label>
                {RATING_FILTERS.map((filter) => (
                  <label
                    className="ut-catalog-filter-option"
                    key={filter.value}
                  >
                    <input
                      defaultChecked={selectedRating === filter.value}
                      name="rating"
                      type="radio"
                      value={filter.value}
                    />
                    <span>{filter.label}</span>
                  </label>
                ))}
              </div>
              <p className="ut-catalog-filter-note">
                Ratings are sample values for preview.
              </p>
            </details>
            <div className="ut-catalog-filter-actions">
              <button className="ut-catalog-filter-submit" type="submit">
                Apply filters
              </button>
              <Link className="ut-catalog-filter-reset" href="/products">
                Reset
              </Link>
            </div>
          </form>
        </aside>
        <section aria-label="Product results" className="ut-catalog-content">
          <div className="ut-catalog-results-toolbar">
            <span>
              Showing <strong>{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </span>
          </div>
          {selectedGroup && filteredProducts.length > 0 ? (
            <>
              <div className="ut-category-results-layout">
                <CategoryBanner
                  category={selectedGroup}
                  className="ut-category-results-banner"
                  showCta
                />
                <div className="ut-category-results-grid">
                  {filteredProducts.slice(0, 4).map((product) => (
                    <CategoryProductCard
                      key={product.slug}
                      product={product}
                      showSampleRating
                    />
                  ))}
                </div>
              </div>
              {filteredProducts.length > 4 && (
                <section className="ut-category-more">
                  <h2>More in {selectedGroup.name}</h2>
                  <div className="ut-catalog-grid ut-products-page-grid">
                    {filteredProducts.slice(4).map((product) => (
                      <CatalogProductCard key={product.slug} product={product} />
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : filteredProducts.length > 0 ? (
            <div className="ut-catalog-grid ut-products-page-grid">
              {filteredProducts.map((product) => (
                <CatalogProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="ut-catalog-empty">
              <p>No products match these filters.</p>
              <Link href="/products">View all products</Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function parsePriceParam(value: string | undefined, fallback: number) {
  if (value === undefined) {
    return fallback;
  }

  const parsedValue = Number(value);
  if (!Number.isFinite(parsedValue)) {
    return fallback;
  }

  const clampedValue = Math.min(MAX_PRICE, Math.max(MIN_PRICE, parsedValue));
  return Math.round(clampedValue / PRICE_STEP) * PRICE_STEP;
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
