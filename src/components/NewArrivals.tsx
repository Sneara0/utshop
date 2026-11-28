import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Headphones,
  Laptop,
  Smartphone,
} from "lucide-react";

const arrivals = [
  {
    name: "Smart watches",
    category: "Wearable tech",
    icon: Smartphone,
    href: "/category/gadget-entertainment/smartwatches",
    tone: "wearable",
  },
  {
    name: "Wireless earbuds",
    category: "Audio",
    icon: Headphones,
    href: "/category/gadget-entertainment/headphones-earbuds",
    tone: "audio",
  },
  {
    name: "Slim laptops",
    category: "Personal computers",
    icon: Laptop,
    href: "/category/personal-computer/laptops",
    tone: "laptop",
  },
  {
    name: "Processors",
    category: "PC components",
    icon: Cpu,
    href: "/category/pc-component/processors",
    tone: "processor",
  },
];

export default function NewArrivals() {
  return (
    <section className="ut-popular ut-arrivals" aria-labelledby="ut-arrivals-title">
      <div className="ut-popular-heading">
        <div>
          <span className="ut-popular-eyebrow">Just added to the collection</span>
          <h2 id="ut-arrivals-title">New arrivals</h2>
          <p>Take a look at the latest additions to our tech range.</p>
        </div>
        <Link className="ut-popular-view-all" href="/products">
          Shop latest
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="ut-popular-grid">
        {arrivals.map(({ name, category, icon: Icon, href, tone }) => (
          <Link className="ut-product-card ut-arrival-card" href={href} key={name}>
            <div className={`ut-product-art ut-arrival-art-${tone}`}>
              <span className="ut-arrival-badge">New</span>
              <span className="ut-product-art-orb" />
              <Icon size={82} strokeWidth={1.2} />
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
