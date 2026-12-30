import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode
} from "react"
import { gsap } from "gsap"
import useSectionGesture from "../hooks/useSectionGesture"
import GrainOverlay from "./GrainOverlay"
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

const sectionColors: Record<string, string> = {
  hero: "#293d4a",
  about: "#a06429",
  projects: "#eee8db",
  "artistic-interlude": "#293d4a",
  skills: "#eee8db",
  experience: "#eee8db",
  contact: "#293d4a"
}
const SECTION_BACKGROUND_TRANSITION_TIMING = {
  startAtNextSectionVisible: 0.5,
  finishAtNextSectionVisible: 1
}

function getSectionTransitionProgress(boundary: number, scrollY: number, viewportHeight: number) {
  const { startAtNextSectionVisible, finishAtNextSectionVisible } = SECTION_BACKGROUND_TRANSITION_TIMING
  const start = boundary - viewportHeight * (1 - startAtNextSectionVisible)
  const end = boundary - viewportHeight * (1 - finishAtNextSectionVisible)
  return Math.max(0, Math.min(1, (scrollY - start) / Math.max(1, end - start)))
}

function mixColors(from: string, to: string, progress: number) {
  const parse = (color: string) => [1, 3, 5].map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16))
  const start = parse(from)
  const end = parse(to)
  return `rgb(${start.map((channel, index) => Math.round(channel + ((end[index] ?? channel) - channel) * progress)).join(" ")})`
}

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
  const root = useRef<HTMLDivElement>(null)
  const pageBackground = useRef<HTMLDivElement>(null)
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

  useLayoutEffect(() => {
    const rootElement = root.current
    const background = pageBackground.current
    if (!rootElement || !background) return
    let frame = 0
    const renderBackground = () => {
      frame = 0
      const sectionElements = Array.from(rootElement.querySelectorAll<HTMLElement>("[data-section]"))
      if (!sectionElements.length) return
      const viewportHeight = window.innerHeight
      const scrollY = window.scrollY

      if (phase === "hero" || phase === "cover") {
        background.style.backgroundColor = sectionColors.hero
      } else if (phase === "about" || phase === "release") {
        background.style.backgroundColor = sectionColors.about
      } else {
        let color = sectionColors[sectionElements[0]?.dataset.section ?? "hero"] ?? sectionColors.hero
        for (let index = 1; index < sectionElements.length; index += 1) {
          const nextSection = sectionElements[index]
          if (!nextSection) continue
          const nextColor = sectionColors[nextSection.dataset.section ?? ""]
          if (!nextColor) continue
          const boundary = window.scrollY + nextSection.getBoundingClientRect().top
          const progress = getSectionTransitionProgress(boundary, scrollY, viewportHeight)
          if (progress < 1) {
            if (progress <= 0) break
            color = mixColors(color, nextColor, progress)
            break
          }
          color = nextColor
        }
        background.style.backgroundColor = color
      }

      for (let index = 0; index < sectionElements.length; index += 1) {
        const section = sectionElements[index]
        if (!section) continue
        if (phase !== "flow") {
          section.style.removeProperty("opacity")
          continue
        }
        const incomingBoundary = index > 0 ? section : null
        const outgoingBoundary = sectionElements[index + 1] ?? null
        const incomingProgress = incomingBoundary
          ? getSectionTransitionProgress(scrollY + incomingBoundary.getBoundingClientRect().top, scrollY, viewportHeight)
          : 1
        const outgoingProgress = outgoingBoundary
          ? getSectionTransitionProgress(scrollY + outgoingBoundary.getBoundingClientRect().top, scrollY, viewportHeight)
          : 0
        const opacity = incomingProgress * (1 - outgoingProgress)
        if (section.dataset.section === "projects") {
          section.style.removeProperty("opacity")
          for (const content of section.querySelectorAll<HTMLElement>("[data-project-fade]")) {
            content.style.opacity = String(opacity)
          }
        } else {
          section.style.opacity = String(opacity)
        }
      }
    }
    const scheduleRender = () => {
      if (frame) return
      frame = window.requestAnimationFrame(renderBackground)
    }
    renderBackground()
    window.addEventListener("scroll", scheduleRender, { passive: true })
    window.addEventListener("resize", scheduleRender)
    return () => {
      window.removeEventListener("scroll", scheduleRender)
      window.removeEventListener("resize", scheduleRender)
      if (frame) window.cancelAnimationFrame(frame)
      for (const section of rootElement.querySelectorAll<HTMLElement>("[data-section]")) {
        section.style.removeProperty("opacity")
        for (const content of section.querySelectorAll<HTMLElement>("[data-project-fade]")) {
          content.style.removeProperty("opacity")
        }
      }
    }
  }, [phase, sections])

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
    <div ref={root} className="relative isolate w-full min-w-0 overflow-x-clip">
      <div
        ref={pageBackground}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{ backgroundColor: sectionColors.hero }}
      >
        <GrainOverlay />
      </div>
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
              className="relative z-10 outline-none"
              style={isAbout && phase === "cover" ? { backgroundColor: sectionColors.about } : undefined}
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
