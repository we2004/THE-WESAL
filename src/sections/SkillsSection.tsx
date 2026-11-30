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
      className="relative isolate min-h-svh overflow-x-clip bg-dusty-blue text-deep-slate"
    >
      <GrainOverlay opacity={0.24} />
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 290 190"
        className="pointer-events-none absolute end-4 bottom-2 z-0 w-[clamp(8rem,22vw,18rem)]"
        fill="none"
        stroke="var(--color-deep-slate)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
        opacity="0.5"
      >
        <path
          d="M0 0 C13 -38 -13 -72 -7 -105 C-40 -102 -52 -126 -34 -132 C-19 -136 -10 -119 -7 -105 C-20 -135 -10 -157 5 -151 C20 -143 7 -118 -7 -105 C11 -126 41 -126 40 -111 C39 -98 11 -99 -7 -105"
          transform="translate(28 184) scale(.34)"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 0 C12 -31 16 -65 10 -98 C32 -126 67 -142 65 -127 C62 -103 33 -90 10 -98 C19 -164 -14 -216 -11 -286 C-42 -280 -75 -301 -61 -313 C-46 -326 -25 -301 -11 -286 C-25 -317 -9 -350 9 -342 C26 -332 7 -300 -11 -286 C20 -307 55 -306 56 -291 C54 -275 11 -277 -11 -286"
          transform="translate(130 184) scale(.32)"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 0 C12 -45 3 -98 -12 -145 C-47 -155 -67 -189 -12 -145 C-28 -202 -28 -238 -13 -272 C9 -307 65 -329 60 -310 C49 -282 14 -268 -13 -272 C-2 -319 17 -345 39 -372 C-9 -377 -56 -406 -39 -420 C-21 -438 15 -410 39 -372 C19 -412 38 -459 64 -449 C92 -435 65 -394 39 -372 C75 -397 113 -391 114 -374 C113 -356 73 -360 39 -372"
          transform="translate(235 184) scale(.3)"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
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
                className="grid gap-4 py-[clamp(1rem,2.4svh,1.5rem)] md:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] md:items-center lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)]"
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
                    className="font-display text-[clamp(1.375rem,2.25vw,2.375rem)] leading-tight tracking-[-0.045em] uppercase"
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
