import dynamic from "next/dynamic";
import Hero from "@/components/Hero/Hero";
import TechStack from "@/components/TechStack/TechStack";

// Below-the-fold sections ship in their own chunks (still server-rendered).
const ProjectShowcase = dynamic(() => import("@/components/ProjectShowcase/ProjectShowcase"));
const TeamMembers = dynamic(() => import("@/components/TeamMembers/TeamMembers"));

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProjectShowcase />
      <TechStack />
      <TeamMembers />
    </>
  );
}
