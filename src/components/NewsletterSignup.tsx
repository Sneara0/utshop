"use client";

import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";

type NewsletterMode = "subscribe" | "unsubscribe";

export default function NewsletterSignup() {
  const [mode, setMode] = useState<NewsletterMode>("subscribe");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Newsletter preferences are not connected yet. Your email was not saved.");
  }

  function changeMode(nextMode: NewsletterMode) {
    setMode(nextMode);
    setMessage("");
  }

  return (
    <div className="ut-footer-newsletter">
      <div className="ut-footer-newsletter-switch" role="group" aria-label="Newsletter action">
        <button
          type="button"
          className={mode === "subscribe" ? "ut-footer-newsletter-active" : ""}
          aria-pressed={mode === "subscribe"}
          onClick={() => changeMode("subscribe")}
        >
          Subscribe
        </button>
        <button
          type="button"
          className={mode === "unsubscribe" ? "ut-footer-newsletter-active" : ""}
          aria-pressed={mode === "unsubscribe"}
          onClick={() => changeMode("unsubscribe")}
        >
          Unsubscribe
        </button>
      </div>

      <form className="ut-footer-newsletter-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="ut-footer-email">Email address</label>
        <input
          id="ut-footer-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Your email address"
          required
        />
        <button type="submit">
          <span>{mode === "subscribe" ? "Subscribe" : "Unsubscribe"}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>

      {message && <p className="ut-footer-newsletter-message" role="status">{message}</p>}
    </div>
  );
}
