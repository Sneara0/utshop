import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BestSellingProductCard from "@/components/BestSellingProductCard";
import { getProductBySlug } from "@/data/products";

const bestSellingImagePath = (filename: string) =>
  `/Best%20Selling/${encodeURIComponent(filename)}`;

const bestSellingItems = [
  {
    slug: "ihomey-3-in-1-bladeless-tower-fan",
    image: bestSellingImagePath(
      "1748858457-IHomey_3_In_1_Cold_And_Hot_Bladeless_Electric_Tower_Fan_With_Air_Purifier_AM-046__1_.jpg",
    ),
    inStock: true,
  },
  {
    slug: "laptop-ram",
    image: bestSellingImagePath("1750657270-laptop_ram.jpg"),
    inStock: true,
  },
  {
    slug: "emeet-geniuscall-hs50",
    image: bestSellingImagePath("1761472044-EMEET_GeniusCall_HS50__1_.webp"),
    inStock: true,
  },
  {
    slug: "pultop-laptop-docking-station",
    image: bestSellingImagePath("1780727873-PULWTOP_Laptop_Docking_Station.jpg"),
    inStock: true,
  },
  {
    slug: "dell-emc-poweredge-t440-tower-server",
    image: bestSellingImagePath("Dell-EMC-PowerEdge-T440-Tower-Server.webp"),
    inStock: true,
  },
  {
    slug: "dg08-bone-conduction-headphones",
    image: bestSellingImagePath(
      "DG08-Bone-Conduction-Headphones-BT5.3-Wireless-Earphones-IPX6-with-Mic.webp",
    ),
    inStock: true,
  },
  {
    slug: "digital-display-mini-handheld-fan",
    image: bestSellingImagePath(
      "Digital-Display-USB-Rechargeable-High-Speed-Mini-Hand-Held-Foldable-Cooling-Fan-3.jpg",
    ),
    inStock: true,
  },
  {
    slug: "inbertec-noise-cancelling-usb-headset",
    image: bestSellingImagePath(
      "Inbertec-Standard-Noise-Cancelling-USB-3.5mm-Head-Phone-for-office-Home-Duo-C10DJU-3.webp",
    ),
    inStock: true,
  },
  {
    slug: "utim-pen-drive",
    image: bestSellingImagePath("utim-pendrive-1.png"),
    inStock: true,
  },
  {
    slug: "utim-desktop-ram",
    image: bestSellingImagePath("utim-resktop-ram.webp"),
    inStock: true,
  },
];

export default function BestSellingProducts() {
  return (
    <section
      className="ut-popular ut-best-selling"
      aria-labelledby="ut-best-selling-title"
    >
      <div className="ut-popular-heading">
        <div>
          <span className="ut-popular-eyebrow">Customer favorites</span>
          <h2 id="ut-best-selling-title">Best Selling Products</h2>
          <p>Explore some of our most popular tech picks.</p>
        </div>
        <Link className="ut-popular-view-all" href="/products">
          Shop all products
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="ut-popular-grid ut-best-selling-grid">
        {bestSellingItems.map(({ slug, image, inStock }) => {
          const product = getProductBySlug(slug);

          if (!product) {
            throw new Error(`Best-selling product "${slug}" is missing from the catalog.`);
          }

          return (
            <BestSellingProductCard
              key={product.slug}
              product={product}
              image={image}
              inStock={inStock}
            />
          );
        })}
      </div>
    </section>
  );
}
