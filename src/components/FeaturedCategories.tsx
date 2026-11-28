import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Laptop,
  Printer,
  ShieldCheck,
  Smartphone,
  Wifi,
} from "lucide-react";

const categories = [
  {
    name: "Gadget & Entertainment",
    description: "Gadgets, audio & entertainment",
    icon: Smartphone,
  },
  {
    name: "Personal Computer",
    description: "Laptops, desktops & monitors",
    icon: Laptop,
  },
  {
    name: "PC Component",
    description: "Build or upgrade your setup",
    icon: Cpu,
  },
  {
    name: "Smart Home & Office Solution",
    description: "Connected home and workspace",
    icon: Wifi,
  },
  {
    name: "Office Equipment",
    description: "Printers and office essentials",
    icon: Printer,
  },
  {
    name: "Security System",
    description: "Cameras and access systems",
    icon: ShieldCheck,
  },
];

export default function FeaturedCategories() {
  return (
    <section className="ut-featured" aria-labelledby="ut-featured-title">
      <div className="ut-featured-heading">
        <div>
          <span className="ut-featured-eyebrow">Shop by department</span>
          <h2 id="ut-featured-title">Featured categories</h2>
          <p>Find the right tech for every part of your day.</p>
        </div>
        <Link className="ut-featured-all" href="/categories">
          All categories
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="ut-featured-grid">
        {categories.map(({ name, description, icon: Icon }) => (
          <Link
            className="ut-featured-card"
            href={`/category/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            key={name}
          >
            <span className="ut-featured-icon">
              <Icon size={24} strokeWidth={1.7} />
            </span>
            <span className="ut-featured-info">
              <strong>{name}</strong>
              <small>{description}</small>
            </span>
            <span className="ut-featured-arrow" aria-hidden="true">
              <ArrowRight size={17} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
