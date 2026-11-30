import { useId, useRef, useState } from "react"
import GrainOverlay from "../components/GrainOverlay"
import ExperienceArtwork from "../components/experience/ExperienceArtwork"
import useExperienceEntranceAnimation from "../hooks/useExperienceEntranceAnimation"

const experiences = [
  {
    role: "DEVELOPER",
    number: "01",
    organization: "Google Developer Group on Campus",
    affiliation: "University of Jeddah",
    background: "bg-deep-slate",
    accent: "text-warm-earth",
    description: [
      "Contributed to the design and development of the community website interfaces."
    ]
  },
  {
    role: "INSTRUCTOR",
    number: "02",
    organization: "NYWTECK",
    background: "bg-burnt-ochre",
    accent: "text-warm-ivory",
    description: [
      "Delivered a two-week Frontend Foundations bootcamp covering HTML, CSS, and JavaScript to beginners.",
      "Guided participants through building a responsive landing page and introduced practical frontend development workflows and tools."
    ]
  }
]

function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selected, setSelected] = useState(0)
  const panelId = useId()
  useExperienceEntranceAnimation(sectionRef)

  return (
    <section
      ref={sectionRef}
      aria-labelledby="experience-title"
      className="relative isolate min-h-svh overflow-x-clip bg-warm-ivory text-deep-slate"
    >
      <GrainOverlay />
      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-[112rem] flex-col px-4 py-[4.5svh] xs:px-6 md:px-8 xl:px-12 2xl:px-16">
        <header>
          <p
            data-experience-heading
            className="text-[clamp(0.625rem,0.8vw,0.875rem)] font-light tracking-[0.16em]"
          >
            //04
          </p>
          <h2
            id="experience-title"
            data-experience-heading
            className="mt-[0.12em] whitespace-nowrap font-display text-[clamp(2rem,7.8vw,7.5rem)] leading-[0.82] tracking-[-0.085em]"
          >
            EXPERIENCE<span className="text-burnt-ochre">.</span>
          </h2>
        </header>
        <div className="mt-[clamp(2rem,4svh,3.25rem)] grid flex-1 gap-y-6 md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-[clamp(1.75rem,4vw,5rem)]">
          <div className="@container min-w-0 self-start">
            {experiences.map(({ role, number }, index) => (
              <button
                key={role}
                type="button"
                data-experience-selector
                aria-pressed={index === selected}
                aria-controls={panelId}
                onClick={() => setSelected(index)}
                className="group relative block w-full cursor-pointer border-b border-deep-slate/25 py-[clamp(1rem,3svh,2rem)] text-start text-deep-slate/70 hover:text-deep-slate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burnt-ochre aria-pressed:border-burnt-ochre aria-pressed:text-deep-slate motion-safe:transition-colors motion-safe:duration-400"
              >
                <span className="mb-2 block text-xs font-medium tracking-[0.18em]">
                  {number} / FRONTEND
                </span>
                <span className="block pe-7 font-display text-[min(13cqi,clamp(2rem,4.8vw,6rem))] leading-none tracking-[-0.075em]">
                  {role}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute end-0 top-[clamp(1rem,3svh,2rem)] text-lg text-burnt-ochre opacity-0 group-aria-pressed:opacity-100 motion-safe:transition-opacity motion-safe:duration-400"
                >
                  ↗
                </span>
              </button>
            ))}
          </div>

          <div
            id={panelId}
            data-experience-panel
            className={`relative isolate grid min-w-0 overflow-hidden text-warm-ivory md:col-start-2 md:row-span-2 md:row-start-1 motion-safe:transition-colors motion-safe:duration-400 ${experiences[selected].background}`}
          >
            {experiences.map(
              (
                {
                  role,
                  number,
                  organization,
                  affiliation,
                  accent,
                  description
                },
                index
              ) => (
                <article
                  key={role}
                  aria-hidden={index !== selected}
                  className="col-start-1 row-start-1 px-[clamp(1.25rem,4vw,4rem)] pt-[clamp(1.5rem,5svh,4rem)] pb-[clamp(5rem,13svh,9rem)] aria-hidden:pointer-events-none aria-hidden:select-none aria-hidden:opacity-0 motion-safe:transition-opacity motion-safe:duration-400"
                >
                  <p
                    className={`border-b border-warm-ivory/35 pb-4 text-xs font-medium tracking-[0.2em] ${accent}`}
                  >
                    {number} / EXPERIENCE
                  </p>
                  <h3 className="mt-[clamp(1.75rem,5svh,4.5rem)] font-display text-[clamp(1.625rem,3.15vw,3.75rem)] leading-[1.05] tracking-[-0.05em]">
                    {organization}
                  </h3>
                  {affiliation && (
                    <p
                      className={`mt-2 text-base font-medium md:text-lg ${accent}`}
                    >
                      {affiliation}
                    </p>
                  )}
                  <div className="mt-6 max-w-[37ch] space-y-3 text-base leading-relaxed font-light">
                    {description.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              )
            )}
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 260 62"
              className="pointer-events-none absolute end-0 bottom-3 w-2/3 max-w-[21rem] fill-none stroke-warm-ivory/35"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M2 57 C35 54 53 27 92 26 S155 50 184 42 C208 35 210 11 258 6"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <ExperienceArtwork />
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
