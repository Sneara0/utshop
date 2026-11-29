"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

const categories: {
  name: string;
  description: string;
  image: string;
  href: string;
  badge?: string;
}[] = [
  {
    name: "Gadget & Entertainment",
    description: "Explore gadgets",
    image: "/category-banners/gadget-and-entertainment.png",
    href: "/products?category=gadget-and-entertainment",
  },
  {
    name: "Personal Computer",
    description: "Explore computers",
    image: "/imges/1748767405-category_personal_computer_icon.jpg",
    href: "/products?category=personal-computer",
    badge: "HOT",
  },
  {
    name: "PC Component",
    description: "Explore components",
    image: "/imges/1758706492-PC-Component.jpg",
    href: "/products?category=pc-component",
  },
  {
    name: "Smart Home & Office Solution",
    description: "Explore smart home",
    image: "/imges/1758706539-Smart-Home-_-Office-Solution.jpg",
    href: "/products?category=smart-home-and-office-solution",
    badge: "POPULAR",
  },
  {
    name: "Security System",
    description: "Explore security",
    image: "/imges/1759060186-Security-System.jpg",
    href: "/products?category=server-and-network",
  },
  {
    name: "Office Equipment",
    description: "Explore office tech",
    image: "/imges/1760503999-printerScanner.jpg",
    href: "/products",
    badge: "NEW",
  },
  {
    name: "Server & Network",
    description: "Explore networking",
    image: "/imges/1760504020-server.jpg",
    href: "/products",
  },
  {
    name: "UPS & Power Backup",
    description: "Explore backup power",
    image: "/imges/1761549482-Icon_2.jpg",
    href: "/products",
  },
];

export default function FeaturedCategories() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const resetTimeoutRef = useRef<number | null>(null);

  const moveCategoryCarousel = useCallback((direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const firstGroup = carousel?.querySelector<HTMLElement>(
      ".ut-featured-group",
    );
    const firstCard = firstGroup?.querySelector<HTMLElement>(
      ".ut-featured-card",
    );

    if (!carousel || !firstGroup || !firstCard) {
      return;
    }

    const gap = Number.parseFloat(window.getComputedStyle(firstGroup).columnGap);
    const step = firstCard.getBoundingClientRect().width + (Number.isNaN(gap) ? 0 : gap);
    const groupWidth = firstGroup.getBoundingClientRect().width;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

    if (resetTimeoutRef.current !== null) {
      window.clearTimeout(resetTimeoutRef.current);
      resetTimeoutRef.current = null;
    }

    if (direction > 0 && carousel.scrollLeft + step >= groupWidth - 1) {
      carousel.scrollTo({
        left: groupWidth,
        behavior: behavior === "smooth" ? "smooth" : "instant",
      });
      resetTimeoutRef.current = window.setTimeout(() => {
        carousel.scrollTo({ left: 0, behavior: "instant" });
        resetTimeoutRef.current = null;
      }, 700);
      return;
    }

    if (direction < 0 && carousel.scrollLeft <= 2) {
      carousel.scrollTo({ left: groupWidth, behavior: "instant" });
      window.requestAnimationFrame(() => {
        carousel.scrollTo({ left: groupWidth - step, behavior });
      });
      return;
    }

    carousel.scrollBy({ left: direction * step, behavior });
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const carousel = carouselRef.current;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const canHover = window.matchMedia("(hover: hover)").matches;

      if (
        !carousel ||
        reducedMotion ||
        (canHover && carousel.matches(":hover")) ||
        carousel.contains(document.activeElement)
      ) {
        return;
      }

      moveCategoryCarousel(1);
    }, 3200);

    return () => {
      window.clearInterval(interval);
      if (resetTimeoutRef.current !== null) {
        window.clearTimeout(resetTimeoutRef.current);
      }
    };
  }, [moveCategoryCarousel]);

  const renderCategoryCards = (isDuplicate = false) =>
    categories.map((category) => (
      <Link
        aria-label={`Browse ${category.name} products`}
        className="ut-featured-card"
        href={category.href}
        key={`${isDuplicate ? "duplicate-" : ""}${category.name}`}
        tabIndex={isDuplicate ? -1 : undefined}
      >
        <div className="ut-featured-visual">
          <div className="ut-featured-image">
            <Image
              src={category.image}
              alt=""
              fill
              sizes="(max-width: 600px) 118px, (max-width: 1100px) 144px, 164px"
            />
          </div>
          {category.badge && (
            <span className="ut-featured-badge">{category.badge}</span>
          )}
        </div>
        <div className="ut-featured-info">
          <strong>{category.name}</strong>
          <small>{category.description}</small>
        </div>
      </Link>
    ));

  return (
    <section
      className="ut-featured"
      aria-labelledby="ut-featured-title"
    >
      <div className="ut-featured-heading">
        <div>
          <span className="ut-featured-eyebrow">Browse by interest</span>
          <h2 id="ut-featured-title">Featured categories</h2>
          <p>Find the right tech for the way you live and work.</p>
        </div>
        <div className="ut-featured-actions">
          <div className="ut-featured-controls">
            <button
              aria-label="Previous featured category"
              className="ut-featured-toggle"
              onClick={() => moveCategoryCarousel(-1)}
              type="button"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              aria-label="Next featured category"
              className="ut-featured-toggle"
              onClick={() => moveCategoryCarousel(1)}
              type="button"
            >
              <ArrowRight size={16} />
            </button>
          </div>
          <Link className="ut-featured-all" href="/products">
            All products
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      <div
        aria-label="Featured categories carousel"
        className="ut-featured-carousel"
        ref={carouselRef}
        role="region"
      >
        <div className="ut-featured-track">
          <div className="ut-featured-group">{renderCategoryCards()}</div>
          <div aria-hidden="true" className="ut-featured-group">
            {renderCategoryCards(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
