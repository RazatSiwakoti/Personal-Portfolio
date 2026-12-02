// JobEntry.tsx: one job on the Experience timeline (dot + card)
// Used on the home page (first 3 jobs) and on the /experience page (all of them)
import type { Job } from "@/data/portfolio";

export default function JobEntry({ job }: { job: Job }) {
  return (
    <>
      <span className="timeline-dot" aria-hidden="true" />
      <div className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg font-semibold sm:text-xl">{job.role}</h3>
          {job.dates && (
            <span className="font-mono text-xs sm:text-sm">{job.dates}</span>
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
    </>
  );
}
