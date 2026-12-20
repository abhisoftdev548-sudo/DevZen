"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/projects";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";
import Button from "../ui/Button";
import Fillet from "../ui/Fillet";
import SplitText from "../ui/SplitText";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "../ui/Icons";

const R = 22;
const pad = (n: number) => String(n).padStart(2, "0");

function Preview({ project, index, total, active, onSelect }: {
  project: Project;
  index: number;
  total: number;
  active: number;
  onSelect: (i: number) => void;
}) {
  const { preview } = project;
  return (
    <div className="relative aspect-[4/3.1] w-full sm:aspect-[16/11]">
      {/* The preview surface */}
      <div
        className="absolute inset-0 overflow-hidden rounded-[28px]"
        style={{ background: preview.background, color: preview.foreground }}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
            priority={index === 0}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-8 text-center">
            <p
              data-in=""
              className="font-black leading-[0.88] tracking-[-0.055em] text-[clamp(2.6rem,7.4vw,6.4rem)]"
            >
              {preview.headline}
            </p>
          </div>
        )}
      </div>

      {/* Top-right notch: category badges */}
      <div className="absolute right-0 top-0 z-10 rounded-bl-[22px] bg-black pb-2.5 pl-2.5">
        <ul className="relative flex gap-2">
          {project.categories.map((c) => (
            <li key={c} className="rounded-full bg-[#d9d9d6] px-3.5 py-1.5 text-xs font-semibold text-black">
              {c}
            </li>
          ))}
        </ul>
        <Fillet size={R} className="text-black" style={{ right: "100%", top: 0 }} />
        <Fillet size={R} className="text-black" style={{ right: 0, top: "100%" }} />
      </div>

      {/* Bottom-left notch: year + type */}
      <div className="absolute bottom-0 left-0 z-10 rounded-tr-[22px] bg-black pr-4 pt-2.5">
        <p className="relative font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
          {project.year} · {project.categories[0]}
        </p>
        <Fillet size={R} flip="xy" className="text-black" style={{ left: "100%", bottom: 0 }} />
        <Fillet size={R} flip="xy" className="text-black" style={{ left: 0, bottom: "100%" }} />
      </div>

      {/* Progress indicators */}
      <div className="absolute bottom-4 right-5 z-20 flex items-center gap-2" role="group" aria-label="Choose project">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Go to project ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            className="group flex h-6 items-center"
          >
            <span
              className={`block h-[3px] rounded-full transition-all duration-500 ${
                i === active ? "w-8 bg-violet" : "w-5 bg-black/30 group-hover:bg-black/60"
              }`}
              style={i === active ? undefined : { background: preview.foreground, opacity: 0.35 }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProjectShowcase() {
  const total = projects.length;
  const [index, setIndex] = useState(0);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const firstRender = useRef(true);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total]);

  // GSAP: stagger the incoming slide's content.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    loadGsap().then(({ gsap }) => {
      const slide = slideRefs.current[index];
      if (cancelled || !slide) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          slide.querySelectorAll("[data-in]"),
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.07, delay: 0.3 },
        );
      }, slide);
      revert = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      revert?.();
    };
  }, [index]);

  return (
    <section id="work" aria-labelledby="work-title" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-3" data-reveal="">
              <span className="h-1.5 w-1.5 rounded-full bg-white" /> Selected work
            </p>
            <h2 id="work-title" className="display text-[clamp(2.6rem,6.4vw,5.6rem)]">
              <SplitText text="What we're" as="span" className="block" />
              <span className="flex items-center gap-4">
                <SplitText text="~building" as="span" />
                <ArrowUpRight className="h-[0.7em] w-[0.7em] shrink-0 text-[clamp(2.6rem,6.4vw,5.6rem)]" />
              </span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-white/60 lg:justify-self-end" data-reveal="">
            Hackathon prototypes, learning tools and open-source experiments — each one a chance to practise shipping real
            software together.
          </p>
        </div>

        {/* Horizontal showcase */}
        <div
          className="mt-14 sm:mt-20"
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(index + 1);
            if (e.key === "ArrowLeft") go(index - 1);
          }}
          onTouchStart={(e) => {
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            const s = touch.current;
            if (!s) return;
            const dx = e.changedTouches[0].clientX - s.x;
            const dy = e.changedTouches[0].clientY - s.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
            touch.current = null;
          }}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-[900ms] ease-[cubic-bezier(0.77,0,0.18,1)] motion-reduce:transition-none"
              style={{ transform: `translate3d(${-index * 100}%,0,0)` }}
            >
              {projects.map((p, i) => (
                <div
                  key={p.id}
                  ref={(el) => {
                    slideRefs.current[i] = el;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}: ${p.title}`}
                  aria-hidden={i !== index}
                  inert={i !== index}
                  className="grid w-full shrink-0 gap-10 pr-px lg:grid-cols-[1.4fr_1fr] lg:gap-14"
                >
                  <Preview project={p} index={i} total={total} active={index} onSelect={go} />

                  <div className="flex flex-col justify-between gap-10 lg:py-2">
                    <div>
                      <p data-in="" className="font-mono text-xs tracking-[0.2em] text-white/50">
                        {pad(i + 1)} / {pad(total)}
                      </p>
                      <h3 data-in="" className="display mt-5 text-[clamp(2rem,4vw,3.4rem)]">
                        {p.title}
                      </h3>
                      <p data-in="" className="mt-5 max-w-md text-[15px] leading-relaxed text-white/65">
                        {p.description}
                      </p>
                      <dl data-in="" className="mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Year</dt>
                        <dd className="text-white/90">{p.year}</dd>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Stack</dt>
                        <dd className="text-white/90">{p.meta}</dd>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Type</dt>
                        <dd className="text-white/90">{p.categories.join(" · ")}</dd>
                      </dl>
                    </div>

                    <div data-in="" className="flex flex-wrap items-center gap-3">
                      {p.liveUrl ? (
                        <Button href={p.liveUrl} variant="violet">Live demo</Button>
                      ) : (
                        <Button disabledLabel="soon">Live demo</Button>
                      )}
                      {p.githubUrl ? (
                        <Button href={p.githubUrl} variant="outline">GitHub</Button>
                      ) : (
                        <Button disabledLabel="soon">GitHub</Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
            <p className="font-mono text-xs tracking-[0.2em] text-white/50" aria-live="polite">
              {pad(index + 1)} <span className="text-white/25">/ {pad(total)}</span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous project"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next project"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-violet transition-colors hover:bg-white hover:text-black"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
