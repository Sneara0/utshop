"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import ProductOfferBadge from "@/components/ProductOfferBadge";
import ProductDetailsLink from "@/components/ProductDetailsLink";
import ProductPrice from "@/components/ProductPrice";
import WishlistButton from "@/components/WishlistButton";
import type { StoreProduct } from "@/data/products";

const VISIBLE_OPTIONS = 3;

export default function CatalogProductCard({
  product,
}: {
  product: StoreProduct;
}) {
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [added, setAdded] = useState(false);
  const visibleImages = product.images.slice(0, VISIBLE_OPTIONS);
  const extraImages = product.images.slice(VISIBLE_OPTIONS);
  const optionsId = `product-options-${product.slug}`;

  function selectImage(index: number) {
    setSelectedImage(index);
    setShowMoreOptions(false);
  }

  function changeImage(direction: -1 | 1) {
    setSelectedImage((currentImage) =>
      (currentImage + direction + product.images.length) % product.images.length,
    );
    setShowMoreOptions(false);
  }

  function renderOption(index: number) {
    return (
      <button
        aria-label={`Show product image ${index + 1}`}
        aria-pressed={selectedImage === index}
        className={`ut-card-option${selectedImage === index ? " ut-card-option-active" : ""}`}
        key={product.images[index]}
        onClick={() => selectImage(index)}
        type="button"
      >
        <Image
          alt=""
          fill
          sizes="36px"
          src={product.images[index]}
        />
      </button>
    );
  }

  return (
    <article className="ut-catalog-card">
      <div className="ut-catalog-card-media">
        <Link
          aria-label={`View ${product.name} details`}
          className="ut-catalog-card-image-link"
          href={`/products/${product.slug}`}
        >
          <div className="ut-catalog-card-image">
            <Image
              alt={product.name}
              fill
              priority={false}
              sizes="(max-width: 560px) 90vw, (max-width: 900px) 44vw, 390px"
              src={product.images[selectedImage]}
            />
          </div>
        </Link>
        <WishlistButton
          className="ut-catalog-wishlist-button"
          productName={product.name}
          productSlug={product.slug}
        />
        {product.images.length > 1 && (
          <div
            aria-label="Product image navigation"
            className="ut-catalog-card-image-nav"
            role="group"
          >
            <button
              aria-label={`Previous image of ${product.name}`}
              onClick={() => changeImage(-1)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" size={18} />
            </button>
            <button
              aria-label={`Next image of ${product.name}`}
              onClick={() => changeImage(1)}
              type="button"
            >
              <ChevronRight aria-hidden="true" size={18} />
            </button>
          </div>
        )}
        <ProductOfferBadge
          className="ut-product-offer-badge--catalog"
          product={product}
        />
        <span className="ut-catalog-card-category">{product.category}</span>
      </div>
      <div className="ut-catalog-card-copy">
        <h3>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p>{product.summary}</p>
        <ProductPrice
          className="ut-catalog-product-price"
          product={product}
        />
        <div className="ut-catalog-rating">
          <Star aria-hidden="true" fill="currentColor" size={13} />
          <span>{product.sampleRating.toFixed(1)}</span>
          <span className="ut-catalog-rating-label">Sample rating</span>
        </div>
        {product.images.length > 1 && (
          <div className="ut-card-options">
            {visibleImages.map((_, index) => renderOption(index))}
            {extraImages.length > 0 && (
              <>
                <button
                  aria-controls={optionsId}
                  aria-expanded={showMoreOptions}
                  aria-label={`${showMoreOptions ? "Hide" : "Show"} ${extraImages.length} more product image options`}
                  className="ut-card-more-trigger"
                  onClick={() => setShowMoreOptions((isOpen) => !isOpen)}
                  type="button"
                >
                  {showMoreOptions ? "−" : `+${extraImages.length}`}
                </button>
                {showMoreOptions && (
                  <div
                    className="ut-card-option-popover"
                    id={optionsId}
                    role="group"
                    aria-label="More product image options"
                  >
                    {extraImages.map((_, index) =>
                      renderOption(index + VISIBLE_OPTIONS),
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )}
        <div className="ut-catalog-card-actions">
          <ProductDetailsLink
            className="ut-catalog-card-details"
            product={product}
          />
          <button
            className="ut-catalog-card-add"
            type="button"
            aria-label={`Add ${product.name} to cart`}
            onClick={() => {
              addItem(product.slug);
              setAdded(true);
            }}
          >
            {added ? "Added" : "Add to Cart"}
            <ShoppingCart size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
