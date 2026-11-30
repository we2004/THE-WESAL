import { useEffectEvent, useLayoutEffect, useRef } from "react"
import type { SectionStep } from "./useSectionNavigation"

const gestureThreshold = 18
const wheelIdle = 120

function useSectionGesture(
  onStep: (step: SectionStep) => void,
  isTransitioning: () => boolean,
  enabled: boolean,
  releasing: boolean,
  onRelease: () => void
) {
  const dispatchStep = useEffectEvent(onStep)
  const release = useEffectEvent(() => {
    if (releasing) onRelease()
  })
  const releaseWhenIdle = useRef<(() => void) | null>(null)

  useLayoutEffect(() => {
    if (!enabled) return
    let wheelDistance = 0
    let wheelAxis: "horizontal" | "vertical" = "vertical"
    let wheelConsumed = false
    let wheelTimer: number | undefined
    let touchActive = false
    let touchOrigin: { id: number; x: number; y: number } | undefined

    const checkIdle = () => {
      if (wheelTimer === undefined && !touchActive) release()
    }
    releaseWhenIdle.current = checkIdle

    const resetWheel = () => {
      wheelDistance = 0
      wheelConsumed = false
      wheelTimer = undefined
      checkIdle()
    }

    const scheduleWheelReset = () => {
      window.clearTimeout(wheelTimer)
      wheelTimer = window.setTimeout(resetWheel, wheelIdle)
    }

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || (!event.deltaY && !event.deltaX)) return
      event.preventDefault()
      event.stopImmediatePropagation()
      if (isTransitioning()) wheelConsumed = true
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
      dispatchStep({ direction: wheelDistance > 0 ? 1 : -1, axis })
    }

    const handleTouchStart = (event: TouchEvent) => {
      touchActive = event.touches.length > 0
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
      dispatchStep({
        direction: distance > 0 ? 1 : -1,
        axis: horizontal ? "horizontal" : "vertical"
      })
    }

    const clearTouch = (event: TouchEvent) => {
      touchOrigin = undefined
      touchActive = event.touches.length > 0
      checkIdle()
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
      if (!event.repeat) dispatchStep(step[event.key as keyof typeof step])
    }

    window.addEventListener("wheel", handleWheel, {
      capture: true,
      passive: false
    })
    window.addEventListener("touchstart", handleTouchStart, { passive: true })
    window.addEventListener("touchmove", handleTouchMove, { passive: false })
    window.addEventListener("touchend", clearTouch)
    window.addEventListener("touchcancel", clearTouch)
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      releaseWhenIdle.current = null
      window.clearTimeout(wheelTimer)
      window.removeEventListener("wheel", handleWheel, true)
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", clearTouch)
      window.removeEventListener("touchcancel", clearTouch)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [enabled, isTransitioning])

  useLayoutEffect(() => {
    if (releasing) releaseWhenIdle.current?.()
  }, [releasing])
}

export default useSectionGesture
