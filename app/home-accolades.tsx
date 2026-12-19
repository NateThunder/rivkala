"use client";

import { type ReactNode, useEffect, useRef } from "react";

export default function HomeAccolades({ children }: { children: ReactNode }) {
  const accoladesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const accolades = accoladesRef.current;
    const hero = accolades?.closest<HTMLElement>(".home__hero");
    if (!accolades || !hero) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = 0;
    let scrollRange = 260;

    const update = () => {
      frameId = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollRange));
      accolades.style.setProperty("--accolade-scroll", String(progress));
    };

    const scheduleUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(update);
    };

    const measureScrollRange = () => {
      // Leave room to see the turn on short screens where the badges sit lower.
      scrollRange = Math.max(260, hero.offsetHeight - window.innerHeight + 130);
      scheduleUpdate();
    };

    const syncMotionPreference = () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measureScrollRange);
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;

      if (reducedMotion.matches) {
        accolades.style.removeProperty("--accolade-scroll");
        return;
      }

      measureScrollRange();
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", measureScrollRange);
    };

    syncMotionPreference();
    reducedMotion.addEventListener("change", syncMotionPreference);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measureScrollRange);
      reducedMotion.removeEventListener("change", syncMotionPreference);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div ref={accoladesRef} className="home__accolades" aria-label="Selected recognition">
      {children}
    </div>
  );
}
