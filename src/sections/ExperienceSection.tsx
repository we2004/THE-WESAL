import { useRef } from "react"
import GrainOverlay from "../components/GrainOverlay"
import useExperienceEntranceAnimation from "../hooks/useExperienceEntranceAnimation"

const experiences = [
  {
    role: "DEVELOPER",
    roleColor: "text-deep-slate",
    organization: "Google Developer Group on Campus — University of Jeddah",
    organizationColor: "text-burnt-ochre",
    description: [
      "Contributed to the design and development of the community website interfaces."
    ]
  },
  {
    role: "INSTRUCTOR",
    roleColor: "text-burnt-ochre",
    organization: "NYWTECK",
    organizationColor: "text-deep-slate",
    description: [
      "Delivered a two-week Frontend Foundations bootcamp covering HTML, CSS, and JavaScript to beginners.",
      "Guided participants through building a responsive landing page and introduced practical frontend development workflows and tools."
    ]
  }
]

function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useExperienceEntranceAnimation(sectionRef)

  return (
    <section
      ref={sectionRef}
      aria-labelledby="experience-title"
      className="relative isolate min-h-dvh bg-warm-ivory text-deep-slate"
    >
      <GrainOverlay />
      <div className="relative z-10 mx-auto w-full max-w-[112rem] px-4 py-10 xs:px-6 md:px-8 lg:py-[clamp(3rem,6dvh,4rem)] xl:px-12 2xl:px-16">
        <div className="@container">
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
          <div className="mt-[clamp(2.5rem,6vw,5rem)]">
            {experiences.map(
              ({
                role,
                roleColor,
                organization,
                organizationColor,
                description
              }) => (
                <article
                  key={role}
                  data-experience-entry
                  className="border-t border-deep-slate/30 py-8"
                >
                  <p
                    data-experience-label
                    className="mb-3 text-xs font-light tracking-[0.2em] uppercase md:text-sm"
                  >
                    FRONTEND
                  </p>
                  <h3
                    data-experience-role
                    className={`font-display text-[clamp(3rem,9vw,9rem)] leading-[0.87] tracking-[-0.07em] wrap-anywhere max-xs:text-[min(clamp(3rem,9vw,9rem),14.5cqi)] ${roleColor}`}
                  >
                    {role}
                  </h3>
                  <div className="mt-5 max-w-[850px] space-y-3 font-sans text-base leading-relaxed font-light md:mt-6">
                    <p
                      data-experience-detail
                      className={`font-medium md:text-lg ${organizationColor}`}
                    >
                      {organization}
                    </p>
                    {description.map((paragraph) => (
                      <p
                        key={paragraph}
                        data-experience-detail
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
