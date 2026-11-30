"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import ProductPrice from "@/components/ProductPrice";
import { getProductBySlug } from "@/data/products";

export default function CartContents() {
  const { items, itemCount, updateQuantity, removeItem } = useCart();
  const cartItems = items.flatMap((item) => {
    const product = getProductBySlug(item.slug);
    return product ? [{ ...item, product }] : [];
  });

  return (
    <main className="ut-shopping-cart-page">
      <header className="ut-shopping-cart-heading">
        <div>
          <span className="ut-popular-eyebrow">Your selections</span>
          <h1>Shopping cart</h1>
          <p>Review and update the products you have selected.</p>
        </div>
        {cartItems.length > 0 && (
          <span className="ut-shopping-cart-count">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
        )}
      </header>

      {cartItems.length === 0 ? (
        <section className="ut-shopping-cart-empty">
          <span className="ut-shopping-cart-empty-icon">
            <ShoppingBag size={30} aria-hidden="true" />
          </span>
          <h2>Your cart is empty</h2>
          <p>Explore the collection and add something you like.</p>
          <Link href="/products">Browse products</Link>
        </section>
      ) : (
        <section className="ut-shopping-cart-list" aria-label="Cart items">
          {cartItems.map(({ product, quantity }) => (
            <article className="ut-shopping-cart-item" key={product.slug}>
              <Link
                className="ut-shopping-cart-image"
                href={`/products/${product.slug}`}
                aria-label={`View ${product.name}`}
              >
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="96px"
                />
              </Link>
              <div className="ut-shopping-cart-product">
                <span>{product.category}</span>
                <h2>
                  <Link href={`/products/${product.slug}`}>{product.name}</Link>
                </h2>
                <p>{product.summary}</p>
                <ProductPrice
                  className="ut-shopping-cart-price"
                  product={product}
                />
              </div>
              <div className="ut-shopping-cart-controls">
                <div
                  className="ut-cart-quantity"
                  aria-label={`Quantity for ${product.name}`}
                >
                  <button
                    type="button"
                    aria-label={`Decrease ${product.name} quantity`}
                    disabled={quantity <= 1}
                    onClick={() =>
                      updateQuantity(product.slug, quantity - 1)
                    }
                  >
                    <Minus size={15} />
                  </button>
                  <span aria-live="polite">{quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${product.name} quantity`}
                    onClick={() =>
                      updateQuantity(product.slug, quantity + 1)
                    }
                  >
                    <Plus size={15} />
                  </button>
                </div>
                <button
                  className="ut-cart-remove"
                  type="button"
                  aria-label={`Remove ${product.name} from cart`}
                  onClick={() => removeItem(product.slug)}
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              </div>
            </article>
          ))}
          <Link className="ut-shopping-cart-continue" href="/products">
            Continue shopping
          </Link>
        </section>
      )}
    </main>
  );
}
