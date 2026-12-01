"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Heart,
  Laptop,
  Menu,
  PackageCheck,
  Printer,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Cpu,
  UserRound,
  Wifi,
  X,
} from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { useWishlist } from "@/components/WishlistProvider";

const categories = [
  {
    name: "Gadget & Entertainment",
    icon: Smartphone,
    subcategories: ["Smartphones", "Tablets", "Smartwatches", "Headphones & Earbuds", "Speakers", "Cameras", "Gaming Consoles", "Televisions"],
  },
  {
    name: "Personal Computer",
    icon: Laptop,
    subcategories: ["Laptops", "Desktop PCs", "All-in-One PCs", "Mini PCs", "Monitors", "Laptop Accessories"],
  },
  {
    name: "PC Component",
    icon: Cpu,
    subcategories: ["Processors", "Motherboards", "Graphics Cards", "RAM", "Storage", "Power Supplies", "PC Cases", "Cooling"],
  },
  {
    name: "Smart Home & Office Solution",
    icon: Wifi,
    subcategories: ["Smart Home Devices", "Smart Lighting", "Smart Plugs", "Video Conferencing", "Office Networking", "UPS & Power Backup"],
  },
  {
    name: "Office Equipment",
    icon: Printer,
    subcategories: ["Printers", "Scanners", "Projectors", "Photocopiers", "Shredders", "Office Accessories"],
  },
  {
    name: "Security System",
    icon: ShieldCheck,
    subcategories: ["CCTV Cameras", "IP Cameras", "DVR & NVR", "Access Control", "Alarm Systems", "Video Door Phones"],
  },
  {
    name: "Server & Network",
    icon: Bell,
    subcategories: ["Servers", "Routers", "Network Switches", "Access Points", "Firewalls", "Racks & Accessories"],
  },
];

export default function Navbar() {
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const wishlistCount = wishlistItems.length;
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="ut-navbar">
      <div className="ut-navbar-main">
        <Link className="ut-brand" href="/" aria-label="Utshop home">
          <Image
            src="/imges/icon-512x512.png"
            alt=""
            aria-hidden="true"
            width={36}
            height={36}
            priority
            className="ut-brand-icon"
          />
          <Image
            src="/imges/name.png"
            alt="Utshop"
            width={155}
            height={52}
            priority
            className="ut-brand-name"
          />
        </Link>

        <form className="ut-search" role="search" onSubmit={(event) => event.preventDefault()}>
          <input
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
          />
          <button type="submit" aria-label="Search">
            <Search size={20} strokeWidth={2} />
            <span>Search</span>
          </button>
        </form>

        <nav className="ut-actions" aria-label="User actions">
          <Link
            href="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} saved ${wishlistCount === 1 ? "item" : "items"}`}
            className="ut-wishlist ut-cart"
          >
            <Heart size={24} strokeWidth={1.8} />
            <span aria-hidden="true">
              {wishlistCount > 99 ? "99+" : wishlistCount}
            </span>
          </Link>
          <Link
            href="/cart"
            aria-label={`Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
            className="ut-cart"
          >
            <ShoppingCart size={24} strokeWidth={1.8} />
            <span>{itemCount > 99 ? "99+" : itemCount}</span>
          </Link>
          <Link href="/track-order" aria-label="Track order" className="ut-track">
            <PackageCheck size={23} strokeWidth={1.8} />
            <span>Track Order</span>
          </Link>
          <Link href="/account" className="ut-account">
            <UserRound size={23} strokeWidth={1.8} />
            <span><strong>Login</strong> <em>or</em> <strong>Registration</strong></span>
          </Link>
        </nav>

        <button
          type="button"
          className="ut-mobile-toggle"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <div className="ut-navbar-bottom">
        <div className="ut-category-wrap">
          <button
            type="button"
            className="ut-category-trigger"
            onClick={() => setCategoriesOpen((open) => !open)}
            aria-expanded={categoriesOpen}
          >
            <Menu size={21} />
            <span>All Categories</span>
            <ChevronDown size={18} className={categoriesOpen ? "ut-chevron-open" : ""} />
          </button>

          {categoriesOpen && (
            <div className="ut-category-menu">
              {categories.map(({ name, icon: Icon, subcategories }) => {
                const categorySlug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                const isOpen = openCategory === name;

                return (
                  <div className={`ut-category-item ${isOpen ? "ut-category-item-open" : ""}`} key={name}>
                    <div className="ut-category-row">
                      <Link href={`/category/${categorySlug}`}>
                        <Icon size={18} strokeWidth={1.8} />
                        <span>{name}</span>
                      </Link>
                      <button
                        type="button"
                        aria-label={`Show ${name} subcategories`}
                        aria-expanded={isOpen}
                        onClick={() => setOpenCategory(isOpen ? null : name)}
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                    <div className="ut-subcategory-menu" aria-label={`${name} subcategories`}>
                      <div className="ut-subcategory-links">
                        {subcategories.map((subcategory) => (
                          <Link
                            href={`/category/${categorySlug}/${subcategory.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                            key={subcategory}
                          >
                            <span>{subcategory}</span>
                            <ChevronRight size={14} />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
              
            </div>
          )}
        </div>

        <nav className={`ut-links ${mobileOpen ? "ut-links-open" : ""}`} aria-label="Main navigation">
          <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/products" onClick={() => setMobileOpen(false)}>Shop</Link>
          <Link href="/track-order" onClick={() => setMobileOpen(false)}>Track Order</Link>
          <Link href="/offers" onClick={() => setMobileOpen(false)}>Offers</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
          <div className="ut-mobile-utility-links">
            <Link href="/wishlist" onClick={() => setMobileOpen(false)}>
              <Heart aria-hidden="true" size={18} />
              Wishlist ({wishlistCount})
            </Link>
            <Link href="/cart" onClick={() => setMobileOpen(false)}>
              <ShoppingCart aria-hidden="true" size={18} />
              Cart ({itemCount})
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
