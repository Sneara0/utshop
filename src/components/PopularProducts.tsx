import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Headphones,
  Laptop,
  Smartphone,
} from "lucide-react";

const products = [
  {
    name: "Smartphones",
    category: "Gadget & Entertainment",
    icon: Smartphone,
    href: "/category/gadget-entertainment",
    tone: "phone",
  },
  {
    name: "Wireless audio",
    category: "Headphones & earbuds",
    icon: Headphones,
    href: "/category/gadget-entertainment/headphones-earbuds",
    tone: "audio",
  },
  {
    name: "Laptops",
    category: "Personal computer",
    icon: Laptop,
    href: "/category/personal-computer/laptops",
    tone: "laptop",
  },
  {
    name: "PC components",
    category: "Build your setup",
    icon: Cpu,
    href: "/category/pc-component",
    tone: "components",
  },
];

export default function PopularProducts() {
  return (
    <section className="ut-popular" aria-labelledby="ut-popular-title">
      <div className="ut-popular-heading">
        <div>
          <span className="ut-popular-eyebrow">Explore the collection</span>
          <h2 id="ut-popular-title">Popular products</h2>
          <p>Find everyday favorites across our tech collections.</p>
        </div>
        <Link className="ut-popular-view-all" href="/products">
          View all products
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="ut-popular-grid">
        {products.map(({ name, category, icon: Icon, href, tone }) => (
          <Link className="ut-product-card" href={href} key={name}>
            <div className={`ut-product-art ut-product-art-${tone}`}>
              <span className="ut-product-art-orb" />
              <span className="ut-product-art-label">{category}</span>
              <Icon size={88} strokeWidth={1.15} />
              <span className="ut-product-art-spark"><span /></span>
            </div>
            <div className="ut-product-info">
              <div>
                <span>{category}</span>
                <h3>{name}</h3>
              </div>
              <span className="ut-product-arrow" aria-hidden="true">
                <ArrowRight size={17} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
