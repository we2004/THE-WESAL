import { useState, type PointerEvent as ReactPointerEvent } from "react"
import type { Project } from "../../types/projects"

type ProjectShowcaseCardProps = {
  project: Project
  number: string
  isActive: boolean
  onOpenScreenshot: (project: Project, screenshotIndex: number) => void
  onScreenshotPointerEnter: (
    event: ReactPointerEvent<HTMLButtonElement>
  ) => void
  onScreenshotPointerMove: (event: ReactPointerEvent<HTMLButtonElement>) => void
  onScreenshotPointerLeave: () => void
}

function ProjectShowcaseCard({
  project,
  number,
  isActive,
  onOpenScreenshot,
  onScreenshotPointerEnter,
  onScreenshotPointerMove,
  onScreenshotPointerLeave
}: ProjectShowcaseCardProps) {
  const [screenshotIndex, setScreenshotIndex] = useState(0)
  const screenshot = project.screenshots[screenshotIndex]
  const hasMultipleScreenshots = project.screenshots.length > 1

  const changeScreenshot = (direction: -1 | 1) => {
    setScreenshotIndex((current) =>
      Math.max(0, Math.min(project.screenshots.length - 1, current + direction))
    )
  }

  if (!screenshot) return null

  return (
    <article
      data-project-card
      className="grid h-[clamp(22rem,72svh,36rem)] w-[88vw] shrink-0 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(7rem,0.72fr)] overflow-hidden rounded-xl bg-warm-ivory text-deep-slate md:h-[clamp(15rem,55svh,35rem)] md:w-[82vw] md:max-w-[76rem] md:grid-cols-[minmax(14rem,0.42fr)_minmax(0,0.58fr)] md:grid-rows-1"
      aria-labelledby={`project-title-${project.id}`}
      aria-current={isActive ? "true" : undefined}
    >
      <div className="flex min-w-0 flex-col justify-center px-4 py-3 xs:px-5 md:px-[clamp(1.25rem,3vw,3.5rem)] md:py-5">
        <p className="m-0 text-[0.58rem] font-medium uppercase tracking-[0.15em] text-burnt-ochre md:text-[0.68rem]">
          {number}
          <span className="mx-2 opacity-40">/</span>
          {project.category}
        </p>
        <h3
          id={`project-title-${project.id}`}
          className="mt-3 font-display text-[clamp(2rem,4.6vw,5rem)] leading-[0.9] tracking-[-0.065em] md:mt-4"
        >
          {project.title}
        </h3>
        <p className="mt-4 max-w-[32rem] text-[0.72rem] leading-relaxed text-deep-slate/75 md:mt-[clamp(1rem,1.8vw,1.75rem)] md:text-sm">
          {project.description}
        </p>
        <div className="mt-4 border-t border-deep-slate/20 pt-3 md:mt-5 md:pt-4">
          <p className="m-0 text-[0.56rem] font-medium uppercase leading-relaxed tracking-[0.055em] text-deep-slate/70 md:text-[0.68rem] md:tracking-[0.07em]">
            {project.technologies.join(" / ")}
          </p>
        </div>
        {(project.githubUrl ||
          project.liveDemoUrl ||
          project.projectPageUrl) && (
          <nav
            className="mt-3 flex flex-wrap items-center gap-x-4 md:mt-5"
            aria-label={`${project.title} links`}
          >
            {project.githubUrl && (
              <a
                className="inline-flex min-h-11 items-center gap-1 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-deep-slate underline decoration-burnt-ochre underline-offset-4 transition-colors hover:text-burnt-ochre focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-ochre md:text-sm"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                className="inline-flex min-h-11 items-center gap-1 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-deep-slate underline decoration-burnt-ochre underline-offset-4 transition-colors hover:text-burnt-ochre focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-ochre md:text-sm"
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.projectPageUrl && (
              <a
                className="inline-flex min-h-11 items-center gap-1 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-deep-slate underline decoration-burnt-ochre underline-offset-4 transition-colors hover:text-burnt-ochre focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-ochre md:text-sm"
                href={project.projectPageUrl}
              >
                View More <span aria-hidden="true">↗</span>
              </a>
            )}
          </nav>
        )}
      </div>

      <div className="flex min-h-0 min-w-0 flex-col items-center justify-center px-3 pb-2 md:px-[clamp(0.75rem,1.5vw,1.5rem)] md:py-3">
        <div className="flex max-h-full w-fit max-w-full flex-col items-end">
          <button
            className="group relative inline-flex max-h-full max-w-full cursor-none items-center justify-center overflow-hidden rounded-sm border-3 border-burnt-ochre bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-ochre"
            type="button"
            aria-label={`View ${project.title} screenshot ${screenshotIndex + 1}`}
            onClick={() => onOpenScreenshot(project, screenshotIndex)}
            onPointerEnter={onScreenshotPointerEnter}
            onPointerMove={onScreenshotPointerMove}
            onPointerLeave={onScreenshotPointerLeave}
          >
            <img
              className="block h-auto max-h-[34svh] max-w-full object-contain md:max-h-[38svh]"
              src={screenshot.src}
              alt={screenshot.altText}
              loading="lazy"
              decoding="async"
            />
          </button>

          {hasMultipleScreenshots && (
            <nav
              className="mt-1 flex min-h-11 w-full shrink-0 items-center justify-end gap-1 text-[0.62rem] tabular-nums text-deep-slate/75 md:min-h-9 md:text-xs"
              aria-label={`${project.title} screenshot navigation`}
            >
              <button
                className="grid size-11 place-items-center rounded transition-colors hover:bg-warm-earth/20 disabled:cursor-not-allowed disabled:opacity-40 md:size-9"
                type="button"
                aria-label={`Previous ${project.title} screenshot`}
                disabled={screenshotIndex === 0}
                onClick={() => changeScreenshot(-1)}
              >
                <span
                  className="rtl:rotate-180"
                  aria-hidden="true"
                >
                  ←
                </span>
              </button>
              <span aria-live="polite">
                {String(screenshotIndex + 1).padStart(2, "0")} /{" "}
                {String(project.screenshots.length).padStart(2, "0")}
              </span>
              <button
                className="grid size-11 place-items-center rounded transition-colors hover:bg-warm-earth/20 disabled:cursor-not-allowed disabled:opacity-40 md:size-9"
                type="button"
                aria-label={`Next ${project.title} screenshot`}
                disabled={screenshotIndex === project.screenshots.length - 1}
                onClick={() => changeScreenshot(1)}
              >
                <span
                  className="rtl:rotate-180"
                  aria-hidden="true"
                >
                  →
                </span>
              </button>
            </nav>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectShowcaseCard
