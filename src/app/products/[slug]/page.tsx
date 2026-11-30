import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import CatalogProductCard from "@/components/CatalogProductCard";
import ProductGallery from "@/components/ProductGallery";
import ProductOfferBadge from "@/components/ProductOfferBadge";
import ProductPrice from "@/components/ProductPrice";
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
          <ProductGallery images={product.images} productName={product.name} />
          <div className="ut-product-detail-copy">
            <span className="ut-product-category">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="ut-product-summary">{product.description}</p>
            <ProductPrice
              className="ut-product-detail-price"
              product={product}
            />
            <ProductOfferBadge
              className="ut-product-offer-badge--detail"
              product={product}
            />
            <h2>Product highlights</h2>
            <ul>
              {product.features.map((feature) => (
                <li key={feature}>
                  <Check size={17} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <p className="ut-product-gallery-hint">
              Select a thumbnail to view more product images.
            </p>
            <Link className="ut-product-back" href="/products">
              <ArrowLeft size={16} />
              Back to products
            </Link>
          </div>
        </section>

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
            <div className="ut-catalog-grid">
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
