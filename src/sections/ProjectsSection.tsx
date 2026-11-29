import { useCallback, useRef, useState } from "react"
import GrainOverlay from "../components/GrainOverlay"
import ProjectShowcaseCard from "../components/projects/ProjectShowcaseCard"
import ProjectLightbox from "../components/projects/ProjectLightbox"
import useProjectsEntranceAnimation from "../hooks/useProjectsEntranceAnimation"
import { projects } from "../data/projects"
import type { Project } from "../types/projects"

type OpenImage = {
  project: Project
  screenshotIndex: number
  restoreScrollY: number
}

function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const markerRef = useRef<HTMLParagraphElement>(null)
  const wesalRef = useRef<HTMLSpanElement>(null)
  const builtRef = useRef<HTMLSpanElement>(null)
  const posterRefs = useRef<HTMLDivElement[]>([])
  const [openImage, setOpenImage] = useState<OpenImage | null>(null)
  const handleCloseLightbox = useCallback(() => setOpenImage(null), [])
  const handleNavigateLightbox = useCallback((direction: -1 | 1) => {
    setOpenImage((current) => {
      if (!current) return current
      const lastIndex = current.project.screenshots.length - 1
      return {
        ...current,
        screenshotIndex: Math.max(
          0,
          Math.min(lastIndex, current.screenshotIndex + direction)
        )
      }
    })
  }, [])

  useProjectsEntranceAnimation({
    sectionRef,
    markerRef,
    wesalRef,
    builtRef,
    posterRefs
  })

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-svh overflow-x-hidden bg-dusty-blue text-deep-slate"
      aria-labelledby="projects-title"
    >
      <GrainOverlay
        opacity={0.24}
        baseFrequency={1.35}
        numOctaves={2}
      />

      <div className="relative z-10 mx-auto min-h-svh w-full max-w-[112rem] px-4 py-[4.5svh] xs:px-6 md:px-8 xl:px-12 2xl:px-16">
        <header>
          <p
            ref={markerRef}
            className="m-0 text-[clamp(0.625rem,0.8vw,0.875rem)] font-light tracking-[0.16em]"
          >
            //02
          </p>
          <h2
            id="projects-title"
            aria-label="WESAL BUILT"
            className="mt-[0.12em] whitespace-nowrap font-display text-[clamp(2rem,7.8vw,7.5rem)] leading-[0.82] tracking-[-0.085em]"
          >
            <span ref={wesalRef}>WESAL</span>{" "}
            <span
              ref={builtRef}
              className="text-warm-ivory"
            >
              BUILT
            </span>
          </h2>
        </header>

        <div className="mt-[clamp(2rem,4svh,3.25rem)] grid grid-cols-1 items-start gap-5 md:grid-cols-[repeat(3,minmax(0,1fr))] md:gap-[clamp(0.75rem,1.35vw,1.5rem)]">
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={(element) => {
                if (element) posterRefs.current[index] = element
              }}
              className="min-w-0"
            >
              <ProjectShowcaseCard
                project={project}
                number={String(index + 1).padStart(3, "0")}
                index={index}
                onOpenScreenshot={(project, screenshotIndex) =>
                  setOpenImage({
                    project,
                    screenshotIndex,
                    restoreScrollY: window.scrollY
                  })
                }
              />
            </div>
          ))}
        </div>

        {openImage && (
          <ProjectLightbox
            project={openImage.project}
            screenshotIndex={openImage.screenshotIndex}
            onClose={handleCloseLightbox}
            onNavigate={handleNavigateLightbox}
            restoreScrollY={openImage.restoreScrollY}
          />
        )}
      </div>
    </section>
  )
}

export default ProjectsSection
