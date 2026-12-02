// Education.tsx: one card per degree (newest first)
// Top row: icon on the left, dates on the right. Then degree, university, GPA and coursework tags
import { FaGraduationCap } from "react-icons/fa6";
import { education } from "@/data/portfolio";
import { RevealGroup, RevealHeading, RevealItem } from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-8 sm:py-10">
      <RevealHeading title="Education" />

      {/* 1 column on phones and tablets, 2 side by side on desktop */}
      <RevealGroup className="grid gap-6 lg:grid-cols-2">
        {education.map((d) => (
          <RevealItem key={d.degree} className="h-full">
            <article className="card flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="icon-badge" aria-hidden="true">
                  <FaGraduationCap className="h-5 w-5" />
                </span>
                <p className="flex items-center gap-2 pt-2 font-mono text-xs sm:text-sm">
                  {d.current && (
                    <span
                      className="status-pill status-dot-only"
                      aria-hidden="true"
                    >
                      <span className="status-pulse" />
                    </span>
                  )}
                  {d.years}
                </p>
              </div>

              <h3 className="mt-4 text-lg font-semibold sm:text-xl">
                {d.degree}
              </h3>
              {d.school && (
                <p className="mt-1 text-sm sm:text-base">
                  <strong>{d.school}</strong>
                </p>
              )}

              {/* Major sits under the university. No major (Masters): keep an invisible line on
                  desktop so both cards line up (GPA and coursework start at the same height) */}
              {d.major ? (
                <p className="mt-0.5 text-sm sm:text-base">{d.major}</p>
              ) : (
                <p
                  className="mt-0.5 hidden text-sm sm:text-base lg:invisible lg:block"
                  aria-hidden="true"
                >
                  &nbsp;
                </p>
              )}

              {d.gpa && (
                <p className="highlight mt-3 text-sm font-semibold sm:text-base">
                  GPA {d.gpa}
                  {d.grade && <> · {d.grade}</>}
                </p>
              )}

              {/* Coursework: rounded tags */}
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
