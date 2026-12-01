import type { Metadata } from "next";
import {
  ArrowRight,
  Cpu,
  Laptop,
  Smartphone,
  Wifi,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Utshop",
  description:
    "Explore the everyday technology, gadgets, and smart-home products available at Utshop.",
};

const categories = [
  {
    icon: Smartphone,
    name: "Gadgets & entertainment",
    detail: "Devices for work, play, and everyday moments.",
    slug: "gadget-and-entertainment",
  },
  {
    icon: Laptop,
    name: "Personal computers",
    detail: "Explore computer essentials and accessories.",
    slug: "personal-computer",
  },
  {
    icon: Cpu,
    name: "PC components",
    detail: "Parts and upgrades for your setup.",
    slug: "pc-component",
  },
  {
    icon: Wifi,
    name: "Smart home & office",
    detail: "Technology for connected spaces and work.",
    slug: "smart-home-and-office-solution",
  },
];

export default function AboutPage() {
  return (
    <main className="ut-about-page">
      <h1 className="sr-only">About Utshop</h1>
      <section
        aria-label="Explore Utshop categories"
        className="ut-about-categories"
      >
        <div className="ut-about-category-grid">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                className="ut-about-category-card"
                href={`/products?category=${category.slug}`}
                key={category.slug}
              >
                <span className="ut-about-category-icon">
                  <Icon aria-hidden="true" size={19} />
                </span>
                <span className="ut-about-category-copy">
                  <strong>{category.name}</strong>
                  <span>{category.detail}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="ut-about-category-arrow"
                  size={15}
                />
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="ut-about-cta" className="ut-about-cta">
        <div>
          <span>Ready when you are</span>
          <h2 id="ut-about-cta">Find something useful for your everyday.</h2>
        </div>
        <Link href="/products">
          Start exploring
          <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </section>
    </main>
  );
}
