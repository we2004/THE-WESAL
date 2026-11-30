import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  addSvgDrawingAnimation,
  prepareSvgPathsForDrawing
} from "../utils/svgDrawing"

function useContactEntranceAnimation(
  sectionRef: RefObject<HTMLElement | null>
) {
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (
      !section ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return

    const intro = section.querySelectorAll("[data-contact-intro]")
    const title = section.querySelectorAll("[data-contact-title]")
    const details = section.querySelectorAll("[data-contact-detail]")
    const flower = section.querySelectorAll<SVGPathElement>(
      "[data-contact-flower]"
    )
    const butterflies = section.querySelectorAll<SVGPathElement>(
      "[data-contact-butterfly]"
    )

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap.set([...intro, ...title, ...details], { opacity: 0 })
      gsap.set(title, { y: 18 })

      const artworkPaths = [...flower, ...butterflies]
      prepareSvgPathsForDrawing(artworkPaths)

      const entrance = gsap.timeline({ paused: true })
      entrance
        .addLabel("drawArtwork", 0.18)
        .to(
          intro,
          { opacity: 1, duration: 0.35, stagger: 0.1, ease: "power2.out" },
          0
        )
        .to(
          title,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform"
          },
          0.26
        )
        .to(
          details,
          { opacity: 1, duration: 0.4, stagger: 0.07, ease: "power2.out" },
          0.72
        )

      addSvgDrawingAnimation(
        entrance,
        Array.from(flower),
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

export default useContactEntranceAnimation
