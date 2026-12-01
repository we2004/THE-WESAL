import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

function useExperienceEntranceAnimation(
  sectionRef: RefObject<HTMLElement | null>
) {
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (
      !section ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "power2.out", clearProps: "opacity,transform" },
          scrollTrigger: { trigger: section, start: "top bottom", once: true }
        })
        .from("[data-experience-heading]", {
          opacity: 0,
          duration: 0.25,
          stagger: 0.08
        })
        .from("[data-experience-role]", {
          opacity: 0,
          y: 10,
          duration: 0.4,
          stagger: 0.1
        })
    }, section)

    return () => context.revert()
  }, [sectionRef])
}

export default useExperienceEntranceAnimation
