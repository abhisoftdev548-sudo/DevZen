import { technologies } from "@/data/technologies";
import SplitText from "../ui/SplitText";

const capabilities = [
  { title: "Web applications", text: "Responsive interfaces built with React and Next.js." },
  { title: "APIs & data", text: "Node.js services backed by MongoDB or PostgreSQL." },
  { title: "Hackathon prototypes", text: "Fast, focused builds that turn an idea into something demoable." },
  { title: "Interaction design", text: "Motion and details that make interfaces feel considered." },
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {technologies.map((t) => (
        <li
          key={t.name}
          style={{ "--brand": t.color } as React.CSSProperties}
          className="group/tech flex shrink-0 items-center gap-3.5 px-7 sm:px-11"
        >
          <svg
            viewBox="0 0 24 24"
            width="34"
            height="34"
            aria-hidden="true"
            focusable="false"
            className="text-white/50 transition-colors duration-300 group-hover/tech:text-[var(--brand)]"
            fill="currentColor"
          >
            <path d={t.path} />
          </svg>
          <span className="whitespace-nowrap text-xl font-medium tracking-[-0.02em] text-white/50 transition-colors duration-300 group-hover/tech:text-white sm:text-2xl">
            {t.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function TechStack() {
  return (
    <section id="services" aria-labelledby="stack-title" className="relative scroll-mt-24 border-t border-white/10 py-24 sm:py-32">
      <div className="container-x">
        <p className="eyebrow mb-6 flex items-center gap-3" data-reveal="">
          <span className="h-1.5 w-1.5 rounded-full bg-white" /> Services
        </p>
        <h2 id="stack-title" className="display max-w-4xl text-[clamp(2.6rem,6.4vw,5.6rem)]">
          <SplitText text="What we build ~with." />
        </h2>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <li key={c.title} data-reveal="" className="bg-black p-6 sm:p-7">
              <p className="font-mono text-[11px] tracking-[0.2em] text-violet-soft">0{i + 1}</p>
              <h3 className="mt-6 text-lg font-bold tracking-[-0.02em]">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Infinite marquee — pure CSS, pauses on hover */}
      <div
        className="group mt-16 overflow-hidden border-y border-white/10 py-9 sm:mt-20"
        role="region"
        aria-label="Technologies we use"
      >
        <div className="marquee-track animate-marquee group-hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
