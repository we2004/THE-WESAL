import { useEffect, useRef, type TouchEvent } from "react"
import { createPortal } from "react-dom"
import type { Project } from "../../types/projects"
import {
  getSmoothScroll,
  resumeSmoothScroll,
  stopSmoothScroll
} from "../../hooks/useSmoothScroll"

type ProjectLightboxProps = {
  project: Project
  screenshotIndex: number
  onClose: () => void
  onNavigate: (direction: -1 | 1) => void
  restoreScrollY?: number
}

function ProjectLightbox({
  project,
  screenshotIndex,
  onClose,
  onNavigate,
  restoreScrollY
}: ProjectLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)
  const screenshot = project.screenshots[screenshotIndex]
  const hasPrevious = screenshotIndex > 0
  const hasNext = screenshotIndex < project.screenshots.length - 1

  useEffect(() => {
    const root = document.documentElement
    const body = document.body
    const previousRootOverflow = root.style.overflow
    const previousBodyOverflow = body.style.overflow
    const previouslyFocusedElement = document.activeElement
    const restorePosition = restoreScrollY ?? window.scrollY

    root.style.overflow = "hidden"
    body.style.overflow = "hidden"
    stopSmoothScroll()
    closeButtonRef.current?.focus()

    return () => {
      root.style.overflow = previousRootOverflow
      body.style.overflow = previousBodyOverflow
      if (previouslyFocusedElement instanceof HTMLElement) {
        previouslyFocusedElement.focus()
      }
      window.scrollTo(0, restorePosition)
      getSmoothScroll()?.scrollTo(restorePosition, { immediate: true })
      resumeSmoothScroll()
    }
  }, [restoreScrollY])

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

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    const endX = event.changedTouches[0]?.clientX
    if (endX === undefined) return
    const distance = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(distance) < 40) return
    if (distance > 0 && hasPrevious) onNavigate(-1)
    if (distance < 0 && hasNext) onNavigate(1)
  }

  if (!screenshot) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] grid cursor-default place-items-center bg-deep-slate/95 p-3 md:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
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
          className="grid size-11 self-end place-items-center text-2xl leading-none text-warm-ivory transition-colors hover:text-warm-earth focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-ivory"
          type="button"
          onClick={onClose}
          aria-label="Close"
        >
          <span aria-hidden="true">×</span>
        </button>
        <div className="relative flex max-h-[78svh] w-full items-center justify-center">
          {project.screenshots.length > 1 && (
            <button
              className="absolute start-0 z-10 grid size-11 place-items-center text-3xl text-warm-ivory disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-ivory"
              type="button"
              onClick={() => onNavigate(-1)}
              disabled={!hasPrevious}
              aria-label="Previous image"
            >
              <span
                className="rtl:rotate-180"
                aria-hidden="true"
              >
                ←
              </span>
            </button>
          )}
          <img
            key={screenshot.src}
            className="block max-h-[78svh] max-w-[86vw] object-contain animate-[screenshot-fade_180ms_ease-out]"
            src={screenshot.src}
            alt={screenshot.altText}
          />
          {project.screenshots.length > 1 && (
            <button
              className="absolute end-0 z-10 grid size-11 place-items-center text-3xl text-warm-ivory disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-ivory"
              type="button"
              onClick={() => onNavigate(1)}
              disabled={!hasNext}
              aria-label="Next image"
            >
              <span
                className="rtl:rotate-180"
                aria-hidden="true"
              >
                →
              </span>
            </button>
          )}
        </div>
        {project.screenshots.length > 1 && (
          <p
            className="m-0 tabular-nums text-xs text-warm-ivory"
            aria-live="polite"
          >
            {String(screenshotIndex + 1).padStart(2, "0")} /{" "}
            {String(project.screenshots.length).padStart(2, "0")}
          </p>
        )}
      </div>
    </div>,
    document.body
  )
}

export default ProjectLightbox
