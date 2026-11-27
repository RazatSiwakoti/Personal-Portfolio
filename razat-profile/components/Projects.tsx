// Projects.tsx: grid of project cards (picture, name, description, tech logos, links)
// Cards without a picture get a placeholder with the project's initials
import Image from "next/image";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { projects } from "@/data/portfolio";
import { RevealGroup, RevealHeading, RevealItem } from "./Reveal";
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

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-16 sm:py-20">
      <RevealHeading index="04" title="Projects" />

      {/* 1 column on phones, 2 on tablets, 3 on desktop */}
      <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <RevealItem key={p.name} className="h-full">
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
                <p className="mt-2 flex-1 text-sm leading-relaxed">
                  {p.description}
                </p>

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
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
