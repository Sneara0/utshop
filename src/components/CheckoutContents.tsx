"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Banknote,
  Check,
  ChevronDown,
  CreditCard,
  ShieldCheck,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/CartProvider";
import { getProductBySlug } from "@/data/products";

const districts = [
  "Dhaka",
  "Chattogram",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
];

const formatBdt = (amount: number) =>
  new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(amount);

export default function CheckoutContents() {
  const { items, clearCart } = useCart();
  const [payment, setPayment] = useState("cod");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState("");
  const [shipToDifferentAddress, setShipToDifferentAddress] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [district, setDistrict] = useState("");

  const checkoutItems = items.flatMap((item) => {
    const product = getProductBySlug(item.slug);
    return product ? [{ ...item, product }] : [];
  });
  const subtotal = checkoutItems.reduce(
    (total, item) => total + item.product.priceBdt * item.quantity,
    0,
  );
  const deliveryFee = district ? (district === "Dhaka" ? 150 : 180) : 0;
  const total = subtotal + deliveryFee;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const firstName = String(form.get("firstName") ?? "").trim();
    const lastName = String(form.get("lastName") ?? "").trim();
    const selectedDistrict = String(form.get("district") ?? "");
    const name = `${firstName} ${lastName}`.trim();
    const confirmationNumber = `UT${Date.now().toString().slice(-8)}`;
    const orderDeliveryFee = selectedDistrict === "Dhaka" ? 150 : 180;
    const order = {
      orderNumber: confirmationNumber,
      customerName: name,
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      paymentSenderNumber: String(form.get("paymentSenderNumber") ?? ""),
      paymentTransactionId: String(form.get("paymentTransactionId") ?? ""),
      country: String(form.get("country") ?? "Bangladesh"),
      district: String(form.get("district") ?? ""),
      city: String(form.get("city") ?? ""),
      address: String(form.get("address") ?? ""),
      postalCode: String(form.get("postalCode") ?? ""),
      notes: String(form.get("notes") ?? ""),
      shipToDifferentAddress,
      payment,
      items: checkoutItems.map(({ product, quantity }) => ({
        slug: product.slug,
        name: product.name,
        quantity,
        priceBdt: product.priceBdt,
      })),
      subtotal,
      deliveryFee: orderDeliveryFee,
      total: subtotal + orderDeliveryFee,
      createdAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem("utshop-last-order", JSON.stringify(order));
    } catch (error) {
      console.error("Unable to save the order confirmation locally.", error);
    }

    setSubmittedName(name);
    setOrderNumber(confirmationNumber);
    clearCart();
  }

  if (orderNumber) {
    return (
      <main className="ut-checkout-page">
        <section className="ut-checkout-success" role="status">
          <span className="ut-checkout-success-icon">
            <Check size={32} aria-hidden="true" />
          </span>
          <span className="ut-checkout-success-eyebrow">ORDER CONFIRMED</span>
          <h1>Thank you{submittedName ? `, ${submittedName}` : ""}!</h1>
          <p>Your order <strong>{orderNumber}</strong> has been placed.</p>
          <div className="ut-checkout-success-actions">
            <Link href="/products">Continue shopping</Link>
            <Link href="/track-order">Track order</Link>
          </div>
        </section>
      </main>
    );
  }

  if (checkoutItems.length === 0) {
    return (
      <main className="ut-checkout-page">
        <section className="ut-checkout-empty">
          <h1>No items to check out</h1>
          <p>Add products to your cart before continuing to checkout.</p>
          <Link href="/cart">Return to cart</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="ut-checkout-page">
      <div className="ut-checkout-accent" aria-hidden="true" />
      <div className="ut-checkout-layout">
        <form id="ut-checkout-form" className="ut-checkout-form" onSubmit={handleSubmit}>
          <section className="ut-billing-details" aria-labelledby="ut-billing-title">
            <h1 id="ut-billing-title">BILLING DETAILS</h1>

            <div className="ut-billing-name-row">
              <label>
                <span>First name <b>*</b></span>
                <input name="firstName" autoComplete="given-name" placeholder="Enter your first name" required />
              </label>
              <label>
                <span>Last name <b>*</b></span>
                <input name="lastName" autoComplete="family-name" placeholder="Enter your last name" required />
              </label>
            </div>

            <label>
              <span>Email address (optional)</span>
              <input name="email" type="email" autoComplete="email" />
            </label>

            <label>
              <span>Phone <b>*</b></span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="Enter your phone number" required />
            </label>

            <label className="ut-checkout-select">
              <span>Country / Region <b>*</b></span>
              <select name="country" defaultValue="Bangladesh" required>
                <option>Bangladesh</option>
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </label>

            <label className="ut-checkout-select">
              <span>District <b>*</b></span>
              <select
                name="district"
                value={district}
                onChange={(event) => setDistrict(event.target.value)}
                required
              >
                <option value="" disabled>Choose your district...</option>
                {districts.map((districtOption) => (
                  <option key={districtOption} value={districtOption}>{districtOption}</option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </label>

            <label>
              <span>Town / City <b>*</b></span>
              <input name="city" autoComplete="address-level2" placeholder="Enter your city" required />
            </label>

            <label>
              <span>Street address <b>*</b></span>
              <input name="address" autoComplete="street-address" placeholder="House number and street name" required />
            </label>

            <label>
              <span>Postcode / ZIP (optional)</span>
              <input name="postalCode" autoComplete="postal-code" inputMode="numeric" placeholder="" />
            </label>

            <label className="ut-checkout-check-row">
              <input
                type="checkbox"
                checked={shipToDifferentAddress}
                onChange={(event) => setShipToDifferentAddress(event.target.checked)}
              />
              <span>SHIP TO A DIFFERENT ADDRESS?</span>
            </label>

            {shipToDifferentAddress && (
              <label className="ut-checkout-different-address">
                <span>Different delivery address <b>*</b></span>
                <input name="differentAddress" placeholder="Enter the full delivery address" required />
              </label>
            )}

            <label className="ut-checkout-order-notes">
              <span>Order notes (optional)</span>
              <textarea name="notes" placeholder="Notes about your order, e.g. special notes for delivery." />
            </label>
          </section>

          <button
            className="ut-checkout-mobile-place-order"
            type="submit"
            disabled={!acceptedTerms || !district}
          >
            Place order · ৳{formatBdt(total)}
          </button>
        </form>

        <aside className="ut-checkout-summary" aria-label="Order summary">
          <h2>YOUR ORDER</h2>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {checkoutItems.map(({ product, quantity }) => (
                <tr key={product.slug}>
                  <td>
                    <span>{product.name}</span>
                    <small>× {quantity}</small>
                  </td>
                  <td>৳{formatBdt(product.priceBdt * quantity)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th>Subtotal</th>
                <td>৳{formatBdt(subtotal)}</td>
              </tr>
              <tr>
                <th>Shipping</th>
                <td>৳{formatBdt(deliveryFee)}</td>
              </tr>
              <tr className="ut-checkout-summary-total">
                <th>Total</th>
                <td>৳{formatBdt(total)}</td>
              </tr>
            </tfoot>
          </table>

          <div className="ut-checkout-payment">
            <h3>Payment Method</h3>
            <div className="ut-checkout-payment-options">
              <label className={payment === "cod" ? "ut-checkout-payment-active" : ""}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  aria-label="Cash on delivery"
                  checked={payment === "cod"}
                  onChange={(event) => setPayment(event.target.value)}
                />
                <span className="ut-payment-icon ut-payment-icon-cod" aria-hidden="true">
                  <Banknote size={21} strokeWidth={1.9} />
                </span>
              </label>
              <label className={payment === "bkash" ? "ut-checkout-payment-active" : ""}>
                <input
                  type="radio"
                  name="payment"
                  value="bkash"
                  aria-label="bKash"
                  checked={payment === "bkash"}
                  onChange={(event) => setPayment(event.target.value)}
                />
                <span className="ut-payment-icon ut-payment-icon-bkash" aria-hidden="true">
                  <Image src="/bkash-logo.png" alt="" width={42} height={42} />
                </span>
              </label>
              <label className={payment === "nagad" ? "ut-checkout-payment-active" : ""}>
                <input
                  type="radio"
                  name="payment"
                  value="nagad"
                  aria-label="Nagad"
                  checked={payment === "nagad"}
                  onChange={(event) => setPayment(event.target.value)}
                />
                <span className="ut-payment-icon ut-payment-icon-nagad" aria-hidden="true">
                  <Image src="/nagad-logo.png" alt="" width={42} height={42} />
                </span>
              </label>
              <label className={payment === "card" ? "ut-checkout-payment-active" : ""}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  aria-label="Credit or debit card"
                  checked={payment === "card"}
                  onChange={(event) => setPayment(event.target.value)}
                />
                <span className="ut-payment-icon ut-payment-icon-card" aria-hidden="true">
                  <CreditCard size={21} strokeWidth={1.9} />
                </span>
              </label>
            </div>
            {(payment === "bkash" || payment === "nagad") && (
              <div className={`ut-checkout-mobile-payment ut-checkout-mobile-payment-${payment}`}>
                <div className="ut-checkout-mobile-payment-heading">
                  <span className="ut-payment-icon" aria-hidden="true">
                    <Image
                      src={payment === "bkash" ? "/bkash-logo.png" : "/nagad-logo.png"}
                      alt=""
                      width={44}
                      height={44}
                    />
                  </span>
                  <div>
                    <strong>{payment === "bkash" ? "Pay with bKash" : "Pay with Nagad"}</strong>
                    <p>
                      {!district
                        ? "Choose your district to see the final amount before paying."
                        : `Complete ৳${formatBdt(total)} payment to the store's official ${payment === "bkash" ? "bKash" : "Nagad"} account, then enter the details below.`}
                    </p>
                  </div>
                </div>
                <label>
                  <span>Your {payment === "bkash" ? "bKash" : "Nagad"} number</span>
                  <input
                    form="ut-checkout-form"
                    name="paymentSenderNumber"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="01XXXXXXXXX"
                    required
                  />
                </label>
                <label>
                  <span>Transaction ID (TrxID)</span>
                  <input
                    form="ut-checkout-form"
                    name="paymentTransactionId"
                    autoComplete="off"
                    placeholder="Enter your payment TrxID"
                    required
                  />
                </label>
                <small className="ut-checkout-mobile-payment-note">
                  You can find the TrxID in your successful payment confirmation.
                </small>
              </div>
            )}
            {payment === "card" && (
              <div className="ut-checkout-card-payment">
                <div className="ut-checkout-card-payment-heading">
                  <span className="ut-payment-icon ut-payment-icon-card" aria-hidden="true">
                    <CreditCard size={22} />
                  </span>
                  <div>
                    <strong>Card details</strong>
                    <p>Enter your card information to continue.</p>
                  </div>
                </div>
                <label>
                  <span>Name on card</span>
                  <input
                    form="ut-checkout-form"
                    name="cardholderName"
                    autoComplete="cc-name"
                    placeholder="Name as shown on card"
                    required
                  />
                </label>
                <label>
                  <span>Card number</span>
                  <input
                    form="ut-checkout-form"
                    name="cardNumber"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="1234 5678 9012 3456"
                    maxLength={23}
                    pattern="[0-9 ]{13,23}"
                    title="Enter your card number using digits."
                    required
                  />
                </label>
                <div className="ut-checkout-card-payment-row">
                  <label>
                    <span>Expiry date</span>
                    <input
                      form="ut-checkout-form"
                      name="cardExpiry"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      placeholder="MM/YY"
                      maxLength={5}
                      pattern="(0[1-9]|1[0-2])\/[0-9]{2}"
                      title="Enter the expiry date in MM/YY format."
                      required
                    />
                  </label>
                  <label>
                    <span>Security code</span>
                    <input
                      form="ut-checkout-form"
                      name="cardSecurityCode"
                      type="password"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      placeholder="CVV"
                      maxLength={4}
                      pattern="[0-9]{3,4}"
                      title="Enter the 3 or 4 digit security code."
                      required
                    />
                  </label>
                </div>
                <p className="ut-checkout-card-payment-notice">
                  Card payments are not connected yet. Do not enter real card details.
                </p>
              </div>
            )}
          </div>

          <p className="ut-checkout-privacy">
            Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our <a href="/privacy">privacy policy</a>.
          </p>

          <label className="ut-checkout-terms">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              required
            />
            <span>I have read and agree to the website&apos;s <a href="/terms">terms and conditions</a> <b>*</b></span>
          </label>

          <button
            className="ut-checkout-place-order"
            type="button"
            disabled={!acceptedTerms || !district}
            onClick={() => {
              const form = document.querySelector<HTMLFormElement>("#ut-checkout-form");
              form?.requestSubmit();
            }}
          >
            Place Order
          </button>

          <p className="ut-checkout-security">
            <ShieldCheck size={15} aria-hidden="true" />
            Secure checkout
          </p>
        </aside>
      </div>
    </main>
  );
}
