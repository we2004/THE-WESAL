import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent
} from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger"
import GrainOverlay from "../components/GrainOverlay"
import ProjectLightbox from "../components/projects/ProjectLightbox"
import ProjectShowcaseCard from "../components/projects/ProjectShowcaseCard"
import { projects } from "../data/projects"
import type { Project } from "../types/projects"

gsap.registerPlugin(ScrollTrigger)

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
  const scrollTriggerRef = useRef<ScrollTriggerInstance | null>(null)
  const activeIndexRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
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

  useLayoutEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track) return

    const getMetrics = () => {
      const firstCard = track.querySelector<HTMLElement>("[data-project-card]")
      if (!firstCard) return { startX: 0, endX: 0, travel: 0 }

      const cardWidth = firstCard.getBoundingClientRect().width
      const gap =
        Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
      const travel = (projects.length - 1) * (cardWidth + gap)
      const startOffset = Math.max(0, (viewport.clientWidth - cardWidth) / 2)
      const direction =
        window.getComputedStyle(track).direction === "rtl" ? -1 : 1

      return {
        startX: direction * startOffset,
        endX: direction * (startOffset - travel),
        travel
      }
    }

    const updateActiveProject = (progress: number) => {
      const nextIndex = Math.max(
        0,
        Math.min(
          projects.length - 1,
          Math.round(progress * (projects.length - 1))
        )
      )
      if (activeIndexRef.current === nextIndex) return

      activeIndexRef.current = nextIndex
      setActiveIndex(nextIndex)
    }

    const context = gsap.context(() => {
      const animation = gsap.fromTo(
        track,
        { x: () => getMetrics().startX },
        {
          x: () => getMetrics().endX,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getMetrics().travel}`,
            pin: viewport,
            pinSpacing: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateActiveProject(self.progress),
            onRefresh: (self) => updateActiveProject(self.progress)
          }
        }
      )

      scrollTriggerRef.current = animation.scrollTrigger ?? null
    }, section)

    ScrollTrigger.refresh()

    return () => {
      scrollTriggerRef.current = null
      context.revert()
    }
  }, [])

  const navigateToProject = (index: number) => {
    const scrollTrigger = scrollTriggerRef.current
    if (!scrollTrigger) return

    const nextIndex = Math.max(0, Math.min(projects.length - 1, index))
    const progress = projects.length > 1 ? nextIndex / (projects.length - 1) : 0

    setOpenImage(null)
    window.scrollTo({
      top:
        scrollTrigger.start +
        progress * (scrollTrigger.end - scrollTrigger.start),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth"
    })
  }

  return (
    <section
      ref={sectionRef}
      className="relative isolate bg-dusty-blue text-deep-slate"
      aria-labelledby="projects-title"
    >
      <div
        ref={viewportRef}
        className="relative isolate h-svh overflow-hidden"
      >
        <GrainOverlay
          opacity={0.24}
          baseFrequency={1.35}
          numOctaves={2}
        />

        <header className="absolute inset-x-0 top-0 z-30 mx-auto flex max-w-[112rem] items-start justify-between px-4 pt-[4.5svh] xs:px-6 md:px-8 xl:px-12 2xl:px-16">
          <div className="relative min-w-0">
            <p className="m-0 text-[clamp(0.625rem,0.8vw,0.875rem)] font-light tracking-[0.16em]">
              //02
            </p>
            <h2
              id="projects-title"
              className="mt-[0.12em] whitespace-nowrap font-display text-[clamp(2rem,7.8vw,7.5rem)] leading-[0.82] tracking-[-0.085em]"
            >
              WESAL <span className="text-warm-ivory">BUILT</span>
            </h2>
          </div>

          <nav
            className="ms-3 mt-1 flex min-h-11 shrink-0 items-center gap-1.5 text-deep-slate xs:gap-2.5"
            aria-label="Project showcase navigation"
          >
            <button
              className="grid size-11 place-items-center rounded-md bg-warm-ivory text-lg transition-colors hover:bg-warm-earth disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep-slate"
              type="button"
              aria-label="Previous project"
              disabled={activeIndex === 0}
              onClick={() => navigateToProject(activeIndex - 1)}
            >
              <span
                className="rtl:rotate-180"
                aria-hidden="true"
              >
                ←
              </span>
            </button>
            <p className="m-0 min-w-[3.5rem] text-center text-[0.65rem] font-medium tabular-nums tracking-[0.1em] md:min-w-[4.25rem] md:text-xs">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </p>
            <button
              className="grid size-11 place-items-center rounded-md bg-deep-slate text-lg text-warm-ivory transition-colors hover:bg-burnt-ochre disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep-slate"
              type="button"
              aria-label="Next project"
              disabled={activeIndex === projects.length - 1}
              onClick={() => navigateToProject(activeIndex + 1)}
            >
              <span
                className="rtl:rotate-180"
                aria-hidden="true"
              >
                →
              </span>
            </button>
          </nav>
        </header>

        <div
          ref={trackRef}
          className="absolute start-0 top-[clamp(7rem,20svh,9.5rem)] flex w-max items-center gap-[clamp(0.75rem,1.3vw,1.25rem)] will-change-transform md:top-[clamp(9.5rem,31svh,16rem)]"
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
