// Experience.tsx: "open to work" card, then the first 3 jobs on a vertical timeline
// "View all experience" link (right of the heading) opens /experience
import Link from "next/link";
import { FaBriefcase, FaLocationDot } from "react-icons/fa6";
import { jobs, openToWork } from "@/data/portfolio";
import JobEntry from "./JobEntry";
import { RevealGroup, RevealHeading, RevealItem } from "./Reveal";

const SHOWN = 3; // how many jobs appear on the home page

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-8 sm:py-10">
      <RevealHeading
        title="Experience"
        action={
          <Link href="/experience" className="view-all">
            View all experience <span aria-hidden="true">→</span>
          </Link>
        }
      />

      {/* Timeline: the line on the left, each entry has a dot on it */}
      <RevealGroup className="timeline relative space-y-8 pl-8 sm:pl-10">
        {/* Open to work */}
        <RevealItem className="relative">
          <span
            className="timeline-dot timeline-dot--live"
            aria-hidden="true"
          />
          <div className="card p-5 sm:p-6">
            <p className="status-pill">
              <span className="status-pulse" aria-hidden="true" />
              {openToWork.title}
            </p>
            <h3 className="mt-3 text-lg font-semibold sm:text-xl">
              {openToWork.headline}
            </h3>
            <p className="mt-2 flex items-center gap-2 text-sm sm:text-base">
              <FaLocationDot className="h-3.5 w-3.5 shrink-0" />
              {openToWork.location}
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm sm:text-base">
              <FaBriefcase className="h-3.5 w-3.5 shrink-0" />
              {openToWork.workTypes}
            </p>
          </div>
        </RevealItem>

        {/* Jobs */}
        {jobs.slice(0, SHOWN).map((job) => (
          <RevealItem key={job.company + job.role} className="relative">
            <JobEntry job={job} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
