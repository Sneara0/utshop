"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/components/WishlistProvider";

export default function WishlistButton({
  productName,
  productSlug,
  className,
  showLabel = false,
}: {
  productName: string;
  productSlug: string;
  className: string;
  showLabel?: boolean;
}) {
  const { items, toggleItem } = useWishlist();
  const isWishlisted = items.includes(productSlug);

  return (
    <button
      aria-label={`${isWishlisted ? "Remove" : "Add"} ${productName} ${isWishlisted ? "from" : "to"} wishlist`}
      aria-pressed={isWishlisted}
      className={`${className}${isWishlisted ? " ut-wishlist-button-active" : ""}`}
      onClick={() => toggleItem(productSlug)}
      type="button"
    >
      <Heart
        aria-hidden="true"
        fill={isWishlisted ? "currentColor" : "none"}
        size={18}
      />
      {showLabel && (
        <span>{isWishlisted ? "Saved" : "Save to wishlist"}</span>
      )}
    </button>
  );
}
