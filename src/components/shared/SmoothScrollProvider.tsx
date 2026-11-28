"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SMOOTH_EASING = (t: number) =>
  Math.min(1, 1.001 - Math.pow(2, -10 * t));
const NAVBAR_SCROLL_OFFSET = -104;

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const lenisRef = useRef<LenisRef>(null);
  const pathname = usePathname();

  useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      const isHomeHash =
        href.startsWith("/#") && window.location.pathname === "/";
      const hash = href.startsWith("#")
        ? href
        : isHomeHash
          ? href.slice(1)
          : null;

      if (!hash || hash === "#") return;

      const section = document.querySelector<HTMLElement>(hash);
      if (!section || !lenisRef.current?.lenis) return;

      event.preventDefault();
      lenisRef.current.lenis.scrollTo(section, {
        offset: NAVBAR_SCROLL_OFFSET,
        duration: 1.4,
        easing: SMOOTH_EASING,
      });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(update);
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current?.lenis;
    const hash = window.location.hash;

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash && lenis) {
        const section = document.querySelector<HTMLElement>(hash);
        if (section) {
          lenis.scrollTo(section, {
            offset: NAVBAR_SCROLL_OFFSET,
            duration: 1.4,
            easing: SMOOTH_EASING,
          });
        }
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        autoRaf: false,
        duration: 1.4,
        lerp: 0.06,
        smoothWheel: true,
        syncTouch: true,
        syncTouchLerp: 0.06,
        touchInertiaExponent: 1.6,
        touchMultiplier: 1.5,
        wheelMultiplier: 0.9,
        easing: SMOOTH_EASING,
      }}
    >
      {children}
    </ReactLenis>
  );
}