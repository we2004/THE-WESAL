import { useEffect } from "react"
import type { SectionStep } from "./useSectionNavigation"

const gestureThreshold = 18
const wheelIdle = 120
const maxWheelBurst = 1000

function useSectionGesture(
  onStep: (step: SectionStep) => void,
  isTransitioning: () => boolean,
  enabled = true
) {
  useEffect(() => {
    if (!enabled) return
    let wheelDistance = 0
    let wheelAxis: "horizontal" | "vertical" = "vertical"
    let wheelConsumed = false
    let wheelTimer: number | undefined
    let wheelBurstStartedAt = 0
    let transitionStartedAt = 0
    let touchOrigin: { id: number; x: number; y: number } | undefined

    const resetWheel = () => {
      wheelDistance = 0
      wheelConsumed = false
      wheelTimer = undefined
      wheelBurstStartedAt = 0
    }

    const scheduleWheelReset = () => {
      window.clearTimeout(wheelTimer)
      const burstAge = Date.now() - wheelBurstStartedAt
      if (wheelConsumed && burstAge >= maxWheelBurst) {
        resetWheel()
        return
      }
      wheelTimer = window.setTimeout(resetWheel, wheelIdle)
    }

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || (!event.deltaY && !event.deltaX)) return
      event.preventDefault()
      if (isTransitioning()) {
        const now = Date.now()
        if (transitionStartedAt === 0) transitionStartedAt = now
        if (now - transitionStartedAt >= maxWheelBurst) return
        if (!wheelConsumed) {
          wheelConsumed = true
          wheelBurstStartedAt = now
        }
        scheduleWheelReset()
        return
      }

      transitionStartedAt = 0
      scheduleWheelReset()
      if (wheelConsumed) return

      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? window.innerHeight
            : 1
      const axis =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? "horizontal"
          : "vertical"
      const delta = (axis === "horizontal" ? event.deltaX : event.deltaY) * unit
      if (axis !== wheelAxis || Math.sign(delta) !== Math.sign(wheelDistance))
        wheelDistance = 0
      wheelAxis = axis
      wheelDistance += delta
      if (event.deltaMode === 0 && Math.abs(wheelDistance) < gestureThreshold) {
        return
      }

      wheelConsumed = true
      wheelBurstStartedAt = Date.now()
      scheduleWheelReset()
      onStep({ direction: wheelDistance > 0 ? 1 : -1, axis })
    }

    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0]
      touchOrigin =
        event.touches.length === 1 && touch && !isTransitioning()
          ? { id: touch.identifier, x: touch.clientX, y: touch.clientY }
          : undefined
    }

    const handleTouchMove = (event: TouchEvent) => {
      if (!touchOrigin) return
      const touch = event.changedTouches[0]
      if (!touch || touch.identifier !== touchOrigin.id) return
      const dx = touchOrigin.x - touch.clientX
      const dy = touchOrigin.y - touch.clientY
      const horizontal = Math.abs(dx) > Math.abs(dy)
      const distance = horizontal ? dx : dy
      if (Math.abs(distance) < 24) return
      event.preventDefault()

      touchOrigin = undefined
      onStep({
        direction: distance > 0 ? 1 : -1,
        axis: horizontal ? "horizontal" : "vertical"
      })
    }

    const clearTouch = () => {
      touchOrigin = undefined
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      )
        return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest("input, textarea, select, [role=dialog]") ||
          (event.key === " " && target.closest("button, a, summary")))
      )
        return

      const step = {
        ArrowDown: { direction: 1, axis: "vertical" },
        PageDown: { direction: 1, axis: "vertical" },
        ArrowUp: { direction: -1, axis: "vertical" },
        PageUp: { direction: -1, axis: "vertical" },
        " ": { direction: event.shiftKey ? -1 : 1, axis: "vertical" },
        ArrowRight: { direction: 1, axis: "horizontal" },
        ArrowLeft: { direction: -1, axis: "horizontal" },
        Home: { direction: -1, axis: "edge" },
        End: { direction: 1, axis: "edge" }
      } satisfies Record<string, SectionStep>
      if (!Object.hasOwn(step, event.key)) return

      event.preventDefault()
      if (!event.repeat) onStep(step[event.key as keyof typeof step])
    }

    window.addEventListener("wheel", handleWheel, { passive: false })
    window.addEventListener("touchstart", handleTouchStart, { passive: true })
    window.addEventListener("touchmove", handleTouchMove, { passive: false })
    window.addEventListener("touchend", clearTouch)
    window.addEventListener("touchcancel", clearTouch)
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.clearTimeout(wheelTimer)
      window.removeEventListener("wheel", handleWheel)
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", clearTouch)
      window.removeEventListener("touchcancel", clearTouch)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [enabled, isTransitioning, onStep])
}

export default useSectionGesture
