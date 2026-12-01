import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import CatalogProductCard from "@/components/CatalogProductCard";
import PriceRangeFilter from "@/components/PriceRangeFilter";
import { categoryProductGroups } from "@/data/categoryProductGroups";
import { getProductBySlug, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Offers and deals | Utshop",
  description: "Browse Utshop products with current offers and discounts.",
};

type OffersPageProps = {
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

const offerProducts = products.filter(
  (product) => product.demoOfferPercent > 0,
);
const offerProductSlugs = new Set(offerProducts.map((product) => product.slug));
const offerCategoryGroups = categoryProductGroups.filter((group) =>
  group.productSlugs.some((slug) => offerProductSlugs.has(slug)),
);
const offerBrands = [...new Set(offerProducts.map((product) => product.brand))].sort(
  (first, second) => first.localeCompare(second),
);

export default function OffersPage({ searchParams }: OffersPageProps) {
  return (
    <Suspense fallback={<OffersFallback />}>
      <OffersContent searchParams={searchParams} />
    </Suspense>
  );
}

async function OffersContent({ searchParams }: OffersPageProps) {
  const { category, brand, minPrice, maxPrice, rating } = await searchParams;
  const selectedCategory =
    typeof category === "string" &&
    offerCategoryGroups.some((group) => group.slug === category)
      ? category
      : undefined;
  const selectedGroup = offerCategoryGroups.find(
    (group) => group.slug === selectedCategory,
  );
  const selectedBrands = (
    typeof brand === "string" ? [brand] : (brand ?? [])
  ).filter((value) => offerBrands.includes(value));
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
  const categoryProducts = selectedGroup
    ? selectedGroup.productSlugs
        .map((slug) => {
          const product = getProductBySlug(slug);

          if (!product) {
            throw new Error(
              `Category "${selectedGroup.name}" references unknown product "${slug}".`,
            );
          }

          return product;
        })
        .filter((product) => offerProductSlugs.has(product.slug))
    : offerProducts;
  const filteredProducts = categoryProducts
    .filter((product) => {
      if (
        selectedBrands.length > 0 &&
        !selectedBrands.includes(product.brand)
      ) {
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
    })
    .sort((first, second) => second.demoOfferPercent - first.demoOfferPercent);

  return (
    <main className="ut-catalog-page ut-offers-page">
      <div className="ut-catalog-heading">
        <Link className="ut-catalog-breadcrumb" href="/">
          Home <ArrowRight aria-hidden="true" size={14} /> Offers
        </Link>
        <div className="ut-catalog-heading-content">
          <div>
            <span className="ut-featured-eyebrow">Deals worth a look</span>
            <h1>{selectedGroup?.name ?? "Offers & deals"}</h1>
            <p>
              Shop discounted products and filter to find the right deal for
              you.
            </p>
          </div>
        </div>
      </div>

      <div className="ut-catalog-layout">
        <aside className="ut-catalog-sidebar">
          <div className="ut-catalog-sidebar-heading">
            <span className="ut-featured-eyebrow">Refine your search</span>
            <h2>Product filters</h2>
          </div>
          <form action="/offers" className="ut-catalog-filter-form" method="get">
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
                  <span>All offers</span>
                  <span className="ut-catalog-filter-count">
                    {offerProducts.length}
                  </span>
                </label>
                {offerCategoryGroups.map((group) => {
                  const count = group.productSlugs.filter((slug) =>
                    offerProductSlugs.has(slug),
                  ).length;
                  return (
                    <label
                      className="ut-catalog-filter-option"
                      key={group.slug}
                    >
                      <input
                        defaultChecked={selectedCategory === group.slug}
                        name="category"
                        type="radio"
                        value={group.slug}
                      />
                      <span>{group.name}</span>
                      <span className="ut-catalog-filter-count">{count}</span>
                    </label>
                  );
                })}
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
                {offerBrands.map((offerBrand) => {
                  const count = offerProducts.filter(
                    (product) => product.brand === offerBrand,
                  ).length;

                  return (
                    <label
                      className="ut-catalog-filter-option"
                      key={offerBrand}
                    >
                      <input
                        defaultChecked={selectedBrands.includes(offerBrand)}
                        name="brand"
                        type="checkbox"
                        value={offerBrand}
                      />
                      <span>{offerBrand}</span>
                      <span className="ut-catalog-filter-count">{count}</span>
                    </label>
                  );
                })}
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
              <Link className="ut-catalog-filter-reset" href="/offers">
                Reset
              </Link>
            </div>
          </form>
        </aside>

        <section
          aria-label="Offer product results"
          className="ut-catalog-content"
        >
          <div className="ut-catalog-results-toolbar">
            <span>
              Showing <strong>{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "deal" : "deals"}
            </span>
            <span>Biggest discounts first</span>
          </div>
          {filteredProducts.length > 0 ? (
            <div className="ut-catalog-grid ut-products-page-grid">
              {filteredProducts.map((product) => (
                <CatalogProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="ut-catalog-empty">
              <p>No offers match these filters.</p>
              <Link href="/offers">View all offers</Link>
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

function OffersFallback() {
  return (
    <main className="ut-catalog-page ut-offers-page">
      <div className="ut-catalog-heading">
        <span className="ut-featured-eyebrow">Deals worth a look</span>
        <h1>Offers & deals</h1>
        <p>Shop discounted products and filter to find the right deal for you.</p>
      </div>
    </main>
  );
}
