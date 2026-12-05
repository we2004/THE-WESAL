import {
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent
} from "react"
import { createPortal } from "react-dom"
import type { Project } from "../../types/projects"

type ProjectShowcaseCardProps = {
  project: Project
  number: string
  index: number
  onOpenScreenshot: (project: Project, screenshotIndex: number) => void
}

type CursorPosition = {
  x: number
  y: number
}

const posterStyles = [
  "bg-deep-slate text-warm-ivory md:rotate-[-1deg] md:transition-transform md:duration-300 md:ease-out md:hover:rotate-0 md:focus-within:rotate-0",
  "bg-warm-ivory text-deep-slate md:mt-5 md:rotate-[1deg] md:transition-transform md:duration-300 md:ease-out md:hover:rotate-0 md:focus-within:rotate-0",
  "bg-earth-shadow text-warm-ivory md:rotate-[-0.75deg] md:transition-transform md:duration-300 md:ease-out md:hover:rotate-0 md:focus-within:rotate-0"
]

const accentStyles = [
  "text-dusty-blue",
  "text-burnt-ochre",
  "text-warm-ivory/70"
]

const dividerStyles = [
  "border-warm-ivory/25",
  "border-deep-slate/20",
  "border-warm-ivory/25"
]

function ProjectShowcaseCard({
  project,
  number,
  index,
  onOpenScreenshot
}: ProjectShowcaseCardProps) {
  const screenshot = project.screenshots[0]
  const [cursorPosition, setCursorPosition] = useState<CursorPosition | null>(
    null
  )
  const cursorRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const label = cursorRef.current
    if (!cursorPosition || !label) return
    const halfWidth = label.offsetWidth / 2
    const maxX = document.documentElement.clientWidth - halfWidth
    const x = Math.min(Math.max(cursorPosition.x, halfWidth), maxX)
    label.style.transform = `translate3d(${x}px, ${cursorPosition.y}px, 0) translate(-50%, -50%)`
  }, [cursorPosition])

  const handlePointerEnter = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return
    setCursorPosition(getCursorPosition(event))
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return
    setCursorPosition(getCursorPosition(event))
  }

  const cursorLabel =
    project.screenshots.length > 1
      ? `VIEW MORE (${project.screenshots.length})`
      : "VIEW IMAGE"

  return (
    <>
      <article
        data-project-card
        className={`relative flex min-h-[33rem] w-full flex-col overflow-hidden rounded-none px-5 py-5 xs:px-6 md:min-h-[clamp(27rem,57svh,34rem)] md:px-[clamp(1.25rem,1.7vw,2rem)] md:py-[clamp(1.25rem,1.8vw,1.75rem)] ${posterStyles[index]}`}
        aria-labelledby={`project-title-${project.id}`}
      >
        <p
          className={`m-0 text-[0.58rem] font-medium uppercase tracking-[0.12em] ${accentStyles[index]}`}
        >
          {number} <span className="mx-1 opacity-40">/</span>
          {project.category}
        </p>

        <h3
          id={`project-title-${project.id}`}
          className="mt-3 font-display text-[clamp(1.85rem,3.2vw,3.25rem)] leading-[0.86] tracking-[-0.055em]"
        >
          {project.title}
        </h3>

        {screenshot && (
          <div className="mt-4 overflow-hidden bg-earth-shadow/5 md:mt-[clamp(1rem,1.8svh,1.35rem)]">
            <button
              type="button"
              className={`relative block w-full overflow-hidden p-0 text-start ${cursorPosition ? "cursor-none" : "cursor-pointer"}`}
              aria-label={`Open ${project.title} screenshot gallery`}
              onClick={() => {
                setCursorPosition(null)
                onOpenScreenshot(project, 0)
              }}
              onPointerEnter={handlePointerEnter}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setCursorPosition(null)}
            >
              <img
                className="block h-auto w-full object-cover"
                src={screenshot.src}
                alt={screenshot.altText}
                loading="lazy"
                decoding="async"
              />
            </button>
          </div>
        )}

        <p className="mt-4 text-[0.72rem] leading-[1.42] opacity-75 md:mt-[clamp(0.75rem,1.35svh,1.15rem)] md:text-[clamp(0.72rem,0.78vw,0.86rem)]">
          {project.mainDescription}
        </p>

        <p className="mt-4 text-[0.72rem] leading-[1.42] opacity-75 md:mt-[clamp(0.75rem,1.35svh,1.15rem)] md:text-[clamp(0.72rem,0.78vw,0.86rem)]">
          {project.secondDescription}
        </p>

        <div
          className={`mt-4 border-t pt-3 md:mt-auto ${dividerStyles[index]}`}
        >
          <p className="m-0 text-[0.54rem] font-medium uppercase leading-[1.5] tracking-[0.055em] opacity-70 md:text-[clamp(0.52rem,0.58vw,0.66rem)]">
            {project.technologies.join(" / ")}
          </p>
        </div>

        {(project.githubUrl ||
          project.liveDemoUrl ||
          project.projectPageUrl) && (
          <nav
            className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1"
            aria-label={`${project.title} links`}
          >
            {project.githubUrl && (
              <a
                className="inline-flex min-h-11 items-center gap-1 text-[0.68rem] font-bold uppercase tracking-[0.06em] underline decoration-current underline-offset-4 md:min-h-8 md:text-[0.72rem]"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                className="inline-flex min-h-11 items-center gap-1 text-[0.68rem] font-bold uppercase tracking-[0.06em] underline decoration-current underline-offset-4 md:min-h-8 md:text-[0.72rem]"
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.projectPageUrl && (
              <a
                className="inline-flex min-h-11 items-center gap-1 text-[0.68rem] font-bold uppercase tracking-[0.06em] underline decoration-current underline-offset-4 md:min-h-8 md:text-[0.72rem]"
                href={project.projectPageUrl}
              >
                View More <span aria-hidden="true">↗</span>
              </a>
            )}
          </nav>
        )}
      </article>
      {cursorPosition &&
        createPortal(
          <span
            ref={cursorRef}
            className="pointer-events-none fixed top-0 left-0 z-[110] bg-deep-slate px-2.5 py-1.5 text-[0.65rem] font-medium tracking-[0.12em] text-warm-ivory"
            aria-hidden="true"
          >
            {cursorLabel}
          </span>,
          document.body
        )}
    </>
  )
}

function getCursorPosition(
  event: ReactPointerEvent<HTMLButtonElement>
): CursorPosition {
  return {
    x: event.clientX,
    y: event.clientY
  }
}

export default ProjectShowcaseCard
