// /experience page: every job on the timeline (design to be refined later)
import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa6";
import JobEntry from "@/components/JobEntry";
import { RevealGroup, RevealHeading, RevealItem } from "@/components/Reveal";
import { jobs } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience | Razat Siwakoti",
};

export default function ExperiencePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10 sm:py-14">
      <Link
        href="/"
        className="nav-link-back mb-8 inline-flex items-center gap-2 text-sm"
      >
        <FaArrowLeft className="h-3.5 w-3.5" />
        Back home
      </Link>

      <RevealHeading title="All Experience" />

      <RevealGroup className="timeline relative space-y-8 pl-8 sm:pl-10">
        {jobs.map((job) => (
          <RevealItem key={job.company + job.role} className="relative">
            <JobEntry job={job} />
          </RevealItem>
        ))}
      </RevealGroup>
    </main>
  );
}
