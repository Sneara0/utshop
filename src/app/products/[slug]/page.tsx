import type { Metadata } from "next";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import CatalogProductCard from "@/components/CatalogProductCard";
import ProductDetailActions from "@/components/ProductDetailActions";
import ProductGallery from "@/components/ProductGallery";
import ProductInformationTabs from "@/components/ProductInformationTabs";
import ProductOfferBadge from "@/components/ProductOfferBadge";
import ProductPrice from "@/components/ProductPrice";
import WishlistButton from "@/components/WishlistButton";
import { getProductBySlug, products } from "@/data/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  return product
    ? {
        title: `${product.name} | Utshop`,
        description: product.description,
      }
    : { title: "Product not found | Utshop" };
}

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((item) => item.slug !== product.slug)
    .sort(
      (left, right) =>
        Number(right.category === product.category) -
        Number(left.category === product.category),
    )
    .slice(0, 3);

  return (
    <>
      <main className="ut-product-page">
        <nav className="ut-product-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ArrowRight size={14} />
          <Link href="/products">Products</Link>
          <ArrowRight size={14} />
          <span>{product.name}</span>
        </nav>

        <section className="ut-product-detail">
          <div className="ut-product-gallery-panel">
            <ProductGallery images={product.images} productName={product.name} />
          </div>
          <div className="ut-product-detail-copy">
            <h1>{product.name}</h1>
            <p className="ut-product-summary">{product.summary}</p>
            <div className="ut-product-detail-meta">
              <span
                aria-label={`${product.sampleRating.toFixed(1)} sample rating`}
                className="ut-product-sample-rating"
              >
                <span aria-hidden="true" className="ut-product-rating-stars">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star fill="currentColor" key={index} size={16} />
                  ))}
                </span>
                <strong>{product.sampleRating.toFixed(1)}</strong>
                <span>Sample rating</span>
              </span>
              <span className="ut-product-category-badge">
                {product.category}
              </span>
              {product.brand !== "Other" && (
                <span className="ut-product-brand-badge">{product.brand}</span>
              )}
            </div>
            <div className="ut-product-price-row">
              <ProductPrice
                className="ut-product-detail-price"
                product={product}
              />
              <ProductOfferBadge
                className="ut-product-offer-badge--detail"
                product={product}
              />
            </div>
            <div className="ut-product-detail-divider" />
            <section
              aria-labelledby="ut-product-highlights-title"
              className="ut-product-highlights"
            >
              <h2 id="ut-product-highlights-title">
                {product.specifications.length > 0
                  ? "Key specifications"
                  : "Key features"}
              </h2>
              {product.specifications.length > 0 ? (
                <ul className="ut-product-key-specs">
                  {product.specifications.slice(0, 5).map((specification) => (
                    <li key={specification.label}>
                      <strong>{specification.label}:</strong>{" "}
                      {specification.value}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul>
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              )}
              {product.showFullSpecificationsLink !== false &&
                product.specifications.length > 5 && (
                  <Link
                    className="ut-product-view-specifications"
                    href="#ut-product-information"
                  >
                    View full specifications{" "}
                    <ArrowRight aria-hidden="true" size={14} />
                  </Link>
                )}
            </section>
            <div className="ut-product-purchase-panel">
              <ProductDetailActions
                productName={product.name}
                productSlug={product.slug}
              />
              <WishlistButton
                className="ut-product-wishlist-button"
                productName={product.name}
                productSlug={product.slug}
                showLabel
              />
            </div>
          </div>
        </section>

        <ProductInformationTabs product={product} />

        {relatedProducts.length > 0 && (
          <section className="ut-related-products" aria-labelledby="ut-related-title">
            <div className="ut-related-heading">
              <div>
                <span className="ut-featured-eyebrow">Keep exploring</span>
                <h2 id="ut-related-title">Related products</h2>
              </div>
              <Link href="/products">
                All products <ArrowRight size={16} />
              </Link>
            </div>
            <div className="ut-catalog-grid ut-related-product-grid">
              {relatedProducts.map((relatedProduct) => (
                <CatalogProductCard
                  key={relatedProduct.slug}
                  product={relatedProduct}
                />
              ))}
            </div>
          </section>
        )}

      </main>
    </>
  );
}
