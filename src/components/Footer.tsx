import Image from "next/image";
import Link from "next/link";

const categories = [
  "Gadget & Entertainment",
  "Personal Computer",
  "PC Component",
  "Office Equipment",
];

function categoryHref(name: string) {
  return `/category/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export default function Footer() {
  return (
    <footer className="ut-footer">
      <div className="ut-footer-main">
        <div className="ut-footer-brand">
          <Link className="ut-footer-logo" href="/" aria-label="Utshop home">
            <Image
              src="/imges/icon-512x512.png"
              alt=""
              aria-hidden="true"
              width={34}
              height={34}
            />
            <Image
              src="/imges/name.png"
              alt="Utshop"
              width={126}
              height={43}
            />
          </Link>
          <p>
            Gadgets, computers, and everyday tech to help you work, create, and
            stay connected.
          </p>
        </div>

        <nav className="ut-footer-column" aria-labelledby="ut-footer-explore">
          <h2 id="ut-footer-explore">Explore</h2>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/products">Shop products</Link></li>
            <li><Link href="/offers">Offers</Link></li>
            <li><Link href="/about">About us</Link></li>
          </ul>
        </nav>

        <nav className="ut-footer-column" aria-labelledby="ut-footer-categories">
          <h2 id="ut-footer-categories">Categories</h2>
          <ul>
            {categories.map((category) => (
              <li key={category}>
                <Link href={categoryHref(category)}>{category}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="ut-footer-column" aria-labelledby="ut-footer-help">
          <h2 id="ut-footer-help">Customer care</h2>
          <ul>
            <li><Link href="/track-order">Track order</Link></li>
            <li><Link href="/contact">Contact us</Link></li>
            <li><Link href="/account">My account</Link></li>
            <li><Link href="/wishlist">Wishlist</Link></li>
          </ul>
        </nav>
      </div>

      <div className="ut-footer-bottom">
        <span>© Utshop. All rights reserved.</span>
        <span>Find tech for every day.</span>
      </div>
    </footer>
  );
}
