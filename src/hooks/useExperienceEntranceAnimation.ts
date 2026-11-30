import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  addSvgDrawingAnimation,
  prepareSvgPathsForDrawing
} from "../utils/svgDrawing"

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
    const selectors = section.querySelectorAll("[data-experience-selector]")
    const panel = section.querySelector("[data-experience-panel]")
    if (!panel) return
    const flowers = section.querySelectorAll<SVGPathElement>(
      "[data-experience-flower]"
    )
    const butterflies = section.querySelectorAll<SVGPathElement>(
      "[data-experience-butterfly]"
    )

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap.set([...heading, ...selectors, panel], { opacity: 0 })
      gsap.set(selectors, { y: 12 })
      const artworkPaths = [...flowers, ...butterflies]
      prepareSvgPathsForDrawing(artworkPaths)

      const entrance = gsap.timeline({ paused: true })
      entrance
        .to(heading, {
          opacity: 1,
          duration: 0.3,
          stagger: 0.1,
          ease: "power2.out"
        })
        .to(
          selectors,
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform"
          },
          0.36
        )
        .to(panel, { opacity: 1, duration: 0.42, ease: "power2.out" }, 0.59)
        .addLabel("drawArtwork")

      addSvgDrawingAnimation(
        entrance,
        Array.from(flowers),
        "drawArtwork",
        3.4,
        0.1
      )
      addSvgDrawingAnimation(
        entrance,
        Array.from(butterflies),
        "drawArtwork",
        1.3,
        0.33
      )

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
