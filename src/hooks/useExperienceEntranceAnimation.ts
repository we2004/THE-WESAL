import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  addSvgDrawingAnimation,
  prepareSvgPathsForDrawing
} from "../utils/svgDrawing"

const flowerTimings = [
  [
    { delay: 1.1, duration: 2.2 },
    { delay: 1.65, duration: 0.9 },
    { delay: 1.85, duration: 0.9 }
  ],
  [
    { delay: 3, duration: 2.3 },
    { delay: 3.5, duration: 1.4 }
  ],
  [
    { delay: 3.25, duration: 2.1 },
    { delay: 3.85, duration: 0.95 }
  ]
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
    const line = section.querySelector<SVGPathElement>("[data-experience-line]")
    const flowers = Array.from(
      section.querySelectorAll("[data-experience-flower]"),
      (flower) => Array.from(flower.querySelectorAll<SVGPathElement>("path"))
    )
    const butterflies = Array.from(
      section.querySelectorAll<SVGPathElement>(
        "[data-experience-butterflies] path"
      )
    )

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const entrance = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: { trigger: marker, start: "top 80%", once: true }
      })
      entrance
        .addLabel("revealRoles", 0.95)
        .from(marker, { opacity: 0, duration: 0.4, clearProps: "opacity" }, 0)
        .from(heading, { opacity: 0, duration: 0.7, clearProps: "opacity" }, 0.25)

      columns.forEach((column) => {
        entrance.from(
          column.querySelectorAll("[data-experience-text]"),
          {
            opacity: 0,
            y: 10,
            duration: 0.65,
            stagger: 0.15,
            ease: "power1.out",
            clearProps: "opacity,transform"
          },
          "revealRoles"
        )
      })

      if (!line) return
      prepareSvgPathsForDrawing([line, ...flowers.flat(), ...butterflies])
      addSvgDrawingAnimation(entrance, [line], "revealRoles", 4.5, 0)
      addSvgDrawingAnimation(entrance, butterflies, "revealRoles", 1.3, 0.33)

      // Start at each stem, then let the leaves branch off as it draws.
      flowers.forEach((paths, flowerIndex) => {
        paths.forEach((path, pathIndex) => {
          const timing = flowerTimings[flowerIndex]?.[pathIndex]
          if (!timing) return
          const { delay, duration } = timing
          const label = `drawFlower${flowerIndex}Path${pathIndex}`
          entrance.addLabel(label, `revealRoles+=${delay}`)
          addSvgDrawingAnimation(entrance, [path], label, duration, 0)
        })
      })
    }, section)

    return () => context.revert()
  }, [sectionRef])
}

export default useExperienceEntranceAnimation
