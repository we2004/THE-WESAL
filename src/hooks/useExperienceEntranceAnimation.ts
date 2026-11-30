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

    const heading = section.querySelectorAll("[data-experience-heading]")
    const entries = section.querySelectorAll("[data-experience-entry]")

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const entrance = gsap.timeline({ paused: true })
      gsap.set(heading, { opacity: 0 })
      entrance.to(heading, {
        opacity: 1,
        duration: 0.3,
        stagger: 0.1,
        ease: "power2.out"
      })

      entries.forEach((entry, index) => {
        const label = entry.querySelectorAll("[data-experience-label]")
        const role = entry.querySelectorAll("[data-experience-role]")
        const details = entry.querySelectorAll("[data-experience-detail]")
        const start = 0.4 + index * 0.52

        gsap.set([...label, ...role, ...details], { opacity: 0 })
        gsap.set(role, { y: 24 })
        entrance
          .to(label, { opacity: 1, duration: 0.3, ease: "power2.out" }, start)
          .to(
            role,
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
              clearProps: "transform"
            },
            start
          )
          .to(
            details,
            { opacity: 1, duration: 0.35, stagger: 0.07, ease: "power2.out" },
            start + 0.25
          )
      })

      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        once: true,
        onEnter: () => entrance.play()
      })
    }, section)

    return () => context.revert()
  }, [sectionRef])
}

export default useExperienceEntranceAnimation
