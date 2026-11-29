import {
  useCallback,
  useState,
  type PointerEvent as ReactPointerEvent
} from "react"
import GrainOverlay from "../components/GrainOverlay"
import ProjectLightbox from "../components/projects/ProjectLightbox"
import ProjectRow from "../components/projects/ProjectRow"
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
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null)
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

  return (
    <section
      className="relative isolate min-h-svh overflow-hidden bg-dusty-blue text-deep-slate"
      aria-labelledby="projects-title"
    >
      <GrainOverlay
        opacity={0.3}
        baseFrequency={0.58}
        numOctaves={2}
      />
      <div className="relative z-10 mx-auto w-full max-w-[112rem] px-4 pb-14 pt-5 xs:px-6 xs:pb-16 xs:pt-6 md:px-8 md:pb-20 md:pt-8 xl:px-12 2xl:px-16">
        <p className="m-0 text-[clamp(0.625rem,0.8vw,0.875rem)] font-light tracking-[0.16em]">
          //02
        </p>
        <h2
          id="projects-title"
          className="mb-[clamp(1.25rem,2.4vw,2.25rem)] mt-[0.18em] font-display text-[clamp(3rem,7.4vw,8rem)] leading-[0.82] tracking-[-0.085em]"
        >
          WESAL <span className="text-warm-ivory">BUILT</span>
        </h2>

        <ul className="m-0 grid list-none gap-y-[clamp(0.75rem,1.1vw,1.25rem)] p-0">
          {projects
            .filter((project) => project.screenshots.length > 0)
            .map((project, index) => (
              <ProjectRow
                key={project.id}
                project={project}
                number={String(index + 1).padStart(3, "0")}
                isReversed={index % 2 === 1}
                isActive={activeProjectId === project.id}
                isDimmed={
                  activeProjectId !== null && activeProjectId !== project.id
                }
                onActiveChange={setActiveProjectId}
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
        </ul>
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
