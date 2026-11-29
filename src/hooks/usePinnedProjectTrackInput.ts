import { useEffect, type RefObject } from "react"
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger"
import { projects } from "../data/projects"

type UsePinnedProjectTrackInputOptions = {
  activeIndexRef: { current: number }
  isTransitioningRef: { current: boolean }
  navigateToProject: (index: number) => void
  scrollTriggerRef: { current: ScrollTriggerInstance | null }
  viewportRef: RefObject<HTMLDivElement | null>
}

function usePinnedProjectTrackInput({
  activeIndexRef,
  isTransitioningRef,
  navigateToProject,
  scrollTriggerRef,
  viewportRef
}: UsePinnedProjectTrackInputOptions) {
  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    let wheelGestureActive = false
    let wheelEndTimeout: number | undefined
    let touchOrigin: { x: number; y: number } | null = null
    let touchGestureConsumed = false

    const canNavigate = (direction: -1 | 1) => {
      const nextIndex = activeIndexRef.current + direction
      return nextIndex >= 0 && nextIndex < projects.length
    }

    const isWithinPinnedRange = () => {
      const currentTrigger = scrollTriggerRef.current
      if (!currentTrigger) return false

      const currentScroll = currentTrigger.scroll()
      return (
        currentTrigger.isActive ||
        (currentScroll >= currentTrigger.start - 1 &&
          currentScroll < currentTrigger.end)
      )
    }

    const resetWheelGesture = () => {
      if (wheelEndTimeout !== undefined) {
        window.clearTimeout(wheelEndTimeout)
      }
      wheelEndTimeout = window.setTimeout(() => {
        wheelGestureActive = false
        wheelEndTimeout = undefined
      }, 240)
    }

    const handleWheel = (event: WheelEvent) => {
      const direction = Math.sign(event.deltaY) as -1 | 0 | 1
      if (!direction) return

      if (isTransitioningRef.current) {
        event.preventDefault()
        wheelGestureActive = true
        resetWheelGesture()
        return
      }

      if (!isWithinPinnedRange()) return

      if (wheelGestureActive) {
        event.preventDefault()
        resetWheelGesture()
        return
      }

      if (!canNavigate(direction)) return

      event.preventDefault()
      wheelGestureActive = true
      resetWheelGesture()
      navigateToProject(activeIndexRef.current + direction)
    }

    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.changedTouches.item(0)
      if (!touch) return
      touchOrigin = { x: touch.clientX, y: touch.clientY }
      touchGestureConsumed = false
    }

    const handleTouchMove = (event: TouchEvent) => {
      if (!touchOrigin) return
      const touch = event.changedTouches.item(0)
      if (!touch) return

      if (isTransitioningRef.current) {
        event.preventDefault()
        touchGestureConsumed = true
        return
      }
      if (touchGestureConsumed || !isWithinPinnedRange()) return

      const deltaX = touch.clientX - touchOrigin.x
      const deltaY = touch.clientY - touchOrigin.y
      const isHorizontal = Math.abs(deltaX) > Math.abs(deltaY)
      const distance = isHorizontal ? Math.abs(deltaX) : Math.abs(deltaY)
      if (distance < 36) return

      const direction: -1 | 1 = isHorizontal
        ? deltaX < 0
          ? 1
          : -1
        : deltaY < 0
          ? 1
          : -1
      if (!canNavigate(direction)) return

      event.preventDefault()
      touchGestureConsumed = true
      navigateToProject(activeIndexRef.current + direction)
    }

    const handleTouchEnd = () => {
      touchOrigin = null
      touchGestureConsumed = false
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const isRtl = window.getComputedStyle(viewport).direction === "rtl"
      const isForward =
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        event.key === " " ||
        (event.key === "ArrowRight" && !isRtl) ||
        (event.key === "ArrowLeft" && isRtl)
      const isBackward =
        event.key === "ArrowUp" ||
        event.key === "PageUp" ||
        (event.key === "ArrowLeft" && !isRtl) ||
        (event.key === "ArrowRight" && isRtl)
      const nextIndex =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? projects.length - 1
            : isForward
              ? activeIndexRef.current + 1
              : isBackward
                ? activeIndexRef.current - 1
                : null

      if (nextIndex === null || !isWithinPinnedRange()) return
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          event.target.closest("input, textarea, select"))
      ) {
        return
      }
      if (isTransitioningRef.current) {
        event.preventDefault()
        return
      }
      if (nextIndex < 0 || nextIndex >= projects.length) return

      event.preventDefault()
      navigateToProject(nextIndex)
    }

    viewport.addEventListener("wheel", handleWheel, { passive: false })
    viewport.addEventListener("touchstart", handleTouchStart, {
      passive: true
    })
    viewport.addEventListener("touchmove", handleTouchMove, {
      passive: false
    })
    viewport.addEventListener("touchend", handleTouchEnd, { passive: true })
    viewport.addEventListener("touchcancel", handleTouchEnd, { passive: true })
    viewport.addEventListener("keydown", handleKeyDown)

    return () => {
      viewport.removeEventListener("wheel", handleWheel)
      viewport.removeEventListener("touchstart", handleTouchStart)
      viewport.removeEventListener("touchmove", handleTouchMove)
      viewport.removeEventListener("touchend", handleTouchEnd)
      viewport.removeEventListener("touchcancel", handleTouchEnd)
      viewport.removeEventListener("keydown", handleKeyDown)
      if (wheelEndTimeout !== undefined) {
        window.clearTimeout(wheelEndTimeout)
      }
    }
  }, [
    activeIndexRef,
    isTransitioningRef,
    navigateToProject,
    scrollTriggerRef,
    viewportRef
  ])
}

export default usePinnedProjectTrackInput
