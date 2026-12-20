/**
 * Central site configuration. Edit the values here (or set the env vars in
 * .env.local) — nothing else in the codebase hardcodes team details.
 */

const env = (value: string | undefined) => {
  const v = value?.trim();
  return v ? v : undefined;
};

export const site = {
  name: "DevZen",
  shortName: "DevZen",
  tagline: "Classmates building things that matter.",
  description:
    "A team of classmates learning, building and shipping real products together — starting with Smart India Hackathon, aiming far beyond it.",
  url: env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000",
  /** The year the team actually started. Configure via NEXT_PUBLIC_TEAM_START_YEAR. */
  startYear: Number(env(process.env.NEXT_PUBLIC_TEAM_START_YEAR)) || 2026,
  formspreeEndpoint: env(process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT),
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  socials: {
    github: env(process.env.NEXT_PUBLIC_TEAM_GITHUB),
    linkedin: env(process.env.NEXT_PUBLIC_TEAM_LINKEDIN),
    instagram: env(process.env.NEXT_PUBLIC_TEAM_INSTAGRAM),
    x: env(process.env.NEXT_PUBLIC_TEAM_X),
  },
} as const;

export type SocialKey = keyof typeof site.socials;

export const navItems = [
  { label: "Home", href: "/", section: "home" },
  { label: "Work", href: "/#work", section: "work" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "About", href: "/about", section: null },
  { label: "Contact", href: "/contact", section: null },
] as const;
