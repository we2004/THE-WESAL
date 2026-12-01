import { useRef } from "react"
import GrainOverlay from "../components/GrainOverlay"
import ExperienceArtwork from "../components/experience/ExperienceArtwork"
import useExperienceEntranceAnimation from "../hooks/useExperienceEntranceAnimation"

function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useExperienceEntranceAnimation(sectionRef)

  return (
    <section
      ref={sectionRef}
      aria-labelledby="experience-title"
      className="relative isolate flex min-h-svh flex-col bg-warm-ivory font-sans text-deep-slate"
    >
      <GrainOverlay />
      <div className="@container relative z-10 px-[max(1.25rem,4.75%)] pt-[clamp(1.25rem,2.8vw,3rem)]">
        <header>
          <p
            data-experience-heading
            className="text-[clamp(0.6875rem,1.8cqi,1rem)] font-light tracking-[0.18em]"
          >
            //04
          </p>
          <h2
            id="experience-title"
            data-experience-heading
            className="mt-[0.13em] font-display text-[min(13cqi,8rem)] leading-[0.92] tracking-[-0.065em] md:text-[min(9.5cqi,4rem)]"
          >
            WESAL <span className="text-burnt-ochre">GREW</span>
          </h2>
        </header>

        <div className="mt-[clamp(1.5rem,3.5cqi,3rem)] grid items-start gap-y-8 md:grid-cols-2 md:gap-x-[2.5cqi]">
          <article
            data-experience-role
            className="min-w-0"
          >
            <p
              data-experience-text
              className="text-[clamp(0.6875rem,1.6cqi,0.9375rem)] font-light tracking-[0.19em] text-burnt-ochre"
            >
              01 / FRONTEND
            </p>
            <h3
              data-experience-text
              className="mt-[0.12em] font-display text-[min(12cqi,6.5rem)] leading-[0.94] tracking-[-0.06em] md:text-[min(7.2cqi,6.5rem)]"
            >
              DEVELOPER
            </h3>
            <p
              data-experience-text
              className="mt-[0.35em] text-[clamp(0.9375rem,2cqi,1.5rem)] leading-tight font-medium text-burnt-ochre"
            >
              Google Developer Group on Campus
            </p>
            <p
              data-experience-text
              className="mt-[0.15em] text-[clamp(0.875rem,1.8cqi,1.375rem)] leading-snug"
            >
              University of Jeddah
            </p>
            <p
              data-experience-text
              className="mt-[0.75em] max-w-[40ch] text-[clamp(0.875rem,1.8cqi,1.375rem)] leading-snug"
            >
              Contributed to the design and development of the community website
              interfaces.
            </p>
          </article>

          <article
            data-experience-role
            className="min-w-0"
          >
            <p
              data-experience-text
              className="text-[clamp(0.6875rem,1.6cqi,0.9375rem)] font-light tracking-[0.19em] text-burnt-ochre"
            >
              02 / FRONTEND
            </p>
            <h3
              data-experience-text
              className="mt-[0.12em] font-display text-[min(12cqi,6.5rem)] leading-[0.94] tracking-[-0.06em] text-burnt-ochre md:text-[min(7.2cqi,6.5rem)]"
            >
              INSTRUCTOR
            </h3>
            <p
              data-experience-text
              className="mt-[0.35em] text-[clamp(0.9375rem,2cqi,1.5rem)] leading-tight font-medium"
            >
              NYWTECK
            </p>
            <div className="mt-[0.55em] text-[clamp(0.875rem,1.8cqi,1.375rem)] leading-snug">
              <p data-experience-text>
                Delivered a two-week Frontend Foundations bootcamp.
              </p>
              <p data-experience-text>
                <span className="block">
                  Guided beginners in building a responsive landing page
                </span>
                using HTML, CSS, JavaScript and practical workflows.
              </p>
            </div>
          </article>
        </div>
      </div>

      <ExperienceArtwork />
    </section>
  )
}

export default ExperienceSection
