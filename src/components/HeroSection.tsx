import Link from "next/link";
import {
  ArrowRight,
  Headphones,
  Laptop,
  Smartphone,
  Sparkles,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="ut-hero" aria-labelledby="ut-hero-title">
      <div className="ut-hero-copy">
        <div className="ut-hero-eyebrow">
          <Sparkles size={15} />
          <span>Your everyday tech store</span>
        </div>
        <h1 id="ut-hero-title">
          Technology that
          <br />
          moves you <span>forward.</span>
        </h1>
        <p>
          Discover gadgets, computers, and accessories made to keep up with
          everything you do.
        </p>
        <div className="ut-hero-actions">
          <Link className="ut-hero-primary" href="/products">
            Explore products
            <ArrowRight size={18} />
          </Link>
          <Link className="ut-hero-secondary" href="/categories">
            Browse categories
          </Link>
        </div>
        <div className="ut-hero-highlights" aria-label="Shop collections">
          <span>Gadgets</span>
          <i />
          <span>Computing</span>
          <i />
          <span>Accessories</span>
        </div>
      </div>

      <div className="ut-hero-visual" aria-hidden="true">
        <div className="ut-hero-orbit ut-hero-orbit-one" />
        <div className="ut-hero-orbit ut-hero-orbit-two" />
        <div className="ut-hero-showcase">
          <div className="ut-showcase-topline">
            <span className="ut-showcase-mark"><Sparkles size={15} /></span>
            <span>FIND YOUR NEXT FAVORITE</span>
          </div>
          <div className="ut-showcase-devices">
            <div className="ut-showcase-laptop">
              <Laptop size={132} strokeWidth={1.1} />
            </div>
            <div className="ut-showcase-phone">
              <Smartphone size={70} strokeWidth={1.25} />
            </div>
          </div>
          <div className="ut-showcase-caption">
            <div>
              <span>Curated for you</span>
              <strong>Everyday essentials</strong>
            </div>
            <span className="ut-showcase-arrow"><ArrowRight size={18} /></span>
          </div>
        </div>
        <div className="ut-hero-float ut-hero-float-a">
          <span className="ut-hero-float-icon"><Headphones size={22} /></span>
          <span><strong>Audio</strong><small>Listen your way</small></span>
        </div>
        <div className="ut-hero-float ut-hero-float-b">
          <span className="ut-hero-float-icon"><Smartphone size={21} /></span>
          <span><strong>Smart living</strong><small>Stay connected</small></span>
        </div>
        <Sparkles className="ut-hero-spark ut-hero-spark-a" />
        <Sparkles className="ut-hero-spark ut-hero-spark-b" />
      </div>
    </section>
  );
}
