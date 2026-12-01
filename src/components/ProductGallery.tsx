"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function ProductGallery({
  images,
  productName,
}: {
  images: string[];
  productName: string;
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number } | null>(
    null,
  );

  function changeImage(direction: -1 | 1) {
    setActiveImage(
      (currentImage) => (currentImage + direction + images.length) % images.length,
    );
    setZoomOrigin(null);
  }

  return (
    <div className="ut-product-gallery">
      <div className="ut-product-gallery-main">
        <Image
          src={images[activeImage]}
          alt={`${productName} product image ${activeImage + 1}`}
          fill
          onPointerLeave={() => setZoomOrigin(null)}
          onPointerMove={(event) => {
            if (event.pointerType === "touch") {
              setZoomOrigin(null);
              return;
            }

            const bounds = event.currentTarget.parentElement?.getBoundingClientRect();

            if (!bounds || !bounds.width || !bounds.height) {
              return;
            }

            setZoomOrigin({
              x: ((event.clientX - bounds.left) / bounds.width) * 100,
              y: ((event.clientY - bounds.top) / bounds.height) * 100,
            });
          }}
          priority
          sizes="(max-width: 820px) 100vw, 55vw"
        />
        {images.length > 1 && (
          <div
            aria-label="Product image navigation"
            className="ut-product-gallery-nav"
            role="group"
          >
            <button
              aria-label={`Previous image of ${productName}`}
              onClick={() => changeImage(-1)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" size={20} />
            </button>
            <button
              aria-label={`Next image of ${productName}`}
              onClick={() => changeImage(1)}
              type="button"
            >
              <ChevronRight aria-hidden="true" size={20} />
            </button>
          </div>
        )}
      </div>
      {zoomOrigin && (
        <div
          aria-hidden="true"
          className="ut-product-gallery-zoom-preview"
        >
          <Image
            src={images[activeImage]}
            alt=""
            fill
            sizes="(max-width: 1200px) 28vw, 340px"
            style={{
              transform: "scale(2.2)",
              transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
            }}
          />
        </div>
      )}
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
              onClick={() => {
                setActiveImage(index);
                setZoomOrigin(null);
              }}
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
