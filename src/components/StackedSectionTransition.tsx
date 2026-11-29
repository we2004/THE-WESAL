import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode
} from "react"
import { gsap } from "gsap"
import useSectionGesture from "../hooks/useSectionGesture"
import {
  SectionNavigationContext,
  type SectionStep
} from "../hooks/useSectionNavigation"
import { startSmoothScroll } from "../hooks/useSmoothScroll"

type StackedSectionTransitionProps = {
  sections: { id: string; content: ReactNode }[]
}

function StackedSectionTransition({ sections }: StackedSectionTransitionProps) {
  const panels = useRef<(HTMLDivElement | null)[]>([])
  const handlers = useRef(new Map<number, (step: SectionStep) => boolean>())
  const activeRef = useRef(0)
  const pendingRef = useRef<number | null>(null)
  const [active, setActive] = useState(0)
  const [destination, setDestination] = useState<number | null>(null)
  const [flow, setFlow] = useState(false)

  const register = useCallback(
    (index: number, handler: (step: SectionStep) => boolean) => {
      handlers.current.set(index, handler)
      return () => {
        handlers.current.delete(index)
      }
    },
    []
  )

  const step = useCallback(
    (input: SectionStep) => {
      if (flow) return
      if (pendingRef.current !== null) return
      const index = activeRef.current
      if (handlers.current.get(index)?.(input) || input.axis !== "vertical")
        return

      const next = index + input.direction
      if (next < 0 || next >= sections.length) return

      pendingRef.current = next
      setDestination(next)
    },
    [flow, sections.length]
  )

  const isTransitioning = useCallback(() => pendingRef.current !== null, [])
  useSectionGesture(step, isTransitioning, !flow)

  useLayoutEffect(() => {
    if (!flow) return
    startSmoothScroll()
    window.scrollTo(0, window.innerHeight)
  }, [flow])

  useLayoutEffect(() => {
    if (destination === null) {
      if (active !== 0 || pendingRef.current !== null) {
        panels.current[active]?.focus({ preventScroll: true })
      }
      pendingRef.current = null
      return
    }

    const panel = panels.current[Math.max(active, destination)]
    if (!panel) return
    const isForward = destination > active
    const finish = () => {
      activeRef.current = destination
      setActive(destination)
      setDestination(null)
      if (destination === 1) setFlow(true)
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish()
      return
    }

    const animation = gsap.fromTo(
      panel,
      { yPercent: isForward ? 100 : 0 },
      {
        yPercent: isForward ? 0 : 100,
        duration: 0.85,
        ease: "power3.inOut",
        onComplete: finish
      }
    )
    return () => {
      animation.kill()
      gsap.set(panel, { clearProps: "transform" })
    }
  }, [active, destination])

  return flow ? (
    <div className="relative isolate w-full">
      {sections.map(({ id, content }, index) => (
        <SectionNavigationContext.Provider
          key={id}
          value={{ index, register, phase: "active" }}
        >
          <div data-section={id}>{content}</div>
        </SectionNavigationContext.Provider>
      ))}
    </div>
  ) : (
    <div className="relative isolate h-svh w-full touch-pinch-zoom overflow-clip">
      {sections.slice(0, 2).map(({ id, content }, index) => (
        <SectionNavigationContext.Provider
          key={id}
          value={{
            index,
            register,
            phase:
              index < active
                ? "covered"
                : index === active
                  ? "active"
                  : "before"
          }}
        >
          <div
            ref={(panel) => {
              panels.current[index] = panel
            }}
            hidden={index > Math.max(active, destination ?? active)}
            inert={index !== active || destination !== null}
            tabIndex={-1}
            className="section-panel absolute inset-0 touch-pinch-zoom overflow-x-hidden overflow-y-auto overscroll-contain outline-none"
          >
            {content}
          </div>
        </SectionNavigationContext.Provider>
      ))}
    </div>
  )
}

export default StackedSectionTransition
