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
  destroySmoothScroll,
  getSmoothScroll
} from "../hooks/useSmoothScroll"

type StackedSectionTransitionProps = {
  sections: { id: string; content: ReactNode }[]
}

type Phase = "hero" | "cover" | "about" | "release" | "flow"

function scrollToSection(target: HTMLElement) {
  const immediate = window.matchMedia("(prefers-reduced-motion: reduce)")
    .matches
  const lenis = getSmoothScroll()
  if (lenis) {
    lenis.scrollTo(target, { immediate })
  } else {
    target.scrollIntoView({ behavior: immediate ? "instant" : "smooth" })
  }
}

function StackedSectionTransition({ sections }: StackedSectionTransitionProps) {
  const about = useRef<HTMLDivElement>(null)
  const pendingDestination = useRef<HTMLElement | null>(null)
  const handlers = useRef(new Map<number, (step: SectionStep) => boolean>())
  const [phase, setPhase] = useState<Phase>(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    sections.length < 2 ||
    window.scrollY > 1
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

  const finish = useCallback(() => changePhase("release"), [changePhase])
  const resumeFlow = () => changePhase("flow")
  const navigateTo = (target: HTMLElement) => {
    if (phase === "flow") {
      scrollToSection(target)
      return
    }

    pendingDestination.current = target
    changePhase("flow")
  }
  const isTransitioning = useCallback(
    () => phaseRef.current === "cover" || phaseRef.current === "release",
    []
  )
  useLayoutEffect(() => {
    startSmoothScroll()
    const restoreFrame = window.requestAnimationFrame(() => {
      if (window.scrollY > 1) changePhase("flow")
    })
    return () => {
      window.cancelAnimationFrame(restoreFrame)
      destroySmoothScroll()
    }
  }, [changePhase])

  const isLocked = phase !== "flow"
  useLayoutEffect(() => {
    if (!isLocked) return
    const root = document.documentElement
    const lenis = getSmoothScroll()
    if (lenis) {
      lenis.stop()
      return () => {
        if (getSmoothScroll() === lenis) lenis.start()
      }
    }

    root.classList.add("section-scroll-locked")
    return () => root.classList.remove("section-scroll-locked")
  }, [isLocked])

  useSectionGesture(
    step,
    isTransitioning,
    phase !== "flow",
    phase === "release",
    resumeFlow
  )

  useLayoutEffect(() => {
    const panel = about.current
    if (phase === "about") panel?.focus({ preventScroll: true })
    if (phase !== "cover" || !panel) return

    const distance = panel.getBoundingClientRect().top
    const animation = gsap.to(panel, {
      y: -distance,
      duration: 0.85,
      ease: "power3.inOut",
      onComplete: () => {
        // The animated and document positions coincide at the handoff.
        const destination = window.scrollY + distance
        const lenis = getSmoothScroll()
        if (lenis) lenis.scrollTo(destination, { immediate: true, force: true })
        else window.scrollTo(0, destination)
        gsap.set(panel, { clearProps: "transform" })
        changePhase("about")
      }
    })
    return () => {
      animation.kill()
      gsap.set(panel, { clearProps: "transform" })
    }
  }, [changePhase, phase])

  useLayoutEffect(() => {
    if (phase !== "flow" || !pendingDestination.current) return
    // The previous phase's cleanup has released the scroll lock.
    const target = pendingDestination.current
    pendingDestination.current = null
    scrollToSection(target)
  }, [phase])

  return (
    <div className="relative isolate w-full min-w-0 overflow-x-clip">
      {sections.map(({ id, content }, index) => {
        const isHero = index === 0
        const isAbout = index === 1
        const isActive =
          phase === "flow" ||
          (phase === "hero" && isHero) ||
          ((phase === "about" || phase === "release") && isAbout)
        return (
          <SectionNavigationContext.Provider
            key={id}
            value={{
              index,
              register,
              finish,
              navigateTo,
              isInFlow: phase === "flow",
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
              className="relative outline-none"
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
