"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { members } from "@/data/members";
import { buildRibbon, type Pt } from "@/lib/ribbon";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";
import Avatar from "../ui/Avatar";
import SplitText from "../ui/SplitText";
import { ArrowRight } from "../ui/Icons";

/* ---------- Layouts (all coordinates are in SVG viewBox units) ---------- */

type Layout = {
  W: number;
  H: number;
  /** Photo radius */
  r: number;
  stroke: number;
  pts: Pt[]; // checkpoints only
  ribbon: ReturnType<typeof buildRibbon>;
};

const n = members.length;

function desktopLayout(): Layout {
  const W = 1200;
  const H = 620;
  const margin = 130;
  const step = n > 1 ? (W - margin * 2) / (n - 1) : 0;
  const pts = members.map((_, i) => ({ x: margin + i * step, y: i % 2 === 0 ? 215 : 445 }));
  const ribbon = buildRibbon([{ x: -110, y: 470 }, ...pts, { x: W + 110, y: 250 }]);
  return { W, H, r: 56, stroke: 12, pts, ribbon };
}

function mobileLayout(): Layout {
  const W = 400;
  const gap = 270;
  const top = 150;
  const H = top + (n - 1) * gap + 110;
  const pts = members.map((_, i) => ({ x: i % 2 === 0 ? 108 : 292, y: top + i * gap }));
  const ribbon = buildRibbon([{ x: 200, y: 0 }, ...pts, { x: 200, y: H }]);
  return { W, H, r: 48, stroke: 14, pts, ribbon };
}

const desktop = desktopLayout();
const mobile = mobileLayout();

/* ---------- One ribbon + its checkpoints ---------- */

function RibbonView({ layout, variant, className }: { layout: Layout; variant: "desktop" | "mobile"; className: string }) {
  const { W, H, r, stroke, pts, ribbon } = layout;
  return (
    <div
      data-ribbon={variant}
      data-fractions={ribbon.fractions.join(",")}
      className={`relative w-full ${className}`}
      style={{ aspectRatio: `${W} / ${H}` }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true" focusable="false">
        {/* Faint guide track */}
        <path d={ribbon.d} fill="none" stroke="#fff" strokeOpacity="0.1" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 10" />
        {/* The animated ribbon — drawn on scroll via stroke-dashoffset (length measured in the effect below) */}
        <path
          data-path=""
          d={ribbon.d}
          fill="none"
          stroke="#7c5cff"
          strokeWidth={stroke}
          strokeLinecap="round"
        />
      </svg>

      {members.map((m, i) => {
        const p = pts[i];
        const above = variant === "desktop" && i % 2 === 0;
        const leftSide = variant === "mobile" && i % 2 === 1; // label goes on the side with free space
        return (
          <div
            key={m.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%`, width: `${((r * 2) / W) * 100}%` }}
          >
            <Link
              href={`/members/${m.id}`}
              data-node=""
              aria-label={`${m.name}, ${m.role} — view profile`}
              className="group relative block"
            >
              <motion.div
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="aspect-square overflow-hidden rounded-full border-[3px] border-white shadow-[0_0_0_8px_#000] transition-colors duration-300 group-hover:border-violet group-focus-visible:border-violet"
              >
                <Avatar member={m} sizes="(min-width: 768px) 112px, 96px" />
              </motion.div>

              <div
                className={
                  variant === "desktop"
                    ? `pointer-events-none absolute left-1/2 w-[200%] -translate-x-1/2 text-center ${
                        above ? "bottom-[calc(100%+16px)]" : "top-[calc(100%+16px)]"
                      }`
                    : `pointer-events-none absolute top-1/2 w-max max-w-[165px] -translate-y-1/2 ${
                        leftSide ? "right-[calc(100%+18px)] text-right" : "left-[calc(100%+18px)] text-left"
                      }`
                }
              >
                <p className="font-bold leading-tight tracking-[-0.02em] text-[clamp(14px,1.45vw,19px)] md:text-[clamp(13px,1.45vw,19px)]">
                  {m.name}
                </p>
                <p className="mt-1 font-mono uppercase tracking-[0.14em] text-violet-soft text-[10px] md:text-[clamp(9px,0.82vw,11px)]">
                  {m.role}
                </p>
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Section ---------- */

export default function TeamMembers() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root || prefersReducedMotion()) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;

      const animate = (rb: HTMLElement | null) => {
        if (!rb) return;
        const path = rb.querySelector<SVGPathElement>("[data-path]");
        if (!path) return;
        const nodes = gsap.utils.toArray<HTMLElement>("[data-node]", rb);
        const fractions = (rb.dataset.fractions ?? "").split(",").map(Number);

        // Only the visible layout is animated here, so measuring the real length is safe.
        const len = Math.ceil(path.getTotalLength()) + 2;
        gsap.set(path, { strokeDasharray: `${len} ${len}`, strokeDashoffset: len });
        gsap.set(nodes, { opacity: 0, scale: 0.55 });

        // scrub: the ribbon is tied to the scrollbar — scroll down and it grows, scroll up and it retracts.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: rb,
            start: "top 72%",
            end: "bottom 62%",
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        tl.to(path, { strokeDashoffset: 0, duration: 1 }, 0);
        nodes.forEach((node, i) => {
          const at = Math.max(0, (fractions[i] ?? 0) - 0.07);
          tl.to(node, { opacity: 1, scale: 1, duration: 0.09, ease: "back.out(2.2)" }, at);
        });
      };

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => animate(root.querySelector<HTMLElement>('[data-ribbon="desktop"]')));
      mm.add("(max-width: 767px)", () => animate(root.querySelector<HTMLElement>('[data-ribbon="mobile"]')));

      // Positions above this section change as fonts, images and lazy chunks arrive — keep the triggers accurate.
      let timer: ReturnType<typeof setTimeout> | undefined;
      const refresh = () => {
        clearTimeout(timer);
        timer = setTimeout(() => ScrollTrigger.refresh(), 150);
      };
      const ro = new ResizeObserver(refresh);
      ro.observe(document.body);
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);
      refresh();

      revert = () => {
        clearTimeout(timer);
        ro.disconnect();
        window.removeEventListener("load", refresh);
        mm.revert();
      };
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section ref={section} id="team" aria-labelledby="team-title" className="relative scroll-mt-24 overflow-hidden border-t border-white/10 py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-3" data-reveal="">
              <span className="h-1.5 w-1.5 rounded-full bg-violet" /> The team
            </p>
            <h2 id="team-title" className="display text-[clamp(2.6rem,6.4vw,5.6rem)]">
              <SplitText text="The people" as="span" className="block" />
              <SplitText text="behind ~it." as="span" className="block" />
            </h2>
          </div>
          <div className="max-w-md lg:justify-self-end" data-reveal="">
            <p className="text-base leading-relaxed text-white/60">
              {members.length} classmates, each with a different strength. Follow the ribbon and tap anyone to see what they do
              and what they&apos;re learning.
            </p>
            <Link href="/about" className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-soft">
              How we work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-14 sm:mt-20">
          <RibbonView layout={desktop} variant="desktop" className="hidden md:block" />
          <RibbonView layout={mobile} variant="mobile" className="mx-auto max-w-[460px] md:hidden" />
        </div>
      </div>
    </section>
  );
}
