"use client";

import Image from "next/image";
import {
  Check,
  Eye,
  ShoppingCart,
  Star,
  X,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useCart } from "@/components/CartProvider";
import ProductPrice from "@/components/ProductPrice";
import type { StoreProduct } from "@/data/products";

export default function ProductDetailsLink({
  product,
  className = "ut-product-details-link",
}: {
  product: StoreProduct;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const suppressHoverRef = useRef(false);
  const titleId = useId();
  const { addItem } = useCart();
  const router = useRouter();
  const details = product.features.slice(0, 4);

  const closeDialog = useCallback(() => {
    suppressHoverRef.current = true;
    window.setTimeout(() => {
      suppressHoverRef.current = false;
    }, 500);
    dialogRef.current?.close();
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isOpen || !dialog) {
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDialog();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [closeDialog, isOpen]);

  return (
    <>
      <button
        aria-label={`View ${product.name} details`}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={className}
        onClick={() => setIsOpen(true)}
        onMouseEnter={() => {
          if (!suppressHoverRef.current) {
            setIsOpen(true);
          }
        }}
        type="button"
      >
        <Eye aria-hidden="true" size={20} />
      </button>
      {isOpen && (
        <dialog
          aria-labelledby={titleId}
          className="ut-product-quick-view"
          onCancel={(event) => {
            event.preventDefault();
            closeDialog();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeDialog();
            }
          }}
          onClose={() => setIsOpen(false)}
          ref={dialogRef}
        >
          <div className="ut-product-quick-view-panel">
            <button
              aria-label="Close product preview"
              className="ut-product-quick-view-close"
              onClick={closeDialog}
              type="button"
            >
              <X aria-hidden="true" size={19} />
            </button>
            <div className="ut-product-quick-view-grid">
              <div className="ut-product-quick-view-gallery">
                <div className="ut-product-quick-view-image">
                  <Image
                    alt={`${product.name} image ${selectedImage + 1}`}
                    fill
                    sizes="(max-width: 640px) 85vw, 360px"
                    src={product.images[selectedImage]}
                  />
                </div>
                {product.images.length > 1 && (
                  <div
                    aria-label="Product images"
                    className="ut-product-quick-view-thumbnails"
                    role="group"
                  >
                    {product.images.map((image, index) => (
                      <button
                        aria-label={`Show product image ${index + 1}`}
                        aria-pressed={selectedImage === index}
                        className={
                          selectedImage === index
                            ? "ut-product-quick-view-thumbnail ut-product-quick-view-thumbnail-active"
                            : "ut-product-quick-view-thumbnail"
                        }
                        key={`${image}-${index}`}
                        onClick={() => setSelectedImage(index)}
                        type="button"
                      >
                        <Image alt="" fill sizes="56px" src={image} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="ut-product-quick-view-copy">
                <div className="ut-product-quick-view-labels">
                  <span>{product.category}</span>
                  {product.brand !== "Other" && <span>{product.brand}</span>}
                </div>
                <h2 id={titleId}>{product.name}</h2>
                <div className="ut-product-quick-view-price-row">
                  <ProductPrice
                    className="ut-product-quick-view-price"
                    product={product}
                  />
                  <span
                    aria-label={`Sample rating: ${product.sampleRating.toFixed(1)} out of 5`}
                    className="ut-product-quick-view-rating"
                  >
                    <Star aria-hidden="true" fill="currentColor" size={15} />
                    {product.sampleRating.toFixed(1)}
                    <span>Sample rating</span>
                  </span>
                </div>
                <p className="ut-product-quick-view-summary">
                  {product.summary}
                </p>
                <h3>Key features</h3>
                <ul className="ut-product-quick-view-features">
                  {details.map((detail) => (
                    <li key={detail}>
                      <Check aria-hidden="true" size={17} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <div className="ut-product-quick-view-actions">
                  <button
                    className="ut-product-quick-view-add"
                    onClick={() => {
                      addItem(product.slug);
                      setAdded(true);
                    }}
                    type="button"
                  >
                    {added ? (
                      <Check aria-hidden="true" size={17} />
                    ) : (
                      <ShoppingCart aria-hidden="true" size={17} />
                    )}
                    {added ? "Added to cart" : "Add to cart"}
                  </button>
                  <button
                    className="ut-product-quick-view-buy"
                    onClick={() => {
                      addItem(product.slug);
                      closeDialog();
                      router.push("/cart");
                    }}
                    type="button"
                  >
                    <Zap aria-hidden="true" size={17} />
                    Buy now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
