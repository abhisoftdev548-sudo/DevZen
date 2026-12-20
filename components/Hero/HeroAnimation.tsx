"use client";

import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * "Many hands, one product."
 * Six nodes (the team's disciplines) feed small packets of work into a central
 * square. Each arrival builds one block of the product. When all six blocks are
 * in place the product resets and the cycle repeats. Pure SVG + GSAP — no 3D,
 * and the timeline pauses whenever it is off-screen.
 */

const C = 300; // centre
const RADIUS = 228;
const nodes = ["Design", "Frontend", "Backend", "Data", "DevOps", "Ideas"].map((label, i) => {
  const a = (-90 + i * 60) * (Math.PI / 180);
  const x = C + RADIUS * Math.cos(a);
  const y = C + RADIUS * Math.sin(a);
  const lx = C + (RADIUS + 36) * Math.cos(a);
  const ly = C + (RADIUS + 36) * Math.sin(a);
  const anchor = Math.abs(lx - C) < 10 ? "middle" : lx > C ? "start" : "end";
  return { label, x, y, lx, ly, anchor: anchor as "start" | "middle" | "end" };
});

// 3 x 2 grid of blocks inside the central square
const blocks = Array.from({ length: 6 }, (_, i) => ({
  x: 245 + (i % 3) * 40,
  y: 265 + Math.floor(i / 3) * 40,
}));

export default function HeroAnimation() {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = root.current;
    if (!svg) return;
    const reduce = prefersReducedMotion();
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !svg) return;

      const q = <T extends Element>(sel: string) => gsap.utils.toArray<T>(sel, svg);

      const ctx = gsap.context(() => {
        gsap.set(svg.parentElement, { opacity: 1 });
        const lines = q<SVGLineElement>("[data-line]");
        const dots = q<SVGCircleElement>("[data-node]");
        const rings = q<SVGCircleElement>("[data-ring]");
        const labels = q<SVGTextElement>("[data-label]");
        const box = q<SVGRectElement>("[data-box]");
        const bits = q<SVGRectElement>("[data-block]");
        const packets = q<SVGCircleElement>("[data-packet]");
        const orbit = q<SVGCircleElement>("[data-orbit]");

        if (reduce) {
          gsap.set(bits, { opacity: 1, scale: 1, transformOrigin: "50% 50%" });
          gsap.set(packets, { opacity: 0 });
          return;
        }

        // ---- Intro: draw everything in ----
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        lines.forEach((l) => {
          const len = l.getTotalLength();
          gsap.set(l, { strokeDasharray: len, strokeDashoffset: len });
        });
        const boxLen = box[0].getTotalLength();
        gsap.set(box, { strokeDasharray: boxLen, strokeDashoffset: boxLen });
        gsap.set([...dots, ...rings], { scale: 0, transformOrigin: "50% 50%" });
        gsap.set(labels, { opacity: 0 });
        gsap.set(bits, { scale: 0, transformOrigin: "50% 50%" });
        gsap.set(packets, { opacity: 0 });

        intro
          .to(box, { strokeDashoffset: 0, duration: 1.2 }, 0.2)
          .to(lines, { strokeDashoffset: 0, duration: 1, stagger: 0.08 }, 0.5)
          .to(dots, { scale: 1, duration: 0.7, stagger: 0.08, ease: "back.out(2.4)" }, 0.7)
          .to(labels, { opacity: 1, duration: 0.6, stagger: 0.08 }, 1.1);

        // ---- Loop: packets travel in, blocks build up ----
        const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.5, delay: 2.1 });
        nodes.forEach((n, i) => {
          const t = i * 0.55;
          loop
            .fromTo(
              packets[i],
              { attr: { cx: n.x, cy: n.y }, opacity: 1 },
              { attr: { cx: C, cy: C }, duration: 0.95, ease: "power2.in" },
              t,
            )
            .to(packets[i], { opacity: 0, duration: 0.12 }, t + 0.9)
            .fromTo(
              bits[i],
              { scale: 0, opacity: 1, fill: "#7c5cff" },
              { scale: 1, duration: 0.45, ease: "back.out(2.6)" },
              t + 0.95,
            )
            .to(bits[i], { fill: "#ffffff", duration: 0.6 }, t + 1.35)
            .fromTo(
              dots[i],
              { fill: "#ffffff" },
              { fill: "#7c5cff", duration: 0.18, yoyo: true, repeat: 1 },
              t,
            );
        });
        loop.to(box, { stroke: "#7c5cff", duration: 0.35, yoyo: true, repeat: 1 }, ">+0.3");
        loop.to(bits, { opacity: 0, scale: 0.6, duration: 0.4, stagger: 0.05, ease: "power2.in" }, ">+1.4");

        // ---- Ambient: soft pulse rings + slow orbit ----
        const ambient: gsap.core.Animation[] = rings.map((r, i) =>
          gsap.fromTo(
            r,
            { scale: 1, opacity: 0.5, transformOrigin: "50% 50%" },
            { scale: 2.4, opacity: 0, duration: 2.8, repeat: -1, delay: 2 + i * 0.45, ease: "power1.out" },
          ),
        );
        ambient.push(gsap.to(orbit, { rotation: 360, transformOrigin: "50% 50%", duration: 90, repeat: -1, ease: "none" }));

        // ---- Pause only this animation while it is off-screen ----
        const mine = [intro, loop, ...ambient];
        const io = new IntersectionObserver(([entry]) => {
          mine.forEach((a) => a.paused(!entry.isIntersecting));
        });
        io.observe(svg);
        return () => io.disconnect();
      }, svg);

      cleanup = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div data-hero-art="" className="relative mx-auto aspect-square w-full max-w-[560px]">
      <svg
        ref={root}
        viewBox="0 0 600 600"
        role="img"
        aria-label="Animation: six team disciplines each send work into one shared product, which builds up block by block."
        className="h-full w-full overflow-visible"
      >
        <circle data-orbit="" cx={C} cy={C} r={RADIUS} fill="none" stroke="#fff" strokeOpacity="0.14" strokeDasharray="2 9" strokeLinecap="round" />

        {nodes.map((n, i) => (
          <line key={i} data-line="" x1={n.x} y1={n.y} x2={C} y2={C} stroke="#fff" strokeOpacity="0.28" strokeWidth="1" />
        ))}

        {/* The product */}
        <rect x="212" y="212" width="176" height="176" rx="30" fill="#000" />
        <rect data-box="" x="212" y="212" width="176" height="176" rx="30" fill="none" stroke="#fff" strokeWidth="1.5" />
        {blocks.map((b, i) => (
          <rect key={i} data-block="" x={b.x} y={b.y} width="30" height="30" rx="8" fill="#fff" />
        ))}

        {nodes.map((n, i) => (
          <g key={i}>
            <circle data-ring="" cx={n.x} cy={n.y} r="14" fill="none" stroke="#7c5cff" strokeWidth="1.5" />
            <circle data-node="" cx={n.x} cy={n.y} r="13" fill="#fff" />
            <text
              data-label=""
              x={n.lx}
              y={n.ly}
              textAnchor={n.anchor}
              dominantBaseline="middle"
              className="hidden fill-white/60 font-mono text-[12px] uppercase tracking-[0.18em] sm:block"
            >
              {n.label}
            </text>
          </g>
        ))}

        {nodes.map((_, i) => (
          <circle key={i} data-packet="" r="6" cx={C} cy={C} fill="#7c5cff" opacity="0" />
        ))}
      </svg>
    </div>
  );
}
