// Experience.tsx: "open to work" card, then work history on a vertical timeline
import { FaBriefcase, FaLocationDot } from "react-icons/fa6";
import { jobs, openToWork } from "@/data/portfolio";
import { RevealGroup, RevealHeading, RevealItem } from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-16 sm:py-20">
      <RevealHeading index="01" title="Experience" />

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
        {jobs.map((job) => (
          <RevealItem key={job.company + job.role} className="relative">
            <span className="timeline-dot" aria-hidden="true" />
            <div className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold sm:text-xl">{job.role}</h3>
                {job.dates && (
                  <span className="font-mono text-xs sm:text-sm">
                    {job.dates}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm sm:text-base">
                <strong>{job.company}</strong> · {job.location}
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm sm:text-base">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
