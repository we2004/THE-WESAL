import type { PointerEvent as ReactPointerEvent } from "react"
import ProjectScreenshotButton from "./ProjectScreenshotButton"
import type { Project } from "../../types/projects"

type ProjectRowProps = {
  project: Project
  number: string
  isReversed: boolean
  isActive: boolean
  isDimmed: boolean
  onActiveChange: (projectId: string | null) => void
  onOpenScreenshot: (project: Project, screenshotIndex: number) => void
  onScreenshotPointerEnter: (
    event: ReactPointerEvent<HTMLButtonElement>
  ) => void
  onScreenshotPointerMove: (event: ReactPointerEvent<HTMLButtonElement>) => void
  onScreenshotPointerLeave: () => void
}

const actionLinkClassName =
  "inline-flex min-h-11 items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-deep-slate underline-offset-4 transition-colors hover:text-burnt-ochre focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burnt-ochre"

function ProjectRow({
  project,
  number,
  isReversed,
  isActive,
  isDimmed,
  onActiveChange,
  onOpenScreenshot,
  onScreenshotPointerEnter,
  onScreenshotPointerMove,
  onScreenshotPointerLeave
}: ProjectRowProps) {
  const [featuredScreenshot, ...supportingScreenshots] = project.screenshots

  const handlePointerEnter = (event: ReactPointerEvent<HTMLLIElement>) => {
    if (event.pointerType === "mouse") onActiveChange(project.id)
  }

  const handlePointerLeave = (event: ReactPointerEvent<HTMLLIElement>) => {
    if (event.pointerType === "mouse") onActiveChange(null)
  }

  if (!featuredScreenshot) return null

  return (
    <li
      className={`grid min-w-0 grid-cols-1 items-stretch gap-3 transition-opacity duration-500 lg:min-h-[clamp(17rem,21vw,25rem)] lg:gap-3 2xl:min-h-[clamp(25rem,22vw,29rem)] ${
        isReversed
          ? "lg:grid-cols-[minmax(0,1.78fr)_minmax(0,0.82fr)] xl:grid-cols-[minmax(0,1.9fr)_minmax(0,0.78fr)]"
          : "lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.78fr)] xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.9fr)]"
      } ${isDimmed ? "opacity-60" : "opacity-100"}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocusCapture={() => onActiveChange(project.id)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          onActiveChange(null)
        }
      }}
    >
      <article
        className={`order-1 flex min-w-0 flex-col justify-center gap-2.5 rounded-lg border border-warm-earth/30 border-s-2 border-s-warm-earth/75 bg-warm-ivory px-4 py-4 xs:px-5 md:gap-3 md:px-6 lg:h-fit lg:self-center lg:px-[clamp(1.25rem,2vw,2rem)] ${
          isReversed ? "lg:order-2" : "lg:order-1"
        }`}
        aria-labelledby={`project-title-${project.id}`}
      >
        <p className="m-0 flex flex-wrap items-center gap-x-2 text-[0.65rem] font-medium uppercase tracking-[0.13em] text-deep-slate/75 md:text-xs">
          <span className="font-display text-burnt-ochre">({number})</span>
          <span
            aria-hidden="true"
            className="text-warm-earth"
          >
            /
          </span>
          <span>{project.category}</span>
        </p>
        <h3
          id={`project-title-${project.id}`}
          className="m-0 font-display text-[clamp(1.65rem,2.1vw,2.5rem)] leading-[0.95] tracking-[-0.06em] text-deep-slate"
        >
          {project.title}
        </h3>
        <p className="m-0 max-w-[38rem] text-xs leading-relaxed text-deep-slate/90 md:text-sm">
          {project.description}
        </p>
        <p className="m-0 text-[0.68rem] leading-relaxed text-deep-slate/70 md:text-xs">
          {project.technologies.join(" · ")}
        </p>
        {(project.githubUrl ||
          project.liveDemoUrl ||
          project.projectPageUrl) && (
          <nav
            className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1"
            aria-label={`${project.title} links`}
          >
            {project.githubUrl && (
              <a
                className={actionLinkClassName}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <span
                  className="text-burnt-ochre"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                className={actionLinkClassName}
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
                <span
                  className="text-burnt-ochre"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            )}
            {project.projectPageUrl && (
              <a
                className={actionLinkClassName}
                href={project.projectPageUrl}
              >
                View More
                <span
                  className="text-burnt-ochre"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            )}
          </nav>
        )}
      </article>

      <div
        className={`order-2 grid min-w-0 grid-cols-1 gap-2.5 lg:gap-3 ${
          isReversed ? "lg:order-1" : "lg:order-2"
        } ${
          supportingScreenshots.length > 0
            ? "md:grid-cols-[minmax(0,1.8fr)_minmax(0,0.82fr)]"
            : "lg:aspect-[2.5]"
        }`}
      >
        <ProjectScreenshotButton
          screenshot={featuredScreenshot}
          label={`View ${project.title} screenshot 1`}
          isActive={isActive}
          className={
            supportingScreenshots.length > 0
              ? "aspect-[1.9]"
              : "aspect-[1.9] lg:aspect-auto lg:h-full"
          }
          onClick={() => onOpenScreenshot(project, 0)}
          onPointerEnter={onScreenshotPointerEnter}
          onPointerMove={onScreenshotPointerMove}
          onPointerLeave={onScreenshotPointerLeave}
        />
        {supportingScreenshots.length > 0 && (
          <div className="grid min-h-0 min-w-0 auto-rows-fr grid-cols-1 gap-2.5 xs:grid-cols-2 md:grid-cols-1 lg:gap-3">
            {supportingScreenshots.map((screenshot, index) => (
              <ProjectScreenshotButton
                key={screenshot.src}
                screenshot={screenshot}
                label={`View ${project.title} screenshot ${index + 2}`}
                isActive={isActive}
                className="aspect-[1.9]"
                onClick={() => onOpenScreenshot(project, index + 1)}
                onPointerEnter={onScreenshotPointerEnter}
                onPointerMove={onScreenshotPointerMove}
                onPointerLeave={onScreenshotPointerLeave}
              />
            ))}
          </div>
        )}
      </div>
    </li>
  )
}

export default ProjectRow
