// ProjectCard.tsx: one project card (picture, name, description, tech logos, links)
// Used on the home page (first 3) and on the /projects page (all of them)
import Image from "next/image";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import type { Project } from "@/data/portfolio";
import { TECH_ICONS } from "./techIcons";

// "Phishing Detection" -> "PD", one-word names use the first two letters: "EduGuard" -> "ED"
function initials(name: string) {
  const words = name.split(" ");
  if (words.length === 1) return name.slice(0, 2).toUpperCase();
  return words
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card project-card flex h-full flex-col overflow-hidden">
      {/* Picture (or placeholder) */}
      <div className="project-media relative aspect-[16/10] overflow-hidden">
        {p.image ? (
          <Image
            src={p.image}
            alt={`${p.name} screenshot`}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            className="project-img object-cover"
          />
        ) : (
          <div className="project-placeholder" aria-hidden="true">
            <span>{initials(p.name)}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold">{p.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed">{p.description}</p>

        {/* Bottom row: tech logos on the left, links on the right */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/10 pt-4 dark:border-white/10">
          <ul className="flex flex-wrap items-center gap-2.5">
            {p.tech.map((t) => {
              const entry = TECH_ICONS[t];
              if (!entry) return null;
              const Icon = entry.icon;
              return (
                <li key={t} title={t}>
                  <Icon
                    className="h-5 w-5"
                    style={{ color: entry.color }}
                    aria-label={t}
                  />
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-3">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} on GitHub`}
                className="social-link"
                style={{ "--brand": "#6e7681" } as React.CSSProperties}
              >
                <FaGithub className="h-5 w-5" />
              </a>
            )}
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} live site`}
                className="social-link"
                style={{ "--brand": "#155e75" } as React.CSSProperties}
              >
                <FaArrowUpRightFromSquare className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
