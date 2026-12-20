import Link from "next/link";
import Logo from "./ui/Logo";
import Fillet from "./ui/Fillet";
import Button from "./ui/Button";
import BackToTop from "./BackToTop";
import { MailIcon, socialIcons, socialLabels } from "./ui/Icons";
import { site, type SocialKey } from "@/lib/site";

const learn = [
  { label: "About", href: "/about" },
  { label: "Our story", href: "/about#story" },
  { label: "Our approach", href: "/about#approach" },
  { label: "Our journey", href: "/about#journey" },
];

const explore = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Team", href: "/#team" },
  { label: "Contact", href: "/contact" },
];

const R = 24;

export default function Footer() {
  const socials = (Object.keys(site.socials) as SocialKey[]).filter((k) => site.socials[k]);
  const year = new Date().getFullYear();

  return (
    <footer className="px-3 pb-3 pt-24 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[28px] bg-panel sm:rounded-[36px]">
        {/* Top-right notch: back to top */}
        <div className="absolute right-0 top-0 z-10 hidden rounded-bl-[24px] bg-black pb-2 pl-3 sm:block">
          <div className="relative pr-0 pt-3">
            <BackToTop />
          </div>
          <Fillet size={R} className="text-black" style={{ right: "100%", top: 0 }} />
          <Fillet size={R} className="text-black" style={{ right: 0, top: "100%" }} />
        </div>

        {/* Left rail: socials */}
        {socials.length > 0 && (
          <div className="absolute left-0 top-0 z-10 hidden rounded-br-[28px] bg-black pb-4 pr-3 pt-5 lg:block">
            <ul className="flex flex-col gap-3 pl-5">
              {socials.map((key) => {
                const Icon = socialIcons[key];
                return (
                  <li key={key}>
                    <a
                      href={site.socials[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialLabels[key]}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-violet hover:text-white"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
            <Fillet size={R} flip="x" className="text-black" style={{ left: "100%", top: 0 }} />
            <Fillet size={R} flip="x" className="text-black" style={{ left: 0, top: "100%" }} />
          </div>
        )}

        <div className="container-x px-6 pb-8 pt-14 sm:px-10 lg:pt-20">
          <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr_1fr_1fr] lg:gap-10">
            <div>
              <Logo />
              <p className="mt-3 max-w-xs text-sm text-white/60">{site.tagline}</p>
              <h2 className="display mt-10 text-[clamp(2.2rem,4.2vw,3.4rem)] text-white">
                Got an idea?
                <br />
                Let&apos;s build it.
              </h2>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="/contact">Start a conversation</Button>
                <p className="text-xs leading-snug text-white/50">
                  <span className="block font-semibold text-white/80">Open to collaboration</span>
                  Hackathons, projects, learning
                </p>
              </div>
            </div>

            <nav aria-label="Learn">
              <h3 className="eyebrow">Learn</h3>
              <ul className="mt-5 space-y-3 text-[15px] text-white/80">
                {learn.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-violet-soft">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Explore">
              <h3 className="eyebrow">Explore</h3>
              <ul className="mt-5 space-y-3 text-[15px] text-white/80">
                {explore.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-violet-soft">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="eyebrow">Get in touch</h3>
              <ul className="mt-5 space-y-3 text-[15px] text-white/80">
                <li>
                  <Link href="/contact" className="flex items-center gap-2.5 transition-colors hover:text-violet-soft">
                    <MailIcon className="h-4 w-4" /> Send a message
                  </Link>
                </li>
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 transition-colors hover:text-violet-soft">
                      <MailIcon className="h-4 w-4" /> {site.email}
                    </a>
                  </li>
                )}
                {socials.map((key) => {
                  const Icon = socialIcons[key];
                  return (
                    <li key={key}>
                      <a
                        href={site.socials[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 transition-colors hover:text-violet-soft"
                      >
                        <Icon className="h-4 w-4" /> {socialLabels[key]}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Oversized statement */}
          <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20">
            <p
              aria-label={`Building since ${site.startYear}`}
              className="select-none overflow-hidden whitespace-nowrap font-black uppercase leading-[0.86] tracking-[-0.05em] text-[#e8e8e8] text-[clamp(2.6rem,10.6vw,10rem)]"
            >
              <span aria-hidden="true" className="block">Building since</span>
              <span aria-hidden="true" className="block">{site.startYear}</span>
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="font-semibold text-white/80">{site.name}</span> · © {year} All rights reserved
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {socials.length > 0 && (
                <ul className="flex items-center gap-4 lg:hidden">
                  {socials.map((key) => {
                    const Icon = socialIcons[key];
                    return (
                      <li key={key}>
                        <a href={site.socials[key]} target="_blank" rel="noopener noreferrer" aria-label={socialLabels[key]} className="hover:text-white">
                          <Icon className="h-[18px] w-[18px]" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
              <Link href="/contact#privacy" className="hover:text-white">Privacy</Link>
              <Link href="/about" className="hover:text-white">About</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
