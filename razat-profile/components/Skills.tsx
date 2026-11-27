// Skills.tsx: one slowly scrolling row of logos per group (Languages, Frameworks, Tools)
// Rows alternate direction and pause while hovered. The scrolling itself is CSS (see "SKILLS" in globals.css)
import { skillGroups } from "@/data/portfolio";
import { Reveal, RevealHeading } from "./Reveal";
import { TECH_ICONS } from "./techIcons";

function SkillPill({ name }: { name: string }) {
  const entry = TECH_ICONS[name];
  const Icon = entry?.icon;
  return (
    <li className="skill-pill">
      {Icon && (
        <Icon className="h-5 w-5 shrink-0" style={{ color: entry.color }} />
      )}
      <span>{name}</span>
    </li>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-16 sm:py-20">
      <RevealHeading index="03" title="Skills" />

      <div className="space-y-8">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.1}>
            {/* Group name: above the row on phones, to the left on desktop */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
              <h3 className="text-sm font-semibold tracking-wider uppercase lg:w-44 lg:shrink-0">
                {group.title}
              </h3>

              {/* The list is shown twice so the loop has no gap. Odd rows scroll the other way */}
              <div className="marquee min-w-0 flex-1">
                <div
                  className={`marquee-track ${i % 2 === 1 ? "marquee-track--reverse" : ""}`}
                >
                  <ul className="marquee-list">
                    {group.skills.map((s) => (
                      <SkillPill key={s} name={s} />
                    ))}
                  </ul>
                  <ul className="marquee-list marquee-copy" aria-hidden="true">
                    {group.skills.map((s) => (
                      <SkillPill key={s} name={s} />
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
