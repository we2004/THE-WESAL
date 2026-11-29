import { useLayoutEffect, useRef, type RefObject } from "react"
import { gsap } from "gsap"
import { useSectionPhase } from "./useSectionNavigation"

type UseProjectsEntranceAnimationOptions = {
  sectionRef: RefObject<HTMLElement | null>
  markerRef: RefObject<HTMLParagraphElement | null>
  wesalRef: RefObject<HTMLSpanElement | null>
  builtRef: RefObject<HTMLSpanElement | null>
  posterRefs: RefObject<HTMLDivElement[]>
}

function useProjectsEntranceAnimation({
  sectionRef,
  markerRef,
  wesalRef,
  builtRef,
  posterRefs
}: UseProjectsEntranceAnimationOptions) {
  const phase = useSectionPhase()
  const entrance = useRef<gsap.core.Timeline | null>(null)
  const entered = useRef(false)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const marker = markerRef.current
    const wesal = wesalRef.current
    const built = builtRef.current
    const posters = posterRefs.current

    if (!section || !marker || !wesal || !built || !posters.length) return

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    const setInitialState = () => {
      gsap.set([marker, wesal, built], { autoAlpha: 0 })
      gsap.set(posters, { autoAlpha: 0, y: 25 })
    }

    const setVisibleState = () => {
      gsap.set([marker, wesal, built, ...posters], {
        autoAlpha: 1,
        y: 0
      })
    }

    if (phase === "before") {
      entrance.current?.kill()
      entrance.current = null
      entered.current = false
      setInitialState()
      return
    }

    if (phase !== "active") return
    if (entered.current) {
      setVisibleState()
      return
    }

    entered.current = true
    if (prefersReducedMotion) {
      setVisibleState()
      return
    }

    setInitialState()
    const timeline = gsap.timeline()
    entrance.current = timeline

    timeline
      .to(marker, { autoAlpha: 1, duration: 0.3, ease: "power1.out" }, 0)
      .to(wesal, { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0.08)
      .to(built, { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0.25)
      .to(
        posters,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.15,
          ease: "power2.out"
        },
        0.35
      )

    return () => {
      entrance.current?.kill()
      entrance.current = null
    }
  }, [builtRef, markerRef, phase, posterRefs, sectionRef, wesalRef])
}

export default useProjectsEntranceAnimation
