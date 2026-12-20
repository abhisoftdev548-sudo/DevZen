/**
 * Selected work. Add, remove or reorder objects — the showcase adapts.
 *
 * These entries are PLACEHOLDERS. Replace titles, descriptions and links with
 * real projects. If `liveUrl` / `githubUrl` are omitted, the buttons render in a
 * disabled "soon" state instead of linking nowhere.
 *
 * `preview` drives the large typographic preview card. To use a real screenshot
 * instead, add `image: "/projects/my-project.png"` (served via next/image).
 */

export type ProjectPreview = {
  headline: string;
  /** Tailwind-free colors so the card can be any brand color. */
  background: string;
  foreground: string;
};

export type Project = {
  id: string;
  title: string;
  categories: string[];
  description: string;
  year: string;
  meta: string;
  preview: ProjectPreview;
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    id: "project-one",
    title: "Hackathon Prototype",
    categories: ["Web App", "SIH"],
    description:
      "Placeholder. A working prototype built for a Smart India Hackathon problem statement — describe the problem, the approach and what the team learned.",
    year: "2026",
    meta: "Next.js · Node.js · MongoDB",
    preview: { headline: "Hackathon prototype", background: "#efefec", foreground: "#5b3fe0" },
  },
  {
    id: "project-two",
    title: "Learning Tracker",
    categories: ["Productivity", "Full Stack"],
    description:
      "Placeholder. A tool the team uses to plan study sessions and track progress together — explain what it does and who it is for.",
    year: "2026",
    meta: "React · Express.js · PostgreSQL",
    preview: { headline: "Learn together", background: "#7c5cff", foreground: "#ffffff" },
  },
  {
    id: "project-three",
    title: "Resource Hub",
    categories: ["Community", "Frontend"],
    description:
      "Placeholder. A curated hub of learning resources, organised by topic — describe how it is structured and how teammates contribute.",
    year: "2026",
    meta: "Next.js · Tailwind CSS",
    preview: { headline: "Resource hub", background: "#ffffff", foreground: "#000000" },
  },
  {
    id: "project-four",
    title: "Open Source Starter",
    categories: ["Tooling", "Open Source"],
    description:
      "Placeholder. A starter template the team reuses for new projects — explain what is included and why it saves time.",
    year: "2026",
    meta: "TypeScript · GitHub Actions",
    preview: { headline: "Starter kit", background: "#1c1c1c", foreground: "#a592ff" },
  },
];
