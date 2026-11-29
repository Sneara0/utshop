"use client";

import Image from "next/image";
import Link from "next/link";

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
            sizes="(max-width: 600px) 112px, (max-width: 1100px) 150px, 180px"
          />
        </div>
        <span className="ut-authorized-brand-name">{brand.name}</span>
      </Link>
    ));

  return (
    <section
      className="ut-authorized-brands"
      aria-label="Authorized brands"
    >
      <div className="ut-authorized-brands-track" aria-label="Authorized brands carousel">
        <div className="ut-authorized-brands-group">
          {renderBrands()}
        </div>
        <div aria-hidden="true" className="ut-authorized-brands-group">
          {renderBrands(true)}
        </div>
      </div>
    </section>
  );
}
