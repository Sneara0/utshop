"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Search } from "lucide-react";

export default function TrackOrderLookup() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      aria-labelledby="ut-track-order-form-title"
      className="ut-track-order-form-card"
    >
      <div className="ut-track-order-form-heading">
        <span className="ut-track-order-form-icon">
          <Search aria-hidden="true" size={20} />
        </span>
        <div>
          <h2 id="ut-track-order-form-title">Find your order</h2>
          <p>Enter the details used when you placed your order.</p>
        </div>
      </div>

      <form className="ut-track-order-form" onSubmit={handleSubmit}>
        <div className="ut-track-order-field">
          <label htmlFor="ut-track-order-number">Order number</label>
          <input
            autoComplete="off"
            id="ut-track-order-number"
            name="orderNumber"
            placeholder="Enter your order number"
            required
          />
        </div>
        <div className="ut-track-order-field">
          <label htmlFor="ut-track-order-contact">
            Phone or email at checkout
          </label>
          <input
            autoComplete="off"
            id="ut-track-order-contact"
            name="contact"
            placeholder="Enter your phone or email"
            required
          />
        </div>

        <button type="submit">
          Check order status
          <ArrowRight aria-hidden="true" size={17} />
        </button>
      </form>

      <p className="ut-track-order-form-note">
        Use the order number from your confirmation email or SMS.
      </p>

      {submitted && (
        <p className="ut-track-order-form-status" role="status">
          Live order lookup isn’t connected yet. Your details haven’t been sent
          or saved; please check your confirmation email or SMS for updates.
        </p>
      )}
    </section>
  );
}
