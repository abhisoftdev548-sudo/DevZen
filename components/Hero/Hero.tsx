import Button from "../ui/Button";
import SplitText from "../ui/SplitText";
import HeroAnimation from "./HeroAnimation";
import { members } from "@/data/members";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 sm:pt-32">
      {/* Fine construction grid — SVG pattern, no gradients */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full text-white opacity-[0.06]">
        <defs>
          <pattern id="hero-grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M64 0H0V64" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      <div className="container-x relative grid flex-1 items-center gap-12 pb-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6">
        <div>
          <p className="eyebrow mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 px-4 py-2" data-reveal="">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" />
            Classmates · Builders · Learners
          </p>

          <h1 className="display text-[clamp(3.1rem,9.2vw,8.6rem)]">
            <SplitText text="We build" as="span" className="block" delay={0.1} />
            <SplitText text="things that" as="span" className="block" delay={0.2} />
            <SplitText text="~matter." as="span" className="block" delay={0.3} />
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl" data-reveal="">
            We&apos;re a team of classmates learning, building and shipping real products together — starting with Smart India
            Hackathon, aiming far beyond it.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3" data-reveal="">
            <Button href="/#work" variant="violet" arrow="right">
              See our work
            </Button>
            <Button href="/#team" variant="outline" arrow="right">
              Meet the team
            </Button>
          </div>
        </div>

        <HeroAnimation />
      </div>

      <div className="container-x relative flex items-center justify-between border-t border-white/10 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
        <span>Team of {members.length}</span>
        <span className="hidden sm:block">One shared product · Six disciplines</span>
        <a href="#work" className="transition-colors hover:text-white">
          Scroll ↓
        </a>
      </div>
    </section>
  );
}
