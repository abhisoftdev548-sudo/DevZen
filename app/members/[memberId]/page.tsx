import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Avatar from "@/components/ui/Avatar";
import Fillet from "@/components/ui/Fillet";
import SplitText from "@/components/ui/SplitText";
import { ArrowLeft, ArrowRight, GithubIcon, GlobeIcon, InstagramIcon, LinkedinIcon, MailIcon, XIcon } from "@/components/ui/Icons";
import { getMember, members, type Member } from "@/data/members";
import { site } from "@/lib/site";

type Params = { memberId: string };

// Every member in data/members.ts gets a statically generated page.
export function generateStaticParams(): Params[] {
  return members.map((m) => ({ memberId: m.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { memberId } = await params;
  const member = getMember(memberId);
  if (!member) return {};
  return {
    title: member.name,
    description: `${member.name} — ${member.role} at ${site.name}.`,
  };
}

const linkMeta: { key: keyof Member["links"]; label: string; Icon: typeof GlobeIcon; href: (v: string) => string }[] = [
  { key: "portfolio", label: "Portfolio", Icon: GlobeIcon, href: (v) => v },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinIcon, href: (v) => v },
  { key: "github", label: "GitHub", Icon: GithubIcon, href: (v) => v },
  { key: "x", label: "X (Twitter)", Icon: XIcon, href: (v) => v },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon, href: (v) => v },
  { key: "email", label: "Email", Icon: MailIcon, href: (v) => `mailto:${v}` },
];

export default async function MemberPage({ params }: { params: Promise<Params> }) {
  const { memberId } = await params;
  const index = members.findIndex((m) => m.id === memberId);
  if (index === -1) notFound();

  const member = members[index];
  const prev = members[(index - 1 + members.length) % members.length];
  const next = members[(index + 1) % members.length];
  const links = linkMeta.filter((l) => member.links[l.key]);

  return (
    <div className="pt-32 sm:pt-40">
      <div className="container-x">
        <Link href="/#team" className="group inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          All members
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
          {/* Large photo with notched role tag */}
          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
              <Avatar member={member} sizes="(min-width: 1024px) 40vw, 90vw" priority />
            </div>
            <div className="absolute left-0 top-0 z-10 rounded-br-[22px] bg-black pb-3 pr-3">
              <span className="relative block rounded-full bg-violet px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em]">
                {member.role}
              </span>
              <Fillet size={22} flip="x" className="text-black" style={{ left: "100%", top: 0 }} />
              <Fillet size={22} flip="x" className="text-black" style={{ left: 0, top: "100%" }} />
            </div>
          </div>

          <div className="lg:pt-6">
            <p className="eyebrow mb-6" data-reveal="">
              Member {String(index + 1).padStart(2, "0")} / {String(members.length).padStart(2, "0")}
            </p>
            <h1 className="display text-[clamp(2.8rem,6.6vw,6rem)]">
              <SplitText text={member.name} />
            </h1>
            <p className="mt-4 text-lg font-semibold text-violet-soft" data-reveal="">{member.role}</p>

            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-white/70" data-reveal="">
              {member.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <section aria-labelledby="skills-title" className="mt-12" data-reveal="">
              <h2 id="skills-title" className="eyebrow">Skills & technologies</h2>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {member.skills.map((s) => (
                  <li key={s} className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/85">
                    {s}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="links-title" className="mt-12" data-reveal="">
              <h2 id="links-title" className="eyebrow">Find {member.name.split(" ")[0]} online</h2>
              {links.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-3">
                  {links.map(({ key, label, Icon, href }) => (
                    <li key={key}>
                      <a
                        href={href(member.links[key]!)}
                        {...(key === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                        className="flex h-12 items-center gap-2.5 rounded-full border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-white hover:bg-white hover:text-black"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-white/45">Links will appear here once they&apos;re added.</p>
              )}
            </section>
          </div>
        </div>

        {/* Prev / next */}
        <nav aria-label="More members" className="mt-24 grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 sm:grid-cols-2">
          <Link href={`/members/${prev.id}`} className="group bg-black p-7 transition-colors hover:bg-panel sm:p-9">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              <ArrowLeft className="h-3.5 w-3.5" /> Previous
            </p>
            <p className="mt-4 text-2xl font-bold tracking-[-0.03em] group-hover:text-violet-soft">{prev.name}</p>
            <p className="mt-1 text-sm text-white/50">{prev.role}</p>
          </Link>
          <Link href={`/members/${next.id}`} className="group bg-black p-7 text-left transition-colors hover:bg-panel sm:p-9 sm:text-right">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 sm:justify-end">
              Next <ArrowRight className="h-3.5 w-3.5" />
            </p>
            <p className="mt-4 text-2xl font-bold tracking-[-0.03em] group-hover:text-violet-soft">{next.name}</p>
            <p className="mt-1 text-sm text-white/50">{next.role}</p>
          </Link>
        </nav>
      </div>
    </div>
  );
}
