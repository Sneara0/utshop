import Image from "next/image";
import Link from "next/link";
import {
  BadgePercent,
  Heart,
  Home,
  Mail,
  PackageCheck,
  Phone,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";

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
          <p>Get the latest tech updates and special offers from Utshop.</p>
          <NewsletterSignup />
        </div>

        <nav className="ut-footer-column" aria-labelledby="ut-footer-quick-links">
          <h2 id="ut-footer-quick-links">Quick Links</h2>
          <ul>
            <li><Link href="/"><Home size={16} aria-hidden="true" />Home</Link></li>
            <li><Link href="/products"><ShoppingBag size={16} aria-hidden="true" />Shop products</Link></li>
            <li><Link href="/offers"><BadgePercent size={16} aria-hidden="true" />Offers</Link></li>
            <li><Link href="/about"><Heart size={16} aria-hidden="true" />About us</Link></li>
          </ul>
        </nav>

        <nav className="ut-footer-column" aria-labelledby="ut-footer-customer-service">
          <h2 id="ut-footer-customer-service">Customer Service</h2>
          <ul>
            <li><Link href="/account"><UserRound size={16} aria-hidden="true" />My account</Link></li>
            <li><Link href="/track-order"><PackageCheck size={16} aria-hidden="true" />Track order</Link></li>
            <li><Link href="/wishlist"><Heart size={16} aria-hidden="true" />Wishlist</Link></li>
            <li><a href="mailto:info@utechinfusion.com"><Mail size={16} aria-hidden="true" />Contact us</a></li>
          </ul>
        </nav>

        <address className="ut-footer-contact" aria-labelledby="ut-footer-contact-title">
          <h2 id="ut-footer-contact-title">Contact Info</h2>
          <ul>
            <li>
              <a href="mailto:info@utechinfusion.com">
                <Mail size={16} aria-hidden="true" />
                <span>info@utechinfusion.com</span>
              </a>
            </li>
            <li>
              <a href="tel:+8801329654996">
                <Phone size={16} aria-hidden="true" />
                <span>+880 1329 654996</span>
              </a>
            </li>
          </ul>
        </address>
      </div>

      <nav className="ut-footer-legal" aria-label="Footer links">
        <div>
          <Link href="/about">About us</Link>
          <Link href="/account">My account</Link>
          <Link href="/track-order">Track order</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/offers">Offers</Link>
        </div>
      </nav>

      <div className="ut-footer-bottom">
        <div className="ut-footer-bottom-brand">
          <Link className="ut-footer-logo" href="/" aria-label="Utshop home">
            <Image
              src="/imges/icon-512x512.png"
              alt=""
              aria-hidden="true"
              width={30}
              height={30}
            />
            <Image
              src="/imges/name.png"
              alt="Utshop"
              width={100}
              height={34}
            />
          </Link>
          <span>© Utshop. All rights reserved.</span>
        </div>
        <span className="ut-footer-tagline">Find tech for every day.</span>
      </div>
    </footer>
  );
}
