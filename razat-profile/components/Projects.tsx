// Projects.tsx: the first 3 project cards. "View all projects" link (right of the heading) opens /projects
import Link from "next/link";
import { projects } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
import { RevealGroup, RevealHeading, RevealItem } from "./Reveal";

const SHOWN = 3; // how many cards appear on the home page

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-8 sm:py-10">
      <RevealHeading
        title="Projects"
        action={
          <Link href="/projects" className="view-all">
            View all projects <span aria-hidden="true">→</span>
          </Link>
        }
      />

      {/* 1 column on phones, 2 on tablets, 3 on desktop */}
      <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, SHOWN).map((p) => (
          <RevealItem key={p.name} className="h-full">
            <ProjectCard p={p} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
