/**
 * Team members. Adding a person = adding an object here; the ribbon on the home
 * page and the /members/[memberId] page are generated from this list.
 *
 * Everything below is PLACEHOLDER content. Replace names, roles, bios, skills and
 * links with real details. Leave `photo` undefined to show an initials tile, or
 * drop an image into /public/members and set e.g. photo: "/members/jane.jpg".
 * Social links are optional — omitted links are simply not rendered.
 */

export type Member = {
  id: string;
  name: string;
  role: string;
  photo?: string;
  bio: string[];
  skills: string[];
  links: {
    portfolio?: string;
    linkedin?: string;
    github?: string;
    x?: string;
    instagram?: string;
    email?: string;
  };
};

export const members: Member[] = [
  {
    id: "aamna",
    name: "Aamna",
    role: "Design Engineer",
    bio: [
      "Placeholder bio. Describe what this teammate focuses on — interfaces, animations, accessibility, or something else entirely.",
      "Add a line about what they are currently learning or a project they are proud of.",
    ],
    skills: ["HTML"],
    links: {linkedin: "https://www.linkedin.com/in/aamna-khatoon-5216a4456/"},
  },
  {
    id: "abhishek",
    name: "Abhishek",
    role: "Full Stack Developer",
    bio: [
      "Placeholder bio. Write two or three honest sentences about who this person is, what they enjoy building, and what they want to learn next.",
      "Mention real strengths and real interests — there's no need to exaggerate. A short, genuine bio reads better than a long, polished one.",
    ],
    skills: ["Leadership", "MERN", "TypeScript", "Next.js", "C++"],
    links: {
      linkedin: "https://www.linkedin.com/in/abhishek-gupta-043451383/",
      github: "https://github.com/abhisoftdev548-sudo",
      portfolio: "https://robotic-portfolio-eta.vercel.app/"
    },
  },
  
  {
    id: "anuj",
    name: "Anuj",
    role: "Frontend Developer",
    bio: [
      "Placeholder bio. Describe the APIs, databases or services this person likes working on.",
      "Add a line about how they approach problems and what they want to get better at.",
    ],
    skills: ["HTML"],
    links: {linkedin: "https://www.linkedin.com/in/anuj-omre-441025396/"},
  },
  {
    id: "hukum",
    name: "Hukum",
    role: "AI Engineer",
    bio: [
      "Placeholder bio. Describe how this teammate moves between the interface and the server.",
      "Add a line about the kind of products they want to build.",
    ],
    skills: ["Python", "HTML"],
    links: {linkedin: "https://www.linkedin.com/in/hukum-singh-3517a5402/"},
  },
  {
    id: "naincy",
    name: "Naincy",
    role: "Full Stack Developer",
    bio: [
      "Placeholder bio. Describe the design work this person enjoys — research, wireframes, visual systems or prototypes.",
      "Add a line about how they work with developers on the team.",
    ],
    skills: ["HTML"],
    links: {linkedin: "https://www.linkedin.com/in/naincy-vishwakarma-5206a7456/"},
  },
  {
    id: "shrishti",
    name: "Shrishti",
    role: "Full Stack Developer",
    bio: [
      "Placeholder bio. Describe the algorithmic, infrastructure or tooling work this teammate cares about.",
      "Add a line about what they want to learn through the team's projects.",
    ],
    skills: ["HTML", "CSS", "JavaScript"],
    links: {linkedin: "https://www.linkedin.com/in/shrishti-jain-566423324/", portfolio: "https://shrishtij946-arch.github.io/shrishti-portfolio/"},
  },
];

export const getMember = (id: string) => members.find((m) => m.id === id);

export const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
