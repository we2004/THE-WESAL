import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const offsets = [
  [-20, -12],
  [12, -16],
  [-8, 16],
  [16, -12],
  [18, 10],
  [-18, 12]
]

function useSkillsEntranceAnimation(sectionRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (
      !section ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return

    const marker = section.querySelector("[data-skills-marker]")
    const heading = section.querySelectorAll("h2 span")
    const categories = section.querySelectorAll("[data-skills-category]")
    const tiles = section.querySelectorAll("[data-skill-tile]")
    if (!marker || !heading.length || !tiles.length) return

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap.set([marker, ...heading, ...categories], { opacity: 0 })
      const inlineDirection =
        getComputedStyle(section).direction === "rtl" ? -1 : 1
      gsap.set(tiles, {
        opacity: 0,
        x: (index: number) =>
          offsets[index % offsets.length][0] * inlineDirection,
        y: (index: number) => offsets[index % offsets.length][1],
        rotation: (index: number) => (index % 2 ? 4 : -4)
      })

      const entrance = gsap.timeline({ paused: true })
      entrance
        .to(marker, { opacity: 1, duration: 0.5, ease: "power1.out" })
        .to(
          heading,
          { opacity: 1, duration: 1, stagger: 0.22, ease: "power2.out" },
          0.28
        )
        .to(
          categories,
          { opacity: 1, duration: 0.9, stagger: 0.22, ease: "power2.out" },
          0.9
        )
        .to(
          tiles,
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotation: 0,
            duration: 1.05,
            stagger: 0.18,
            ease: "power3.out",
            clearProps: "transform"
          },
          1.1
        )

      ScrollTrigger.create({
        trigger: marker,
        start: "top 65%",
        once: true,
        onEnter: () => entrance.play()
      })
    }, section)

    return () => context.revert()
  }, [sectionRef])
}

export default useSkillsEntranceAnimation
