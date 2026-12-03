"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Heart,
  LockKeyhole,
  Mail,
  PackageCheck,
  Phone,
  ShieldCheck,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { useState, type FormEvent } from "react";

type AccountMode = "login" | "register";

export default function AccountContents() {
  const [mode, setMode] = useState<AccountMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notice, setNotice] = useState("");

  function changeMode(nextMode: AccountMode) {
    setMode(nextMode);
    setNotice("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (
      mode === "register" &&
      formData.get("password") !== formData.get("confirmPassword")
    ) {
      setNotice("Your passwords do not match. Please check and try again.");
      return;
    }

    setNotice(
      "Account sign-in is not connected yet. Your details have not been sent or saved.",
    );
  }

  return (
    <main className="ut-auth-page">
      <section className="ut-auth-shell" aria-label="Utshop account access">
        <aside className="ut-auth-showcase">
          <div className="ut-auth-showcase-top">
            <Link href="/" className="ut-auth-logo" aria-label="Utshop home">
              <Image
                src="/imges/name.png"
                alt="Utshop"
                width={155}
                height={52}
                priority
              />
            </Link>
            <span className="ut-auth-trust">
              <ShieldCheck size={15} aria-hidden="true" />
              Shopping made simple
            </span>
          </div>

          <div className="ut-auth-showcase-copy">
            <span className="ut-auth-eyebrow">YOUR UT SHOP ACCOUNT</span>
            <h2>Everything you love, all in one place.</h2>
            <p>
              Sign in to keep track of your orders, save your favorites, and
              make checkout easier.
            </p>
          </div>

          <div className="ut-auth-benefits">
            <div>
              <span><PackageCheck size={18} aria-hidden="true" /></span>
              <p>Track your orders</p>
            </div>
            <div>
              <span><Heart size={18} aria-hidden="true" /></span>
              <p>Save your favorites</p>
            </div>
            <div>
              <span><ShoppingBag size={18} aria-hidden="true" /></span>
              <p>Faster checkout</p>
            </div>
          </div>

          <div className="ut-auth-showcase-decoration" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </aside>

        <section className="ut-auth-panel">
          <div className="ut-auth-panel-heading">
            <span className="ut-auth-panel-icon">
              <UserRound size={20} aria-hidden="true" />
            </span>
            <p>Welcome to Utshop</p>
            <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
            <span className="ut-auth-panel-description">
              {mode === "login"
                ? "Enter your details to sign in to your account."
                : "Fill in your details to get started with Utshop."}
            </span>
          </div>

          <div className="ut-auth-mode-switch" role="group" aria-label="Account access type">
            <button
              type="button"
              aria-pressed={mode === "login"}
              className={mode === "login" ? "ut-auth-mode-active" : ""}
              onClick={() => changeMode("login")}
            >
              Login
            </button>
            <button
              type="button"
              aria-pressed={mode === "register"}
              className={mode === "register" ? "ut-auth-mode-active" : ""}
              onClick={() => changeMode("register")}
            >
              Register
            </button>
          </div>

          <form className="ut-auth-form" onSubmit={handleSubmit}>
            {mode === "register" && (
              <>
                <label className="ut-auth-field">
                  <span>Full name</span>
                  <span className="ut-auth-input-wrap">
                    <UserRound size={18} aria-hidden="true" />
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      required
                    />
                  </span>
                </label>
                <label className="ut-auth-field">
                  <span>Phone number</span>
                  <span className="ut-auth-input-wrap">
                    <Phone size={18} aria-hidden="true" />
                    <input
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="01XXXXXXXXX"
                      required
                    />
                  </span>
                </label>
              </>
            )}

            <label className="ut-auth-field">
              <span>Email address</span>
              <span className="ut-auth-input-wrap">
                <Mail size={18} aria-hidden="true" />
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </span>
            </label>

            <label className="ut-auth-field">
              <span>Password</span>
              <span className="ut-auth-input-wrap">
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  placeholder="Enter your password"
                  minLength={8}
                  required
                />
                <button
                  className="ut-auth-password-toggle"
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((shown) => !shown)}
                >
                  {showPassword
                    ? <EyeOff size={18} aria-hidden="true" />
                    : <Eye size={18} aria-hidden="true" />}
                </button>
              </span>
            </label>

            {mode === "login" ? (
              <div className="ut-auth-form-options">
                <label className="ut-auth-remember">
                  <input type="checkbox" name="rememberMe" />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  className="ut-auth-text-button"
                  onClick={() => setNotice("Password recovery is not available yet.")}
                >
                  Forgot password?
                </button>
              </div>
            ) : (
              <label className="ut-auth-field">
                <span>Confirm password</span>
                <span className="ut-auth-input-wrap">
                  <LockKeyhole size={18} aria-hidden="true" />
                  <input
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    minLength={8}
                    required
                  />
                  <button
                    className="ut-auth-password-toggle"
                    type="button"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    aria-pressed={showConfirmPassword}
                    onClick={() => setShowConfirmPassword((shown) => !shown)}
                  >
                    {showConfirmPassword
                      ? <EyeOff size={18} aria-hidden="true" />
                      : <Eye size={18} aria-hidden="true" />}
                  </button>
                </span>
              </label>
            )}

            {notice && (
              <p className="ut-auth-notice" role="status">
                {notice}
              </p>
            )}

            <button className="ut-auth-submit" type="submit">
              <span>{mode === "login" ? "Sign in" : "Create account"}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>

          <p className="ut-auth-switch-copy">
            {mode === "login" ? "New to Utshop?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => changeMode(mode === "login" ? "register" : "login")}
            >
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </section>
      </section>
    </main>
  );
}
