"use client";

import { type KeyboardEvent, useRef, useState } from "react";

const TABS = [
  { id: "specifications", label: "Specifications" },
  { id: "description", label: "Description" },
  { id: "reviews", label: "Reviews (0)" },
] as const;

type ProductInformationProps = {
  product: {
    slug: string;
    name: string;
    brand: string;
    category: string;
    specifications: Array<{ label: string; value: string }>;
    specificationSourceUrl?: string;
    description: string;
    features: string[];
  };
};

export default function ProductInformationTabs({
  product,
}: ProductInformationProps) {
  const [activeTab, setActiveTab] =
    useState<(typeof TABS)[number]["id"]>("specifications");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabId = (id: string) => `product-${product.slug}-${id}`;

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      const nextTab = TABS[nextIndex];
      setActiveTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section
      aria-label="Product information"
      className="ut-product-information"
      id="ut-product-information"
    >
      <div
        aria-label="Product information"
        className="ut-product-info-tabs"
        role="tablist"
      >
        {TABS.map((tab, index) => (
          <button
            aria-controls={tabId("panel")}
            aria-selected={activeTab === tab.id}
            className={
              activeTab === tab.id ? "ut-product-info-tab-active" : ""
            }
            id={tabId(tab.id)}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            role="tab"
            tabIndex={activeTab === tab.id ? 0 : -1}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        aria-labelledby={tabId(activeTab)}
        className="ut-product-info-panel"
        id={tabId("panel")}
        role="tabpanel"
        tabIndex={0}
      >
        {activeTab === "specifications" && (
          <>
            <h2>Specifications</h2>
            <div className="ut-product-specifications-wrap">
              <table className="ut-product-specifications">
                <tbody>
                  <tr>
                    <th scope="row">Product / model</th>
                    <td>{product.name}</td>
                  </tr>
                  <tr>
                    <th scope="row">Brand</th>
                    <td>
                      {product.brand === "Other"
                        ? "Not specified"
                        : product.brand}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Category</th>
                    <td>{product.category}</td>
                  </tr>
                  {product.specifications.map((specification) => (
                    <tr key={specification.label}>
                      <th scope="row">{specification.label}</th>
                      <td>{specification.value}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">Product listing highlights</th>
                    <td>
                      <ul className="ut-product-specification-features">
                        {product.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {product.specificationSourceUrl ? (
              <a
                className="ut-product-specification-source"
                href={product.specificationSourceUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                View manufacturer specifications
              </a>
            ) : (
              <p className="ut-product-info-note">
                Model-specific technical specifications are not available for
                this listing yet. Unverified values have been left out.
              </p>
            )}
          </>
        )}
        {activeTab === "description" && (
          <>
            <h2>Description</h2>
            <p className="ut-product-info-description">
              {product.description}
            </p>
          </>
        )}
        {activeTab === "reviews" && (
          <>
            <h2>Customer reviews</h2>
            <p className="ut-product-reviews-empty">
              No customer reviews are available yet.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
