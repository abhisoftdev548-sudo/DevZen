"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * One controller for every scroll-triggered reveal on the page.
 *  - [data-reveal]  → fades/slides up (batched, so many elements = one trigger pass)
 *  - [data-split]   → masked word-by-word text reveal (see SplitText)
 * Re-runs on route change and cleans up every ScrollTrigger it created.
 */
export default function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;

      const ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        if (items.length) {
          ScrollTrigger.batch(items, {
            start: "top 90%",
            once: true,
            onEnter: (batch) =>
              gsap.fromTo(
                batch,
                { opacity: 0, y: 28 },
                { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true },
              ),
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          const words = el.querySelectorAll(".w-i");
          const delay = parseFloat(el.dataset.delay ?? "0") || 0;
          ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () =>
              gsap.fromTo(
                words,
                // y: 0 is explicit so GSAP ignores the CSS hidden-state translate it would otherwise parse.
                { yPercent: 110, y: 0 },
                { yPercent: 0, y: 0, duration: 1, ease: "power4.out", stagger: 0.045, delay },
              ),
          });
        });
      });

      revert = () => ctx.revert();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [pathname]);

  return null;
}
