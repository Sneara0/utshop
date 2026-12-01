"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const heroSlides = [
  {
    src: "/hero/1748862065-02_Main_Banner_592_x_276.jpg",
    alt: "Wireless headphone lifestyle banner",
  },
  {
    src: "/hero/1755506480-1751951356-mobile-01-Main-Banner_-750-x-362-pixels.jpg",
    alt: "Smart home and office Bluetooth speaker",
  },
];

const promoSlides = [
  {
    src: "/hero/smartwatch-banner.png",
    alt: "Smartwatch promotion",
    href: "/category/gadget-entertainment/smartwatches",
  },
  {
    src: "/hero/smarter-banner.png",
    alt: "Makes you smarter smartwatch promotion",
    href: "/category/gadget-entertainment",
  },
  {
    src: "/hero/1749033909-headphone_2.jpg",
    alt: "Headphone promotion",
    href: "/category/gadget-entertainment/headphones-earbuds",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activePromo, setActivePromo] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);
    const promoInterval = window.setInterval(() => {
      setActivePromo((current) => (current + 1) % promoSlides.length);
    }, 4200);

    return () => {
      window.clearInterval(interval);
      window.clearInterval(promoInterval);
    };
  }, []);

  const showPreviousSlide = () => {
    setActiveSlide((current) =>
      current === 0 ? heroSlides.length - 1 : current - 1,
    );
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  return (
    <section className="ut-hero ut-hero-banners" aria-label="Featured promotions">
      <div className="ut-hero-visual" aria-label="Featured promotions">
        <div className="ut-hero-banner-grid">
          <div className="ut-hero-slider">
            <div className="ut-hero-slides">
              {heroSlides.map((slide, index) => (
                <div
                  key={slide.src}
                  className={`ut-hero-slide ${index === activeSlide ? "ut-hero-slide-active" : ""}`}
                  aria-hidden={index !== activeSlide}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 820px"
                    priority={index === 0}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              className="ut-hero-slider-arrow ut-hero-slider-arrow-prev"
              onClick={showPreviousSlide}
              aria-label="Previous promotion"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="ut-hero-slider-arrow ut-hero-slider-arrow-next"
              onClick={showNextSlide}
              aria-label="Next promotion"
            >
              <ChevronRight size={20} />
            </button>

          </div>

          <div className="ut-hero-side">
            <div className="ut-hero-promo-slider">
              <div className="ut-hero-slides">
                {promoSlides.map((slide, index) => (
                  <div
                    key={slide.src}
                    className={`ut-hero-slide ${index === activePromo ? "ut-hero-slide-active" : ""}`}
                    aria-hidden={index !== activePromo}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 420px"
                    />
                    <Link
                      className="ut-hero-promo-cta"
                      href={slide.href}
                      tabIndex={index === activePromo ? 0 : -1}
                    >
                      Shop now
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="ut-hero-pets">
              <div>
                <Image
                  src="/hero/smart-pet-feeder.png"
                  alt="Automatic smart pet feeder"
                  fill
                  sizes="(max-width: 560px) 50vw, (max-width: 900px) 25vw, 220px"
                />
              </div>
              <div>
                <Image
                  src="/hero/pet-water-fountain.png"
                  alt="Wireless pet water fountain"
                  fill
                  sizes="(max-width: 560px) 50vw, (max-width: 900px) 25vw, 220px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
