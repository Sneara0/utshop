"use client";

import { Check, Minus, Plus, ShoppingCart, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";

export default function ProductDetailActions({
  productName,
  productSlug,
}: {
  productName: string;
  productSlug: string;
}) {
  const { addItem } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="ut-product-purchase-controls">
      <div
        aria-label="Quantity"
        className="ut-product-quantity-control"
        role="group"
      >
        <span>Quantity</span>
        <div className="ut-product-quantity-stepper">
          <button
            aria-label="Decrease quantity"
            disabled={quantity === 1}
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            type="button"
          >
            <Minus aria-hidden="true" size={14} />
          </button>
          <output aria-live="polite">{quantity}</output>
          <button
            aria-label="Increase quantity"
            disabled={quantity === 99}
            onClick={() => setQuantity((current) => Math.min(99, current + 1))}
            type="button"
          >
            <Plus aria-hidden="true" size={14} />
          </button>
        </div>
      </div>
      <div className="ut-product-actions">
        <button
          aria-label={
            added
              ? `${quantity} ${productName} added to cart`
              : `Add ${quantity} ${productName} to cart`
          }
          className="ut-product-add-to-cart"
          onClick={() => {
            addItem(productSlug, quantity);
            setAdded(true);
          }}
          type="button"
        >
          {added ? (
            <Check aria-hidden="true" size={18} />
          ) : (
            <ShoppingCart aria-hidden="true" size={18} />
          )}
          <span>{added ? "Added to cart" : "Add to cart"}</span>
        </button>
        <button
          aria-label={`Buy ${quantity} ${productName} now`}
          className="ut-product-buy-now"
          onClick={() => {
            addItem(productSlug, quantity);
            router.push("/cart");
          }}
          type="button"
        >
          <Zap aria-hidden="true" size={17} />
          <span>Buy now</span>
        </button>
      </div>
    </div>
  );
}
