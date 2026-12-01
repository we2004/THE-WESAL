import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  addSvgDrawingAnimation,
  prepareSvgPathsForDrawing
} from "../utils/svgDrawing"

const flowerTimings = [
  { delay: 1.1, duration: 1.45 },
  { delay: 3, duration: 1.5 },
  { delay: 3.25, duration: 1.25 }
]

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

    const [marker, heading] = section.querySelectorAll(
      "[data-experience-heading]"
    )
    if (!marker || !heading) return

    const columns = section.querySelectorAll("[data-experience-role]")
    const [line, ...flowers] = section.querySelectorAll<SVGPathElement>(
      "[data-experience-flowers] path"
    )
    const butterflies = Array.from(
      section.querySelectorAll<SVGPathElement>(
        "[data-experience-butterflies] path"
      )
    )

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const entrance = gsap.timeline({
        defaults: { ease: "power2.out", clearProps: "opacity,transform" },
        scrollTrigger: { trigger: marker, start: "top 65%", once: true }
      })
      entrance
        .addLabel("revealRoles", 0.95)
        .from(marker, { opacity: 0, duration: 0.5 }, 0)
        .from(heading, { opacity: 0, duration: 1 }, 0.28)

      columns.forEach((column) => {
        entrance.from(
          column.querySelectorAll("[data-experience-text]"),
          {
            opacity: 0,
            y: 10,
            duration: 0.8,
            stagger: 0.22,
            ease: "power1.out"
          },
          "revealRoles"
        )
      })

      if (!line) return
      prepareSvgPathsForDrawing([line, ...flowers, ...butterflies])
      addSvgDrawingAnimation(entrance, [line], "revealRoles", 4.5, 0)
      addSvgDrawingAnimation(entrance, butterflies, "revealRoles", 1.3, 0.33)

      // Start each flower as the wandering line reaches its stem.
      flowerTimings.forEach(({ delay, duration }, index) => {
        const flower = flowers[index]
        if (!flower) return
        const label = `drawFlower${index}`
        entrance.addLabel(label, `revealRoles+=${delay}`)
        addSvgDrawingAnimation(entrance, [flower], label, duration, 0)
      })
    }, section)

    return () => context.revert()
  }, [sectionRef])
}

export default useExperienceEntranceAnimation
