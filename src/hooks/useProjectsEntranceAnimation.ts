import { useLayoutEffect, type RefObject } from "react"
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
  useLayoutEffect(() => {
    const section = sectionRef.current
    const marker = markerRef.current
    const wesal = wesalRef.current
    const built = builtRef.current
    const posters = posterRefs.current
    if (!section || !marker || !wesal || !built || !posters.length) return

    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const context = gsap.context(() => {
      gsap.set([marker, wesal, built], { autoAlpha: 0 })
      gsap.set(posters, { autoAlpha: 0, y: 25 })

      const timeline = gsap.timeline({ paused: true })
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

      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        once: true,
        onEnter: () => timeline.play()
      })
    }, section)

    return () => context.revert()
  }, [builtRef, markerRef, posterRefs, sectionRef, wesalRef])
}

export default useProjectsEntranceAnimation
