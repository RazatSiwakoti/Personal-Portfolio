// Education.tsx: one card per degree (newest first), with coursework tags
import { FaGraduationCap } from "react-icons/fa6";
import { education } from "@/data/portfolio";
import { RevealGroup, RevealHeading, RevealItem } from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-16 sm:py-20">
      <RevealHeading index="02" title="Education" />

      {/* 1 column on phones and tablets, 2 side by side on desktop */}
      <RevealGroup className="grid gap-6 lg:grid-cols-2">
        {education.map((d) => (
          <RevealItem key={d.degree} className="h-full">
            <article className="card flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="icon-badge" aria-hidden="true">
                  <FaGraduationCap className="h-5 w-5" />
                </span>
                {d.current && <span className="status-pill">Current</span>}
              </div>

              <h3 className="mt-4 text-lg font-semibold sm:text-xl">
                {d.degree}
              </h3>
              {d.major && (
                <p className="mt-0.5 text-sm sm:text-base">{d.major}</p>
              )}
              {d.school && (
                <p className="mt-1 text-sm sm:text-base">
                  <strong>{d.school}</strong>
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs sm:text-sm">
                <span>{d.years}</span>
                {d.gpa && <span>GPA {d.gpa}</span>}
              </div>

              {d.coursework.length > 0 && (
                <div className="mt-5">
                  <p className="text-xs font-semibold tracking-wider uppercase">
                    Relevant coursework
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {d.coursework.map((c) => (
                      <li key={c} className="tag">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
