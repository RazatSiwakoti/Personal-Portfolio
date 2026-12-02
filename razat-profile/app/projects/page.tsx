// /projects page: every project in one grid (design to be refined later)
import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa6";
import ProjectCard from "@/components/ProjectCard";
import { RevealGroup, RevealHeading, RevealItem } from "@/components/Reveal";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects | Razat Siwakoti",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10 sm:py-14">
      <Link
        href="/"
        className="nav-link-back mb-8 inline-flex items-center gap-2 text-sm"
      >
        <FaArrowLeft className="h-3.5 w-3.5" />
        Back home
      </Link>

      <RevealHeading title="All Projects" />

      <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <RevealItem key={p.name} className="h-full">
            <ProjectCard p={p} />
          </RevealItem>
        ))}
      </RevealGroup>
    </main>
  );
}
