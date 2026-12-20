import {
  siNextdotjs,
  siReact,
  siTypescript,
  siJavascript,
  siNodedotjs,
  siExpress,
  siMongodb,
  siPostgresql,
  siTailwindcss,
  siGsap,
  siFramer,
  siGit,
  siGithub,
  siFigma,
  siDocker,
  siVercel,
  siThreedotjs,
  siPostman,
} from "simple-icons";

export type Technology = {
  name: string;
  path: string;
  /** Original brand color, used on hover. Falls back to white if too dark to see. */
  color: string;
};

/** Relative luminance (0–1) of a hex color without the #. */
function luminance(hex: string) {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const make = (icon: { title: string; path: string; hex: string }, name = icon.title): Technology => ({
  name,
  path: icon.path,
  color: luminance(icon.hex) < 0.12 ? "#ffffff" : `#${icon.hex}`,
});

export const technologies: Technology[] = [
  make(siNextdotjs, "Next.js"),
  make(siReact, "React"),
  make(siTypescript, "TypeScript"),
  make(siJavascript, "JavaScript"),
  make(siNodedotjs, "Node.js"),
  make(siExpress, "Express.js"),
  make(siMongodb, "MongoDB"),
  make(siPostgresql, "PostgreSQL"),
  make(siTailwindcss, "Tailwind CSS"),
  make(siGsap, "GSAP"),
  make(siFramer, "Framer Motion"),
  make(siThreedotjs, "Three.js"),
  make(siGit, "Git"),
  make(siGithub, "GitHub"),
  make(siFigma, "Figma"),
  make(siDocker, "Docker"),
  make(siVercel, "Vercel"),
  make(siPostman, "Postman"),
];
