"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Progressive scroll-reveal. Elements with [data-reveal] are hidden by CSS
 * only when <html class="js"> is present, so content is always visible to
 * crawlers, print, and no-JS clients. This observer un-hides them on entry.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!els.length) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));

    // Safety net: never leave content hidden if the observer misfires
    const t = window.setTimeout(() => els.forEach((el) => el.classList.add("is-in")), 4000);
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, [pathname]);

  return null;
}
