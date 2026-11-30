"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({
  images,
  productName,
}: {
  images: string[];
  productName: string;
}) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="ut-product-gallery">
      <div className="ut-product-gallery-main">
        <Image
          src={images[activeImage]}
          alt={`${productName} product image ${activeImage + 1}`}
          fill
          priority
          sizes="(max-width: 820px) 100vw, 55vw"
        />
      </div>
      {images.length > 1 && (
        <div
          className="ut-product-gallery-thumbnails"
          aria-label="Product images"
        >
          {images.map((image, index) => (
            <button
              type="button"
              className={
                index === activeImage ? "ut-product-thumbnail-active" : ""
              }
              key={image}
              onClick={() => setActiveImage(index)}
              aria-label={`Show product image ${index + 1}`}
              aria-pressed={index === activeImage}
            >
              <Image src={image} alt="" fill sizes="88px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
