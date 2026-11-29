import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import type { Project } from "../../types/projects"

type ProjectLightboxProps = {
  project: Project
  screenshotIndex: number
  onClose: () => void
  onNavigate: (direction: -1 | 1) => void
}

function ProjectLightbox({
  project,
  screenshotIndex,
  onClose,
  onNavigate
}: ProjectLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const screenshot = project.screenshots[screenshotIndex]
  const hasPrevious = screenshotIndex > 0
  const hasNext = screenshotIndex < project.screenshots.length - 1

  useEffect(() => {
    const root = document.documentElement
    const body = document.body
    const previousRootOverflow = root.style.overflow
    const previousBodyOverflow = body.style.overflow
    const previouslyFocusedElement = document.activeElement

    root.style.overflow = "hidden"
    body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    return () => {
      root.style.overflow = previousRootOverflow
      body.style.overflow = previousBodyOverflow
      if (previouslyFocusedElement instanceof HTMLElement) {
        previouslyFocusedElement.focus()
      }
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
      if (event.key === "ArrowLeft" && hasPrevious) onNavigate(-1)
      if (event.key === "ArrowRight" && hasNext) onNavigate(1)

      if (event.key !== "Tab") return

      const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>(
        "button:not(:disabled)"
      )
      if (!buttons?.length) return

      const firstButton = buttons.item(0)
      const lastButton = buttons.item(buttons.length - 1)

      if (
        event.shiftKey &&
        (document.activeElement === firstButton ||
          !dialogRef.current?.contains(document.activeElement))
      ) {
        event.preventDefault()
        lastButton.focus()
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastButton ||
          !dialogRef.current?.contains(document.activeElement))
      ) {
        event.preventDefault()
        firstButton.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [hasNext, hasPrevious, onClose, onNavigate])

  if (!screenshot) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] grid cursor-default place-items-center bg-earth-shadow/90 p-3 md:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        className="relative flex max-h-full w-full max-w-[100rem] flex-col items-center justify-center gap-4"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} image viewer`}
      >
        <button
          ref={closeButtonRef}
          className="min-h-11 self-end rounded-sm bg-warm-ivory px-3 py-2 text-sm text-deep-slate transition-colors hover:bg-warm-earth focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-ivory"
          type="button"
          onClick={onClose}
        >
          Close
        </button>
        <img
          className="block max-h-[78svh] max-w-full object-contain"
          src={screenshot.src}
          alt={screenshot.altText}
        />
        {project.screenshots.length > 1 && (
          <nav
            className="flex min-h-11 items-center justify-center gap-[clamp(1rem,4vw,3rem)] text-xs text-warm-ivory"
            aria-label="Screenshot navigation"
          >
            <button
              className="min-h-11 px-3 py-2 transition-colors hover:text-warm-earth disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-ivory"
              type="button"
              onClick={() => onNavigate(-1)}
              disabled={!hasPrevious}
              aria-label="Previous image"
            >
              Previous
            </button>
            <p className="m-0 tabular-nums">
              {screenshotIndex + 1} / {project.screenshots.length}
            </p>
            <button
              className="min-h-11 px-3 py-2 transition-colors hover:text-warm-earth disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-ivory"
              type="button"
              onClick={() => onNavigate(1)}
              disabled={!hasNext}
              aria-label="Next image"
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </div>,
    document.body
  )
}

export default ProjectLightbox
