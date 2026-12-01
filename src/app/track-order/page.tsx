import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  MapPin,
  PackageCheck,
  PackageOpen,
  ShieldCheck,
  Truck,
} from "lucide-react";
import TrackOrderLookup from "@/components/TrackOrderLookup";

export const metadata: Metadata = {
  title: "Track your order | Utshop",
  description: "Check your Utshop order details and delivery updates.",
};

export default function TrackOrderPage() {
  return (
    <main className="ut-track-order-page">
      <nav aria-label="Breadcrumb" className="ut-track-order-breadcrumb">
        <Link href="/">Home</Link>
        <ChevronRight aria-hidden="true" size={14} />
        <span aria-current="page">Track order</span>
      </nav>

      <section
        aria-labelledby="ut-track-order-title"
        className="ut-track-order-hero"
      >
        <div className="ut-track-order-hero-copy">
          <span className="ut-track-order-eyebrow">
            <PackageCheck aria-hidden="true" size={16} />
            ORDER UPDATES
          </span>
          <h1 id="ut-track-order-title">
            Track your order,
            <span> all the way home.</span>
          </h1>
          <p>
            Find your order details and get clear next steps for your delivery.
          </p>
          <div className="ut-track-order-promises">
            <span>
              <ShieldCheck aria-hidden="true" size={16} />
              Your details stay private
            </span>
            <span>
              <Clock3 aria-hidden="true" size={16} />
              Clear delivery guidance
            </span>
          </div>
        </div>

        <div aria-hidden="true" className="ut-track-order-visual">
          <div className="ut-track-order-visual-top">
            <span className="ut-track-order-visual-icon">
              <PackageCheck size={25} />
            </span>
            <span className="ut-track-order-visual-caption">
              <small>YOUR DELIVERY JOURNEY</small>
              <strong>From checkout to doorstep</strong>
            </span>
          </div>
          <div className="ut-track-order-journey">
            <span className="ut-track-order-journey-line" />
            <span className="ut-track-order-journey-stop ut-track-order-journey-stop-first">
              <PackageOpen size={17} />
            </span>
            <span className="ut-track-order-journey-stop">
              <Truck size={17} />
            </span>
            <span className="ut-track-order-journey-stop">
              <MapPin size={17} />
            </span>
          </div>
          <div className="ut-track-order-journey-labels">
            <span>Prepared</span>
            <span>On the way</span>
            <span>Delivered</span>
          </div>
          <div className="ut-track-order-visual-note">
            <span className="ut-track-order-note-dot" />
            Every order has its own journey
          </div>
        </div>
      </section>

      <section
        aria-label="Order lookup and help"
        className="ut-track-order-lookup-layout"
      >
        <TrackOrderLookup />

        <aside className="ut-track-order-help">
          <span className="ut-track-order-help-icon">
            <CircleHelp aria-hidden="true" size={21} />
          </span>
          <span className="ut-track-order-help-eyebrow">NEED A HAND?</span>
          <h2>Have your order details ready</h2>
          <p>
            Your order number is in the confirmation email or SMS sent after
            checkout.
          </p>
          <ul>
            <li>
              <Check aria-hidden="true" size={15} />
              Enter the order number as shown
            </li>
            <li>
              <Check aria-hidden="true" size={15} />
              Use the phone or email from checkout
            </li>
          </ul>
        </aside>
      </section>

      <section
        aria-labelledby="ut-track-order-process-title"
        className="ut-track-order-process"
      >
        <div className="ut-track-order-process-heading">
          <span>THE DELIVERY JOURNEY</span>
          <h2 id="ut-track-order-process-title">What happens after checkout?</h2>
          <p>Three simple steps from your order to your doorstep.</p>
        </div>
        <div className="ut-track-order-process-grid">
          <article className="ut-track-order-process-card">
            <span className="ut-track-order-process-icon">
              <PackageCheck aria-hidden="true" size={21} />
            </span>
            <span className="ut-track-order-process-number">01</span>
            <h3>Order received</h3>
            <p>Your confirmation message includes the order number you need.</p>
          </article>
          <article className="ut-track-order-process-card">
            <span className="ut-track-order-process-icon">
              <PackageOpen aria-hidden="true" size={21} />
            </span>
            <span className="ut-track-order-process-number">02</span>
            <h3>Getting ready</h3>
            <p>Your items are prepared and packed before they head out.</p>
          </article>
          <article className="ut-track-order-process-card">
            <span className="ut-track-order-process-icon">
              <Truck aria-hidden="true" size={21} />
            </span>
            <span className="ut-track-order-process-number">03</span>
            <h3>On the way</h3>
            <p>Check your order message for the latest delivery information.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
