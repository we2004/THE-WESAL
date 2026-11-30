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
import {
  startSmoothScroll,
  destroySmoothScroll
} from "../hooks/useSmoothScroll"

type StackedSectionTransitionProps = {
  sections: { id: string; content: ReactNode }[]
}

type Phase = "hero" | "cover" | "about" | "flow"

function StackedSectionTransition({ sections }: StackedSectionTransitionProps) {
  const about = useRef<HTMLDivElement>(null)
  const handlers = useRef(new Map<number, (step: SectionStep) => boolean>())
  const [phase, setPhase] = useState<Phase>(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    sections.length < 2
      ? "flow"
      : "hero"
  )
  const phaseRef = useRef(phase)

  const changePhase = useCallback((next: Phase) => {
    phaseRef.current = next
    setPhase(next)
  }, [])

  const register = (index: number, handler: (step: SectionStep) => boolean) => {
    handlers.current.set(index, handler)
    return () => {
      handlers.current.delete(index)
    }
  }

  const step = (input: SectionStep) => {
    if (phaseRef.current === "about") {
      handlers.current.get(1)?.(input)
    } else if (
      phaseRef.current === "hero" &&
      input.direction === 1 &&
      input.axis !== "horizontal" &&
      !handlers.current.get(0)?.(input)
    ) {
      changePhase("cover")
    }
  }

  const finish = useCallback(() => changePhase("flow"), [changePhase])
  const isTransitioning = useCallback(() => phaseRef.current === "cover", [])
  useSectionGesture(step, isTransitioning, phase !== "flow")

  const isLocked = phase !== "flow"
  useLayoutEffect(() => {
    if (!isLocked) {
      startSmoothScroll()
      return destroySmoothScroll
    }
    const root = document.documentElement
    const restoration = history.scrollRestoration
    history.scrollRestoration = "manual"
    root.classList.add("section-scroll-locked")
    return () => {
      root.classList.remove("section-scroll-locked")
      history.scrollRestoration = restoration
    }
  }, [isLocked])

  useLayoutEffect(() => {
    const panel = about.current
    if (phase === "about") panel?.focus({ preventScroll: true })
    if (phase !== "cover" || !panel) return

    const scroll = { y: window.scrollY }
    const destination = scroll.y + panel.getBoundingClientRect().top
    // The About panel moves through its actual document coordinates while Hero
    // stays behind it. Releasing Hero's sticky position cannot move About.
    const animation = gsap.to(scroll, {
      y: destination,
      duration: 0.85,
      ease: "power3.inOut",
      onUpdate: () => window.scrollTo(0, scroll.y),
      onComplete: () => changePhase("about")
    })
    return () => {
      animation.kill()
    }
  }, [changePhase, phase])

  return (
    <div className="relative isolate w-full min-w-0 overflow-x-clip">
      {sections.map(({ id, content }, index) => {
        const isHero = index === 0
        const isAbout = index === 1
        const isActive =
          phase === "flow" ||
          (phase === "hero" && isHero) ||
          (phase === "about" && isAbout)
        return (
          <SectionNavigationContext.Provider
            key={id}
            value={{
              index,
              register,
              finish,
              phase: isActive
                ? "active"
                : phase === "cover" && isAbout
                  ? "entering"
                  : "before"
            }}
          >
            <div
              ref={isAbout ? about : undefined}
              data-section={id}
              inert={!isActive}
              tabIndex={isAbout ? -1 : undefined}
              className={
                isHero && phase === "cover"
                  ? "sticky top-0"
                  : "relative outline-none"
              }
            >
              {content}
            </div>
          </SectionNavigationContext.Provider>
        )
      })}
    </div>
  )
}

export default StackedSectionTransition
