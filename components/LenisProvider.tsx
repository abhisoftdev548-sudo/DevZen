"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";
import { getLenis, setLenis } from "@/lib/lenis";

/** Smooth-scrolls to #hash, honouring the target's scroll-margin-top. Retries while the page is still mounting. */
function scrollToHash(hash: string, immediate = false, tries = 0) {
  const lenis = getLenis();
  if (!lenis) return;
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const el = id ? document.getElementById(id) : null;
  if (el) {
    lenis.resize();
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    lenis.scrollTo(el, { offset: -margin, immediate, force: immediate });
    return;
  }
  if (tries < 12) setTimeout(() => scrollToHash(hash, immediate, tries + 1), 80);
}

/**
 * Smooth scrolling via Lenis, driven by GSAP's ticker so ScrollTrigger stays in
 * sync. Skipped entirely for reduced-motion users and coarse (touch) pointers,
 * where native momentum scrolling is smoother and cheaper.
 *
 * Lenis keeps its own scroll position, so it is also responsible for:
 *  - resetting to the top (or the #hash target) after every route change —
 *    otherwise a client-side navigation lands mid-page and looks like the link did nothing;
 *  - same-page #hash links, handled here instead of Lenis' built-in `anchors`
 *    option (which hijacks links like "/#team" even when you are on another page).
 */
export default function LenisProvider() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
        import("lenis"),
        loadGsap(),
      ]);
      if (cancelled) return;

      const lenis = new Lenis({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      setLenis(lenis);

      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);

      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Same-page links only (e.g. "/#work" while on "/"). Everything else is left to Next's router.
      const onClick = (e: MouseEvent) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = (e.target as Element | null)?.closest?.("a");
        if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
        let url: URL;
        try {
          url = new URL(a.href, window.location.href);
        } catch {
          return;
        }
        if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
        if (url.search !== window.location.search) return;
        e.preventDefault();
        if (url.hash) {
          window.history.pushState(null, "", url.pathname + url.search + url.hash);
          scrollToHash(url.hash);
        } else {
          lenis.scrollTo(0);
        }
      };
      document.addEventListener("click", onClick, true);

      cleanup = () => {
        document.removeEventListener("click", onClick, true);
        gsap.ticker.remove(tick);
        lenis.off("scroll", onScroll);
        lenis.destroy();
        setLenis(null);
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  // Route change → top of the new page (or its #hash section).
  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;
    const hash = window.location.hash;
    if (hash) {
      scrollToHash(hash, true);
    } else {
      lenis.resize();
      lenis.scrollTo(0, { immediate: true, force: true });
    }
  }, [pathname]);

  return null;
}
