import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const brands = [
  {
    name: "Inbertec",
    logo: "/brands/inbertec.svg",
  },
  {
    name: "EMEET",
    logo: "/brands/emeet.svg",
  },
  {
    name: "Orvibo",
    logo: "/brands/orvibo.svg",
  },
  {
    name: "UTIM",
    logo: "/brands/utim.svg",
  },
  {
    name: "Babson",
    logo: "/brands/babson.svg",
  },
];

export default function AuthorizedBrands() {
  const renderBrands = (duplicate = false) =>
    brands.map((brand) => (
      <Link
        aria-label={`Browse ${brand.name} products`}
        className="ut-authorized-brand"
        href={`/products?brand=${brand.name.toLowerCase()}`}
        key={`${duplicate ? "duplicate-" : ""}${brand.name}`}
        tabIndex={duplicate ? -1 : undefined}
      >
        <div className="ut-authorized-brand-logo">
          <Image
            src={brand.logo}
            alt={`${brand.name} logo`}
            fill
            sizes="(max-width: 600px) 148px, (max-width: 900px) 180px, 210px"
          />
        </div>
        <span className="ut-authorized-brand-name">{brand.name}</span>
      </Link>
    ));

  return (
    <section
      className="ut-popular ut-authorized-brands"
      aria-labelledby="ut-authorized-brands-title"
    >
      <div className="ut-popular-heading">
        <div>
          <span className="ut-popular-eyebrow">Authorized partners</span>
          <h2 id="ut-authorized-brands-title">Trusted brands</h2>
          <p>Shop original products from the brands we proudly support.</p>
        </div>
        <Link className="ut-popular-view-all" href="/products">
          View all products
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <div
        className="ut-authorized-brands-carousel"
        role="region"
        aria-label="Authorized brands carousel"
      >
        <div className="ut-authorized-brands-track">
          <div className="ut-authorized-brands-group">{renderBrands()}</div>
          <div
            aria-hidden="true"
            className="ut-authorized-brands-group"
          >
            {renderBrands(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
