import { useLayoutEffect, useRef, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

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
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const completed = useRef(false)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const marker = markerRef.current
    const wesal = wesalRef.current
    const built = builtRef.current
    const posters = posterRefs.current
    if (!section || !marker || !wesal || !built || !posters.length) return

    gsap.registerPlugin(ScrollTrigger)
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    gsap.set([marker, wesal, built], { autoAlpha: 0 })
    gsap.set(posters, { autoAlpha: 0, y: 25 })

    if (prefersReducedMotion) {
      gsap.set([marker, wesal, built, ...posters], {
        autoAlpha: 1,
        y: 0
      })
      completed.current = true
      return
    }

    trigger.current = ScrollTrigger.create({
      trigger: section,
      start: "top 85%",
      onEnter: () => {
        if (completed.current) {
          gsap.set([marker, wesal, built, ...posters], {
            autoAlpha: 1,
            y: 0
          })
          return
        }
        completed.current = true
        timeline.current = gsap.timeline()
        timeline.current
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
      },
      onLeaveBack: () => {
        timeline.current?.kill()
        completed.current = false
        gsap.set([marker, wesal, built], { autoAlpha: 0 })
        gsap.set(posters, { autoAlpha: 0, y: 25 })
      }
    })

    return () => {
      trigger.current?.kill()
      trigger.current = null
      timeline.current?.kill()
      timeline.current = null
    }
  }, [builtRef, markerRef, posterRefs, sectionRef, wesalRef])
}

export default useProjectsEntranceAnimation
