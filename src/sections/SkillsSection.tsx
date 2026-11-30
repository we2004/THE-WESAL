import { useRef } from "react"
import GrainOverlay from "../components/GrainOverlay"
import SkillTile from "../components/skills/SkillTile"
import { skillCategories } from "../data/skills"
import useSkillsEntranceAnimation from "../hooks/useSkillsEntranceAnimation"

function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useSkillsEntranceAnimation(sectionRef)

  return (
    <section
      ref={sectionRef}
      aria-labelledby="skills-title"
      className="relative isolate min-h-svh overflow-x-clip bg-warm-earth text-deep-slate"
    >
      <GrainOverlay opacity={0.24} />
      <div className="relative z-10 mx-auto w-full max-w-[112rem] px-4 py-[4.5svh] xs:px-6 md:px-8 xl:px-12 2xl:px-16">
        <header>
          <p
            data-skills-marker
            className="m-0 text-[clamp(0.625rem,0.8vw,0.875rem)] font-light tracking-[0.16em]"
          >
            //03
          </p>
          <h2
            id="skills-title"
            className="mt-[0.12em] whitespace-nowrap font-display text-[clamp(2rem,7.8vw,7.5rem)] leading-[0.82] tracking-[-0.085em]"
          >
            <span>WESAL</span> <span className="text-warm-ivory">USES</span>
          </h2>
        </header>
        <div className="mt-[clamp(1.5rem,4svh,3.25rem)]">
          {skillCategories.map(({ title, skills }, index) => {
            const titleId = `skills-category-${index + 1}`

            return (
              <div
                key={title}
                className="grid gap-4 border-t border-deep-slate/30 py-[clamp(1rem,2.4svh,1.5rem)] md:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] md:items-center lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)]"
              >
                <div data-skills-category>
                  <p
                    aria-hidden="true"
                    className="mb-1 text-xs font-light tracking-[0.16em]"
                  >
                    {String(index + 1).padStart(2, "0")} /
                  </p>
                  <h3
                    id={titleId}
                    className="text-[clamp(1.375rem,2.25vw,2.375rem)] leading-tight font-light tracking-[-0.045em]"
                  >
                    {title}
                  </h3>
                </div>
                <ul
                  aria-labelledby={titleId}
                  role="list"
                  className="flex min-w-0 flex-wrap gap-x-[clamp(0.75rem,1.4vw,1.375rem)] gap-y-4 px-1.5"
                >
                  {skills.map((skill) => (
                    <SkillTile
                      key={skill.name}
                      skill={skill}
                    />
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
