import type { PointerEvent as ReactPointerEvent } from "react"
import type { ProjectScreenshot } from "../../types/projects"

type ProjectScreenshotButtonProps = {
  screenshot: ProjectScreenshot
  label: string
  isActive: boolean
  className: string
  onClick: () => void
  onPointerEnter: (event: ReactPointerEvent<HTMLButtonElement>) => void
  onPointerMove: (event: ReactPointerEvent<HTMLButtonElement>) => void
  onPointerLeave: () => void
}

function ProjectScreenshotButton({
  screenshot,
  label,
  isActive,
  className,
  onClick,
  onPointerEnter,
  onPointerMove,
  onPointerLeave
}: ProjectScreenshotButtonProps) {
  const screenshotFilter = isActive
    ? "[@media(hover:hover)]:grayscale-0"
    : "[@media(hover:hover)]:grayscale"

  return (
    <button
      className={`group relative isolate block min-h-0 min-w-0 cursor-none overflow-hidden rounded-lg border border-warm-earth/40 bg-earth-shadow p-1.5 ring-1 ring-inset ring-deep-slate/10 transition-[box-shadow] duration-500 hover:ring-warm-earth/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burnt-ochre ${className}`}
      type="button"
      aria-label={label}
      onClick={onClick}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <img
        className={`relative z-0 block h-full w-full rounded-md object-contain ${screenshotFilter} transition-[filter] duration-500 ease-out`}
        src={screenshot.src}
        alt={screenshot.altText}
        loading="lazy"
        decoding="async"
      />
    </button>
  )
}

export default ProjectScreenshotButton
