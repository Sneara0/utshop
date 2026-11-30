import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CategoryProductGroup } from "@/data/categoryProductGroups";

export default function CategoryBanner({
  category,
  className = "",
  showCta = false,
}: {
  category: CategoryProductGroup;
  className?: string;
  showCta?: boolean;
}) {
  return (
    <Link
      aria-label={`Browse ${category.name} products`}
      className={`ut-category-showcase-banner${category.imageContainsTitle ? " ut-category-showcase-banner-title-image" : ""}${className ? ` ${className}` : ""}`}
      href={`/products?category=${category.slug}`}
      style={{ position: "relative" }}
    >
      {!category.imageContainsTitle && (
        <Image
          alt=""
          fill
          sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 600px"
          src={category.banner}
        />
      )}
      <span className="ut-category-showcase-banner-title">
        {category.name}
      </span>
      {showCta && (
        <span className="ut-category-results-banner-cta">
          Shop collection
          <ArrowRight aria-hidden="true" size={16} />
        </span>
      )}
    </Link>
  );
}
