import {
  useCallback,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent
} from "react"
import GrainOverlay from "../components/GrainOverlay"
import ProjectLightbox from "../components/projects/ProjectLightbox"
import ProjectShowcaseCard from "../components/projects/ProjectShowcaseCard"
import ProjectsButterflies from "../components/projects/ProjectsButterflies"
import useProjectTrack from "../hooks/useProjectTrack"
import useProjectsEntranceAnimation from "../hooks/useProjectsEntranceAnimation"
import { useSectionStep } from "../hooks/useSectionNavigation"
import { projects } from "../data/projects"
import type { Project } from "../types/projects"

type OpenImage = {
  project: Project
  screenshotIndex: number
}

type CursorPosition = {
  x: number
  y: number
}

function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLParagraphElement>(null)
  const wesalRef = useRef<HTMLSpanElement>(null)
  const builtRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef<HTMLElement>(null)
  const topButterflyRef = useRef<SVGPathElement>(null)
  const bottomButterflyRef = useRef<SVGPathElement>(null)
  const [openImage, setOpenImage] = useState<OpenImage | null>(null)
  const [cursorPosition, setCursorPosition] = useState<CursorPosition | null>(
    null
  )

  const handleCloseLightbox = useCallback(() => setOpenImage(null), [])

  const handleNavigateLightbox = useCallback((direction: -1 | 1) => {
    setOpenImage((current) => {
      if (!current) return current

      const lastIndex = current.project.screenshots.length - 1
      const screenshotIndex = Math.max(
        0,
        Math.min(lastIndex, current.screenshotIndex + direction)
      )

      return { ...current, screenshotIndex }
    })
  }, [])

  const { activeIndex, isTransitioning, navigateToProject, stepProject } =
    useProjectTrack({
      onNavigate: handleCloseLightbox,
      viewportRef,
      trackRef
    })

  const entranceIsPlaying = useProjectsEntranceAnimation({
    bottomButterflyRef,
    builtRef,
    markerRef,
    progressRef,
    sectionRef,
    topButterflyRef,
    trackRef,
    wesalRef
  })

  useSectionStep(
    (step) => Boolean(openImage) || stepProject(step) || entranceIsPlaying()
  )

  const handleScreenshotPointerEnter = (
    event: ReactPointerEvent<HTMLButtonElement>
  ) => {
    if (event.pointerType !== "mouse") return
    setCursorPosition(getCursorPosition(event))
  }

  const handleScreenshotPointerMove = (
    event: ReactPointerEvent<HTMLButtonElement>
  ) => {
    if (event.pointerType !== "mouse") return
    setCursorPosition(getCursorPosition(event))
  }

  const handleScreenshotPointerLeave = () => setCursorPosition(null)

  return (
    <section
      ref={sectionRef}
      className="relative isolate bg-dusty-blue text-deep-slate"
      aria-labelledby="projects-title"
    >
      <div
        ref={viewportRef}
        role="region"
        aria-label="Project showcase. Use arrow keys to navigate."
        aria-keyshortcuts="ArrowDown ArrowUp ArrowLeft ArrowRight"
        tabIndex={0}
        className="relative isolate h-svh overflow-hidden"
      >
        <GrainOverlay
          opacity={0.24}
          baseFrequency={1.35}
          numOctaves={2}
        />

        <ProjectsButterflies
          bottomPathRef={bottomButterflyRef}
          topPathRef={topButterflyRef}
        />

        <header className="absolute inset-x-0 top-0 z-30 mx-auto max-w-[112rem] px-4 pt-[4.5svh] xs:px-6 md:px-8 xl:px-12 2xl:px-16">
          <div className="relative min-w-0">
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
          </div>
        </header>

        <div
          ref={trackRef}
          className="absolute start-0 top-[clamp(7rem,20svh,9.5rem)] z-10 flex w-max items-center gap-[clamp(0.75rem,1.3vw,1.25rem)] will-change-transform md:top-[clamp(9.5rem,31svh,16rem)]"
        >
          {projects.map((project, index) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              number={String(index + 1).padStart(3, "0")}
              isActive={activeIndex === index}
              onOpenScreenshot={(selectedProject, screenshotIndex) => {
                setCursorPosition(null)
                setOpenImage({
                  project: selectedProject,
                  screenshotIndex
                })
              }}
              onScreenshotPointerEnter={handleScreenshotPointerEnter}
              onScreenshotPointerMove={handleScreenshotPointerMove}
              onScreenshotPointerLeave={handleScreenshotPointerLeave}
            />
          ))}
        </div>

        <nav
          ref={progressRef}
          className="absolute bottom-[4svh] start-1/2 z-30 flex -translate-x-1/2 items-center gap-2"
          aria-label="Project progress"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              className={`relative grid h-11 w-12 place-items-center before:h-1.5 before:w-full before:rounded-full before:transition-colors ${
                index === activeIndex
                  ? "before:bg-burnt-ochre"
                  : "before:bg-warm-ivory/75 hover:before:bg-warm-ivory"
              }`}
              type="button"
              aria-label={`Go to ${project.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              disabled={isTransitioning}
              onClick={() => navigateToProject(index)}
            />
          ))}
        </nav>
      </div>

      {cursorPosition && !openImage && (
        <span
          className="pointer-events-none fixed start-0 top-0 z-50 rounded-sm bg-deep-slate px-2.5 py-1.5 text-[0.65rem] font-medium tracking-[0.12em] text-warm-ivory transition-transform duration-75 ease-out"
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursorPosition.x}px, ${cursorPosition.y}px, 0) translate(-50%, -50%)`
          }}
        >
          VIEW IMAGE
        </span>
      )}

      {openImage && (
        <ProjectLightbox
          project={openImage.project}
          screenshotIndex={openImage.screenshotIndex}
          onClose={handleCloseLightbox}
          onNavigate={handleNavigateLightbox}
        />
      )}
    </section>
  )
}

function getCursorPosition(
  event: ReactPointerEvent<HTMLButtonElement>
): CursorPosition {
  const direction = window.getComputedStyle(event.currentTarget).direction

  return {
    x: direction === "rtl" ? event.clientX - window.innerWidth : event.clientX,
    y: event.clientY
  }
}

export default ProjectsSection
