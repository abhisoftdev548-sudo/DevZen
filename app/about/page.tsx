import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import SplitText from "@/components/ui/SplitText";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `The story behind ${site.name}: classmates who decided to build something together.`,
};

const sections = [
  {
    id: "story",
    title: "Our story",
    body: [
      "We are classmates. Somewhere between lectures, labs and long conversations, we noticed we wanted the same thing: to build real software with people we trust.",
      "So instead of waiting for the perfect moment, we decided to start — a small team, a shared goal, and a lot to learn.",
    ],
  },
  {
    id: "why",
    title: "Why we started",
    body: [
      "We began forming our team with a concrete first goal: taking part in Smart India Hackathon. A hackathon gives you a real problem, a deadline and a reason to learn quickly.",
      "It was the push we needed to move from “we should build something” to actually building it.",
    ],
  },
  {
    id: "beyond",
    title: "Beyond SIH",
    body: [
      "Smart India Hackathon is where we begin, not where we stop. Our vision is much bigger than a single competition.",
      "We want to learn together, sharpen our technical skills, collaborate on real-world problems, take part in more hackathons, and build products that are genuinely useful.",
    ],
  },
  {
    id: "vision",
    title: "Our vision",
    body: [
      "We want to grow into a strong engineering team — one that communicates well, ships steadily and keeps getting better with every project.",
    ],
    quote: "We are not just building a team for a competition; we are building a team to create things that matter.",
  },
] as const;

const approach = [
  { title: "Learn in the open", text: "We share what we know, ask when we don't, and treat every project as a chance to improve." },
  { title: "Build small, ship often", text: "We prefer something working today over something perfect next month." },
  { title: "Share ownership", text: "Everyone contributes to the product and everyone can explain how it works." },
  { title: "Stay honest", text: "We say what we've done and what we haven't — no inflated claims, just progress." },
];

const journey = [
  { title: "Where it began", text: "A group of classmates with a shared interest in building things." },
  { title: "Forming the team", text: "Finding the right mix of skills — design, frontend, backend and problem solving." },
  { title: "Preparing for SIH", text: "Learning the tools, practising together and working towards our first hackathon." },
  { title: "Building and learning", text: "Turning ideas into prototypes, and prototypes into things we're proud of." },
  { title: "What's next", text: "More hackathons, more products, and a team that keeps growing." },
];

export default function AboutPage() {
  return (
    <div className="pt-36 sm:pt-44">
      {/* Intro */}
      <header className="container-x">
        <p className="eyebrow mb-7 flex items-center gap-3" data-reveal="">
          <span className="h-1.5 w-1.5 rounded-full bg-violet" /> About us
        </p>
        <h1 className="display max-w-6xl text-[clamp(2.8rem,8.2vw,7.6rem)]">
          <SplitText text="Classmates who decided to build ~together." />
        </h1>
        <p className="mt-10 max-w-2xl text-lg leading-relaxed text-white/65 sm:text-xl" data-reveal="">
          {site.name} started as a conversation between friends. It&apos;s becoming a team that learns, builds and grows —
          one project at a time.
        </p>
      </header>

      {/* Story sections */}
      <div className="container-x mt-24 sm:mt-32">
        {sections.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className="grid scroll-mt-28 gap-8 border-t border-white/10 py-14 sm:py-20 lg:grid-cols-[0.55fr_1fr] lg:gap-16"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-violet-soft" data-reveal="">
                0{i + 1}
              </p>
              <h2 id={`${s.id}-title`} className="display mt-4 text-[clamp(2rem,4.2vw,3.6rem)]">
                <SplitText text={s.title} />
              </h2>
            </div>
            <div className="space-y-6">
              {s.body.map((p) => (
                <p key={p} data-reveal="" className="max-w-2xl text-xl leading-relaxed text-white/75 sm:text-2xl sm:leading-[1.45]">
                  {p}
                </p>
              ))}
              {"quote" in s && (
                <blockquote
                  data-reveal=""
                  className="relative mt-10 rounded-[28px] border border-white/10 bg-panel p-8 sm:p-12"
                >
                  <span aria-hidden="true" className="absolute left-8 top-4 select-none text-7xl font-black leading-none text-violet sm:left-12">
                    “
                  </span>
                  <p className="display relative pt-8 text-[clamp(1.5rem,3vw,2.5rem)] !leading-[1.1] !tracking-[-0.035em]">
                    {s.quote}
                  </p>
                </blockquote>
              )}
            </div>
          </section>
        ))}

        {/* Approach */}
        <section id="approach" aria-labelledby="approach-title" className="scroll-mt-28 border-t border-white/10 py-14 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.55fr_1fr] lg:gap-16">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-violet-soft" data-reveal="">05</p>
              <h2 id="approach-title" className="display mt-4 text-[clamp(2rem,4.2vw,3.6rem)]">
                <SplitText text="Our approach" />
              </h2>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 sm:grid-cols-2">
              {approach.map((a) => (
                <li key={a.title} data-reveal="" className="bg-black p-7">
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{a.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/60">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Journey */}
        <section id="journey" aria-labelledby="journey-title" className="scroll-mt-28 border-t border-white/10 py-14 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.55fr_1fr] lg:gap-16">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-violet-soft" data-reveal="">06</p>
              <h2 id="journey-title" className="display mt-4 text-[clamp(2rem,4.2vw,3.6rem)]">
                <SplitText text="Our journey" />
              </h2>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50" data-reveal="">
                Still early, and still unfolding. We&apos;ll add to this as we go.
              </p>
            </div>
            <ol className="relative space-y-0 border-l border-white/15 pl-8 sm:pl-12">
              {journey.map((j, i) => (
                <li key={j.title} data-reveal="" className="relative pb-12 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[41px] top-1.5 h-5 w-5 rounded-full border-2 sm:-left-[57px] ${
                      i === journey.length - 1 ? "border-violet bg-black" : "border-white bg-white"
                    }`}
                  />
                  <p className="font-mono text-[11px] tracking-[0.2em] text-white/40">STEP 0{i + 1}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">{j.title}</h3>
                  <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-white/60">{j.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/10 bg-panel p-8 sm:flex-row sm:items-center sm:p-12">
          <p className="display max-w-lg text-[clamp(1.6rem,3vw,2.4rem)]">Want to build something with us?</p>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="violet">Get in touch</Button>
            <Button href="/#team" variant="outline" arrow="right">Meet the team</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
