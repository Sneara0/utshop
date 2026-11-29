import Image from "next/image";

const banners = [
  {
    src: "/banners/orvibo-smart-camera.png",
    alt: "ORVIBO Giant Eye 2K Smart Camera S1 for home and office",
  },
  {
    src: "/banners/digital-bp-monitor.png",
    alt: "Digital blood pressure monitor",
  },
  {
    src: "/banners/tire-pressure-monitor.png",
    alt: "Tire pressure monitoring system with LCD display and wireless sensors",
  },
];

export default function PromotionalBanners() {
  return (
    <section className="ut-promo-banners" aria-label="Featured product banners">
      <div className="ut-promo-banner-grid">
        {banners.map(({ src, alt }) => (
          <div
            className="ut-promo-banner"
            key={src}
            style={{ position: "relative" }}
          >
            <Image
              alt={alt}
              fill
              sizes="(max-width: 560px) 100vw, (max-width: 900px) 48vw, 400px"
              src={src}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
